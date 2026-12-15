function $o(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var w0 = { exports: {} }, ys = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var N4;
function Fo() {
  if (N4) return ys;
  N4 = 1;
  var c = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function o(u, d, m) {
    var p = null;
    if (m !== void 0 && (p = "" + m), d.key !== void 0 && (p = "" + d.key), "key" in d) {
      m = {};
      for (var y in d)
        y !== "key" && (m[y] = d[y]);
    } else m = d;
    return d = m.ref, {
      $$typeof: c,
      type: u,
      key: p,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return ys.Fragment = r, ys.jsx = o, ys.jsxs = o, ys;
}
var _4;
function Ko() {
  return _4 || (_4 = 1, w0.exports = Fo()), w0.exports;
}
var i = Ko(), S0 = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var R4;
function Jo() {
  if (R4) return ve;
  R4 = 1;
  var c = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), p = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), z = Symbol.iterator;
  function T(w) {
    return w === null || typeof w != "object" ? null : (w = z && w[z] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var V = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, F = Object.assign, X = {};
  function H(w, Y, ae) {
    this.props = w, this.context = Y, this.refs = X, this.updater = ae || V;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(w, Y) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, Y, "setState");
  }, H.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function _() {
  }
  _.prototype = H.prototype;
  function ee(w, Y, ae) {
    this.props = w, this.context = Y, this.refs = X, this.updater = ae || V;
  }
  var le = ee.prototype = new _();
  le.constructor = ee, F(le, H.prototype), le.isPureReactComponent = !0;
  var K = Array.isArray;
  function he() {
  }
  var P = { H: null, A: null, T: null, S: null }, D = Object.prototype.hasOwnProperty;
  function W(w, Y, ae) {
    var te = ae.ref;
    return {
      $$typeof: c,
      type: w,
      key: Y,
      ref: te !== void 0 ? te : null,
      props: ae
    };
  }
  function q(w, Y) {
    return W(w.type, Y, w.props);
  }
  function k(w) {
    return typeof w == "object" && w !== null && w.$$typeof === c;
  }
  function U(w) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ae) {
      return Y[ae];
    });
  }
  var J = /\/+/g;
  function oe(w, Y) {
    return typeof w == "object" && w !== null && w.key != null ? U("" + w.key) : Y.toString(36);
  }
  function Ce(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(he, he) : (w.status = "pending", w.then(
          function(Y) {
            w.status === "pending" && (w.status = "fulfilled", w.value = Y);
          },
          function(Y) {
            w.status === "pending" && (w.status = "rejected", w.reason = Y);
          }
        )), w.status) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function N(w, Y, ae, te, pe) {
    var ye = typeof w;
    (ye === "undefined" || ye === "boolean") && (w = null);
    var Le = !1;
    if (w === null) Le = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          Le = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case c:
            case r:
              Le = !0;
              break;
            case S:
              return Le = w._init, N(
                Le(w._payload),
                Y,
                ae,
                te,
                pe
              );
          }
      }
    if (Le)
      return pe = pe(w), Le = te === "" ? "." + oe(w, 0) : te, K(pe) ? (ae = "", Le != null && (ae = Le.replace(J, "$&/") + "/"), N(pe, Y, ae, "", function(gl) {
        return gl;
      })) : pe != null && (k(pe) && (pe = q(
        pe,
        ae + (pe.key == null || w && w.key === pe.key ? "" : ("" + pe.key).replace(
          J,
          "$&/"
        ) + "/") + Le
      )), Y.push(pe)), 1;
    Le = 0;
    var it = te === "" ? "." : te + ":";
    if (K(w))
      for (var Me = 0; Me < w.length; Me++)
        te = w[Me], ye = it + oe(te, Me), Le += N(
          te,
          Y,
          ae,
          ye,
          pe
        );
    else if (Me = T(w), typeof Me == "function")
      for (w = Me.call(w), Me = 0; !(te = w.next()).done; )
        te = te.value, ye = it + oe(te, Me++), Le += N(
          te,
          Y,
          ae,
          ye,
          pe
        );
    else if (ye === "object") {
      if (typeof w.then == "function")
        return N(
          Ce(w),
          Y,
          ae,
          te,
          pe
        );
      throw Y = String(w), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Le;
  }
  function I(w, Y, ae) {
    if (w == null) return w;
    var te = [], pe = 0;
    return N(w, te, "", "", function(ye) {
      return Y.call(ae, ye, pe++);
    }), te;
  }
  function ce(w) {
    if (w._status === -1) {
      var Y = w._result;
      Y = Y(), Y.then(
        function(ae) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ae);
        },
        function(ae) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ae);
        }
      ), w._status === -1 && (w._status = 0, w._result = Y);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var we = typeof reportError == "function" ? reportError : function(w) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w),
        error: w
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", w);
      return;
    }
    console.error(w);
  }, ge = {
    map: I,
    forEach: function(w, Y, ae) {
      I(
        w,
        function() {
          Y.apply(this, arguments);
        },
        ae
      );
    },
    count: function(w) {
      var Y = 0;
      return I(w, function() {
        Y++;
      }), Y;
    },
    toArray: function(w) {
      return I(w, function(Y) {
        return Y;
      }) || [];
    },
    only: function(w) {
      if (!k(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return ve.Activity = x, ve.Children = ge, ve.Component = H, ve.Fragment = o, ve.Profiler = d, ve.PureComponent = ee, ve.StrictMode = u, ve.Suspense = g, ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, ve.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return P.H.useMemoCache(w);
    }
  }, ve.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, ve.cacheSignal = function() {
    return null;
  }, ve.cloneElement = function(w, Y, ae) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var te = F({}, w.props), pe = w.key;
    if (Y != null)
      for (ye in Y.key !== void 0 && (pe = "" + Y.key), Y)
        !D.call(Y, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && Y.ref === void 0 || (te[ye] = Y[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) te.children = ae;
    else if (1 < ye) {
      for (var Le = Array(ye), it = 0; it < ye; it++)
        Le[it] = arguments[it + 2];
      te.children = Le;
    }
    return W(w.type, pe, te);
  }, ve.createContext = function(w) {
    return w = {
      $$typeof: p,
      _currentValue: w,
      _currentValue2: w,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, w.Provider = w, w.Consumer = {
      $$typeof: m,
      _context: w
    }, w;
  }, ve.createElement = function(w, Y, ae) {
    var te, pe = {}, ye = null;
    if (Y != null)
      for (te in Y.key !== void 0 && (ye = "" + Y.key), Y)
        D.call(Y, te) && te !== "key" && te !== "__self" && te !== "__source" && (pe[te] = Y[te]);
    var Le = arguments.length - 2;
    if (Le === 1) pe.children = ae;
    else if (1 < Le) {
      for (var it = Array(Le), Me = 0; Me < Le; Me++)
        it[Me] = arguments[Me + 2];
      pe.children = it;
    }
    if (w && w.defaultProps)
      for (te in Le = w.defaultProps, Le)
        pe[te] === void 0 && (pe[te] = Le[te]);
    return W(w, ye, pe);
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(w) {
    return { $$typeof: y, render: w };
  }, ve.isValidElement = k, ve.lazy = function(w) {
    return {
      $$typeof: S,
      _payload: { _status: -1, _result: w },
      _init: ce
    };
  }, ve.memo = function(w, Y) {
    return {
      $$typeof: v,
      type: w,
      compare: Y === void 0 ? null : Y
    };
  }, ve.startTransition = function(w) {
    var Y = P.T, ae = {};
    P.T = ae;
    try {
      var te = w(), pe = P.S;
      pe !== null && pe(ae, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(he, we);
    } catch (ye) {
      we(ye);
    } finally {
      Y !== null && ae.types !== null && (Y.types = ae.types), P.T = Y;
    }
  }, ve.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, ve.use = function(w) {
    return P.H.use(w);
  }, ve.useActionState = function(w, Y, ae) {
    return P.H.useActionState(w, Y, ae);
  }, ve.useCallback = function(w, Y) {
    return P.H.useCallback(w, Y);
  }, ve.useContext = function(w) {
    return P.H.useContext(w);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(w, Y) {
    return P.H.useDeferredValue(w, Y);
  }, ve.useEffect = function(w, Y) {
    return P.H.useEffect(w, Y);
  }, ve.useEffectEvent = function(w) {
    return P.H.useEffectEvent(w);
  }, ve.useId = function() {
    return P.H.useId();
  }, ve.useImperativeHandle = function(w, Y, ae) {
    return P.H.useImperativeHandle(w, Y, ae);
  }, ve.useInsertionEffect = function(w, Y) {
    return P.H.useInsertionEffect(w, Y);
  }, ve.useLayoutEffect = function(w, Y) {
    return P.H.useLayoutEffect(w, Y);
  }, ve.useMemo = function(w, Y) {
    return P.H.useMemo(w, Y);
  }, ve.useOptimistic = function(w, Y) {
    return P.H.useOptimistic(w, Y);
  }, ve.useReducer = function(w, Y, ae) {
    return P.H.useReducer(w, Y, ae);
  }, ve.useRef = function(w) {
    return P.H.useRef(w);
  }, ve.useState = function(w) {
    return P.H.useState(w);
  }, ve.useSyncExternalStore = function(w, Y, ae) {
    return P.H.useSyncExternalStore(
      w,
      Y,
      ae
    );
  }, ve.useTransition = function() {
    return P.H.useTransition();
  }, ve.version = "19.2.0", ve;
}
var O4;
function K0() {
  return O4 || (O4 = 1, S0.exports = Jo()), S0.exports;
}
var R = K0();
const wn = /* @__PURE__ */ $o(R);
var A0 = { exports: {} }, bs = {}, j0 = { exports: {} }, E0 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U4;
function Wo() {
  return U4 || (U4 = 1, (function(c) {
    function r(N, I) {
      var ce = N.length;
      N.push(I);
      e: for (; 0 < ce; ) {
        var we = ce - 1 >>> 1, ge = N[we];
        if (0 < d(ge, I))
          N[we] = I, N[ce] = ge, ce = we;
        else break e;
      }
    }
    function o(N) {
      return N.length === 0 ? null : N[0];
    }
    function u(N) {
      if (N.length === 0) return null;
      var I = N[0], ce = N.pop();
      if (ce !== I) {
        N[0] = ce;
        e: for (var we = 0, ge = N.length, w = ge >>> 1; we < w; ) {
          var Y = 2 * (we + 1) - 1, ae = N[Y], te = Y + 1, pe = N[te];
          if (0 > d(ae, ce))
            te < ge && 0 > d(pe, ae) ? (N[we] = pe, N[te] = ce, we = te) : (N[we] = ae, N[Y] = ce, we = Y);
          else if (te < ge && 0 > d(pe, ce))
            N[we] = pe, N[te] = ce, we = te;
          else break e;
        }
      }
      return I;
    }
    function d(N, I) {
      var ce = N.sortIndex - I.sortIndex;
      return ce !== 0 ? ce : N.id - I.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      c.unstable_now = function() {
        return m.now();
      };
    } else {
      var p = Date, y = p.now();
      c.unstable_now = function() {
        return p.now() - y;
      };
    }
    var g = [], v = [], S = 1, x = null, z = 3, T = !1, V = !1, F = !1, X = !1, H = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, ee = typeof setImmediate < "u" ? setImmediate : null;
    function le(N) {
      for (var I = o(v); I !== null; ) {
        if (I.callback === null) u(v);
        else if (I.startTime <= N)
          u(v), I.sortIndex = I.expirationTime, r(g, I);
        else break;
        I = o(v);
      }
    }
    function K(N) {
      if (F = !1, le(N), !V)
        if (o(g) !== null)
          V = !0, he || (he = !0, U());
        else {
          var I = o(v);
          I !== null && Ce(K, I.startTime - N);
        }
    }
    var he = !1, P = -1, D = 5, W = -1;
    function q() {
      return X ? !0 : !(c.unstable_now() - W < D);
    }
    function k() {
      if (X = !1, he) {
        var N = c.unstable_now();
        W = N;
        var I = !0;
        try {
          e: {
            V = !1, F && (F = !1, _(P), P = -1), T = !0;
            var ce = z;
            try {
              t: {
                for (le(N), x = o(g); x !== null && !(x.expirationTime > N && q()); ) {
                  var we = x.callback;
                  if (typeof we == "function") {
                    x.callback = null, z = x.priorityLevel;
                    var ge = we(
                      x.expirationTime <= N
                    );
                    if (N = c.unstable_now(), typeof ge == "function") {
                      x.callback = ge, le(N), I = !0;
                      break t;
                    }
                    x === o(g) && u(g), le(N);
                  } else u(g);
                  x = o(g);
                }
                if (x !== null) I = !0;
                else {
                  var w = o(v);
                  w !== null && Ce(
                    K,
                    w.startTime - N
                  ), I = !1;
                }
              }
              break e;
            } finally {
              x = null, z = ce, T = !1;
            }
            I = void 0;
          }
        } finally {
          I ? U() : he = !1;
        }
      }
    }
    var U;
    if (typeof ee == "function")
      U = function() {
        ee(k);
      };
    else if (typeof MessageChannel < "u") {
      var J = new MessageChannel(), oe = J.port2;
      J.port1.onmessage = k, U = function() {
        oe.postMessage(null);
      };
    } else
      U = function() {
        H(k, 0);
      };
    function Ce(N, I) {
      P = H(function() {
        N(c.unstable_now());
      }, I);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, c.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < N ? Math.floor(1e3 / N) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, c.unstable_next = function(N) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = z;
      }
      var ce = z;
      z = I;
      try {
        return N();
      } finally {
        z = ce;
      }
    }, c.unstable_requestPaint = function() {
      X = !0;
    }, c.unstable_runWithPriority = function(N, I) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var ce = z;
      z = N;
      try {
        return I();
      } finally {
        z = ce;
      }
    }, c.unstable_scheduleCallback = function(N, I, ce) {
      var we = c.unstable_now();
      switch (typeof ce == "object" && ce !== null ? (ce = ce.delay, ce = typeof ce == "number" && 0 < ce ? we + ce : we) : ce = we, N) {
        case 1:
          var ge = -1;
          break;
        case 2:
          ge = 250;
          break;
        case 5:
          ge = 1073741823;
          break;
        case 4:
          ge = 1e4;
          break;
        default:
          ge = 5e3;
      }
      return ge = ce + ge, N = {
        id: S++,
        callback: I,
        priorityLevel: N,
        startTime: ce,
        expirationTime: ge,
        sortIndex: -1
      }, ce > we ? (N.sortIndex = ce, r(v, N), o(g) === null && N === o(v) && (F ? (_(P), P = -1) : F = !0, Ce(K, ce - we))) : (N.sortIndex = ge, r(g, N), V || T || (V = !0, he || (he = !0, U()))), N;
    }, c.unstable_shouldYield = q, c.unstable_wrapCallback = function(N) {
      var I = z;
      return function() {
        var ce = z;
        z = I;
        try {
          return N.apply(this, arguments);
        } finally {
          z = ce;
        }
      };
    };
  })(E0)), E0;
}
var q4;
function Io() {
  return q4 || (q4 = 1, j0.exports = Wo()), j0.exports;
}
var D0 = { exports: {} }, Tt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var H4;
function Po() {
  if (H4) return Tt;
  H4 = 1;
  var c = K0();
  function r(g) {
    var v = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        v += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + g + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var u = {
    d: {
      f: o,
      r: function() {
        throw Error(r(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function m(g, v, S) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: x == null ? null : "" + x,
      children: g,
      containerInfo: v,
      implementation: S
    };
  }
  var p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, v) {
    if (g === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, Tt.createPortal = function(g, v) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(r(299));
    return m(g, v, null, S);
  }, Tt.flushSync = function(g) {
    var v = p.T, S = u.p;
    try {
      if (p.T = null, u.p = 2, g) return g();
    } finally {
      p.T = v, u.p = S, u.d.f();
    }
  }, Tt.preconnect = function(g, v) {
    typeof g == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(g, v));
  }, Tt.prefetchDNS = function(g) {
    typeof g == "string" && u.d.D(g);
  }, Tt.preinit = function(g, v) {
    if (typeof g == "string" && v && typeof v.as == "string") {
      var S = v.as, x = y(S, v.crossOrigin), z = typeof v.integrity == "string" ? v.integrity : void 0, T = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      S === "style" ? u.d.S(
        g,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: x,
          integrity: z,
          fetchPriority: T
        }
      ) : S === "script" && u.d.X(g, {
        crossOrigin: x,
        integrity: z,
        fetchPriority: T,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Tt.preinitModule = function(g, v) {
    if (typeof g == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var S = y(
            v.as,
            v.crossOrigin
          );
          u.d.M(g, {
            crossOrigin: S,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && u.d.M(g);
  }, Tt.preload = function(g, v) {
    if (typeof g == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var S = v.as, x = y(S, v.crossOrigin);
      u.d.L(g, S, {
        crossOrigin: x,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, Tt.preloadModule = function(g, v) {
    if (typeof g == "string")
      if (v) {
        var S = y(v.as, v.crossOrigin);
        u.d.m(g, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: S,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else u.d.m(g);
  }, Tt.requestFormReset = function(g) {
    u.d.r(g);
  }, Tt.unstable_batchedUpdates = function(g, v) {
    return g(v);
  }, Tt.useFormState = function(g, v, S) {
    return p.H.useFormState(g, v, S);
  }, Tt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Tt.version = "19.2.0", Tt;
}
var Z4;
function e5() {
  if (Z4) return D0.exports;
  Z4 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return c(), D0.exports = Po(), D0.exports;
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
var G4;
function t5() {
  if (G4) return bs;
  G4 = 1;
  var c = Io(), r = K0(), o = e5();
  function u(e) {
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
  function y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (m(e) !== e)
      throw Error(u(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var n = a.return;
      if (n === null) break;
      var s = n.alternate;
      if (s === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === s.child) {
        for (s = n.child; s; ) {
          if (s === a) return g(n), e;
          if (s === l) return g(n), t;
          s = s.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== l.return) a = n, l = s;
      else {
        for (var f = !1, h = n.child; h; ) {
          if (h === a) {
            f = !0, a = n, l = s;
            break;
          }
          if (h === l) {
            f = !0, l = n, a = s;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = s.child; h; ) {
            if (h === a) {
              f = !0, a = s, l = n;
              break;
            }
            if (h === l) {
              f = !0, l = s, a = n;
              break;
            }
            h = h.sibling;
          }
          if (!f) throw Error(u(189));
        }
      }
      if (a.alternate !== l) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : t;
  }
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = S(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var x = Object.assign, z = Symbol.for("react.element"), T = Symbol.for("react.transitional.element"), V = Symbol.for("react.portal"), F = Symbol.for("react.fragment"), X = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), K = Symbol.for("react.suspense"), he = Symbol.for("react.suspense_list"), P = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), W = Symbol.for("react.activity"), q = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
  function U(e) {
    return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === J ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case F:
        return "Fragment";
      case H:
        return "Profiler";
      case X:
        return "StrictMode";
      case K:
        return "Suspense";
      case he:
        return "SuspenseList";
      case W:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case V:
          return "Portal";
        case ee:
          return e.displayName || "Context";
        case _:
          return (e._context.displayName || "Context") + ".Consumer";
        case le:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case P:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case D:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ce = Array.isArray, N = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, we = [], ge = -1;
  function w(e) {
    return { current: e };
  }
  function Y(e) {
    0 > ge || (e.current = we[ge], we[ge] = null, ge--);
  }
  function ae(e, t) {
    ge++, we[ge] = e.current, e.current = t;
  }
  var te = w(null), pe = w(null), ye = w(null), Le = w(null);
  function it(e, t) {
    switch (ae(ye, t), ae(pe, e), ae(te, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? l4(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = l4(t), e = n4(t, e);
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
    Y(te), ae(te, e);
  }
  function Me() {
    Y(te), Y(pe), Y(ye);
  }
  function gl(e) {
    e.memoizedState !== null && ae(Le, e);
    var t = te.current, a = n4(t, e.type);
    t !== a && (ae(pe, e), ae(te, a));
  }
  function _t(e) {
    pe.current === e && (Y(te), Y(pe)), Le.current === e && (Y(Le), hs._currentValue = ce);
  }
  var Wl, va;
  function mt(e) {
    if (Wl === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Wl = t && t[1] || "", va = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Wl + e + va;
  }
  var Gt = !1;
  function Ua(e, t) {
    if (!e || Gt) return "";
    Gt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Q = function() {
                throw Error();
              };
              if (Object.defineProperty(Q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Q, []);
                } catch (O) {
                  var B = O;
                }
                Reflect.construct(e, [], Q);
              } else {
                try {
                  Q.call();
                } catch (O) {
                  B = O;
                }
                e.call(Q.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                B = O;
              }
              (Q = e()) && typeof Q.catch == "function" && Q.catch(function() {
              });
            }
          } catch (O) {
            if (O && B && typeof O.stack == "string")
              return [O.stack, B.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = l.DetermineComponentFrameRoot(), f = s[0], h = s[1];
      if (f && h) {
        var C = f.split(`
`), M = h.split(`
`);
        for (n = l = 0; l < C.length && !C[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < M.length && !M[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === C.length || n === M.length)
          for (l = C.length - 1, n = M.length - 1; 1 <= l && 0 <= n && C[l] !== M[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (C[l] !== M[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || C[l] !== M[n]) {
                  var Z = `
` + C[l].replace(" at new ", " at ");
                  return e.displayName && Z.includes("<anonymous>") && (Z = Z.replace("<anonymous>", e.displayName)), Z;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      Gt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? mt(a) : "";
  }
  function Ct(e, t) {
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
        return Ua(e.type, !1);
      case 11:
        return Ua(e.type.render, !1);
      case 1:
        return Ua(e.type, !0);
      case 31:
        return mt("Activity");
      default:
        return "";
    }
  }
  function Rs(e) {
    try {
      var t = "", a = null;
      do
        t += Ct(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var We = Object.prototype.hasOwnProperty, Sn = c.unstable_scheduleCallback, Si = c.unstable_cancelCallback, qa = c.unstable_shouldYield, Ha = c.unstable_requestPaint, tt = c.unstable_now, Os = c.unstable_getCurrentPriorityLevel, vl = c.unstable_ImmediatePriority, An = c.unstable_UserBlockingPriority, yl = c.unstable_NormalPriority, Us = c.unstable_LowPriority, Ai = c.unstable_IdlePriority, ji = c.log, m2 = c.unstable_setDisableYieldValue, bl = null, wt = null;
  function Yt(e) {
    if (typeof ji == "function" && m2(e), wt && typeof wt.setStrictMode == "function")
      try {
        wt.setStrictMode(bl, e);
      } catch {
      }
  }
  var bt = Math.clz32 ? Math.clz32 : Rt, h2 = Math.log, Za = Math.LN2;
  function Rt(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (h2(e) / Za | 0) | 0;
  }
  var Il = 256, Ga = 262144, ya = 4194304;
  function Qt(e) {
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
  function jn(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, s = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = l & 134217727;
    return h !== 0 ? (l = h & ~s, l !== 0 ? n = Qt(l) : (f &= h, f !== 0 ? n = Qt(f) : a || (a = h & ~e, a !== 0 && (n = Qt(a))))) : (h = l & ~s, h !== 0 ? n = Qt(h) : f !== 0 ? n = Qt(f) : a || (a = l & ~e, a !== 0 && (n = Qt(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & s) === 0 && (s = n & -n, a = t & -t, s >= a || s === 32 && (a & 4194048) !== 0) ? t : n;
  }
  function ba(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function p2(e, t) {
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
  function ea() {
    var e = ya;
    return ya <<= 1, (ya & 62914560) === 0 && (ya = 4194304), e;
  }
  function Ya(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function ht(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function En(e, t, a, l, n, s) {
    var f = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var h = e.entanglements, C = e.expirationTimes, M = e.hiddenUpdates;
    for (a = f & ~a; 0 < a; ) {
      var Z = 31 - bt(a), Q = 1 << Z;
      h[Z] = 0, C[Z] = -1;
      var B = M[Z];
      if (B !== null)
        for (M[Z] = null, Z = 0; Z < B.length; Z++) {
          var O = B[Z];
          O !== null && (O.lane &= -536870913);
        }
      a &= ~Q;
    }
    l !== 0 && Dn(e, l, 0), s !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(f & ~t));
  }
  function Dn(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - bt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Ei(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - bt(a), n = 1 << l;
      n & t | e[l] & t && (e[l] |= t), a &= ~n;
    }
  }
  function Ke(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : He(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function He(e) {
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
  function Di(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Mt() {
    var e = I.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : D4(e.type));
  }
  function Ln(e, t) {
    var a = I.p;
    try {
      return I.p = e, t();
    } finally {
      I.p = a;
    }
  }
  var Vt = Math.random().toString(36).slice(2), st = "__reactFiber$" + Vt, St = "__reactProps$" + Vt, Qa = "__reactContainer$" + Vt, xl = "__reactEvents$" + Vt, Va = "__reactListeners$" + Vt, g2 = "__reactHandles$" + Vt, qs = "__reactResources$" + Vt, Ma = "__reactMarker$" + Vt;
  function Li(e) {
    delete e[st], delete e[St], delete e[xl], delete e[Va], delete e[g2];
  }
  function Cl(e) {
    var t = e[st];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Qa] || a[st]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = f4(e); e !== null; ) {
            if (a = e[st]) return a;
            e = f4(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Ve(e) {
    if (e = e[st] || e[Qa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Xa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function wl(e) {
    var t = e[qs];
    return t || (t = e[qs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ct(e) {
    e[Ma] = !0;
  }
  var Hs = /* @__PURE__ */ new Set(), Mn = {};
  function $a(e, t) {
    xa(e, t), xa(e + "Capture", t);
  }
  function xa(e, t) {
    for (Mn[e] = t, e = 0; e < t.length; e++)
      Hs.add(t[e]);
  }
  var Mi = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pl = {}, Zs = {};
  function Gs(e) {
    return We.call(Zs, e) ? !0 : We.call(Pl, e) ? !1 : Mi.test(e) ? Zs[e] = !0 : (Pl[e] = !0, !1);
  }
  function Tn(e, t, a) {
    if (Gs(t))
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
  function Fa(e, t, a) {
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
  function Ca(e, t, a, l) {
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
  function Ot(e) {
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
  function Ys(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function v2(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, s = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(f) {
          a = "" + f, s.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(f) {
          a = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ti(e) {
    if (!e._valueTracker) {
      var t = Ys(e) ? "checked" : "value";
      e._valueTracker = v2(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Qs(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Ys(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function kn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var en = /[\n"\\]/g;
  function b(e) {
    return e.replace(
      en,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function j(e, t, a, l, n, s, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? ne(e, f, Ot(t)) : a != null ? ne(e, f, Ot(a)) : l != null && e.removeAttribute("value"), n == null && s != null && (e.defaultChecked = !!s), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Ot(h) : e.removeAttribute("name");
  }
  function $(e, t, a, l, n, s, f, h) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || a != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Ti(e);
        return;
      }
      a = a != null ? "" + Ot(a) : "", t = t != null ? "" + Ot(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = h ? e.checked : !!l, e.defaultChecked = !!l, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Ti(e);
  }
  function ne(e, t, a) {
    t === "number" && kn(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function de(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < a.length; n++)
        t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Ot(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function me(e, t, a) {
    if (t != null && (t = "" + Ot(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Ot(a) : "";
  }
  function re(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(u(92));
        if (Ce(l)) {
          if (1 < l.length) throw Error(u(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = Ot(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Ti(e);
  }
  function _e(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var rt = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ut(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || rt.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function wa(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var n in t)
        l = t[n], t.hasOwnProperty(n) && a[n] !== l && Ut(e, n, l);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Ut(e, s, t[s]);
  }
  function y2(e) {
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
  var G8 = /* @__PURE__ */ new Map([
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
  ]), Y8 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Vs(e) {
    return Y8.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ka() {
  }
  var b2 = null;
  function x2(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Bn = null, zn = null;
  function ac(e) {
    var t = Ve(e);
    if (t && (e = t.stateNode)) {
      var a = e[St] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (j(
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
              'input[name="' + b(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[St] || null;
                if (!n) throw Error(u(90));
                j(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && Qs(l);
          }
          break e;
        case "textarea":
          me(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && de(e, !!a.multiple, t, !1);
      }
    }
  }
  var C2 = !1;
  function lc(e, t, a) {
    if (C2) return e(t, a);
    C2 = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (C2 = !1, (Bn !== null || zn !== null) && (B1(), Bn && (t = Bn, e = zn, zn = Bn = null, ac(t), e)))
        for (t = 0; t < e.length; t++) ac(e[t]);
    }
  }
  function ki(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[St] || null;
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
        u(231, t, typeof a)
      );
    return a;
  }
  var Ja = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), w2 = !1;
  if (Ja)
    try {
      var Bi = {};
      Object.defineProperty(Bi, "passive", {
        get: function() {
          w2 = !0;
        }
      }), window.addEventListener("test", Bi, Bi), window.removeEventListener("test", Bi, Bi);
    } catch {
      w2 = !1;
    }
  var Sl = null, S2 = null, Xs = null;
  function nc() {
    if (Xs) return Xs;
    var e, t = S2, a = t.length, l, n = "value" in Sl ? Sl.value : Sl.textContent, s = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++) ;
    var f = a - e;
    for (l = 1; l <= f && t[a - l] === n[s - l]; l++) ;
    return Xs = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function $s(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Fs() {
    return !0;
  }
  function ic() {
    return !1;
  }
  function Xt(e) {
    function t(a, l, n, s, f) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = s, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(s) : s[h]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Fs : ic, this.isPropagationStopped = ic, this;
    }
    return x(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Fs);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Fs);
      },
      persist: function() {
      },
      isPersistent: Fs
    }), t;
  }
  var tn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ks = Xt(tn), zi = x({}, tn, { view: 0, detail: 0 }), Q8 = Xt(zi), A2, j2, Ni, Js = x({}, zi, {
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
    getModifierState: D2,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ni && (Ni && e.type === "mousemove" ? (A2 = e.screenX - Ni.screenX, j2 = e.screenY - Ni.screenY) : j2 = A2 = 0, Ni = e), A2);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : j2;
    }
  }), sc = Xt(Js), V8 = x({}, Js, { dataTransfer: 0 }), X8 = Xt(V8), $8 = x({}, zi, { relatedTarget: 0 }), E2 = Xt($8), F8 = x({}, tn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), K8 = Xt(F8), J8 = x({}, tn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), W8 = Xt(J8), I8 = x({}, tn, { data: 0 }), cc = Xt(I8), P8 = {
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
  }, eu = {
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
  }, tu = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function au(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = tu[e]) ? !!t[e] : !1;
  }
  function D2() {
    return au;
  }
  var lu = x({}, zi, {
    key: function(e) {
      if (e.key) {
        var t = P8[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = $s(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? eu[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: D2,
    charCode: function(e) {
      return e.type === "keypress" ? $s(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? $s(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), nu = Xt(lu), iu = x({}, Js, {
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
  }), rc = Xt(iu), su = x({}, zi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: D2
  }), cu = Xt(su), ru = x({}, tn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), uu = Xt(ru), ou = x({}, Js, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fu = Xt(ou), du = x({}, tn, {
    newState: 0,
    oldState: 0
  }), mu = Xt(du), hu = [9, 13, 27, 32], L2 = Ja && "CompositionEvent" in window, _i = null;
  Ja && "documentMode" in document && (_i = document.documentMode);
  var pu = Ja && "TextEvent" in window && !_i, uc = Ja && (!L2 || _i && 8 < _i && 11 >= _i), oc = " ", fc = !1;
  function dc(e, t) {
    switch (e) {
      case "keyup":
        return hu.indexOf(t.keyCode) !== -1;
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
  function mc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Nn = !1;
  function gu(e, t) {
    switch (e) {
      case "compositionend":
        return mc(t);
      case "keypress":
        return t.which !== 32 ? null : (fc = !0, oc);
      case "textInput":
        return e = t.data, e === oc && fc ? null : e;
      default:
        return null;
    }
  }
  function vu(e, t) {
    if (Nn)
      return e === "compositionend" || !L2 && dc(e, t) ? (e = nc(), Xs = S2 = Sl = null, Nn = !1, e) : null;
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
        return uc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var yu = {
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
  function hc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!yu[e.type] : t === "textarea";
  }
  function pc(e, t, a, l) {
    Bn ? zn ? zn.push(l) : zn = [l] : Bn = l, t = q1(t, "onChange"), 0 < t.length && (a = new Ks(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var Ri = null, Oi = null;
  function bu(e) {
    W6(e, 0);
  }
  function Ws(e) {
    var t = Xa(e);
    if (Qs(t)) return e;
  }
  function gc(e, t) {
    if (e === "change") return t;
  }
  var vc = !1;
  if (Ja) {
    var M2;
    if (Ja) {
      var T2 = "oninput" in document;
      if (!T2) {
        var yc = document.createElement("div");
        yc.setAttribute("oninput", "return;"), T2 = typeof yc.oninput == "function";
      }
      M2 = T2;
    } else M2 = !1;
    vc = M2 && (!document.documentMode || 9 < document.documentMode);
  }
  function bc() {
    Ri && (Ri.detachEvent("onpropertychange", xc), Oi = Ri = null);
  }
  function xc(e) {
    if (e.propertyName === "value" && Ws(Oi)) {
      var t = [];
      pc(
        t,
        Oi,
        e,
        x2(e)
      ), lc(bu, t);
    }
  }
  function xu(e, t, a) {
    e === "focusin" ? (bc(), Ri = t, Oi = a, Ri.attachEvent("onpropertychange", xc)) : e === "focusout" && bc();
  }
  function Cu(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ws(Oi);
  }
  function wu(e, t) {
    if (e === "click") return Ws(t);
  }
  function Su(e, t) {
    if (e === "input" || e === "change")
      return Ws(t);
  }
  function Au(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ta = typeof Object.is == "function" ? Object.is : Au;
  function Ui(e, t) {
    if (ta(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!We.call(t, n) || !ta(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Cc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function wc(e, t) {
    var a = Cc(e);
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
      a = Cc(a);
    }
  }
  function Sc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Sc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ac(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = kn(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = kn(e.document);
    }
    return t;
  }
  function k2(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var ju = Ja && "documentMode" in document && 11 >= document.documentMode, _n = null, B2 = null, qi = null, z2 = !1;
  function jc(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    z2 || _n == null || _n !== kn(l) || (l = _n, "selectionStart" in l && k2(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), qi && Ui(qi, l) || (qi = l, l = q1(B2, "onSelect"), 0 < l.length && (t = new Ks(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = _n)));
  }
  function an(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Rn = {
    animationend: an("Animation", "AnimationEnd"),
    animationiteration: an("Animation", "AnimationIteration"),
    animationstart: an("Animation", "AnimationStart"),
    transitionrun: an("Transition", "TransitionRun"),
    transitionstart: an("Transition", "TransitionStart"),
    transitioncancel: an("Transition", "TransitionCancel"),
    transitionend: an("Transition", "TransitionEnd")
  }, N2 = {}, Ec = {};
  Ja && (Ec = document.createElement("div").style, "AnimationEvent" in window || (delete Rn.animationend.animation, delete Rn.animationiteration.animation, delete Rn.animationstart.animation), "TransitionEvent" in window || delete Rn.transitionend.transition);
  function ln(e) {
    if (N2[e]) return N2[e];
    if (!Rn[e]) return e;
    var t = Rn[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Ec)
        return N2[e] = t[a];
    return e;
  }
  var Dc = ln("animationend"), Lc = ln("animationiteration"), Mc = ln("animationstart"), Eu = ln("transitionrun"), Du = ln("transitionstart"), Lu = ln("transitioncancel"), Tc = ln("transitionend"), kc = /* @__PURE__ */ new Map(), _2 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  _2.push("scrollEnd");
  function Sa(e, t) {
    kc.set(e, t), $a(t, [e]);
  }
  var Is = typeof reportError == "function" ? reportError : function(e) {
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
  }, ra = [], On = 0, R2 = 0;
  function Ps() {
    for (var e = On, t = R2 = On = 0; t < e; ) {
      var a = ra[t];
      ra[t++] = null;
      var l = ra[t];
      ra[t++] = null;
      var n = ra[t];
      ra[t++] = null;
      var s = ra[t];
      if (ra[t++] = null, l !== null && n !== null) {
        var f = l.pending;
        f === null ? n.next = n : (n.next = f.next, f.next = n), l.pending = n;
      }
      s !== 0 && Bc(a, n, s);
    }
  }
  function e1(e, t, a, l) {
    ra[On++] = e, ra[On++] = t, ra[On++] = a, ra[On++] = l, R2 |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function O2(e, t, a, l) {
    return e1(e, t, a, l), t1(e);
  }
  function nn(e, t) {
    return e1(e, null, null, t), t1(e);
  }
  function Bc(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, s = e.return; s !== null; )
      s.childLanes |= a, l = s.alternate, l !== null && (l.childLanes |= a), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (n = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, n && t !== null && (n = 31 - bt(a), e = s.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), s) : null;
  }
  function t1(e) {
    if (50 < cs)
      throw cs = 0, X3 = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Un = {};
  function Mu(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function aa(e, t, a, l) {
    return new Mu(e, t, a, l);
  }
  function U2(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Wa(e, t) {
    var a = e.alternate;
    return a === null ? (a = aa(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function zc(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function a1(e, t, a, l, n, s) {
    var f = 0;
    if (l = e, typeof e == "function") U2(e) && (f = 1);
    else if (typeof e == "string")
      f = _o(
        e,
        a,
        te.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case W:
          return e = aa(31, a, t, n), e.elementType = W, e.lanes = s, e;
        case F:
          return sn(a.children, n, s, t);
        case X:
          f = 8, n |= 24;
          break;
        case H:
          return e = aa(12, a, t, n | 2), e.elementType = H, e.lanes = s, e;
        case K:
          return e = aa(13, a, t, n), e.elementType = K, e.lanes = s, e;
        case he:
          return e = aa(19, a, t, n), e.elementType = he, e.lanes = s, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ee:
                f = 10;
                break e;
              case _:
                f = 9;
                break e;
              case le:
                f = 11;
                break e;
              case P:
                f = 14;
                break e;
              case D:
                f = 16, l = null;
                break e;
            }
          f = 29, a = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = aa(f, a, t, n), t.elementType = e, t.type = l, t.lanes = s, t;
  }
  function sn(e, t, a, l) {
    return e = aa(7, e, l, t), e.lanes = a, e;
  }
  function q2(e, t, a) {
    return e = aa(6, e, null, t), e.lanes = a, e;
  }
  function Nc(e) {
    var t = aa(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function H2(e, t, a) {
    return t = aa(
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
  var _c = /* @__PURE__ */ new WeakMap();
  function ua(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = _c.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Rs(t)
      }, _c.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Rs(t)
    };
  }
  var qn = [], Hn = 0, l1 = null, Hi = 0, oa = [], fa = 0, Al = null, Ta = 1, ka = "";
  function Ia(e, t) {
    qn[Hn++] = Hi, qn[Hn++] = l1, l1 = e, Hi = t;
  }
  function Rc(e, t, a) {
    oa[fa++] = Ta, oa[fa++] = ka, oa[fa++] = Al, Al = e;
    var l = Ta;
    e = ka;
    var n = 32 - bt(l) - 1;
    l &= ~(1 << n), a += 1;
    var s = 32 - bt(t) + n;
    if (30 < s) {
      var f = n - n % 5;
      s = (l & (1 << f) - 1).toString(32), l >>= f, n -= f, Ta = 1 << 32 - bt(t) + n | a << n | l, ka = s + e;
    } else
      Ta = 1 << s | a << n | l, ka = e;
  }
  function Z2(e) {
    e.return !== null && (Ia(e, 1), Rc(e, 1, 0));
  }
  function G2(e) {
    for (; e === l1; )
      l1 = qn[--Hn], qn[Hn] = null, Hi = qn[--Hn], qn[Hn] = null;
    for (; e === Al; )
      Al = oa[--fa], oa[fa] = null, ka = oa[--fa], oa[fa] = null, Ta = oa[--fa], oa[fa] = null;
  }
  function Oc(e, t) {
    oa[fa++] = Ta, oa[fa++] = ka, oa[fa++] = Al, Ta = t.id, ka = t.overflow, Al = e;
  }
  var At = null, Xe = null, De = !1, jl = null, da = !1, Y2 = Error(u(519));
  function El(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Zi(ua(t, e)), Y2;
  }
  function Uc(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[st] = e, t[St] = l, a) {
      case "dialog":
        Ae("cancel", t), Ae("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ae("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < us.length; a++)
          Ae(us[a], t);
        break;
      case "source":
        Ae("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ae("error", t), Ae("load", t);
        break;
      case "details":
        Ae("toggle", t);
        break;
      case "input":
        Ae("invalid", t), $(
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
        Ae("invalid", t);
        break;
      case "textarea":
        Ae("invalid", t), re(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || t4(t.textContent, a) ? (l.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), l.onScroll != null && Ae("scroll", t), l.onScrollEnd != null && Ae("scrollend", t), l.onClick != null && (t.onclick = Ka), t = !0) : t = !1, t || El(e, !0);
  }
  function qc(e) {
    for (At = e.return; At; )
      switch (At.tag) {
        case 5:
        case 31:
        case 13:
          da = !1;
          return;
        case 27:
        case 3:
          da = !0;
          return;
        default:
          At = At.return;
      }
  }
  function Zn(e) {
    if (e !== At) return !1;
    if (!De) return qc(e), De = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || c0(e.type, e.memoizedProps)), a = !a), a && Xe && El(e), qc(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Xe = o4(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Xe = o4(e);
    } else
      t === 27 ? (t = Xe, Hl(e.type) ? (e = d0, d0 = null, Xe = e) : Xe = t) : Xe = At ? ha(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cn() {
    Xe = At = null, De = !1;
  }
  function Q2() {
    var e = jl;
    return e !== null && (Jt === null ? Jt = e : Jt.push.apply(
      Jt,
      e
    ), jl = null), e;
  }
  function Zi(e) {
    jl === null ? jl = [e] : jl.push(e);
  }
  var V2 = w(null), rn = null, Pa = null;
  function Dl(e, t, a) {
    ae(V2, t._currentValue), t._currentValue = a;
  }
  function el(e) {
    e._currentValue = V2.current, Y(V2);
  }
  function X2(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function $2(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var s = n.dependencies;
      if (s !== null) {
        var f = n.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var h = s;
          s = n;
          for (var C = 0; C < t.length; C++)
            if (h.context === t[C]) {
              s.lanes |= a, h = s.alternate, h !== null && (h.lanes |= a), X2(
                s.return,
                a,
                e
              ), l || (f = null);
              break e;
            }
          s = h.next;
        }
      } else if (n.tag === 18) {
        if (f = n.return, f === null) throw Error(u(341));
        f.lanes |= a, s = f.alternate, s !== null && (s.lanes |= a), X2(f, a, e), f = null;
      } else f = n.child;
      if (f !== null) f.return = n;
      else
        for (f = n; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (n = f.sibling, n !== null) {
            n.return = f.return, f = n;
            break;
          }
          f = f.return;
        }
      n = f;
    }
  }
  function Gn(e, t, a, l) {
    e = null;
    for (var n = t, s = !1; n !== null; ) {
      if (!s) {
        if ((n.flags & 524288) !== 0) s = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var f = n.alternate;
        if (f === null) throw Error(u(387));
        if (f = f.memoizedProps, f !== null) {
          var h = n.type;
          ta(n.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (n === Le.current) {
        if (f = n.alternate, f === null) throw Error(u(387));
        f.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(hs) : e = [hs]);
      }
      n = n.return;
    }
    e !== null && $2(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function n1(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ta(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function un(e) {
    rn = e, Pa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function jt(e) {
    return Hc(rn, e);
  }
  function i1(e, t) {
    return rn === null && un(e), Hc(e, t);
  }
  function Hc(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Pa === null) {
      if (e === null) throw Error(u(308));
      Pa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Pa = Pa.next = t;
    return a;
  }
  var Tu = typeof AbortController < "u" ? AbortController : function() {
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
  }, ku = c.unstable_scheduleCallback, Bu = c.unstable_NormalPriority, ut = {
    $$typeof: ee,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function F2() {
    return {
      controller: new Tu(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Gi(e) {
    e.refCount--, e.refCount === 0 && ku(Bu, function() {
      e.controller.abort();
    });
  }
  var Yi = null, K2 = 0, Yn = 0, Qn = null;
  function zu(e, t) {
    if (Yi === null) {
      var a = Yi = [];
      K2 = 0, Yn = I3(), Qn = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return K2++, t.then(Zc, Zc), t;
  }
  function Zc() {
    if (--K2 === 0 && Yi !== null) {
      Qn !== null && (Qn.status = "fulfilled");
      var e = Yi;
      Yi = null, Yn = 0, Qn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Nu(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        a.push(n);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var n = 0; n < a.length; n++) (0, a[n])(t);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
          (0, a[n])(void 0);
      }
    ), l;
  }
  var Gc = N.S;
  N.S = function(e, t) {
    j6 = tt(), typeof t == "object" && t !== null && typeof t.then == "function" && zu(e, t), Gc !== null && Gc(e, t);
  };
  var on = w(null);
  function J2() {
    var e = on.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function s1(e, t) {
    t === null ? ae(on, on.current) : ae(on, t.pool);
  }
  function Yc() {
    var e = J2();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var Vn = Error(u(460)), W2 = Error(u(474)), c1 = Error(u(542)), r1 = { then: function() {
  } };
  function Qc(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Vc(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Ka, Ka), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, $c(e), e;
      default:
        if (typeof t.status == "string") t.then(Ka, Ka);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, $c(e), e;
        }
        throw dn = t, Vn;
    }
  }
  function fn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (dn = a, Vn) : a;
    }
  }
  var dn = null;
  function Xc() {
    if (dn === null) throw Error(u(459));
    var e = dn;
    return dn = null, e;
  }
  function $c(e) {
    if (e === Vn || e === c1)
      throw Error(u(483));
  }
  var Xn = null, Qi = 0;
  function u1(e) {
    var t = Qi;
    return Qi += 1, Xn === null && (Xn = []), Vc(Xn, e, t);
  }
  function Vi(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function o1(e, t) {
    throw t.$$typeof === z ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Fc(e) {
    function t(E, A) {
      if (e) {
        var L = E.deletions;
        L === null ? (E.deletions = [A], E.flags |= 16) : L.push(A);
      }
    }
    function a(E, A) {
      if (!e) return null;
      for (; A !== null; )
        t(E, A), A = A.sibling;
      return null;
    }
    function l(E) {
      for (var A = /* @__PURE__ */ new Map(); E !== null; )
        E.key !== null ? A.set(E.key, E) : A.set(E.index, E), E = E.sibling;
      return A;
    }
    function n(E, A) {
      return E = Wa(E, A), E.index = 0, E.sibling = null, E;
    }
    function s(E, A, L) {
      return E.index = L, e ? (L = E.alternate, L !== null ? (L = L.index, L < A ? (E.flags |= 67108866, A) : L) : (E.flags |= 67108866, A)) : (E.flags |= 1048576, A);
    }
    function f(E) {
      return e && E.alternate === null && (E.flags |= 67108866), E;
    }
    function h(E, A, L, G) {
      return A === null || A.tag !== 6 ? (A = q2(L, E.mode, G), A.return = E, A) : (A = n(A, L), A.return = E, A);
    }
    function C(E, A, L, G) {
      var ue = L.type;
      return ue === F ? Z(
        E,
        A,
        L.props.children,
        G,
        L.key
      ) : A !== null && (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === D && fn(ue) === A.type) ? (A = n(A, L.props), Vi(A, L), A.return = E, A) : (A = a1(
        L.type,
        L.key,
        L.props,
        null,
        E.mode,
        G
      ), Vi(A, L), A.return = E, A);
    }
    function M(E, A, L, G) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== L.containerInfo || A.stateNode.implementation !== L.implementation ? (A = H2(L, E.mode, G), A.return = E, A) : (A = n(A, L.children || []), A.return = E, A);
    }
    function Z(E, A, L, G, ue) {
      return A === null || A.tag !== 7 ? (A = sn(
        L,
        E.mode,
        G,
        ue
      ), A.return = E, A) : (A = n(A, L), A.return = E, A);
    }
    function Q(E, A, L) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = q2(
          "" + A,
          E.mode,
          L
        ), A.return = E, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case T:
            return L = a1(
              A.type,
              A.key,
              A.props,
              null,
              E.mode,
              L
            ), Vi(L, A), L.return = E, L;
          case V:
            return A = H2(
              A,
              E.mode,
              L
            ), A.return = E, A;
          case D:
            return A = fn(A), Q(E, A, L);
        }
        if (Ce(A) || U(A))
          return A = sn(
            A,
            E.mode,
            L,
            null
          ), A.return = E, A;
        if (typeof A.then == "function")
          return Q(E, u1(A), L);
        if (A.$$typeof === ee)
          return Q(
            E,
            i1(E, A),
            L
          );
        o1(E, A);
      }
      return null;
    }
    function B(E, A, L, G) {
      var ue = A !== null ? A.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return ue !== null ? null : h(E, A, "" + L, G);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case T:
            return L.key === ue ? C(E, A, L, G) : null;
          case V:
            return L.key === ue ? M(E, A, L, G) : null;
          case D:
            return L = fn(L), B(E, A, L, G);
        }
        if (Ce(L) || U(L))
          return ue !== null ? null : Z(E, A, L, G, null);
        if (typeof L.then == "function")
          return B(
            E,
            A,
            u1(L),
            G
          );
        if (L.$$typeof === ee)
          return B(
            E,
            A,
            i1(E, L),
            G
          );
        o1(E, L);
      }
      return null;
    }
    function O(E, A, L, G, ue) {
      if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
        return E = E.get(L) || null, h(A, E, "" + G, ue);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case T:
            return E = E.get(
              G.key === null ? L : G.key
            ) || null, C(A, E, G, ue);
          case V:
            return E = E.get(
              G.key === null ? L : G.key
            ) || null, M(A, E, G, ue);
          case D:
            return G = fn(G), O(
              E,
              A,
              L,
              G,
              ue
            );
        }
        if (Ce(G) || U(G))
          return E = E.get(L) || null, Z(A, E, G, ue, null);
        if (typeof G.then == "function")
          return O(
            E,
            A,
            L,
            u1(G),
            ue
          );
        if (G.$$typeof === ee)
          return O(
            E,
            A,
            L,
            i1(A, G),
            ue
          );
        o1(A, G);
      }
      return null;
    }
    function ie(E, A, L, G) {
      for (var ue = null, ke = null, se = A, xe = A = 0, Ee = null; se !== null && xe < L.length; xe++) {
        se.index > xe ? (Ee = se, se = null) : Ee = se.sibling;
        var Be = B(
          E,
          se,
          L[xe],
          G
        );
        if (Be === null) {
          se === null && (se = Ee);
          break;
        }
        e && se && Be.alternate === null && t(E, se), A = s(Be, A, xe), ke === null ? ue = Be : ke.sibling = Be, ke = Be, se = Ee;
      }
      if (xe === L.length)
        return a(E, se), De && Ia(E, xe), ue;
      if (se === null) {
        for (; xe < L.length; xe++)
          se = Q(E, L[xe], G), se !== null && (A = s(
            se,
            A,
            xe
          ), ke === null ? ue = se : ke.sibling = se, ke = se);
        return De && Ia(E, xe), ue;
      }
      for (se = l(se); xe < L.length; xe++)
        Ee = O(
          se,
          E,
          xe,
          L[xe],
          G
        ), Ee !== null && (e && Ee.alternate !== null && se.delete(
          Ee.key === null ? xe : Ee.key
        ), A = s(
          Ee,
          A,
          xe
        ), ke === null ? ue = Ee : ke.sibling = Ee, ke = Ee);
      return e && se.forEach(function(Vl) {
        return t(E, Vl);
      }), De && Ia(E, xe), ue;
    }
    function fe(E, A, L, G) {
      if (L == null) throw Error(u(151));
      for (var ue = null, ke = null, se = A, xe = A = 0, Ee = null, Be = L.next(); se !== null && !Be.done; xe++, Be = L.next()) {
        se.index > xe ? (Ee = se, se = null) : Ee = se.sibling;
        var Vl = B(E, se, Be.value, G);
        if (Vl === null) {
          se === null && (se = Ee);
          break;
        }
        e && se && Vl.alternate === null && t(E, se), A = s(Vl, A, xe), ke === null ? ue = Vl : ke.sibling = Vl, ke = Vl, se = Ee;
      }
      if (Be.done)
        return a(E, se), De && Ia(E, xe), ue;
      if (se === null) {
        for (; !Be.done; xe++, Be = L.next())
          Be = Q(E, Be.value, G), Be !== null && (A = s(Be, A, xe), ke === null ? ue = Be : ke.sibling = Be, ke = Be);
        return De && Ia(E, xe), ue;
      }
      for (se = l(se); !Be.done; xe++, Be = L.next())
        Be = O(se, E, xe, Be.value, G), Be !== null && (e && Be.alternate !== null && se.delete(Be.key === null ? xe : Be.key), A = s(Be, A, xe), ke === null ? ue = Be : ke.sibling = Be, ke = Be);
      return e && se.forEach(function(Xo) {
        return t(E, Xo);
      }), De && Ia(E, xe), ue;
    }
    function Ye(E, A, L, G) {
      if (typeof L == "object" && L !== null && L.type === F && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case T:
            e: {
              for (var ue = L.key; A !== null; ) {
                if (A.key === ue) {
                  if (ue = L.type, ue === F) {
                    if (A.tag === 7) {
                      a(
                        E,
                        A.sibling
                      ), G = n(
                        A,
                        L.props.children
                      ), G.return = E, E = G;
                      break e;
                    }
                  } else if (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === D && fn(ue) === A.type) {
                    a(
                      E,
                      A.sibling
                    ), G = n(A, L.props), Vi(G, L), G.return = E, E = G;
                    break e;
                  }
                  a(E, A);
                  break;
                } else t(E, A);
                A = A.sibling;
              }
              L.type === F ? (G = sn(
                L.props.children,
                E.mode,
                G,
                L.key
              ), G.return = E, E = G) : (G = a1(
                L.type,
                L.key,
                L.props,
                null,
                E.mode,
                G
              ), Vi(G, L), G.return = E, E = G);
            }
            return f(E);
          case V:
            e: {
              for (ue = L.key; A !== null; ) {
                if (A.key === ue)
                  if (A.tag === 4 && A.stateNode.containerInfo === L.containerInfo && A.stateNode.implementation === L.implementation) {
                    a(
                      E,
                      A.sibling
                    ), G = n(A, L.children || []), G.return = E, E = G;
                    break e;
                  } else {
                    a(E, A);
                    break;
                  }
                else t(E, A);
                A = A.sibling;
              }
              G = H2(L, E.mode, G), G.return = E, E = G;
            }
            return f(E);
          case D:
            return L = fn(L), Ye(
              E,
              A,
              L,
              G
            );
        }
        if (Ce(L))
          return ie(
            E,
            A,
            L,
            G
          );
        if (U(L)) {
          if (ue = U(L), typeof ue != "function") throw Error(u(150));
          return L = ue.call(L), fe(
            E,
            A,
            L,
            G
          );
        }
        if (typeof L.then == "function")
          return Ye(
            E,
            A,
            u1(L),
            G
          );
        if (L.$$typeof === ee)
          return Ye(
            E,
            A,
            i1(E, L),
            G
          );
        o1(E, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, A !== null && A.tag === 6 ? (a(E, A.sibling), G = n(A, L), G.return = E, E = G) : (a(E, A), G = q2(L, E.mode, G), G.return = E, E = G), f(E)) : a(E, A);
    }
    return function(E, A, L, G) {
      try {
        Qi = 0;
        var ue = Ye(
          E,
          A,
          L,
          G
        );
        return Xn = null, ue;
      } catch (se) {
        if (se === Vn || se === c1) throw se;
        var ke = aa(29, se, null, E.mode);
        return ke.lanes = G, ke.return = E, ke;
      } finally {
      }
    };
  }
  var mn = Fc(!0), Kc = Fc(!1), Ll = !1;
  function I2(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function P2(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ml(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Tl(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ne & 2) !== 0) {
      var n = l.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = t1(e), Bc(e, null, a), t;
    }
    return e1(e, l, t, a), t1(e);
  }
  function Xi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Ei(e, a);
    }
  }
  function e3(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, s = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var f = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          s === null ? n = s = f : s = s.next = f, a = a.next;
        } while (a !== null);
        s === null ? n = s = t : s = s.next = t;
      } else n = s = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: s,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var t3 = !1;
  function $i() {
    if (t3) {
      var e = Qn;
      if (e !== null) throw e;
    }
  }
  function Fi(e, t, a, l) {
    t3 = !1;
    var n = e.updateQueue;
    Ll = !1;
    var s = n.firstBaseUpdate, f = n.lastBaseUpdate, h = n.shared.pending;
    if (h !== null) {
      n.shared.pending = null;
      var C = h, M = C.next;
      C.next = null, f === null ? s = M : f.next = M, f = C;
      var Z = e.alternate;
      Z !== null && (Z = Z.updateQueue, h = Z.lastBaseUpdate, h !== f && (h === null ? Z.firstBaseUpdate = M : h.next = M, Z.lastBaseUpdate = C));
    }
    if (s !== null) {
      var Q = n.baseState;
      f = 0, Z = M = C = null, h = s;
      do {
        var B = h.lane & -536870913, O = B !== h.lane;
        if (O ? (je & B) === B : (l & B) === B) {
          B !== 0 && B === Yn && (t3 = !0), Z !== null && (Z = Z.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var ie = e, fe = h;
            B = t;
            var Ye = a;
            switch (fe.tag) {
              case 1:
                if (ie = fe.payload, typeof ie == "function") {
                  Q = ie.call(Ye, Q, B);
                  break e;
                }
                Q = ie;
                break e;
              case 3:
                ie.flags = ie.flags & -65537 | 128;
              case 0:
                if (ie = fe.payload, B = typeof ie == "function" ? ie.call(Ye, Q, B) : ie, B == null) break e;
                Q = x({}, Q, B);
                break e;
              case 2:
                Ll = !0;
            }
          }
          B = h.callback, B !== null && (e.flags |= 64, O && (e.flags |= 8192), O = n.callbacks, O === null ? n.callbacks = [B] : O.push(B));
        } else
          O = {
            lane: B,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, Z === null ? (M = Z = O, C = Q) : Z = Z.next = O, f |= B;
        if (h = h.next, h === null) {
          if (h = n.shared.pending, h === null)
            break;
          O = h, h = O.next, O.next = null, n.lastBaseUpdate = O, n.shared.pending = null;
        }
      } while (!0);
      Z === null && (C = Q), n.baseState = C, n.firstBaseUpdate = M, n.lastBaseUpdate = Z, s === null && (n.shared.lanes = 0), _l |= f, e.lanes = f, e.memoizedState = Q;
    }
  }
  function Jc(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Wc(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Jc(a[e], t);
  }
  var $n = w(null), f1 = w(0);
  function Ic(e, t) {
    e = ul, ae(f1, e), ae($n, t), ul = e | t.baseLanes;
  }
  function a3() {
    ae(f1, ul), ae($n, $n.current);
  }
  function l3() {
    ul = f1.current, Y($n), Y(f1);
  }
  var la = w(null), ma = null;
  function kl(e) {
    var t = e.alternate;
    ae(at, at.current & 1), ae(la, e), ma === null && (t === null || $n.current !== null || t.memoizedState !== null) && (ma = e);
  }
  function n3(e) {
    ae(at, at.current), ae(la, e), ma === null && (ma = e);
  }
  function Pc(e) {
    e.tag === 22 ? (ae(at, at.current), ae(la, e), ma === null && (ma = e)) : Bl();
  }
  function Bl() {
    ae(at, at.current), ae(la, la.current);
  }
  function na(e) {
    Y(la), ma === e && (ma = null), Y(at);
  }
  var at = w(0);
  function d1(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || o0(a) || f0(a)))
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
  var tl = 0, be = null, Ze = null, ot = null, m1 = !1, Fn = !1, hn = !1, h1 = 0, Ki = 0, Kn = null, _u = 0;
  function Ie() {
    throw Error(u(321));
  }
  function i3(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!ta(e[a], t[a])) return !1;
    return !0;
  }
  function s3(e, t, a, l, n, s) {
    return tl = s, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? Rr : C3, hn = !1, s = a(l, n), hn = !1, Fn && (s = tr(
      t,
      a,
      l,
      n
    )), er(e), s;
  }
  function er(e) {
    N.H = Ii;
    var t = Ze !== null && Ze.next !== null;
    if (tl = 0, ot = Ze = be = null, m1 = !1, Ki = 0, Kn = null, t) throw Error(u(300));
    e === null || ft || (e = e.dependencies, e !== null && n1(e) && (ft = !0));
  }
  function tr(e, t, a, l) {
    be = e;
    var n = 0;
    do {
      if (Fn && (Kn = null), Ki = 0, Fn = !1, 25 <= n) throw Error(u(301));
      if (n += 1, ot = Ze = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      N.H = Or, s = t(a, l);
    } while (Fn);
    return s;
  }
  function Ru() {
    var e = N.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ji(t) : t, e = e.useState()[0], (Ze !== null ? Ze.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function c3() {
    var e = h1 !== 0;
    return h1 = 0, e;
  }
  function r3(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function u3(e) {
    if (m1) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      m1 = !1;
    }
    tl = 0, ot = Ze = be = null, Fn = !1, Ki = h1 = 0, Kn = null;
  }
  function qt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ot === null ? be.memoizedState = ot = e : ot = ot.next = e, ot;
  }
  function lt() {
    if (Ze === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ze.next;
    var t = ot === null ? be.memoizedState : ot.next;
    if (t !== null)
      ot = t, Ze = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(u(467)) : Error(u(310));
      Ze = e, e = {
        memoizedState: Ze.memoizedState,
        baseState: Ze.baseState,
        baseQueue: Ze.baseQueue,
        queue: Ze.queue,
        next: null
      }, ot === null ? be.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function p1() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ji(e) {
    var t = Ki;
    return Ki += 1, Kn === null && (Kn = []), e = Vc(Kn, e, t), t = be, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? Rr : C3), e;
  }
  function g1(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ji(e);
      if (e.$$typeof === ee) return jt(e);
    }
    throw Error(u(438, String(e)));
  }
  function o3(e) {
    var t = null, a = be.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = be.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = p1(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = q;
    return t.index++, a;
  }
  function al(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function v1(e) {
    var t = lt();
    return f3(t, Ze, e);
  }
  function f3(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue, s = l.pending;
    if (s !== null) {
      if (n !== null) {
        var f = n.next;
        n.next = s.next, s.next = f;
      }
      t.baseQueue = n = s, l.pending = null;
    }
    if (s = e.baseState, n === null) e.memoizedState = s;
    else {
      t = n.next;
      var h = f = null, C = null, M = t, Z = !1;
      do {
        var Q = M.lane & -536870913;
        if (Q !== M.lane ? (je & Q) === Q : (tl & Q) === Q) {
          var B = M.revertLane;
          if (B === 0)
            C !== null && (C = C.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), Q === Yn && (Z = !0);
          else if ((tl & B) === B) {
            M = M.next, B === Yn && (Z = !0);
            continue;
          } else
            Q = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, C === null ? (h = C = Q, f = s) : C = C.next = Q, be.lanes |= B, _l |= B;
          Q = M.action, hn && a(s, Q), s = M.hasEagerState ? M.eagerState : a(s, Q);
        } else
          B = {
            lane: Q,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, C === null ? (h = C = B, f = s) : C = C.next = B, be.lanes |= Q, _l |= Q;
        M = M.next;
      } while (M !== null && M !== t);
      if (C === null ? f = s : C.next = h, !ta(s, e.memoizedState) && (ft = !0, Z && (a = Qn, a !== null)))
        throw a;
      e.memoizedState = s, e.baseState = f, e.baseQueue = C, l.lastRenderedState = s;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function d3(e) {
    var t = lt(), a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, n = a.pending, s = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var f = n = n.next;
      do
        s = e(s, f.action), f = f.next;
      while (f !== n);
      ta(s, t.memoizedState) || (ft = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), a.lastRenderedState = s;
    }
    return [s, l];
  }
  function ar(e, t, a) {
    var l = be, n = lt(), s = De;
    if (s) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var f = !ta(
      (Ze || n).memoizedState,
      a
    );
    if (f && (n.memoizedState = a, ft = !0), n = n.queue, p3(ir.bind(null, l, n, e), [
      e
    ]), n.getSnapshot !== t || f || ot !== null && ot.memoizedState.tag & 1) {
      if (l.flags |= 2048, Jn(
        9,
        { destroy: void 0 },
        nr.bind(
          null,
          l,
          n,
          a,
          t
        ),
        null
      ), Qe === null) throw Error(u(349));
      s || (tl & 127) !== 0 || lr(l, t, a);
    }
    return a;
  }
  function lr(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = p1(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function nr(e, t, a, l) {
    t.value = a, t.getSnapshot = l, sr(t) && cr(e);
  }
  function ir(e, t, a) {
    return a(function() {
      sr(t) && cr(e);
    });
  }
  function sr(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !ta(e, a);
    } catch {
      return !0;
    }
  }
  function cr(e) {
    var t = nn(e, 2);
    t !== null && Wt(t, e, 2);
  }
  function m3(e) {
    var t = qt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), hn) {
        Yt(!0);
        try {
          a();
        } finally {
          Yt(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: al,
      lastRenderedState: e
    }, t;
  }
  function rr(e, t, a, l) {
    return e.baseState = a, f3(
      e,
      Ze,
      typeof l == "function" ? l : al
    );
  }
  function Ou(e, t, a, l, n) {
    if (x1(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          s.listeners.push(f);
        }
      };
      N.T !== null ? a(!0) : s.isTransition = !1, l(s), a = t.pending, a === null ? (s.next = t.pending = s, ur(t, s)) : (s.next = a.next, t.pending = a.next = s);
    }
  }
  function ur(e, t) {
    var a = t.action, l = t.payload, n = e.state;
    if (t.isTransition) {
      var s = N.T, f = {};
      N.T = f;
      try {
        var h = a(n, l), C = N.S;
        C !== null && C(f, h), or(e, t, h);
      } catch (M) {
        h3(e, t, M);
      } finally {
        s !== null && f.types !== null && (s.types = f.types), N.T = s;
      }
    } else
      try {
        s = a(n, l), or(e, t, s);
      } catch (M) {
        h3(e, t, M);
      }
  }
  function or(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        fr(e, t, l);
      },
      function(l) {
        return h3(e, t, l);
      }
    ) : fr(e, t, a);
  }
  function fr(e, t, a) {
    t.status = "fulfilled", t.value = a, dr(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, ur(e, a)));
  }
  function h3(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, dr(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function dr(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function mr(e, t) {
    return t;
  }
  function hr(e, t) {
    if (De) {
      var a = Qe.formState;
      if (a !== null) {
        e: {
          var l = be;
          if (De) {
            if (Xe) {
              t: {
                for (var n = Xe, s = da; n.nodeType !== 8; ) {
                  if (!s) {
                    n = null;
                    break t;
                  }
                  if (n = ha(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                s = n.data, n = s === "F!" || s === "F" ? n : null;
              }
              if (n) {
                Xe = ha(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            El(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = qt(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: mr,
      lastRenderedState: t
    }, a.queue = l, a = zr.bind(
      null,
      be,
      l
    ), l.dispatch = a, l = m3(!1), s = x3.bind(
      null,
      be,
      !1,
      l.queue
    ), l = qt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, a = Ou.bind(
      null,
      be,
      n,
      s,
      a
    ), n.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function pr(e) {
    var t = lt();
    return gr(t, Ze, e);
  }
  function gr(e, t, a) {
    if (t = f3(
      e,
      t,
      mr
    )[0], e = v1(al)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Ji(t);
      } catch (f) {
        throw f === Vn ? c1 : f;
      }
    else l = t;
    t = lt();
    var n = t.queue, s = n.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, Jn(
      9,
      { destroy: void 0 },
      Uu.bind(null, n, a),
      null
    )), [l, s, e];
  }
  function Uu(e, t) {
    e.action = t;
  }
  function vr(e) {
    var t = lt(), a = Ze;
    if (a !== null)
      return gr(t, a, e);
    lt(), t = t.memoizedState, a = lt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Jn(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = be.updateQueue, t === null && (t = p1(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function yr() {
    return lt().memoizedState;
  }
  function y1(e, t, a, l) {
    var n = qt();
    be.flags |= e, n.memoizedState = Jn(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function b1(e, t, a, l) {
    var n = lt();
    l = l === void 0 ? null : l;
    var s = n.memoizedState.inst;
    Ze !== null && l !== null && i3(l, Ze.memoizedState.deps) ? n.memoizedState = Jn(t, s, a, l) : (be.flags |= e, n.memoizedState = Jn(
      1 | t,
      s,
      a,
      l
    ));
  }
  function br(e, t) {
    y1(8390656, 8, e, t);
  }
  function p3(e, t) {
    b1(2048, 8, e, t);
  }
  function qu(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = p1(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function xr(e) {
    var t = lt().memoizedState;
    return qu({ ref: t, nextImpl: e }), function() {
      if ((Ne & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Cr(e, t) {
    return b1(4, 2, e, t);
  }
  function wr(e, t) {
    return b1(4, 4, e, t);
  }
  function Sr(e, t) {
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
  function Ar(e, t, a) {
    a = a != null ? a.concat([e]) : null, b1(4, 4, Sr.bind(null, t, e), a);
  }
  function g3() {
  }
  function jr(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && i3(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Er(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && i3(t, l[1]))
      return l[0];
    if (l = e(), hn) {
      Yt(!0);
      try {
        e();
      } finally {
        Yt(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function v3(e, t, a) {
    return a === void 0 || (tl & 1073741824) !== 0 && (je & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = D6(), be.lanes |= e, _l |= e, a);
  }
  function Dr(e, t, a, l) {
    return ta(a, t) ? a : $n.current !== null ? (e = v3(e, a, l), ta(e, t) || (ft = !0), e) : (tl & 42) === 0 || (tl & 1073741824) !== 0 && (je & 261930) === 0 ? (ft = !0, e.memoizedState = a) : (e = D6(), be.lanes |= e, _l |= e, t);
  }
  function Lr(e, t, a, l, n) {
    var s = I.p;
    I.p = s !== 0 && 8 > s ? s : 8;
    var f = N.T, h = {};
    N.T = h, x3(e, !1, t, a);
    try {
      var C = n(), M = N.S;
      if (M !== null && M(h, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var Z = Nu(
          C,
          l
        );
        Wi(
          e,
          t,
          Z,
          ca(e)
        );
      } else
        Wi(
          e,
          t,
          l,
          ca(e)
        );
    } catch (Q) {
      Wi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Q },
        ca()
      );
    } finally {
      I.p = s, f !== null && h.types !== null && (f.types = h.types), N.T = f;
    }
  }
  function Hu() {
  }
  function y3(e, t, a, l) {
    if (e.tag !== 5) throw Error(u(476));
    var n = Mr(e).queue;
    Lr(
      e,
      n,
      t,
      ce,
      a === null ? Hu : function() {
        return Tr(e), a(l);
      }
    );
  }
  function Mr(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ce,
      baseState: ce,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: al,
        lastRenderedState: ce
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
        lastRenderedReducer: al,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Tr(e) {
    var t = Mr(e);
    t.next === null && (t = e.alternate.memoizedState), Wi(
      e,
      t.next.queue,
      {},
      ca()
    );
  }
  function b3() {
    return jt(hs);
  }
  function kr() {
    return lt().memoizedState;
  }
  function Br() {
    return lt().memoizedState;
  }
  function Zu(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = ca();
          e = Ml(a);
          var l = Tl(t, e, a);
          l !== null && (Wt(l, t, a), Xi(l, t, a)), t = { cache: F2() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Gu(e, t, a) {
    var l = ca();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, x1(e) ? Nr(t, a) : (a = O2(e, t, a, l), a !== null && (Wt(a, e, l), _r(a, t, l)));
  }
  function zr(e, t, a) {
    var l = ca();
    Wi(e, t, a, l);
  }
  function Wi(e, t, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (x1(e)) Nr(t, n);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var f = t.lastRenderedState, h = s(f, a);
          if (n.hasEagerState = !0, n.eagerState = h, ta(h, f))
            return e1(e, t, n, 0), Qe === null && Ps(), !1;
        } catch {
        } finally {
        }
      if (a = O2(e, t, n, l), a !== null)
        return Wt(a, e, l), _r(a, t, l), !0;
    }
    return !1;
  }
  function x3(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: I3(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, x1(e)) {
      if (t) throw Error(u(479));
    } else
      t = O2(
        e,
        a,
        l,
        2
      ), t !== null && Wt(t, e, 2);
  }
  function x1(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function Nr(e, t) {
    Fn = m1 = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function _r(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Ei(e, a);
    }
  }
  var Ii = {
    readContext: jt,
    use: g1,
    useCallback: Ie,
    useContext: Ie,
    useEffect: Ie,
    useImperativeHandle: Ie,
    useLayoutEffect: Ie,
    useInsertionEffect: Ie,
    useMemo: Ie,
    useReducer: Ie,
    useRef: Ie,
    useState: Ie,
    useDebugValue: Ie,
    useDeferredValue: Ie,
    useTransition: Ie,
    useSyncExternalStore: Ie,
    useId: Ie,
    useHostTransitionStatus: Ie,
    useFormState: Ie,
    useActionState: Ie,
    useOptimistic: Ie,
    useMemoCache: Ie,
    useCacheRefresh: Ie
  };
  Ii.useEffectEvent = Ie;
  var Rr = {
    readContext: jt,
    use: g1,
    useCallback: function(e, t) {
      return qt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: jt,
    useEffect: br,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, y1(
        4194308,
        4,
        Sr.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return y1(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      y1(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = qt();
      t = t === void 0 ? null : t;
      var l = e();
      if (hn) {
        Yt(!0);
        try {
          e();
        } finally {
          Yt(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = qt();
      if (a !== void 0) {
        var n = a(t);
        if (hn) {
          Yt(!0);
          try {
            a(t);
          } finally {
            Yt(!1);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = Gu.bind(
        null,
        be,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = qt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = m3(e);
      var t = e.queue, a = zr.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: g3,
    useDeferredValue: function(e, t) {
      var a = qt();
      return v3(a, e, t);
    },
    useTransition: function() {
      var e = m3(!1);
      return e = Lr.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), qt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = be, n = qt();
      if (De) {
        if (a === void 0)
          throw Error(u(407));
        a = a();
      } else {
        if (a = t(), Qe === null)
          throw Error(u(349));
        (je & 127) !== 0 || lr(l, t, a);
      }
      n.memoizedState = a;
      var s = { value: a, getSnapshot: t };
      return n.queue = s, br(ir.bind(null, l, s, e), [
        e
      ]), l.flags |= 2048, Jn(
        9,
        { destroy: void 0 },
        nr.bind(
          null,
          l,
          s,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = qt(), t = Qe.identifierPrefix;
      if (De) {
        var a = ka, l = Ta;
        a = (l & ~(1 << 32 - bt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = h1++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = _u++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: b3,
    useFormState: hr,
    useActionState: hr,
    useOptimistic: function(e) {
      var t = qt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = x3.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: o3,
    useCacheRefresh: function() {
      return qt().memoizedState = Zu.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = qt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ne & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, C3 = {
    readContext: jt,
    use: g1,
    useCallback: jr,
    useContext: jt,
    useEffect: p3,
    useImperativeHandle: Ar,
    useInsertionEffect: Cr,
    useLayoutEffect: wr,
    useMemo: Er,
    useReducer: v1,
    useRef: yr,
    useState: function() {
      return v1(al);
    },
    useDebugValue: g3,
    useDeferredValue: function(e, t) {
      var a = lt();
      return Dr(
        a,
        Ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = v1(al)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ji(e),
        t
      ];
    },
    useSyncExternalStore: ar,
    useId: kr,
    useHostTransitionStatus: b3,
    useFormState: pr,
    useActionState: pr,
    useOptimistic: function(e, t) {
      var a = lt();
      return rr(a, Ze, e, t);
    },
    useMemoCache: o3,
    useCacheRefresh: Br
  };
  C3.useEffectEvent = xr;
  var Or = {
    readContext: jt,
    use: g1,
    useCallback: jr,
    useContext: jt,
    useEffect: p3,
    useImperativeHandle: Ar,
    useInsertionEffect: Cr,
    useLayoutEffect: wr,
    useMemo: Er,
    useReducer: d3,
    useRef: yr,
    useState: function() {
      return d3(al);
    },
    useDebugValue: g3,
    useDeferredValue: function(e, t) {
      var a = lt();
      return Ze === null ? v3(a, e, t) : Dr(
        a,
        Ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = d3(al)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ji(e),
        t
      ];
    },
    useSyncExternalStore: ar,
    useId: kr,
    useHostTransitionStatus: b3,
    useFormState: vr,
    useActionState: vr,
    useOptimistic: function(e, t) {
      var a = lt();
      return Ze !== null ? rr(a, Ze, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: o3,
    useCacheRefresh: Br
  };
  Or.useEffectEvent = xr;
  function w3(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : x({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var S3 = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = ca(), n = Ml(l);
      n.payload = t, a != null && (n.callback = a), t = Tl(e, n, l), t !== null && (Wt(t, e, l), Xi(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = ca(), n = Ml(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = Tl(e, n, l), t !== null && (Wt(t, e, l), Xi(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = ca(), l = Ml(a);
      l.tag = 2, t != null && (l.callback = t), t = Tl(e, l, a), t !== null && (Wt(t, e, a), Xi(t, e, a));
    }
  };
  function Ur(e, t, a, l, n, s, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, s, f) : t.prototype && t.prototype.isPureReactComponent ? !Ui(a, l) || !Ui(n, s) : !0;
  }
  function qr(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && S3.enqueueReplaceState(t, t.state, null);
  }
  function pn(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = x({}, a));
      for (var n in e)
        a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function Hr(e) {
    Is(e);
  }
  function Zr(e) {
    console.error(e);
  }
  function Gr(e) {
    Is(e);
  }
  function C1(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Yr(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function A3(e, t, a) {
    return a = Ml(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      C1(e, t);
    }, a;
  }
  function Qr(e) {
    return e = Ml(e), e.tag = 3, e;
  }
  function Vr(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var s = l.value;
      e.payload = function() {
        return n(s);
      }, e.callback = function() {
        Yr(t, a, l);
      };
    }
    var f = a.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      Yr(t, a, l), typeof n != "function" && (Rl === null ? Rl = /* @__PURE__ */ new Set([this]) : Rl.add(this));
      var h = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Yu(e, t, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Gn(
        t,
        a,
        n,
        !0
      ), a = la.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return ma === null ? z1() : a.alternate === null && Pe === 0 && (Pe = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === r1 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), K3(e, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === r1 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), K3(e, l, n)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return K3(e, l, n), z1(), !1;
    }
    if (De)
      return t = la.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== Y2 && (e = Error(u(422), { cause: l }), Zi(ua(e, a)))) : (l !== Y2 && (t = Error(u(423), {
        cause: l
      }), Zi(
        ua(t, a)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = ua(l, a), n = A3(
        e.stateNode,
        l,
        n
      ), e3(e, n), Pe !== 4 && (Pe = 2)), !1;
    var s = Error(u(520), { cause: l });
    if (s = ua(s, a), ss === null ? ss = [s] : ss.push(s), Pe !== 4 && (Pe = 2), t === null) return !0;
    l = ua(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = n & -n, a.lanes |= e, e = A3(a.stateNode, l, e), e3(a, e), !1;
        case 1:
          if (t = a.type, s = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Rl === null || !Rl.has(s))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = Qr(n), Vr(
              n,
              e,
              a,
              l
            ), e3(a, n), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var j3 = Error(u(461)), ft = !1;
  function Et(e, t, a, l) {
    t.child = e === null ? Kc(t, null, a, l) : mn(
      t,
      e.child,
      a,
      l
    );
  }
  function Xr(e, t, a, l, n) {
    a = a.render;
    var s = t.ref;
    if ("ref" in l) {
      var f = {};
      for (var h in l)
        h !== "ref" && (f[h] = l[h]);
    } else f = l;
    return un(t), l = s3(
      e,
      t,
      a,
      f,
      s,
      n
    ), h = c3(), e !== null && !ft ? (r3(e, t, n), ll(e, t, n)) : (De && h && Z2(t), t.flags |= 1, Et(e, t, l, n), t.child);
  }
  function $r(e, t, a, l, n) {
    if (e === null) {
      var s = a.type;
      return typeof s == "function" && !U2(s) && s.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = s, Fr(
        e,
        t,
        s,
        l,
        n
      )) : (e = a1(
        a.type,
        null,
        l,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !z3(e, n)) {
      var f = s.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ui, a(f, l) && e.ref === t.ref)
        return ll(e, t, n);
    }
    return t.flags |= 1, e = Wa(s, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Fr(e, t, a, l, n) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Ui(s, l) && e.ref === t.ref)
        if (ft = !1, t.pendingProps = l = s, z3(e, n))
          (e.flags & 131072) !== 0 && (ft = !0);
        else
          return t.lanes = e.lanes, ll(e, t, n);
    }
    return E3(
      e,
      t,
      a,
      l,
      n
    );
  }
  function Kr(e, t, a, l) {
    var n = l.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~s;
        } else l = 0, t.child = null;
        return Jr(
          e,
          t,
          s,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && s1(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Ic(t, s) : a3(), Pc(t);
      else
        return l = t.lanes = 536870912, Jr(
          e,
          t,
          s !== null ? s.baseLanes | a : a,
          a,
          l
        );
    } else
      s !== null ? (s1(t, s.cachePool), Ic(t, s), Bl(), t.memoizedState = null) : (e !== null && s1(t, null), a3(), Bl());
    return Et(e, t, n, a), t.child;
  }
  function Pi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Jr(e, t, a, l, n) {
    var s = J2();
    return s = s === null ? null : { parent: ut._currentValue, pool: s }, t.memoizedState = {
      baseLanes: a,
      cachePool: s
    }, e !== null && s1(t, null), a3(), Pc(t), e !== null && Gn(e, t, l, !0), t.childLanes = n, null;
  }
  function w1(e, t) {
    return t = A1(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wr(e, t, a) {
    return mn(t, e.child, null, a), e = w1(t, t.pendingProps), e.flags |= 2, na(t), t.memoizedState = null, e;
  }
  function Qu(e, t, a) {
    var l = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (De) {
        if (l.mode === "hidden")
          return e = w1(t, l), t.lanes = 536870912, Pi(null, e);
        if (n3(t), (e = Xe) ? (e = u4(
          e,
          da
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Al !== null ? { id: Ta, overflow: ka } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Nc(e), a.return = t, t.child = a, At = t, Xe = null)) : e = null, e === null) throw El(t);
        return t.lanes = 536870912, null;
      }
      return w1(t, l);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if (n3(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Wr(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (ft || Gn(e, t, a, !1), n = (a & e.childLanes) !== 0, ft || n) {
        if (l = Qe, l !== null && (f = Ke(l, a), f !== 0 && f !== s.retryLane))
          throw s.retryLane = f, nn(e, f), Wt(l, e, f), j3;
        z1(), t = Wr(
          e,
          t,
          a
        );
      } else
        e = s.treeContext, Xe = ha(f.nextSibling), At = t, De = !0, jl = null, da = !1, e !== null && Oc(t, e), t = w1(t, l), t.flags |= 4096;
      return t;
    }
    return e = Wa(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function S1(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function E3(e, t, a, l, n) {
    return un(t), a = s3(
      e,
      t,
      a,
      l,
      void 0,
      n
    ), l = c3(), e !== null && !ft ? (r3(e, t, n), ll(e, t, n)) : (De && l && Z2(t), t.flags |= 1, Et(e, t, a, n), t.child);
  }
  function Ir(e, t, a, l, n, s) {
    return un(t), t.updateQueue = null, a = tr(
      t,
      l,
      a,
      n
    ), er(e), l = c3(), e !== null && !ft ? (r3(e, t, s), ll(e, t, s)) : (De && l && Z2(t), t.flags |= 1, Et(e, t, a, s), t.child);
  }
  function Pr(e, t, a, l, n) {
    if (un(t), t.stateNode === null) {
      var s = Un, f = a.contextType;
      typeof f == "object" && f !== null && (s = jt(f)), s = new a(l, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = S3, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = l, s.state = t.memoizedState, s.refs = {}, I2(t), f = a.contextType, s.context = typeof f == "object" && f !== null ? jt(f) : Un, s.state = t.memoizedState, f = a.getDerivedStateFromProps, typeof f == "function" && (w3(
        t,
        a,
        f,
        l
      ), s.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (f = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), f !== s.state && S3.enqueueReplaceState(s, s.state, null), Fi(t, l, s, n), $i(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      s = t.stateNode;
      var h = t.memoizedProps, C = pn(a, h);
      s.props = C;
      var M = s.context, Z = a.contextType;
      f = Un, typeof Z == "object" && Z !== null && (f = jt(Z));
      var Q = a.getDerivedStateFromProps;
      Z = typeof Q == "function" || typeof s.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, Z || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (h || M !== f) && qr(
        t,
        s,
        l,
        f
      ), Ll = !1;
      var B = t.memoizedState;
      s.state = B, Fi(t, l, s, n), $i(), M = t.memoizedState, h || B !== M || Ll ? (typeof Q == "function" && (w3(
        t,
        a,
        Q,
        l
      ), M = t.memoizedState), (C = Ll || Ur(
        t,
        a,
        C,
        l,
        B,
        M,
        f
      )) ? (Z || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = M), s.props = l, s.state = M, s.context = f, l = C) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      s = t.stateNode, P2(e, t), f = t.memoizedProps, Z = pn(a, f), s.props = Z, Q = t.pendingProps, B = s.context, M = a.contextType, C = Un, typeof M == "object" && M !== null && (C = jt(M)), h = a.getDerivedStateFromProps, (M = typeof h == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (f !== Q || B !== C) && qr(
        t,
        s,
        l,
        C
      ), Ll = !1, B = t.memoizedState, s.state = B, Fi(t, l, s, n), $i();
      var O = t.memoizedState;
      f !== Q || B !== O || Ll || e !== null && e.dependencies !== null && n1(e.dependencies) ? (typeof h == "function" && (w3(
        t,
        a,
        h,
        l
      ), O = t.memoizedState), (Z = Ll || Ur(
        t,
        a,
        Z,
        l,
        B,
        O,
        C
      ) || e !== null && e.dependencies !== null && n1(e.dependencies)) ? (M || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(l, O, C), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        l,
        O,
        C
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = O), s.props = l, s.state = O, s.context = C, l = Z) : (typeof s.componentDidUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return s = l, S1(e, t), l = (t.flags & 128) !== 0, s || l ? (s = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && l ? (t.child = mn(
      t,
      e.child,
      null,
      n
    ), t.child = mn(
      t,
      null,
      a,
      n
    )) : Et(e, t, a, n), t.memoizedState = s.state, e = t.child) : e = ll(
      e,
      t,
      n
    ), e;
  }
  function e6(e, t, a, l) {
    return cn(), t.flags |= 256, Et(e, t, a, l), t.child;
  }
  var D3 = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function L3(e) {
    return { baseLanes: e, cachePool: Yc() };
  }
  function M3(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= sa), e;
  }
  function t6(e, t, a) {
    var l = t.pendingProps, n = !1, s = (t.flags & 128) !== 0, f;
    if ((f = s) || (f = e !== null && e.memoizedState === null ? !1 : (at.current & 2) !== 0), f && (n = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (De) {
        if (n ? kl(t) : Bl(), (e = Xe) ? (e = u4(
          e,
          da
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Al !== null ? { id: Ta, overflow: ka } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Nc(e), a.return = t, t.child = a, At = t, Xe = null)) : e = null, e === null) throw El(t);
        return f0(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var h = l.children;
      return l = l.fallback, n ? (Bl(), n = t.mode, h = A1(
        { mode: "hidden", children: h },
        n
      ), l = sn(
        l,
        n,
        a,
        null
      ), h.return = t, l.return = t, h.sibling = l, t.child = h, l = t.child, l.memoizedState = L3(a), l.childLanes = M3(
        e,
        f,
        a
      ), t.memoizedState = D3, Pi(null, l)) : (kl(t), T3(t, h));
    }
    var C = e.memoizedState;
    if (C !== null && (h = C.dehydrated, h !== null)) {
      if (s)
        t.flags & 256 ? (kl(t), t.flags &= -257, t = k3(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (Bl(), t.child = e.child, t.flags |= 128, t = null) : (Bl(), h = l.fallback, n = t.mode, l = A1(
          { mode: "visible", children: l.children },
          n
        ), h = sn(
          h,
          n,
          a,
          null
        ), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, mn(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = L3(a), l.childLanes = M3(
          e,
          f,
          a
        ), t.memoizedState = D3, t = Pi(null, l));
      else if (kl(t), f0(h)) {
        if (f = h.nextSibling && h.nextSibling.dataset, f) var M = f.dgst;
        f = M, l = Error(u(419)), l.stack = "", l.digest = f, Zi({ value: l, source: null, stack: null }), t = k3(
          e,
          t,
          a
        );
      } else if (ft || Gn(e, t, a, !1), f = (a & e.childLanes) !== 0, ft || f) {
        if (f = Qe, f !== null && (l = Ke(f, a), l !== 0 && l !== C.retryLane))
          throw C.retryLane = l, nn(e, l), Wt(f, e, l), j3;
        o0(h) || z1(), t = k3(
          e,
          t,
          a
        );
      } else
        o0(h) ? (t.flags |= 192, t.child = e.child, t = null) : (e = C.treeContext, Xe = ha(
          h.nextSibling
        ), At = t, De = !0, jl = null, da = !1, e !== null && Oc(t, e), t = T3(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (Bl(), h = l.fallback, n = t.mode, C = e.child, M = C.sibling, l = Wa(C, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = C.subtreeFlags & 65011712, M !== null ? h = Wa(
      M,
      h
    ) : (h = sn(
      h,
      n,
      a,
      null
    ), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, Pi(null, l), l = t.child, h = e.child.memoizedState, h === null ? h = L3(a) : (n = h.cachePool, n !== null ? (C = ut._currentValue, n = n.parent !== C ? { parent: C, pool: C } : n) : n = Yc(), h = {
      baseLanes: h.baseLanes | a,
      cachePool: n
    }), l.memoizedState = h, l.childLanes = M3(
      e,
      f,
      a
    ), t.memoizedState = D3, Pi(e.child, l)) : (kl(t), a = e.child, e = a.sibling, a = Wa(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function T3(e, t) {
    return t = A1(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function A1(e, t) {
    return e = aa(22, e, null, t), e.lanes = 0, e;
  }
  function k3(e, t, a) {
    return mn(t, e.child, null, a), e = T3(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function a6(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), X2(e.return, t, a);
  }
  function B3(e, t, a, l, n, s) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: s
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = l, f.tail = a, f.tailMode = n, f.treeForkCount = s);
  }
  function l6(e, t, a) {
    var l = t.pendingProps, n = l.revealOrder, s = l.tail;
    l = l.children;
    var f = at.current, h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, ae(at, f), Et(e, t, l, a), l = De ? Hi : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && a6(e, a, t);
        else if (e.tag === 19)
          a6(e, a, t);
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
    switch (n) {
      case "forwards":
        for (a = t.child, n = null; a !== null; )
          e = a.alternate, e !== null && d1(e) === null && (n = a), a = a.sibling;
        a = n, a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), B3(
          t,
          !1,
          n,
          a,
          s,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && d1(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = a, a = n, n = e;
        }
        B3(
          t,
          !0,
          a,
          null,
          s,
          l
        );
        break;
      case "together":
        B3(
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
  function ll(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), _l |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Gn(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, a = Wa(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Wa(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function z3(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && n1(e)));
  }
  function Vu(e, t, a) {
    switch (t.tag) {
      case 3:
        it(t, t.stateNode.containerInfo), Dl(t, ut, e.memoizedState.cache), cn();
        break;
      case 27:
      case 5:
        gl(t);
        break;
      case 4:
        it(t, t.stateNode.containerInfo);
        break;
      case 10:
        Dl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, n3(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (kl(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? t6(e, t, a) : (kl(t), e = ll(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        kl(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (Gn(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), n) {
          if (l)
            return l6(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), ae(at, at.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Kr(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Dl(t, ut, e.memoizedState.cache);
    }
    return ll(e, t, a);
  }
  function n6(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ft = !0;
      else {
        if (!z3(e, a) && (t.flags & 128) === 0)
          return ft = !1, Vu(
            e,
            t,
            a
          );
        ft = (e.flags & 131072) !== 0;
      }
    else
      ft = !1, De && (t.flags & 1048576) !== 0 && Rc(t, Hi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = fn(t.elementType), t.type = e, typeof e == "function")
            U2(e) ? (l = pn(e, l), t.tag = 1, t = Pr(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = E3(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === le) {
                t.tag = 11, t = Xr(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === P) {
                t.tag = 14, t = $r(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = oe(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return E3(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, n = pn(
          l,
          t.pendingProps
        ), Pr(
          e,
          t,
          l,
          n,
          a
        );
      case 3:
        e: {
          if (it(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          l = t.pendingProps;
          var s = t.memoizedState;
          n = s.element, P2(e, t), Fi(t, l, null, a);
          var f = t.memoizedState;
          if (l = f.cache, Dl(t, ut, l), l !== s.cache && $2(
            t,
            [ut],
            a,
            !0
          ), $i(), l = f.element, s.isDehydrated)
            if (s = {
              element: l,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = e6(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== n) {
              n = ua(
                Error(u(424)),
                t
              ), Zi(n), t = e6(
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
              for (Xe = ha(e.firstChild), At = t, De = !0, jl = null, da = !0, a = Kc(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (cn(), l === n) {
              t = ll(
                e,
                t,
                a
              );
              break e;
            }
            Et(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return S1(e, t), e === null ? (a = p4(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : De || (a = t.type, e = t.pendingProps, l = H1(
          ye.current
        ).createElement(a), l[st] = t, l[St] = e, Dt(l, a, e), ct(l), t.stateNode = l) : t.memoizedState = p4(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return gl(t), e === null && De && (l = t.stateNode = d4(
          t.type,
          t.pendingProps,
          ye.current
        ), At = t, da = !0, n = Xe, Hl(t.type) ? (d0 = n, Xe = ha(l.firstChild)) : Xe = n), Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), S1(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && De && ((n = l = Xe) && (l = wo(
          l,
          t.type,
          t.pendingProps,
          da
        ), l !== null ? (t.stateNode = l, At = t, Xe = ha(l.firstChild), da = !1, n = !0) : n = !1), n || El(t)), gl(t), n = t.type, s = t.pendingProps, f = e !== null ? e.memoizedProps : null, l = s.children, c0(n, s) ? l = null : f !== null && c0(n, f) && (t.flags |= 32), t.memoizedState !== null && (n = s3(
          e,
          t,
          Ru,
          null,
          null,
          a
        ), hs._currentValue = n), S1(e, t), Et(e, t, l, a), t.child;
      case 6:
        return e === null && De && ((e = a = Xe) && (a = So(
          a,
          t.pendingProps,
          da
        ), a !== null ? (t.stateNode = a, At = t, Xe = null, e = !0) : e = !1), e || El(t)), null;
      case 13:
        return t6(e, t, a);
      case 4:
        return it(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = mn(
          t,
          null,
          l,
          a
        ) : Et(e, t, l, a), t.child;
      case 11:
        return Xr(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return Et(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, Dl(t, t.type, l.value), Et(e, t, l.children, a), t.child;
      case 9:
        return n = t.type._context, l = t.pendingProps.children, un(t), n = jt(n), l = l(n), t.flags |= 1, Et(e, t, l, a), t.child;
      case 14:
        return $r(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Fr(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return l6(e, t, a);
      case 31:
        return Qu(e, t, a);
      case 22:
        return Kr(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return un(t), l = jt(ut), e === null ? (n = J2(), n === null && (n = Qe, s = F2(), n.pooledCache = s, s.refCount++, s !== null && (n.pooledCacheLanes |= a), n = s), t.memoizedState = { parent: l, cache: n }, I2(t), Dl(t, ut, n)) : ((e.lanes & a) !== 0 && (P2(e, t), Fi(t, null, null, a), $i()), n = e.memoizedState, s = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Dl(t, ut, l)) : (l = s.cache, Dl(t, ut, l), l !== n.cache && $2(
          t,
          [ut],
          a,
          !0
        ))), Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function nl(e) {
    e.flags |= 4;
  }
  function N3(e, t, a, l, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (k6()) e.flags |= 8192;
        else
          throw dn = r1, W2;
    } else e.flags &= -16777217;
  }
  function i6(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !x4(t))
      if (k6()) e.flags |= 8192;
      else
        throw dn = r1, W2;
  }
  function j1(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ea() : 536870912, e.lanes |= t, ei |= t);
  }
  function es(e, t) {
    if (!De)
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
  function $e(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 65011712, l |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function Xu(e, t, a) {
    var l = t.pendingProps;
    switch (G2(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return $e(t), null;
      case 1:
        return $e(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), el(ut), Me(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Zn(t) ? nl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Q2())), $e(t), null;
      case 26:
        var n = t.type, s = t.memoizedState;
        return e === null ? (nl(t), s !== null ? ($e(t), i6(t, s)) : ($e(t), N3(
          t,
          n,
          null,
          l,
          a
        ))) : s ? s !== e.memoizedState ? (nl(t), $e(t), i6(t, s)) : ($e(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && nl(t), $e(t), N3(
          t,
          n,
          e,
          l,
          a
        )), null;
      case 27:
        if (_t(t), a = ye.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && nl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), null;
          }
          e = te.current, Zn(t) ? Uc(t) : (e = d4(n, l, a), t.stateNode = e, nl(t));
        }
        return $e(t), null;
      case 5:
        if (_t(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && nl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), null;
          }
          if (s = te.current, Zn(t))
            Uc(t);
          else {
            var f = H1(
              ye.current
            );
            switch (s) {
              case 1:
                s = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                s = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    s = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    s = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    s = f.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof l.is == "string" ? f.createElement("select", {
                      is: l.is
                    }) : f.createElement("select"), l.multiple ? s.multiple = !0 : l.size && (s.size = l.size);
                    break;
                  default:
                    s = typeof l.is == "string" ? f.createElement(n, { is: l.is }) : f.createElement(n);
                }
            }
            s[st] = t, s[St] = l;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                s.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = s;
            e: switch (Dt(s, n, l), n) {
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
            l && nl(t);
          }
        }
        return $e(t), N3(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && nl(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = ye.current, Zn(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, n = At, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[st] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || t4(e.nodeValue, a)), e || El(t, !0);
          } else
            e = H1(e).createTextNode(
              l
            ), e[st] = t, t.stateNode = e;
        }
        return $e(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Zn(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[st] = t;
            } else
              cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), e = !1;
          } else
            a = Q2(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (na(t), t) : (na(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return $e(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Zn(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(u(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(u(317));
              n[st] = t;
            } else
              cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), n = !1;
          } else
            n = Q2(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (na(t), t) : (na(t), null);
        }
        return na(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), s = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (s = l.memoizedState.cachePool.pool), s !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), j1(t, t.updateQueue), $e(t), null);
      case 4:
        return Me(), e === null && a0(t.stateNode.containerInfo), $e(t), null;
      case 10:
        return el(t.type), $e(t), null;
      case 19:
        if (Y(at), l = t.memoizedState, l === null) return $e(t), null;
        if (n = (t.flags & 128) !== 0, s = l.rendering, s === null)
          if (n) es(l, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = d1(e), s !== null) {
                  for (t.flags |= 128, es(l, !1), e = s.updateQueue, t.updateQueue = e, j1(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    zc(a, e), a = a.sibling;
                  return ae(
                    at,
                    at.current & 1 | 2
                  ), De && Ia(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && tt() > T1 && (t.flags |= 128, n = !0, es(l, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = d1(s), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, j1(t, e), es(l, !0), l.tail === null && l.tailMode === "hidden" && !s.alternate && !De)
                return $e(t), null;
            } else
              2 * tt() - l.renderingStartTime > T1 && a !== 536870912 && (t.flags |= 128, n = !0, es(l, !1), t.lanes = 4194304);
          l.isBackwards ? (s.sibling = t.child, t.child = s) : (e = l.last, e !== null ? e.sibling = s : t.child = s, l.last = s);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = tt(), e.sibling = null, a = at.current, ae(
          at,
          n ? a & 1 | 2 : a & 1
        ), De && Ia(t, l.treeForkCount), e) : ($e(t), null);
      case 22:
      case 23:
        return na(t), l3(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), a = t.updateQueue, a !== null && j1(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Y(on), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), el(ut), $e(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function $u(e, t) {
    switch (G2(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return el(ut), Me(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _t(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (na(t), t.alternate === null)
            throw Error(u(340));
          cn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (na(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          cn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Y(at), null;
      case 4:
        return Me(), null;
      case 10:
        return el(t.type), null;
      case 22:
      case 23:
        return na(t), l3(), e !== null && Y(on), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return el(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function s6(e, t) {
    switch (G2(t), t.tag) {
      case 3:
        el(ut), Me();
        break;
      case 26:
      case 27:
      case 5:
        _t(t);
        break;
      case 4:
        Me();
        break;
      case 31:
        t.memoizedState !== null && na(t);
        break;
      case 13:
        na(t);
        break;
      case 19:
        Y(at);
        break;
      case 10:
        el(t.type);
        break;
      case 22:
      case 23:
        na(t), l3(), e !== null && Y(on);
        break;
      case 24:
        el(ut);
    }
  }
  function ts(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var s = a.create, f = a.inst;
            l = s(), f.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (h) {
      qe(t, t.return, h);
    }
  }
  function zl(e, t, a) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var s = n.next;
        l = s;
        do {
          if ((l.tag & e) === e) {
            var f = l.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, n = t;
              var C = a, M = h;
              try {
                M();
              } catch (Z) {
                qe(
                  n,
                  C,
                  Z
                );
              }
            }
          }
          l = l.next;
        } while (l !== s);
      }
    } catch (Z) {
      qe(t, t.return, Z);
    }
  }
  function c6(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Wc(t, a);
      } catch (l) {
        qe(e, e.return, l);
      }
    }
  }
  function r6(e, t, a) {
    a.props = pn(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      qe(e, t, l);
    }
  }
  function as(e, t) {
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
    } catch (n) {
      qe(e, t, n);
    }
  }
  function Ba(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          qe(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          qe(e, t, n);
        }
      else a.current = null;
  }
  function u6(e) {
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
    } catch (n) {
      qe(e, e.return, n);
    }
  }
  function _3(e, t, a) {
    try {
      var l = e.stateNode;
      go(l, e.type, a, t), l[St] = t;
    } catch (n) {
      qe(e, e.return, n);
    }
  }
  function o6(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Hl(e.type) || e.tag === 4;
  }
  function R3(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || o6(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Hl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function O3(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ka));
    else if (l !== 4 && (l === 27 && Hl(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (O3(e, t, a), e = e.sibling; e !== null; )
        O3(e, t, a), e = e.sibling;
  }
  function E1(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && Hl(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (E1(e, t, a), e = e.sibling; e !== null; )
        E1(e, t, a), e = e.sibling;
  }
  function f6(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      Dt(t, l, a), t[st] = e, t[St] = a;
    } catch (s) {
      qe(e, e.return, s);
    }
  }
  var il = !1, dt = !1, U3 = !1, d6 = typeof WeakSet == "function" ? WeakSet : Set, xt = null;
  function Fu(e, t) {
    if (e = e.containerInfo, i0 = $1, e = Ac(e), k2(e)) {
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
            var n = l.anchorOffset, s = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var f = 0, h = -1, C = -1, M = 0, Z = 0, Q = e, B = null;
            t: for (; ; ) {
              for (var O; Q !== a || n !== 0 && Q.nodeType !== 3 || (h = f + n), Q !== s || l !== 0 && Q.nodeType !== 3 || (C = f + l), Q.nodeType === 3 && (f += Q.nodeValue.length), (O = Q.firstChild) !== null; )
                B = Q, Q = O;
              for (; ; ) {
                if (Q === e) break t;
                if (B === a && ++M === n && (h = f), B === s && ++Z === l && (C = f), (O = Q.nextSibling) !== null) break;
                Q = B, B = Q.parentNode;
              }
              Q = O;
            }
            a = h === -1 || C === -1 ? null : { start: h, end: C };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (s0 = { focusedElem: e, selectionRange: a }, $1 = !1, xt = t; xt !== null; )
      if (t = xt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, xt = e;
      else
        for (; xt !== null; ) {
          switch (t = xt, s = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  n = e[a], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && s !== null) {
                e = void 0, a = t, n = s.memoizedProps, s = s.memoizedState, l = a.stateNode;
                try {
                  var ie = pn(
                    a.type,
                    n
                  );
                  e = l.getSnapshotBeforeUpdate(
                    ie,
                    s
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (fe) {
                  qe(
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
                  u0(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      u0(e);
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
              if ((e & 1024) !== 0) throw Error(u(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, xt = e;
            break;
          }
          xt = t.return;
        }
  }
  function m6(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        cl(e, a), l & 4 && ts(5, a);
        break;
      case 1:
        if (cl(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              qe(a, a.return, f);
            }
          else {
            var n = pn(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              qe(
                a,
                a.return,
                f
              );
            }
          }
        l & 64 && c6(a), l & 512 && as(a, a.return);
        break;
      case 3:
        if (cl(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            Wc(e, t);
          } catch (f) {
            qe(a, a.return, f);
          }
        }
        break;
      case 27:
        t === null && l & 4 && f6(a);
      case 26:
      case 5:
        cl(e, a), t === null && l & 4 && u6(a), l & 512 && as(a, a.return);
        break;
      case 12:
        cl(e, a);
        break;
      case 31:
        cl(e, a), l & 4 && g6(e, a);
        break;
      case 13:
        cl(e, a), l & 4 && v6(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = lo.bind(
          null,
          a
        ), Ao(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || il, !l) {
          t = t !== null && t.memoizedState !== null || dt, n = il;
          var s = dt;
          il = l, (dt = t) && !s ? rl(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : cl(e, a), il = n, dt = s;
        }
        break;
      case 30:
        break;
      default:
        cl(e, a);
    }
  }
  function h6(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, h6(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Li(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Fe = null, $t = !1;
  function sl(e, t, a) {
    for (a = a.child; a !== null; )
      p6(e, t, a), a = a.sibling;
  }
  function p6(e, t, a) {
    if (wt && typeof wt.onCommitFiberUnmount == "function")
      try {
        wt.onCommitFiberUnmount(bl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        dt || Ba(a, t), sl(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        dt || Ba(a, t);
        var l = Fe, n = $t;
        Hl(a.type) && (Fe = a.stateNode, $t = !1), sl(
          e,
          t,
          a
        ), fs(a.stateNode), Fe = l, $t = n;
        break;
      case 5:
        dt || Ba(a, t);
      case 6:
        if (l = Fe, n = $t, Fe = null, sl(
          e,
          t,
          a
        ), Fe = l, $t = n, Fe !== null)
          if ($t)
            try {
              (Fe.nodeType === 9 ? Fe.body : Fe.nodeName === "HTML" ? Fe.ownerDocument.body : Fe).removeChild(a.stateNode);
            } catch (s) {
              qe(
                a,
                t,
                s
              );
            }
          else
            try {
              Fe.removeChild(a.stateNode);
            } catch (s) {
              qe(
                a,
                t,
                s
              );
            }
        break;
      case 18:
        Fe !== null && ($t ? (e = Fe, c4(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), ri(e)) : c4(Fe, a.stateNode));
        break;
      case 4:
        l = Fe, n = $t, Fe = a.stateNode.containerInfo, $t = !0, sl(
          e,
          t,
          a
        ), Fe = l, $t = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        zl(2, a, t), dt || zl(4, a, t), sl(
          e,
          t,
          a
        );
        break;
      case 1:
        dt || (Ba(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && r6(
          a,
          t,
          l
        )), sl(
          e,
          t,
          a
        );
        break;
      case 21:
        sl(
          e,
          t,
          a
        );
        break;
      case 22:
        dt = (l = dt) || a.memoizedState !== null, sl(
          e,
          t,
          a
        ), dt = l;
        break;
      default:
        sl(
          e,
          t,
          a
        );
    }
  }
  function g6(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ri(e);
      } catch (a) {
        qe(t, t.return, a);
      }
    }
  }
  function v6(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ri(e);
      } catch (a) {
        qe(t, t.return, a);
      }
  }
  function Ku(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new d6()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new d6()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function D1(e, t) {
    var a = Ku(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = no.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function Ft(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l], s = e, f = t, h = f;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (Hl(h.type)) {
                Fe = h.stateNode, $t = !1;
                break e;
              }
              break;
            case 5:
              Fe = h.stateNode, $t = !1;
              break e;
            case 3:
            case 4:
              Fe = h.stateNode.containerInfo, $t = !0;
              break e;
          }
          h = h.return;
        }
        if (Fe === null) throw Error(u(160));
        p6(s, f, n), Fe = null, $t = !1, s = n.alternate, s !== null && (s.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        y6(t, e), t = t.sibling;
  }
  var Aa = null;
  function y6(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Ft(t, e), Kt(e), l & 4 && (zl(3, e, e.return), ts(3, e), zl(5, e, e.return));
        break;
      case 1:
        Ft(t, e), Kt(e), l & 512 && (dt || a === null || Ba(a, a.return)), l & 64 && il && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var n = Aa;
        if (Ft(t, e), Kt(e), l & 512 && (dt || a === null || Ba(a, a.return)), l & 4) {
          var s = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (l) {
                    case "title":
                      s = n.getElementsByTagName("title")[0], (!s || s[Ma] || s[st] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = n.createElement(l), n.head.insertBefore(
                        s,
                        n.querySelector("head > title")
                      )), Dt(s, l, a), s[st] = e, ct(s), l = s;
                      break e;
                    case "link":
                      var f = y4(
                        "link",
                        "href",
                        n
                      ).get(l + (a.href || ""));
                      if (f) {
                        for (var h = 0; h < f.length; h++)
                          if (s = f[h], s.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && s.getAttribute("rel") === (a.rel == null ? null : a.rel) && s.getAttribute("title") === (a.title == null ? null : a.title) && s.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            f.splice(h, 1);
                            break t;
                          }
                      }
                      s = n.createElement(l), Dt(s, l, a), n.head.appendChild(s);
                      break;
                    case "meta":
                      if (f = y4(
                        "meta",
                        "content",
                        n
                      ).get(l + (a.content || ""))) {
                        for (h = 0; h < f.length; h++)
                          if (s = f[h], s.getAttribute("content") === (a.content == null ? null : "" + a.content) && s.getAttribute("name") === (a.name == null ? null : a.name) && s.getAttribute("property") === (a.property == null ? null : a.property) && s.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && s.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            f.splice(h, 1);
                            break t;
                          }
                      }
                      s = n.createElement(l), Dt(s, l, a), n.head.appendChild(s);
                      break;
                    default:
                      throw Error(u(468, l));
                  }
                  s[st] = e, ct(s), l = s;
                }
                e.stateNode = l;
              } else
                b4(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = v4(
                n,
                l,
                e.memoizedProps
              );
          else
            s !== l ? (s === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : s.count--, l === null ? b4(
              n,
              e.type,
              e.stateNode
            ) : v4(
              n,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && _3(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Ft(t, e), Kt(e), l & 512 && (dt || a === null || Ba(a, a.return)), a !== null && l & 4 && _3(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Ft(t, e), Kt(e), l & 512 && (dt || a === null || Ba(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            _e(n, "");
          } catch (ie) {
            qe(e, e.return, ie);
          }
        }
        l & 4 && e.stateNode != null && (n = e.memoizedProps, _3(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), l & 1024 && (U3 = !0);
        break;
      case 6:
        if (Ft(t, e), Kt(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (ie) {
            qe(e, e.return, ie);
          }
        }
        break;
      case 3:
        if (Y1 = null, n = Aa, Aa = Z1(t.containerInfo), Ft(t, e), Aa = n, Kt(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ri(t.containerInfo);
          } catch (ie) {
            qe(e, e.return, ie);
          }
        U3 && (U3 = !1, b6(e));
        break;
      case 4:
        l = Aa, Aa = Z1(
          e.stateNode.containerInfo
        ), Ft(t, e), Kt(e), Aa = l;
        break;
      case 12:
        Ft(t, e), Kt(e);
        break;
      case 31:
        Ft(t, e), Kt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, D1(e, l)));
        break;
      case 13:
        Ft(t, e), Kt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (M1 = tt()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, D1(e, l)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var C = a !== null && a.memoizedState !== null, M = il, Z = dt;
        if (il = M || n, dt = Z || C, Ft(t, e), dt = Z, il = M, Kt(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (a === null || C || il || dt || gn(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                C = a = t;
                try {
                  if (s = C.stateNode, n)
                    f = s.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    h = C.stateNode;
                    var Q = C.memoizedProps.style, B = Q != null && Q.hasOwnProperty("display") ? Q.display : null;
                    h.style.display = B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (ie) {
                  qe(C, C.return, ie);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                C = t;
                try {
                  C.stateNode.nodeValue = n ? "" : C.memoizedProps;
                } catch (ie) {
                  qe(C, C.return, ie);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                C = t;
                try {
                  var O = C.stateNode;
                  n ? r4(O, !0) : r4(C.stateNode, !1);
                } catch (ie) {
                  qe(C, C.return, ie);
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
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, D1(e, a))));
        break;
      case 19:
        Ft(t, e), Kt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, D1(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Ft(t, e), Kt(e);
    }
  }
  function Kt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (o6(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var n = a.stateNode, s = R3(e);
            E1(e, s, n);
            break;
          case 5:
            var f = a.stateNode;
            a.flags & 32 && (_e(f, ""), a.flags &= -33);
            var h = R3(e);
            E1(e, h, f);
            break;
          case 3:
          case 4:
            var C = a.stateNode.containerInfo, M = R3(e);
            O3(
              e,
              M,
              C
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (Z) {
        qe(e, e.return, Z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function b6(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        b6(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function cl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        m6(e, t.alternate, t), t = t.sibling;
  }
  function gn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          zl(4, t, t.return), gn(t);
          break;
        case 1:
          Ba(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && r6(
            t,
            t.return,
            a
          ), gn(t);
          break;
        case 27:
          fs(t.stateNode);
        case 26:
        case 5:
          Ba(t, t.return), gn(t);
          break;
        case 22:
          t.memoizedState === null && gn(t);
          break;
        case 30:
          gn(t);
          break;
        default:
          gn(t);
      }
      e = e.sibling;
    }
  }
  function rl(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, n = e, s = t, f = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          rl(
            n,
            s,
            a
          ), ts(4, s);
          break;
        case 1:
          if (rl(
            n,
            s,
            a
          ), l = s, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (M) {
              qe(l, l.return, M);
            }
          if (l = s, n = l.updateQueue, n !== null) {
            var h = l.stateNode;
            try {
              var C = n.shared.hiddenCallbacks;
              if (C !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < C.length; n++)
                  Jc(C[n], h);
            } catch (M) {
              qe(l, l.return, M);
            }
          }
          a && f & 64 && c6(s), as(s, s.return);
          break;
        case 27:
          f6(s);
        case 26:
        case 5:
          rl(
            n,
            s,
            a
          ), a && l === null && f & 4 && u6(s), as(s, s.return);
          break;
        case 12:
          rl(
            n,
            s,
            a
          );
          break;
        case 31:
          rl(
            n,
            s,
            a
          ), a && f & 4 && g6(n, s);
          break;
        case 13:
          rl(
            n,
            s,
            a
          ), a && f & 4 && v6(n, s);
          break;
        case 22:
          s.memoizedState === null && rl(
            n,
            s,
            a
          ), as(s, s.return);
          break;
        case 30:
          break;
        default:
          rl(
            n,
            s,
            a
          );
      }
      t = t.sibling;
    }
  }
  function q3(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Gi(a));
  }
  function H3(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gi(e));
  }
  function ja(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        x6(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function x6(e, t, a, l) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ja(
          e,
          t,
          a,
          l
        ), n & 2048 && ts(9, t);
        break;
      case 1:
        ja(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        ja(
          e,
          t,
          a,
          l
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gi(e)));
        break;
      case 12:
        if (n & 2048) {
          ja(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var s = t.memoizedProps, f = s.id, h = s.onPostCommit;
            typeof h == "function" && h(
              f,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (C) {
            qe(t, t.return, C);
          }
        } else
          ja(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        ja(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        ja(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, f = t.alternate, t.memoizedState !== null ? s._visibility & 2 ? ja(
          e,
          t,
          a,
          l
        ) : ls(e, t) : s._visibility & 2 ? ja(
          e,
          t,
          a,
          l
        ) : (s._visibility |= 2, Wn(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && q3(f, t);
        break;
      case 24:
        ja(
          e,
          t,
          a,
          l
        ), n & 2048 && H3(t.alternate, t);
        break;
      default:
        ja(
          e,
          t,
          a,
          l
        );
    }
  }
  function Wn(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, f = t, h = a, C = l, M = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Wn(
            s,
            f,
            h,
            C,
            n
          ), ts(8, f);
          break;
        case 23:
          break;
        case 22:
          var Z = f.stateNode;
          f.memoizedState !== null ? Z._visibility & 2 ? Wn(
            s,
            f,
            h,
            C,
            n
          ) : ls(
            s,
            f
          ) : (Z._visibility |= 2, Wn(
            s,
            f,
            h,
            C,
            n
          )), n && M & 2048 && q3(
            f.alternate,
            f
          );
          break;
        case 24:
          Wn(
            s,
            f,
            h,
            C,
            n
          ), n && M & 2048 && H3(f.alternate, f);
          break;
        default:
          Wn(
            s,
            f,
            h,
            C,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ls(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            ls(a, l), n & 2048 && q3(
              l.alternate,
              l
            );
            break;
          case 24:
            ls(a, l), n & 2048 && H3(l.alternate, l);
            break;
          default:
            ls(a, l);
        }
        t = t.sibling;
      }
  }
  var ns = 8192;
  function In(e, t, a) {
    if (e.subtreeFlags & ns)
      for (e = e.child; e !== null; )
        C6(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function C6(e, t, a) {
    switch (e.tag) {
      case 26:
        In(
          e,
          t,
          a
        ), e.flags & ns && e.memoizedState !== null && Ro(
          a,
          Aa,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        In(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = Aa;
        Aa = Z1(e.stateNode.containerInfo), In(
          e,
          t,
          a
        ), Aa = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = ns, ns = 16777216, In(
          e,
          t,
          a
        ), ns = l) : In(
          e,
          t,
          a
        ));
        break;
      default:
        In(
          e,
          t,
          a
        );
    }
  }
  function w6(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function is(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          xt = l, A6(
            l,
            e
          );
        }
      w6(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        S6(e), e = e.sibling;
  }
  function S6(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        is(e), e.flags & 2048 && zl(9, e, e.return);
        break;
      case 3:
        is(e);
        break;
      case 12:
        is(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, L1(e)) : is(e);
        break;
      default:
        is(e);
    }
  }
  function L1(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          xt = l, A6(
            l,
            e
          );
        }
      w6(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, t, t.return), L1(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, L1(t));
          break;
        default:
          L1(t);
      }
      e = e.sibling;
    }
  }
  function A6(e, t) {
    for (; xt !== null; ) {
      var a = xt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Gi(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, xt = l;
      else
        e: for (a = e; xt !== null; ) {
          l = xt;
          var n = l.sibling, s = l.return;
          if (h6(l), l === a) {
            xt = null;
            break e;
          }
          if (n !== null) {
            n.return = s, xt = n;
            break e;
          }
          xt = s;
        }
    }
  }
  var Ju = {
    getCacheForType: function(e) {
      var t = jt(ut), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return jt(ut).controller.signal;
    }
  }, Wu = typeof WeakMap == "function" ? WeakMap : Map, Ne = 0, Qe = null, Se = null, je = 0, Ue = 0, ia = null, Nl = !1, Pn = !1, Z3 = !1, ul = 0, Pe = 0, _l = 0, vn = 0, G3 = 0, sa = 0, ei = 0, ss = null, Jt = null, Y3 = !1, M1 = 0, j6 = 0, T1 = 1 / 0, k1 = null, Rl = null, pt = 0, Ol = null, ti = null, ol = 0, Q3 = 0, V3 = null, E6 = null, cs = 0, X3 = null;
  function ca() {
    return (Ne & 2) !== 0 && je !== 0 ? je & -je : N.T !== null ? I3() : Mt();
  }
  function D6() {
    if (sa === 0)
      if ((je & 536870912) === 0 || De) {
        var e = Ga;
        Ga <<= 1, (Ga & 3932160) === 0 && (Ga = 262144), sa = e;
      } else sa = 536870912;
    return e = la.current, e !== null && (e.flags |= 32), sa;
  }
  function Wt(e, t, a) {
    (e === Qe && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (ai(e, 0), Ul(
      e,
      je,
      sa,
      !1
    )), ht(e, a), ((Ne & 2) === 0 || e !== Qe) && (e === Qe && ((Ne & 2) === 0 && (vn |= a), Pe === 4 && Ul(
      e,
      je,
      sa,
      !1
    )), za(e));
  }
  function L6(e, t, a) {
    if ((Ne & 6) !== 0) throw Error(u(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ba(e, t), n = l ? eo(e, t) : F3(e, t, !0), s = l;
    do {
      if (n === 0) {
        Pn && !l && Ul(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, s && !Iu(a)) {
          n = F3(e, t, !1), s = !1;
          continue;
        }
        if (n === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              n = ss;
              var C = h.current.memoizedState.isDehydrated;
              if (C && (ai(h, f).flags |= 256), f = F3(
                h,
                f,
                !1
              ), f !== 2) {
                if (Z3 && !C) {
                  h.errorRecoveryDisabledLanes |= s, vn |= s, n = 4;
                  break e;
                }
                s = Jt, Jt = n, s !== null && (Jt === null ? Jt = s : Jt.push.apply(
                  Jt,
                  s
                ));
              }
              n = f;
            }
            if (s = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          ai(e, 0), Ul(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, s = n, s) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ul(
                l,
                t,
                sa,
                !Nl
              );
              break e;
            case 2:
              Jt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (n = M1 + 300 - tt(), 10 < n)) {
            if (Ul(
              l,
              t,
              sa,
              !Nl
            ), jn(l, 0, !0) !== 0) break e;
            ol = t, l.timeoutHandle = i4(
              M6.bind(
                null,
                l,
                a,
                Jt,
                k1,
                Y3,
                t,
                sa,
                vn,
                ei,
                Nl,
                s,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          M6(
            l,
            a,
            Jt,
            k1,
            Y3,
            t,
            sa,
            vn,
            ei,
            Nl,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    za(e);
  }
  function M6(e, t, a, l, n, s, f, h, C, M, Z, Q, B, O) {
    if (e.timeoutHandle = -1, Q = t.subtreeFlags, Q & 8192 || (Q & 16785408) === 16785408) {
      Q = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ka
      }, C6(
        t,
        s,
        Q
      );
      var ie = (s & 62914560) === s ? M1 - tt() : (s & 4194048) === s ? j6 - tt() : 0;
      if (ie = Oo(
        Q,
        ie
      ), ie !== null) {
        ol = s, e.cancelPendingCommit = ie(
          O6.bind(
            null,
            e,
            t,
            s,
            a,
            l,
            n,
            f,
            h,
            C,
            Z,
            Q,
            null,
            B,
            O
          )
        ), Ul(e, s, f, !M);
        return;
      }
    }
    O6(
      e,
      t,
      s,
      a,
      l,
      n,
      f,
      h,
      C
    );
  }
  function Iu(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], s = n.getSnapshot;
          n = n.value;
          try {
            if (!ta(s(), n)) return !1;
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
  function Ul(e, t, a, l) {
    t &= ~G3, t &= ~vn, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var s = 31 - bt(n), f = 1 << s;
      l[s] = -1, n &= ~f;
    }
    a !== 0 && Dn(e, a, t);
  }
  function B1() {
    return (Ne & 6) === 0 ? (rs(0), !1) : !0;
  }
  function $3() {
    if (Se !== null) {
      if (Ue === 0)
        var e = Se.return;
      else
        e = Se, Pa = rn = null, u3(e), Xn = null, Qi = 0, e = Se;
      for (; e !== null; )
        s6(e.alternate, e), e = e.return;
      Se = null;
    }
  }
  function ai(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, bo(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ol = 0, $3(), Qe = e, Se = a = Wa(e.current, null), je = t, Ue = 0, ia = null, Nl = !1, Pn = ba(e, t), Z3 = !1, ei = sa = G3 = vn = _l = Pe = 0, Jt = ss = null, Y3 = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var n = 31 - bt(l), s = 1 << n;
        t |= e[n], l &= ~s;
      }
    return ul = t, Ps(), a;
  }
  function T6(e, t) {
    be = null, N.H = Ii, t === Vn || t === c1 ? (t = Xc(), Ue = 3) : t === W2 ? (t = Xc(), Ue = 4) : Ue = t === j3 ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ia = t, Se === null && (Pe = 1, C1(
      e,
      ua(t, e.current)
    ));
  }
  function k6() {
    var e = la.current;
    return e === null ? !0 : (je & 4194048) === je ? ma === null : (je & 62914560) === je || (je & 536870912) !== 0 ? e === ma : !1;
  }
  function B6() {
    var e = N.H;
    return N.H = Ii, e === null ? Ii : e;
  }
  function z6() {
    var e = N.A;
    return N.A = Ju, e;
  }
  function z1() {
    Pe = 4, Nl || (je & 4194048) !== je && la.current !== null || (Pn = !0), (_l & 134217727) === 0 && (vn & 134217727) === 0 || Qe === null || Ul(
      Qe,
      je,
      sa,
      !1
    );
  }
  function F3(e, t, a) {
    var l = Ne;
    Ne |= 2;
    var n = B6(), s = z6();
    (Qe !== e || je !== t) && (k1 = null, ai(e, t)), t = !1;
    var f = Pe;
    e: do
      try {
        if (Ue !== 0 && Se !== null) {
          var h = Se, C = ia;
          switch (Ue) {
            case 8:
              $3(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              la.current === null && (t = !0);
              var M = Ue;
              if (Ue = 0, ia = null, li(e, h, C, M), a && Pn) {
                f = 0;
                break e;
              }
              break;
            default:
              M = Ue, Ue = 0, ia = null, li(e, h, C, M);
          }
        }
        Pu(), f = Pe;
        break;
      } catch (Z) {
        T6(e, Z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Pa = rn = null, Ne = l, N.H = n, N.A = s, Se === null && (Qe = null, je = 0, Ps()), f;
  }
  function Pu() {
    for (; Se !== null; ) N6(Se);
  }
  function eo(e, t) {
    var a = Ne;
    Ne |= 2;
    var l = B6(), n = z6();
    Qe !== e || je !== t ? (k1 = null, T1 = tt() + 500, ai(e, t)) : Pn = ba(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && Se !== null) {
          t = Se;
          var s = ia;
          t: switch (Ue) {
            case 1:
              Ue = 0, ia = null, li(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Qc(s)) {
                Ue = 0, ia = null, _6(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || Qe !== e || (Ue = 7), za(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Qc(s) ? (Ue = 0, ia = null, _6(t)) : (Ue = 0, ia = null, li(e, t, s, 7));
              break;
            case 5:
              var f = null;
              switch (Se.tag) {
                case 26:
                  f = Se.memoizedState;
                case 5:
                case 27:
                  var h = Se;
                  if (f ? x4(f) : h.stateNode.complete) {
                    Ue = 0, ia = null;
                    var C = h.sibling;
                    if (C !== null) Se = C;
                    else {
                      var M = h.return;
                      M !== null ? (Se = M, N1(M)) : Se = null;
                    }
                    break t;
                  }
              }
              Ue = 0, ia = null, li(e, t, s, 5);
              break;
            case 6:
              Ue = 0, ia = null, li(e, t, s, 6);
              break;
            case 8:
              $3(), Pe = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        to();
        break;
      } catch (Z) {
        T6(e, Z);
      }
    while (!0);
    return Pa = rn = null, N.H = l, N.A = n, Ne = a, Se !== null ? 0 : (Qe = null, je = 0, Ps(), Pe);
  }
  function to() {
    for (; Se !== null && !qa(); )
      N6(Se);
  }
  function N6(e) {
    var t = n6(e.alternate, e, ul);
    e.memoizedProps = e.pendingProps, t === null ? N1(e) : Se = t;
  }
  function _6(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ir(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          je
        );
        break;
      case 11:
        t = Ir(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          je
        );
        break;
      case 5:
        u3(t);
      default:
        s6(a, t), t = Se = zc(t, ul), t = n6(a, t, ul);
    }
    e.memoizedProps = e.pendingProps, t === null ? N1(e) : Se = t;
  }
  function li(e, t, a, l) {
    Pa = rn = null, u3(t), Xn = null, Qi = 0;
    var n = t.return;
    try {
      if (Yu(
        e,
        n,
        t,
        a,
        je
      )) {
        Pe = 1, C1(
          e,
          ua(a, e.current)
        ), Se = null;
        return;
      }
    } catch (s) {
      if (n !== null) throw Se = n, s;
      Pe = 1, C1(
        e,
        ua(a, e.current)
      ), Se = null;
      return;
    }
    t.flags & 32768 ? (De || l === 1 ? e = !0 : Pn || (je & 536870912) !== 0 ? e = !1 : (Nl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = la.current, l !== null && l.tag === 13 && (l.flags |= 16384))), R6(t, e)) : N1(t);
  }
  function N1(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        R6(
          t,
          Nl
        );
        return;
      }
      e = t.return;
      var a = Xu(
        t.alternate,
        t,
        ul
      );
      if (a !== null) {
        Se = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Se = t;
        return;
      }
      Se = t = e;
    } while (t !== null);
    Pe === 0 && (Pe = 5);
  }
  function R6(e, t) {
    do {
      var a = $u(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Se = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Se = e;
        return;
      }
      Se = e = a;
    } while (e !== null);
    Pe = 6, Se = null;
  }
  function O6(e, t, a, l, n, s, f, h, C) {
    e.cancelPendingCommit = null;
    do
      _1();
    while (pt !== 0);
    if ((Ne & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (s = t.lanes | t.childLanes, s |= R2, En(
        e,
        a,
        s,
        f,
        h,
        C
      ), e === Qe && (Se = Qe = null, je = 0), ti = t, Ol = e, ol = a, Q3 = s, V3 = n, E6 = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, io(yl, function() {
        return G6(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = N.T, N.T = null, n = I.p, I.p = 2, f = Ne, Ne |= 4;
        try {
          Fu(e, t, a);
        } finally {
          Ne = f, I.p = n, N.T = l;
        }
      }
      pt = 1, U6(), q6(), H6();
    }
  }
  function U6() {
    if (pt === 1) {
      pt = 0;
      var e = Ol, t = ti, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = N.T, N.T = null;
        var l = I.p;
        I.p = 2;
        var n = Ne;
        Ne |= 4;
        try {
          y6(t, e);
          var s = s0, f = Ac(e.containerInfo), h = s.focusedElem, C = s.selectionRange;
          if (f !== h && h && h.ownerDocument && Sc(
            h.ownerDocument.documentElement,
            h
          )) {
            if (C !== null && k2(h)) {
              var M = C.start, Z = C.end;
              if (Z === void 0 && (Z = M), "selectionStart" in h)
                h.selectionStart = M, h.selectionEnd = Math.min(
                  Z,
                  h.value.length
                );
              else {
                var Q = h.ownerDocument || document, B = Q && Q.defaultView || window;
                if (B.getSelection) {
                  var O = B.getSelection(), ie = h.textContent.length, fe = Math.min(C.start, ie), Ye = C.end === void 0 ? fe : Math.min(C.end, ie);
                  !O.extend && fe > Ye && (f = Ye, Ye = fe, fe = f);
                  var E = wc(
                    h,
                    fe
                  ), A = wc(
                    h,
                    Ye
                  );
                  if (E && A && (O.rangeCount !== 1 || O.anchorNode !== E.node || O.anchorOffset !== E.offset || O.focusNode !== A.node || O.focusOffset !== A.offset)) {
                    var L = Q.createRange();
                    L.setStart(E.node, E.offset), O.removeAllRanges(), fe > Ye ? (O.addRange(L), O.extend(A.node, A.offset)) : (L.setEnd(A.node, A.offset), O.addRange(L));
                  }
                }
              }
            }
            for (Q = [], O = h; O = O.parentNode; )
              O.nodeType === 1 && Q.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < Q.length; h++) {
              var G = Q[h];
              G.element.scrollLeft = G.left, G.element.scrollTop = G.top;
            }
          }
          $1 = !!i0, s0 = i0 = null;
        } finally {
          Ne = n, I.p = l, N.T = a;
        }
      }
      e.current = t, pt = 2;
    }
  }
  function q6() {
    if (pt === 2) {
      pt = 0;
      var e = Ol, t = ti, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = N.T, N.T = null;
        var l = I.p;
        I.p = 2;
        var n = Ne;
        Ne |= 4;
        try {
          m6(e, t.alternate, t);
        } finally {
          Ne = n, I.p = l, N.T = a;
        }
      }
      pt = 3;
    }
  }
  function H6() {
    if (pt === 4 || pt === 3) {
      pt = 0, Ha();
      var e = Ol, t = ti, a = ol, l = E6;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? pt = 5 : (pt = 0, ti = Ol = null, Z6(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (Rl = null), Di(a), t = t.stateNode, wt && typeof wt.onCommitFiberRoot == "function")
        try {
          wt.onCommitFiberRoot(
            bl,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = N.T, n = I.p, I.p = 2, N.T = null;
        try {
          for (var s = e.onRecoverableError, f = 0; f < l.length; f++) {
            var h = l[f];
            s(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          N.T = t, I.p = n;
        }
      }
      (ol & 3) !== 0 && _1(), za(e), n = e.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? e === X3 ? cs++ : (cs = 0, X3 = e) : cs = 0, rs(0);
    }
  }
  function Z6(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Gi(t)));
  }
  function _1() {
    return U6(), q6(), H6(), G6();
  }
  function G6() {
    if (pt !== 5) return !1;
    var e = Ol, t = Q3;
    Q3 = 0;
    var a = Di(ol), l = N.T, n = I.p;
    try {
      I.p = 32 > a ? 32 : a, N.T = null, a = V3, V3 = null;
      var s = Ol, f = ol;
      if (pt = 0, ti = Ol = null, ol = 0, (Ne & 6) !== 0) throw Error(u(331));
      var h = Ne;
      if (Ne |= 4, S6(s.current), x6(
        s,
        s.current,
        f,
        a
      ), Ne = h, rs(0, !1), wt && typeof wt.onPostCommitFiberRoot == "function")
        try {
          wt.onPostCommitFiberRoot(bl, s);
        } catch {
        }
      return !0;
    } finally {
      I.p = n, N.T = l, Z6(e, t);
    }
  }
  function Y6(e, t, a) {
    t = ua(a, t), t = A3(e.stateNode, t, 2), e = Tl(e, t, 2), e !== null && (ht(e, 2), za(e));
  }
  function qe(e, t, a) {
    if (e.tag === 3)
      Y6(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Y6(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Rl === null || !Rl.has(l))) {
            e = ua(a, e), a = Qr(2), l = Tl(t, a, 2), l !== null && (Vr(
              a,
              l,
              t,
              e
            ), ht(l, 2), za(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function K3(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Wu();
      var n = /* @__PURE__ */ new Set();
      l.set(t, n);
    } else
      n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
    n.has(a) || (Z3 = !0, n.add(a), e = ao.bind(null, e, t, a), t.then(e, e));
  }
  function ao(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Qe === e && (je & a) === a && (Pe === 4 || Pe === 3 && (je & 62914560) === je && 300 > tt() - M1 ? (Ne & 2) === 0 && ai(e, 0) : G3 |= a, ei === je && (ei = 0)), za(e);
  }
  function Q6(e, t) {
    t === 0 && (t = ea()), e = nn(e, t), e !== null && (ht(e, t), za(e));
  }
  function lo(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Q6(e, a);
  }
  function no(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, n = e.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    l !== null && l.delete(t), Q6(e, a);
  }
  function io(e, t) {
    return Sn(e, t);
  }
  var R1 = null, ni = null, J3 = !1, O1 = !1, W3 = !1, ql = 0;
  function za(e) {
    e !== ni && e.next === null && (ni === null ? R1 = ni = e : ni = ni.next = e), O1 = !0, J3 || (J3 = !0, co());
  }
  function rs(e, t) {
    if (!W3 && O1) {
      W3 = !0;
      do
        for (var a = !1, l = R1; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var s = 0;
            else {
              var f = l.suspendedLanes, h = l.pingedLanes;
              s = (1 << 31 - bt(42 | e) + 1) - 1, s &= n & ~(f & ~h), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (a = !0, F6(l, s));
          } else
            s = je, s = jn(
              l,
              l === Qe ? s : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (s & 3) === 0 || ba(l, s) || (a = !0, F6(l, s));
          l = l.next;
        }
      while (a);
      W3 = !1;
    }
  }
  function so() {
    V6();
  }
  function V6() {
    O1 = J3 = !1;
    var e = 0;
    ql !== 0 && yo() && (e = ql);
    for (var t = tt(), a = null, l = R1; l !== null; ) {
      var n = l.next, s = X6(l, t);
      s === 0 ? (l.next = null, a === null ? R1 = n : a.next = n, n === null && (ni = a)) : (a = l, (e !== 0 || (s & 3) !== 0) && (O1 = !0)), l = n;
    }
    pt !== 0 && pt !== 5 || rs(e), ql !== 0 && (ql = 0);
  }
  function X6(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var f = 31 - bt(s), h = 1 << f, C = n[f];
      C === -1 ? ((h & a) === 0 || (h & l) !== 0) && (n[f] = p2(h, t)) : C <= t && (e.expiredLanes |= h), s &= ~h;
    }
    if (t = Qe, a = je, a = jn(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Si(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || ba(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Si(l), Di(a)) {
        case 2:
        case 8:
          a = An;
          break;
        case 32:
          a = yl;
          break;
        case 268435456:
          a = Ai;
          break;
        default:
          a = yl;
      }
      return l = $6.bind(null, e), a = Sn(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Si(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function $6(e, t) {
    if (pt !== 0 && pt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (_1() && e.callbackNode !== a)
      return null;
    var l = je;
    return l = jn(
      e,
      e === Qe ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (L6(e, l, t), X6(e, tt()), e.callbackNode != null && e.callbackNode === a ? $6.bind(null, e) : null);
  }
  function F6(e, t) {
    if (_1()) return null;
    L6(e, t, !0);
  }
  function co() {
    xo(function() {
      (Ne & 6) !== 0 ? Sn(
        vl,
        so
      ) : V6();
    });
  }
  function I3() {
    if (ql === 0) {
      var e = Yn;
      e === 0 && (e = Il, Il <<= 1, (Il & 261888) === 0 && (Il = 256)), ql = e;
    }
    return ql;
  }
  function K6(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Vs("" + e);
  }
  function J6(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function ro(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var s = K6(
        (n[St] || null).action
      ), f = l.submitter;
      f && (t = (t = f[St] || null) ? K6(t.formAction) : f.getAttribute("formAction"), t !== null && (s = t, f = null));
      var h = new Ks(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (ql !== 0) {
                  var C = f ? J6(n, f) : new FormData(n);
                  y3(
                    a,
                    {
                      pending: !0,
                      data: C,
                      method: n.method,
                      action: s
                    },
                    null,
                    C
                  );
                }
              } else
                typeof s == "function" && (h.preventDefault(), C = f ? J6(n, f) : new FormData(n), y3(
                  a,
                  {
                    pending: !0,
                    data: C,
                    method: n.method,
                    action: s
                  },
                  s,
                  C
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var P3 = 0; P3 < _2.length; P3++) {
    var e0 = _2[P3], uo = e0.toLowerCase(), oo = e0[0].toUpperCase() + e0.slice(1);
    Sa(
      uo,
      "on" + oo
    );
  }
  Sa(Dc, "onAnimationEnd"), Sa(Lc, "onAnimationIteration"), Sa(Mc, "onAnimationStart"), Sa("dblclick", "onDoubleClick"), Sa("focusin", "onFocus"), Sa("focusout", "onBlur"), Sa(Eu, "onTransitionRun"), Sa(Du, "onTransitionStart"), Sa(Lu, "onTransitionCancel"), Sa(Tc, "onTransitionEnd"), xa("onMouseEnter", ["mouseout", "mouseover"]), xa("onMouseLeave", ["mouseout", "mouseover"]), xa("onPointerEnter", ["pointerout", "pointerover"]), xa("onPointerLeave", ["pointerout", "pointerover"]), $a(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), $a(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), $a("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), $a(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), $a(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), $a(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var us = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fo = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(us)
  );
  function W6(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], n = l.event;
      l = l.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var f = l.length - 1; 0 <= f; f--) {
            var h = l[f], C = h.instance, M = h.currentTarget;
            if (h = h.listener, C !== s && n.isPropagationStopped())
              break e;
            s = h, n.currentTarget = M;
            try {
              s(n);
            } catch (Z) {
              Is(Z);
            }
            n.currentTarget = null, s = C;
          }
        else
          for (f = 0; f < l.length; f++) {
            if (h = l[f], C = h.instance, M = h.currentTarget, h = h.listener, C !== s && n.isPropagationStopped())
              break e;
            s = h, n.currentTarget = M;
            try {
              s(n);
            } catch (Z) {
              Is(Z);
            }
            n.currentTarget = null, s = C;
          }
      }
    }
  }
  function Ae(e, t) {
    var a = t[xl];
    a === void 0 && (a = t[xl] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (I6(t, e, 2, !1), a.add(l));
  }
  function t0(e, t, a) {
    var l = 0;
    t && (l |= 4), I6(
      a,
      e,
      l,
      t
    );
  }
  var U1 = "_reactListening" + Math.random().toString(36).slice(2);
  function a0(e) {
    if (!e[U1]) {
      e[U1] = !0, Hs.forEach(function(a) {
        a !== "selectionchange" && (fo.has(a) || t0(a, !1, e), t0(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[U1] || (t[U1] = !0, t0("selectionchange", !1, t));
    }
  }
  function I6(e, t, a, l) {
    switch (D4(t)) {
      case 2:
        var n = Ho;
        break;
      case 8:
        n = Zo;
        break;
      default:
        n = v0;
    }
    a = n.bind(
      null,
      t,
      a,
      e
    ), n = void 0, !w2 || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, a, !0) : n !== void 0 ? e.addEventListener(t, a, {
      passive: n
    }) : e.addEventListener(t, a, !1);
  }
  function l0(e, t, a, l, n) {
    var s = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var f = l.tag;
        if (f === 3 || f === 4) {
          var h = l.stateNode.containerInfo;
          if (h === n) break;
          if (f === 4)
            for (f = l.return; f !== null; ) {
              var C = f.tag;
              if ((C === 3 || C === 4) && f.stateNode.containerInfo === n)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = Cl(h), f === null) return;
            if (C = f.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              l = s = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    lc(function() {
      var M = s, Z = x2(a), Q = [];
      e: {
        var B = kc.get(e);
        if (B !== void 0) {
          var O = Ks, ie = e;
          switch (e) {
            case "keypress":
              if ($s(a) === 0) break e;
            case "keydown":
            case "keyup":
              O = nu;
              break;
            case "focusin":
              ie = "focus", O = E2;
              break;
            case "focusout":
              ie = "blur", O = E2;
              break;
            case "beforeblur":
            case "afterblur":
              O = E2;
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
              O = sc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = X8;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = cu;
              break;
            case Dc:
            case Lc:
            case Mc:
              O = K8;
              break;
            case Tc:
              O = uu;
              break;
            case "scroll":
            case "scrollend":
              O = Q8;
              break;
            case "wheel":
              O = fu;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = W8;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = rc;
              break;
            case "toggle":
            case "beforetoggle":
              O = mu;
          }
          var fe = (t & 4) !== 0, Ye = !fe && (e === "scroll" || e === "scrollend"), E = fe ? B !== null ? B + "Capture" : null : B;
          fe = [];
          for (var A = M, L; A !== null; ) {
            var G = A;
            if (L = G.stateNode, G = G.tag, G !== 5 && G !== 26 && G !== 27 || L === null || E === null || (G = ki(A, E), G != null && fe.push(
              os(A, G, L)
            )), Ye) break;
            A = A.return;
          }
          0 < fe.length && (B = new O(
            B,
            ie,
            null,
            a,
            Z
          ), Q.push({ event: B, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", B && a !== b2 && (ie = a.relatedTarget || a.fromElement) && (Cl(ie) || ie[Qa]))
            break e;
          if ((O || B) && (B = Z.window === Z ? Z : (B = Z.ownerDocument) ? B.defaultView || B.parentWindow : window, O ? (ie = a.relatedTarget || a.toElement, O = M, ie = ie ? Cl(ie) : null, ie !== null && (Ye = m(ie), fe = ie.tag, ie !== Ye || fe !== 5 && fe !== 27 && fe !== 6) && (ie = null)) : (O = null, ie = M), O !== ie)) {
            if (fe = sc, G = "onMouseLeave", E = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (fe = rc, G = "onPointerLeave", E = "onPointerEnter", A = "pointer"), Ye = O == null ? B : Xa(O), L = ie == null ? B : Xa(ie), B = new fe(
              G,
              A + "leave",
              O,
              a,
              Z
            ), B.target = Ye, B.relatedTarget = L, G = null, Cl(Z) === M && (fe = new fe(
              E,
              A + "enter",
              ie,
              a,
              Z
            ), fe.target = L, fe.relatedTarget = Ye, G = fe), Ye = G, O && ie)
              t: {
                for (fe = mo, E = O, A = ie, L = 0, G = E; G; G = fe(G))
                  L++;
                G = 0;
                for (var ue = A; ue; ue = fe(ue))
                  G++;
                for (; 0 < L - G; )
                  E = fe(E), L--;
                for (; 0 < G - L; )
                  A = fe(A), G--;
                for (; L--; ) {
                  if (E === A || A !== null && E === A.alternate) {
                    fe = E;
                    break t;
                  }
                  E = fe(E), A = fe(A);
                }
                fe = null;
              }
            else fe = null;
            O !== null && P6(
              Q,
              B,
              O,
              fe,
              !1
            ), ie !== null && Ye !== null && P6(
              Q,
              Ye,
              ie,
              fe,
              !0
            );
          }
        }
        e: {
          if (B = M ? Xa(M) : window, O = B.nodeName && B.nodeName.toLowerCase(), O === "select" || O === "input" && B.type === "file")
            var ke = gc;
          else if (hc(B))
            if (vc)
              ke = Su;
            else {
              ke = Cu;
              var se = xu;
            }
          else
            O = B.nodeName, !O || O.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? M && y2(M.elementType) && (ke = gc) : ke = wu;
          if (ke && (ke = ke(e, M))) {
            pc(
              Q,
              ke,
              a,
              Z
            );
            break e;
          }
          se && se(e, B, M), e === "focusout" && M && B.type === "number" && M.memoizedProps.value != null && ne(B, "number", B.value);
        }
        switch (se = M ? Xa(M) : window, e) {
          case "focusin":
            (hc(se) || se.contentEditable === "true") && (_n = se, B2 = M, qi = null);
            break;
          case "focusout":
            qi = B2 = _n = null;
            break;
          case "mousedown":
            z2 = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            z2 = !1, jc(Q, a, Z);
            break;
          case "selectionchange":
            if (ju) break;
          case "keydown":
          case "keyup":
            jc(Q, a, Z);
        }
        var xe;
        if (L2)
          e: {
            switch (e) {
              case "compositionstart":
                var Ee = "onCompositionStart";
                break e;
              case "compositionend":
                Ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ee = "onCompositionUpdate";
                break e;
            }
            Ee = void 0;
          }
        else
          Nn ? dc(e, a) && (Ee = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ee = "onCompositionStart");
        Ee && (uc && a.locale !== "ko" && (Nn || Ee !== "onCompositionStart" ? Ee === "onCompositionEnd" && Nn && (xe = nc()) : (Sl = Z, S2 = "value" in Sl ? Sl.value : Sl.textContent, Nn = !0)), se = q1(M, Ee), 0 < se.length && (Ee = new cc(
          Ee,
          e,
          null,
          a,
          Z
        ), Q.push({ event: Ee, listeners: se }), xe ? Ee.data = xe : (xe = mc(a), xe !== null && (Ee.data = xe)))), (xe = pu ? gu(e, a) : vu(e, a)) && (Ee = q1(M, "onBeforeInput"), 0 < Ee.length && (se = new cc(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          Z
        ), Q.push({
          event: se,
          listeners: Ee
        }), se.data = xe)), ro(
          Q,
          e,
          M,
          a,
          Z
        );
      }
      W6(Q, t);
    });
  }
  function os(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function q1(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var n = e, s = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || s === null || (n = ki(e, a), n != null && l.unshift(
        os(e, n, s)
      ), n = ki(e, t), n != null && l.push(
        os(e, n, s)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function mo(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function P6(e, t, a, l, n) {
    for (var s = t._reactName, f = []; a !== null && a !== l; ) {
      var h = a, C = h.alternate, M = h.stateNode;
      if (h = h.tag, C !== null && C === l) break;
      h !== 5 && h !== 26 && h !== 27 || M === null || (C = M, n ? (M = ki(a, s), M != null && f.unshift(
        os(a, M, C)
      )) : n || (M = ki(a, s), M != null && f.push(
        os(a, M, C)
      ))), a = a.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var ho = /\r\n?/g, po = /\u0000|\uFFFD/g;
  function e4(e) {
    return (typeof e == "string" ? e : "" + e).replace(ho, `
`).replace(po, "");
  }
  function t4(e, t) {
    return t = e4(t), e4(e) === t;
  }
  function Ge(e, t, a, l, n, s) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || _e(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && _e(e, "" + l);
        break;
      case "className":
        Fa(e, "class", l);
        break;
      case "tabIndex":
        Fa(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Fa(e, a, l);
        break;
      case "style":
        wa(e, l, s);
        break;
      case "data":
        if (t !== "object") {
          Fa(e, "data", l);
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
        l = Vs("" + l), e.setAttribute(a, l);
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
          typeof s == "function" && (a === "formAction" ? (t !== "input" && Ge(e, t, "name", n.name, n, null), Ge(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ge(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ge(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ge(e, t, "encType", n.encType, n, null), Ge(e, t, "method", n.method, n, null), Ge(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Vs("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Ka);
        break;
      case "onScroll":
        l != null && Ae("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ae("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(u(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(u(60));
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
        a = Vs("" + l), e.setAttributeNS(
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
        Ae("beforetoggle", e), Ae("toggle", e), Tn(e, "popover", l);
        break;
      case "xlinkActuate":
        Ca(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Ca(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Ca(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Ca(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Ca(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Ca(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Ca(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Ca(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Ca(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Tn(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = G8.get(a) || a, Tn(e, a, l));
    }
  }
  function n0(e, t, a, l, n, s) {
    switch (a) {
      case "style":
        wa(e, l, s);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(u(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? _e(e, l) : (typeof l == "number" || typeof l == "bigint") && _e(e, "" + l);
        break;
      case "onScroll":
        l != null && Ae("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ae("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = Ka);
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
        if (!Mn.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), t = a.slice(2, n ? a.length - 7 : void 0), s = e[St] || null, s = s != null ? s[a] : null, typeof s == "function" && e.removeEventListener(t, s, n), typeof l == "function")) {
              typeof s != "function" && s !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, n);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Tn(e, a, l);
          }
    }
  }
  function Dt(e, t, a) {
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
        Ae("error", e), Ae("load", e);
        var l = !1, n = !1, s;
        for (s in a)
          if (a.hasOwnProperty(s)) {
            var f = a[s];
            if (f != null)
              switch (s) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Ge(e, t, s, f, a, null);
              }
          }
        n && Ge(e, t, "srcSet", a.srcSet, a, null), l && Ge(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ae("invalid", e);
        var h = s = f = n = null, C = null, M = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var Z = a[l];
            if (Z != null)
              switch (l) {
                case "name":
                  n = Z;
                  break;
                case "type":
                  f = Z;
                  break;
                case "checked":
                  C = Z;
                  break;
                case "defaultChecked":
                  M = Z;
                  break;
                case "value":
                  s = Z;
                  break;
                case "defaultValue":
                  h = Z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Z != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Ge(e, t, l, Z, a, null);
              }
          }
        $(
          e,
          s,
          h,
          C,
          M,
          f,
          n,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), l = f = s = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (h = a[n], h != null))
            switch (n) {
              case "value":
                s = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                l = h;
              default:
                Ge(e, t, n, h, a, null);
            }
        t = s, a = f, e.multiple = !!l, t != null ? de(e, !!l, t, !1) : a != null && de(e, !!l, a, !0);
        return;
      case "textarea":
        Ae("invalid", e), s = n = l = null;
        for (f in a)
          if (a.hasOwnProperty(f) && (h = a[f], h != null))
            switch (f) {
              case "value":
                l = h;
                break;
              case "defaultValue":
                n = h;
                break;
              case "children":
                s = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(u(91));
                break;
              default:
                Ge(e, t, f, h, a, null);
            }
        re(e, l, n, s);
        return;
      case "option":
        for (C in a)
          if (a.hasOwnProperty(C) && (l = a[C], l != null))
            switch (C) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ge(e, t, C, l, a, null);
            }
        return;
      case "dialog":
        Ae("beforetoggle", e), Ae("toggle", e), Ae("cancel", e), Ae("close", e);
        break;
      case "iframe":
      case "object":
        Ae("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < us.length; l++)
          Ae(us[l], e);
        break;
      case "image":
        Ae("error", e), Ae("load", e);
        break;
      case "details":
        Ae("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ae("error", e), Ae("load", e);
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
        for (M in a)
          if (a.hasOwnProperty(M) && (l = a[M], l != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Ge(e, t, M, l, a, null);
            }
        return;
      default:
        if (y2(t)) {
          for (Z in a)
            a.hasOwnProperty(Z) && (l = a[Z], l !== void 0 && n0(
              e,
              t,
              Z,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (h in a)
      a.hasOwnProperty(h) && (l = a[h], l != null && Ge(e, t, h, l, a, null));
  }
  function go(e, t, a, l) {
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
        var n = null, s = null, f = null, h = null, C = null, M = null, Z = null;
        for (O in a) {
          var Q = a[O];
          if (a.hasOwnProperty(O) && Q != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = Q;
              default:
                l.hasOwnProperty(O) || Ge(e, t, O, null, l, Q);
            }
        }
        for (var B in l) {
          var O = l[B];
          if (Q = a[B], l.hasOwnProperty(B) && (O != null || Q != null))
            switch (B) {
              case "type":
                s = O;
                break;
              case "name":
                n = O;
                break;
              case "checked":
                M = O;
                break;
              case "defaultChecked":
                Z = O;
                break;
              case "value":
                f = O;
                break;
              case "defaultValue":
                h = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(u(137, t));
                break;
              default:
                O !== Q && Ge(
                  e,
                  t,
                  B,
                  O,
                  l,
                  Q
                );
            }
        }
        j(
          e,
          f,
          h,
          C,
          M,
          Z,
          s,
          n
        );
        return;
      case "select":
        O = f = h = B = null;
        for (s in a)
          if (C = a[s], a.hasOwnProperty(s) && C != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                O = C;
              default:
                l.hasOwnProperty(s) || Ge(
                  e,
                  t,
                  s,
                  null,
                  l,
                  C
                );
            }
        for (n in l)
          if (s = l[n], C = a[n], l.hasOwnProperty(n) && (s != null || C != null))
            switch (n) {
              case "value":
                B = s;
                break;
              case "defaultValue":
                h = s;
                break;
              case "multiple":
                f = s;
              default:
                s !== C && Ge(
                  e,
                  t,
                  n,
                  s,
                  l,
                  C
                );
            }
        t = h, a = f, l = O, B != null ? de(e, !!a, B, !1) : !!l != !!a && (t != null ? de(e, !!a, t, !0) : de(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        O = B = null;
        for (h in a)
          if (n = a[h], a.hasOwnProperty(h) && n != null && !l.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ge(e, t, h, null, l, n);
            }
        for (f in l)
          if (n = l[f], s = a[f], l.hasOwnProperty(f) && (n != null || s != null))
            switch (f) {
              case "value":
                B = n;
                break;
              case "defaultValue":
                O = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(u(91));
                break;
              default:
                n !== s && Ge(e, t, f, n, l, s);
            }
        me(e, B, O);
        return;
      case "option":
        for (var ie in a)
          if (B = a[ie], a.hasOwnProperty(ie) && B != null && !l.hasOwnProperty(ie))
            switch (ie) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ge(
                  e,
                  t,
                  ie,
                  null,
                  l,
                  B
                );
            }
        for (C in l)
          if (B = l[C], O = a[C], l.hasOwnProperty(C) && B !== O && (B != null || O != null))
            switch (C) {
              case "selected":
                e.selected = B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                Ge(
                  e,
                  t,
                  C,
                  B,
                  l,
                  O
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
          B = a[fe], a.hasOwnProperty(fe) && B != null && !l.hasOwnProperty(fe) && Ge(e, t, fe, null, l, B);
        for (M in l)
          if (B = l[M], O = a[M], l.hasOwnProperty(M) && B !== O && (B != null || O != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(u(137, t));
                break;
              default:
                Ge(
                  e,
                  t,
                  M,
                  B,
                  l,
                  O
                );
            }
        return;
      default:
        if (y2(t)) {
          for (var Ye in a)
            B = a[Ye], a.hasOwnProperty(Ye) && B !== void 0 && !l.hasOwnProperty(Ye) && n0(
              e,
              t,
              Ye,
              void 0,
              l,
              B
            );
          for (Z in l)
            B = l[Z], O = a[Z], !l.hasOwnProperty(Z) || B === O || B === void 0 && O === void 0 || n0(
              e,
              t,
              Z,
              B,
              l,
              O
            );
          return;
        }
    }
    for (var E in a)
      B = a[E], a.hasOwnProperty(E) && B != null && !l.hasOwnProperty(E) && Ge(e, t, E, null, l, B);
    for (Q in l)
      B = l[Q], O = a[Q], !l.hasOwnProperty(Q) || B === O || B == null && O == null || Ge(e, t, Q, B, l, O);
  }
  function a4(e) {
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
  function vo() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], s = n.transferSize, f = n.initiatorType, h = n.duration;
        if (s && h && a4(f)) {
          for (f = 0, h = n.responseEnd, l += 1; l < a.length; l++) {
            var C = a[l], M = C.startTime;
            if (M > h) break;
            var Z = C.transferSize, Q = C.initiatorType;
            Z && a4(Q) && (C = C.responseEnd, f += Z * (C < h ? 1 : (h - M) / (C - M)));
          }
          if (--l, t += 8 * (s + f) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var i0 = null, s0 = null;
  function H1(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function l4(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function n4(e, t) {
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
  function c0(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var r0 = null;
  function yo() {
    var e = window.event;
    return e && e.type === "popstate" ? e === r0 ? !1 : (r0 = e, !0) : (r0 = null, !1);
  }
  var i4 = typeof setTimeout == "function" ? setTimeout : void 0, bo = typeof clearTimeout == "function" ? clearTimeout : void 0, s4 = typeof Promise == "function" ? Promise : void 0, xo = typeof queueMicrotask == "function" ? queueMicrotask : typeof s4 < "u" ? function(e) {
    return s4.resolve(null).then(e).catch(Co);
  } : i4;
  function Co(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Hl(e) {
    return e === "head";
  }
  function c4(e, t) {
    var a = t, l = 0;
    do {
      var n = a.nextSibling;
      if (e.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), ri(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          fs(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, fs(a);
          for (var s = a.firstChild; s; ) {
            var f = s.nextSibling, h = s.nodeName;
            s[Ma] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && s.rel.toLowerCase() === "stylesheet" || a.removeChild(s), s = f;
          }
        } else
          a === "body" && fs(e.ownerDocument.body);
      a = n;
    } while (a);
    ri(t);
  }
  function r4(e, t) {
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
  function u0(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          u0(a), Li(a);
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
  function wo(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ma])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = ha(e.nextSibling), e === null) break;
    }
    return null;
  }
  function So(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ha(e.nextSibling), e === null)) return null;
    return e;
  }
  function u4(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ha(e.nextSibling), e === null)) return null;
    return e;
  }
  function o0(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function f0(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Ao(e, t) {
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
  function ha(e) {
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
  var d0 = null;
  function o4(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return ha(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function f4(e) {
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
  function d4(e, t, a) {
    switch (t = H1(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function fs(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Li(e);
  }
  var pa = /* @__PURE__ */ new Map(), m4 = /* @__PURE__ */ new Set();
  function Z1(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var fl = I.d;
  I.d = {
    f: jo,
    r: Eo,
    D: Do,
    C: Lo,
    L: Mo,
    m: To,
    X: Bo,
    S: ko,
    M: zo
  };
  function jo() {
    var e = fl.f(), t = B1();
    return e || t;
  }
  function Eo(e) {
    var t = Ve(e);
    t !== null && t.tag === 5 && t.type === "form" ? Tr(t) : fl.r(e);
  }
  var ii = typeof document > "u" ? null : document;
  function h4(e, t, a) {
    var l = ii;
    if (l && typeof t == "string" && t) {
      var n = b(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), m4.has(n) || (m4.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), Dt(t, "link", e), ct(t), l.head.appendChild(t)));
    }
  }
  function Do(e) {
    fl.D(e), h4("dns-prefetch", e, null);
  }
  function Lo(e, t) {
    fl.C(e, t), h4("preconnect", e, t);
  }
  function Mo(e, t, a) {
    fl.L(e, t, a);
    var l = ii;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + b(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + b(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + b(
        a.imageSizes
      ) + '"]')) : n += '[href="' + b(e) + '"]';
      var s = n;
      switch (t) {
        case "style":
          s = si(e);
          break;
        case "script":
          s = ci(e);
      }
      pa.has(s) || (e = x(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), pa.set(s, e), l.querySelector(n) !== null || t === "style" && l.querySelector(ds(s)) || t === "script" && l.querySelector(ms(s)) || (t = l.createElement("link"), Dt(t, "link", e), ct(t), l.head.appendChild(t)));
    }
  }
  function To(e, t) {
    fl.m(e, t);
    var a = ii;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + b(l) + '"][href="' + b(e) + '"]', s = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = ci(e);
      }
      if (!pa.has(s) && (e = x({ rel: "modulepreload", href: e }, t), pa.set(s, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ms(s)))
              return;
        }
        l = a.createElement("link"), Dt(l, "link", e), ct(l), a.head.appendChild(l);
      }
    }
  }
  function ko(e, t, a) {
    fl.S(e, t, a);
    var l = ii;
    if (l && e) {
      var n = wl(l).hoistableStyles, s = si(e);
      t = t || "default";
      var f = n.get(s);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = l.querySelector(
          ds(s)
        ))
          h.loading = 5;
        else {
          e = x(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = pa.get(s)) && m0(e, a);
          var C = f = l.createElement("link");
          ct(C), Dt(C, "link", e), C._p = new Promise(function(M, Z) {
            C.onload = M, C.onerror = Z;
          }), C.addEventListener("load", function() {
            h.loading |= 1;
          }), C.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, G1(f, t, l);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, n.set(s, f);
      }
    }
  }
  function Bo(e, t) {
    fl.X(e, t);
    var a = ii;
    if (a && e) {
      var l = wl(a).hoistableScripts, n = ci(e), s = l.get(n);
      s || (s = a.querySelector(ms(n)), s || (e = x({ src: e, async: !0 }, t), (t = pa.get(n)) && h0(e, t), s = a.createElement("script"), ct(s), Dt(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(n, s));
    }
  }
  function zo(e, t) {
    fl.M(e, t);
    var a = ii;
    if (a && e) {
      var l = wl(a).hoistableScripts, n = ci(e), s = l.get(n);
      s || (s = a.querySelector(ms(n)), s || (e = x({ src: e, async: !0, type: "module" }, t), (t = pa.get(n)) && h0(e, t), s = a.createElement("script"), ct(s), Dt(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(n, s));
    }
  }
  function p4(e, t, a, l) {
    var n = (n = ye.current) ? Z1(n) : null;
    if (!n) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = si(a.href), a = wl(
          n
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = si(a.href);
          var s = wl(
            n
          ).hoistableStyles, f = s.get(e);
          if (f || (n = n.ownerDocument || n, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, f), (s = n.querySelector(
            ds(e)
          )) && !s._p && (f.instance = s, f.state.loading = 5), pa.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, pa.set(e, a), s || No(
            n,
            e,
            a,
            f.state
          ))), t && l === null)
            throw Error(u(528, ""));
          return f;
        }
        if (t && l !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = ci(a), a = wl(
          n
        ).hoistableScripts, l = a.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function si(e) {
    return 'href="' + b(e) + '"';
  }
  function ds(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function g4(e) {
    return x({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function No(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), Dt(t, "link", a), ct(t), e.head.appendChild(t));
  }
  function ci(e) {
    return '[src="' + b(e) + '"]';
  }
  function ms(e) {
    return "script[async]" + e;
  }
  function v4(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + b(a.href) + '"]'
          );
          if (l)
            return t.instance = l, ct(l), l;
          var n = x({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ct(l), Dt(l, "style", n), G1(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = si(a.href);
          var s = e.querySelector(
            ds(n)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, ct(s), s;
          l = g4(a), (n = pa.get(n)) && m0(l, n), s = (e.ownerDocument || e).createElement("link"), ct(s);
          var f = s;
          return f._p = new Promise(function(h, C) {
            f.onload = h, f.onerror = C;
          }), Dt(s, "link", l), t.state.loading |= 4, G1(s, a.precedence, e), t.instance = s;
        case "script":
          return s = ci(a.src), (n = e.querySelector(
            ms(s)
          )) ? (t.instance = n, ct(n), n) : (l = a, (n = pa.get(s)) && (l = x({}, a), h0(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), ct(n), Dt(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, G1(l, a.precedence, e));
    return t.instance;
  }
  function G1(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, s = n, f = 0; f < l.length; f++) {
      var h = l[f];
      if (h.dataset.precedence === t) s = h;
      else if (s !== n) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function m0(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function h0(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Y1 = null;
  function y4(e, t, a) {
    if (Y1 === null) {
      var l = /* @__PURE__ */ new Map(), n = Y1 = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = Y1, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var s = a[n];
      if (!(s[Ma] || s[st] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = s.getAttribute(t) || "";
        f = e + f;
        var h = l.get(f);
        h ? h.push(s) : l.set(f, [s]);
      }
    }
    return l;
  }
  function b4(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function _o(e, t, a) {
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
  function x4(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ro(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = si(l.href), s = t.querySelector(
          ds(n)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Q1.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = s, ct(s);
          return;
        }
        s = t.ownerDocument || t, l = g4(l), (n = pa.get(n)) && m0(l, n), s = s.createElement("link"), ct(s);
        var f = s;
        f._p = new Promise(function(h, C) {
          f.onload = h, f.onerror = C;
        }), Dt(s, "link", l), a.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Q1.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var p0 = 0;
  function Oo(e, t) {
    return e.stylesheets && e.count === 0 && X1(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && X1(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && p0 === 0 && (p0 = 62500 * vo());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && X1(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > p0 ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function Q1() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) X1(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var V1 = null;
  function X1(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, V1 = /* @__PURE__ */ new Map(), t.forEach(Uo, e), V1 = null, Q1.call(e));
  }
  function Uo(e, t) {
    if (!(t.state.loading & 4)) {
      var a = V1.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), V1.set(e, a);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < n.length; s++) {
          var f = n[s];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (a.set(f.dataset.precedence, f), l = f);
        }
        l && a.set(null, l);
      }
      n = t.instance, f = n.getAttribute("data-precedence"), s = a.get(f) || l, s === l && a.set(null, n), a.set(f, n), this.count++, l = Q1.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), s ? s.parentNode.insertBefore(n, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var hs = {
    $$typeof: ee,
    Provider: null,
    Consumer: null,
    _currentValue: ce,
    _currentValue2: ce,
    _threadCount: 0
  };
  function qo(e, t, a, l, n, s, f, h, C) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ya(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ya(0), this.hiddenUpdates = Ya(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = s, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function C4(e, t, a, l, n, s, f, h, C, M, Z, Q) {
    return e = new qo(
      e,
      t,
      a,
      f,
      C,
      M,
      Z,
      Q,
      h
    ), t = 1, s === !0 && (t |= 24), s = aa(3, null, null, t), e.current = s, s.stateNode = e, t = F2(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, I2(s), e;
  }
  function w4(e) {
    return e ? (e = Un, e) : Un;
  }
  function S4(e, t, a, l, n, s) {
    n = w4(n), l.context === null ? l.context = n : l.pendingContext = n, l = Ml(t), l.payload = { element: a }, s = s === void 0 ? null : s, s !== null && (l.callback = s), a = Tl(e, l, t), a !== null && (Wt(a, e, t), Xi(a, e, t));
  }
  function A4(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function g0(e, t) {
    A4(e, t), (e = e.alternate) && A4(e, t);
  }
  function j4(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = nn(e, 67108864);
      t !== null && Wt(t, e, 67108864), g0(e, 67108864);
    }
  }
  function E4(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ca();
      t = He(t);
      var a = nn(e, t);
      a !== null && Wt(a, e, t), g0(e, t);
    }
  }
  var $1 = !0;
  function Ho(e, t, a, l) {
    var n = N.T;
    N.T = null;
    var s = I.p;
    try {
      I.p = 2, v0(e, t, a, l);
    } finally {
      I.p = s, N.T = n;
    }
  }
  function Zo(e, t, a, l) {
    var n = N.T;
    N.T = null;
    var s = I.p;
    try {
      I.p = 8, v0(e, t, a, l);
    } finally {
      I.p = s, N.T = n;
    }
  }
  function v0(e, t, a, l) {
    if ($1) {
      var n = y0(l);
      if (n === null)
        l0(
          e,
          t,
          l,
          F1,
          a
        ), L4(e, l);
      else if (Yo(
        n,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (L4(e, l), t & 4 && -1 < Go.indexOf(e)) {
        for (; n !== null; ) {
          var s = Ve(n);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var f = Qt(s.pendingLanes);
                  if (f !== 0) {
                    var h = s;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var C = 1 << 31 - bt(f);
                      h.entanglements[1] |= C, f &= ~C;
                    }
                    za(s), (Ne & 6) === 0 && (T1 = tt() + 500, rs(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = nn(s, 2), h !== null && Wt(h, s, 2), B1(), g0(s, 2);
            }
          if (s = y0(l), s === null && l0(
            e,
            t,
            l,
            F1,
            a
          ), s === n) break;
          n = s;
        }
        n !== null && l.stopPropagation();
      } else
        l0(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function y0(e) {
    return e = x2(e), b0(e);
  }
  var F1 = null;
  function b0(e) {
    if (F1 = null, e = Cl(e), e !== null) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return F1 = e, null;
  }
  function D4(e) {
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
        switch (Os()) {
          case vl:
            return 2;
          case An:
            return 8;
          case yl:
          case Us:
            return 32;
          case Ai:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var x0 = !1, Zl = null, Gl = null, Yl = null, ps = /* @__PURE__ */ new Map(), gs = /* @__PURE__ */ new Map(), Ql = [], Go = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function L4(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Zl = null;
        break;
      case "dragenter":
      case "dragleave":
        Gl = null;
        break;
      case "mouseover":
      case "mouseout":
        Yl = null;
        break;
      case "pointerover":
      case "pointerout":
        ps.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gs.delete(t.pointerId);
    }
  }
  function vs(e, t, a, l, n, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: s,
      targetContainers: [n]
    }, t !== null && (t = Ve(t), t !== null && j4(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Yo(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return Zl = vs(
          Zl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return Gl = vs(
          Gl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return Yl = vs(
          Yl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var s = n.pointerId;
        return ps.set(
          s,
          vs(
            ps.get(s) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return s = n.pointerId, gs.set(
          s,
          vs(
            gs.get(s) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function M4(e) {
    var t = Cl(e.target);
    if (t !== null) {
      var a = m(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, Ln(e.priority, function() {
              E4(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = y(a), t !== null) {
            e.blockedOn = t, Ln(e.priority, function() {
              E4(a);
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
  function K1(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = y0(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        b2 = l, a.target.dispatchEvent(l), b2 = null;
      } else
        return t = Ve(a), t !== null && j4(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function T4(e, t, a) {
    K1(e) && a.delete(t);
  }
  function Qo() {
    x0 = !1, Zl !== null && K1(Zl) && (Zl = null), Gl !== null && K1(Gl) && (Gl = null), Yl !== null && K1(Yl) && (Yl = null), ps.forEach(T4), gs.forEach(T4);
  }
  function J1(e, t) {
    e.blockedOn === t && (e.blockedOn = null, x0 || (x0 = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Qo
    )));
  }
  var W1 = null;
  function k4(e) {
    W1 !== e && (W1 = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        W1 === e && (W1 = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (b0(l || a) === null)
              continue;
            break;
          }
          var s = Ve(a);
          s !== null && (e.splice(t, 3), t -= 3, y3(
            s,
            {
              pending: !0,
              data: n,
              method: a.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function ri(e) {
    function t(C) {
      return J1(C, e);
    }
    Zl !== null && J1(Zl, e), Gl !== null && J1(Gl, e), Yl !== null && J1(Yl, e), ps.forEach(t), gs.forEach(t);
    for (var a = 0; a < Ql.length; a++) {
      var l = Ql[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ql.length && (a = Ql[0], a.blockedOn === null); )
      M4(a), a.blockedOn === null && Ql.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], s = a[l + 1], f = n[St] || null;
        if (typeof s == "function")
          f || k4(a);
        else if (f) {
          var h = null;
          if (s && s.hasAttribute("formAction")) {
            if (n = s, f = s[St] || null)
              h = f.formAction;
            else if (b0(n) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? a[l + 1] = h : (a.splice(l, 3), l -= 3), k4(a);
        }
      }
  }
  function B4() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(f) {
            return n = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function C0(e) {
    this._internalRoot = e;
  }
  I1.prototype.render = C0.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var a = t.current, l = ca();
    S4(a, l, e, t, null, null);
  }, I1.prototype.unmount = C0.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      S4(e.current, 2, null, e, null, null), B1(), t[Qa] = null;
    }
  };
  function I1(e) {
    this._internalRoot = e;
  }
  I1.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Mt();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ql.length && t !== 0 && t < Ql[a].priority; a++) ;
      Ql.splice(a, 0, e), a === 0 && M4(e);
    }
  };
  var z4 = r.version;
  if (z4 !== "19.2.0")
    throw Error(
      u(
        527,
        z4,
        "19.2.0"
      )
    );
  I.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = v(t), e = e !== null ? S(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vo = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: N,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var P1 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!P1.isDisabled && P1.supportsFiber)
      try {
        bl = P1.inject(
          Vo
        ), wt = P1;
      } catch {
      }
  }
  return bs.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var a = !1, l = "", n = Hr, s = Zr, f = Gr;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = C4(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      s,
      f,
      B4
    ), e[Qa] = t.current, a0(e), new C0(t);
  }, bs.hydrateRoot = function(e, t, a) {
    if (!d(e)) throw Error(u(299));
    var l = !1, n = "", s = Hr, f = Zr, h = Gr, C = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (s = a.onUncaughtError), a.onCaughtError !== void 0 && (f = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (C = a.formState)), t = C4(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      n,
      C,
      s,
      f,
      h,
      B4
    ), t.context = w4(null), a = t.current, l = ca(), l = He(l), n = Ml(l), n.callback = null, Tl(a, n, l), a = l, t.current.lanes = a, ht(t, a), za(t), e[Qa] = t.current, a0(e), new I1(t);
  }, bs.version = "19.2.0", bs;
}
var Y4;
function a5() {
  if (Y4) return A0.exports;
  Y4 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return c(), A0.exports = t5(), A0.exports;
}
var l5 = a5();
const pi = { v: "vehicle", m: "map", s: "media" }, n5 = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, p8 = {}, g8 = {}, Z0 = [0, 637, 1283, 1920], i5 = [0, 628, 1274, 1920], v8 = (c) => n5[c] ?? c, Q4 = (c, r, o, u) => ({ x: c, y: 0, width: r, height: 980, opacity: o, radius: u });
for (const c of Object.keys(pi)) for (const r of Object.keys(pi)) for (const o of Object.keys(pi)) {
  if (c === o && c !== r) continue;
  const u = c + r + o, d = v8(u), m = c === o, p = {};
  for (const [z, T] of Object.entries(pi)) {
    const V = u.indexOf(z), F = u.split(z).length - 1;
    p[T] = V < 0 ? Q4(z === "m" ? -646 : 1938, 628, 0, m ? 0 : 24) : Q4(V * 646, i5[F], 1, m ? 0 : 24);
  }
  const y = p.vehicle, g = +(y.opacity === 1 && y.width === 628), v = +(d === "single"), S = +(d === "map");
  let x = Z0[1];
  m ? x = d === "map" ? 1920 : 0 : c === r && (x = Z0[2]), p8[d] = u, g8[d] = {
    panes: p,
    split: { position: x, second: r !== o && c !== r ? 1283 : 1920 },
    weights: { single: v, dual: 1 - g - v - S, triple: g, map: S },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: y.width }
  };
}
const zt = Object.freeze(g8);
function y8(c, r = "main") {
  const o = p8[c], u = [...new Set(o)], [d, m, p] = u;
  let y, g, v;
  if (p)
    y = u, r === "second" ? (v = 2, g = [p + p + p, m + p + p, o, d + m + m]) : (v = 1, g = [m + m + p, o, d + d + m, d + d + d]);
  else if (r === "left" || r === "right" || !m) {
    const x = r === "left" || r === "main" && zt[c].split.position === 0, z = m ? Object.keys(pi).find((T) => !u.includes(T)) : d === "m" ? x ? "s" : "v" : "m";
    v = x ? 0 : 3, y = x ? [z, ...u] : [...u, z], x ? g = [o, z + d + (m ?? d), z + z + d, z.repeat(3)] : g = [z.repeat(3), (m ?? d) + z + z, d + (m ?? d) + z, o];
  } else
    v = o[0] === o[1] ? 2 : 1, y = u, g = [m + m + m, d + m + m, d + d + m, d + d + d];
  return { frames: g.map((x, z) => {
    const T = v8(x), V = zt[T], F = { ...V.panes };
    for (const X of y) {
      if (x.includes(X)) continue;
      const H = pi[X], _ = y.indexOf(X) < y.indexOf(x[0]);
      F[H] = { ...F[H], x: _ ? -646 : 1938 };
    }
    return { mode: T, position: Z0[z], layout: { ...V, panes: F } };
  }), start: v, fromThreePanes: u.length === 3 };
}
function s5(c, r, o = 0, u = c.frames[c.start].position) {
  const d = (y) => c.frames.reduce((g, v) => Math.abs(y - v.position) < Math.abs(y - g.position) ? v : g), m = d(r), p = Math.abs(r - m.position) < 96 ? m : d(r + Math.max(-240, Math.min(240, o * 0.16)));
  return c.fromThreePanes && p === c.frames[c.start] && u - r >= 64 ? c.frames[c.start - 1] : p;
}
const Xl = (c) => JSON.parse(JSON.stringify(c)), oi = (c) => Math.max(0, Math.min(1, c));
function b8(c, r, o = []) {
  for (const [u, d] of Object.entries(c))
    typeof d == "number" ? r([...o, u], d) : b8(d, r, [...o, u]);
}
function kt(c, r) {
  return r.reduce((o, u) => o[u], c);
}
function Ea(c, r, o) {
  const u = r.slice(0, -1).reduce((d, m) => d[m], c);
  u[r[r.length - 1]] = o;
}
function V4(c, r) {
  const o = r <= 637 ? 0 : r <= 1283 ? 1 : 2, u = c.frames[o], d = c.frames[o + 1];
  return { from: u.layout, to: d.layout, t: oi((r - u.position) / (d.position - u.position)) };
}
function J0(c, r, o, u, d = 13) {
  const m = c - o, p = r + d * m, y = Math.exp(-d * u);
  return {
    position: o + (m + p * u) * y,
    velocity: (r - d * p * u) * y
  };
}
function c5({
  onFrame: c = () => {
  },
  initialMode: r = "single",
  reducedMotion: o = !1,
  continuous: u = !1,
  frequency: d = 12,
  requestFrame: m = (g) => requestAnimationFrame(g),
  cancelFrame: p = (g) => cancelAnimationFrame(g),
  now: y = () => performance.now()
} = {}) {
  if (!zt[r]) throw new RangeError(`Unknown HMI layout: ${r}`);
  let g = r, v = zt[g], S = Xl(zt[g]);
  const x = Xl(S), z = [];
  b8(x, (q) => {
    z.push(q), Ea(x, q, 0);
  });
  let T = null, V = null, F = !1, X = !1, H = !0, _ = !1, ee = y(), le = 0, K = null;
  function he() {
    const q = Xl(S);
    for (const J of Object.values(q.panes))
      J.opacity = oi(J.opacity), J.width = Math.max(1, J.width), J.radius = Math.max(0, J.radius);
    q.split.position = Math.max(0, Math.min(1920, q.split.position));
    for (const J of Object.keys(q.weights)) q.weights[J] = oi(q.weights[J]);
    const k = Object.values(q.weights).reduce((J, oe) => J + oe, 0) || 1;
    for (const J of Object.keys(q.weights)) q.weights[J] /= k;
    q.camera.topWeight = oi(q.camera.topWeight);
    const U = oi((q.camera.topWeight - 0.28) / 0.72);
    return q.camera.topWeight = U * U * (3 - 2 * U), q.camera.homeWeight = 1 - q.camera.topWeight, { ...q, mode: g, settled: H, time: ee, delta: le, dragging: !!K, grab: K && { handle: K.handle, position: K.previous } };
  }
  function P() {
    !F && !X && T === null && (!H && !K || u || _) && (T = m(D));
  }
  function D(q) {
    if (T = null, F || X) return;
    if (_ = !1, ee = q, le = V === null ? 0 : Math.max(0, Math.min(64, q - V)), V = q, K) {
      c(he()), P();
      return;
    }
    const k = v;
    let U = 0, J = 0;
    for (const oe of z) {
      const Ce = o ? { position: kt(k, oe), velocity: 0 } : J0(kt(S, oe), kt(x, oe), kt(k, oe), le / 1e3, d);
      Ea(S, oe, Ce.position), Ea(x, oe, Ce.velocity), U = Math.max(U, Math.abs(Ce.position - kt(k, oe))), J = Math.max(J, Math.abs(Ce.velocity));
    }
    H = U < 0.18 && J < 2, H && (v = zt[g], S = Xl(v), z.forEach((oe) => Ea(x, oe, 0))), c(he()), P();
  }
  const W = {
    setMode(q, k = zt[q]) {
      if (!F) {
        if (!zt[q]) throw new RangeError(`Unknown HMI layout: ${q}`);
        q === g && !K && H || (K = null, g = q, v = k, H = !1, T === null && (V = y()), o && (v = zt[g], S = Xl(v), z.forEach((U) => Ea(x, U, 0)), H = !0), c(he()), P());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(q, k = y(), U = "main", J) {
      if (F || K || !Number.isFinite(q)) return !1;
      const oe = y8(g, U);
      let Ce = oe.frames[oe.start].position;
      U === "main" && (Ce = S.split.position), U === "second" && (Ce = S.split.second), Ce = Math.max(0, Math.min(1920, J ?? Ce));
      const { from: N, to: I, t: ce } = V4(oe, Ce), we = Xl(N);
      for (const ge of z) Ea(we, ge, kt(N, ge) + (kt(I, ge) - kt(N, ge)) * ce);
      K = { pointerX: q, base: Ce, previous: Ce, timestamp: k, velocity: 0, handle: U, track: oe, startMode: g, start: Xl(S), pathStart: we };
      for (const ge of Object.keys(S.panes))
        S.panes[ge].opacity === 0 && we.panes[ge].opacity === 0 && (K.start.panes[ge] = { ...we.panes[ge] });
      return z.forEach((ge) => Ea(x, ge, 0)), H = !1, T !== null && p(T), T = null, V = k, c(he()), P(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(q, k = y()) {
      if (!K || F || !Number.isFinite(q)) return;
      const U = Math.max(0, Math.min(1920, K.base + q - K.pointerX));
      if (U === K.previous) return;
      const J = Math.max(1, k - K.timestamp), oe = (U - K.previous) / J * 1e3, Ce = 1 - Math.exp(-J / 40);
      K.velocity += (oe - K.velocity) * Ce, K.velocity = Math.max(-4500, Math.min(4500, K.velocity));
      const { from: N, to: I, t: ce } = V4(K.track, U), we = U >= K.base ? 1920 - K.base : K.base, ge = 1 - oi(Math.abs(U - K.base) / Math.max(1, we));
      for (const w of z) {
        const Y = kt(N, w), ae = Y + (kt(I, w) - Y) * ce + (kt(K.start, w) - kt(K.pathStart, w)) * ge, te = kt(S, w);
        Ea(S, w, ae);
        const pe = U - K.previous, ye = Math.abs(pe) > 1e-3 ? (ae - te) / pe : 0;
        Ea(x, w, ye * K.velocity);
      }
      if (K.handle === "main" || K.handle === "second") {
        const w = K.handle === "main" ? "position" : "second";
        S.split[w] = U, x.split[w] = K.velocity;
      }
      K.previous = U, K.timestamp = k, ee = k, le = J, o ? c(he()) : (_ = !0, P());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: q = !1 } = {}) {
      if (!K || F) return g;
      const k = Math.max(0, y() - K.timestamp), U = K.velocity * Math.exp(-k / 80), J = q ? K.track.frames[K.track.start] : s5(K.track, K.previous, U, K.base), oe = J.mode, Ce = Math.exp(-k / 80);
      for (const N of z) {
        const I = kt(J.layout, N) - kt(S, N), ce = Math.sign(I), we = kt(x, N) * Ce * ce, ge = Math.min(Math.max(0, we), d * Math.abs(I));
        Ea(x, N, ce * ge);
      }
      return V = y(), K = null, W.setMode(oe, J.layout), oe;
    },
    getSnapshot: he,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      F || (_ = !0, P());
    },
    setReducedMotion(q) {
      F || (o = !!q, o && !H && !K && (v = zt[g], S = Xl(v), z.forEach((k) => Ea(x, k, 0)), H = !0, c(he())), P());
    },
    setContinuous(q) {
      u = !!q, P();
    },
    pause() {
      X = !0, T !== null && p(T), T = null, V = null;
    },
    resume() {
      F || (X = !1, V = y(), P());
    },
    dispose() {
      F = !0, K = null, T !== null && p(T), T = null;
    }
  };
  return c(he()), P(), W;
}
const r5 = 1080, L0 = (c) => Math.max(0, Math.min(1, c));
function u5({
  onFrame: c = () => {
  },
  reducedMotion: r = !1,
  requestFrame: o = (p) => requestAnimationFrame(p),
  cancelFrame: u = (p) => cancelAnimationFrame(p),
  now: d = () => performance.now(),
  initialOpen: m = !1
} = {}) {
  let p = m ? 1 : 0, y = p, g = 0, v = !1, S = !0, x = !1, z = !1, T = null, V = d(), F = 0, X = p, H = y, _ = 0, ee = 0;
  const le = () => ({ progress: L0(p), target: y, dragging: v, settled: S }), K = () => c(le()), he = () => {
    T !== null && u(T), T = null;
  }, P = () => {
    !x && !z && !v && !S && T === null && (T = o(D));
  };
  function D(q) {
    if (T = null, x || z || v) return;
    const k = J0(p, g, y, Math.min(64, Math.max(0, q - V)) / 1e3, 17);
    V = q, p = L0(k.position), g = k.velocity, (p === 0 && g < 0 || p === 1 && g > 0) && (g = 0), S = Math.abs(p - y) < 15e-5 && Math.abs(g) < 2e-3, S && (p = y, g = 0), K(), P();
  }
  function W(q, k = !1) {
    y = q, v = !1, k || (g = 0), S = r || Math.abs(p - y) < 15e-5 && Math.abs(g) < 2e-3, S && (p = y, g = 0), V = d(), K(), P();
  }
  return {
    getSnapshot: le,
    setOpen(q) {
      x || W(q ? 1 : 0, !0);
    },
    begin(q, k = d()) {
      x || (he(), v = !0, S = !1, F = _ = q, ee = k, X = p, H = y, g = 0, K());
    },
    move(q, k = d()) {
      if (!v || x) return;
      const U = L0(X + (q - F) / r5);
      if (U === p) return;
      const J = Math.max(1, k - ee), oe = (U - p) / (J / 1e3);
      g += (oe - g) * (1 - Math.exp(-J / 40)), p = U, _ = q, ee = k, K();
    },
    release(q = d()) {
      if (!v || x) return y === 1;
      g *= Math.exp(-Math.max(0, q - ee) / 80), g = Math.max(-3, Math.min(3, g));
      const k = Math.abs(_ - F), U = p + g * 0.18, J = k <= 24 ? H : Math.abs(g) > 0.65 ? +(g > 0) : +(U > (H ? 0.65 : 0.35));
      return W(J, !0), J === 1;
    },
    cancel() {
      v && !x && W(H);
    },
    setReducedMotion(q) {
      r = !!q, r && !v && W(y);
    },
    pause() {
      z = !0, he();
    },
    resume() {
      z = !1, V = d(), P();
    },
    dispose() {
      x = !0, he();
    }
  };
}
const o5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EC9FA0BD-D7FD-5906-A29D-C9FCD1C67855</title>
    <g id="icon/图标库/泊车/俯视备份" stroke="none" fill="none">
        <g id="commond_icon_settings_control_lock_close_40px">
            <path d="M40,24 C40,15.163444 32.836556,8 24,8 C15.163444,8 8,15.163444 8,24 C8,32.836556 15.163444,40 24,40" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
            <g id="P" stroke-width="1" fill-rule="evenodd" transform="translate(17, 12)" fill="color(display-p3 1.000 1.000 1.000)">
                <path d="M8.24,5.9 C9.97333333,5.9 11.3233333,6.34333333 12.29,7.23 C13.2566667,8.11666667 13.74,9.35333333 13.74,10.94 C13.74,12.5266667 13.2733333,13.7633333 12.34,14.65 C11.4066667,15.5366667 10.1,15.98 8.42,15.98 L5.18,15.98 L5.18,19.82 C5.18,20.582153 4.56215295,21.2 3.8,21.2 C3.03784705,21.2 2.42,20.582153 2.42,19.82 L2.42,7.9 C2.42,6.7954305 3.3154305,5.9 4.42,5.9 L8.24,5.9 Z M7.88,13.46 C8.85333333,13.46 9.60333333,13.2433333 10.13,12.81 C10.6566667,12.3766667 10.92,11.7533333 10.92,10.94 C10.92,10.14 10.6566667,9.52 10.13,9.08 C9.60333333,8.64 8.85333333,8.42 7.88,8.42 L5.18,8.42 L5.18,13.46 L7.88,13.46 Z" id="形状" fill-rule="nonzero"></path>
            </g>
        </g>
        <g id="A" stroke-width="1" fill-rule="evenodd" transform="translate(29.5549, 23.78)" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M10.4936505,13.9270601 L7.30141005,5.46440918 C7.01895256,4.71561249 6.30229914,4.22 5.502,4.22 C4.70170086,4.22 3.98504744,4.71561249 3.70258995,5.46440918 L0.510349475,13.9270601 C0.263633672,14.5811054 0.746964806,15.28 1.44599548,15.28 L2.04831354,15.28 C2.47335769,15.28 2.85195828,15.0113123 2.99226215,14.6100925 L3.556,12.998 L7.448,12.998 L8.01173785,14.6100925 C8.15204172,15.0113123 8.53064231,15.28 8.95568646,15.28 L9.55800452,15.28 C10.2570352,15.28 10.7403663,14.5811054 10.4936505,13.9270601 Z M5.46,7.608 L5.544,7.608 L6.58,10.562 L4.424,10.562 L5.46,7.608 Z" id="形状" fill-rule="nonzero"></path>
        </g>
    </g>
</svg>`, f5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>06782B96-286F-55D9-A813-203F7F3A1973</title>
    <defs>
        <rect id="path-1" x="0" y="0" width="40.0000021" height="39.9999979"></rect>
    </defs>
    <g id="surround-icon-camera-front-selected" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="master_svg1_21_06939" transform="translate(24, 24) scale(-1, 1) translate(-24, -24)translate(4, 4)">
            <mask id="mask-2" fill="white">
                <use xlink:href="#path-1"></use>
            </mask>
            <g id="矩形"></g>
            <g id="编组" mask="url(#mask-2)" fill="color(display-p3 0.000 0.000 0.000)">
                <g transform="translate(5.0863, 5.5132)">
                    <path d="M23.3868174,23.8887926 L23.3869624,25.7819806 C23.3870344,26.7025345 24.1332054,27.4486465 25.0536304,27.4486465 C25.9741055,27.4486465 26.7202965,26.7024545 26.7202965,25.7818536 L26.7202965,23.8885347 L26.7202965,18.2184249 L26.7202965,14.3096741 L26.7202965,13.5385542 C26.7202965,11.2117996 25.8975178,9.22579021 24.2522544,7.5805259 C22.6069917,5.93526165 20.6209819,5.11262953 18.2942251,5.11262953 L11.5349747,5.11262953 C9.20821982,5.11262953 7.22221015,5.93526165 5.57694573,7.5805259 C3.93168138,9.22579021 3.10904921,11.2117996 3.10904921,13.5385542 L3.10904921,14.3097921 L3.10904921,18.2184249 L3.10904921,25.7819806 C3.10904921,26.7024545 3.85524114,27.4486465 4.77571579,27.4486465 C5.69619034,27.4486465 6.44238238,26.7024545 6.44238238,25.7819806 L6.44238238,13.5385542 C6.44238238,12.1322736 6.93957797,10.9319383 7.93396916,9.93754838 C8.92835901,8.94315776 10.1286942,8.44596246 11.5349747,8.44596246 L18.2942251,8.44596246 C19.7005065,8.44596246 20.9008422,8.9431581 21.8952323,9.93754938 C22.8896223,10.9319387 23.3868174,12.1322736 23.3868174,13.5385542 L23.3868174,23.8887926 Z" id="形状"></path>
                    <path d="M2.51367729,13.4868167 L4.31367729,13.4868167 C4.87372979,13.4868167 5.15375605,13.4868167 5.36766779,13.5958102 C5.55582988,13.6916835 5.70881044,13.8446641 5.80468381,14.0328262 C5.91367729,14.2467379 5.91367729,14.5267642 5.91367729,15.0868167 L5.91367729,15.8868167 C5.91367729,16.4468692 5.91367729,16.7268955 5.80468381,16.9408072 C5.70881044,17.1289693 5.55582988,17.2819498 5.36766779,17.3778232 C5.15375605,17.4868167 4.87372979,17.4868167 4.31367729,17.4868167 L2.51367729,17.4868167 C1.95362478,17.4868167 1.67359853,17.4868167 1.45968679,17.3778232 C1.2715247,17.2819498 1.11854414,17.1289693 1.02267076,16.9408072 C0.913677288,16.7268955 0.913677288,16.4468692 0.913677288,15.8868167 L0.913677288,15.0868167 C0.913677288,14.5267642 0.913677288,14.2467379 1.02267076,14.0328262 C1.11854414,13.8446641 1.2715247,13.6916835 1.45968679,13.5958102 C1.67359853,13.4868167 1.95362478,13.4868167 2.51367729,13.4868167 Z" id="矩形"></path>
                    <path d="M25.5136773,13.4868167 L27.3136773,13.4868167 C27.8737298,13.4868167 28.153756,13.4868167 28.3676678,13.5958102 C28.5558299,13.6916835 28.7088104,13.8446641 28.8046838,14.0328262 C28.9136773,14.2467379 28.9136773,14.5267642 28.9136773,15.0868167 L28.9136773,15.8868167 C28.9136773,16.4468692 28.9136773,16.7268955 28.8046838,16.9408072 C28.7088104,17.1289693 28.5558299,17.2819498 28.3676678,17.3778232 C28.153756,17.4868167 27.8737298,17.4868167 27.3136773,17.4868167 L25.5136773,17.4868167 C24.9536248,17.4868167 24.6735985,17.4868167 24.4596868,17.3778232 C24.2715247,17.2819498 24.1185441,17.1289693 24.0226708,16.9408072 C23.9136773,16.7268955 23.9136773,16.4468692 23.9136773,15.8868167 L23.9136773,15.0868167 C23.9136773,14.5267642 23.9136773,14.2467379 24.0226708,14.0328262 C24.1185441,13.8446641 24.2715247,13.6916835 24.4596868,13.5958102 C24.6735985,13.4868167 24.9536248,13.4868167 25.5136773,13.4868167 Z" id="矩形-2"></path>
                    <path d="M11.4751297,17.5999475 C11.5358813,17.7079475 11.6401908,17.7579475 11.747939,17.7189475 C12.1777857,17.5629475 13.3022647,17.2999475 14.7408183,17.2999475 C16.1873957,17.2999475 17.2751944,17.5579475 17.6901397,17.7129475 C17.7944492,17.7529475 17.8953199,17.6959475 17.9572178,17.5939475 L19.705261,14.9109475 C19.7637202,14.7829475 19.7155774,14.6349475 19.584904,14.5829475 C18.9567547,14.3309475 17.1674462,13.7129475 14.7442571,13.7129475 C12.3245067,13.7129475 10.5099806,14.3289475 9.87609998,14.5779475 C9.74542658,14.6289475 9.6961375,14.7759475 9.75345039,14.9049475 L11.4751297,17.5999475 Z" id="Fill-3"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, d5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>D626EFD4-954B-543F-8D93-D98994433BEB</title>
    <defs>
        <rect id="path-1" x="0" y="0" width="40.0000021" height="39.9999979"></rect>
    </defs>
    <g id="surround-icon-camera-front" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="master_svg1_21_06939" transform="translate(24, 24) scale(-1, 1) translate(-24, -24)translate(4, 4)">
            <mask id="mask-2" fill="white">
                <use xlink:href="#path-1"></use>
            </mask>
            <g id="矩形"></g>
            <g id="编组" mask="url(#mask-2)" fill="color(display-p3 1.000 1.000 1.000)">
                <g transform="translate(5.0863, 5.5132)">
                    <path d="M23.3868174,23.8887926 L23.3869624,25.7819806 C23.3870344,26.7025345 24.1332054,27.4486465 25.0536304,27.4486465 C25.9741055,27.4486465 26.7202965,26.7024545 26.7202965,25.7818536 L26.7202965,23.8885347 L26.7202965,18.2184249 L26.7202965,14.3096741 L26.7202965,13.5385542 C26.7202965,11.2117996 25.8975178,9.22579021 24.2522544,7.5805259 C22.6069917,5.93526165 20.6209819,5.11262953 18.2942251,5.11262953 L11.5349747,5.11262953 C9.20821982,5.11262953 7.22221015,5.93526165 5.57694573,7.5805259 C3.93168138,9.22579021 3.10904921,11.2117996 3.10904921,13.5385542 L3.10904921,14.3097921 L3.10904921,18.2184249 L3.10904921,25.7819806 C3.10904921,26.7024545 3.85524114,27.4486465 4.77571579,27.4486465 C5.69619034,27.4486465 6.44238238,26.7024545 6.44238238,25.7819806 L6.44238238,13.5385542 C6.44238238,12.1322736 6.93957797,10.9319383 7.93396916,9.93754838 C8.92835901,8.94315776 10.1286942,8.44596246 11.5349747,8.44596246 L18.2942251,8.44596246 C19.7005065,8.44596246 20.9008422,8.9431581 21.8952323,9.93754938 C22.8896223,10.9319387 23.3868174,12.1322736 23.3868174,13.5385542 L23.3868174,23.8887926 Z" id="形状"></path>
                    <path d="M2.51367729,13.4868167 L4.31367729,13.4868167 C4.87372979,13.4868167 5.15375605,13.4868167 5.36766779,13.5958102 C5.55582988,13.6916835 5.70881044,13.8446641 5.80468381,14.0328262 C5.91367729,14.2467379 5.91367729,14.5267642 5.91367729,15.0868167 L5.91367729,15.8868167 C5.91367729,16.4468692 5.91367729,16.7268955 5.80468381,16.9408072 C5.70881044,17.1289693 5.55582988,17.2819498 5.36766779,17.3778232 C5.15375605,17.4868167 4.87372979,17.4868167 4.31367729,17.4868167 L2.51367729,17.4868167 C1.95362478,17.4868167 1.67359853,17.4868167 1.45968679,17.3778232 C1.2715247,17.2819498 1.11854414,17.1289693 1.02267076,16.9408072 C0.913677288,16.7268955 0.913677288,16.4468692 0.913677288,15.8868167 L0.913677288,15.0868167 C0.913677288,14.5267642 0.913677288,14.2467379 1.02267076,14.0328262 C1.11854414,13.8446641 1.2715247,13.6916835 1.45968679,13.5958102 C1.67359853,13.4868167 1.95362478,13.4868167 2.51367729,13.4868167 Z" id="矩形"></path>
                    <path d="M25.5136773,13.4868167 L27.3136773,13.4868167 C27.8737298,13.4868167 28.153756,13.4868167 28.3676678,13.5958102 C28.5558299,13.6916835 28.7088104,13.8446641 28.8046838,14.0328262 C28.9136773,14.2467379 28.9136773,14.5267642 28.9136773,15.0868167 L28.9136773,15.8868167 C28.9136773,16.4468692 28.9136773,16.7268955 28.8046838,16.9408072 C28.7088104,17.1289693 28.5558299,17.2819498 28.3676678,17.3778232 C28.153756,17.4868167 27.8737298,17.4868167 27.3136773,17.4868167 L25.5136773,17.4868167 C24.9536248,17.4868167 24.6735985,17.4868167 24.4596868,17.3778232 C24.2715247,17.2819498 24.1185441,17.1289693 24.0226708,16.9408072 C23.9136773,16.7268955 23.9136773,16.4468692 23.9136773,15.8868167 L23.9136773,15.0868167 C23.9136773,14.5267642 23.9136773,14.2467379 24.0226708,14.0328262 C24.1185441,13.8446641 24.2715247,13.6916835 24.4596868,13.5958102 C24.6735985,13.4868167 24.9536248,13.4868167 25.5136773,13.4868167 Z" id="矩形-2"></path>
                    <path d="M11.4751297,17.5999475 C11.5358813,17.7079475 11.6401908,17.7579475 11.747939,17.7189475 C12.1777857,17.5629475 13.3022647,17.2999475 14.7408183,17.2999475 C16.1873957,17.2999475 17.2751944,17.5579475 17.6901397,17.7129475 C17.7944492,17.7529475 17.8953199,17.6959475 17.9572178,17.5939475 L19.705261,14.9109475 C19.7637202,14.7829475 19.7155774,14.6349475 19.584904,14.5829475 C18.9567547,14.3309475 17.1674462,13.7129475 14.7442571,13.7129475 C12.3245067,13.7129475 10.5099806,14.3289475 9.87609998,14.5779475 C9.74542658,14.6289475 9.6961375,14.7759475 9.75345039,14.9049475 L11.4751297,17.5999475 Z" id="Fill-3"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, m5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>23457955-75C9-55AB-AE4B-7803681FC95B</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, h5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>F016533D-638E-5FE8-8E3B-969778BE20B9</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, p5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="32px" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>772AE724-98EA-53E6-90BB-D9F9502797A6</title>
    <defs>
        <path d="M23.5208119,11.529531 C24,12.0905882 24,12.9365345 24,14.6284271 L24,20.8 C24,21.920105 24,22.4801575 23.782013,22.907981 C23.5902663,23.2843052 23.2843052,23.5902663 22.907981,23.782013 C22.4801575,24 21.920105,24 20.8,24 L14.6284271,24 C12.9365345,24 12.0905882,24 11.529531,23.5208119 C11.0427115,23.1050288 10.7843622,22.4813183 10.8345925,21.8430818 C10.8924826,21.1075174 11.490657,20.509343 12.6870058,19.3129942 L19.3129942,12.6870058 C20.509343,11.490657 21.1075174,10.8924826 21.8430818,10.8345925 C22.4813183,10.7843622 23.1050288,11.0427115 23.5208119,11.529531 Z" id="path-1"></path>
    </defs>
    <g id="surround-icon-corner" stroke="none" fill="none" fill-opacity="0.2" fill-rule="evenodd">
        <g id="icon/图标库/负一屏/角标" transform="translate(16, 16) scale(1, -1) translate(-16, -16)" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M24,14.6284271 L24,20.8 C24,21.920105 24,22.4801575 23.782013,22.907981 C23.5902663,23.2843052 23.2843052,23.5902663 22.907981,23.782013 C22.4801575,24 21.920105,24 20.8,24 L14.6284271,24 C12.9365345,24 12.0905882,24 11.529531,23.5208119 C11.0427115,23.1050288 10.7843622,22.4813183 10.8345925,21.8430818 C10.8924826,21.1075174 11.490657,20.509343 12.6870058,19.3129942 L19.3129942,12.6870058 C20.509343,11.490657 21.1075174,10.8924826 21.8430818,10.8345925 C22.4813183,10.7843622 23.1050288,11.0427115 23.5208119,11.529531 C24,12.0905882 24,12.9365345 24,14.6284271 Z" id="矩形"></path>
        </g>
    </g>
</svg>`, g5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>51B729D3-BB97-597A-BD74-DE7CFA525D31</title>
    <defs>
        <path d="M44,44 L4,44 L4,4 L44,4 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="surround-icon-mirror" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/图标库/车控/后视镜调节" xlink:href="#path-1">
            <g id="后视镜" transform="translate(4, 4)">
                <g id="Clipped" transform="translate(20, 20) scale(-1, 1) translate(-20, -20)">
                    <mask id="mask-3" fill="white">
                        <use xlink:href="#path-2"></use>
                    </mask>
                    <g id="矩形"></g>
                    <path d="M2.64430155,18.5065043 L3.36366035,15.1094843 C4.22888928,16.0704443 5.19632581,16.9087083 6.26596995,17.6242763 L5.93697715,19.1779373 C5.72005341,20.202336 5.94804085,21.120333 6.62093945,21.9319283 C7.29383811,22.743527 8.16340935,23.1493263 9.22965315,23.1493263 L28.2517203,23.1493263 C28.7160737,23.1493263 29.1124037,22.988217 29.4407103,22.6659983 C29.7690817,22.3438497 29.9332673,21.954949 29.9332673,21.4992963 L29.9332673,9.94932224 C29.9332673,9.4936843 29.7690817,9.10477704 29.4407103,8.78260044 C29.1124037,8.46041857 28.7160737,8.29932764 28.2517203,8.29932764 L13.7126573,8.29932764 C12.1190585,8.29932764 10.7041631,8.79276674 9.46797105,9.77964494 C9.09928565,10.0739737 8.77115858,10.392509 8.48358985,10.7352509 C7.72590865,9.93928607 7.08413845,8.99840147 6.55827925,7.91259714 C6.80537151,7.6725122 7.06781365,7.44158784 7.34560565,7.21982404 C9.19989278,5.73949757 11.3222433,4.99933434 13.7126573,4.99933434 L28.2517203,4.99933434 C29.644713,4.99933434 30.8337353,5.48260777 31.8187873,6.44915464 C32.8037713,7.41569637 33.2962633,8.5824189 33.2962633,9.94932224 L33.2962633,19.4684363 L36.9904993,21.0219973 C37.2995663,21.1519893 37.5000179,21.4503133 37.5000179,21.7802603 L37.5000179,34.5860843 C37.5000179,34.9188363 37.1191843,35.1146793 36.8403383,34.9252623 L24.3634533,26.4492763 L9.22965315,26.4492763 C8.18828848,26.4492763 7.20458565,26.227205 6.27854465,25.7830623 C5.39311318,25.358395 4.63767368,24.768871 4.01222615,24.0144903 C3.38678335,23.260111 2.95226195,22.4143857 2.70866195,21.4773143 C2.45389598,20.497285 2.43244251,19.507015 2.64430155,18.5065043 Z M18.8866843,17.8662903 C19.1491723,18.1287783 18.9632763,18.5775733 18.5920703,18.5775733 L13.3307153,18.5775733 C13.0674233,18.5775733 12.7980123,18.5534803 12.5405403,18.4981713 C7.57220675,17.4296403 3.56070065,14.314002 1.39281384,8.54369994 C1.2309558,8.11286354 1.4704766,7.64584164 1.90706826,7.50020194 L3.48810005,6.97282114 C3.92468405,6.82719104 4.39374685,7.06181814 4.55979395,7.49105784 C6.12962688,11.548936 8.92013268,14.1022642 12.9313113,15.1510423 L12.9313113,12.9168305 C12.9313113,12.5456295 13.3801033,12.3597202 13.6425993,12.6222086 L18.8866843,17.8662903 Z M33.0833533,22.9692443 C32.8514147,23.7230217 32.4298927,24.399742 31.8187873,24.9994053 C31.2467627,25.5607253 30.6059773,25.9590623 29.8964313,26.1944163 L34.1370373,29.0751873 L34.1370373,23.4123153 L33.0833533,22.9692443 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, v5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C88CCD3C-1619-5ECE-BDB8-7BEF544AEA3B</title>
    <defs>
        <path d="M45.5,45.5 L2.5,45.5 L2.5,2.5 L45.5,2.5 Z" id="path-1"></path>
        <rect id="path-2" x="2.5" y="2.5" width="43" height="43"></rect>
    </defs>
    <g id="icon/图标库/通用/设置" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M21.2500003,7.85566223 L11.3935933,13.5462618 C9.56025998,14.6047367 8.64359341,16.1924497 8.64359341,18.309401 L8.64359341,29.690599 C8.64359341,31.8075503 9.56026038,33.3952637 11.3935935,34.453739 L21.2500003,40.144337 C23.0833336,41.202811 24.916667,41.202811 26.7500003,40.144337 L36.6064053,34.453739 C38.4397386,33.3952637 39.3564053,31.8075503 39.3564053,29.690599 L39.3564053,18.309401 C39.3564053,16.1924503 38.4397386,14.6047371 36.6064053,13.5462613 L26.7500003,7.85566258 C24.916667,6.79718679 23.0833336,6.79718668 21.2500003,7.85566223 Z M11.6435934,18.309401 C11.6435934,17.3471516 12.0602597,16.6254648 12.8935923,16.1443405 L22.7500003,10.4537382 C23.5833336,9.97261307 24.416667,9.97261317 25.2500003,10.4537385 L35.1064053,16.1443377 C35.9397386,16.6254626 36.3564053,17.3471503 36.3564053,18.309401 L36.3564053,29.690599 C36.3564053,30.6528503 35.9397386,31.3745383 35.1064053,31.855663 L25.2500003,37.546261 C24.416667,38.0273857 23.5833336,38.0273857 22.7500003,37.546261 L12.8935931,31.855663 C12.0602603,31.3745383 11.6435934,30.6528503 11.6435934,29.690599 L11.6435934,18.309401 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" mask="url(#mask-3)"></path>
        <circle id="椭圆形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" mask="url(#mask-3)" cx="24" cy="24" r="5.25"></circle>
    </g>
</svg>`, y5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A5935DFD-51A6-5BD6-9B1C-62CEB80084C3</title>
    <g id="surround-icon-top-view" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/泊车/俯视" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="commond_icon_settings_control_lock_close_40px">
                <path d="M12.6,16 L14.4,16 C14.9600525,16 15.2400788,16 15.4539905,16.1089935 C15.6421526,16.2048669 15.7951331,16.3578474 15.8910065,16.5460095 C16,16.7599212 16,17.0399475 16,17.6 L16,18.4 C16,18.9600525 16,19.2400788 15.8910065,19.4539905 C15.7951331,19.6421526 15.6421526,19.7951331 15.4539905,19.8910065 C15.2400788,20 14.9600525,20 14.4,20 L12.6,20 C12.0399475,20 11.7599212,20 11.5460095,19.8910065 C11.3578474,19.7951331 11.2048669,19.6421526 11.1089935,19.4539905 C11,19.2400788 11,18.9600525 11,18.4 L11,17.6 C11,17.0399475 11,16.7599212 11.1089935,16.5460095 C11.2048669,16.3578474 11.3578474,16.2048669 11.5460095,16.1089935 C11.7599212,16 12.0399475,16 12.6,16 Z" id="矩形"></path>
                <path d="M33.6,16 L35.4,16 C35.9600525,16 36.2400788,16 36.4539905,16.1089935 C36.6421526,16.2048669 36.7951331,16.3578474 36.8910065,16.5460095 C37,16.7599212 37,17.0399475 37,17.6 L37,18.4 C37,18.9600525 37,19.2400788 36.8910065,19.4539905 C36.7951331,19.6421526 36.6421526,19.7951331 36.4539905,19.8910065 C36.2400788,20 35.9600525,20 35.4,20 L33.6,20 C33.0399475,20 32.7599212,20 32.5460095,19.8910065 C32.3578474,19.7951331 32.2048669,19.6421526 32.1089935,19.4539905 C32,19.2400788 32,18.9600525 32,18.4 L32,17.6 C32,17.0399475 32,16.7599212 32.1089935,16.5460095 C32.2048669,16.3578474 32.3578474,16.2048669 32.5460095,16.1089935 C32.7599212,16 33.0399475,16 33.6,16 Z" id="矩形-2"></path>
            </g>
            <path d="M30.8124811,6 C37.5907232,6 40.8307119,7.79485556 40.8307119,12.1842308 L40.8307119,36.1292308 C40.8307119,38.9700996 38.6258759,41.2884615 35.8994811,41.2884615 L25.7254811,41.2884615 C22.9990862,41.2884615 20.7942503,38.9700996 20.7942503,36.1292308 L20.7942503,12.2102308 C20.7942376,12.1985705 20.7942332,12.1946061 20.7950299,12.1850103 C20.7942503,7.86616274 23.9359875,6.05820416 30.4824203,6.00141513 L30.8124811,6 Z M30.8124811,8.28846154 C25.4655179,8.28846154 23.0827119,9.44175675 23.0827119,12.1842308 C23.0827289,12.1946061 23.0827246,12.1985704 23.0827119,12.2102308 L23.0827119,36.1292308 C23.0827119,37.7166468 24.2764743,39 25.7254811,39 L35.8994811,39 C37.3484878,39 38.5422503,37.7166468 38.5422503,36.1292308 L38.5422503,12.1842308 C38.5422503,9.44175675 36.1594443,8.28846154 30.8124811,8.28846154 Z M34.1015811,31.4292308 C34.3025811,31.4292308 34.4645811,31.6212308 34.4645811,31.8582308 L34.4645811,34.2152308 C34.4645811,34.4522308 34.3025811,34.6442308 34.1015811,34.6442308 L27.5585811,34.6442308 C27.3575811,34.6442308 27.1955811,34.4522308 27.1955811,34.2152308 L27.1955811,31.8582308 C27.1955811,31.6212308 27.3575811,31.4292308 27.5585811,31.4292308 L34.1015811,31.4292308 Z M30.8253811,16.2261308 C32.9393811,16.2261308 34.5003811,16.8441308 35.0483811,17.0961308 C35.1623811,17.1481308 35.2043811,17.2961308 35.1533811,17.4241308 L33.6283811,20.1071308 C33.5743811,20.2091308 33.4863811,20.2661308 33.3953811,20.2261308 C33.0333811,20.0711308 32.0843811,19.8131308 30.8223811,19.8131308 C29.5673811,19.8131308 28.5863811,20.0761308 28.2113811,20.2321308 C28.1173811,20.2711308 28.0263811,20.2211308 27.9733811,20.1131308 L26.4713811,17.4181308 C26.4213811,17.2891308 26.4643811,17.1421308 26.5783811,17.0911308 C27.1313811,16.8421308 28.7143811,16.2261308 30.8253811,16.2261308 Z M21.9384811,11.3544615 C21.5248129,11.3544615 21.1788534,11.6483023 21.1011582,12.04 L22.7758041,12.04 C22.6981087,11.6483023 22.3521493,11.3544615 21.9384811,11.3544615 Z" id="形状结合" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="0.8" transform="translate(27.4154, 23.6442) scale(-1, 1) translate(-27.4154, -23.6442)"></path>
        </g>
    </g>
</svg>`, b5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A7C5FE70-2345-5CF0-8C21-BC8F739B2CBD</title>
    <g id="surround-icon-wheel-front-selected" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 0.000 0.000 0.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.3317056,7.50002556 C23.4728411,7.50002556 23.6057833,7.53949778 23.7222839,7.60916389 C23.5673676,5.61736422 22.7630141,3.89456854 21.3092233,2.44077683 C19.68204,0.813592278 17.7178544,0 15.4166667,0 L8.75000111,0 C6.44881393,0 4.48462806,0.813592278 2.8574435,2.44077683 C1.40390714,3.89431317 0.599580872,5.61676033 0.444464683,7.60811833 C0.560555456,7.53908778 0.692887306,7.5 0.833333333,7.5 L3.33333333,7.5 C3.50252789,7.5 3.65994772,7.55672778 3.79137994,7.65419778 C3.92790691,6.56212963 4.40226909,5.60999663 5.2144665,4.79779878 C6.19077735,3.82148848 7.36928889,3.33333333 8.75000111,3.33333333 L15.4166667,3.33333333 C16.7973793,3.33333333 17.9758904,3.82148848 18.9522,4.79779878 C19.76413,5.60972959 20.2384467,6.56150296 20.37515,7.65311889 C20.5062822,7.55632389 20.6631511,7.50002556 20.8317056,7.50002556 L23.3317056,7.50002556 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M23.3317056,15.0000256 C23.4841644,15.0000256 23.6270606,14.9539661 23.75,14.8735428 L23.75,28.3333333 C23.75,29.7140448 23.261843,30.8925559 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C0.904822352,30.8925559 0.416666667,29.7140448 0.416666667,28.3333333 L0.416666667,14.8745789 C0.53923925,14.9543467 0.681546528,15 0.833333333,15 L3.33333333,15 C3.48512011,15 3.62742744,14.9543467 3.75,14.8745789 L3.75,28.3333333 C3.75,29.4444444 4.30555556,30 5.41666667,30 L18.75,30 C19.8611111,30 20.4166667,29.4444444 20.4166667,28.3333333 L20.4166667,14.8756622 C20.5388706,14.9547744 20.6805906,15.0000256 20.8317056,15.0000256 L23.3317056,15.0000256 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,13.4374989 L0,9.0625 C0,8.65979238 0.373096467,8.33333333 0.833333333,8.33333333 L3.33333333,8.33333333 C3.79357022,8.33333333 4.16666667,8.65979238 4.16666667,9.06250006 L4.16666667,13.4374994 C4.16666667,13.8402075 3.79357022,14.1666667 3.33333333,14.1666667 L0.833333333,14.1666667 C0.373096467,14.1666667 0,13.8402075 0,13.4374989 Z M19.9983722,13.4374989 L19.9983722,9.0625 C19.9983722,8.65979238 20.3714689,8.33333333 20.8317056,8.33333333 L23.3317056,8.33333333 C23.7919428,8.33333333 24.1650389,8.65979238 24.1650389,9.06250006 L24.1650389,13.4374994 C24.1650389,13.8402075 23.7919428,14.1666667 23.3317056,14.1666667 L20.8317056,14.1666667 C20.3714689,14.1666667 19.9983722,13.8402075 19.9983722,13.4374989 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, x5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>12511747-CAED-55C6-8C6C-C032015BE5DD</title>
    <g id="surround-icon-wheel-front" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 1.000 1.000 1.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.3317056,7.50002556 C23.4728411,7.50002556 23.6057833,7.53949778 23.7222839,7.60916389 C23.5673676,5.61736422 22.7630141,3.89456854 21.3092233,2.44077683 C19.68204,0.813592278 17.7178544,0 15.4166667,0 L8.75000111,0 C6.44881393,0 4.48462806,0.813592278 2.8574435,2.44077683 C1.40390714,3.89431317 0.599580872,5.61676033 0.444464683,7.60811833 C0.560555456,7.53908778 0.692887306,7.5 0.833333333,7.5 L3.33333333,7.5 C3.50252789,7.5 3.65994772,7.55672778 3.79137994,7.65419778 C3.92790691,6.56212963 4.40226909,5.60999663 5.2144665,4.79779878 C6.19077735,3.82148848 7.36928889,3.33333333 8.75000111,3.33333333 L15.4166667,3.33333333 C16.7973793,3.33333333 17.9758904,3.82148848 18.9522,4.79779878 C19.76413,5.60972959 20.2384467,6.56150296 20.37515,7.65311889 C20.5062822,7.55632389 20.6631511,7.50002556 20.8317056,7.50002556 L23.3317056,7.50002556 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M23.3317056,15.0000256 C23.4841644,15.0000256 23.6270606,14.9539661 23.75,14.8735428 L23.75,28.3333333 C23.75,29.7140448 23.261843,30.8925559 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C0.904822352,30.8925559 0.416666667,29.7140448 0.416666667,28.3333333 L0.416666667,14.8745789 C0.53923925,14.9543467 0.681546528,15 0.833333333,15 L3.33333333,15 C3.48512011,15 3.62742744,14.9543467 3.75,14.8745789 L3.75,28.3333333 C3.75,29.4444444 4.30555556,30 5.41666667,30 L18.75,30 C19.8611111,30 20.4166667,29.4444444 20.4166667,28.3333333 L20.4166667,14.8756622 C20.5388706,14.9547744 20.6805906,15.0000256 20.8317056,15.0000256 L23.3317056,15.0000256 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,13.4374989 L0,9.0625 C0,8.65979238 0.373096467,8.33333333 0.833333333,8.33333333 L3.33333333,8.33333333 C3.79357022,8.33333333 4.16666667,8.65979238 4.16666667,9.06250006 L4.16666667,13.4374994 C4.16666667,13.8402075 3.79357022,14.1666667 3.33333333,14.1666667 L0.833333333,14.1666667 C0.373096467,14.1666667 0,13.8402075 0,13.4374989 Z M19.9983722,13.4374989 L19.9983722,9.0625 C19.9983722,8.65979238 20.3714689,8.33333333 20.8317056,8.33333333 L23.3317056,8.33333333 C23.7919428,8.33333333 24.1650389,8.65979238 24.1650389,9.06250006 L24.1650389,13.4374994 C24.1650389,13.8402075 23.7919428,14.1666667 23.3317056,14.1666667 L20.8317056,14.1666667 C20.3714689,14.1666667 19.9983722,13.8402075 19.9983722,13.4374989 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, C5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>60781D46-3328-5CF6-A430-83115A02D322</title>
    <g id="surround-icon-wheel-rear-selected" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 0.000 0.000 0.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.75,8.33333333 L23.75,21.7931494 C23.6270606,21.7127272 23.4841644,21.6666667 23.3317056,21.6666667 L20.8317056,21.6666667 C20.6805906,21.6666667 20.5388706,21.7119172 20.4166667,21.79103 L20.4166667,8.33333333 C20.4166667,6.95262185 19.9285111,5.77411033 18.9522,4.79779878 C17.9758904,3.82148848 16.7973793,3.33333333 15.4166667,3.33333333 L8.75000111,3.33333333 C7.36928889,3.33333333 6.19077735,3.82148848 5.2144665,4.79779878 C4.2381555,5.77411033 3.75,6.95262185 3.75,8.33333333 L3.75,21.7920878 C3.62742744,21.71232 3.48512011,21.6666667 3.33333333,21.6666667 L0.833333333,21.6666667 C0.681546528,21.6666667 0.53923925,21.71232 0.416666667,21.7920878 L0.416666667,8.33333333 C0.416666667,6.03214689 1.23025894,4.06796139 2.8574435,2.44077683 C4.48462806,0.813592278 6.44881393,0 8.75000111,0 L15.4166667,0 C17.7178544,0 19.68204,0.813592278 21.3092233,2.44077683 C22.9364078,4.06796139 23.75,6.03214689 23.75,8.33333333 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z M23.3317056,29.1666667 C23.4643722,29.1666667 23.5897956,29.1317917 23.7011294,29.0697439 C23.5553657,30.1378576 23.0835004,31.0708985 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C1.08341058,31.0711444 0.611588688,30.1384298 0.465668043,29.0707228 C0.576564472,29.1321606 0.701367061,29.1666667 0.833333333,29.1666667 L3.33333333,29.1666667 C3.51927917,29.1666667 3.69100094,29.0981544 3.82963817,28.9823406 C4.01942572,29.6607802 4.54843522,30 5.41666667,30 L18.75,30 C19.6177604,30 20.1466667,29.6611469 20.3367189,28.9834406 C20.4751267,29.0985872 20.6463494,29.1666667 20.8317056,29.1666667 L23.3317056,29.1666667 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,27.6041656 L0,23.2291667 C0,22.826459 0.373096467,22.5 0.833333333,22.5 L3.33333333,22.5 C3.79357022,22.5 4.16666667,22.826459 4.16666667,23.2291667 L4.16666667,27.6041661 C4.16666667,28.0068742 3.79357022,28.3333333 3.33333333,28.3333333 L0.833333333,28.3333333 C0.373096467,28.3333333 0,28.0068742 0,27.6041656 Z M19.9983722,27.6041656 L19.9983722,23.2291667 C19.9983722,22.826459 20.3714689,22.5 20.8317056,22.5 L23.3317056,22.5 C23.7919428,22.5 24.1650389,22.826459 24.1650389,23.2291667 L24.1650389,27.6041661 C24.1650389,28.0068742 23.7919428,28.3333333 23.3317056,28.3333333 L20.8317056,28.3333333 C20.3714689,28.3333333 19.9983722,28.0068742 19.9983722,27.6041656 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, w5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>11D8870D-62C1-5F2A-9DE0-110A92507160</title>
    <g id="surround-icon-wheel-rear" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 1.000 1.000 1.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.75,8.33333333 L23.75,21.7931494 C23.6270606,21.7127272 23.4841644,21.6666667 23.3317056,21.6666667 L20.8317056,21.6666667 C20.6805906,21.6666667 20.5388706,21.7119172 20.4166667,21.79103 L20.4166667,8.33333333 C20.4166667,6.95262185 19.9285111,5.77411033 18.9522,4.79779878 C17.9758904,3.82148848 16.7973793,3.33333333 15.4166667,3.33333333 L8.75000111,3.33333333 C7.36928889,3.33333333 6.19077735,3.82148848 5.2144665,4.79779878 C4.2381555,5.77411033 3.75,6.95262185 3.75,8.33333333 L3.75,21.7920878 C3.62742744,21.71232 3.48512011,21.6666667 3.33333333,21.6666667 L0.833333333,21.6666667 C0.681546528,21.6666667 0.53923925,21.71232 0.416666667,21.7920878 L0.416666667,8.33333333 C0.416666667,6.03214689 1.23025894,4.06796139 2.8574435,2.44077683 C4.48462806,0.813592278 6.44881393,0 8.75000111,0 L15.4166667,0 C17.7178544,0 19.68204,0.813592278 21.3092233,2.44077683 C22.9364078,4.06796139 23.75,6.03214689 23.75,8.33333333 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z M23.3317056,29.1666667 C23.4643722,29.1666667 23.5897956,29.1317917 23.7011294,29.0697439 C23.5553657,30.1378576 23.0835004,31.0708985 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C1.08341058,31.0711444 0.611588688,30.1384298 0.465668043,29.0707228 C0.576564472,29.1321606 0.701367061,29.1666667 0.833333333,29.1666667 L3.33333333,29.1666667 C3.51927917,29.1666667 3.69100094,29.0981544 3.82963817,28.9823406 C4.01942572,29.6607802 4.54843522,30 5.41666667,30 L18.75,30 C19.6177604,30 20.1466667,29.6611469 20.3367189,28.9834406 C20.4751267,29.0985872 20.6463494,29.1666667 20.8317056,29.1666667 L23.3317056,29.1666667 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,27.6041656 L0,23.2291667 C0,22.826459 0.373096467,22.5 0.833333333,22.5 L3.33333333,22.5 C3.79357022,22.5 4.16666667,22.826459 4.16666667,23.2291667 L4.16666667,27.6041661 C4.16666667,28.0068742 3.79357022,28.3333333 3.33333333,28.3333333 L0.833333333,28.3333333 C0.373096467,28.3333333 0,28.0068742 0,27.6041656 Z M19.9983722,27.6041656 L19.9983722,23.2291667 C19.9983722,22.826459 20.3714689,22.5 20.8317056,22.5 L23.3317056,22.5 C23.7919428,22.5 24.1650389,22.826459 24.1650389,23.2291667 L24.1650389,27.6041661 C24.1650389,28.0068742 23.7919428,28.3333333 23.3317056,28.3333333 L20.8317056,28.3333333 C20.3714689,28.3333333 19.9983722,28.0068742 19.9983722,27.6041656 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, S5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4F5FD3D2-75E1-52E9-B901-FE4E880AAEDC</title>
    <g id="weather-asset-air" stroke="none" fill="none" fill-rule="nonzero">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M23.9620911,11.9389764 C23.1504002,11.9389764 22.4923977,11.2810642 22.4923977,10.4694883 C22.4923977,9.65791223 23.1504002,9 23.9620911,9 C24.773782,9 25.4317845,9.65791223 25.4317845,10.4694883 C25.4317845,11.2810642 24.773782,11.9389764 23.9620911,11.9389764 Z M23.9620911,18.5516735 C22.9474788,18.5516735 22.1249735,17.7292827 22.1249735,16.7148129 C22.1249735,15.7003436 22.9474788,14.8779529 23.9620911,14.8779529 C24.9767034,14.8779529 25.7992087,15.7003436 25.7992087,16.7148129 C25.7992087,17.7292827 24.9767034,18.5516735 23.9620911,18.5516735 Z M23.9620911,25.8991148 C22.7445575,25.8991148 21.7575505,24.9122458 21.7575505,23.6948825 C21.7575505,22.4775181 22.7445575,21.4906502 23.9620911,21.4906502 C25.1796247,21.4906502 26.1666318,22.4775181 26.1666318,23.6948825 C26.1666318,24.9122458 25.1796247,25.8991148 23.9620911,25.8991148 Z M23.9620911,32.5118116 C22.9474788,32.5118116 22.1249735,31.6894224 22.1249735,30.6749521 C22.1249735,29.6604817 22.9474788,28.8380904 23.9620911,28.8380904 C24.9767034,28.8380904 25.7992087,29.6604817 25.7992087,30.6749521 C25.7992087,31.6894224 24.9767034,32.5118116 23.9620911,32.5118116 Z M23.9620911,38.389765 C23.1504002,38.389765 22.4923977,37.7318524 22.4923977,36.9202761 C22.4923977,36.1086998 23.1504002,35.4507872 23.9620911,35.4507872 C24.773782,35.4507872 25.4317845,36.1086998 25.4317845,36.9202761 C25.4317845,37.7318524 24.773782,38.389765 23.9620911,38.389765 Z M17.3484692,14.143209 C16.5367798,14.143209 15.8787752,13.4852965 15.8787752,12.6737206 C15.8787752,11.8621448 16.5367798,11.2042323 17.3484692,11.2042323 C18.1601586,11.2042323 18.8181626,11.8621448 18.8181626,12.6737206 C18.8181626,13.4852965 18.1601586,14.143209 17.3484692,14.143209 Z M17.3484692,21.4906502 C16.3338575,21.4906502 15.5113516,20.6682589 15.5113516,19.6537896 C15.5113516,18.6393203 16.3338575,17.8169291 17.3484692,17.8169291 C18.3630804,17.8169291 19.1855868,18.6393203 19.1855868,19.6537896 C19.1855868,20.6682589 18.3630804,21.4906502 17.3484692,21.4906502 Z M17.3484692,28.8380904 C16.3338575,28.8380904 15.5113516,28.0157012 15.5113516,27.0012309 C15.5113516,25.9867606 16.3338575,25.1643703 17.3484692,25.1643703 C18.3630804,25.1643703 19.1855868,25.9867606 19.1855868,27.0012309 C19.1855868,28.0157012 18.3630804,28.8380904 17.3484692,28.8380904 Z M17.3484692,36.1855327 C16.5367798,36.1855327 15.8787752,35.5276201 15.8787752,34.7160438 C15.8787752,33.9044675 16.5367798,33.2465549 17.3484692,33.2465549 C18.1601586,33.2465549 18.8181626,33.9044675 18.8181626,34.7160438 C18.8181626,35.5276201 18.1601586,36.1855327 17.3484692,36.1855327 Z M30.5757141,14.143209 C29.7640221,14.143209 29.1060197,13.4852965 29.1060197,12.6737206 C29.1060197,11.8621448 29.7640221,11.2042323 30.5757141,11.2042323 C31.387404,11.2042323 32.0454064,11.8621448 32.0454064,12.6737206 C32.0454064,13.4852965 31.387404,14.143209 30.5757141,14.143209 Z M30.5757141,21.4906502 C29.5611019,21.4906502 28.7385955,20.6682589 28.7385955,19.6537896 C28.7385955,18.6393203 29.5611019,17.8169291 30.5757141,17.8169291 C31.5903264,17.8169291 32.4128306,18.6393203 32.4128306,19.6537896 C32.4128306,20.6682589 31.5903264,21.4906502 30.5757141,21.4906502 Z M30.5757141,28.8380904 C29.5611019,28.8380904 28.7385955,28.0157012 28.7385955,27.0012309 C28.7385955,25.9867606 29.5611019,25.1643703 30.5757141,25.1643703 C31.5903264,25.1643703 32.4128306,25.9867606 32.4128306,27.0012309 C32.4128306,28.0157012 31.5903264,28.8380904 30.5757141,28.8380904 Z M30.5757141,36.1855327 C29.7640221,36.1855327 29.1060197,35.5276201 29.1060197,34.7160438 C29.1060197,33.9044675 29.7640221,33.2465549 30.5757141,33.2465549 C31.387404,33.2465549 32.0454064,33.9044675 32.0454064,34.7160438 C32.0454064,35.5276201 31.387404,36.1855327 30.5757141,36.1855327 Z M36.4544877,17.0821852 C35.6428001,17.0821852 34.9847954,16.4242726 34.9847954,15.6126968 C34.9847954,14.801121 35.6428001,14.143209 36.4544877,14.143209 C37.2661775,14.143209 37.9241822,14.801121 37.9241822,15.6126968 C37.9241822,16.4242726 37.2661775,17.0821852 36.4544877,17.0821852 Z M36.4544877,25.1643703 C35.6428001,25.1643703 34.9847954,24.5064588 34.9847954,23.6948825 C34.9847954,22.8833051 35.6428001,22.2253936 36.4544877,22.2253936 C37.2661775,22.2253936 37.9241822,22.8833051 37.9241822,23.6948825 C37.9241822,24.5064588 37.2661775,25.1643703 36.4544877,25.1643703 Z M36.4544877,33.2465549 C35.6428001,33.2465549 34.9847954,32.5886423 34.9847954,31.7770682 C34.9847954,30.9654897 35.6428001,30.3075793 36.4544877,30.3075793 C37.2661775,30.3075793 37.9241822,30.9654897 37.9241822,31.7770682 C37.9241822,32.5886423 37.2661775,33.2465549 36.4544877,33.2465549 Z M11.4696938,17.0821852 C10.6580043,17.0821852 10,16.4242726 10,15.6126968 C10,14.801121 10.6580043,14.143209 11.4696938,14.143209 C12.2813833,14.143209 12.9393876,14.801121 12.9393876,15.6126968 C12.9393876,16.4242726 12.2813833,17.0821852 11.4696938,17.0821852 Z M11.4696938,25.1643703 C10.6580043,25.1643703 10,24.5064588 10,23.6948825 C10,22.8833051 10.6580043,22.2253936 11.4696938,22.2253936 C12.2813833,22.2253936 12.9393876,22.8833051 12.9393876,23.6948825 C12.9393876,24.5064588 12.2813833,25.1643703 11.4696938,25.1643703 Z M11.4696938,33.2465549 C10.6580043,33.2465549 10,32.5886423 10,31.7770682 C10,30.9654897 10.6580043,30.3075793 11.4696938,30.3075793 C12.2813833,30.3075793 12.9393876,30.9654897 12.9393876,31.7770682 C12.9393876,32.5886423 12.2813833,33.2465549 11.4696938,33.2465549 Z" id="形状"></path>
        </g>
    </g>
</svg>`, A5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532FBFD7-17EE-5F41-B419-E6DCC39D9748</title>
    <g id="weather-asset-car-wash" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/洗车指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M18.5448251,11.5694012 C18.5448251,10.8936673 17.9329773,10.0372002 16.7092815,9 C15.4855862,10.0372002 14.8737385,10.8936673 14.8737385,11.5694012 C14.8737385,12.5830019 15.6955396,13.4046875 16.7092815,13.4046875 C17.7230245,13.4046875 18.5448251,12.5830019 18.5448251,11.5694012 Z M25.519889,11.5694012 C25.519889,10.8936673 24.9080415,10.0372002 23.6843465,9 C22.4606508,10.0372002 21.8488029,10.8936673 21.8488029,11.5694012 C21.8488029,12.5830019 22.6706035,13.4046875 23.6843465,13.4046875 C24.6980895,13.4046875 25.519889,12.5830019 25.519889,11.5694012 Z M32.494954,11.5694012 C32.494954,10.8936673 31.8831065,10.0372002 30.6594115,9 C29.435715,10.0372002 28.8238668,10.8936673 28.8238668,11.5694012 C28.8238668,12.5830019 29.6456685,13.4046875 30.6594115,13.4046875 C31.6731545,13.4046875 32.494954,12.5830019 32.494954,11.5694012 Z M25.9154511,34.6940134 L27.9705435,37.262516 C28.5583957,37.9972285 29.3228317,38.3645848 30.2638515,38.3645848 L33.9633893,38.3645848 C35.9213016,38.3645848 36.9002577,37.3857649 36.9002577,35.428125 L36.9002577,26.6996542 C37.0592557,26.6471786 37.2180824,26.5937317 37.3767375,26.5393137 C37.9701479,26.3357775 38.368693,25.7777905 38.368693,25.1505267 C38.368693,24.3396458 37.7112515,23.6822974 36.9002577,23.6822974 C36.7381343,23.6822974 36.5771309,23.7091406 36.4237778,23.7617403 C36.2918706,23.8069838 36.1598387,23.8515045 36.0276821,23.8953025 L33.7073161,17.3218488 C33.1310172,15.6892275 31.9770843,14.8729169 30.2455172,14.8729169 L17.1231752,14.8729169 C15.39161,14.8729169 14.2376772,15.6892275 13.6613768,17.3218488 L11.3410111,23.8952992 C11.208888,23.8515119 11.0768563,23.8069908 10.9449162,23.7617359 C10.7915641,23.7091368 10.6305589,23.6822924 10.4684346,23.6822924 C9.65744054,23.6822924 9,24.3396397 9,25.1505212 C9,25.7777856 9.3985458,26.3357698 9.99195309,26.5393065 C10.1506211,26.5937294 10.3094482,26.6471766 10.4684346,26.6996481 L10.4684346,35.428125 C10.4684346,37.3857649 11.447391,38.3645848 13.4053037,38.3645848 L17.1048426,38.3645848 C18.0458632,38.3645848 18.8102992,37.9972285 19.3981506,37.262516 L21.4532441,34.6940134 L25.9154511,34.6940134 Z M30.9378768,18.2991608 L33.2031627,24.7165774 C30.096403,25.4952832 26.9234646,25.8846362 23.6843476,25.8846362 C20.4452247,25.8846362 17.2722853,25.4952825 14.1655296,24.7165752 L16.4308157,18.2991608 C16.546076,17.9726369 16.7768626,17.809375 17.1231752,17.809375 L30.2455172,17.809375 C30.5918314,17.809375 30.8226179,17.9726369 30.9378768,18.2991608 Z M23.6843476,28.8210938 C20.186267,28.8210938 16.759919,28.3985565 13.4053037,27.5534819 L13.4053037,35.428125 L17.1048426,35.428125 L19.1599349,32.8596201 C19.7477864,32.1249105 20.5122227,31.7575558 21.4532441,31.7575558 L25.91545,31.7575558 C26.8564692,31.7575558 27.6209055,32.1249105 28.2087592,32.8596201 L30.2638515,35.428125 L33.9633893,35.428125 L33.9633893,27.5534819 C30.608767,28.3985572 27.1824198,28.8210938 23.6843476,28.8210938 Z" id="形状"></path>
        </g>
    </g>
</svg>`, j5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EDC8F7DA-9A03-5A5C-9200-A4DAF7482098</title>
    <g id="weather-asset-clothing" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/穿衣指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M24.2216245,13.0470871 C25.4350342,13.0470871 26.5003618,12.6500529 27.4176073,11.8559845 C28.5142673,10.906597 29.6548748,10.7537485 30.8394298,11.397439 L37.9735003,15.2741122 C39.1260254,15.9003978 39.6007233,16.8614055 39.3975941,18.1571353 L38.7606191,22.2203907 C38.5218395,23.743586 37.6318127,24.529026 36.0905386,24.5767108 L34.8561119,24.6149027 L34.8568008,32.6742173 C34.8569014,33.8302987 34.4480459,34.8169676 33.6302343,35.634224 C32.8124253,36.4514789 31.8253984,36.8597472 30.6691538,36.8590298 L17.768876,36.8509886 C16.6136493,36.8502703 15.6277464,36.4413886 14.8111672,35.6243437 C13.9945876,34.8072988 13.5863469,33.8212447 13.5864453,32.6661815 L13.5871327,24.6033751 L12.3527114,24.5651843 C10.8114411,24.5175006 9.92141401,23.7320609 9.68263024,22.2088653 L9.04565345,18.1456083 C8.84252784,16.849876 9.31722637,15.8888682 10.469749,15.2625848 L17.5957272,11.3903084 C18.7819859,10.7456922 19.923702,10.8995408 21.0208756,11.8518541 C21.9389001,12.6486761 23.0058164,13.0470871 24.2216245,13.0470871 Z M24.2216245,15.8367224 C22.3111048,15.8367224 20.6345248,15.2106351 19.1918843,13.9584605 C19.0688332,13.8516575 18.9808727,13.8126207 18.9280028,13.8413501 L11.8020243,17.7136268 L12.4390017,21.7768833 L16.3773898,21.8987307 L16.3764707,32.6664188 C16.3763918,33.5957972 16.8411062,34.0607764 17.7706139,34.0613563 L30.6708933,34.0693941 C31.0563082,34.0696349 31.3853174,33.9335455 31.6579209,33.6611255 C31.9305244,33.3887073 32.0668092,33.059817 32.0667755,32.6744546 L32.0658553,21.9102594 L36.0042453,21.7884109 L36.6412208,17.7251539 L29.5071541,13.8484804 C29.4544245,13.8198277 29.3666637,13.8586523 29.2438717,13.9649541 C27.8024607,15.2127997 26.1283783,15.8367224 24.2216245,15.8367224 Z" id="形状"></path>
        </g>
    </g>
</svg>`, E5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532D06BC-44A2-5FE8-A1D7-D175E2347CE7</title>
    <g id="weather-asset-cold" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/感冒指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M14,29.5552072 L14,19.2776036 C14,13.6014395 18.6020827,9 24.2790404,9 C29.9559983,9 34.5580808,13.6014395 34.5580808,19.2776036 L34.5580808,29.5552072 C34.5580808,35.231371 29.9559983,39.8328098 24.2790404,39.8328098 C18.6020827,39.8328098 14,35.231371 14,29.5552072 Z M31.6212124,19.2776036 L31.6212124,22.9481827 L16.9368689,22.9481827 L16.9368689,19.2776036 C16.9368689,17.250402 17.653693,15.5200775 19.087341,14.0866299 C20.5209891,12.6531822 22.2515556,11.9364581 24.2790404,11.9364581 C26.3065249,11.9364581 28.0370913,12.653182 29.4707398,14.0866299 C30.9043882,15.5200782 31.6212124,17.2504028 31.6212124,19.2776036 Z M25.0118247,15.3000266 C25.0118247,15.8415202 24.6209222,16.291726 24.1058773,16.3839233 L24.1061504,16.3855701 C22.8460375,16.5943192 21.8209949,17.5100312 21.4701246,18.7343801 C21.36697,19.2355708 20.9232117,19.6124342 20.3914188,19.6124342 C19.7831725,19.6124342 19.2900926,19.1194236 19.2900926,18.5112623 C19.2900926,18.4141258 19.3026711,18.3199266 19.3262894,18.2302053 L19.3245091,18.2297318 C19.3328743,18.1982785 19.3415146,18.1669121 19.350428,18.1356394 C19.6241361,17.1749732 20.1468094,16.3278995 20.8422527,15.6636325 C20.8743392,15.6329858 20.9068003,15.6027184 20.9396308,15.5728414 L20.9431495,15.5696425 L20.9464133,15.5666792 C21.6941971,14.8884323 22.6282498,14.4154227 23.6604163,14.2277351 C23.7402459,14.2088448 23.8239142,14.1988547 23.9104987,14.1988547 C24.5187445,14.1988547 25.0118247,14.6918654 25.0118247,15.3000266 Z M16.9368689,29.5552072 C16.9368689,31.5824081 17.653693,33.3127325 19.087341,34.7461804 C20.5209898,36.1796283 22.2515563,36.8963522 24.2790404,36.8963522 C26.3065249,36.8963522 28.0370913,36.1796283 29.4707398,34.7461804 C30.9043882,33.3127325 31.6212124,31.5824081 31.6212124,29.5552072 L31.6212124,25.8846408 L16.9368689,25.8846408 L16.9368689,29.5552072 Z" id="形状"></path>
        </g>
    </g>
</svg>`, D5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14E2F1AA-77B0-5C1D-ACDC-1BD8E97F7674</title>
    <g id="weather-asset-daily" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/15天天气" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M16.3694521,15.8947369 L16.3694521,17.3684212 C16.3694521,18.1823144 17.029335,18.842105 17.8433421,18.842105 C18.6573492,18.842105 19.3172332,18.1823144 19.3172332,17.3684212 L19.3172332,15.8947369 L28.1605752,15.8947369 L28.1605752,17.3684212 C28.1605752,18.1823144 28.8204566,18.842105 29.6344663,18.842105 C30.4484716,18.842105 31.1083552,18.1823144 31.1083552,17.3684212 L31.1083552,15.8947369 L34.0561373,15.8947369 C35.0387299,15.8947369 35.5300262,16.385965 35.5300262,17.3684212 L35.5300262,20.3157899 L11.9477807,20.3157899 L11.9477807,17.3684212 C11.9477807,16.385965 12.4390775,15.8947369 13.421671,15.8947369 L16.3694521,15.8947369 Z M16.3694521,12.9473684 L13.421671,12.9473684 C12.2006603,12.9473684 11.1584625,13.3790005 10.2950775,14.2422648 C9.4316925,15.1055292 9,16.1475813 9,17.3684212 L9,33.5789475 C9,34.7997865 9.4316925,35.8418374 10.2950775,36.7051002 C11.1584634,37.5683667 12.2006612,38 13.421671,38 L34.0561373,38 C35.2771442,38 36.3193409,37.5683667 37.1827275,36.7051002 C38.0461147,35.8418389 38.4778084,34.799788 38.4778084,33.5789475 L38.4778084,17.3684212 C38.4778084,16.1475817 38.0461147,15.1055296 37.1827275,14.2422648 C36.3193409,13.3790005 35.2771442,12.9473684 34.0561373,12.9473684 L31.1083552,12.9473684 L31.1083552,11.4736842 C31.1083552,10.6597908 30.4484716,10 29.6344663,10 C28.8204566,10 28.1605752,10.6597908 28.1605752,11.4736842 L28.1605752,12.9473684 L19.3172332,12.9473684 L19.3172332,11.4736842 C19.3172332,10.6597908 18.6573492,10 17.8433421,10 C17.029335,10 16.3694521,10.6597908 16.3694521,11.4736842 L16.3694521,12.9473684 Z M11.9477807,23.2631575 L11.9477807,33.5789475 C11.9477807,34.5614041 12.4390775,35.0526324 13.421671,35.0526324 L34.0561373,35.0526324 C35.0387299,35.0526324 35.5300262,34.5614041 35.5300262,33.5789475 L35.5300262,23.2631575 L11.9477807,23.2631575 Z" id="形状"></path>
        </g>
    </g>
</svg>`, L5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>480F7A5B-877F-5A63-9B50-69206A61B0C7</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
    </defs>
    <g id="weather-asset-dropdown" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/图标库/听服务/下拉" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M38.93563,20.3503004 C41.219372,17.996372 39.585058,14 36.338668,14 L11.6613016,14 C8.41500596,14 6.78066052,17.996372 9.06424654,20.3503004 L21.1144114,32.771635 C22.7032546,34.409434 25.2967472,34.409434 26.8855896,32.771635 L38.93563,20.3503004 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, M5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E870B9A-AA6F-5494-9A64-8EF947164A0E</title>
    <g id="weather-asset-exercise" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/运动指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M35.1249141,14.4437492 C34.7999981,14.0412047 34.4523866,13.6541769 34.0829749,13.2848183 C31.2122902,10.4145333 27.2811871,8.8605917 23.2344541,9.00984184 C23.1176569,9.01369866 23.0016652,9.00437053 22.8847788,9.01109755 C19.2678273,9.20340063 15.8618645,10.7202987 13.2969863,13.2848183 C10.7321082,15.8493385 9.21499779,19.2548243 9.02410311,22.8640935 C8.99414126,23.3846758 8.99225743,23.9040022 9.01764427,24.4200086 C9.17005501,27.516859 10.3051965,30.4934329 12.2550491,32.908974 C12.579965,33.3115167 12.9275765,33.6985445 13.2969863,34.0679045 C16.054194,36.8247263 19.7931465,38.3645852 23.6598385,38.3645852 L23.6626199,38.3645852 L23.6641469,38.3645852 C23.6884559,38.3645852 23.7129461,38.3625227 23.7372568,38.3624346 C23.989869,38.3612685 24.2425716,38.3559757 24.4951838,38.3416247 C28.1121347,38.1493215 31.5180997,36.6324231 34.0829749,34.0679045 C36.6478562,31.5033837 38.164963,28.0978957 38.355858,24.4886243 C38.3858212,23.968042 38.3877078,23.4487161 38.3623173,22.9327103 C38.2099053,19.8358593 37.0746756,16.8592871 35.1249141,14.4437492 Z M24.673429,11.9746644 C24.8304153,11.9876698 24.9866841,12.0059671 25.1426841,12.0251616 C25.3531327,12.051083 25.5625977,12.0816686 25.7708061,12.1188915 C25.9288673,12.1472345 26.0862121,12.1787169 26.2427496,12.2134281 C26.4461139,12.2584548 26.6476824,12.3097592 26.8480874,12.3655487 C27.0034569,12.4087809 27.1583793,12.4531795 27.3116883,12.5026901 C27.5096687,12.5666416 27.7046899,12.6384864 27.8989037,12.7128427 C28.0486229,12.7701565 28.1985228,12.8266634 28.3458196,12.890077 C28.539496,12.973492 28.7289549,13.0664145 28.9180559,13.1602339 C29.0588934,13.2301052 29.2009898,13.2971963 29.339046,13.3727184 C29.5320043,13.4783771 29.7188619,13.5950687 29.9059887,13.7115807 C30.0319375,13.789973 30.1604864,13.8637908 30.2835635,13.9470264 C30.4864762,14.0843468 30.6810518,14.234674 30.8756231,14.3849108 C30.9746587,14.4613299 31.0778199,14.5315595 31.1746138,14.6113873 C31.4614921,14.8479983 31.7393154,15.0975261 32.0046644,15.3628396 C32.2818571,15.640172 32.5406566,15.9321246 32.7866345,16.2329576 C32.8636006,16.3271359 32.9325871,16.4267848 33.0064129,16.5230261 C33.1691409,16.7350617 33.3280083,16.9494296 33.4753073,17.1712419 C33.5538892,17.2896377 33.6263751,17.4114416 33.7005604,17.5323487 C33.8291055,17.7421417 33.9525438,17.9544466 34.0674578,18.1714149 C34.1360847,18.3009319 34.2018377,18.4318844 34.2655285,18.5638246 C34.3723698,18.785278 34.4709561,19.0102292 34.5637125,19.2377809 C34.6166373,19.3676586 34.6704635,19.4969962 34.718723,19.6286661 C34.8102234,19.8786431 34.889526,20.1327446 34.9638898,20.3885512 C34.9967225,20.501565 35.0345795,20.6129645 35.0640933,20.7270542 C35.1583773,21.0920183 35.2382108,21.4612864 35.2970618,21.8350396 C35.2979588,21.8407805 35.2995717,21.8464306 35.3004665,21.8521716 C35.3560868,22.2093306 35.3886486,22.5707969 35.4110743,22.9335163 C32.5780643,22.7566411 29.8784495,21.5518776 27.8466051,19.5203168 C25.8161962,17.490193 24.6118015,14.7932855 24.4335547,11.9628244 C24.5133931,11.9677578 24.5937695,11.9681162 24.673429,11.9746644 Z M22.0330193,35.3055843 C21.8328842,35.2773309 21.6354423,35.2378682 21.4373716,35.19939 C21.2192942,35.1570543 21.0006805,35.1168709 20.7858338,35.0623381 C20.6014884,35.0154255 20.4208202,34.9562298 20.239075,34.9005298 C20.0567924,34.8446486 19.87442,34.7894898 19.6951863,34.7248213 C19.5154163,34.6600619 19.3389647,34.5871412 19.1626016,34.5135923 C18.9837281,34.4388756 18.8061988,34.3613822 18.6310929,34.2778732 C18.464867,34.1987667 18.3004363,34.1158881 18.1379781,34.0289748 C17.9542599,33.9304931 17.7741303,33.8253703 17.5956147,33.7170255 C17.4501119,33.6288557 17.3042496,33.5414932 17.1624247,33.4468673 C16.9604052,33.3118757 16.7651153,33.166124 16.5710809,33.0183099 C16.4608316,32.934356 16.3473537,32.8554262 16.2398858,32.7674376 C15.9412541,32.522662 15.650965,32.2655097 15.3752981,31.9898809 C15.0978372,31.7123674 14.8389452,31.4201461 14.5928815,31.1191369 C14.5165414,31.0257652 14.4483648,30.9271905 14.3750745,30.8317586 C14.2118989,30.6190953 14.052402,30.4038294 13.9046559,30.1813905 C13.8261629,30.063172 13.7536802,29.9415492 13.679673,29.8207325 C13.550855,29.6104885 13.4270602,29.3976441 13.3119671,29.1802276 C13.2437906,29.0513376 13.1783051,28.9212815 13.1149727,28.7901523 C13.0078632,28.5681588 12.9090073,28.3425788 12.8160718,28.1144881 C12.7632346,27.9848819 12.7094111,27.8556324 12.6612388,27.7242323 C12.5694696,27.4733595 12.4899002,27.2182697 12.4153542,26.9615689 C12.3828806,26.8497185 12.3452936,26.7394851 12.3161391,26.6266519 C12.2216788,26.2612385 12.1417505,25.8916108 12.0829034,25.5174987 C12.0820064,25.511848 12.0803916,25.5062871 12.0794944,25.5005473 C12.0238767,25.1433877 11.9914031,24.7819209 11.9689767,24.419202 C14.8019864,24.5960783 17.5015125,25.8008423 19.5333575,27.8324026 C21.5659184,29.8646814 22.7711219,32.5650004 22.9473935,35.3988678 C22.640508,35.3802107 22.3357782,35.3481011 22.0330193,35.3055843 Z M32.0046644,31.9898809 C30.3219562,33.6711881 28.1841714,34.7785452 25.8714546,35.2110492 C25.6500617,31.6689581 24.1515194,28.2938762 21.6116686,25.7543801 C19.0714603,23.2145266 15.7016485,21.7015759 12.1549376,21.4890013 C12.5871413,19.1814548 13.6942948,17.0447745 15.3752981,15.3628396 C17.0580058,13.681533 19.1958837,12.5741762 21.5085068,12.1416736 C21.7299031,15.6837635 23.2284431,19.0588432 25.7682934,21.5983377 C28.308771,24.138461 31.6848631,25.6288096 35.2277162,25.8499937 C34.7974855,28.1628334 33.688986,30.3046271 32.0046644,31.9898809 Z" id="形状"></path>
        </g>
    </g>
</svg>`, T5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>5C4308C0-431E-51E5-824A-67A140953705</title>
    <g id="weather-asset-hourly" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/24小时" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M38.3967371,23.6963125 C38.3967371,31.8128628 31.8160544,38.392625 23.6983686,38.392625 C15.5806836,38.392625 9,31.8128628 9,23.6963125 C9,15.579763 15.5806836,9 23.6983686,9 C31.8160544,9 38.3967371,15.579763 38.3967371,23.6963125 Z M35.4570621,23.6963125 C35.4570621,17.2030727 30.1925157,11.9392624 23.6983686,11.9392624 C17.2042203,11.9392624 11.9396736,17.2030727 11.9396736,23.6963125 C11.9396736,30.1895512 17.2042203,35.4533612 23.6983686,35.4533612 C30.1925157,35.4533612 35.4570621,30.1895512 35.4570621,23.6963125 Z M22.228531,16.3481563 L22.228531,23.676208 C22.2233267,24.0589925 22.3667824,24.4434216 22.6588993,24.7354975 L27.8555579,29.9314304 C28.4295648,30.5053559 29.3602151,30.5053559 29.934222,29.9314304 C30.5082278,29.3575037 30.5082278,28.4269836 29.934222,27.8530548 L25.168205,23.0877077 L25.168205,16.3481563 C25.168205,15.5365014 24.5101363,14.8785249 23.6983686,14.8785249 C22.8865987,14.8785249 22.228531,15.5365014 22.228531,16.3481563 Z" id="形状"></path>
        </g>
    </g>
</svg>`, k5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C0FCF94A-447F-52F4-BA8C-00CEA6F9744F</title>
    <g id="weather-asset-lifestyle" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/生活指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.8558474,19.5604939 C38.5225483,20.0272199 38.684592,20.9459781 38.2177742,21.6125694 C37.7738045,22.2465346 36.9209277,22.4240848 36.265009,22.0384002 L36.265009,25.4771785 C36.265009,26.2907322 35.605402,26.9502448 34.7917378,26.9502448 C33.9780713,26.9502448 33.3184643,26.2907322 33.3184643,25.4771785 L33.3184643,19.9812041 L23.7429725,13.2773125 L14.1659198,19.9828341 L14.1659198,35.0538675 L19.3230938,35.0538675 C20.13676,35.0538675 20.7963659,35.7133822 20.7963659,36.5269326 C20.7963659,37.3404852 20.13676,38 19.3230938,38 L14.1659198,38 C12.5385877,38 11.2193742,36.6576725 11.2193742,35.0305695 L11.2193742,22.0401811 C10.5634534,22.425827 9.71059508,22.2482724 9.26662914,21.6143095 C8.79982871,20.9477419 8.96182921,20.0290195 9.62847161,19.5622597 L22.7607033,10.3675273 C23.0700861,10.0946162 23.4771436,9.96823335 23.8773858,10.0067893 C24.1805024,10.033537 24.4738601,10.1535257 24.7113193,10.3586212 L37.8558474,19.5604939 Z M35.7970475,32.4486983 C36.0959808,32.1700733 36.2657294,31.7798149 36.2657294,31.371198 C36.2657294,30.5576465 35.6061224,29.8981328 34.792456,29.8981328 C34.4195979,29.8981328 34.0606026,30.0394886 33.7874048,30.2941296 L30.8451683,33.0365094 L28.6691184,30.9930647 C28.1062159,30.4644665 27.2306178,30.4601567 26.6625386,30.98319 L24.2182035,33.2337084 C23.9152692,33.5126251 23.7429117,33.9055826 23.7429117,34.3173327 C23.7429117,35.1308853 24.4025187,35.7904001 25.2161841,35.7904001 C25.5859339,35.7904001 25.9421668,35.6513831 26.2141646,35.4009548 L27.6506177,34.0784009 L29.8328079,36.1276148 C30.3982407,36.6585883 31.2785934,36.6602279 31.8459975,36.1313656 L35.7970475,32.4486983 Z" id="形状"></path>
        </g>
    </g>
</svg>`, B5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>6926FE53-260B-59D6-A827-0B66BA12C2EF</title>
    <defs>
        <path d="M33.546,12.95406 C38.81805,18.22614 38.81805,26.7738 33.546,32.046 L25.2728022,40.3190678 C24.5698592,41.0219997 23.4301426,41.021998 22.7272018,40.3190638 L14.45406,32.046 C9.18198,26.7738 9.18198,18.22614 14.45406,12.95406 C19.72614,7.68198 28.2738,7.68198 33.546,12.95406 Z M16.575375,15.075375 C12.47487,19.17588 12.47487,25.82415 16.575375,29.92455 L23.9999962,37.34925 L31.42455,29.92455 C35.5251,25.82415 35.5251,19.17588 31.42455,15.075375 C27.32415,10.97487 20.67588,10.97487 16.575375,15.075375 Z M30,22.5 C30,25.81365 27.31365,28.5 24,28.5 C20.68629,28.5 18,25.81365 18,22.5 C18,19.18629 20.68629,16.5 24,16.5 C27.31365,16.5 30,19.18629 30,22.5 Z M21,22.5 C21,24.1569 22.3431,25.5 24,25.5 C25.6569,25.5 27,24.1569 27,22.5 C27,20.843145 25.6569,19.5 24,19.5 C22.3431,19.5 21,20.843145 21,22.5 Z" id="path-1"></path>
    </defs>
    <g id="weather-asset-location" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/定位" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="图形" transform="translate(6, 6)">
                <path d="M17.9999962,31.34925 L25.42455,23.92455 C29.5251,19.82415 29.5251,13.17588 25.42455,9.075375 C21.32415,4.97487 14.67588,4.97487 10.575375,9.075375 C6.47487,13.17588 6.47487,19.82415 10.575375,23.92455 L17.9999962,31.34925 Z M16.7272018,34.3190638 L8.45406,26.046 C3.18198,20.7738 3.18198,12.22614 8.45406,6.95406 C13.72614,1.68198 22.2738,1.68198 27.546,6.95406 C32.81805,12.22614 32.81805,20.7738 27.546,26.046 L19.2728022,34.3190678 C18.5698592,35.0219997 17.4301426,35.021998 16.7272018,34.3190638 Z M18,19.5 C19.6569,19.5 21,18.1569 21,16.5 C21,14.843145 19.6569,13.5 18,13.5 C16.3431,13.5 15,14.843145 15,16.5 C15,18.1569 16.3431,19.5 18,19.5 Z M18,22.5 C14.68629,22.5 12,19.81365 12,16.5 C12,13.18629 14.68629,10.5 18,10.5 C21.31365,10.5 24,13.18629 24,16.5 C24,19.81365 21.31365,22.5 18,22.5 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, z5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC5445E3-3AB3-50A2-BFEE-C7D4BFD101FA</title>
    <g id="weather-asset-pm" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M15.529436,12.8368603 C15.529436,13.8513304 14.7069307,14.6737206 13.6923185,14.6737206 C12.6777062,14.6737206 11.8552014,13.8513304 11.8552014,12.8368603 C11.8552014,11.8223906 12.6777062,11 13.6923185,11 C14.7069307,11 15.529436,11.8223906 15.529436,12.8368603 Z M29.4915272,13.2042323 C29.4915272,14.4215966 28.5045212,15.4084645 27.2869865,15.4084645 C26.0694518,15.4084645 25.0824459,14.4215966 25.0824459,13.2042323 C25.0824459,11.9868681 26.0694518,11 27.2869865,11 C28.5045212,11 29.4915272,11.9868681 29.4915272,13.2042323 Z M36.1051491,20.9190452 C36.1051491,22.3393037 34.9536426,23.4906502 33.5331843,23.4906502 C32.1127282,23.4906502 30.9612216,22.3393037 30.9612216,20.9190452 C30.9612216,19.4987875 32.1127282,18.3474413 33.5331843,18.3474413 C34.9536426,18.3474413 36.1051491,19.4987875 36.1051491,20.9190452 Z M24.3475986,20.9190452 C24.3475986,21.9335155 23.5250922,22.7559058 22.510481,22.7559058 C21.495871,22.7559058 20.6733646,21.9335155 20.6733646,20.9190452 C20.6733646,19.9045748 21.495871,19.0821852 22.510481,19.0821852 C23.5250922,19.0821852 24.3475986,19.9045748 24.3475986,20.9190452 Z M16.2642827,22.7559058 C16.2642827,23.9732691 15.2772767,24.960138 14.0597421,24.960138 C12.8422075,24.960138 11.8552014,23.9732691 11.8552014,22.7559058 C11.8552014,21.5385419 12.8422075,20.5516735 14.0597421,20.5516735 C15.2772767,20.5516735 16.2642827,21.5385419 16.2642827,22.7559058 Z M30.2263733,27.1643703 C30.2263733,28.3817336 29.2393674,29.3686037 28.0218327,29.3686037 C26.8043001,29.3686037 25.817292,28.3817336 25.817292,27.1643703 C25.817292,25.947007 26.8043001,24.960138 28.0218327,24.960138 C29.2393674,24.960138 30.2263733,25.947007 30.2263733,27.1643703 Z M24.6232555,32.6739635 C19.4550946,30.0564237 14.480735,30.2163125 9.70017672,33.1536298 C9.26508216,33.4209756 9,33.8950012 9,34.4056183 C9,35.2171923 9.65800367,35.875105 10.4696938,35.875105 C10.7413692,35.875105 11.0077492,35.7998304 11.239211,35.6576079 C15.085904,33.2939868 19.1045084,33.1733826 23.2950241,35.2957953 C29.7575035,38.5688722 34.9022088,38.1478955 38.72914,34.032865 L38.7309796,34.0308911 C38.9842869,33.7589186 39.1250898,33.4010493 39.1250898,33.029407 C39.1250898,32.217834 38.4670851,31.5599202 37.6553953,31.5599202 C37.2469138,31.5599202 36.8568897,31.7299062 36.5788255,32.02909 C33.7561412,35.0661657 29.7709512,35.2811235 24.6232555,32.6739635 Z" id="形状"></path>
        </g>
    </g>
</svg>`, N5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>B6135D04-1638-5886-B14F-5127C8CEC7C8</title>
    <defs>
        <path d="M11.1688773,15.9039791 L14.8413095,22.5143571 C15.2116046,23.1808883 14.7296365,24 13.9671522,24 L10.6666667,24 C10.6666667,31.3638333 16.6362,37.3333333 24,37.3333333 C26.9974712,37.3333333 29.7638385,36.3442041 31.9907172,34.6746229 C32.6725443,34.1634296 33.6488767,34.3679614 34.0627096,35.1129105 L34.065957,35.1187562 C34.5345251,35.962235 34.3271842,37.00666 33.6012518,37.615295 L33.4491974,37.7310227 C30.763806,39.5825176 27.5085388,40.6666667 24,40.6666667 C14.79525,40.6666667 7.33333333,33.2046667 7.33333333,24 C7.33333333,21.0638505 8.09258683,18.3050367 9.42545815,15.9091661 C9.80611993,15.2249167 10.7886153,15.2195075 11.1688773,15.9039791 Z M40.6666667,24 C40.6666667,26.9360945 39.9074018,29.6948987 38.5745359,32.0908424 C38.1938818,32.7751016 37.2113851,32.7805543 36.8311227,32.0960773 L33.1586833,25.4856403 C32.7883908,24.8191092 33.2703591,24 34.032842,24 L37.3333333,24 C37.3333333,16.6362 31.3638333,10.6666667 24,10.6666667 C21.0025567,10.6666667 18.2361356,11.6557609 16.0092971,13.3253794 C15.3274794,13.8365864 14.3511428,13.6320619 13.9372905,12.8871229 L13.9340429,12.8812771 C13.4343356,11.9817981 13.7036235,10.853063 14.5507504,10.268986 C17.2361467,8.41745879 20.4914612,7.33333333 24,7.33333333 C33.2046667,7.33333333 40.6666667,14.79525 40.6666667,24 Z" id="path-1"></path>
    </defs>
    <g id="weather-asset-refresh" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/刷新" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="图形" transform="translate(4, 4)">
                <path d="M10.5507504,6.26898597 C13.2361467,4.41745879 16.4914612,3.33333333 20,3.33333333 C29.2046667,3.33333333 36.6666667,10.79525 36.6666667,20 C36.6666667,22.9360945 35.9074018,25.6948987 34.5745359,28.0908424 C34.1938818,28.7751016 33.2113851,28.7805543 32.8311227,28.0960773 L29.1586833,21.4856403 C28.7883908,20.8191092 29.2703591,20 30.032842,20 L33.3333333,20 C33.3333333,12.6362 27.3638333,6.66666667 20,6.66666667 C17.0025567,6.66666667 14.2361356,7.65576092 12.0092971,9.32537941 C11.3274794,9.83658641 10.3511428,9.63206195 9.93729046,8.88712285 L9.93404287,8.88127715 C9.43433561,7.98179807 9.70362348,6.85306304 10.5507504,6.26898597 Z M29.4491974,33.7310228 C26.763806,35.5825176 23.5085388,36.6666667 20,36.6666667 C10.79525,36.6666667 3.33333333,29.2046667 3.33333333,20 C3.33333333,17.0638505 4.09258683,14.3050367 5.42545815,11.9091661 C5.80611993,11.2249167 6.78861526,11.2195075 7.16887728,11.9039791 L10.8413095,18.5143571 C11.2116046,19.1808883 10.7296365,20 9.96715221,20 L6.66666667,20 C6.66666667,27.3638333 12.6362,33.3333333 20,33.3333333 C22.9974712,33.3333333 25.7638385,32.3442041 27.9907172,30.6746229 C28.6725443,30.1634296 29.6488767,30.3679614 30.0627096,31.1129105 L30.065957,31.1187562 C30.5657629,32.0184669 30.2965347,33.1468097 29.4491974,33.7310228 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, _5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>75168435-CE4E-5820-AB53-6D22A93FAC14</title>
    <g id="weather-asset-search" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, R5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC4202AB-B0B1-5668-8206-239865F17FD5</title>
    <g id="weather-asset-sunrise" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日出" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.9634498,16.0167364 L21.3138288,17.6649161 C21.0382124,17.9402927 20.6645174,18.0949802 20.2748787,18.0949802 C19.4631106,18.0949802 18.8050426,17.4370036 18.8050426,16.6253488 C18.8050426,16.2353919 18.9600486,15.861422 19.235929,15.5857815 L23.3620067,11.4633075 C23.6398158,11.1676732 24.0274845,11 24.4331969,11 C24.8230484,11 25.1969318,11.1548574 25.4725847,11.4305011 L29.6294664,15.5872505 C29.9050818,15.8628553 30.0599162,16.2366375 30.0599162,16.6263805 C30.0599162,17.4380354 29.4018475,18.0960119 28.5900787,18.0960119 C28.2002284,18.0960119 27.8263449,17.9411546 27.550691,17.6655105 L25.9031237,16.0179957 L25.9031237,19.8219139 C25.9031237,20.6335687 25.245055,21.2915447 24.4332862,21.2915447 C23.6215185,21.2915447 22.9634498,20.6335687 22.9634498,19.8219139 L22.9634498,16.0167364 Z M12.3701793,22.1346463 L14.448842,24.2130185 C15.0228489,24.7869451 15.9534978,24.7869451 16.5275052,24.2130185 C17.1015121,23.639093 17.1015121,22.7085729 16.5275052,22.1346463 L14.448842,20.0562737 C13.8748351,19.4823475 12.944186,19.4823475 12.3701793,20.0562737 C11.796172,20.6302009 11.796172,21.560719 12.3701793,22.1346463 Z M33.6828118,24.2130185 L35.7614771,22.1346463 C36.335484,21.560719 36.335484,20.6302009 35.7614771,20.0562737 C35.187469,19.4823475 34.2568198,19.4823475 33.6828118,20.0562737 L31.6041488,22.1346463 C31.0301419,22.7085729 31.0301419,23.639093 31.6041488,24.2130185 C32.1781568,24.7869451 33.1088049,24.7869451 33.6828118,24.2130185 Z M31.4439623,32.8525133 C31.6683204,32.1391984 31.7824716,31.3958225 31.7824716,30.6480665 C31.7824716,26.5897902 28.4921303,23.2999091 24.4332862,23.2999091 C20.3744444,23.2999091 17.0841025,26.5897902 17.0841025,30.6480665 C17.0841025,31.3958225 17.1982536,32.1391984 17.4226115,32.8525133 L20.6145389,32.8525133 C20.2275239,32.1822755 20.0237759,31.4219882 20.0237759,30.6480665 C20.0237759,28.2130996 21.9979809,26.2391719 24.4332862,26.2391719 C26.8685938,26.2391719 28.8427966,28.2130996 28.8427966,30.6480665 C28.8427966,31.4219882 28.6390507,32.1822755 28.2520346,32.8525133 L31.4439623,32.8525133 Z M13.4095103,28.4436186 L10.4698369,28.4436186 C9.65806843,28.4436186 9,29.1015964 9,29.9132494 C9,30.7249058 9.65806843,31.3828813 10.4698369,31.3828813 L13.4095103,31.3828813 C14.2212787,31.3828813 14.8793473,30.7249058 14.8793473,29.9132494 C14.8793473,29.1015964 14.2212787,28.4436186 13.4095103,28.4436186 Z M38.3967371,28.4436186 L35.4570621,28.4436186 C34.6452955,28.4436186 33.9872268,29.1015964 33.9872268,29.9132494 C33.9872268,30.7249058 34.6452955,31.3828813 35.4570621,31.3828813 L38.3967371,31.3828813 C39.2085037,31.3828813 39.8665724,30.7249058 39.8665724,29.9132494 C39.8665724,29.1015964 39.2085037,28.4436186 38.3967371,28.4436186 Z M39.8665724,35.7917749 C39.8665724,34.9801196 39.2085037,34.322143 38.3967371,34.322143 L10.4698369,34.322143 C9.65806843,34.322143 9,34.9801196 9,35.7917749 C9,36.603429 9.65806843,37.2614068 10.4698369,37.2614068 L38.3967371,37.2614068 C39.2085037,37.2614068 39.8665724,36.603429 39.8665724,35.7917749 Z" id="形状"></path>
        </g>
    </g>
</svg>`, O5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4DC70388-4A3B-5838-9246-6D2002F5C17E</title>
    <g id="weather-asset-sunset" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日落" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M25.9031237,16.9842355 L27.5493461,15.3380662 C27.8249989,15.0624226 28.1988824,14.9075649 28.5887327,14.9075649 C29.4005015,14.9075649 30.0585702,15.5655414 30.0585702,16.3771962 C30.0585702,16.7669393 29.9037358,17.140722 29.6281204,17.4163262 L25.5388155,21.5055025 C25.259753,21.8230133 24.8574712,22.0050116 24.4347226,22.0050116 C24.2059958,22.0050116 23.980424,21.9516398 23.7759561,21.84914 C23.6176558,21.7702177 23.4749034,21.6633713 23.3545657,21.533742 L19.2386182,17.4179271 C18.9628388,17.1421563 18.808003,16.7683741 18.808003,16.3786316 C18.808003,15.5669767 19.466071,14.9090003 20.2778397,14.9090003 C20.6676923,14.9090003 21.0415757,15.0638575 21.3172264,15.3395011 L22.9634498,16.9856714 L22.9634498,12.4696313 C22.9634498,11.6579764 23.6215185,11 24.4332862,11 C25.245055,11 25.9031237,11.6579764 25.9031237,12.4696313 L25.9031237,16.9842355 Z M12.4962691,22.8653366 L14.5749318,24.9437078 C15.1489387,25.5176344 16.0795876,25.5176344 16.6535951,24.9437078 C17.227602,24.3697812 17.227602,23.4392621 16.6535951,22.8653366 L14.5749318,20.7869627 C14.0009249,20.2130367 13.0702757,20.2130367 12.4962691,20.7869627 C11.9222619,21.3608899 11.9222619,22.2914089 12.4962691,22.8653366 Z M36.3703048,22.8653366 L34.2916395,24.9437078 C33.7176337,25.5176344 32.7869845,25.5176344 32.2129787,24.9437078 C31.6389718,24.3697812 31.6389718,23.4392621 32.2129787,22.8653366 L34.2916395,20.7869627 C34.8656498,20.2130367 35.7962968,20.2130367 36.3703048,20.7869627 C36.9443117,21.3608899 36.9443117,22.2914089 36.3703048,22.8653366 Z M31.4439623,33.5832014 C31.6683204,32.8698865 31.7824716,32.1265129 31.7824716,31.3787546 C31.7824716,27.3204794 28.4921303,24.0305995 24.4332862,24.0305995 C20.3744444,24.0305995 17.0841025,27.3204794 17.0841025,31.3787546 C17.0841025,32.1265129 17.1982536,32.8698865 17.4226115,33.5832014 L20.6145389,33.5832014 C20.2275239,32.9129647 20.0237759,32.1526786 20.0237759,31.3787546 C20.0237759,28.94379 21.9979809,26.9698611 24.4332862,26.9698611 C26.8685938,26.9698611 28.8427966,28.94379 28.8427966,31.3787546 C28.8427966,32.1526786 28.6390507,32.9129647 28.2520346,33.5832014 L31.4439623,33.5832014 Z M10.4698369,29.1743078 L13.4095103,29.1743078 C14.2212787,29.1743078 14.8793473,29.8322845 14.8793473,30.6439398 C14.8793473,31.4555939 14.2212787,32.1135706 13.4095103,32.1135706 L10.4698369,32.1135706 C9.65806843,32.1135706 9,31.4555939 9,30.6439398 C9,29.8322845 9.65806843,29.1743078 10.4698369,29.1743078 Z M35.4570621,29.1743078 L38.3967371,29.1743078 C39.2085037,29.1743078 39.8665724,29.8322845 39.8665724,30.6439398 C39.8665724,31.4555939 39.2085037,32.1135706 38.3967371,32.1135706 L35.4570621,32.1135706 C34.6452955,32.1135706 33.9872268,31.4555939 33.9872268,30.6439398 C33.9872268,29.8322845 34.6452955,29.1743078 35.4570621,29.1743078 Z M38.3967371,35.0528333 C39.2085037,35.0528333 39.8665724,35.7108099 39.8665724,36.5224641 C39.8665724,37.3341172 39.2085037,37.9920949 38.3967371,37.9920949 L10.4698369,37.9920949 C9.65806843,37.9920949 9,37.3341172 9,36.5224641 C9,35.7108099 9.65806843,35.0528333 10.4698369,35.0528333 L38.3967371,35.0528333 Z" id="形状"></path>
        </g>
    </g>
</svg>`, U5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1733px" height="80px" viewBox="0 0 1733 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>76E8495A-9CFD-5B86-B2A4-BC511EE2832E</title>
    <g id="weather-asset-temperature-curve" stroke="none" fill="none" fill-opacity="0.159999996" fill-rule="evenodd">
        <path d="M1702.05444,67.2629555 C1717.87443,71.4467145 1727.46807,73.8408221 1730.83537,74.4452784 C1730.94387,74.4645092 1731.05322,74.4741246 1731.16343,74.4741246 C1731.22368,74.4741246 1731.28371,74.4712098 1731.34353,74.4653802 C1731.40335,74.4595506 1731.46271,74.4508313 1731.52162,74.4392223 C1731.5807,74.4276181 1731.63902,74.4131821 1731.69658,74.3959143 C1731.75413,74.3786513 1731.81061,74.3586375 1731.86602,74.3358731 C1731.92174,74.3131171 1731.97614,74.287719 1732.02923,74.259679 C1732.08219,74.2316383 1732.13362,74.2010942 1732.18352,74.1680468 C1732.23355,74.1350079 1732.28185,74.0996202 1732.32845,74.0618839 C1732.37492,74.0241518 1732.4194,73.9842554 1732.4619,73.9421947 C1732.50451,73.9001388 1732.54489,73.8561197 1732.58304,73.8101373 C1732.62112,73.7641597 1732.65688,73.7164428 1732.69031,73.6669867 C1732.72374,73.6175348 1732.75466,73.5665792 1732.78307,73.5141199 C1732.81136,73.4616702 1732.83698,73.4079663 1732.85994,73.3530082 C1732.88302,73.2980597 1732.90329,73.242127 1732.92074,73.1852101 C1732.93819,73.1282932 1732.95279,73.0706651 1732.96455,73.0123259 C1732.97637,72.9539952 1733,72.8952328 1733,72.8360386 L1733,72.6580266 L1733,72.5003035 C1733,72.4478351 1732.98139,72.3956624 1732.97226,72.3437856 C1732.96302,72.2919087 1732.95151,72.240526 1732.93773,72.1896373 C1732.92402,72.1387492 1732.90807,72.0885447 1732.88988,72.0390238 C1732.8717,71.9895029 1732.8514,71.9408572 1732.82899,71.8930868 C1732.80658,71.8453169 1732.78215,71.7986 1732.7557,71.7529361 C1732.72906,71.7072727 1732.70059,71.6628355 1732.67029,71.6196244 C1732.63973,71.5764139 1732.60744,71.5345914 1732.57339,71.494157 C1732.53917,71.4537227 1732.50329,71.4148311 1732.46575,71.3774823 C1732.42816,71.3401335 1732.38903,71.3044664 1732.34838,71.270481 C1732.30766,71.2364951 1732.26551,71.2043226 1732.22191,71.1739635 C1732.17832,71.1436044 1732.13356,71.1151714 1732.08764,71.0886644 C1732.0416,71.0621581 1731.99448,71.037677 1731.94629,71.0152214 C1731.89811,70.9927663 1731.84906,70.9724244 1731.79916,70.9541956 C1731.74914,70.9359675 1731.69841,70.9199148 1731.64698,70.9060377 C1731.59567,70.8921696 1731.54381,70.8805307 1731.4914,70.8711208 C1728.22292,70.2841679 1718.727,67.9115826 1703.00362,63.7533649 C1676.05525,56.6265766 1654.09019,51.1114513 1637.10846,47.2079889 C1607.05747,40.3004006 1580.27698,35.2767099 1556.76698,32.136917 C1521.1533,27.704899 1479.9456,28.393408 1433.1439,34.2024439 C1405.48343,37.6356718 1364.90131,44.7927253 1311.39751,55.6736043 C1273.25982,63.4295321 1245.52809,68.6103894 1228.20232,71.2161762 C1199.75593,75.494497 1176.11552,77.1078619 1157.28109,76.056271 C1157.26731,76.0554996 1157.25357,76.0545735 1157.23985,76.0534927 C1131.94978,74.0687319 1107.00322,69.9729208 1082.40018,63.7660592 C1067.67311,60.0507232 1047.15769,53.7845249 1020.85392,44.9674644 C989.822917,34.5658186 965.628822,27.5044931 948.27164,23.7834878 C919.463494,17.6076296 889.363167,14.8605075 857.970658,15.5421215 C845.505299,15.4707758 830.12376,16.2174593 811.82604,17.7821719 C800.621453,18.7403217 782.389337,20.599838 757.12969,23.3607207 C710.350556,28.4736879 673.310797,31.8859118 646.010411,33.5973924 C599.262223,36.5280704 554.501761,36.9691038 511.729026,34.9204927 C498.064631,34.4188873 482.578799,33.0661331 465.27153,30.8622299 C454.602505,29.5036399 437.575528,27.0033067 414.1906,23.3612302 C375.435223,17.3252908 343.789747,12.9017011 319.254171,10.0904612 C277.188902,5.27070142 233.502846,2.00213999 188.196004,0.284776931 C142.008339,-1.31090217 79.7960603,3.79917205 1.55916604,15.6149996 L1.55922144,15.6153584 C1.50550836,15.6234695 1.45226422,15.6339177 1.399489,15.6467032 C1.34671379,15.6594886 1.29461499,15.674561 1.2431926,15.6919203 C1.19177024,15.7092784 1.14122646,15.7288552 1.09156126,15.7506509 C1.04189605,15.7724454 0.993304692,15.7963733 0.945787172,15.8224347 C0.898269738,15.8484954 0.852012914,15.8765857 0.807016699,15.9067056 C0.762020546,15.9368267 0.718461906,15.9688594 0.676340779,16.0028035 C0.634219774,16.0367471 0.593701904,16.0724693 0.554787169,16.1099701 C0.515872496,16.1474709 0.478713905,16.1866025 0.443311397,16.2273651 C0.407909011,16.2681264 0.374401941,16.3103591 0.342790186,16.354063 C0.311178493,16.3977664 0.281586407,16.4427689 0.254013931,16.4890704 C0.226441515,16.5353701 0.200997051,16.582787 0.177680539,16.6313209 C0.154364149,16.6798543 0.13326743,16.7293146 0.114390382,16.779702 C0.0955134573,16.8300863 0.0789303812,16.8811996 0.0646411541,16.933042 C0.0503519882,16.9848843 0.0384128482,17.0372504 0.0288237339,17.0901402 C0.0192347421,17.14303 0,17.1962356 0,17.249757 L0,17.410638 L0,17.5886473 C0,17.6478403 0.0235533121,17.7066042 0.0352874911,17.7649392 C0.0470215477,17.8232766 0.0616184153,17.880904 0.079078094,17.9378215 C0.0965377726,17.9947396 0.116776227,18.0506742 0.139793456,18.1056251 C0.162810625,18.160579 0.188495746,18.2142835 0.216848819,18.2667386 C0.24520177,18.3191943 0.276086166,18.3701496 0.309502006,18.4196045 C0.342917724,18.46906 0.378703949,18.5167771 0.41686068,18.562756 C0.455017472,18.6087348 0.495360995,18.6527527 0.537891248,18.6948098 C0.580421502,18.7368693 0.624933677,18.7767657 0.671427776,18.814499 C0.717921874,18.8522322 0.766174076,18.8876211 0.816184381,18.9206655 C0.866194563,18.9537105 0.917722069,18.9842522 0.9707669,19.0122904 C1.02381167,19.0403287 1.07811828,19.0657285 1.13368673,19.0884899 C1.18925511,19.111252 1.24581775,19.1312657 1.30337466,19.1485312 C1.36093161,19.1657966 1.41920565,19.1802314 1.47819678,19.1918355 C1.53718788,19.2034397 1.59661203,19.2121569 1.65646925,19.2179871 C1.71632646,19.2238179 1.77632848,19.2267333 1.83647531,19.2267333 C1.92942596,19.2267333 2.02184392,19.2197948 2.11372919,19.2059176 L2.11378459,19.2062764 C80.1242926,7.4246392 142.104798,2.3275565 188.055301,3.91502827 C233.267822,5.62881521 276.859838,8.89021812 318.831348,13.699237 C343.317201,16.504781 374.913101,20.9216736 413.619048,26.9499149 C437.038007,30.59729 454.099106,33.102451 464.802345,34.4653981 C482.22015,36.6833758 497.803142,38.0446284 511.551321,38.5491558 C554.460839,40.6043171 599.358005,40.1622764 646.242818,37.2230338 C673.600384,35.5079687 710.697208,32.0908401 757.53329,26.9716479 C782.764019,24.2139265 800.967098,22.3572375 812.142528,21.4015811 C830.34036,19.8454131 845.617766,19.1032608 857.974745,19.1751241 C857.991827,19.1752234 858.008889,19.1750866 858.025928,19.1747136 C889.138044,18.4973598 918.960524,21.2171009 947.493369,27.333937 C964.714503,31.0257904 988.774876,38.0505098 1019.67449,48.4080949 C1046.06753,57.2550738 1066.67338,63.5477878 1081.49205,67.2862371 C1106.31146,73.5476832 1131.47768,77.6783649 1156.99069,79.6782822 C1157.00446,79.6793582 1157.01824,79.6802843 1157.03201,79.6810605 C1176.12771,80.751591 1200.03522,79.1271693 1228.75456,74.8077954 C1246.14322,72.1925527 1273.93752,67.0006386 1312.13748,59.2320531 C1365.54772,48.3701924 1406.03568,41.2285331 1433.60136,37.8070753 C1480.0976,32.0359452 1520.9889,31.3459697 1556.27526,35.7371489 C1579.67113,38.8617024 1606.33831,43.8648434 1636.27683,50.746572 C1653.21852,54.6408183 1675.14439,60.1462795 1702.05444,67.2629555 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)"></path>
    </g>
</svg>`, q5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9A0B8A72-6C93-5474-BA13-05861FCF6C7B</title>
    <g id="weather-asset-traffic" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/交通指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.2159112,22.7458337 C22.2159112,21.9349533 22.8733516,21.2776049 23.6843465,21.2776049 C24.4953392,21.2776049 25.1527807,21.9349533 25.1527807,22.7458337 L25.1527807,26.4164063 C25.1527807,27.2272866 24.4953392,27.8846362 23.6843465,27.8846362 C22.8733516,27.8846362 22.2159112,27.2272866 22.2159112,26.4164063 L22.2159112,22.7458337 Z M22.2159112,32.2893237 C22.2159112,31.4784433 22.8733516,30.8210938 23.6843465,30.8210938 C24.4953392,30.8210938 25.1527807,31.4784433 25.1527807,32.2893237 L25.1527807,35.9598973 C25.1527807,36.7707755 24.4953392,37.428125 23.6843465,37.428125 C22.8733516,37.428125 22.2159112,36.7707755 22.2159112,35.9598973 L22.2159112,32.2893237 Z M22.2159112,13.2023438 C22.2159112,12.3914632 22.8733516,11.7341146 23.6843465,11.7341146 C24.4953392,11.7341146 25.1527807,12.3914632 25.1527807,13.2023438 L25.1527807,16.8729169 C25.1527807,17.6837972 24.4953392,18.3411462 23.6843465,18.3411462 C22.8733516,18.3411462 22.2159112,17.6837972 22.2159112,16.8729169 L22.2159112,13.2023438 Z M32.494954,12.4682292 C32.494954,12.5286631 32.4986847,12.5890389 32.5061291,12.6490127 L35.4171852,36.1078816 C35.5084339,36.8432155 36.1333725,37.3953266 36.8744454,37.3953266 C37.6854392,37.3953266 38.3428807,36.7379771 38.3428807,35.9270989 C38.3428807,35.8666638 38.3391499,35.8062882 38.3317055,35.7463135 L35.4206472,12.2874457 C35.3294007,11.5521122 34.7044643,11 33.9633893,11 C33.1523954,11 32.494954,11.6573487 32.494954,12.4682292 Z M14.8737385,12.4682292 C14.8737385,12.5291091 14.8699516,12.5899308 14.8623992,12.6503409 L11.9255302,36.1420075 C11.8336737,36.8767534 11.2089999,37.428125 10.4684346,37.428125 C9.65743993,37.428125 9,36.7707755 9,35.9598973 C9,35.8990152 9.0037867,35.8381963 9.01133911,35.7777849 L11.9481761,12.286378 C12.0400647,11.5513736 12.6647386,11 13.4053037,11 C14.2162977,11 14.8737385,11.6573487 14.8737385,12.4682292 Z" id="形状"></path>
        </g>
    </g>
</svg>`, H5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E945746-FA85-5A15-AC38-4F0C8D056D6B</title>
    <g id="weather-asset-uv" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.3619786,29.1039913 C38.0499122,27.3665574 38.3938767,25.5635215 38.3938767,23.6948836 C38.3938767,21.8262457 38.0499107,20.0232096 37.3619786,18.2857753 C36.6150274,16.3992862 35.5241141,14.738705 34.0892389,13.304032 C32.654357,11.8693523 30.9935446,10.7785926 29.1068017,10.0317528 C27.3691218,9.3439176 25.565834,9 23.6969384,9 C21.8280398,9 20.0247511,9.34391755 18.2870723,10.0317527 C16.4003234,10.7785953 14.7395104,11.8693548 13.3046331,13.3040312 C11.8697564,14.7387076 10.7788444,16.3992889 10.031897,18.2857753 C9.34396567,20.0232118 9,21.8262483 9,23.6948847 C9,25.5635189 9.34396567,27.3665545 10.031897,29.1039913 C10.7788435,30.9904769 11.8697555,32.6510584 13.3046331,34.0857359 C14.7395097,35.5204126 16.4003228,36.6111726 18.2870723,37.3580157 C20.0247452,38.04585 21.8280339,38.3897672 23.6969384,38.3897672 C25.5658414,38.3897672 27.3691292,38.04585 29.1068017,37.3580157 C30.993552,36.6111726 32.6543643,35.5204126 34.0892389,34.0857359 C35.5241192,32.6510562 36.6150325,30.9904747 37.3619786,29.1039913 Z M34.6289688,19.3675976 C35.1793148,20.7575468 35.4544877,22.1999755 35.4544877,23.6948836 C35.4544877,25.189791 35.1793148,26.6322204 34.6289688,28.0221718 C34.0314112,29.5313604 33.1586817,30.8598251 32.0107803,32.0075659 C30.862876,33.1553089 29.5342262,34.027917 28.0248308,34.6253904 C26.6346894,35.1756578 25.1920586,35.4507916 23.6969384,35.4507916 C22.2018167,35.4507916 20.7591859,35.1756578 19.369046,34.6253904 C17.8596467,34.0279126 16.530996,33.1553045 15.3830939,32.0075659 C14.2351917,30.8598236 13.3624622,29.5313589 12.7649054,28.0221718 C12.2145602,26.6322218 11.9393876,25.1897928 11.9393876,23.6948847 C11.9393876,22.1999751 12.2145602,20.7575454 12.7649054,19.3675955 C13.3624632,17.8584067 14.2351927,16.5299419 15.3830939,15.382201 C16.530995,14.2344608 17.8596457,13.3618534 19.369046,12.7643787 C20.7591896,12.2141105 22.2018204,11.9389764 23.6969384,11.9389764 C25.1920549,11.9389764 26.6346857,12.2141105 28.0248308,12.7643787 C29.5342291,13.3618516 30.8628789,14.2344592 32.0107803,15.3822014 C33.1586787,16.5299417 34.0314082,17.8584071 34.6289688,19.3675976 Z M31.8959634,26.9403467 C32.3087218,25.8978859 32.5151009,24.8160645 32.5151009,23.6948825 C32.5151009,22.5736998 32.3087218,21.4918784 31.8959634,20.4494183 C31.4477957,19.3175288 30.7932485,18.3211799 29.9323217,17.4603717 C29.0713942,16.5995649 28.0749059,15.9451092 26.9428566,15.4970046 C25.9002492,15.0843035 24.8182765,14.8779529 23.6969384,14.8779529 C22.5756002,14.8779529 21.4936275,15.0843035 20.4510201,15.4970046 C19.3189701,15.9451099 18.3224819,16.5995656 17.4615553,17.4603717 C16.6006288,18.3211778 15.9460816,19.3175267 15.4979135,20.4494183 C15.0851547,21.4918798 14.8787752,22.5737012 14.8787752,23.6948825 C14.8787752,24.8160638 15.0851547,25.8978852 15.4979135,26.9403467 C15.9460816,28.0722376 16.6006288,29.0685866 17.4615553,29.9293937 C18.3224846,30.7902015 19.3189729,31.4446571 20.4510201,31.8927606 C21.493626,32.3054613 22.5755988,32.5118116 23.6969384,32.5118116 C24.8182772,32.5118116 25.90025,32.3054613 26.9428566,31.8927606 C28.0749029,31.4446571 29.0713913,30.7902015 29.9323217,29.9293937 C30.79325,29.0685836 31.4477972,28.0722347 31.8959634,26.9403467 Z M29.1629558,21.531239 C29.438128,22.2262136 29.5757141,22.9474281 29.5757141,23.6948825 C29.5757141,24.4423362 29.438128,25.1635503 29.1629558,25.8585249 C28.8641773,26.6131203 28.427812,27.2773529 27.8538599,27.8512225 C27.2799099,28.4250944 26.6155845,28.8613987 25.8608835,29.1601353 C25.1658131,29.4352691 24.4444981,29.5728359 23.6969384,29.5728359 C22.9493794,29.5728359 22.228064,29.4352691 21.5329921,29.1601353 C20.7782934,28.8613987 20.1139681,28.4250944 19.5400163,27.8512225 C18.9660658,27.2773529 18.5297007,26.6131203 18.230921,25.8585249 C17.9557487,25.1635503 17.8181626,24.4423362 17.8181626,23.6948825 C17.8181626,22.9474281 17.9557487,22.2262136 18.230921,21.531239 C18.5297,20.776645 18.9660651,20.1124127 19.5400163,19.5385419 C20.1139673,18.9646717 20.7782926,18.5283676 21.5329921,18.2296298 C22.228064,17.954496 22.9493794,17.8169291 23.6969384,17.8169291 C24.4444966,17.8169291 25.1658117,17.954496 25.8608835,18.2296298 C26.6155845,18.5283676 27.2799099,18.9646717 27.8538599,19.5385419 C28.427812,20.1124134 28.8641773,20.7766458 29.1629558,21.531239 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Z5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>D6C9BE68-AB6B-5EBB-872D-44C0429DEAB5</title>
    <g id="weather-asset-visibility" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M39.4481537,22.9619404 C34.891643,15.6539801 29.7297151,12 23.9623701,12 C18.1950272,12 13.0330989,15.6539801 8.47658509,22.9619404 C7.84113775,23.9811001 7.8411383,25.0002592 8.47658674,26.0194176 C13.0331037,33.3273395 18.1950315,36.9813005 23.9623701,36.9813005 C29.7297034,36.9813005 34.8916313,33.3273391 39.4481537,26.0194165 C40.0836,25.0002625 40.0836,23.9811038 39.4481537,22.9619404 Z M10.9872262,24.4906767 C14.963916,18.1228765 19.2889643,14.9389764 23.9623712,14.9389764 C28.6357791,14.9389764 32.9608258,18.1228761 36.9375115,24.4906756 C32.9608325,30.8584447 28.6357853,34.0423249 23.9623701,34.0423249 C19.2889611,34.0423249 14.9639132,30.8584421 10.9872262,24.4906767 Z M18.81854,24.4906502 C18.81854,27.3311661 21.1215549,29.6338581 23.9624671,29.6338581 C26.8033814,29.6338581 29.1063967,27.3311661 29.1063967,24.4906502 C29.1063967,21.6501336 26.8033814,19.3474413 23.9624671,19.3474413 C21.1215549,19.3474413 18.81854,21.6501336 18.81854,24.4906502 Z M21.7579264,24.4906502 C21.7579264,23.2732858 22.7449334,22.286418 23.9624671,22.286418 C25.1800029,22.286418 26.1670077,23.2732858 26.1670077,24.4906502 C26.1670077,25.7080136 25.1800029,26.6948825 23.9624671,26.6948825 C22.7449334,26.6948825 21.7579264,25.7080136 21.7579264,24.4906502 Z" id="形状"></path>
        </g>
    </g>
</svg>`, G5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>DF99A1DD-152A-5A36-A6ED-4A10E1439052</title>
    <defs>
        <path d="M26.568123,5.9078939 C28.1893757,6.42744897 29.000002,7.53846023 29.000002,9.2409277 L29.000002,18.999998 L34.113621,18.999998 C35.537023,18.999998 36.5743853,19.6328193 37.225708,20.898462 C37.8770307,22.1641047 37.7890243,23.3760607 36.961689,24.53433 L25.348067,40.793404 C24.3585257,42.178762 23.053129,42.6116627 21.431877,42.092106 C19.8106257,41.5725493 19,40.4615367 19,38.759068 L19,28.999998 L13.8863795,28.999998 C12.4629768,28.999998 11.4256145,28.3671767 10.7742924,27.101534 C10.1229701,25.8358913 10.2109769,24.6239347 11.0383126,23.465664 L22.651936,7.2065935 C23.6414753,5.82123883 24.946871,5.38833897 26.568123,5.9078939 Z M25.093136,8.9503088 L13.4795132,25.209377 C13.3613219,25.374845 13.3487493,25.547982 13.4417953,25.728788 C13.5348415,25.9095947 13.6830362,25.999998 13.8863795,25.999998 L19.5,25.999998 C21.1666667,25.999998 22,26.8333313 22,28.499998 L22,38.759068 C22,39.00228 22.115804,39.1609967 22.347412,39.235218 C22.5790193,39.3094393 22.7655043,39.2475967 22.906867,39.04969 L34.520489,22.790617 C34.6386797,22.625151 34.6512517,22.4520147 34.558205,22.271208 C34.4651577,22.0904013 34.316963,21.999998 34.113621,21.999998 L28.500002,21.999998 C26.8333353,21.999998 26.000002,21.1666647 26.000002,19.499998 L26.000002,9.2409282 C26.000002,8.99771833 25.8841983,8.83900227 25.652591,8.76478 C25.4209843,8.69055813 25.2344993,8.75240107 25.093136,8.9503088 Z" id="path-1"></path>
    </defs>
    <g id="navigation-charge" stroke="none" fill="none" fill-opacity="0.6" fill-rule="evenodd">
        <g id="icon/首页/卡片/正北" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M29.000002,18.999998 L29.000002,9.2409277 C29.000002,7.53846023 28.1893757,6.42744897 26.568123,5.9078939 C24.946871,5.38833897 23.6414753,5.82123883 22.651936,7.2065935 L11.0383126,23.465664 C10.2109769,24.6239347 10.1229701,25.8358913 10.7742924,27.101534 C11.4256145,28.3671767 12.4629768,28.999998 13.8863795,28.999998 L19,28.999998 L19,38.759068 C19,40.4615367 19.8106257,41.5725493 21.431877,42.092106 C23.053129,42.6116627 24.3585257,42.178762 25.348067,40.793404 L36.961689,24.53433 C37.7890243,23.3760607 37.8770307,22.1641047 37.225708,20.898462 C36.5743853,19.6328193 35.537023,18.999998 34.113621,18.999998 L29.000002,18.999998 Z M25.652591,8.76478 C25.8841983,8.83900227 26.000002,8.99771833 26.000002,9.2409282 L26.000002,19.499998 C26.000002,21.1666647 26.8333353,21.999998 28.500002,21.999998 L34.113621,21.999998 C34.316963,21.999998 34.4651577,22.0904013 34.558205,22.271208 C34.6512517,22.4520147 34.6386797,22.625151 34.520489,22.790617 L22.906867,39.04969 C22.7655043,39.2475967 22.5790193,39.3094393 22.347412,39.235218 C22.115804,39.1609967 22,39.00228 22,38.759068 L22,28.499998 C22,26.8333313 21.1666667,25.999998 19.5,25.999998 L13.8863795,25.999998 C13.6830362,25.999998 13.5348415,25.9095947 13.4417953,25.728788 C13.3487493,25.547982 13.3613219,25.374845 13.4795132,25.209377 L25.093136,8.9503088 C25.2344993,8.75240107 25.4209843,8.69055813 25.652591,8.76478 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Y5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>CD8FA425-A741-5842-A321-3860AF853E79</title>
    <defs>
        <path d="M19.6363636,7.63636364 C19.6363636,8.72574991 20.0355641,9.72189793 20.69566,10.4865026 C14.6094578,11.9683378 10.0909091,17.4564871 10.0909091,24 C10.0909091,31.6817788 16.3182212,37.9090909 24,37.9090909 C31.6817788,37.9090909 37.9090909,31.6817788 37.9090909,24 C37.9090909,17.4564216 33.3904518,11.9682279 27.3032814,10.4855269 C27.9644359,9.72189793 28.3636364,8.72574991 28.3636364,7.63636364 C28.3636364,7.54886403 28.361061,7.46196593 28.3559819,7.37574101 C35.7354188,9.30293922 41.1818182,16.0154322 41.1818182,24 C41.1818182,33.4892562 33.4892562,41.1818182 24,41.1818182 C14.5107438,41.1818182 6.81818182,33.4892562 6.81818182,24 C6.81818182,16.0377506 12.2341764,9.34047448 19.5831247,7.39121253 L19.6440772,7.37473842 C19.638959,7.46129231 19.6363636,7.54852488 19.6363636,7.63636364 Z M25.9514771,15.9029553 L32.2110273,28.42206 C33.1239807,30.2479669 31.2532844,32.2156429 29.3836036,31.3960604 L29.2556596,31.3399745 C25.9057189,29.8715116 22.0941967,29.8715204 18.7442603,31.3399909 L18.6164132,31.3960331 C16.7467325,32.2156222 14.8760273,30.2479451 15.788982,28.422036 L22.0485212,15.9029553 C22.8525737,14.2948493 25.1474236,14.2948493 25.9514771,15.9029553 Z M26.0898156,7.00746715 L26.1046924,7.06302063 C26.1103439,7.08340468 26.1156947,7.10390926 26.1207416,7.12452951 C26.1304511,7.1619965 26.1384422,7.19959845 26.1454513,7.23754463 C26.1495922,7.26140443 26.1536185,7.28514585 26.1572494,7.30901519 C26.1606424,7.33036833 26.1636062,7.35228753 26.1662421,7.37430753 C26.1698299,7.40478758 26.1728459,7.43519465 26.1752241,7.46577949 C26.1795918,7.52182966 26.1818182,7.57883665 26.1818182,7.63636364 C26.1818182,8.84134855 25.2049849,9.81818182 24,9.81818182 L23.8441835,9.81270365 C22.7119196,9.73280851 21.8181818,8.7889579 21.8181818,7.63636364 L21.8198612,7.54996455 L21.8234287,7.48385998 C21.8248202,7.46370672 21.8264854,7.44362877 21.8284206,7.42362982 C21.8327224,7.37925589 21.8382916,7.33565988 21.8451271,7.29248526 C21.8475713,7.27701423 21.8503045,7.26089822 21.8532134,7.24484338 C21.85978,7.20863247 21.8671637,7.17305956 21.8754018,7.13781524 C21.8799839,7.11823095 21.8847108,7.09920057 21.8896856,7.08027069 C22.1352332,6.14491372 22.9869945,5.45454545 24,5.45454545 C24.9863511,5.45454545 25.8198318,6.10906153 26.0898156,7.00746715 Z" id="path-1"></path>
    </defs>
    <g id="navigation-north" stroke="none" fill="none" fill-opacity="0.6" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/正北" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="编组" transform="translate(6.8182, 5.4545)">
                <path d="M12.8258954,1.92019297 C12.8207772,2.00674686 12.8181818,2.09397943 12.8181818,2.18181818 C12.8181818,3.27120446 13.2173823,4.26735247 13.8774781,5.03195716 C7.79127594,6.51379235 3.27272727,12.0019417 3.27272727,18.5454545 C3.27272727,26.2272333 9.50003939,32.4545455 17.1818182,32.4545455 C24.863597,32.4545455 31.0909091,26.2272333 31.0909091,18.5454545 C31.0909091,12.0018761 26.5722699,6.51368244 20.4850996,5.03098146 C21.1462541,4.26735247 21.5454545,3.27120446 21.5454545,2.18181818 C21.5454545,2.09431857 21.5428792,2.00742048 21.5378001,1.92119555 C28.9172369,3.84839376 34.3636364,10.5608868 34.3636364,18.5454545 C34.3636364,28.0347107 26.6710743,35.7272727 17.1818182,35.7272727 C7.69256203,35.7272727 -4.90274488e-13,28.0347107 -4.90274488e-13,18.5454545 C-4.90274488e-13,10.5832051 5.41599459,3.88592902 12.7649429,1.93666707 L12.8258954,1.92019297 Z M17.1818182,3.55271368e-15 C18.1984121,3.55271368e-15 19.0526174,0.695267949 19.2948668,1.63623643 L19.2486829,1.48667826 C19.2693473,1.546639 19.2873364,1.60778525 19.3025598,1.66998406 C19.3122693,1.70745105 19.3202604,1.74505299 19.3272695,1.78299918 C19.3314104,1.80685897 19.3354367,1.8306004 19.3390676,1.85446974 C19.3424606,1.87582287 19.3454244,1.89774208 19.3480603,1.91976208 C19.3516481,1.95024212 19.354664,1.98064919 19.3570423,2.01123404 C19.36141,2.06728421 19.3636364,2.1242912 19.3636364,2.18181818 C19.3636364,3.38680309 18.3868031,4.36363636 17.1818182,4.36363636 L17.0260016,4.3581582 C15.8937378,4.27826305 15,3.33441244 15,2.18181818 C15,2.12394877 15.002253,2.06660557 15.006676,2.00987151 L15,2.18181818 C15,2.11004472 15.0034657,2.03908071 15.0102387,1.96908436 C15.0145406,1.92471044 15.0201098,1.88111443 15.0269453,1.8379398 C15.0293894,1.82246877 15.0321227,1.80635277 15.0350315,1.79029792 C15.0415982,1.75408702 15.0489819,1.7185141 15.05722,1.68326978 C15.0618021,1.6636855 15.066529,1.64465511 15.0715038,1.62572524 C15.3170514,0.690368261 16.1688127,3.55271368e-15 17.1818182,3.55271368e-15 Z" id="形状结合" fill-rule="nonzero"></path>
                <path d="M8.97080018,22.9674905 C8.05784553,24.7933996 9.92855073,26.7610767 11.7982313,25.9414876 L11.9260785,25.8854455 C15.2760148,24.4169749 19.0875371,24.4169662 22.4374778,25.8854291 L22.5654218,25.9415149 C24.4351025,26.7610975 26.3057989,24.7934215 25.3928455,22.9675145 L19.1332953,10.4484098 C18.3292418,8.84030389 16.0343919,8.84030389 15.2303393,10.4484098 L8.97080018,22.9674905 Z" id="路径"></path>
            </g>
        </g>
    </g>
</svg>`, Q5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>6A36D63C-F965-5568-990C-D904A13C5BD7</title>
    <g id="navigation-search" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, V5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A46B7354-31C5-595C-A480-9E9755442402</title>
    <defs>
        <path d="M45.5,45.5 L2.5,45.5 L2.5,2.5 L45.5,2.5 Z" id="path-1"></path>
        <rect id="path-2" x="2.5" y="2.5" width="43" height="43"></rect>
    </defs>
    <g id="icon/首页/卡片/正北" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M21.2500003,7.85566223 L11.3935933,13.5462618 C9.56025998,14.6047367 8.64359341,16.1924497 8.64359341,18.309401 L8.64359341,29.690599 C8.64359341,31.8075503 9.56026038,33.3952637 11.3935935,34.453739 L21.2500003,40.144337 C23.0833336,41.202811 24.916667,41.202811 26.7500003,40.144337 L36.6064053,34.453739 C38.4397386,33.3952637 39.3564053,31.8075503 39.3564053,29.690599 L39.3564053,18.309401 C39.3564053,16.1924503 38.4397386,14.6047371 36.6064053,13.5462613 L26.7500003,7.85566258 C24.916667,6.79718679 23.0833336,6.79718668 21.2500003,7.85566223 Z M11.6435934,18.309401 C11.6435934,17.3471516 12.0602597,16.6254648 12.8935923,16.1443405 L22.7500003,10.4537382 C23.5833336,9.97261307 24.416667,9.97261317 25.2500003,10.4537385 L35.1064053,16.1443377 C35.9397386,16.6254626 36.3564053,17.3471503 36.3564053,18.309401 L36.3564053,29.690599 C36.3564053,30.6528503 35.9397386,31.3745383 35.1064053,31.855663 L25.2500003,37.546261 C24.416667,38.0273857 23.5833336,38.0273857 22.7500003,37.546261 L12.8935931,31.855663 C12.0602603,31.3745383 11.6435934,30.6528503 11.6435934,29.690599 L11.6435934,18.309401 Z" id="形状" fill-opacity="0.6" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" mask="url(#mask-3)"></path>
        <circle id="椭圆形" stroke-opacity="0.6" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" mask="url(#mask-3)" cx="24" cy="24" r="5.25"></circle>
    </g>
</svg>`, X5 = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4B480616-F28D-5D31-A959-976626EF4B6C</title>
    <defs>
        <path d="M47.5,45.5 L0.5,45.5 L0.5,2.5 L47.5,2.5 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="47" height="43"></rect>
    </defs>
    <g id="navigation-traffic" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/正北" xlink:href="#path-1">
            <g id="Clipped" transform="translate(0.5, 2.5)">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <g id="编组" mask="url(#mask-3)">
                    <g transform="translate(3.5, 9.5)">
                        <g id="编组" stroke-width="1" fill="none" stroke-opacity="0.6">
                            <rect id="矩形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" x="0" y="0" width="40" height="24" rx="12"></rect>
                        </g>
                        <circle id="椭圆形" fill="color(display-p3 0.894 0.271 0.235)" cx="9" cy="12" r="4"></circle>
                        <circle id="椭圆形" fill="color(display-p3 0.929 0.886 0.082)" cx="20" cy="12" r="4"></circle>
                        <circle id="椭圆形" fill="color(display-p3 0.071 0.880 0.420)" cx="31" cy="12" r="4"></circle>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, $5 = /* @__PURE__ */ Object.assign({
  "../../public/hmi-assets/apps-20261112/surround/auto-park.svg": o5,
  "../../public/hmi-assets/apps-20261112/surround/camera-front-selected.svg": f5,
  "../../public/hmi-assets/apps-20261112/surround/camera-front.svg": d5,
  "../../public/hmi-assets/apps-20261112/surround/camera-rear-selected.svg": m5,
  "../../public/hmi-assets/apps-20261112/surround/camera-rear.svg": h5,
  "../../public/hmi-assets/apps-20261112/surround/corner.svg": p5,
  "../../public/hmi-assets/apps-20261112/surround/mirror.svg": g5,
  "../../public/hmi-assets/apps-20261112/surround/settings.svg": v5,
  "../../public/hmi-assets/apps-20261112/surround/top-view.svg": y5,
  "../../public/hmi-assets/apps-20261112/surround/wheel-front-selected.svg": b5,
  "../../public/hmi-assets/apps-20261112/surround/wheel-front.svg": x5,
  "../../public/hmi-assets/apps-20261112/surround/wheel-rear-selected.svg": C5,
  "../../public/hmi-assets/apps-20261112/surround/wheel-rear.svg": w5,
  "../../public/hmi-assets/apps-20261112/weather/air.svg": S5,
  "../../public/hmi-assets/apps-20261112/weather/car-wash.svg": A5,
  "../../public/hmi-assets/apps-20261112/weather/clothing.svg": j5,
  "../../public/hmi-assets/apps-20261112/weather/cold.svg": E5,
  "../../public/hmi-assets/apps-20261112/weather/daily.svg": D5,
  "../../public/hmi-assets/apps-20261112/weather/dropdown.svg": L5,
  "../../public/hmi-assets/apps-20261112/weather/exercise.svg": M5,
  "../../public/hmi-assets/apps-20261112/weather/hourly.svg": T5,
  "../../public/hmi-assets/apps-20261112/weather/lifestyle.svg": k5,
  "../../public/hmi-assets/apps-20261112/weather/location.svg": B5,
  "../../public/hmi-assets/apps-20261112/weather/pm.svg": z5,
  "../../public/hmi-assets/apps-20261112/weather/refresh.svg": N5,
  "../../public/hmi-assets/apps-20261112/weather/search.svg": _5,
  "../../public/hmi-assets/apps-20261112/weather/sunrise.svg": R5,
  "../../public/hmi-assets/apps-20261112/weather/sunset.svg": O5,
  "../../public/hmi-assets/apps-20261112/weather/temperature-curve.svg": U5,
  "../../public/hmi-assets/apps-20261112/weather/traffic.svg": q5,
  "../../public/hmi-assets/apps-20261112/weather/uv.svg": H5,
  "../../public/hmi-assets/apps-20261112/weather/visibility.svg": Z5,
  "../../public/hmi-assets/navigation-20261112/charge.svg": G5,
  "../../public/hmi-assets/navigation-20261112/north.svg": Y5,
  "../../public/hmi-assets/navigation-20261112/search.svg": Q5,
  "../../public/hmi-assets/navigation-20261112/settings.svg": V5,
  "../../public/hmi-assets/navigation-20261112/traffic.svg": X5
}), M0 = /* @__PURE__ */ new Map();
function o2(c) {
  const r = $5["../../public" + c];
  return r ? (M0.has(c) || M0.set(c, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(r)), M0.get(c)) : c;
}
const x8 = {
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
};
function W0(c, r) {
  var o;
  return ((o = c[r]) == null ? void 0 : o[0]) ?? r;
}
const F5 = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAGgAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAIm1kYXQSAAoFGAA2BCAyDxQAAwwwxAAAeUzf04wubQ==";
function K5(c) {
  return new Promise((r) => {
    const o = new Image(), u = (m) => {
      clearTimeout(d), o.onload = o.onerror = null, r(m);
    }, d = setTimeout(() => u(!1), 120);
    o.onload = () => u(o.naturalWidth > 0), o.onerror = () => u(!1), o.src = c;
  });
}
function J5(c) {
  return Object.fromEntries(Object.entries(c).filter(([, [r]]) => !r.endsWith(".avif")));
}
function C8(c, r) {
  return r == null ? void 0 : r.map(([o, u]) => {
    var d;
    return `${W0(c, o)} ${((d = c[o]) == null ? void 0 : d[1]) ?? u}w`;
  }).join(", ");
}
function W5(c, { src: r, candidates: o, designWidth: u, sizes: d }) {
  const m = `${r}?size=screen`, p = u && c[m] && c[r] ? [[m, c[m][1]], [r, c[r][1]]] : o;
  return {
    src: W0(c, r),
    srcset: C8(c, p),
    sizes: d ?? (p && u ? `min(${u / 19.2}vw, ${u / 10.8}vh)` : void 0)
  };
}
const w8 = R.createContext(!1);
let f2 = x8;
async function I5() {
  await (window.hmiAvifSupport ?? K5(F5)) || (f2 = J5(x8));
}
function Bs(c, r) {
  return R.useContext(w8) && r ? r : c;
}
function yi(c) {
  return W0(f2, c);
}
function S8(c) {
  return W5(f2, c);
}
function P5(c) {
  return C8(f2, c);
}
function X4(c, r = "high") {
  const o = new Image(), u = () => typeof o.decode == "function" ? o.decode() : o.complete ? o.naturalWidth ? Promise.resolve() : Promise.reject(new Error("图片不可用")) : new Promise((d, m) => {
    o.onload = d, o.onerror = m;
  });
  return o.fetchPriority = r, o.src = yi(c), u().catch((d) => {
    if (yi(c) === c) throw d;
    return o.src = c, u();
  }).then(() => o);
}
const e2 = /* @__PURE__ */ new Map();
function A8() {
  const c = navigator.connection;
  return (c == null ? void 0 : c.saveData) || ["slow-2g", "2g"].includes(c == null ? void 0 : c.effectiveType);
}
function bi(c, r = "low", o) {
  if (r === "low" && A8() || o != null && o.aborted) return Promise.resolve();
  const u = r === "low" ? c.slice(0, 1) : c;
  return Promise.all(u.map((d) => {
    const { src: m, srcset: p, sizes: y } = S8(d), g = JSON.stringify([m, p, y]), v = r === "high" ? d.priority ?? "high" : r, S = e2.get(g);
    if (S)
      return (S.image.fetchPriority === "low" || v === "high") && (S.image.fetchPriority = v), r !== "low" && (S.keep = !0), S.ready;
    const x = new Image();
    x.fetchPriority = v;
    let z;
    const T = new Promise((X) => {
      z = X;
    }), V = () => {
      x.onload = x.onerror = null, o == null || o.removeEventListener("abort", F), e2.delete(g), z();
    }, F = () => {
      var X;
      (X = e2.get(g)) != null && X.keep || (V(), x.removeAttribute("srcset"), x.removeAttribute("src"));
    };
    return x.onload = x.onerror = V, e2.set(g, { image: x, ready: T, keep: r !== "low" }), o == null || o.addEventListener("abort", F, { once: !0 }), y && (x.sizes = y), p && (x.srcset = p), x.src = m, T;
  }));
}
function fi(c, r, o = 150) {
  var p;
  if (!r.length || document.hidden || navigator.onLine === !1 || A8() || ((p = navigator.connection) == null ? void 0 : p.effectiveType) === "3g") return;
  const u = new AbortController(), d = () => u.signal.aborted || document.hidden || navigator.onLine === !1;
  let m;
  return bi(c, "auto", u.signal).then(() => {
    d() || (m = setTimeout(async () => {
      for (let y = 0; y < r.length && !d(); y += 2)
        await Promise.all(r.slice(y, y + 2).map((g) => bi([g], "low", u.signal)));
    }, o));
  }), () => {
    clearTimeout(m), u.abort();
  };
}
function Re({ src: c, srcSet: r, sizes: o, candidates: u, designWidth: d, ...m }) {
  const p = S8({ src: c, sizes: o, candidates: u, designWidth: d }), y = R.useRef(null);
  R.useEffect(() => {
    const v = y.current, S = () => {
      !v || v.naturalWidth || !v.complete || ((r ?? p.srcset) && (v.srcset = r ?? p.srcset), v.src = p.src);
    };
    return window.addEventListener("online", S), () => window.removeEventListener("online", S);
  }, [p.src, p.srcset, r]);
  function g({ currentTarget: v }) {
    v.getAttribute("src") === c && !v.srcset || (v.removeAttribute("srcset"), v.src = c);
  }
  return /* @__PURE__ */ i.jsx(
    "img",
    {
      ref: y,
      decoding: "async",
      onError: g,
      src: p.src,
      srcSet: r ?? p.srcset,
      sizes: p.sizes,
      ...m
    }
  );
}
const $4 = (c) => `/hmi-assets/bitmaps/${c}.png`, xs = (c) => o2(`/hmi-assets/navigation-20261112/${c}.svg`), F4 = (c) => Math.max(0, Math.min(1, c || 0)), e7 = R.memo(function({ pane: r, onFeedback: o }) {
  const [u, d] = R.useState(""), [m, p] = R.useState(!0), y = Bs($4("map"), "/hmi-assets/bitmaps/map-light.webp"), g = F4((r.width - 628) / 646), v = F4((r.width - 1274) / 646), S = v > 0.98, x = g > 0.98;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": S, children: [
    /* @__PURE__ */ i.jsx(
      Re,
      {
        className: "hmi-navigation-image",
        src: y,
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * v, top: -50 * (g - v), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * v } }),
    /* @__PURE__ */ i.jsx(
      Re,
      {
        className: "hmi-navigation-position",
        src: $4("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * v, top: 589 - 31 * g + 50 * v, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ i.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (z) => {
      z.preventDefault(), o(u.trim() ? `已输入目的地「${u.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ i.jsx("img", { src: xs("search"), alt: "" }),
      /* @__PURE__ */ i.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: u, onChange: (z) => d(z.target.value) })
    ] }),
    /* @__PURE__ */ i.jsxs(
      "nav",
      {
        className: "hmi-navigation-tools",
        "aria-label": "地图工具",
        "aria-hidden": !x,
        inert: !x,
        style: { opacity: g, transform: `translateY(${20 * (1 - g)}px)` },
        children: [
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => o("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: xs("north"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "路况显示", "aria-pressed": m, onClick: () => {
            p(!m), o(m ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ i.jsx("img", { src: xs("traffic"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "查找充电站", onClick: () => o("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: xs("charge"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "地图设置", onClick: () => o("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: xs("settings"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), K4 = (c, r = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${r}`, t7 = [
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
], a7 = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], Pt = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: K4("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...t7.map((c, r) => Object.freeze({ id: r + 1, kind: "playlist", title: c, artist: "", image: K4(`playlist-${String(r + 1).padStart(2, "0")}`, r < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(a7[r] || [0, 0, 180, 180]) }))
]), G0 = "/hmi-assets/apps-20261112/music/icons/", Cs = "/hmi-assets/settings/", _a = "/hmi-assets/apps-20261112/", Ht = (c, r) => ({ src: c, ...r }), di = (c, r) => Ht(c, { priority: "auto", ...r }), l7 = ["music", "weather", "surround", "seat", "climate", "apps"], j8 = "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw", c2 = [1724, 3840].map((c) => [`${_a}seat/seats-${c}.png`, c]), E8 = "min(117.4vw, 208.7vh)", r2 = [2254, 4508, 8360].map((c) => [
  `${_a}weather/${c === 8360 ? "background.png" : `background-${c}.png`}`,
  c
]);
function ga(c, r, o, u) {
  const d = (p, y) => Ht(`${Cs}cars/${p}${o ? "-light" : ""}.webp`, { designWidth: y }), m = (p, y) => Ht(`${Cs}${p}/${y}${o ? "-light.webp" : ".png"}`);
  switch (`${c}/${r}`) {
    case "driving/main":
      return [d(u), di(`${Cs}cars/wheels/${u}.webp`)];
    case "energy/charge":
      return [d("charge", 1448)];
    case "energy/discharge":
      return [d("discharge", 1448)];
    case "system/main":
      return [d("system", 1448)];
    case "lights/ambient":
      return [m("detail-light-energy", "cabin")];
    case "sound/effects":
      return [m("detail-sound", "sound-interior"), Ht(`${Cs}detail-sound/sound-wave.png`), Ht(`${Cs}detail-sound/sound-glow.png`)];
    case "devices/main":
      return ["devices-interior", "devices-shadow"].map((p) => m("detail-sound", p));
    case "assist/active":
      return ["forward-collision", "emergency-braking", "emergency-steering"].map((p) => m("detail-driving", p));
    default:
      return [];
  }
}
function n7(c, r, o, u) {
  switch (c) {
    case "quick":
      return [
        ...ga("energy", "charge", o, u),
        ...ga("driving", "main", o, u)
      ];
    case "lights":
      return r === "exterior" ? ga("lights", "ambient", o, u) : [];
    case "energy":
      return [
        ...ga("energy", r === "charge" ? "discharge" : "charge", o, u),
        ...ga("driving", "main", o, u)
      ];
    case "driving":
      return ga("assist", "active", o, u);
    case "devices":
      return ga("system", "main", o, u);
    case "sound":
      return r === "volume" ? ga("sound", "effects", o, u) : [];
    default:
      return [];
  }
}
function Na(c, r) {
  switch (c) {
    case "map":
      return [
        Ht(r ? "/hmi-assets/bitmaps/map-light.webp" : "/hmi-assets/bitmaps/map.png"),
        di("/hmi-assets/bitmaps/map-position.png")
      ];
    case "music":
      return Pt.map(({ image: o, artworkSize: u }, d) => (d ? di : Ht)(o, { designWidth: u }));
    case "immersive":
      return ["lyric-poster", "stupid-love"].map((o) => Ht(`${_a}music/immersive/${o}.webp`));
    case "seat":
      return [r ? Ht(`${_a}seat/seats-light.webp`) : Ht(c2[0][0], {
        candidates: c2,
        sizes: j8
      }), Ht(`${_a}seat/background${r ? "-light.webp" : ".png"}`)];
    case "climate":
      return [
        Ht(`${_a}climate/background${r ? "-light.webp" : ".png"}`, { designWidth: 1920 }),
        di(`${_a}climate/overlay${r ? "-light.webp" : ".svg"}`),
        ...["foot", "face", "windshield"].map((o) => di(`${_a}climate/${o}.png`, { designWidth: 1920 }))
      ];
    case "surround":
      return [
        Ht(`${_a}surround/ground.png`, { designWidth: 610 }),
        ...["camera-front", "wheel-left-ground", "wheel-right-ground"].map((o) => di(`${_a}surround/${o}.png`))
      ];
    case "weather":
      return [Ht(r2[0][0], { candidates: r2, sizes: E8 })];
    case "apps":
      return [Ht("/hmi-assets/app-center/background@2x.png")];
    default:
      return [];
  }
}
const Ds = "/hmi-assets/apps-20261112/seat/", J4 = /* @__PURE__ */ new WeakMap(), i7 = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], D8 = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], s7 = () => Object.fromEntries(D8.map((c) => [c.key, { automatic: !1, level: 0 }]));
function T0({ name: c }) {
  return /* @__PURE__ */ i.jsx("img", { src: `${Ds}${c}.svg`, alt: "", draggable: "false" });
}
function c7({ settings: c, onClimate: r, onFeedback: o }) {
  const u = Bs(`${Ds}background.png`, `${Ds}background-light.webp`), d = Bs(`${Ds}seats-1724.png`, `${Ds}seats-light.webp`), [m, p] = R.useState(() => J4.get(c) || s7()), y = (x, z) => {
    p((T) => {
      const V = { ...T, [x.key]: { ...T[x.key], ...z } };
      return c && typeof c == "object" && J4.set(c, V), V;
    });
  }, g = (x) => {
    const z = !m[x.key].automatic;
    y(x, { automatic: z }), o == null || o(`${x.name}座椅自动通风${z ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, v = (x) => {
    const z = (m[x.key].level + 1) % 4;
    y(x, { level: z, automatic: !1 }), o == null || o(`${x.name}座椅通风：${z ? `${z}档` : "关闭"}。`);
  }, S = (x) => o == null ? void 0 : o(`已选择${x}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ i.jsx(Re, { className: "hmi-seat-background", src: u, alt: "", draggable: "false" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ i.jsx(
      Re,
      {
        src: d,
        candidates: d === c2[0][0] ? c2 : void 0,
        sizes: j8,
        alt: "",
        draggable: "false",
        fetchPriority: "high"
      }
    ) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: r, children: "空调" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => o == null ? void 0 : o("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => S("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: i7.map(([x, z], T) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + T * 112 },
        "aria-pressed": x === "ventilation",
        onClick: () => x === "ventilation" ? o == null ? void 0 : o("可独立调节四个座椅的通风或自动通风。") : S(z),
        children: [
          /* @__PURE__ */ i.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ i.jsx(T0, { name: x }) }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-seat-menu-label", children: z })
        ]
      },
      x
    )) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: D8.map((x) => /* @__PURE__ */ i.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${x.name}座椅通风`, style: { left: x.x, top: x.y }, children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${x.name}座椅自动通风`, "aria-pressed": m[x.key].automatic, onClick: () => g(x), children: /* @__PURE__ */ i.jsx(T0, { name: "auto" }) }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: "hmi-seat-level",
          "aria-label": `${x.name}座椅通风档位`,
          "aria-pressed": m[x.key].level > 0 && !m[x.key].automatic,
          "aria-description": m[x.key].automatic ? "自动模式，点击切换手动档位" : m[x.key].level ? `${m[x.key].level}档，点击切换下一档` : "关闭，点击开启1档",
          title: `${x.name}通风${m[x.key].automatic ? "：自动" : m[x.key].level ? `：${m[x.key].level}档` : "：关闭"}`,
          onClick: () => v(x),
          children: /* @__PURE__ */ i.jsx(T0, { name: `fan-${m[x.key].automatic ? 0 : m[x.key].level}` })
        }
      )
    ] }, x.key)) })
  ] });
}
const mi = "/hmi-assets/apps-20261112/climate/", W4 = [18, 109.5, 201, 292.25, 384], t2 = ({ name: c, className: r = "" }) => /* @__PURE__ */ i.jsx("img", { className: r, src: `${mi}${c}.svg`, alt: "", draggable: "false" });
function r7({ store: c, snapshot: r, onSeat: o, onFeedback: u }) {
  const d = Bs(`${mi}background.png`, `${mi}background-light.webp`), m = Bs(`${mi}overlay.svg`, `${mi}overlay-light.webp`), [p, y] = R.useState(!0), [g, v] = R.useState(3), [S, x] = R.useState({ left: !1, right: !1 }), [z, T] = R.useState(!1), [V, F] = R.useState(!1), [X, H] = R.useState(null), { values: _, session: ee } = r;
  R.useEffect(() => {
    X && ee.temperature !== (X === "cool" ? 16 : 30) && H(null);
  }, [ee.temperature, X]);
  const le = (U) => u == null ? void 0 : u(U), K = () => {
    y((U) => !U), le(`空调${p ? "已关闭" : "已开启"}；温度保持 ${ee.temperature.toFixed(1)}°。`);
  }, he = (U) => {
    const J = Math.max(1, Math.min(5, Number(U)));
    v(J), y(!0), x({ left: !1, right: !1 }), H(null), le(`空调风量已调至 ${J} 档。`);
  }, P = (U) => {
    const J = !S[U];
    x((oe) => z ? { left: J, right: J } : { ...oe, [U]: J }), J && y(!0), H(null), le(`${U === "left" ? "主驾" : "副驾"}自动空调${J ? "已开启" : "已关闭"}。`);
  }, D = () => {
    const U = !z;
    T(U), U && x({ left: S.left, right: S.left }), le(`空调同步${U ? "已开启" : "已关闭"}。`);
  }, W = (U, J) => {
    c.toggle(U), le(`${J}${_[U] ? "已关闭" : "已开启"}。`);
  }, q = (U) => {
    const J = X === U ? null : U;
    H(J), J && (y(!0), v(5), x({ left: !1, right: !1 }), c.setSession("temperature", J === "cool" ? 16 : 30)), le(J ? `最大制${J === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, k = (U, J, oe, Ce, N) => /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: N },
      "aria-label": J,
      "aria-pressed": !!oe,
      onClick: Ce,
      children: /* @__PURE__ */ i.jsx(t2, { name: U })
    }
  );
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx(Re, { className: "hmi-climate-background", src: d, designWidth: 1920, alt: "", draggable: "false", fetchPriority: "high" }),
      ["foot", "face", "windshield"].map((U) => /* @__PURE__ */ i.jsx(Re, { className: "hmi-climate-airflow", style: { opacity: p ? 0.8 : 0 }, src: `${mi}${U}.png`, designWidth: 1920, alt: "", draggable: "false" }, U)),
      /* @__PURE__ */ i.jsx(Re, { className: "hmi-climate-overlay", src: m, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => le("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: o, children: "座椅" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => le("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => le("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ i.jsx(t2, { name: "vehicle" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ i.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ i.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ i.jsx(t2, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-climate-fan-fill", style: { width: p ? W4[g - 1] + 12 : 0 } }),
        W4.map((U, J) => /* @__PURE__ */ i.jsx("i", { className: p && J === g - 1 ? "is-current" : "", style: { left: U, visibility: p && J < g - 1 ? "hidden" : "visible" } }, J)),
        /* @__PURE__ */ i.jsx("input", { "aria-label": "空调风量", "aria-valuetext": p ? `${g}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: g, onChange: (U) => he(U.target.value) })
      ] }),
      /* @__PURE__ */ i.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: p ? g : 0 }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": z, onClick: D, children: "同步" }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": S.left, onClick: () => P("left"), children: "自动" }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          k("rear-defog", "后挡风除雾", _.climateRearDefog, () => W("climateRearDefog", "后挡风除雾"), 40),
          k("front-defog", "前挡风除雾", _.climateFrontDefog, () => W("climateFrontDefog", "前挡风除雾"), 138),
          k("recirc", "内循环", V, () => {
            F(!V), le(`内循环${V ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": p, "data-off": !p, onClick: K, children: /* @__PURE__ */ i.jsx(t2, { name: "power" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          k("maxcool", "最大制冷", X === "cool", () => q("cool"), 40),
          k("maxheat", "最大制热", X === "heat", () => q("heat"), 138),
          k("fragrance", "香氛开关", _.fragrancePower, () => W("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": S.right, onClick: () => P("right"), children: "自动" }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": z, onClick: D, children: "同步" })
      ] })
    ] })
  ] });
}
const u7 = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), o7 = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, I4 = {
  icons: u7,
  symbolMap: o7
};
function f7(c, r) {
  const o = Number.isFinite(c) && c > 0 ? c : 1, u = Number.isFinite(r) && r > 0 ? r : 1;
  return o * u > 4 ? 8 : 4;
}
const L8 = R.createContext({ scale: 1, pixelRatio: 1 });
function d2({ name: c, symbolId: r, className: o = "", ...u }) {
  var S;
  const { scale: d, pixelRatio: m } = R.useContext(L8), p = c || ((S = I4.symbolMap[r]) == null ? void 0 : S.name), y = I4.icons[p];
  if (!y) throw new Error(`Missing source App icon: ${c || r}`);
  const g = f7(d, m), v = y.variants[g];
  return /* @__PURE__ */ i.jsx(
    Re,
    {
      alt: "",
      draggable: "false",
      ...u,
      className: o,
      "data-hmi-app-icon": p,
      "data-icon-design-width": y.nativeSize[0],
      "data-icon-asset-scale": g,
      width: y.nativeSize[0],
      height: y.nativeSize[1],
      src: v.url,
      srcSet: P5([[v.url, v.size[0]]]),
      sizes: `${y.nativeSize[0] * d}px`
    }
  );
}
const d7 = [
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
function m7({ onOpenApp: c, onOpenSettings: r, onMap: o, onFeedback: u }) {
  const d = ([, m, p, y]) => {
    p === "app" ? c(y) : p === "settings" ? r(y) : p === "map" ? o() : u(`${m}服务待接入`);
  };
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-app-center",
      "aria-label": "应用中心",
      style: { backgroundImage: `url('${yi("/hmi-assets/app-center/background@2x.png")}')` },
      children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-app-center-grid", children: d7.map((m) => /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "hmi-app-center-item",
            onClick: () => d(m),
            children: [
              /* @__PURE__ */ i.jsx(d2, { name: `center-${m[0]}` }),
              /* @__PURE__ */ i.jsx("span", { children: m[1] })
            ]
          },
          m[0]
        )) }),
        /* @__PURE__ */ i.jsx("img", { className: "hmi-app-center-pagination", src: "/hmi-assets/app-center/pagination.svg", alt: "第1页", draggable: "false" })
      ]
    }
  );
}
const ws = (c) => `/hmi-assets/control-center/${c}.svg`, P4 = /* @__PURE__ */ new WeakMap(), h7 = [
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
], p7 = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function g7({ settings: c, scene: r, vehicle: o, onFeedback: u, onOpenSettings: d, onOpenApp: m, progress: p = 1 }) {
  const { values: y } = R.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, v] = R.useState(() => P4.get(c) || {
    "rear-screen": !1
  }), S = (X) => u == null ? void 0 : u(X), x = (X, H) => {
    const _ = { ...g, [X]: !g[X] };
    P4.set(c, _), v(_), S(`${H}：${_[X] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, z = (X, H) => {
    if (X === "lock")
      r.setState({ locked: !o.locked }), S(`车辆状态：${o.locked ? "已解锁" : "已锁定"}。`);
    else if (X === "charge")
      r.setState({ chargePort: !o.chargePort }), S(`充电口状态：${o.chargePort ? "关闭" : "打开"}。`);
    else if (X === "windows" || X === "child-lock" || X === "trunk")
      d == null || d("doors");
    else if (X === "seat")
      m == null || m("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes(X)) {
      const _ = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[X];
      c.toggle(_), S(`${H}：${y[_] ? "关闭" : "开启"}。`);
    } else X === "hud" ? d == null || d("display", "hud") : Object.prototype.hasOwnProperty.call(g, X) ? x(X, H) : S(`${H}：原稿未提供展开界面，待后续接入。`);
  }, T = (X) => X === "lock" ? o.locked : X === "charge" ? o.chargePort : X === "wireless" ? y.wirelessCharging : X === "fragrance" ? y.fragrancePower : X === "front-defog" ? y.climateFrontDefog : X === "rear-defog" ? y.climateRearDefog : Object.prototype.hasOwnProperty.call(g, X) ? g[X] : void 0, V = y.centerBrightness, F = 48 + 254 * V / 100;
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": p, children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(Re, { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-center-content", children: [
      h7.map(([X, H, _, ee, le]) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: _, top: ee },
          "aria-label": H,
          "aria-pressed": T(X),
          onClick: () => z(X, H),
          children: [
            /* @__PURE__ */ i.jsx("span", { children: H }),
            /* @__PURE__ */ i.jsx("img", { className: "hmi-control-tile-icon", src: ws(X), alt: "", draggable: "false" }),
            le && /* @__PURE__ */ i.jsx("img", { className: "hmi-control-tile-corner", src: ws("corner"), alt: "", draggable: "false" })
          ]
        },
        X
      )),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-phone",
          "aria-label": "手机互联",
          onClick: () => S("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ i.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ i.jsx(Re, { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ i.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-control-light-options", children: p7.map(([X, H, _, ee], le) => /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * le },
            "aria-label": H,
            "aria-pressed": o.lights.mode === X,
            onClick: () => r.setState({ lights: { mode: X } }),
            children: ee ? /* @__PURE__ */ i.jsx("img", { src: ws(ee), alt: "", draggable: "false" }) : _
          },
          X
        )) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ i.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ i.jsx("img", { src: ws("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ i.jsx("div", { style: { width: F }, children: /* @__PURE__ */ i.jsx("i", {}) }),
          /* @__PURE__ */ i.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${V}%`,
              min: "0",
              max: "100",
              step: "1",
              value: V,
              onChange: (X) => c.set("centerBrightness", Number(X.target.value))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-custom",
          "aria-label": "自定义快捷控制",
          onClick: () => S("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ i.jsx("img", { src: ws("custom"), alt: "", draggable: "false" }),
            /* @__PURE__ */ i.jsx("span", { children: "自定义" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-pagination", "aria-label": "快捷控制第1页，共2页", children: [
        /* @__PURE__ */ i.jsx("i", {}),
        /* @__PURE__ */ i.jsx("i", {})
      ] })
    ] })
  ] });
}
const v7 = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function y7(c) {
  const r = v7.map(([d, m, p, y, g]) => ({
    key: d,
    name: m,
    axis: p,
    radians: y * Math.PI / 180,
    frequency: g,
    position: 0,
    velocity: 0,
    target: 0,
    nodes: []
  }));
  function o(d) {
    const m = r.map((p) => Object.entries(d).map(([y, g]) => {
      const v = g.getObjectByName(y + "__" + p.name);
      if (!v) throw new Error("缺少车身活动部件 " + y + "__" + p.name);
      return p.key === "trunk" && v.attach(g.getObjectByName(y + "__TaillightsTrunk")), { node: v, closed: v.rotation[p.axis] };
    }));
    r.forEach((p, y) => {
      p.nodes = m[y];
      for (const { node: g, closed: v } of p.nodes) g.rotation[p.axis] = v + p.radians * p.position;
    });
  }
  o(c);
  let u = null;
  return {
    setGroups: o,
    setTargets(d) {
      for (const m of r) {
        let p = m.key === "chargePort" ? Number(d.chargePort) : d.doors[m.key];
        m.key === "trunk" && (p *= d.trunkHeight), p !== m.target && u === null && (u = performance.now()), m.target = p;
      }
    },
    advance(d) {
      if (u === null) return { changed: !1, moving: !1 };
      const m = Math.max(0, (d - u) / 1e3);
      let p = !1, y = !1;
      for (const g of r) {
        if (g.position === g.target && g.velocity === 0) continue;
        const v = J0(g.position, g.velocity, g.target, m, g.frequency);
        Math.abs(v.position - g.target) < 6e-4 && Math.abs(v.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = v.position, g.velocity = v.velocity, p = !0);
        for (const { node: S, closed: x } of g.nodes) S.rotation[g.axis] = x + g.radians * g.position;
        y = !0;
      }
      return u = p ? d : null, { changed: y, moving: p };
    }
  };
}
let b7 = 1;
const gt = (c) => JSON.parse(JSON.stringify(c)), i2 = (c, r, o) => Math.max(r, Math.min(o, c)), x7 = () => ({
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
}), M8 = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function Y0(c, r, o = "") {
  var u;
  for (const [d, m] of Object.entries(r || {})) {
    if (!Object.prototype.hasOwnProperty.call(c, d)) continue;
    const p = o ? `${o}.${d}` : d;
    c[d] && typeof c[d] == "object" && !Array.isArray(c[d]) ? Y0(c[d], m, p) : typeof c[d] == "number" && Number.isFinite(m) ? c[d] = i2(m, 0, 1) : (typeof c[d] == "boolean" && typeof m == "boolean" || typeof c[d] == "string" && ((u = M8[p]) != null && u.includes(m))) && (c[d] = m);
  }
}
function e8(c, r) {
  if (!(r != null && r.lights)) return;
  const o = c.lights;
  if (Object.prototype.hasOwnProperty.call(r.lights, "mode") && M8["lights.mode"].includes(r.lights.mode)) {
    if (o.mode === "auto") return;
    o.lowBeam = o.mode === "lowBeam", o.position = o.mode === "position", o.highBeam = !1;
  } else o.mode !== "auto" && (Object.prototype.hasOwnProperty.call(r.lights, "lowBeam") || Object.prototype.hasOwnProperty.call(r.lights, "position")) && (o.mode = o.lowBeam ? "lowBeam" : o.position ? "position" : "off");
}
class t8 {
  constructor({ initialState: r, invalidate: o = null } = {}) {
    this.id = `hmi-vehicle-scene-${b7++}`, this.state = x7(), Y0(this.state, r), e8(this.state, r), this.environment = {
      sky: null,
      ground: null,
      reflections: null,
      exposure: 1,
      shadows: { enabled: !0, dynamic: !0 }
    }, this.pointerState = { dragging: !1, x: 0, y: 0, deltaX: 0, deltaY: 0, orbit: { yaw: 0, pitch: 0 } }, this.adapter = null, this.frame = null, this.listeners = /* @__PURE__ */ new Set(), this.disposed = !1, this.invalidate = o, this.lastViewport = null, this.lastCamera = null;
  }
  /**
   * Optional real-renderer hooks:
   * initialize(snapshot), setVehicleState(state), setEnvironment(environment),
   * resize(viewport), setCamera(composition), setPointer(pointer), render(frame),
   * dispose(). Adapter owns a persistent model, not one model per layout.
   */
  connect(r) {
    var o, u, d, m, p, y, g, v, S, x;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return r === this.adapter ? () => {
    } : ((u = (o = this.adapter) == null ? void 0 : o.dispose) == null || u.call(o), this.adapter = r || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((m = (d = this.adapter).initialize) == null || m.call(d, this.getSnapshot()), (y = (p = this.adapter).setVehicleState) == null || y.call(p, gt(this.state)), (v = (g = this.adapter).setEnvironment) == null || v.call(g, gt(this.environment)), (x = (S = this.adapter).setPointer) == null || x.call(S, gt(this.pointerState)), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var z, T;
      this.adapter === r && ((T = (z = this.adapter) == null ? void 0 : z.dispose) == null || T.call(z), this.adapter = null, this.notify());
    });
  }
  updateFrame(r) {
    var m, p, y, g, v, S, x;
    if (this.disposed) return;
    this.frame = gt(r);
    const o = (m = r.panes) == null ? void 0 : m.vehicle, u = o ? JSON.stringify(o) : null;
    o && u !== this.lastViewport && ((y = (p = this.adapter) == null ? void 0 : p.resize) == null || y.call(p, gt(o)), this.lastViewport = u);
    const d = r.camera ? JSON.stringify(r.camera) : null;
    r.camera && d !== this.lastCamera && ((v = (g = this.adapter) == null ? void 0 : g.setCamera) == null || v.call(g, gt(r.camera)), this.lastCamera = d), (x = (S = this.adapter) == null ? void 0 : S.render) == null || x.call(S, gt(r));
  }
  setState(r) {
    var o, u;
    if (!this.disposed)
      return Y0(this.state, r), e8(this.state, r), (u = (o = this.adapter) == null ? void 0 : o.setVehicleState) == null || u.call(o, gt(this.state)), this.notify(), this.requestRender(), gt(this.state);
  }
  setEnvironment(r = {}) {
    var u, d;
    if (this.disposed) return;
    const o = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const m of o)
      !Object.prototype.hasOwnProperty.call(r, m) || r[m] === void 0 || (m === "shadows" && r.shadows && typeof r.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...gt(r.shadows) } : this.environment[m] = gt(r[m]));
    (d = (u = this.adapter) == null ? void 0 : u.setEnvironment) == null || d.call(u, gt(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: r, x: o = this.pointerState.x, y: u = this.pointerState.y } = {}) {
    var y, g;
    if (this.disposed) return;
    const d = this.pointerState, m = i2(Number.isFinite(o) ? o : d.x, -1, 1), p = i2(Number.isFinite(u) ? u : d.y, -1, 1);
    return d.deltaX = r === "move" && d.dragging ? m - d.x : 0, d.deltaY = r === "move" && d.dragging ? p - d.y : 0, r === "start" && (d.dragging = !0), (r === "end" || r === "cancel") && (d.dragging = !1), d.x = m, d.y = p, d.orbit.yaw += d.deltaX, d.orbit.pitch = i2(d.orbit.pitch + d.deltaY, -1, 1), (g = (y = this.adapter) == null ? void 0 : y.setPointer) == null || g.call(y, gt(d)), this.requestRender(), gt(d);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(r) {
    this.invalidate = r;
  }
  requestRender() {
    var r, o;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((o = (r = this.adapter) == null ? void 0 : r.render) == null || o.call(r, gt(this.frame))));
  }
  getSnapshot() {
    return {
      id: this.id,
      status: this.disposed ? "disposed" : this.adapter ? "connected" : "awaiting-vehicle-assets",
      state: gt(this.state),
      environment: gt(this.environment),
      pointer: gt(this.pointerState),
      frame: this.frame ? gt(this.frame) : null
    };
  }
  subscribe(r) {
    return this.listeners.add(r), r(this.getSnapshot()), () => this.listeners.delete(r);
  }
  notify() {
    for (const r of this.listeners) r(this.getSnapshot());
  }
  dispose() {
    var r, o;
    this.disposed || (this.disposed = !0, (o = (r = this.adapter) == null ? void 0 : r.dispose) == null || o.call(r), this.adapter = null, this.notify(), this.listeners.clear(), this.invalidate = null);
  }
}
const gi = "/hmi-assets/", a8 = {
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
function u2({ name: c, className: r = "" }) {
  const o = `hmi-source-icon ${r}`;
  return c === "pause" ? /* @__PURE__ */ i.jsx("img", { draggable: "false", className: o, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ i.jsx(d2, { symbolId: a8[c], className: o }) : /* @__PURE__ */ i.jsx("img", { draggable: "false", className: o, "data-chrome-icon": c, src: `${gi}icons/${a8[c]}.svg`, alt: "" });
}
function Ra({ name: c, label: r, x: o, y: u, size: d, onClick: m, children: p, ...y }) {
  return /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: o, top: u, width: d, height: d }, "aria-label": r, onClick: m, ...y, children: p || /* @__PURE__ */ i.jsx(u2, { name: c }) });
}
function C7({ playing: c = !1, onTogglePlay: r, muted: o = !1, onVolume: u, track: d, progress: m = 55, onNext: p, temperature: y = 23, onTemperatureChange: g, onHome: v, onMap: S, onMedia: x, onSurround: z, onWeather: T, onVehicle: V, onSeat: F, onClimate: X, onApps: H, onArtworkIntent: _ }) {
  const ee = Number.isFinite(Number(y)) ? Number(y) : 23, le = (d == null ? void 0 : d.id) === 0 ? `${d.image}?size=dock` : (d == null ? void 0 : d.image) || `${gi}bitmaps/album-current.png`, K = (q) => g == null ? void 0 : g(Math.min(30, Math.max(16, ee + q))), he = R.useRef(), P = () => clearTimeout(he.current);
  R.useEffect(() => P, []);
  const D = (q) => ({
    onPointerEnter: (k) => {
      k.pointerType === "mouse" && (P(), he.current = setTimeout(() => _ == null ? void 0 : _(q, "low"), 100));
    },
    onPointerLeave: P,
    onPointerDown: () => {
      P(), _ == null || _(q, "high");
    }
  }), W = [
    ["vehicle", "车辆控制", V],
    ["map", "地图", S],
    ["surround", "全景影像", z],
    ["music", "QQ音乐", x],
    ["weather", "天气", T],
    ["apps", "更多应用", H]
  ];
  return /* @__PURE__ */ i.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ i.jsx(Ra, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: v }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-cover-button", ...D("music"), onClick: x, "aria-label": "打开音乐", children: /* @__PURE__ */ i.jsx(Re, { src: le, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-track", ...D("music"), onClick: x, children: d != null && d.id ? d.title : "The Clouds In …" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(m), children: [
        /* @__PURE__ */ i.jsx("span", { style: { width: `${m}%` } }),
        /* @__PURE__ */ i.jsx("i", { style: { left: `calc(${m}% - 4px)` } })
      ] }),
      /* @__PURE__ */ i.jsx(Ra, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: r, "aria-pressed": c, children: /* @__PURE__ */ i.jsx(u2, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ i.jsx(Ra, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: p })
    ] }),
    W.map(([q, k, U], J) => /* @__PURE__ */ i.jsx(
      Ra,
      {
        name: q,
        label: k,
        x: 652 + J * 116,
        y: 22,
        size: 56,
        onClick: U,
        ...D(q)
      },
      q
    )),
    /* @__PURE__ */ i.jsx(Ra, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => K(-0.5), children: /* @__PURE__ */ i.jsx(u2, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${ee.toFixed(1)}度，点击打开空调界面`, onClick: X, ...D("climate"), children: /* @__PURE__ */ i.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: ee.toFixed(1) }) }),
    /* @__PURE__ */ i.jsx(Ra, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => K(0.5) }),
    /* @__PURE__ */ i.jsx(Ra, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: F, ...D("seat") }),
    /* @__PURE__ */ i.jsx(Ra, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": o, onClick: u })
  ] });
}
function w7({ singleWeight: c = 1, wirelessEnabled: r = !0, darkArtwork: o = !1, onSwitch: u, onFeedback: d }) {
  const m = Math.max(0, Math.min(1, c)), p = m < 0.01, y = m < 0.99, g = (v, S, x, z = 1) => /* @__PURE__ */ i.jsx("div", { className: "hmi-status-icon", style: { left: S, opacity: z }, role: "img", "aria-label": x, "aria-hidden": z < 0.01, children: /* @__PURE__ */ i.jsx(u2, { name: v }) }, v);
  return /* @__PURE__ */ i.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": o, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-status-home", style: { opacity: m, pointerEvents: p ? "none" : "auto" }, inert: p, "aria-hidden": p, children: [
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => d == null ? void 0 : d("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ i.jsx("img", { src: `${gi}icons/login-avatar.svg`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ i.jsx(Ra, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => d == null ? void 0 : d("暂无新消息") }),
      /* @__PURE__ */ i.jsx(Ra, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: u }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => d == null ? void 0 : d("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * m, r ? "无线充电" : "无线充电已关闭", r ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", m),
    g("wifi", 1393 + 80 * m, "无线网络已连接"),
    g("signal", 1481 + 80 * m, "5G信号"),
    g("battery", 1569 + 80 * m, "电量"),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * m, width: 51 }, children: "50%" }),
    /* @__PURE__ */ i.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * m, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - m, pointerEvents: m > 0.99 ? "none" : "auto" }, tabIndex: m > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": m > 0.99, onClick: () => d == null ? void 0 : d("账户服务待接入"), children: y && /* @__PURE__ */ i.jsx(
      "img",
      {
        src: `${gi}bitmaps/profile-160.webp`,
        srcSet: `${gi}bitmaps/profile-160.webp 160w, ${gi}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const T8 = "/hmi-assets/", S7 = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, A7 = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function Ss({ name: c, className: r = "" }) {
  const o = `hmi-media-icon ${r}`;
  return c === "pause" ? /* @__PURE__ */ i.jsx("img", { className: o, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ i.jsx(d2, { name: "media-qq-music", className: o }) : /* @__PURE__ */ i.jsx("img", { className: o, src: `${T8}icons/${S7[c]}.svg`, alt: "", draggable: "false" });
}
function j7({ playing: c = !1, onTogglePlay: r, onSelectTrack: o, trackIndex: u = 0, onExpand: d, onFeedback: m }) {
  const [p, y] = R.useState("推荐"), g = Math.max(0, Math.min(Pt.length - 1, u)), v = Pt[g], S = (T) => {
    o == null || o(T), m == null || m("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, x = (T) => {
    y(T), T !== "推荐" && (m == null || m(`已选择「${T}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, z = () => {
    r == null || r();
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-source", onClick: d, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ i.jsx(Ss, { name: "qq" }),
        /* @__PURE__ */ i.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ i.jsx(Ss, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((T, V) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: `hmi-media-tab${p === T ? " is-active" : ""}`,
          style: { left: [298, 394, 490][V], width: V === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": p === T,
          "aria-controls": "hmi-music-library",
          onClick: () => x(T),
          children: T
        },
        T
      )) })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${p}歌单`, tabIndex: 0, children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => S(1), children: [
        /* @__PURE__ */ i.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ i.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => S(2), children: [
        /* @__PURE__ */ i.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ i.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => S(3), children: [
        /* @__PURE__ */ i.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ i.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ i.jsx(Ss, { name: "play" }) })
      ] }),
      /* @__PURE__ */ i.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-media-albums", children: A7.map((T, V) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => S(V + 1),
          "aria-label": `选择歌单：${T.title.replace(`
`, " ")}`,
          "aria-pressed": g === V + 1,
          children: [
            /* @__PURE__ */ i.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ i.jsx(Re, { src: `${T8}bitmaps/${T.image}`, alt: "", draggable: "false", style: { left: T.rect[0], top: T.rect[1], width: T.rect[2], height: T.rect[3] } }) }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-media-album-title", children: T.title })
          ]
        },
        T.image
      )) })
    ] }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ i.jsx(Re, { className: "hmi-media-current-cover", src: v.id === 0 ? `${v.image}?size=dock` : v.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ i.jsx("strong", { children: v.title.replace(`
`, " ") }),
        /* @__PURE__ */ i.jsx("span", { children: v.artist })
      ] }),
      /* @__PURE__ */ i.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: z, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ i.jsx(Ss, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ i.jsx("button", { className: "hmi-media-next", onClick: () => S((g + 1) % Pt.length), "aria-label": "下一首", children: /* @__PURE__ */ i.jsx(Ss, { name: "next" }) })
    ] })
  ] });
}
const Oe = (c = 408, r = 128, o, u) => ({
  position: "absolute",
  left: c - 408,
  top: `calc(${r}px - var(--hmi-settings-origin-y, 128px))`,
  width: o,
  height: u
}), E7 = (c, r) => c != null && c.startsWith("/") ? c : `/hmi-assets/settings/${r ? "common/" : ""}icons/${c}.svg`, I0 = R.createContext(!1);
function xi(c, r) {
  return R.useContext(I0) && r ? r : c;
}
function Zt({ name: c, common: r = !1, ...o }) {
  return /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: E7(c, r), alt: "", draggable: "false", ...o });
}
function k8({ src: c, lightSrc: r, x: o, y: u, width: d, height: m, style: p, ...y }) {
  const g = xi(c, r);
  return /* @__PURE__ */ i.jsx(Re, { alt: "", draggable: "false", src: g, style: { ...Oe(o, u, d, m), ...p }, ...y });
}
function wi({ x: c = 408, y: r, width: o = 1448, height: u, radius: d = 32, style: m, children: p, ...y }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-detail-card", style: { ...Oe(c, r, o, u), borderRadius: d, ...m }, ...y, children: p });
}
function Nt({ x: c = 440, y: r, width: o, height: u, size: d = 24, lineHeight: m = 36, weight: p = 400, color: y, children: g, style: v, as: S = "p", ...x }) {
  return /* @__PURE__ */ i.jsx(S, { className: "hmi-detail-text", style: { ...Oe(c, r, o, u), fontSize: d, lineHeight: `${m}px`, fontWeight: p, color: y, ...v }, ...x, children: g });
}
function ze({ x: c = 440, y: r, info: o = !0, children: u, style: d }) {
  return /* @__PURE__ */ i.jsxs("h3", { className: "hmi-setting-title", style: { ...Oe(c, r), ...d }, children: [
    u,
    o && /* @__PURE__ */ i.jsx(Zt, { name: "info" })
  ] });
}
function P0({ name: c, src: r, label: o }) {
  const u = xi(`/hmi-assets/settings/cars/${c}.webp`, `/hmi-assets/settings/cars/${c}-light.webp`);
  return /* @__PURE__ */ i.jsx(
    Re,
    {
      className: "hmi-settings-car-art",
      src: r ?? u,
      designWidth: r ? void 0 : 1448,
      alt: o,
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function yt({ title: c, y: r, height: o, children: u }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(Nt, { as: "h2", x: 408, y: r, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: c }),
    /* @__PURE__ */ i.jsx(wi, { y: r + 60, height: o, children: u })
  ] });
}
function et({ x: c = 440, y: r, width: o = 1384, style: u }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-divider", style: { ...Oe(c, r - 0.5, o, 1), ...u } });
}
function Je({ x: c = 440, y: r, width: o = 1384, value: u, onChange: d, children: m, label: p, description: y, icon: g, disabled: v = !1, style: S }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${y ? "has-description" : ""}`, style: { ...Oe(c, r, o, 128), ...S }, children: [
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": p || m, "aria-checked": !!u, disabled: v, onClick: () => d(!u), children: /* @__PURE__ */ i.jsx("span", {}) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        g && /* @__PURE__ */ i.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ i.jsx(Zt, { name: typeof g == "string" ? g : "wiper-row" }) }),
        m
      ] }),
      y && /* @__PURE__ */ i.jsx("p", { children: y })
    ] })
  ] });
}
function Lt({ x: c = 440, y: r, width: o = 1384, height: u = 80, items: d, value: m, onChange: p, label: y, disabled: g = !1, style: v }) {
  const S = d.map((x, z) => typeof x == "string" ? { value: z, label: x } : x);
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": y, style: { ...Oe(c, r, o, u), ...v }, children: S.map((x) => /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-label": x.ariaLabel || void 0, disabled: g || x.disabled, "aria-pressed": m === x.value, onClick: () => p(x.value), children: [
    x.icon && /* @__PURE__ */ i.jsx(Zt, { name: x.icon, common: x.common ?? !0 }),
    /* @__PURE__ */ i.jsx("span", { children: x.label })
  ] }, x.value)) });
}
function D7({ x: c = 440, y: r, width: o = 676, value: u, onChange: d, label: m, min: p = 0, max: y = 100, step: g = 1, minLabel: v = "小", maxLabel: S = "大", suffix: x = "", hideValue: z = !1, disabled: T = !1, style: V, thumbWidth: F = 145 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ...Oe(c, r, o, 80), "--hmi-detail-thumb-width": `${F}px`, ...V }, children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-min", children: v }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-max", children: S }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", style: { left: (o - F) / 2, width: F }, children: z ? "" : `${u}${x}` }),
    /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": m, "aria-valuetext": z ? void 0 : `${u}${x}`, min: p, max: y, step: g, disabled: T, value: u, onChange: (X) => d(Number(X.target.value)) })
  ] });
}
function Jl({ x: c = 440, y: r, width: o = 320, height: u = 80, children: d, label: m, icon: p, common: y = !1, corner: g = !1, onClick: v, disabled: S = !1, style: x }) {
  return /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": m || (typeof d == "string" ? d : void 0), disabled: S, style: { ...Oe(c, r, o, u), ...x }, onClick: v, children: [
    p && /* @__PURE__ */ i.jsx(Zt, { name: p, common: y }),
    /* @__PURE__ */ i.jsx("span", { children: d }),
    g && /* @__PURE__ */ i.jsx(Zt, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const L7 = "/hmi-assets/settings/icons/info.svg", M7 = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function T7(c, r) {
  return c.enabledWhen ? (Array.isArray(c.enabledWhen) ? c.enabledWhen : [c.enabledWhen]).every((u) => r[u.key] === u.value) : !0;
}
function k7({ control: c, values: r, session: o, store: u, onFeedback: d }) {
  var X, H;
  const { type: m, key: p, label: y } = c, g = T7(c, r), v = c.sessionKey ? o[c.sessionKey] : r[p], S = ((X = c.descriptionLabels) == null ? void 0 : X[String(v)]) ?? c.description, x = c.icon || M7[p], z = ((H = c.valueLabels) == null ? void 0 : H[String(v)]) ?? c.value ?? (typeof v == "boolean" ? v ? "已开启" : "已关闭" : v) ?? "—", T = (_) => {
    c.sessionKey ? u.setSession(c.sessionKey, _) : u.set(p, _), c.feedback && d(c.feedback);
  }, V = (c.options || []).map((_) => typeof _ == "object" ? _ : { value: _, label: String(_) }), F = () => {
    c.command && u.command(c.command), d(c.feedback || `${y}：相关服务待接入。`);
  };
  return /* @__PURE__ */ i.jsx("div", { className: `hmi-framework-control hmi-framework-control--${m}`, "data-setting": p, children: m === "toggle" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: "hmi-setting-toggle",
        role: "switch",
        "aria-label": y,
        "aria-checked": !!v,
        disabled: !g,
        onClick: () => T(!v),
        children: /* @__PURE__ */ i.jsx("span", {})
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ i.jsx("span", { children: y }),
      S && /* @__PURE__ */ i.jsx("p", { children: S })
    ] })
  ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    (m !== "action" || c.buttonLabel && c.buttonLabel !== y) && /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-label", children: [
      x && /* @__PURE__ */ i.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${x}.svg`, alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: y }),
      c.info && /* @__PURE__ */ i.jsx("img", { src: L7, alt: "" })
    ] }),
    S && /* @__PURE__ */ i.jsx("p", { className: "hmi-framework-description", children: S }),
    m === "segments" && /* @__PURE__ */ i.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": y, children: V.map((_) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        disabled: !g,
        "aria-pressed": v === _.value,
        onClick: () => T(_.value),
        children: _.label
      },
      String(_.value)
    )) }),
    m === "range" && /* @__PURE__ */ i.jsxs("div", { className: `hmi-framework-range${c.key === "ambientHuePosition" ? " is-color" : ""}`, children: [
      /* @__PURE__ */ i.jsx("span", { children: c.minLabel ?? c.min ?? 0 }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "range",
          "aria-label": y,
          "aria-valuetext": `${v}${c.unit || ""}`,
          disabled: !g,
          min: c.min ?? 0,
          max: c.max ?? 100,
          step: c.step ?? 1,
          value: v,
          onChange: (_) => T(Number(_.target.value))
        }
      ),
      /* @__PURE__ */ i.jsx("span", { children: c.maxLabel ?? c.max ?? 100 }),
      !c.hideValue && /* @__PURE__ */ i.jsxs("output", { "aria-hidden": "true", children: [
        v,
        c.unit || ""
      ] })
    ] }),
    m === "action" && /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: "hmi-framework-action",
        disabled: !g,
        onClick: F,
        children: c.buttonLabel || y
      }
    ),
    m === "status" && /* @__PURE__ */ i.jsx("output", { className: "hmi-framework-value", children: z })
  ] }) });
}
function B7({ page: c, snapshot: r, store: o, onFeedback: u }) {
  return c ? c.pending ? /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-framework", children: /* @__PURE__ */ i.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ i.jsx("h2", { children: c.title }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-card hmi-framework-empty", children: [
      /* @__PURE__ */ i.jsx("h3", { children: "暂无可用内容" }),
      /* @__PURE__ */ i.jsx("p", { children: "此页面将在后续完善。" })
    ] })
  ] }) }) : /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-framework", "data-framework-page": c.sourceId, children: c.sections.map((d, m) => /* @__PURE__ */ i.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ i.jsx("h2", { children: d.title }),
    d.description && /* @__PURE__ */ i.jsx("p", { className: "hmi-framework-description", children: d.description }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-framework-card", children: d.controls.map((p, y) => /* @__PURE__ */ i.jsx(
      k7,
      {
        control: p,
        values: r.values,
        session: r.session,
        store: o,
        onFeedback: u
      },
      `${p.key || p.label}-${p.type}-${y}`
    )) })
  ] }, `${d.title}-${m}`)) }) : null;
}
const Cn = [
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
], z7 = {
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
}, N7 = {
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
}, Q0 = "var(--hmi-text-secondary)", Oa = (c, r) => (o) => c.set(r, o), nt = (c, r, o) => ({ value: c, label: r, ...o ? { icon: o } : {} }), _7 = /* @__PURE__ */ i.jsx(Zt, { name: "info", className: "hmi-le-row-info" });
function Ci({ y: c, title: r, field: o, snapshot: u, store: d, withInfo: m = !1, ...p }) {
  return /* @__PURE__ */ i.jsxs(Je, { y: c - 8, value: u.values[o], onChange: Oa(d, o), label: r, ...p, children: [
    r,
    m && _7
  ] });
}
function zs({ y: c, children: r, ...o }) {
  return /* @__PURE__ */ i.jsx(Nt, { y: c, size: 20, lineHeight: 30, color: Q0, ...o, children: r });
}
function R7({ snapshot: c, store: r }) {
  const o = c.values;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(yt, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ i.jsx(ze, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 398, width: 1030, label: "车外灯光", value: o.exteriorLightMode, onChange: Oa(r, "exteriorLightMode"), items: [
      nt("off", "关闭"),
      { ...nt("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...nt("position", "", "position-light"), ariaLabel: "位置灯" },
      nt("auto", "自动")
    ] }),
    /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: Oe(1502, 398, 322, 80), "aria-pressed": o.rearFogLight, onClick: () => r.set("rearFogLight", !o.rearFogLight), children: [
      /* @__PURE__ */ i.jsx(Zt, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ i.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ i.jsx(et, { y: 534 }),
    /* @__PURE__ */ i.jsx(Zt, { common: !0, name: "headlight-height", style: Oe(440, 590, 48, 48) }),
    /* @__PURE__ */ i.jsx(ze, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 662, label: "前照明灯高度调节", value: o.headlightHeight, onChange: Oa(r, "headlightHeight"), items: [
      nt("lowest", "最低"),
      nt("low", "低"),
      nt("middle", "中"),
      nt("high", "高"),
      nt("highest", "最高")
    ] }),
    /* @__PURE__ */ i.jsx(et, { y: 798 }),
    /* @__PURE__ */ i.jsx(Je, { y: 854, value: o.intelligentHighBeam, onChange: Oa(r, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ i.jsx(Je, { y: 1014, value: o.rearPositionWithDrl, onChange: Oa(r, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ i.jsx(yt, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1388, label: "伴我回家", value: o.followMeHome, onChange: Oa(r, "followMeHome"), items: [nt("off", "关闭"), nt("15", "15s"), nt("30", "30s"), nt("60", "60s")] }),
    /* @__PURE__ */ i.jsx(zs, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ i.jsx(et, { y: 1570 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1692, label: "迎送宾灯光", value: o.welcomeLighting, onChange: Oa(r, "welcomeLighting"), items: [nt("off", "关闭"), nt("cheerful", "欢快"), nt("comfort", "舒适"), nt("free", "自由")] }),
    /* @__PURE__ */ i.jsx(et, { y: 1828 }),
    /* @__PURE__ */ i.jsx(Ci, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: c, store: r }),
    /* @__PURE__ */ i.jsx(Ci, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: c, store: r })
  ] });
}
function O7({ snapshot: c, store: r }) {
  const o = xi("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), u = c.values;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-mask-x", style: Oe(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ i.jsx(Re, { src: o, alt: "", draggable: "false", fetchPriority: "high" }) }) }) }) }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: Oe(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": u.ambientEnabled, onClick: () => r.set("ambientEnabled", !u.ambientEnabled), children: /* @__PURE__ */ i.jsx(Zt, { common: !0, name: "close" }) }),
    /* @__PURE__ */ i.jsx(wi, { y: 702, height: 468 }),
    /* @__PURE__ */ i.jsx(ze, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 800, width: 676, label: "氛围灯模式", value: u.ambientMode, onChange: Oa(r, "ambientMode"), disabled: !u.ambientEnabled, items: [nt("static", "静态"), nt("music", "音乐律动")] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-brightness", style: Oe(1148, 800, 676, 80), children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * u.ambientBrightness) } }),
      /* @__PURE__ */ i.jsx(Zt, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: u.ambientBrightness, disabled: !u.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (d) => r.set("ambientBrightness", Number(d.target.value)) })
    ] }),
    /* @__PURE__ */ i.jsx(et, { y: 936 }),
    /* @__PURE__ */ i.jsx(ze, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1058, width: 676, label: "氛围灯颜色模式", value: u.ambientColorMode, onChange: Oa(r, "ambientColorMode"), disabled: !u.ambientEnabled, items: [nt("single", "单色"), nt("multiple", "多色")] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-hue", style: Oe(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * u.ambientHuePosition } }),
      /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: u.ambientHuePosition, disabled: !u.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (d) => r.set("ambientHuePosition", Number(d.target.value)) })
    ] })
  ] });
}
function U7({ snapshot: c, store: r, discharge: o }) {
  const u = o ? "dischargeLimit" : "chargeLimit", d = c.values[u], m = o ? 93 + (d - 15) * 6.68 : 627 + (d - 92) * 6.68;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: `hmi-le-energy-bar ${o ? "is-discharge" : ""}`, style: Oe(468, 900, 676, 80), children: /* @__PURE__ */ i.jsx("div", {}) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-ticks", style: Oe(o ? 524 : 842, 988, o ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: o ? 71 : 51 }, (p, y) => /* @__PURE__ */ i.jsx("i", { style: { left: y * 6, height: y === 0 || y === (o ? 70 : 30) || y === 50 && !o ? 16 : 8 } }, y)) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-limit-marker", style: Oe(468 + Math.min(674, Math.max(2, m)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsxs(Nt, { x: 468 + Math.min(674, Math.max(2, m)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      d,
      "%"
    ] }),
    /* @__PURE__ */ i.jsx("input", { className: "hmi-le-limit-input", style: Oe(468, 876, 676, 128), "aria-label": o ? "放电电量限值" : "充电限值", "aria-valuetext": `${d}%`, type: "range", min: "0", max: "100", step: "1", value: d, onChange: (p) => r.set(u, Number(p.target.value)) }),
    !o && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(zs, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ i.jsx(zs, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function B8({ snapshot: c, store: r, onFeedback: o, discharge: u = !1 }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(wi, { y: 232, height: u ? 832 : 866, children: /* @__PURE__ */ i.jsx(P0, { name: u ? "discharge" : "charge", label: u ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cltc", style: Oe(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 440, size: 28, lineHeight: 42, color: Q0, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ i.jsxs(Jl, { x: 468, y: 522, width: 321, onClick: () => o == null ? void 0 : o(`当前仅为原型${u ? "放" : "充"}电会话状态；未连接车辆${u ? "放" : "充"}电设备。`), children: [
      "停止",
      u ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ i.jsx(et, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ i.jsx(ze, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 760, size: 28, lineHeight: 42, color: Q0, children: u ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ i.jsx(U7, { snapshot: c, store: r, discharge: u })
  ] });
}
function q7({ snapshot: c, store: r, onFeedback: o }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(B8, { snapshot: c, store: r, onFeedback: o }),
    /* @__PURE__ */ i.jsx(wi, { y: 1154, height: 1024 }),
    /* @__PURE__ */ i.jsx(Ci, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: c, store: r }),
    /* @__PURE__ */ i.jsx(Jl, { y: 1314, width: 321, corner: !0, disabled: !c.values.scheduledCharging, onClick: () => o == null ? void 0 : o("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ i.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ i.jsx("span", { children: "每天" }),
      /* @__PURE__ */ i.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ i.jsx(et, { y: 1450 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ i.jsx(Jl, { y: 1572, width: 321, onClick: () => o == null ? void 0 : o("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ i.jsx(zs, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ i.jsx(Ci, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: c, store: r, withInfo: !0 }),
    /* @__PURE__ */ i.jsx(et, { y: 1898 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ i.jsx(D7, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: c.values.chargeCurrentLimit, onChange: Oa(r, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ i.jsx(zs, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function H7({ snapshot: c, store: r, onFeedback: o }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(B8, { snapshot: c, store: r, onFeedback: o, discharge: !0 }),
    /* @__PURE__ */ i.jsx(wi, { y: 1120, height: 320 }),
    /* @__PURE__ */ i.jsx(Ci, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: c, store: r, withInfo: !0 }),
    /* @__PURE__ */ i.jsx(Ci, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: c, store: r, withInfo: !0 })
  ] });
}
const Z7 = {
  "lights/exterior": { Component: R7, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: O7, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: q7, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: H7, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, G7 = `// Coordinates are on the full driving-mode card, including its empty right side.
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
`, Y7 = `// UVs are registered to the entire Sketch card, including its empty right side.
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
`, Q7 = `precision highp float;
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
`, V7 = ["sport", "eco", "comfort", "performance", "snow"], X7 = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, $7 = Q7.replace("#include FLOW", G7).replace("#include ATMOSPHERE", Y7);
function F7(c) {
  const r = document.createElement("canvas");
  r.width = 1040, r.height = 500;
  const o = r.getContext("2d");
  o.fillStyle = "#f00", o.fillRect(0, 0, r.width, r.height);
  const u = [0, 5, 1, 3, 4][c];
  o.setTransform(r.width / 1300, 0, 0, r.height / 624 * 270 / 218, 0, 198 * r.height / 624), o.fillStyle = "black", o.strokeStyle = "black", o.lineWidth = 4, o.lineJoin = "round", o.filter = "blur(1.2px)";
  const d = new Path2D(`M142 142 Q164 127 199 117 Q237 107 296 106
    Q345 ${79 + u} 380 ${69 + u} Q438 ${50 + u} 513 ${59 + u}
    Q584 ${62 + u} 655 85 Q691 97 721 96 L719 109 L730 143
    L730 163 Q722 179 660 185 Q651 197 619 198 Q581 202 568 184
    L301 184 Q295 199 253 199 Q220 199 209 185 L143 178 Z`);
  if (o.fill(d), o.stroke(d), c === 0) {
    o.setTransform(r.width / 2172, 0, 0, r.height / 1044, 0, 0);
    const m = new Path2D(`M348 586 Q405 562 482 560 Q592 564 715 557
      Q821 552 928 550 Q1024 545 1098 550 L1118 564 Q1135 582 1163 588
      Q1165 606 1155 624 L1123 646 Q1105 652 1098 654
      Q1080 583 1014 586 Q938 586 927 659 L916 682
      Q755 689 537 692 L509 687 Q507 609 457 590
      Q401 567 354 602 Z`);
    m.addPath(new Path2D("M484 591 L526 588 L526 598 L500 611 L485 605 Z")), m.addPath(new Path2D("M708 571 L756 568 L756 578 L708 581 Z")), m.addPath(new Path2D("M917 565 L964 560 L964 571 L917 577 Z")), o.filter = "blur(1.4px)", o.globalCompositeOperation = "lighter", o.fillStyle = "#0f0", o.fill(m, "evenodd");
  }
  return r;
}
function K7(c) {
  const r = document.createElement("canvas");
  r.width = 128, r.height = 64;
  const o = r.getContext("2d");
  o.fillStyle = "#19181a", o.fillRect(0, 0, r.width, r.height), o.drawImage(c, 540, 767, 378, 88, 0, 0, r.width, r.height);
  const { data: u } = o.getImageData(0, 0, r.width, r.height), d = new Uint8Array(r.width * r.height);
  for (let m = 0; m < r.height; m++) {
    const p = m * r.width;
    let y = 0, g = 0;
    for (let x = 0; x < r.width; x++) {
      const z = (p + x) * 4, T = Math.round(0.21 * u[z] + 0.72 * u[z + 1] + 0.07 * u[z + 2]);
      d[p + x] = T, y += T, g += T * T;
    }
    const v = y / r.width, S = Math.sqrt(Math.max(16, g / r.width - v * v));
    for (let x = 0; x < r.width; x++)
      d[p + x] = Math.min(255, Math.max(0, 128 + 47 * (d[p + x] - v) / S));
  }
  return { width: r.width, height: r.height, values: d };
}
function J7(c, r) {
  const o = r.createProgram(), u = [];
  for (const [_, ee] of [[r.VERTEX_SHADER, X7], [r.FRAGMENT_SHADER, $7]]) {
    const le = r.createShader(_);
    r.shaderSource(le, ee), r.compileShader(le), r.attachShader(o, le), u.push(le);
  }
  r.linkProgram(o);
  const d = r.getProgramParameter(o, r.LINK_STATUS), m = d ? "" : u.map((_) => r.getShaderInfoLog(_)).join(`
`) + r.getProgramInfoLog(o);
  if (u.forEach((_) => r.deleteShader(_)), !d)
    throw r.deleteProgram(o), new Error(m);
  r.useProgram(o);
  const p = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, p), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), r.STATIC_DRAW);
  const y = r.getAttribLocation(o, "point");
  r.enableVertexAttribArray(y), r.vertexAttribPointer(y, 2, r.FLOAT, !1, 0, 0);
  const g = ["uArt", "uMask", "uPrevious", "uRoad"].map((_, ee) => {
    const le = r.createTexture();
    return r.activeTexture(r.TEXTURE0 + ee), r.bindTexture(r.TEXTURE_2D, le), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, 1, 1, 0, r.RGBA, r.UNSIGNED_BYTE, new Uint8Array(4)), r.uniform1i(r.getUniformLocation(o, _), ee), le;
  }), v = r.getUniformLocation(o, "uMode"), S = r.getUniformLocation(o, "uTime"), x = r.getUniformLocation(o, "uHandoff"), z = r.getUniformLocation(o, "uWheelPace"), T = r.getUniformLocation(o, "uCard"), V = r.getUniformLocation(o, "uLight");
  let F = null, X = !1, H = !1;
  return {
    use(_, ee, le, K, he) {
      if (_ === F) return;
      X = !!F, [g[0], g[2]] = [g[2], g[0]], r.activeTexture(r.TEXTURE2), r.bindTexture(r.TEXTURE_2D, g[2]), F = _;
      const P = V7.indexOf(ee);
      if ([_, F7(P)].forEach((D, W) => {
        r.activeTexture(r.TEXTURE0 + W), r.bindTexture(r.TEXTURE_2D, g[W]), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, D);
      }), P === 0 && (r.uniform2f(z, le, K), !H)) {
        const D = K7(_);
        r.activeTexture(r.TEXTURE3), r.bindTexture(r.TEXTURE_2D, g[3]), r.texImage2D(r.TEXTURE_2D, 0, r.LUMINANCE, D.width, D.height, 0, r.LUMINANCE, r.UNSIGNED_BYTE, D.values), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.MIRRORED_REPEAT), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.MIRRORED_REPEAT), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR), r.generateMipmap(r.TEXTURE_2D), H = !0;
      }
      he ? r.uniform3f(T, 238 / 255, 242 / 255, 252 / 255) : r.uniform3f(T, 0.098, 0.094, 0.102), r.uniform1f(V, Number(he)), r.uniform1i(v, P);
    },
    resize() {
      const _ = c.getBoundingClientRect(), ee = Math.min(devicePixelRatio, 2), le = Math.max(1, Math.min(1564, Math.round(_.width * ee))), K = Math.max(1, Math.min(1044, Math.round(_.height * ee)));
      (c.width !== le || c.height !== K) && (c.width = le, c.height = K), r.viewport(0, 0, le, K);
    },
    draw(_) {
      const ee = Math.min(1, _ / 0.32);
      r.uniform1f(x, X ? 1 - ee * ee * (3 - 2 * ee) : 0), r.uniform1f(S, _), r.drawArrays(r.TRIANGLES, 0, 3);
    },
    dispose() {
      g.forEach((_) => r.deleteTexture(_)), r.deleteBuffer(p), r.deleteProgram(o);
    }
  };
}
function W7({ image: c, mode: r, visible: o, wheelPeriod: u, wheelRise: d, light: m }) {
  const p = R.useRef(null), y = R.useRef(null), g = R.useRef(null);
  return R.useLayoutEffect(() => {
    var v;
    y.current = { image: c, mode: r, visible: o, wheelPeriod: u, wheelRise: d, light: m }, (v = g.current) == null || v.call(g);
  }, [c, r, o, u, d, m]), R.useLayoutEffect(() => {
    const v = p.current, S = matchMedia("(prefers-reduced-motion:reduce)");
    let x = null, z = null, T = 0, V = 0, F = 0, X = null, H = !1;
    function _() {
      cancelAnimationFrame(T), T = 0, V = 0;
    }
    function ee(P) {
      V && (F += Math.min(0.08, (P - V) / 1e3)), V = P, z.draw(F), T = requestAnimationFrame(ee);
    }
    function le() {
      const { image: P, mode: D, visible: W, wheelPeriod: q, wheelRise: k, light: U } = y.current;
      if (!P || !W || S.matches || H) {
        _();
        return;
      }
      if (!z) {
        if (x = v.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !x || x.isContextLost()) return;
        try {
          z = J7(v, x);
        } catch (J) {
          console.error("Driving light shader", J), H = !0;
          return;
        }
      }
      X !== P && (z.use(P, D, q, k, U), X = P, F = 0, V = 0), z.resize(), z.draw(F), T || (T = requestAnimationFrame(ee));
    }
    const K = (P) => {
      P.preventDefault(), _(), z = null, X = null;
    }, he = () => {
      H = !1, le();
    };
    return g.current = le, S.addEventListener("change", le), window.addEventListener("resize", le), v.addEventListener("webglcontextlost", K), v.addEventListener("webglcontextrestored", he), le(), () => {
      _(), g.current = null, S.removeEventListener("change", le), window.removeEventListener("resize", le), v.removeEventListener("webglcontextlost", K), v.removeEventListener("webglcontextrestored", he), z == null || z.dispose(), x && queueMicrotask(() => {
        var P;
        v.isConnected || (P = x.getExtension("WEBGL_lose_context")) == null || P.loseContext();
      });
    };
  }, []), /* @__PURE__ */ i.jsx("canvas", { ref: p, className: "hmi-mode-light", "aria-hidden": "true" });
}
const z8 = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, k0 = "/hmi-assets/settings/cars";
let a2;
function I7(c) {
  if (a2) return a2;
  const r = c.naturalWidth / 4, o = 2 * Math.PI / (80 * z8.sport.period);
  return a2 = [0, 1].map((u) => {
    const d = document.createElement("canvas");
    d.width = d.height = r;
    const m = d.getContext("2d");
    m.translate(r / 2, r / 2), m.beginPath(), m.arc(0, 0, r / 2, 0, 2 * Math.PI), m.clip(), m.globalCompositeOperation = "lighter";
    const p = 32;
    for (let y = 0; y < p; y++) {
      const g = (y + 0.5) / p;
      m.globalAlpha = (0.44 + 1.68 * (1 - g) ** 2) / p, m.save(), m.rotate(g * o), m.drawImage(c, r, u * r, r, r, -r / 2, -r / 2, r, r), m.restore();
    }
    return d;
  }), a2;
}
function P7({ surface: c }) {
  const r = R.useRef(null);
  return R.useLayoutEffect(() => {
    r.current.getContext("2d").drawImage(c, 0, 0);
  }, [c]), /* @__PURE__ */ i.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ i.jsx("canvas", { ref: r, width: c.width, height: c.height }),
    /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function l8({ axle: c, rear: r, reflected: o, shutter: u }) {
  const [d, m, p, y, g] = c, v = {
    left: `${(d + 0.5 - p) / 2172 * 100}%`,
    top: `${((o ? g : m) + 0.5) / 1044 * 100}%`,
    width: `${2 * p / 2172 * 100}%`,
    "--wheel-projection": y / p * (o ? 0.82 : 1),
    "--axle-row": r ? "100%" : "0%"
  };
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (o ? " hmi-wheel-reflection" : ""), style: v, children: [
    (!o || !u) && /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-wheel-face", children: u ? /* @__PURE__ */ i.jsx(P7, { surface: u }) : /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !o && /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function e9({ mode: c }) {
  const r = R.useRef(null), o = R.useContext(I0), u = `${k0}/${c.key}${o ? "-light" : ""}.webp`, [d, m] = R.useState(!1), [p, y] = R.useState(() => ({ mode: c, light: o, src: u, moving: !1 }));
  R.useEffect(() => {
    let V = !0;
    const F = X4(`${k0}/wheels/${c.key}.webp`, "auto").catch(() => null), X = { mode: c, light: o, src: u, moving: !1 };
    return X4(u).then(async (H) => {
      if (!V) return;
      y({ ...X, image: H });
      const _ = await F;
      V && _ && y({
        ...X,
        image: H,
        moving: !0,
        shutters: c.key === "sport" ? I7(_) : null
      });
    }).catch(() => {
      V && y(X);
    }), () => {
      V = !1;
    };
  }, [c, o, u]), R.useEffect(() => {
    let V = !1;
    const F = () => m(V && !document.hidden), X = new IntersectionObserver(([H]) => {
      V = H.isIntersecting, F();
    });
    return X.observe(r.current), document.addEventListener("visibilitychange", F), () => {
      X.disconnect(), document.removeEventListener("visibilitychange", F);
    };
  }, []);
  const { key: g, title: v } = p.mode, { axles: S, period: x, rise: z, reflection: T } = z8[g];
  return /* @__PURE__ */ i.jsxs("div", { ref: r, className: "hmi-driving-art", "data-light": p.light, "data-running": d, style: {
    "--wheel-atlas": `url("${k0}/wheels/${g}.webp")`,
    "--wheel-period": `${x}s`,
    "--wheel-rise": `${z}s`,
    "--launch-end": `${-180 * z / x}deg`,
    "--reflection-strength": T
  }, children: [
    /* @__PURE__ */ i.jsx(P0, { name: g, src: p.src, label: `${v}模式车模` }),
    /* @__PURE__ */ i.jsx(W7, { image: p.image, light: p.light, mode: g, visible: d, wheelPeriod: x, wheelRise: z }),
    p.moving && /* @__PURE__ */ i.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: S.map((V, F) => {
      var X, H;
      return /* @__PURE__ */ i.jsxs(wn.Fragment, { children: [
        /* @__PURE__ */ i.jsx(l8, { axle: V, rear: F === 1, shutter: (X = p.shutters) == null ? void 0 : X[F] }),
        /* @__PURE__ */ i.jsx(l8, { axle: V, rear: F === 1, shutter: (H = p.shutters) == null ? void 0 : H[F], reflected: !0 })
      ] }, F);
    }) }, g)
  ] });
}
const N8 = (c) => `/hmi-assets/settings/detail-driving/${c}.png`, _8 = (c) => `/hmi-assets/settings/detail-driving/${c}-light.webp`, Kl = (c, r) => c.map((o, u) => ({ value: o, label: r[u] })), n8 = Kl(["low", "middle", "high"], ["低", "中", "高"]), B0 = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function Ls({ y: c, children: r }) {
  return /* @__PURE__ */ i.jsx(Nt, { y: c, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: r });
}
function l2(c) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ i.jsx(Je, { ...c, style: { height: 112 } }) });
}
function t9({ value: c, onChange: r }) {
  const o = B0.find((u) => u.key === c) || B0[0];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(yt, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ i.jsx(e9, { mode: o }) }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: o.title }),
    /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ...Oe(552, 287, 8, 8), background: o.color } }),
    /* @__PURE__ */ i.jsx(k8, { src: N8(`word-${o.key}`), lightSrc: _8(`word-${o.key}`), x: 570, y: 268, width: o.wordWidth, height: 53 }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ...Oe(468, 342, 130, 48), "--mode-color": o.color }, children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ i.jsx(Zt, { name: "check", common: !0, style: o.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: o.description }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: Oe(1436, 264, 360, 576), children: B0.map((u) => /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-pressed": c === u.key, onClick: () => r(u.key), children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ i.jsx(Zt, { name: `mode-${u.key}`, common: !0 }) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-label", children: u.title }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-summary", children: u.summary })
    ] }, u.key)) })
  ] });
}
function a9({ snapshot: c, store: r }) {
  const o = c.values, u = (d) => (m) => r.set(d, m);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ i.jsx(t9, { value: o.drivingMode, onChange: u("drivingMode") }),
    /* @__PURE__ */ i.jsx(yt, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1114, value: o.regenerationLevel, onChange: u("regenerationLevel"), label: "能量回收等级", items: [...n8, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ i.jsx(Ls, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ i.jsx(et, { y: 1296 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1418, width: 1030, value: o.powerMode, onChange: u("powerMode"), label: "动力模式", items: Kl(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ i.jsx(Ls, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ i.jsx(l2, { y: 1576, value: o.forceElectric, onChange: u("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ i.jsx(yt, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ i.jsx(Lt, { y: 1934, width: 1030, value: o.suspensionHeight, onChange: u("suspensionHeight"), label: "悬架高度", items: n8, disabled: o.suspensionServiceMode }) }),
    /* @__PURE__ */ i.jsx(Ls, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ i.jsx(l2, { y: 2092, value: o.speedAdaptiveSuspension, onChange: u("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ i.jsx(Je, { y: 2236, value: o.easyLoading, onChange: u("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ i.jsx(l2, { y: 2396, value: o.easyEntrySuspension, onChange: u("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ i.jsx(Je, { y: 2540, value: o.suspensionServiceMode, onChange: u("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ i.jsx(yt, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ i.jsx(Je, { y: 2848, value: o.electronicParking, onChange: u("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ i.jsx(Je, { y: 3008, value: o.stabilityControl, onChange: u("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ i.jsx(Je, { y: 3168, value: o.hillDescent, onChange: u("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ i.jsx(l2, { y: 3328, value: o.comfortStop, onChange: u("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ i.jsx(Je, { y: 3472, value: o.crabMode, onChange: u("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ i.jsx(et, { y: 3656 }),
    /* @__PURE__ */ i.jsx(ze, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 3778, width: 676, value: o.autoHoldActivation, onChange: u("autoHoldActivation"), label: "自动驻车", items: Kl(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ i.jsx(Ls, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function yn({ name: c, y: r }) {
  const o = r < 980;
  return /* @__PURE__ */ i.jsx(
    k8,
    {
      src: N8(c),
      lightSrc: _8(c),
      x: 1348,
      y: r,
      width: 476,
      height: 180,
      className: "hmi-adas-figure",
      loading: o ? "eager" : "lazy",
      fetchPriority: o ? "high" : "low"
    }
  );
}
function l9({ snapshot: c, store: r }) {
  const o = c.values, u = (d) => (m) => r.set(d, m);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ i.jsx(yt, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ i.jsx(Je, { y: 348, value: o.forwardCollisionWarning, onChange: u("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ i.jsx(yn, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ i.jsx(ze, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 574, width: 1030, value: o.forwardWarningSensitivity, onChange: u("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !o.forwardCollisionWarning, items: Kl(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ i.jsx(et, { y: 710 }),
    /* @__PURE__ */ i.jsx(Je, { y: 766, value: o.automaticEmergencyBraking, onChange: u("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ i.jsx(yn, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ i.jsx(et, { y: 950 }),
    /* @__PURE__ */ i.jsx(Je, { y: 1006, value: o.emergencySteering, onChange: u("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ i.jsx(yn, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ i.jsx(yt, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ i.jsx(Je, { y: 1314, value: o.rearCollisionWarning, onChange: u("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ i.jsx(yn, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ i.jsx(et, { y: 1498 }),
    /* @__PURE__ */ i.jsx(Je, { y: 1554, value: o.lowSpeedEmergencyBraking, onChange: u("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ i.jsx(yn, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ i.jsx(yt, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ i.jsx(Je, { y: 1862, value: o.laneDepartureAssist, onChange: u("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ i.jsx(yn, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ i.jsx(ze, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 2088, width: 676, value: o.laneAssistMode, onChange: u("laneAssistMode"), label: "车道偏离辅助模式", disabled: !o.laneDepartureAssist, items: Kl(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ i.jsx(ze, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 2266, width: 676, value: o.laneWarningMode, onChange: u("laneWarningMode"), label: "车道偏离报警方式", disabled: !o.laneDepartureAssist, items: Kl(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ i.jsx(et, { y: 2402 }),
    /* @__PURE__ */ i.jsx(Je, { y: 2458, value: o.emergencyLaneKeeping, onChange: u("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ i.jsx(yn, { name: "lane-keeping", y: 2426 })
  ] });
}
function n9({ value: c, onChange: r }) {
  const o = c <= 50 ? 342 * c / 50 : 342 + 326 * (c - 50) / 50;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-center-brightness", style: Oe(440, 330, 676, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-center-brightness-fill", style: { width: o } }),
    /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c, "aria-label": "中控屏亮度调节", onChange: (u) => r(Number(u.target.value)) })
  ] });
}
function i9({ snapshot: c, store: r, onFeedback: o }) {
  const u = c.values, d = (m) => (p) => r.set(m, p);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ i.jsx(wi, { y: 232, height: 1030 }),
    /* @__PURE__ */ i.jsx(ze, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ i.jsx(n9, { value: u.centerBrightness, onChange: d("centerBrightness") }),
    /* @__PURE__ */ i.jsx(Jl, { x: 1148, y: 330, width: 322, onClick: () => o == null ? void 0 : o("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ i.jsx(et, { y: 466 }),
    /* @__PURE__ */ i.jsx(ze, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 588, width: 1030, value: u.systemTheme, onChange: d("systemTheme"), label: "系统主题", items: Kl(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ i.jsx(Ls, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ i.jsx(et, { y: 770 }),
    /* @__PURE__ */ i.jsx(ze, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 892, width: 676, value: u.timeFormat, onChange: d("timeFormat"), label: "时间制式", items: Kl(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ i.jsx(et, { y: 1028 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ i.jsx(Jl, { y: 1150, onClick: () => o == null ? void 0 : o("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const s9 = {
  "driving/main": { Component: a9, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: l9, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: i9, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, xn = (c) => `/hmi-assets/settings/detail-sound/${c}.png`, V0 = (c) => `/hmi-assets/settings/detail-sound/${c}-light.webp`, ec = "var(--hmi-text-secondary)", i8 = (c, r) => c.map((o, u) => ({ value: o, label: r[u] }));
function R8() {
  const c = [
    ["interior", 0.04, 2, 0],
    ["fridge", -0.02, 1, 0],
    ["device", 0.02, 0.52, 0],
    ["lamp", -0.02, 0.52, 0],
    ["glow", 0, 2, 135],
    ["glow-soft", 0, 2, 138.6188214026187]
  ];
  return /* @__PURE__ */ i.jsx("svg", { width: "0", height: "0", "aria-hidden": "true", className: "hmi-sds-filter-definitions", children: /* @__PURE__ */ i.jsx("defs", { children: c.map(([r, o, u, d]) => /* @__PURE__ */ i.jsxs("filter", { id: `hmi-sds-${r}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB", children: [
    /* @__PURE__ */ i.jsx("feColorMatrix", { type: "hueRotate", values: d }),
    /* @__PURE__ */ i.jsx("feColorMatrix", { type: "saturate", values: u }),
    /* @__PURE__ */ i.jsxs("feComponentTransfer", { children: [
      /* @__PURE__ */ i.jsx("feFuncR", { type: "linear", slope: "1", intercept: o }),
      /* @__PURE__ */ i.jsx("feFuncG", { type: "linear", slope: "1", intercept: o }),
      /* @__PURE__ */ i.jsx("feFuncB", { type: "linear", slope: "1", intercept: o })
    ] }),
    r === "glow-soft" && /* @__PURE__ */ i.jsx("feGaussianBlur", { stdDeviation: "14.4814814814815" })
  ] }, r)) }) });
}
function c9({ x: c, y: r, label: o, field: u, icon: d, snapshot: m, store: p }) {
  const y = m.values[u], g = y <= 50 ? y / 50 * 342 : 342 + (y - 50) / 50 * 326;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-volume", style: Oe(c, r, 676, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-volume-fill", style: { width: g } }),
    /* @__PURE__ */ i.jsx(Zt, { name: d, common: !0, className: "hmi-sds-volume-icon" }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: y }),
    /* @__PURE__ */ i.jsx(
      "input",
      {
        type: "range",
        min: "0",
        max: "100",
        step: "1",
        value: y,
        "aria-label": `${o}音量`,
        "aria-valuetext": `${y}${u === "mediaVolume" && m.session.muted ? "，已静音" : ""}`,
        onChange: (v) => p.set(u, Number(v.target.value))
      }
    )
  ] });
}
function r9({ snapshot: c, store: r }) {
  const { values: o } = c, u = (d, m, p, y) => /* @__PURE__ */ i.jsx(Je, { y: y ? p : p - 8, value: o[d], onChange: (g) => r.set(d, g), description: y, children: m }, d);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ i.jsx(yt, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([d, m, p, y, g]) => /* @__PURE__ */ i.jsxs(wn.Fragment, { children: [
      /* @__PURE__ */ i.jsx(ze, { x: d, y: m, info: !1, children: p }),
      /* @__PURE__ */ i.jsx(c9, { x: d, y: m + 66, label: p, field: y, icon: g, snapshot: c, store: r })
    ] }, y)),
    /* @__PURE__ */ i.jsx(yt, { title: "舱内声音", y: 760, height: 1136 }),
    u("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    u("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    u("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    u("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    u("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ i.jsx(et, { y: 1676 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1798, width: 1030, label: "仪表提示音", items: i8(["low", "middle", "high"], ["低", "中", "高"]), value: o.clusterPromptVolume, onChange: (d) => r.set("clusterPromptVolume", d) }),
    /* @__PURE__ */ i.jsx(Nt, { y: 1894, size: 20, lineHeight: 30, color: ec, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ i.jsx(yt, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    u("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    u("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    u("duckMediaForDoor", "开门时压低媒体音量", 2392),
    u("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ i.jsx(yt, { title: "舱外声音", y: 2736, height: 192 }),
    u("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ i.jsx(yt, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ i.jsx(ze, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ i.jsx(Lt, { y: 3202, width: 1030, label: "驾驶辅助播报", items: i8(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: o.assistAnnouncement, onChange: (d) => r.set("assistAnnouncement", d) }),
    u("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function z0({ y: c, label: r, field: o, items: u, values: d, store: m, disabled: p = !1, onFeedback: y }) {
  return /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": r, children: u.map(([g, v, S], x) => /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: Oe(440 + x % 3 * 236, c + Math.floor(x / 3) * 104, 204, 80),
      "aria-pressed": d[o] === g,
      disabled: p,
      onClick: () => {
        m.set(o, g), S && (y == null || y(`${v}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        v,
        S && /* @__PURE__ */ i.jsx(Zt, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    g
  )) });
}
function u9() {
  const c = xi(xn("sound-interior"), V0("sound-interior")), r = `url(${yi(xn("sound-wave"))})`;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-art-clip", style: Oe(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ i.jsx(Re, { src: c, alt: "", draggable: "false", className: "hmi-sds-interior", fetchPriority: "high" }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: r, WebkitMaskImage: r } }),
    /* @__PURE__ */ i.jsx(Re, { src: xn("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ i.jsx(Re, { src: xn("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function o9({ snapshot: c, store: r, onFeedback: o }) {
  const { values: u } = c;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ i.jsx(R8, {}),
    /* @__PURE__ */ i.jsx(yt, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ i.jsx(u9, {}),
    /* @__PURE__ */ i.jsx(ze, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ i.jsx(z0, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: u, store: r }),
    /* @__PURE__ */ i.jsx(Nt, { y: 614, size: 20, lineHeight: 30, color: ec, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ i.jsx(et, { y: 700, width: 676 }),
    /* @__PURE__ */ i.jsx(ze, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ i.jsx(Je, { y: 822, value: u.intelligentSoundFocus, onChange: (d) => r.set("intelligentSoundFocus", d), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ i.jsx(z0, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: u, store: r, disabled: u.intelligentSoundFocus, onFeedback: o }),
    /* @__PURE__ */ i.jsx(et, { y: 1214, width: 676 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ i.jsx(Je, { y: 1336, value: u.aiMusicStyleAdaptation, onChange: (d) => r.set("aiMusicStyleAdaptation", d), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ i.jsx(z0, { y: 1488, label: "声场音色", field: "soundTone", items: [
      ["standard", "标准"],
      ["pop", "流行"],
      ["folk", "民谣"],
      ["electronic", "电子"],
      ["rock", "摇滚"],
      ["classic", "古典"],
      ["jazz", "爵士"],
      ["equalizer", "均衡器", !0]
    ], values: u, store: r, disabled: u.aiMusicStyleAdaptation, onFeedback: o })
  ] });
}
const f9 = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function d9({ snapshot: c, store: r, onFeedback: o }) {
  const u = xi(xn("devices-interior"), V0("devices-interior")), d = xi(xn("devices-shadow"), V0("devices-shadow"));
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ i.jsx(R8, {}),
    /* @__PURE__ */ i.jsx(yt, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-art-clip", style: Oe(408, 204, 1448, 1322), children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ i.jsx(Re, { src: d, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ i.jsx(Re, { src: u, alt: "", draggable: "false", className: "hmi-sds-device-interior", fetchPriority: "high", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ i.jsx(ze, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ i.jsx(ze, { y: 710, info: !1, children: "智能家居" }),
    f9.map(([m, p, y, g, v, S, x]) => /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-device", style: Oe(440, y, 676, 132), children: [
      /* @__PURE__ */ i.jsx(Re, { src: xn(g), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + S, top: 16 + S, width: v, height: v, filter: `url(#hmi-sds-${x})` } }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-device-name", children: p }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-device-state", children: c.values[m] ? "已开启" : "已关机" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": p, "aria-checked": c.values[m], onClick: () => {
        r.set(m, !c.values[m]), o("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ i.jsx(Zt, { name: "close", common: !0 }) })
    ] }, m)),
    /* @__PURE__ */ i.jsx(et, { y: 654, width: 676 }),
    /* @__PURE__ */ i.jsx(et, { y: 1292, width: 676 }),
    /* @__PURE__ */ i.jsx(ze, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ i.jsx(Jl, { y: 1414, width: 322, onClick: () => o("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ i.jsx(Jl, { x: 794, y: 1414, width: 322, onClick: () => o("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function m9({ snapshot: c, store: r, onFeedback: o }) {
  const { values: u } = c;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ i.jsx(yt, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ i.jsx(P0, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ i.jsx(ze, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ i.jsx(Nt, { x: 468, y: 412, color: ec, children: "已是最新版本" }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-sds-version-link", style: Oe(644, 412, 96, 36), onClick: () => o("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ i.jsx(Je, { x: 468, y: 480, width: 1328, value: u.automaticUpdate, onChange: (d) => r.set("automaticUpdate", d), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ i.jsx(Je, { x: 468, y: 632, width: 1328, value: u.downloadUpdateWhenLocked, onChange: (d) => r.set("downloadUpdateWhenLocked", d), children: "锁车下载更新包" }),
    /* @__PURE__ */ i.jsx(yt, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ i.jsx(ze, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((d, m) => /* @__PURE__ */ i.jsx(Je, { x: 468, y: d, width: 1328, label: `信息隐藏${m ? "（第二处原稿入口）" : ""}`, value: u.hidePersonalInformation, onChange: (p) => r.set("hidePersonalInformation", p), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, d)),
    /* @__PURE__ */ i.jsx(yt, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ i.jsx(ze, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ i.jsx(Jl, { x: 468, y: 1556, width: 322, onClick: () => o("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const h9 = {
  "sound/volume": { Component: r9, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: o9, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: d9, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: m9, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, p9 = (c) => `/hmi-assets/settings/icons/${c}.svg`, g9 = { quick: 2698, doors: 3560 }, v9 = { ...Z7, ...s9, ...h9 }, pl = (c, r, o, u) => ({ left: c - 408, top: r - 128, width: o, height: u });
function Ns({ name: c, ...r }) {
  return /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: p9(c), draggable: "false", alt: "", ...r });
}
function vi({ title: c, y: r, height: o }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("h2", { className: "hmi-settings-section-title", style: pl(408, r, 1448, 36), children: c }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-card", style: pl(408, r + 60, 1448, o) })
  ] });
}
function Bt({ children: c, y: r, info: o = !0 }) {
  return /* @__PURE__ */ i.jsxs("h3", { className: "hmi-setting-title", style: pl(440, r), children: [
    c,
    o && /* @__PURE__ */ i.jsx(Ns, { name: "info" })
  ] });
}
function La({ y: c, full: r = !1 }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-divider", style: pl(440, c - 0.5, r ? 1416 : 1384, 1) });
}
function X0({ children: c, y: r }) {
  return /* @__PURE__ */ i.jsx("p", { className: "hmi-setting-hint", style: pl(440, r, 1384, 30), children: c });
}
function hl({ children: c, label: r, x: o = 440, y: u, width: d = 320, icon: m, corner: p, onClick: y }) {
  return /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action", style: pl(o, u, d, 80), "aria-label": r || c, onClick: y, children: [
    m && /* @__PURE__ */ i.jsx(Ns, { name: m }),
    /* @__PURE__ */ i.jsx("span", { children: c }),
    p && /* @__PURE__ */ i.jsx(Ns, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function O8({ children: c, label: r, y: o, value: u, onChange: d, description: m, icon: p = !1 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `hmi-setting-toggle-row ${m ? "has-description" : ""}`, style: pl(440, o, 1384, 128), children: [
    /* @__PURE__ */ i.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": u, "aria-label": r || c, onClick: () => d(!u), children: /* @__PURE__ */ i.jsx("span", {}) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        p && /* @__PURE__ */ i.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ i.jsx(Ns, { name: "wiper-row" }) }),
        c
      ] }),
      m && /* @__PURE__ */ i.jsx("p", { children: m })
    ] })
  ] });
}
function U8({ label: c, items: r, value: o, onChange: u, y: d, width: m = 1384 }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-setting-segments", style: pl(440, d, m, 80), role: "group", "aria-label": c, children: r.map((p, y) => /* @__PURE__ */ i.jsx("button", { type: "button", "aria-pressed": o === y, onClick: () => u(y), children: p }, p)) });
}
function N0({ label: c, value: r, onChange: o, y: u, min: d = 0, max: m = 100, width: p = 676 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-slider", style: pl(440, u, p, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-min", children: d === 0 ? "关闭" : `${d}%` }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-max", children: d === 0 ? "开启" : `${m}%` }),
    /* @__PURE__ */ i.jsxs("output", { "aria-hidden": "true", style: { left: (p - 145) / 2 }, children: [
      r,
      "%"
    ] }),
    /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": c, "aria-valuetext": `${r}%`, min: d, max: m, step: 1, value: r, onChange: (y) => o(Number(y.target.value)) })
  ] });
}
function y9({ values: c, store: r, onFeedback: o }) {
  const u = (d, m, p, y = {}) => /* @__PURE__ */ i.jsx(O8, { y: p, value: c[d], onChange: (g) => r.set(d, g), ...y, children: m }, d);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(vi, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ i.jsx(hl, { y: 302, corner: !0, onClick: () => o("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ i.jsx(La, { y: 438, full: !0 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ i.jsx(hl, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => o("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ i.jsx(X0, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ i.jsx(vi, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ i.jsx(U8, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: c.wiperSensitivity, onChange: (d) => r.set("wiperSensitivity", d) }),
    /* @__PURE__ */ i.jsx(X0, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ i.jsx(La, { y: 1114 }),
    u("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ i.jsx(vi, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1478, children: "座椅迎宾" }),
    u("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ i.jsx(La, { y: 1712 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1768, children: "无线充电" }),
    u("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ i.jsx(La, { y: 2002 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2058, children: "哨兵模式" }),
    u("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ i.jsx(La, { y: 2292 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2348, children: "洗车模式" }),
    u("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function b9({ values: c, vehicle: r, store: o, onFeedback: u }) {
  const d = (p, y, g, v) => /* @__PURE__ */ i.jsx(O8, { y: g, label: v, value: c[p], onChange: (S) => o.set(p, S), children: y }, p), m = (p, y) => {
    o.command(p), u(y);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(vi, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 236, children: "车窗" }),
    /* @__PURE__ */ i.jsx(hl, { y: 302, width: 322, icon: "windows-open", onClick: () => m("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ i.jsx(hl, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => m("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ i.jsx(hl, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => m("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    d("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ i.jsx(La, { y: 574 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 630, children: "天窗" }),
    /* @__PURE__ */ i.jsx(N0, { label: "天窗开度", y: 696, value: c.sunroof, onChange: (p) => o.set("sunroof", p) }),
    /* @__PURE__ */ i.jsx(hl, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => m("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ i.jsx(La, { y: 832 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ i.jsx(N0, { label: "遮阳帘开度", y: 954, value: c.sunshade, onChange: (p) => o.set("sunshade", p) }),
    /* @__PURE__ */ i.jsx(La, { y: 1090 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ i.jsx(hl, { y: 1212, width: 322, icon: "trunk-open", onClick: () => m("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ i.jsx(hl, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => m("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ i.jsx(La, { y: 1348 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ i.jsx(N0, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: c.trunkHeight, onChange: (p) => o.set("trunkHeight", p) }),
    /* @__PURE__ */ i.jsx(vi, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ i.jsx(hl, { y: 1796, icon: "lock", label: "上锁", onClick: () => m("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ i.jsx(La, { y: 1932 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ i.jsx(U8, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: c.unlockMode === "driver" ? 0 : 1, onChange: (p) => o.set("unlockMode", p === 0 ? "driver" : "all") }),
    /* @__PURE__ */ i.jsx(X0, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    d("parkUnlock", "P挡解锁", 2204),
    d("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ i.jsx(vi, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2648, children: "远程钥匙" }),
    d("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    d("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ i.jsx(La, { y: 3026 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 3082, children: "蓝牙钥匙" }),
    d("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    d("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function x9({ open: c, page: r, onPageChange: o, store: u, snapshot: d, onFeedback: m }) {
  const p = R.useRef(null), y = R.useRef(null), g = R.useRef(null), v = d.values.systemTheme === "light", S = Cn.find((D) => D.key === r) || Cn[0], x = d.navigation.subpages[S.key] || S.tabs[0].key, z = d.values.drivingMode, T = S.tabs, V = R.useRef(null), F = T.length > 1, X = r === "quick" || r === "doors", H = z7[`${S.key}/${x}`], _ = v9[`${S.key}/${x}`], ee = _ == null ? void 0 : _.Component, le = (_ == null ? void 0 : _.originY) ?? (F ? 220 : 128);
  R.useEffect(() => () => clearTimeout(g.current), [c]), R.useEffect(() => {
    if (c)
      return fi(
        ga(S.key, x, v, z),
        n7(S.key, x, v, z)
      );
  }, [c, S.key, x, v, z]);
  const K = (D, W, q = !1) => {
    if (clearTimeout(g.current), !c || D === S.key && W === x) return;
    const k = ga(D, W, v, z);
    k.length && (q ? bi(k, "high") : g.current = setTimeout(() => bi(k), 100));
  }, he = (D, W) => ({
    onPointerEnter: (q) => {
      q.pointerType === "mouse" && K(D, W);
    },
    onPointerLeave: () => clearTimeout(g.current),
    onPointerDown: () => K(D, W, !0),
    onFocus: (q) => {
      q.currentTarget.matches(":focus-visible") && K(D, W);
    }
  });
  R.useLayoutEffect(() => {
    if (!c) {
      V.current = null;
      return;
    }
    const D = p.current;
    D.scrollTop = u.getScroll(S.key, x);
    const W = T.findIndex((q) => q.key === x);
    if (V.current) {
      const q = V.current.category === S.key ? Math.sign(W - V.current.index) : 0;
      D.style.setProperty("--settings-offset", q * 16 + "px"), D.dataset.arrive = "true";
    } else
      delete D.dataset.arrive;
    V.current = { category: S.key, index: W };
  }, [S.key, x, c, u, T]), R.useLayoutEffect(() => {
    if (!c) return;
    const D = y.current, W = D == null ? void 0 : D.querySelector('[aria-current="page"]');
    W && (D.scrollTop = Math.max(0, W.offsetTop + W.offsetHeight - D.clientHeight));
  }, [S.key, c]);
  const P = (D) => {
    var k;
    const W = T.findIndex((U) => U.key === x), q = D.key === "Home" ? 0 : D.key === "End" ? T.length - 1 : D.key === "ArrowRight" ? (W + 1) % T.length : D.key === "ArrowLeft" ? (W + T.length - 1) % T.length : -1;
    q < 0 || (D.preventDefault(), o(S.key, T[q].key), (k = D.currentTarget.querySelectorAll('[role="tab"]')[q]) == null || k.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ i.jsx(I0.Provider, { value: v, children: /* @__PURE__ */ i.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !c, hidden: !c, children: [
    /* @__PURE__ */ i.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ i.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: y, children: Cn.map(({ key: D, title: W, tabs: q }) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        "aria-current": r === D ? "page" : void 0,
        ...he(D, d.navigation.subpages[D] || q[0].key),
        onClick: () => o(D),
        children: [
          /* @__PURE__ */ i.jsx(Ns, { name: `nav-${D}` }),
          /* @__PURE__ */ i.jsx("span", { children: W })
        ]
      },
      D
    )) }),
    F && /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${S.title}分类`, onKeyDown: P, children: T.map((D) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${S.key}-${D.key}`,
        "aria-selected": x === D.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: x === D.key ? 0 : -1,
        ...he(S.key, D.key),
        onClick: () => o(S.key, D.key),
        children: D.title
      },
      D.key
    )) }),
    /* @__PURE__ */ i.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${F ? " has-tabs" : ""}`,
        ref: p,
        style: _ != null && _.originY ? { top: le, height: 980 - le } : void 0,
        role: F ? "tabpanel" : "region",
        "aria-label": `${S.title}设置内容`,
        tabIndex: 0,
        onScroll: (D) => {
          c && u.setScroll(S.key, x, D.currentTarget.scrollTop);
        },
        children: X ? /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-long-content", style: { height: g9[r] - 228 }, children: r === "quick" ? /* @__PURE__ */ i.jsx(y9, { ...d, store: u, onFeedback: m }) : /* @__PURE__ */ i.jsx(b9, { ...d, store: u, onFeedback: m }) }) : ee ? /* @__PURE__ */ i.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": _.sourceId,
            style: { height: _.height - le - 100, "--hmi-settings-origin-y": `${le}px` },
            children: /* @__PURE__ */ i.jsx(ee, { snapshot: d, store: u, onFeedback: m })
          }
        ) : /* @__PURE__ */ i.jsx(B7, { page: H, snapshot: d, store: u, onFeedback: m })
      },
      S.key + "/" + x
    )
  ] }) });
}
const dl = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], C9 = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], _0 = /* @__PURE__ */ new WeakMap(), ml = (c, r, o, u) => ({ left: c, top: r - 88, width: o, height: u }), R0 = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function $0({ name: c, colored: r = !1, className: o = "", style: u }) {
  const d = `${G0}${c}.svg`;
  return r ? /* @__PURE__ */ i.jsx("img", { src: d, alt: "", draggable: "false", className: `hmi-music-icon ${o}`, style: u }) : /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${o}`, style: { maskImage: `url(${d})`, WebkitMaskImage: `url(${d})`, ...u } });
}
function s8({ track: c, size: r = 180 }) {
  const o = r / c.artworkSize, [u, d, m, p] = c.artworkRect;
  return /* @__PURE__ */ i.jsx(Re, { src: c.image, designWidth: r, alt: "", draggable: "false", style: { left: u * o, top: d * o, width: m * o, height: p * o } });
}
function $l({ name: c, label: r, x: o, y: u = 884, size: d = 48, iconSize: m = d, active: p, onClick: y, className: g = "", dialog: v, colored: S = !1 }) {
  return /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: ml(o, u, d, d),
      "aria-label": r,
      "aria-pressed": p,
      "aria-haspopup": v ? "dialog" : void 0,
      "aria-controls": v,
      onClick: y,
      children: /* @__PURE__ */ i.jsx($0, { name: c, colored: S, style: { width: m, height: m } })
    }
  );
}
function w9({ snapshot: c, store: r, onClose: o, onFeedback: u, onOpenImmersive: d, splitLibrary: m = !1 }) {
  const p = wn.useId(), { session: y, values: g } = c, v = Math.max(0, Math.min(Pt.length - 1, y.trackIndex)), S = Pt[v], x = dl.some((k) => k.key === y.musicTab) ? y.musicTab : "recommend", z = Math.max(0, Math.min(299, y.musicProgress ?? 103)), T = z <= 103 ? z / 103 * 180 : 180 + (z - 103) / 196 * 340, V = R.useRef(null), F = R.useRef(null), X = R.useRef(null), [H, _] = R.useState(0), ee = (k) => u == null ? void 0 : u(k);
  R.useLayoutEffect(() => {
    const k = V.current;
    k.scrollTop = _0.get(r) || 0;
    const U = k.scrollHeight - k.clientHeight;
    return _(U > 0 ? k.scrollTop / U : 0), () => _0.set(r, k.scrollTop);
  }, [r]);
  const le = (k) => {
    r.selectMusicTrack(k), ee(k === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${Pt[k].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, K = () => {
    r.setSession("playing", !y.playing), ee("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, he = (k) => {
    r.setSession("musicTab", k), k !== "recommend" && ee(`已选择「${dl.find((U) => U.key === k).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, P = (k) => {
    const U = dl.findIndex((oe) => oe.key === x), J = k.key === "Home" ? 0 : k.key === "End" ? dl.length - 1 : k.key === "ArrowRight" ? (U + 1) % dl.length : k.key === "ArrowLeft" ? (U + dl.length - 1) % dl.length : -1;
    J < 0 || (k.preventDefault(), he(dl[J].key), F.current.querySelectorAll('[role="tab"]')[J].focus({ preventScroll: !0 }));
  }, D = (k) => {
    k.target.closest("input") || (k.key === "ArrowUp" || k.key === "ArrowDown" ? (k.preventDefault(), r.set("mediaVolume", g.mediaVolume + (k.key === "ArrowUp" ? 1 : -1)), ee(`媒体音量：${r.getSnapshot().values.mediaVolume}`)) : k.target === k.currentTarget && k.key === " " && (k.preventDefault(), K()));
  }, W = (k) => {
    const U = k.currentTarget, J = U.scrollHeight - U.clientHeight;
    _0.set(r, U.scrollTop), _(J > 0 ? U.scrollTop / J : 0);
  }, q = (k) => {
    if (!X.current) return;
    const U = V.current, J = U.getBoundingClientRect().height / U.clientHeight, oe = U.clientHeight - 120, Ce = Math.max(0, Math.min(1, X.current.fraction + (k.clientY - X.current.y) / J / oe));
    U.scrollTop = Ce * (U.scrollHeight - U.clientHeight);
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (k) => {
    k.key === "Escape" && o && (k.preventDefault(), k.stopPropagation(), o());
  }, children: [
    /* @__PURE__ */ i.jsxs("button", { hidden: m, type: "button", className: "hmi-music-source", style: ml(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => ee("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ i.jsx(d2, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ i.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ i.jsx($0, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    d && !m && /* @__PURE__ */ i.jsx(
      $l,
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
    /* @__PURE__ */ i.jsxs("div", { hidden: m, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${y.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: D, children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-music-current-cover", style: ml(140, 206, 360, 360), children: /* @__PURE__ */ i.jsx(s8, { track: S, size: 360 }) }),
      /* @__PURE__ */ i.jsxs("div", { className: `hmi-music-current-title${S.vip ? " has-vip" : ""}`, style: ml(S.vip ? 108 : 60, 606, S.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ i.jsx("h1", { title: S.title.replace(`
`, " "), children: S.title.replace(`
`, " ") }),
        S.vip && /* @__PURE__ */ i.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: "hmi-music-artist", style: ml(170, 662, 300, 36), children: S.artist || "已选择歌单" }),
      /* @__PURE__ */ i.jsx($l, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => ee("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ i.jsx($l, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!y.musicAccompaniment, onClick: () => {
        r.setSession("musicAccompaniment", !y.musicAccompaniment), ee("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-music-progress", style: ml(60, 798, 520, 8), children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-progress-fill", style: { width: T } }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, T - 8) } }),
        /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: z, "aria-label": "播放进度预览", "aria-valuetext": R0(z), onChange: (k) => r.setSession("musicProgress", Number(k.target.value)), onPointerUp: () => ee("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-music-time", style: ml(60, 814, 55, 30), children: R0(z) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-music-time hmi-music-duration", style: ml(525, 814, 55, 30), children: S.durationSeconds === null ? "--:--" : R0(S.durationSeconds) }),
      /* @__PURE__ */ i.jsx(
        $l,
        {
          name: y.musicLiked ? "like-filled" : "like",
          label: y.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!y.musicLiked,
          onClick: () => {
            r.setSession("musicLiked", !y.musicLiked), ee(y.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ i.jsx($l, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => le((v + Pt.length - 1) % Pt.length) }),
      /* @__PURE__ */ i.jsx($l, { name: y.playing ? "pause" : "play", label: y.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!y.playing, onClick: K }),
      /* @__PURE__ */ i.jsx($l, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => le((v + 1) % Pt.length) }),
      /* @__PURE__ */ i.jsx($l, { name: "loop", label: "循环播放", x: 532, active: !!y.musicLoop, onClick: () => {
        r.setSession("musicLoop", !y.musicLoop), ee(y.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: F, onKeyDown: P, children: dl.map((k) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        id: `${p}-tab-${k.key}`,
        role: "tab",
        "aria-selected": x === k.key,
        "aria-controls": p,
        tabIndex: x === k.key ? 0 : -1,
        style: ml(k.x, 115, k.width, 49),
        onClick: () => he(k.key),
        children: k.label
      },
      k.key
    )) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-scroll", id: p, role: "tabpanel", "aria-labelledby": `${p}-tab-${x}`, ref: V, tabIndex: 0, onScroll: W, children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-music-scroll-content", children: [
      C9.map((k) => /* @__PURE__ */ i.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${k.className}`, style: { left: k.x }, onClick: () => ee(`「${k.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ i.jsx("strong", { children: k.name }),
        /* @__PURE__ */ i.jsx("span", { children: k.description }),
        k.play && /* @__PURE__ */ i.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ i.jsx($0, { name: "card-play" }) })
      ] }, k.name)),
      /* @__PURE__ */ i.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-music-playlists", children: Pt.slice(1).map((k) => /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${k.title.replace(`
`, " ")}`, "aria-pressed": v === k.id, onClick: () => le(k.id), children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ i.jsx(s8, { track: k }) }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-playlist-title", children: k.title })
      ] }, k.id)) })
    ] }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + H * 652 }, onPointerDown: (k) => {
      X.current = { y: k.clientY, fraction: H }, k.currentTarget.setPointerCapture(k.pointerId), k.preventDefault();
    }, onPointerMove: q, onPointerUp: () => {
      X.current = null;
    }, onPointerCancel: () => {
      X.current = null;
    } })
  ] });
}
const S9 = wn.memo(w9), bn = "/hmi-assets/apps-20261112/music/immersive/", Ts = [0, 2.5, 6.5], A9 = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], c8 = (c) => c >= Ts[2] ? 2 : c >= Ts[1] ? 1 : 0;
function As({ src: c }) {
  return /* @__PURE__ */ i.jsx("img", { src: c, alt: "", draggable: "false" });
}
function j9({ liked: c, onToggleFavorite: r, onClose: o }) {
  const u = R.useRef(null), d = R.useRef(null), m = R.useRef(null), p = R.useRef(), [y, g] = R.useState(!0), [v, S] = R.useState(!0), [x, z] = R.useState(0);
  function T(_ = v) {
    window.clearTimeout(p.current), g(!0), _ && (p.current = window.setTimeout(() => g(!1), 2e3));
  }
  R.useLayoutEffect(() => {
    d.current.focus({ preventScroll: !0 });
  }, []), R.useEffect(() => {
    const _ = u.current;
    return _.paused && _.play().catch(() => S(!1)), () => {
      window.clearTimeout(p.current), _.pause();
    };
  }, []);
  function V() {
    const _ = u.current;
    _.paused ? _.play().catch(() => S(!1)) : _.pause();
  }
  function F(_) {
    const ee = u.current;
    if (!ee.readyState) return;
    const le = (c8(ee.currentTime) + _ + Ts.length) % Ts.length;
    ee.currentTime = Ts[le], z(le), T();
  }
  function X(_) {
    if (_.stopPropagation(), _.key === "Escape") {
      _.preventDefault(), o();
      return;
    }
    T(), _.key === "Tab" && (_.shiftKey && _.target === d.current ? (_.preventDefault(), m.current.focus()) : !_.shiftKey && _.target === m.current && (_.preventDefault(), d.current.focus()));
  }
  const H = yi(bn + "lyric-poster.webp");
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${H}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": y,
      onPointerMove: () => T(),
      onPointerDown: () => T(),
      onFocus: () => T(),
      onKeyDown: X,
      children: [
        /* @__PURE__ */ i.jsx(
          "video",
          {
            ref: u,
            className: "hmi-immersive-motion",
            src: bn + "lyric-motion.mp4?v=smooth-light",
            poster: H,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (_) => z(c8(_.currentTarget.currentTime)),
            onPlaying: () => {
              S(!0), T(!0);
            },
            onPause: () => {
              S(!1), T(!1);
            }
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-immersive-lyric-text", children: A9[x] }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ i.jsx("button", { ref: d, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: o, children: /* @__PURE__ */ i.jsx(As, { src: bn + "close.svg" }) }),
          /* @__PURE__ */ i.jsx(Re, { className: "hmi-immersive-cover", src: bn + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ i.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ i.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: r, children: /* @__PURE__ */ i.jsx(As, { src: G0 + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": v ? "暂停" : "播放", onClick: V, children: /* @__PURE__ */ i.jsx(As, { src: v ? bn + "pause.svg" : G0 + "play.svg" }) }),
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => F(-1), children: /* @__PURE__ */ i.jsx(As, { src: bn + "previous.svg" }) }),
            /* @__PURE__ */ i.jsx("button", { ref: m, type: "button", "aria-label": "下一句歌词", onClick: () => F(1), children: /* @__PURE__ */ i.jsx(As, { src: bn + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const tc = "/hmi-assets/apps-20261112/weather/", vt = (c, r, o, u) => ({ position: "absolute", left: c, top: r, width: o, height: u }), E9 = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], D9 = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], L9 = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function r8() {
  return /* @__PURE__ */ i.jsx(
    Re,
    {
      className: "hmi-weather-background",
      src: r2[0][0],
      candidates: r2,
      sizes: E8,
      alt: "",
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function Te({ x: c, y: r, width: o, size: u = 28, line: d = 42, weight: m = 400, dim: p = !1, center: y = !1, children: g, style: v }) {
  return /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-text", style: { ...vt(c, r, o, d), fontSize: u, lineHeight: `${d}px`, fontWeight: m, color: p ? "rgb(255 255 255 / .6)" : void 0, textAlign: y ? "center" : "left", ...v }, children: g });
}
function It({ name: c, x: r, y: o, size: u = 48, dim: d = !1 }) {
  return /* @__PURE__ */ i.jsx("img", { className: "hmi-weather-image", src: o2(`${tc}${c}.svg`), alt: "", draggable: "false", style: { ...vt(r, o, u, u), opacity: d ? 0.6 : 1 } });
}
function u8({ name: c, x: r, y: o }) {
  return /* @__PURE__ */ i.jsx(Re, { className: "hmi-weather-image", src: `${tc}${c}.png`, alt: "", draggable: "false", style: vt(r, o, 74, 74) });
}
function O0({ y: c, height: r, icon: o, title: u, divider: d = !0 }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-panel", style: vt(40, c, 1840, r) }),
    /* @__PURE__ */ i.jsx(It, { name: o, x: 72, y: c + 16, dim: !0 }),
    /* @__PURE__ */ i.jsx(Te, { x: 128, y: c + 19, width: 240, dim: !0, children: u }),
    d && /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-divider", style: vt(41, c + 79, 1838, 1) })
  ] });
}
function M9({ onClose: c, onFeedback: r }) {
  const [o, u] = R.useState(!1), d = (m) => r == null ? void 0 : r(m);
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-weather-app",
      "data-scrolled": o,
      "aria-label": "天气",
      "data-source-frame": "DC0C9F83-D316-4B60-9462-28CC89ABC1BE",
      onKeyDown: (m) => {
        m.key === "Escape" && (m.preventDefault(), m.stopPropagation(), c == null || c());
      },
      children: [
        /* @__PURE__ */ i.jsx(r8, {}),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-scroll", onScroll: (m) => u(m.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ i.jsx(r8, {}),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-location", style: vt(40, 103, 218, 66), onClick: () => d("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ i.jsx(It, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ i.jsx(Te, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ i.jsx(It, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-button", style: vt(318, 112, 120, 48), onClick: () => d("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ i.jsx(It, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ i.jsx(Te, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-button", style: vt(1641, 112, 239, 48), onClick: () => d("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ i.jsx(It, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ i.jsx(Te, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ i.jsx(Te, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ i.jsx("button", { className: "hmi-weather-alert", style: vt(369, 266, 140, 38), onClick: () => d("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ i.jsx(Te, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ i.jsx(Te, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ i.jsx(Te, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ i.jsx(It, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ i.jsx(Te, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: vt(875, 273, 123, 38), children: /* @__PURE__ */ i.jsx(Te, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ i.jsx(It, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ i.jsx(Te, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi", style: vt(938, 361, 60, 38), children: /* @__PURE__ */ i.jsx(Te, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
          /* @__PURE__ */ i.jsx(It, { name: "uv", x: 1079, y: 268 }),
          /* @__PURE__ */ i.jsx(Te, { x: 1135, y: 271, width: 140, children: "紫外线指数" }),
          /* @__PURE__ */ i.jsx(Te, { x: 1383, y: 271, width: 56, children: "中等" }),
          /* @__PURE__ */ i.jsx(It, { name: "visibility", x: 1079, y: 356 }),
          /* @__PURE__ */ i.jsx(Te, { x: 1135, y: 359, width: 84, children: "能见度" }),
          /* @__PURE__ */ i.jsx(Te, { x: 1371, y: 359, width: 68, children: "10km" }),
          /* @__PURE__ */ i.jsx(It, { name: "uv", x: 1520, y: 268 }),
          /* @__PURE__ */ i.jsx(Te, { x: 1576, y: 271, width: 56, children: "风" }),
          /* @__PURE__ */ i.jsx(Te, { x: 1740, y: 271, width: 140, children: "西南风13级" }),
          /* @__PURE__ */ i.jsx(It, { name: "visibility", x: 1520, y: 356 }),
          /* @__PURE__ */ i.jsx(Te, { x: 1576, y: 359, width: 56, children: "气压" }),
          /* @__PURE__ */ i.jsx(Te, { x: 1754, y: 359, width: 126, children: "1,004 hPa" }),
          [1038, 1479].map((m) => /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-divider", style: vt(m, 268, 1, 136) }, m)),
          /* @__PURE__ */ i.jsx(O0, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ i.jsx(It, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ i.jsx(Te, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ i.jsx(It, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ i.jsx(Te, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-chart", style: vt(40, 870, 1840, 160), children: /* @__PURE__ */ i.jsx("img", { src: o2(`${tc}temperature-curve.svg`), alt: "", draggable: "false", style: vt(120, 8, 1733, 80) }) }),
          E9.map(([m, p, y, g, v, S]) => /* @__PURE__ */ i.jsxs(wn.Fragment, { children: [
            /* @__PURE__ */ i.jsx(Te, { x: g, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ i.jsx(u8, { name: p, x: g + 23, y: 692 }),
            /* @__PURE__ */ i.jsx(Te, { x: g, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-chart-point", style: vt(g + 54, v, 12, 12) }),
            /* @__PURE__ */ i.jsxs(Te, { x: g, y: S, width: 120, size: 32, line: 48, center: !0, children: [
              y,
              "°"
            ] })
          ] }, m)),
          /* @__PURE__ */ i.jsx(O0, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          D9.map(([m, p, y, g], v) => /* @__PURE__ */ i.jsxs("div", { className: `hmi-weather-day${v === 0 ? " is-past" : ""}`, style: vt(100 + v * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ i.jsx(Te, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ i.jsx(Te, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: p }),
            /* @__PURE__ */ i.jsx(u8, { name: y, x: 23, y: 160 }),
            /* @__PURE__ */ i.jsx(Te, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: g }),
            /* @__PURE__ */ i.jsx(Te, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-temperature-track", style: vt(54, 368, 12, 108), children: /* @__PURE__ */ i.jsx("span", {}) }),
            /* @__PURE__ */ i.jsx(Te, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi", style: vt(30, 550, 60, 38), children: /* @__PURE__ */ i.jsx(Te, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, p)),
          /* @__PURE__ */ i.jsx(O0, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          L9.map(([m, p, y], g) => /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-index", style: vt(80 + g * 360, 1966, 320, 148), onClick: () => d(`${y}原稿示例：${p}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ i.jsx(It, { name: m, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ i.jsx(Te, { x: 112, y: 33, width: 196, weight: 600, children: p }),
            /* @__PURE__ */ i.jsx(Te, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: y })
          ] }, m))
        ] }) })
      ]
    }
  );
}
const Ms = "/hmi-assets/apps-20261112/surround/", o8 = /* @__PURE__ */ new WeakMap();
function hi({ name: c, selected: r = !1, className: o = "" }) {
  return /* @__PURE__ */ i.jsx("img", { className: `hmi-surround-icon ${o}`, src: o2(`${Ms}${c}${r ? "-selected" : ""}.svg`), alt: "", draggable: "false" });
}
function f8({ value: c, onChange: r, kind: o, label: u }) {
  const d = o === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ i.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${o}`, role: "group", "aria-label": u, children: ["front", "rear"].map((m, p) => /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": d[p], "aria-pressed": c === m, onClick: () => r(m), children: /* @__PURE__ */ i.jsx(hi, { name: `${o}-${m}`, selected: c === m }) }, m)) });
}
function T9({ scene: c, vehicleSnapshot: r, onClose: o, onOverhead: u, onFeedback: d }) {
  const [m, p] = R.useState(() => o8.get(c) || { camera: "front", wheel: "rear" }), y = (v, S) => {
    p((x) => {
      const z = { ...x, [v]: S };
      return c && typeof c == "object" && o8.set(c, z), z;
    }), v === "camera" ? d == null || d(S === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : d == null || d(S === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, g = (v) => {
    v.key === "Escape" && o && (v.preventDefault(), v.stopPropagation(), o());
  };
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (c == null ? void 0 : c.id) || (r == null ? void 0 : r.id),
      onKeyDown: g,
      children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ i.jsx(Re, { className: "hmi-surround-ground", src: `${Ms}ground.png`, designWidth: 610, alt: "", draggable: "false", fetchPriority: "high" }) }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ i.jsx(Re, { className: "hmi-surround-front-image", src: `${Ms}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ i.jsx(Re, { className: "hmi-surround-wheel-left-image", src: `${Ms}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsx(Re, { className: "hmi-surround-wheel-right-image", src: `${Ms}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => d == null ? void 0 : d("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ i.jsx(hi, { name: "mirror" }) }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => d == null ? void 0 : d("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ i.jsx(hi, { name: "settings" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: u, children: [
            /* @__PURE__ */ i.jsx(hi, { name: "top-view" }),
            /* @__PURE__ */ i.jsx(hi, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => d == null ? void 0 : d("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ i.jsx(hi, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ i.jsx(f8, { kind: "camera", label: "摄像头方向", value: m.camera, onChange: (v) => y("camera", v) }),
        /* @__PURE__ */ i.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ i.jsx(f8, { kind: "wheel", label: "近轮视角", value: m.wheel, onChange: (v) => y("wheel", v) })
      ]
    }
  );
}
const k9 = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function B9({ open: c, snapshot: r, store: o, onClose: u }) {
  const d = R.useRef(null);
  R.useEffect(() => {
    var y;
    if (!c) return;
    const p = document.activeElement;
    return (y = d.current.querySelector("input")) == null || y.focus({ preventScroll: !0 }), () => {
      const g = p != null && p.isConnected && p.matches('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') && !p.closest("[hidden],[inert]") ? p : document.querySelector('.hmi-dock button[aria-label="音量调节"]');
      g == null || g.focus({ preventScroll: !0 });
    };
  }, [c]);
  const m = (p) => {
    if (p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), u()), p.key !== "Tab") return;
    const y = [...d.current.querySelectorAll("input")], g = y.indexOf(document.activeElement);
    p.shiftKey && g === 0 ? (p.preventDefault(), y[y.length - 1].focus()) : !p.shiftKey && g === y.length - 1 && (p.preventDefault(), y[0].focus());
  };
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (p) => {
    p.target === p.currentTarget && u();
  }, children: /* @__PURE__ */ i.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: d, onKeyDown: m, children: k9.map(([p, y, g], v) => {
    const S = p === "mediaVolume" && r.session.muted ? 0 : r.values[p];
    return /* @__PURE__ */ i.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + v * 112 }, children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * S / 100 } }),
      /* @__PURE__ */ i.jsx("img", { className: S < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-volume-channel-label", style: { color: S < 20 ? "#fff" : "#000" }, children: y }),
      /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: S }),
      /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": `${y}音量`, min: "0", max: "100", step: "1", value: S, onChange: (x) => o.set(p, Number(x.target.value)) })
    ] }, p);
  }) }) });
}
const d8 = (c) => JSON.parse(JSON.stringify(c));
function _s(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(_s), Object.freeze(c)), c;
}
const Fl = _s({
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
  ...N7
}), js = _s({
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
_s(Object.fromEntries(
  Object.entries(Fl).map(([c, r]) => [c, r.default])
));
const F0 = ["frontLeft", "frontRight", "rearLeft", "rearRight"], U0 = (c, r) => Math.abs(c - r) < 1e-4;
function m8(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function z9(c, r) {
  return r.reduce((o, u) => o == null ? void 0 : o[u], c);
}
function N9(c, r) {
  return c.reduceRight((o, u) => ({ [u]: o }), r);
}
function _9(c, r = 0.1) {
  const o = F0.map((u) => c[u]);
  return o.every((u) => U0(u, 0)) ? "closed" : o.every((u) => U0(u, 1)) ? "open" : o.every((u) => U0(u, r)) ? "vent" : "mixed";
}
function ui(c, r, o = Fl) {
  const u = Object.prototype.hasOwnProperty.call(o, c) ? o[c] : null;
  if (!u) throw new RangeError(`Unknown HMI setting: ${c}`);
  if (u.type === "boolean") {
    if (typeof r != "boolean") throw new TypeError(`${c} requires a boolean`);
    return r;
  }
  if (u.type === "choice") {
    if (!u.choices.includes(r)) throw new RangeError(`Unknown ${c} option: ${r}`);
    return r;
  }
  const d = typeof r == "string" && r.trim() ? Number(r) : r;
  if (typeof d != "number" || !Number.isFinite(d)) throw new TypeError(`${c} requires a finite number`);
  const m = Math.max(u.min, Math.min(u.max, d));
  return u.min + Math.round((m - u.min) / u.step) * u.step;
}
function R9({ scene: c, initialValues: r = {}, initialSession: o = {}, initialNavigation: u = {}, ventPosition: d = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(d) || d <= 0 || d >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const m = Object.fromEntries(Object.entries(Fl).filter(([, D]) => !D.scene).map(([D, W]) => [D, W.default]));
  for (const [D, W] of Object.entries(r)) {
    const q = ui(D, W);
    if (Fl[D].scene)
      throw new TypeError(`Initialize ${D} through VehicleScene.initialState`);
    m[D] = q;
  }
  const p = Object.fromEntries(Object.entries(js).map(([D, W]) => [D, W.default]));
  for (const [D, W] of Object.entries(o)) p[D] = ui(D, W, js);
  const y = Fl.mediaVolume;
  let g = y ? m.mediaVolume > y.min ? m.mediaVolume : y.default : null;
  y && m.mediaVolume <= y.min && (p.muted = !0);
  const v = new Map(Cn.map((D) => [D.key, D])), S = {
    category: v.has(u.category) ? u.category : "quick",
    subpages: Object.fromEntries(Cn.map((D) => {
      var q;
      const W = (q = u.subpages) == null ? void 0 : q[D.key];
      return [D.key, D.tabs.some((k) => k.key === W) ? W : D.tabs[0].key];
    }))
  }, x = /* @__PURE__ */ new Map();
  function z(D, W) {
    const q = v.get(D);
    if (!q) throw new RangeError(`Unknown settings category: ${D}`);
    const k = W ?? S.subpages[D];
    if (!q.tabs.some((U) => U.key === k)) throw new RangeError(`Unknown ${D} settings tab: ${k}`);
    return `${D}/${k}`;
  }
  const T = /* @__PURE__ */ new Set();
  let V = !1, F = c.getSnapshot(), X, H;
  function _() {
    if (V) return;
    const D = JSON.stringify([m, p, S, F.id, F.state]);
    if (D === X) return;
    X = D;
    const W = d8(F.state), q = { ...m };
    for (const [k, U] of Object.entries(Fl)) {
      const J = m8(U);
      if (!J) continue;
      const oe = z9(W, J.path);
      q[k] = ui(k, U.type === "range" ? Number((oe * J.scale).toFixed(6)) : oe);
    }
    H = _s({
      values: q,
      vehicle: W,
      windowMode: _9(W.windows, d),
      sceneId: F.id,
      session: { ...p },
      navigation: d8(S)
    });
    for (const k of T) k(H);
  }
  _();
  const ee = c.subscribe((D) => {
    F = D, _();
  });
  function le(D, W) {
    if (V) return H;
    const q = ui(D, W), k = Fl[D];
    if (k.scene) {
      const U = m8(k), J = N9(U.path, k.type === "range" ? q / U.scale : q);
      D === "sunroof" && (J.sunroofVent = !1), c.setState(J);
    } else
      m[D] = q, D === "mediaVolume" && (q > y.min ? (g = q, p.muted = !1) : p.muted = !0), _();
    return H;
  }
  function K(D, W) {
    if (V) return H;
    if (!F0.includes(D)) throw new RangeError(`Unknown vehicle window: ${D}`);
    if (!Number.isFinite(W)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [D]: Math.max(0, Math.min(1, W)) } }), H;
  }
  function he(D) {
    if (V) return H;
    const W = { "windows.open": 1, "windows.close": 0, "windows.vent": d };
    if (Object.prototype.hasOwnProperty.call(W, D))
      c.setState({ windows: Object.fromEntries(F0.map((q) => [q, W[D]])) });
    else if (D === "lock" || D === "unlock")
      c.setState({ locked: D === "lock" });
    else if (D === "trunk.open" || D === "trunk.close")
      c.setState({ doors: { trunk: D === "trunk.open" ? 1 : 0 } });
    else if (D === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${D}`);
    return H;
  }
  function P(D, W) {
    if (V) return H;
    const q = ui(D, W, js);
    return D === "muted" && y && (q && m.mediaVolume > y.min && (g = m.mediaVolume), !q && m.mediaVolume <= y.min && (m.mediaVolume = g)), p[D] = q, _(), H;
  }
  return {
    getSnapshot: () => H,
    subscribe(D) {
      return V ? () => {
      } : (T.add(D), D(H), () => T.delete(D));
    },
    set: le,
    setSession: P,
    selectMusicTrack(D) {
      return V || (p.trackIndex = ui("trackIndex", D, js), p.musicProgress = p.trackIndex === 0 ? js.musicProgress.default : 0, _()), H;
    },
    toggleMute() {
      return P("muted", !p.muted);
    },
    navigate(D, W) {
      if (V) return H;
      const q = z(D, W).slice(D.length + 1);
      return S.category = D, S.subpages[D] = q, _(), H;
    },
    getScroll(D, W) {
      return x.get(z(D, W)) ?? 0;
    },
    setScroll(D, W, q) {
      if (!V) {
        if (!Number.isFinite(q)) throw new TypeError("Settings scroll position requires a finite number");
        x.set(z(D, W), Math.max(0, q));
      }
    },
    toggle(D) {
      var W;
      if (V) return H;
      if (((W = Fl[D]) == null ? void 0 : W.type) !== "boolean") throw new TypeError(`${D} is not a toggle`);
      return le(D, !H.values[D]);
    },
    setWindow: K,
    command: he,
    dispose() {
      V || (V = !0, ee(), T.clear());
    }
  };
}
const q8 = (c) => `/hmi-assets/bitmaps/${c}.png`, H8 = "/hmi-assets/bitmaps/purple-vehicle-preview", O9 = "/hmi-assets/bitmaps/approved-vehicle-home";
function q0({ source: c = H8, fallbackSource: r = q8("purple-vehicle-reference"), fetchPriority: o = "low", ...u }) {
  const [d, m] = R.useState(0);
  return /* @__PURE__ */ i.jsxs("picture", { children: [
    d === 0 && /* @__PURE__ */ i.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ i.jsx(
      "img",
      {
        ...u,
        src: d < 2 ? `${c}.webp` : r,
        decoding: "async",
        fetchPriority: o,
        onError: () => m((p) => Math.min(p + 1, 2))
      }
    )
  ] });
}
const s2 = (c) => `/hmi-assets/icons/${c}.svg`, Es = ["single", "dual", "triple", "map"], n2 = l7, h8 = new Set(Cn.map((c) => c.key)), U9 = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], q9 = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", Da = wn.memo(function({ active: r, children: o }) {
  const u = R.useRef(!1);
  return r && (u.current = !0), u.current ? o : null;
}, (c, r) => !c.active && !r.active), H9 = wn.memo(j7);
function Z9({ weights: c }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const G9 = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function Y9({ scene: c, snapshot: r, opacity: o, active: u, onFeedback: d }) {
  const m = r.state, p = (y, g) => {
    const v = m.doors[y] ? 0 : 1;
    if (v && m.locked) {
      d("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [y]: v } }), d(`${g}状态：${v ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-vehicle-controls", inert: !u, style: { opacity: o }, children: [
    G9.map(([y, g, v, S]) => /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: v, top: S },
        "aria-pressed": !!m.doors[y],
        onClick: () => p(y, g),
        children: g
      },
      y
    )),
    /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": m.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": m.locked,
        onClick: () => {
          c.setState({ locked: !m.locked }), d(m.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: m.locked ? /* @__PURE__ */ i.jsx("img", { src: s2("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ i.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
          /* @__PURE__ */ i.jsx("rect", { x: "12", y: "21", width: "24", height: "18", rx: "3" }),
          /* @__PURE__ */ i.jsx("path", { d: "M16 21v-5a8 8 0 0 1 15.5-3" }),
          /* @__PURE__ */ i.jsx("circle", { cx: "24", cy: "30", r: "1" })
        ] })
      }
    ),
    /* @__PURE__ */ i.jsx(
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
        children: /* @__PURE__ */ i.jsx("img", { src: s2("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ i.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!m.doors.trunk, onClick: () => p("trunk", "后备门"), children: /* @__PURE__ */ i.jsx("img", { src: s2("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function H0(c, r = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: r, visibility: r <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function Q9() {
  const c = new URLSearchParams(location.search), r = c.get("app") === "music" ? "music" : Object.prototype.hasOwnProperty.call(zt, c.get("mode")) ? c.get("mode") : "triple", o = c.has("capture"), [u, d] = R.useState(r), [m, p] = R.useState(() => ({ ...zt[r], mode: r, settled: !0 })), [y, g] = R.useState(1), [v, S] = R.useState(() => window.devicePixelRatio || 1), [x, z] = R.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [T] = R.useState(() => new t8({ initialState: { locked: !1 } })), [V, F] = R.useState(() => T.getSnapshot()), [X] = R.useState(() => new t8({ initialState: { locked: !1 } })), [H] = R.useState(() => R9({ scene: X, initialNavigation: {
    category: c.get("settings"),
    subpages: { [c.get("settings")]: c.get("tab") }
  } })), _ = R.useSyncExternalStore(H.subscribe, H.getSnapshot), { playing: ee, temperature: le, trackIndex: K, muted: he } = _.session, P = _.navigation.category, D = _.values.systemTheme === "light" ? "light" : "dark", W = D === "light" ? "/hmi-assets/bitmaps/map-light.webp" : q8("map"), [q, k] = R.useState(h8.has(c.get("settings")) && !n2.includes(c.get("app"))), [U, J] = R.useState(c.get("app") !== "music" && n2.includes(c.get("app")) ? c.get("app") : null), [oe, Ce] = R.useState(c.get("volume") === "1"), [N, I] = R.useState(!1), ce = R.useRef(null), we = R.useCallback((b) => {
    ce.current = b.currentTarget, I(!0);
  }, []), ge = R.useCallback(() => {
    I(!1), requestAnimationFrame(() => {
      var b;
      return (b = ce.current) == null ? void 0 : b.focus({ preventScroll: !0 });
    });
  }, []), w = R.useRef(location.href), Y = R.useRef(null), ae = R.useRef(null), te = R.useRef(null), pe = R.useRef(null), ye = R.useRef(null), Le = R.useRef(null), it = R.useRef(null), Me = U || (q ? "settings" : u === "music" ? "music" : "home"), gl = R.useRef(Me);
  R.useLayoutEffect(() => {
    const b = gl.current;
    if (b === Me) return;
    let j = "dock";
    b === "climate" && Me === "seat" ? j = "next-tab" : b === "seat" && Me === "climate" ? j = "previous-tab" : b !== "home" && Me !== "home" && (j = "peer"), it.current.dataset.navigation = j, gl.current = Me;
  }, [Me]);
  const _t = R.useRef(null), Wl = R.useRef(null), va = R.useRef(null), mt = R.useRef(null), Gt = R.useRef(null), Ua = R.useRef(!1), [Ct, Rs] = R.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), We = Ct.progress > 1e-3 || Ct.target === 1 || Ct.dragging, Sn = We || Me === "apps" || Me === "weather", Si = Me === "home" && u === "single", qa = R.useCallback((b) => {
    var $, ne;
    b && !(($ = _t.current) != null && $.getSnapshot().progress) && (va.current = document.activeElement), (ne = _t.current) == null || ne.setOpen(b);
    const j = new URL(location.href);
    b ? j.searchParams.set("panel", "control") : j.searchParams.delete("panel"), history.replaceState(null, "", j);
  }, []), Ha = R.useCallback(() => qa(!1), [qa]);
  R.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), j = u5({ initialOpen: c.get("panel") === "control", reducedMotion: b.matches, onFrame: Rs });
    _t.current = j;
    const $ = () => j.setReducedMotion(b.matches), ne = () => document.hidden ? j.pause() : j.resume();
    return b.addEventListener("change", $), document.addEventListener("visibilitychange", ne), () => {
      b.removeEventListener("change", $), document.removeEventListener("visibilitychange", ne), j.dispose();
    };
  }, []), R.useEffect(() => {
    var b, j, $;
    if (Ct.settled) {
      if (Ct.progress === 1)
        va.current || (va.current = document.querySelector(".hmi-control-center-trigger")), (b = Wl.current) == null || b.focus({ preventScroll: !0 });
      else if (va.current || (j = Wl.current) != null && j.contains(document.activeElement)) {
        const ne = va.current;
        va.current = null, ($ = ne != null && ne.isConnected && ne.tabIndex >= 0 && !ne.closest("[hidden],[inert]") ? ne : document.querySelector(".hmi-control-center-trigger")) == null || $.focus({ preventScroll: !0 });
      }
    }
  }, [Ct.settled, Ct.progress]);
  const [tt, Os] = R.useState(!1), [vl, An] = R.useState(null), [yl, Us] = R.useState(!1), [Ai, ji] = R.useState(0), [m2, bl] = R.useState("正在加载 3D 车模…"), wt = o && c.has("preview") && window.parent !== window, Yt = R.useRef(null), [bt, h2] = R.useState(!wt), Za = yl && !vl && V.status === "connected";
  R.useEffect(() => {
    if (vl !== "load" || !tt) return;
    const b = () => ji((j) => j + 1);
    return window.addEventListener("online", b, { once: !0 }), () => window.removeEventListener("online", b);
  }, [vl, tt]), R.useLayoutEffect(() => {
    var re;
    if (!wt) return;
    const b = window.location.origin, j = ({ origin: _e, source: rt, data: Ut }) => {
      _e !== b || rt !== window.parent || Ut === "hmi:activate-vehicle" && h2(!0);
    };
    window.addEventListener("message", j), window.parent.postMessage("hmi:runtime-ready", b);
    const $ = (re = Le.current) == null ? void 0 : re.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let ne = !1;
    const de = () => {
      ne || (ne = !0, window.parent.postMessage("hmi:interface-ready", b));
    };
    Yt.current = de;
    const me = window.setTimeout(de, 1200);
    return !$ || $.complete && $.naturalWidth ? de() : $.addEventListener("load", de, { once: !0 }), () => {
      window.clearTimeout(me), $ == null || $.removeEventListener("load", de), window.removeEventListener("message", j), Yt.current = null;
    };
  }, [wt]), R.useEffect(() => {
    bt && !q && !U && zt[u].panes.vehicle.opacity > 0 && m.panes.vehicle.opacity > 0.01 ? Os(!0) : tt && !yl && (window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), Os(!1), ji((j) => j + 1));
  }, [bt, q, U, u, m.panes.vehicle.opacity, tt, yl]), R.useEffect(() => {
    if (!tt) return;
    const b = new AbortController();
    let j;
    const $ = ye.current;
    An(null), Us(!1), bl("正在加载 3D 车模…");
    const ne = () => {
      b.signal.aborted || An((me) => me || "context");
    };
    $.addEventListener("webglcontextlost", ne);
    async function de() {
      const me = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, { createVehicleRenderer: re } = await import(
        /* @vite-ignore */
        me
      );
      if (b.signal.aborted) return;
      const _e = await re({
        createAccessMotion: y7,
        canvas: $,
        signal: b.signal,
        onLoadStatus: (rt) => {
          b.signal.aborted || bl(rt);
        },
        onFirstFrame: () => {
          var rt;
          b.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), Us(!0), (rt = Yt.current) == null || rt.call(Yt));
        },
        invalidate: () => {
          var rt;
          return (rt = te.current) == null ? void 0 : rt.invalidate();
        }
      });
      if (b.signal.aborted) {
        _e.dispose();
        return;
      }
      j = T.connect(_e);
    }
    return de().catch((me) => {
      b.signal.aborted || (console.error("HMI vehicle", me), window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), An(me.code === "vehicle-gpu-unavailable" ? "unavailable" : "load"));
    }), () => {
      b.abort(), $.removeEventListener("webglcontextlost", ne), j == null || j();
    };
  }, [tt, Ai, T]), R.useLayoutEffect(() => {
    const b = m.panes.vehicle, j = b.opacity > 0 && b.x < 1920 && b.x + b.width > 0, $ = () => T.updateFrame({ ...m, theme: D, present: j && !q && !U && !document.hidden, display: { scale: y, pixelRatio: window.devicePixelRatio || 1 } });
    return $(), document.addEventListener("visibilitychange", $), () => document.removeEventListener("visibilitychange", $);
  }, [m, y, T, q, U, D]);
  const Rt = R.useCallback((b) => z(b), []), Il = R.useCallback(() => {
    k(!1);
    const b = new URL(location.href);
    b.searchParams.delete("settings"), b.searchParams.delete("tab"), history.replaceState(null, "", b);
  }, []), Ga = R.useCallback(() => {
    const { category: b, subpages: j } = H.getSnapshot().navigation, $ = new URL(location.href);
    $.searchParams.delete("app"), $.searchParams.delete("volume"), $.searchParams.set("settings", b), j[b] !== "main" ? $.searchParams.set("tab", j[b]) : $.searchParams.delete("tab"), history.replaceState(null, "", $);
  }, [H]), ya = R.useCallback((b, j, $) => {
    const { navigation: ne, values: de } = H.getSnapshot();
    bi(ga(b, j ?? ne.subpages[b], de.systemTheme === "light", de.drivingMode), $);
  }, [H]), Qt = R.useCallback((b, j) => {
    bi(Na(b, H.getSnapshot().values.systemTheme === "light"), j);
  }, [H]);
  R.useEffect(() => {
    if (U !== "seat" && U !== "climate") return;
    const b = D === "light", j = U === "seat" ? "climate" : "seat";
    return fi(Na(U, b), Na(j, b));
  }, [U, D]), R.useEffect(() => {
    if (q || N) return;
    const b = D === "light";
    if (U === "apps")
      return fi(Na("apps", b), [
        ...Na("map", b),
        ...Na("music", b)
      ], 350);
    if (!U) {
      if (u === "music")
        return fi([], Na("immersive", b), 480);
      if (u === "dual" || u === "map")
        return fi([], Na("music", b), 250);
      if (u === "single" && bt)
        return fi([], [
          ...Na("map", b),
          Na("music", b)[0],
          ...ga("energy", "charge", b)
        ], 600);
    }
  }, [q, U, N, u, D, bt]);
  const jn = R.useCallback((b, j) => {
    b === "vehicle" ? ya(H.getSnapshot().navigation.category, void 0, j) : Qt(b, j);
  }, [H, ya, Qt]), ba = R.useCallback((b = H.getSnapshot().navigation.category, j) => {
    Ha(), I(!1), ae.current = document.activeElement, H.navigate(h8.has(b) ? b : "quick", j), ya(b, j, "high"), k(!0), J(null), Ce(!1), Ga(), z("设置更改会在本次会话中保留。");
  }, [H, Ga, ya]), p2 = R.useCallback((b, j) => {
    ya(b, j, "high"), H.navigate(b, j), Ga();
  }, [H, Ga, ya]), ea = R.useCallback((b) => {
    var $, ne, de, me;
    if (!Object.prototype.hasOwnProperty.call(zt, b)) return;
    b !== "single" && Qt("map", "high"), Ha(), I(!1), (ne = ($ = document.activeElement) == null ? void 0 : $.closest) != null && ne.call($, ".hmi-settings, .hmi-fullscreen-app") && ((de = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || de.focus({ preventScroll: !0 })), k(!1), J(null), Ce(!1), d(b), (me = te.current) == null || me.setMode(b);
    const j = new URL(location.href);
    j.searchParams.set("mode", b), j.searchParams.delete("settings"), j.searchParams.delete("tab"), j.searchParams.delete("app"), j.searchParams.delete("volume"), history.replaceState(null, "", j);
  }, [Qt]), Ya = R.useCallback(() => {
    var de, me, re;
    const b = new URLSearchParams(location.search);
    I(!1), (de = _t.current) == null || de.setOpen(b.get("panel") === "control");
    const j = n2.includes(b.get("app")) ? b.get("app") : null;
    J(j === "music" ? null : j), Ce(b.get("volume") === "1");
    const $ = Cn.find((_e) => _e.key === b.get("settings"));
    if (k(!!$ && !j), $) {
      const _e = (me = $.tabs.find((rt) => rt.key === b.get("tab"))) == null ? void 0 : me.key;
      H.navigate($.key, _e);
    }
    const ne = j === "music" ? "music" : Object.prototype.hasOwnProperty.call(zt, b.get("mode")) ? b.get("mode") : "triple";
    d(ne), (re = te.current) == null || re.setMode(ne);
  }, [H]), ht = R.useCallback((b) => {
    var ne, de, me;
    if (!n2.includes(b)) return;
    Qt(b, "high");
    const j = (de = (ne = document.activeElement) == null ? void 0 : ne.closest) == null ? void 0 : de.call(ne, ".hmi-seat-tabs,.hmi-climate-tabs");
    Ha(), I(!1);
    const $ = new URL(location.href);
    $.searchParams.has("app") || (w.current = location.href, Y.current = document.activeElement), $.searchParams.set("app", b), $.searchParams.delete("settings"), $.searchParams.delete("tab"), $.searchParams.delete("volume"), history.replaceState(null, "", $), b === "music" && (d("music"), (me = te.current) == null || me.setMode("music")), J(b === "music" ? null : b), k(!1), Ce(!1), j && ["climate", "seat"].includes(b) && requestAnimationFrame(() => {
      var re;
      (re = document.getElementById(`hmi-${b}-tab`)) == null || re.focus({ preventScroll: !0 });
    }), z(b === "apps" ? "应用中心" : b === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : b === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : b === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : b === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, [Qt]), En = R.useCallback(() => {
    const b = new URL(w.current);
    b.searchParams.delete("app"), b.searchParams.delete("volume"), history.replaceState(null, "", b), Ya(), requestAnimationFrame(() => {
      const j = Y.current, $ = j != null && j.isConnected && !j.closest("[hidden],[inert]") ? j : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      $ == null || $.focus({ preventScroll: !0 });
    });
  }, [Ya]), Dn = R.useCallback(() => {
    Ce(!1);
    const b = new URL(location.href);
    b.searchParams.delete("volume"), history.replaceState(null, "", b);
  }, []), Ei = R.useCallback(() => {
    Ce(!0);
    const b = new URL(location.href);
    b.searchParams.set("volume", "1"), history.replaceState(null, "", b);
  }, []);
  R.useEffect(() => (window.addEventListener("popstate", Ya), () => window.removeEventListener("popstate", Ya)), [Ya]), R.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), j = c5({ initialMode: r, reducedMotion: b.matches, onFrame(re) {
      var _e;
      re.settled && ((_e = T.frame) != null && _e.settled) && re.mode === T.frame.mode ? T.updateFrame({ ...T.frame, time: re.time, delta: re.delta }) : p(re);
    } });
    te.current = j, T.setInvalidator(j.invalidate);
    const $ = T.subscribe((re) => {
      var _e;
      F(re), (_e = j.invalidate) == null || _e.call(j);
    }), ne = () => j.setReducedMotion(b.matches), de = () => document.hidden ? j.pause() : j.resume();
    b.addEventListener("change", ne), document.addEventListener("visibilitychange", de);
    const me = (re) => {
      var rt;
      if (re.defaultPrevented) return;
      const _e = new URLSearchParams(location.search);
      if (_e.has("volume")) {
        re.key === "Escape" && (re.preventDefault(), Dn());
        return;
      }
      if (re.key === "Escape" && (((rt = _t.current) == null ? void 0 : rt.getSnapshot().progress) > 0 || _e.has("panel"))) {
        re.preventDefault(), Ha();
        return;
      }
      if (re.key === "Escape" && _e.has("app")) {
        re.preventDefault(), En();
        return;
      }
      if (re.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        re.preventDefault(), Il();
        const Ut = ae.current, wa = Ut != null && Ut.isConnected && !Ut.closest(".hmi-settings, [hidden], [inert]") ? Ut : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        wa == null || wa.focus({ preventScroll: !0 });
        return;
      }
      re.target instanceof Element && re.target.closest("input,textarea,select") || re.metaKey || re.ctrlKey || re.altKey || ["1", "2", "3", "4"].includes(re.key) && (re.preventDefault(), ea(Es[Number(re.key) - 1]));
    };
    return window.addEventListener("keydown", me), window.hmi = {
      setMode: ea,
      openSettings: ba,
      closeSettings: Il,
      openApp: ht,
      closeApp: En,
      openVolume: Ei,
      closeVolume: Dn,
      openControlCenter: () => qa(!0),
      closeControlCenter: Ha,
      getSnapshot: () => ({ layout: j.getSnapshot(), vehicle: T.getSnapshot(), settings: H.getSnapshot() }),
      scene: T,
      settings: H,
      connectVehicleRenderer(re) {
        var Ut;
        const _e = typeof re == "function" ? re({ canvas: ye.current, scene: T }) : re, rt = T.connect(_e);
        return j.setContinuous(!!_e), (Ut = j.invalidate) == null || Ut.call(j), () => {
          rt(), j.setContinuous(T.getSnapshot().status === "connected");
        };
      }
    }, () => {
      b.removeEventListener("change", ne), document.removeEventListener("visibilitychange", de), window.removeEventListener("keydown", me), $(), H.dispose(), X.dispose(), j.dispose(), T.dispose(), delete window.hmi;
    };
  }, []), R.useLayoutEffect(() => {
    const b = pe.current, j = (ne, de) => {
      var me, re;
      g(Math.max(0.05, Math.min(ne / 1920, de / 1080))), (re = (me = te.current) == null ? void 0 : me.invalidate) == null || re.call(me);
    };
    j(b.clientWidth, b.clientHeight);
    const $ = new ResizeObserver(([{ contentRect: ne }]) => {
      j(ne.width, ne.height);
    });
    return $.observe(b), () => $.disconnect();
  }, []), R.useEffect(() => {
    const b = window.matchMedia(`(resolution: ${v}dppx)`), j = () => S(window.devicePixelRatio || 1);
    return b.addEventListener("change", j), window.addEventListener("resize", j), () => {
      b.removeEventListener("change", j), window.removeEventListener("resize", j);
    };
  }, [v]);
  const { weights: Ke, panes: He } = m, Di = Me === "home" && m.camera.topWeight < 0.5 && He.vehicle.opacity > 0.5 && He.vehicle.x + He.vehicle.width > 1440, Mt = zt[u], Ln = Object.keys(Mt.panes).filter((b) => Mt.panes[b].opacity).sort((b, j) => Mt.panes[b].x - Mt.panes[j].x), Vt = Ln.length, st = He[Ln[0]], St = Vt === 1 ? m.split.position : st.x + st.width + 9, Qa = Vt === 3 ? He[Ln[2]].x - 9 : 1920, xl = Mt.camera.topWeight === 1, Va = Math.max(0, Math.min(1, (He.media.width - 628) / 646)), g2 = He.map.opacity > 0 || Mt.panes.map.opacity > 0, qs = He.media.opacity > 0 || Mt.panes.media.opacity > 0, Ma = Math.max(0, Math.min(1, (He.media.width - 1274) / 646)), Li = Math.max(0, Math.min(He.map.x + He.map.width, He.vehicle.x + He.vehicle.width) - Math.max(He.map.x, He.vehicle.x)), Cl = He.map.opacity * (1 - Math.min(1, Li / Math.min(He.map.width, He.vehicle.width)) * 0.88), Ve = q || !!U, Xa = tt || !Ve && He.vehicle.opacity > 0.01, wl = R.useRef({ entered: !1, restore: null });
  R.useEffect(() => {
    const b = wl.current, j = V.state.lights.mode, $ = m.camera.topWeight;
    if (b.restore !== null && j !== "lowBeam" && (b.restore = null), !b.entered && Za && !Ve && xl && $ >= 0.54)
      b.entered = !0, j === "off" || j === "auto" ? (b.restore = j, T.setState({ lights: { mode: "lowBeam" } })) : j === "position" && (b.restore = "position", T.setState({ lights: { mode: "lowBeam" } }));
    else if (b.entered && $ < 0.42 && !xl) {
      b.entered = !1;
      const ne = b.restore;
      b.restore = null, ne !== null && T.setState({ lights: { mode: ne } });
    }
  }, [m.camera.topWeight, xl, T, Ve, Za, V.state.lights.mode]);
  const ct = Pt[K] || Pt[0], Hs = `/hmi-assets/bitmaps/approved-vehicle-top-${D}`, Mn = Ke.single > 0.999, $a = {
    left: -111.015625 + 94.015625 * Ke.single,
    top: -67 * Ke.single,
    width: 1496.03125 + (1954 - 1496.03125) * Ke.single,
    height: 980 + 300 * Ke.single,
    opacity: 1 - Ke.triple
  }, xa = (b, j) => {
    var ne, de, me;
    if (b.target.closest("button") || (ne = mt.current) != null && ne.active) return;
    const $ = Le.current.getBoundingClientRect();
    j === "start" && b.currentTarget.setPointerCapture(b.pointerId), T.pointer({ phase: j, x: (b.clientX - $.left) / $.width * 2 - 1, y: (b.clientY - $.top) / $.height * 2 - 1 }), (me = (de = te.current) == null ? void 0 : de.invalidate) == null || me.call(de);
  }, Mi = (b) => {
    const j = it.current.getBoundingClientRect();
    return { x: (b.clientX - j.left) / y, y: (b.clientY - j.top) / y };
  }, Pl = (b) => {
    d(b);
    const j = new URL(location.href);
    j.searchParams.set("mode", b), b !== "music" && j.searchParams.delete("app"), history.replaceState(null, "", j);
  }, Zs = R.useCallback(() => H.setSession("playing", !H.getSnapshot().session.playing), [H]), Gs = H.selectMusicTrack, Tn = R.useCallback(() => ht("music"), [ht]), Fa = (b) => {
    const j = Gt.current;
    !j || b && b.pointerId !== j.id || (Gt.current = null, Pl(te.current.endSplitDrag({ cancel: !0 })), j.owner.hasPointerCapture(j.id) && j.owner.releasePointerCapture(j.id));
  }, Ca = (b) => {
    var me;
    if (b.button !== 0 || !b.isPrimary || Ve || We) return;
    if (Gt.current) {
      if (Gt.current.id !== b.pointerId) return;
      Fa(b);
    }
    const j = b.currentTarget, $ = Mi(b).x, ne = j.dataset.handle, de = ne === "main" ? St : ne === "second" ? Qa : void 0;
    (me = te.current) != null && me.beginSplitDrag($, b.timeStamp, ne, de) && (Gt.current = { id: b.pointerId, owner: j, x: $, clientX: b.clientX, scale: y, moved: !1 }, b.preventDefault(), j.setPointerCapture(b.pointerId));
  }, Ot = (b) => {
    var ne;
    const j = Gt.current;
    if (!j || j.id !== b.pointerId) return;
    const $ = j.x + (b.clientX - j.clientX) / j.scale;
    Math.abs($ - j.x) > 3 && (j.moved = !0), (ne = te.current) == null || ne.updateSplitDrag($, b.timeStamp);
  }, Ys = (b) => {
    const j = Gt.current;
    !j || j.id !== b.pointerId || (Ot(b), Gt.current = null, j.moved && (Ua.current = !0), Pl(te.current.endSplitDrag({ cancel: !j.moved })), j.owner.hasPointerCapture(j.id) && j.owner.releasePointerCapture(j.id));
  }, v2 = (b) => {
    const { frames: j, start: $ } = y8(u, b.currentTarget.dataset.handle), ne = { ArrowLeft: j[Math.max(0, $ - 1)].mode, ArrowRight: j[Math.min(3, $ + 1)].mode, Home: "triple", Enter: u === "dual" ? "triple" : "dual", " ": "dual" };
    ne[b.key] && (b.preventDefault(), ea(ne[b.key]));
  }, Ti = (b) => {
    var $;
    if (!b.isPrimary || b.button !== 0 || N || ((($ = mt.current) == null ? void 0 : $.id) === b.pointerId && en(b), mt.current || Gt.current && Gt.current.id !== b.pointerId) || (Ua.current = !1, oe || b.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const j = Mi(b);
    !We && V.status === "connected" && b.target.closest(".hmi-vehicle-pane") && j.y > 88 && (u !== "single" || j.x > 64) || !We && (Ve && j.y > 88 || b.target.closest("button") && j.y > 88) || We && b.target.closest("button") && !b.target.closest(".hmi-pull-dismiss") || (mt.current = { id: b.pointerId, x: j.x, y: j.y, time: b.timeStamp, active: !1, axis: null, open: We });
  }, Qs = (b) => {
    var me;
    const j = mt.current;
    if (!j || j.id !== b.pointerId) return;
    if (!b.buttons) {
      en(b);
      return;
    }
    const $ = Mi(b), ne = $.x - j.x, de = $.y - j.y;
    if (!j.active) {
      if (Math.max(Math.abs(ne), Math.abs(de)) < 9) return;
      if (!j.open && !Ve && ["single", "map"].includes(u) && Math.abs(ne) > Math.abs(de) * 1.2) {
        if (!((me = te.current) != null && me.beginSplitDrag(j.x, j.time))) {
          mt.current = null;
          return;
        }
        j.axis = "split";
      } else if (Math.abs(de) > Math.abs(ne) * 1.2 && (j.open || de > 0))
        j.axis = "pull", va.current = document.activeElement, _t.current.begin(j.y, j.time);
      else {
        mt.current = null;
        return;
      }
      j.active = !0, b.currentTarget.setPointerCapture(b.pointerId), T.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    b.preventDefault(), b.stopPropagation(), j.axis === "pull" ? _t.current.move($.y, b.timeStamp) : te.current.updateSplitDrag($.x, b.timeStamp);
  }, kn = (b) => {
    const j = mt.current;
    if (!(!j || j.id !== b.pointerId) && (mt.current = null, !!j.active)) {
      if (Ua.current = !0, b.preventDefault(), b.stopPropagation(), j.axis === "pull") {
        const $ = _t.current.release(b.timeStamp), ne = new URL(location.href);
        $ ? ne.searchParams.set("panel", "control") : ne.searchParams.delete("panel"), history.replaceState(null, "", ne);
      } else Pl(te.current.endSplitDrag());
      b.currentTarget.hasPointerCapture(b.pointerId) && b.currentTarget.releasePointerCapture(b.pointerId);
    }
  }, en = (b) => {
    const j = mt.current;
    !j || b && b.pointerId !== j.id || (mt.current = null, j != null && j.active && (j.axis === "pull" ? _t.current.cancel() : Pl(te.current.endSplitDrag({ cancel: !0 }))));
  };
  return R.useEffect(() => {
    const b = it.current;
    let j = 0, $ = 0;
    const ne = (me) => {
      if (N || oe || me.target.closest("input,textarea,select")) return;
      const re = _t.current.getSnapshot(), _e = b.getBoundingClientRect(), rt = (me.clientY - _e.top) / y <= 88, Ut = !Ve && !me.target.closest(".hmi-media-pane,.hmi-dock");
      if (re.target === 0 && (!rt && !Ut || re.progress > 0) || re.dragging) return;
      const wa = me.deltaY * (me.deltaMode === 1 ? 20 : me.deltaMode === 2 ? 600 : 1) / y;
      re.target === 0 && wa < 0 || re.target === 1 && wa > 0 || (me.preventDefault(), me.timeStamp - $ > 220 && (j = 0), j += wa, $ = me.timeStamp, Math.abs(j) > 100 && (qa(wa > 0), j = 0));
    }, de = () => {
      en(), Fa();
    };
    return b.addEventListener("wheel", ne, { passive: !1 }), window.addEventListener("blur", de), window.addEventListener("resize", de), () => {
      b.removeEventListener("wheel", ne), window.removeEventListener("blur", de), window.removeEventListener("resize", de);
    };
  }, [y, Ve, oe, N, qa]), /* @__PURE__ */ i.jsx(w8.Provider, { value: D === "light", children: /* @__PURE__ */ i.jsx(L8.Provider, { value: { scale: y, pixelRatio: v }, children: /* @__PURE__ */ i.jsxs("main", { className: `hmi-workbench ${o ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-viewport", ref: pe, children: /* @__PURE__ */ i.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * y, height: 1080 * y }, children: /* @__PURE__ */ i.jsxs("div", { ref: it, className: "hmi-stage", onClickCapture: (b) => {
      Ua.current && b.detail > 0 && (b.preventDefault(), b.stopPropagation(), Ua.current = !1);
    }, onPointerDownCapture: Ti, onPointerMoveCapture: Qs, onPointerUpCapture: kn, onPointerCancelCapture: en, onLostPointerCapture: (b) => {
      b.target === b.currentTarget && en(b);
    }, "data-control-center": We, "data-split-dragging": !!m.dragging, "data-mode": u, "data-view": Me, "data-theme": D, "data-settled": m.settled, "data-scene-id": T.id, style: { transform: `scale(${y})` }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-base-layer", inert: oe || N, "aria-hidden": oe || N, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-content-layer", inert: We, "aria-hidden": We, children: [
          (u === "map" || Ke.map > 0) && /* @__PURE__ */ i.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: Ke.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ i.jsx("img", { src: yi(W), decoding: "async", alt: "" }),
            /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          Xa && (u === "single" || Ke.single > 0) && /* @__PURE__ */ i.jsx("div", { className: "hmi-dock-underlay", style: { opacity: Ke.single }, children: /* @__PURE__ */ i.jsx(q0, { alt: "" }) }),
          /* @__PURE__ */ i.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": D === "light" && m.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: Ve || !Mt.panes.vehicle.opacity,
              "aria-hidden": Ve || !Mt.panes.vehicle.opacity,
              ref: Le,
              style: H0(He.vehicle),
              onPointerDown: (b) => xa(b, "start"),
              onPointerMove: (b) => xa(b, "move"),
              onPointerUp: (b) => xa(b, "end"),
              onPointerCancel: (b) => xa(b, "cancel"),
              children: [
                Xa && !Za && Ke.triple > 0 && /* @__PURE__ */ i.jsx(
                  q0,
                  {
                    className: "hmi-top-loading",
                    source: Hs,
                    fallbackSource: D === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: Ke.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  D
                ),
                Xa && !Za && Ke.triple < 1 && /* @__PURE__ */ i.jsx(
                  q0,
                  {
                    className: "hmi-purple-reference",
                    source: Mn ? O9 : H8,
                    style: Mn ? { inset: 0, width: "100%", height: "100%" } : $a,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": Ke.triple > 0.99,
                    draggable: "false"
                  },
                  Mn
                ),
                /* @__PURE__ */ i.jsx("canvas", { className: "hmi-vehicle-canvas", ref: ye, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: Za ? "visible" : "hidden" } }, Ai),
                !Za && /* @__PURE__ */ i.jsx("div", { className: "hmi-car-status", role: "status", children: vl === "unavailable" ? "当前设备显示车模图片，座舱功能仍可使用" : vl ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                  "实时车模暂未就绪 ",
                  /* @__PURE__ */ i.jsx("button", { onClick: () => ji((b) => b + 1), children: "继续加载" })
                ] }) : m2 }),
                /* @__PURE__ */ i.jsx(Z9, { weights: Ke }),
                /* @__PURE__ */ i.jsx(Y9, { scene: T, snapshot: V, opacity: Ke.triple, active: xl && Za, onFeedback: Rt })
              ]
            }
          ),
          /* @__PURE__ */ i.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: Ve || !Mt.panes.map.opacity, "aria-hidden": Ve, style: H0(He.map, Cl), children: /* @__PURE__ */ i.jsx(Da, { active: g2, children: /* @__PURE__ */ i.jsx(e7, { pane: He.map, weights: Ke, onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: Ve || !Mt.panes.media.opacity, "aria-hidden": Ve, style: H0(He.media), children: [
            /* @__PURE__ */ i.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - Va, visibility: Va === 1 ? "hidden" : void 0 }, inert: Va > 0.5, children: /* @__PURE__ */ i.jsx(Da, { active: qs, children: /* @__PURE__ */ i.jsx(
              H9,
              {
                playing: ee,
                onTogglePlay: Zs,
                trackIndex: K,
                onSelectTrack: Gs,
                onExpand: Tn,
                onFeedback: Rt
              }
            ) }) }),
            /* @__PURE__ */ i.jsx("div", { className: "hmi-wide-music", inert: Va <= 0.5, style: { opacity: Va, visibility: Va === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - Ma)}px,0,0)` }, children: /* @__PURE__ */ i.jsx(Da, { active: Va > 0 || u === "music", children: /* @__PURE__ */ i.jsx(
              S9,
              {
                snapshot: _,
                store: H,
                onFeedback: Rt,
                splitLibrary: Ma === 0,
                onOpenImmersive: Ma === 1 ? we : void 0
              }
            ) }) })
          ] }),
          /* @__PURE__ */ i.jsx(Da, { active: q, children: /* @__PURE__ */ i.jsx(x9, { open: q, page: P, onPageChange: p2, store: H, snapshot: _, onFeedback: Rt }) }),
          /* @__PURE__ */ i.jsx(Da, { active: U === "weather", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: U !== "weather", hidden: U !== "weather", children: /* @__PURE__ */ i.jsx(M9, { onClose: En, onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Da, { active: U === "surround", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "surround", hidden: U !== "surround", children: /* @__PURE__ */ i.jsx(T9, { onOverhead: () => ea("triple"), scene: T, vehicleSnapshot: V, onClose: En, onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Da, { active: U === "seat", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "seat", hidden: U !== "seat", children: /* @__PURE__ */ i.jsx(c7, { settings: H, onClimate: () => ht("climate"), onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Da, { active: U === "climate", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "climate", hidden: U !== "climate", children: /* @__PURE__ */ i.jsx(r7, { store: H, snapshot: _, onSeat: () => ht("seat"), onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Da, { active: U === "apps", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "apps", hidden: U !== "apps", children: /* @__PURE__ */ i.jsx(m7, { onOpenApp: ht, onOpenSettings: ba, onMap: () => ea("dual"), onFeedback: Rt }) }) })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: Ct.progress, pointerEvents: We ? "auto" : "none" } }),
        /* @__PURE__ */ i.jsxs(
          "section",
          {
            ref: Wl,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !We,
            "aria-hidden": !We,
            "data-progress": Ct.progress.toFixed(4),
            style: { transform: `translate3d(0,${(Ct.progress - 1) * 1080}px,0)`, visibility: We ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ i.jsx(Da, { active: We, children: /* @__PURE__ */ i.jsx(g7, { settings: H, scene: T, vehicle: V.state, onFeedback: Rt, onOpenSettings: ba, onOpenApp: ht, onClose: Ha, progress: Ct.progress }) }),
              /* @__PURE__ */ i.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: Ha })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx(
          w7,
          {
            darkArtwork: Sn || Di,
            singleWeight: Ve ? 1 : (Ke.single + (Ke.map || 0) + Ma * He.media.opacity) * (1 - Ct.progress) + Ct.progress,
            wirelessEnabled: _.values.wirelessCharging,
            onSwitch: () => ea(Es[(Es.indexOf(u) + 1) % Es.length]),
            onFeedback: Rt
          }
        ),
        /* @__PURE__ */ i.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": We, onClick: () => qa(!We), onKeyDown: (b) => {
          b.key === "ArrowDown" && (b.preventDefault(), qa(!0));
        } }),
        ["main", "second", "left", "right"].map((b) => {
          var re;
          const j = b === "left" || b === "right", $ = ((re = m.grab) == null ? void 0 : re.handle) === b, ne = b === "main" || (b === "second" ? Vt === 3 : Vt < 3 && (Vt !== 1 || (b === "left" ? Mt.split.position !== 0 : Mt.split.position !== 1920))), de = $ ? m.grab.position : j ? b === "left" ? 0 : 1920 : b === "second" ? Qa : St, me = Ve || We || !ne && !$;
          return /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "hmi-split-handle" + (j && !$ ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": b,
              hidden: me,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[b],
              style: { left: Math.max(14, Math.min(1896, de - 5)) },
              onPointerDown: Ca,
              onPointerMove: Ot,
              onPointerUp: Ys,
              onPointerCancel: Fa,
              onLostPointerCapture: Fa,
              onKeyDown: v2,
              onDoubleClick: () => ea("triple"),
              children: /* @__PURE__ */ i.jsx("img", { src: s2(q9), alt: "" })
            },
            b
          );
        }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": Sn || Si, style: !Ve && !We ? { "--hmi-dock-underlay-opacity": Ke.triple } : void 0, children: /* @__PURE__ */ i.jsx(
          C7,
          {
            playing: ee,
            onTogglePlay: () => H.setSession("playing", !ee),
            temperature: le,
            track: ct,
            progress: _.session.musicProgress / 299 * 100,
            onNext: () => Gs((K + 1) % Pt.length),
            muted: he,
            onVolume: Ei,
            onClimate: () => ht("climate"),
            onApps: () => ht("apps"),
            onArtworkIntent: jn,
            onTemperatureChange: (b) => H.setSession("temperature", b),
            onHome: () => ea("triple"),
            onSeat: () => ht("seat"),
            onMap: () => ea("dual"),
            onMedia: () => ht("music"),
            onSurround: () => ht("surround"),
            onWeather: () => ht("weather"),
            onVehicle: () => ba(P),
            onFeedback: Rt
          }
        ) })
      ] }),
      /* @__PURE__ */ i.jsx(Da, { active: oe, children: /* @__PURE__ */ i.jsx(B9, { open: oe, snapshot: _, store: H, onClose: Dn }) }),
      N && /* @__PURE__ */ i.jsx(
        j9,
        {
          liked: _.session.musicLiked,
          onClose: ge,
          onToggleFavorite: () => H.setSession("musicLiked", !H.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !o && /* @__PURE__ */ i.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ i.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        Es.map((b, j) => /* @__PURE__ */ i.jsxs("button", { "aria-pressed": !Ve && u === b, onClick: () => ea(b), children: [
          U9[j],
          /* @__PURE__ */ i.jsx("kbd", { children: j + 1 })
        ] }, b)),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": q, onClick: () => ba(P), children: "车辆设置" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-motion-status", role: "status", children: Ct.dragging ? "拖动中" : Ct.settled ? m.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ i.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: x })
    ] })
  ] }) }) });
}
let ks, Z8 = !1;
window.parent !== window && window.addEventListener("message", ({ origin: c, source: r, data: o }) => {
  c !== location.origin || r !== window.parent || o !== "hmi:dispose" || (Z8 = !0, window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), ks == null || ks.unmount());
});
I5().then(() => {
  Z8 || (ks = l5.createRoot(document.getElementById("hmi-root")), ks.render(/* @__PURE__ */ i.jsx(Q9, {})));
});

function ar(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var ks = { exports: {} }, b0 = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var F8;
function nr() {
  if (F8) return b0;
  F8 = 1;
  var c = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function u(o, f, h) {
    var p = null;
    if (h !== void 0 && (p = "" + h), f.key !== void 0 && (p = "" + f.key), "key" in f) {
      h = {};
      for (var y in f)
        y !== "key" && (h[y] = f[y]);
    } else h = f;
    return f = h.ref, {
      $$typeof: c,
      type: o,
      key: p,
      ref: f !== void 0 ? f : null,
      props: h
    };
  }
  return b0.Fragment = r, b0.jsx = u, b0.jsxs = u, b0;
}
var Y8;
function ir() {
  return Y8 || (Y8 = 1, ks.exports = nr()), ks.exports;
}
var l = ir(), Ms = { exports: {} }, be = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var V8;
function lr() {
  if (V8) return be;
  V8 = 1;
  var c = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), h = Symbol.for("react.consumer"), p = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), _ = Symbol.iterator;
  function D(A) {
    return A === null || typeof A != "object" ? null : (A = _ && A[_] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var G = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, W = Object.assign, Y = {};
  function H(A, Q, le) {
    this.props = A, this.context = Q, this.refs = Y, this.updater = le || G;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(A, Q) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, Q, "setState");
  }, H.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function N() {
  }
  N.prototype = H.prototype;
  function ae(A, Q, le) {
    this.props = A, this.context = Q, this.refs = Y, this.updater = le || G;
  }
  var ne = ae.prototype = new N();
  ne.constructor = ae, W(ne, H.prototype), ne.isPureReactComponent = !0;
  var $ = Array.isArray;
  function pe() {
  }
  var ee = { H: null, A: null, T: null, S: null }, j = Object.prototype.hasOwnProperty;
  function I(A, Q, le) {
    var ie = le.ref;
    return {
      $$typeof: c,
      type: A,
      key: Q,
      ref: ie !== void 0 ? ie : null,
      props: le
    };
  }
  function U(A, Q) {
    return I(A.type, Q, A.props);
  }
  function k(A) {
    return typeof A == "object" && A !== null && A.$$typeof === c;
  }
  function O(A) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(le) {
      return Q[le];
    });
  }
  var P = /\/+/g;
  function K(A, Q) {
    return typeof A == "object" && A !== null && A.key != null ? O("" + A.key) : Q.toString(36);
  }
  function ce(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(pe, pe) : (A.status = "pending", A.then(
          function(Q) {
            A.status === "pending" && (A.status = "fulfilled", A.value = Q);
          },
          function(Q) {
            A.status === "pending" && (A.status = "rejected", A.reason = Q);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function B(A, Q, le, ie, me) {
    var ye = typeof A;
    (ye === "undefined" || ye === "boolean") && (A = null);
    var Ee = !1;
    if (A === null) Ee = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case c:
            case r:
              Ee = !0;
              break;
            case w:
              return Ee = A._init, B(
                Ee(A._payload),
                Q,
                le,
                ie,
                me
              );
          }
      }
    if (Ee)
      return me = me(A), Ee = ie === "" ? "." + K(A, 0) : ie, $(me) ? (le = "", Ee != null && (le = Ee.replace(P, "$&/") + "/"), B(me, Q, le, "", function(f2) {
        return f2;
      })) : me != null && (k(me) && (me = U(
        me,
        le + (me.key == null || A && A.key === me.key ? "" : ("" + me.key).replace(
          P,
          "$&/"
        ) + "/") + Ee
      )), Q.push(me)), 1;
    Ee = 0;
    var We = ie === "" ? "." : ie + ":";
    if ($(A))
      for (var Me = 0; Me < A.length; Me++)
        ie = A[Me], ye = We + K(ie, Me), Ee += B(
          ie,
          Q,
          le,
          ye,
          me
        );
    else if (Me = D(A), typeof Me == "function")
      for (A = Me.call(A), Me = 0; !(ie = A.next()).done; )
        ie = ie.value, ye = We + K(ie, Me++), Ee += B(
          ie,
          Q,
          le,
          ye,
          me
        );
    else if (ye === "object") {
      if (typeof A.then == "function")
        return B(
          ce(A),
          Q,
          le,
          ie,
          me
        );
      throw Q = String(A), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ee;
  }
  function J(A, Q, le) {
    if (A == null) return A;
    var ie = [], me = 0;
    return B(A, ie, "", "", function(ye) {
      return Q.call(le, ye, me++);
    }), ie;
  }
  function te(A) {
    if (A._status === -1) {
      var Q = A._result;
      Q = Q(), Q.then(
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = le);
        },
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = le);
        }
      ), A._status === -1 && (A._status = 0, A._result = Q);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var fe = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(Q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  }, he = {
    map: J,
    forEach: function(A, Q, le) {
      J(
        A,
        function() {
          Q.apply(this, arguments);
        },
        le
      );
    },
    count: function(A) {
      var Q = 0;
      return J(A, function() {
        Q++;
      }), Q;
    },
    toArray: function(A) {
      return J(A, function(Q) {
        return Q;
      }) || [];
    },
    only: function(A) {
      if (!k(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return be.Activity = b, be.Children = he, be.Component = H, be.Fragment = u, be.Profiler = f, be.PureComponent = ae, be.StrictMode = o, be.Suspense = g, be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee, be.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return ee.H.useMemoCache(A);
    }
  }, be.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, be.cacheSignal = function() {
    return null;
  }, be.cloneElement = function(A, Q, le) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var ie = W({}, A.props), me = A.key;
    if (Q != null)
      for (ye in Q.key !== void 0 && (me = "" + Q.key), Q)
        !j.call(Q, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && Q.ref === void 0 || (ie[ye] = Q[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) ie.children = le;
    else if (1 < ye) {
      for (var Ee = Array(ye), We = 0; We < ye; We++)
        Ee[We] = arguments[We + 2];
      ie.children = Ee;
    }
    return I(A.type, me, ie);
  }, be.createContext = function(A) {
    return A = {
      $$typeof: p,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: h,
      _context: A
    }, A;
  }, be.createElement = function(A, Q, le) {
    var ie, me = {}, ye = null;
    if (Q != null)
      for (ie in Q.key !== void 0 && (ye = "" + Q.key), Q)
        j.call(Q, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (me[ie] = Q[ie]);
    var Ee = arguments.length - 2;
    if (Ee === 1) me.children = le;
    else if (1 < Ee) {
      for (var We = Array(Ee), Me = 0; Me < Ee; Me++)
        We[Me] = arguments[Me + 2];
      me.children = We;
    }
    if (A && A.defaultProps)
      for (ie in Ee = A.defaultProps, Ee)
        me[ie] === void 0 && (me[ie] = Ee[ie]);
    return I(A, ye, me);
  }, be.createRef = function() {
    return { current: null };
  }, be.forwardRef = function(A) {
    return { $$typeof: y, render: A };
  }, be.isValidElement = k, be.lazy = function(A) {
    return {
      $$typeof: w,
      _payload: { _status: -1, _result: A },
      _init: te
    };
  }, be.memo = function(A, Q) {
    return {
      $$typeof: v,
      type: A,
      compare: Q === void 0 ? null : Q
    };
  }, be.startTransition = function(A) {
    var Q = ee.T, le = {};
    ee.T = le;
    try {
      var ie = A(), me = ee.S;
      me !== null && me(le, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then(pe, fe);
    } catch (ye) {
      fe(ye);
    } finally {
      Q !== null && le.types !== null && (Q.types = le.types), ee.T = Q;
    }
  }, be.unstable_useCacheRefresh = function() {
    return ee.H.useCacheRefresh();
  }, be.use = function(A) {
    return ee.H.use(A);
  }, be.useActionState = function(A, Q, le) {
    return ee.H.useActionState(A, Q, le);
  }, be.useCallback = function(A, Q) {
    return ee.H.useCallback(A, Q);
  }, be.useContext = function(A) {
    return ee.H.useContext(A);
  }, be.useDebugValue = function() {
  }, be.useDeferredValue = function(A, Q) {
    return ee.H.useDeferredValue(A, Q);
  }, be.useEffect = function(A, Q) {
    return ee.H.useEffect(A, Q);
  }, be.useEffectEvent = function(A) {
    return ee.H.useEffectEvent(A);
  }, be.useId = function() {
    return ee.H.useId();
  }, be.useImperativeHandle = function(A, Q, le) {
    return ee.H.useImperativeHandle(A, Q, le);
  }, be.useInsertionEffect = function(A, Q) {
    return ee.H.useInsertionEffect(A, Q);
  }, be.useLayoutEffect = function(A, Q) {
    return ee.H.useLayoutEffect(A, Q);
  }, be.useMemo = function(A, Q) {
    return ee.H.useMemo(A, Q);
  }, be.useOptimistic = function(A, Q) {
    return ee.H.useOptimistic(A, Q);
  }, be.useReducer = function(A, Q, le) {
    return ee.H.useReducer(A, Q, le);
  }, be.useRef = function(A) {
    return ee.H.useRef(A);
  }, be.useState = function(A) {
    return ee.H.useState(A);
  }, be.useSyncExternalStore = function(A, Q, le) {
    return ee.H.useSyncExternalStore(
      A,
      Q,
      le
    );
  }, be.useTransition = function() {
    return ee.H.useTransition();
  }, be.version = "19.2.0", be;
}
var X8;
function l4() {
  return X8 || (X8 = 1, Ms.exports = lr()), Ms.exports;
}
var R = l4();
const E3 = /* @__PURE__ */ ar(R);
var Bs = { exports: {} }, x0 = {}, Ts = { exports: {} }, _s = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $8;
function sr() {
  return $8 || ($8 = 1, (function(c) {
    function r(B, J) {
      var te = B.length;
      B.push(J);
      e: for (; 0 < te; ) {
        var fe = te - 1 >>> 1, he = B[fe];
        if (0 < f(he, J))
          B[fe] = J, B[te] = he, te = fe;
        else break e;
      }
    }
    function u(B) {
      return B.length === 0 ? null : B[0];
    }
    function o(B) {
      if (B.length === 0) return null;
      var J = B[0], te = B.pop();
      if (te !== J) {
        B[0] = te;
        e: for (var fe = 0, he = B.length, A = he >>> 1; fe < A; ) {
          var Q = 2 * (fe + 1) - 1, le = B[Q], ie = Q + 1, me = B[ie];
          if (0 > f(le, te))
            ie < he && 0 > f(me, le) ? (B[fe] = me, B[ie] = te, fe = ie) : (B[fe] = le, B[Q] = te, fe = Q);
          else if (ie < he && 0 > f(me, te))
            B[fe] = me, B[ie] = te, fe = ie;
          else break e;
        }
      }
      return J;
    }
    function f(B, J) {
      var te = B.sortIndex - J.sortIndex;
      return te !== 0 ? te : B.id - J.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      c.unstable_now = function() {
        return h.now();
      };
    } else {
      var p = Date, y = p.now();
      c.unstable_now = function() {
        return p.now() - y;
      };
    }
    var g = [], v = [], w = 1, b = null, _ = 3, D = !1, G = !1, W = !1, Y = !1, H = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, ae = typeof setImmediate < "u" ? setImmediate : null;
    function ne(B) {
      for (var J = u(v); J !== null; ) {
        if (J.callback === null) o(v);
        else if (J.startTime <= B)
          o(v), J.sortIndex = J.expirationTime, r(g, J);
        else break;
        J = u(v);
      }
    }
    function $(B) {
      if (W = !1, ne(B), !G)
        if (u(g) !== null)
          G = !0, pe || (pe = !0, O());
        else {
          var J = u(v);
          J !== null && ce($, J.startTime - B);
        }
    }
    var pe = !1, ee = -1, j = 5, I = -1;
    function U() {
      return Y ? !0 : !(c.unstable_now() - I < j);
    }
    function k() {
      if (Y = !1, pe) {
        var B = c.unstable_now();
        I = B;
        var J = !0;
        try {
          e: {
            G = !1, W && (W = !1, N(ee), ee = -1), D = !0;
            var te = _;
            try {
              t: {
                for (ne(B), b = u(g); b !== null && !(b.expirationTime > B && U()); ) {
                  var fe = b.callback;
                  if (typeof fe == "function") {
                    b.callback = null, _ = b.priorityLevel;
                    var he = fe(
                      b.expirationTime <= B
                    );
                    if (B = c.unstable_now(), typeof he == "function") {
                      b.callback = he, ne(B), J = !0;
                      break t;
                    }
                    b === u(g) && o(g), ne(B);
                  } else o(g);
                  b = u(g);
                }
                if (b !== null) J = !0;
                else {
                  var A = u(v);
                  A !== null && ce(
                    $,
                    A.startTime - B
                  ), J = !1;
                }
              }
              break e;
            } finally {
              b = null, _ = te, D = !1;
            }
            J = void 0;
          }
        } finally {
          J ? O() : pe = !1;
        }
      }
    }
    var O;
    if (typeof ae == "function")
      O = function() {
        ae(k);
      };
    else if (typeof MessageChannel < "u") {
      var P = new MessageChannel(), K = P.port2;
      P.port1.onmessage = k, O = function() {
        K.postMessage(null);
      };
    } else
      O = function() {
        H(k, 0);
      };
    function ce(B, J) {
      ee = H(function() {
        B(c.unstable_now());
      }, J);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, c.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : j = 0 < B ? Math.floor(1e3 / B) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, c.unstable_next = function(B) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = _;
      }
      var te = _;
      _ = J;
      try {
        return B();
      } finally {
        _ = te;
      }
    }, c.unstable_requestPaint = function() {
      Y = !0;
    }, c.unstable_runWithPriority = function(B, J) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var te = _;
      _ = B;
      try {
        return J();
      } finally {
        _ = te;
      }
    }, c.unstable_scheduleCallback = function(B, J, te) {
      var fe = c.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? fe + te : fe) : te = fe, B) {
        case 1:
          var he = -1;
          break;
        case 2:
          he = 250;
          break;
        case 5:
          he = 1073741823;
          break;
        case 4:
          he = 1e4;
          break;
        default:
          he = 5e3;
      }
      return he = te + he, B = {
        id: w++,
        callback: J,
        priorityLevel: B,
        startTime: te,
        expirationTime: he,
        sortIndex: -1
      }, te > fe ? (B.sortIndex = te, r(v, B), u(g) === null && B === u(v) && (W ? (N(ee), ee = -1) : W = !0, ce($, te - fe))) : (B.sortIndex = he, r(g, B), G || D || (G = !0, pe || (pe = !0, O()))), B;
    }, c.unstable_shouldYield = U, c.unstable_wrapCallback = function(B) {
      var J = _;
      return function() {
        var te = _;
        _ = J;
        try {
          return B.apply(this, arguments);
        } finally {
          _ = te;
        }
      };
    };
  })(_s)), _s;
}
var K8;
function cr() {
  return K8 || (K8 = 1, Ts.exports = sr()), Ts.exports;
}
var zs = { exports: {} }, Tt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var J8;
function rr() {
  if (J8) return Tt;
  J8 = 1;
  var c = l4();
  function r(g) {
    var v = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        v += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return "Minified React error #" + g + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u() {
  }
  var o = {
    d: {
      f: u,
      r: function() {
        throw Error(r(522));
      },
      D: u,
      C: u,
      L: u,
      m: u,
      X: u,
      S: u,
      M: u
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal");
  function h(g, v, w) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: b == null ? null : "" + b,
      children: g,
      containerInfo: v,
      implementation: w
    };
  }
  var p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, v) {
    if (g === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Tt.createPortal = function(g, v) {
    var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(r(299));
    return h(g, v, null, w);
  }, Tt.flushSync = function(g) {
    var v = p.T, w = o.p;
    try {
      if (p.T = null, o.p = 2, g) return g();
    } finally {
      p.T = v, o.p = w, o.d.f();
    }
  }, Tt.preconnect = function(g, v) {
    typeof g == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, o.d.C(g, v));
  }, Tt.prefetchDNS = function(g) {
    typeof g == "string" && o.d.D(g);
  }, Tt.preinit = function(g, v) {
    if (typeof g == "string" && v && typeof v.as == "string") {
      var w = v.as, b = y(w, v.crossOrigin), _ = typeof v.integrity == "string" ? v.integrity : void 0, D = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      w === "style" ? o.d.S(
        g,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: b,
          integrity: _,
          fetchPriority: D
        }
      ) : w === "script" && o.d.X(g, {
        crossOrigin: b,
        integrity: _,
        fetchPriority: D,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Tt.preinitModule = function(g, v) {
    if (typeof g == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var w = y(
            v.as,
            v.crossOrigin
          );
          o.d.M(g, {
            crossOrigin: w,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && o.d.M(g);
  }, Tt.preload = function(g, v) {
    if (typeof g == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var w = v.as, b = y(w, v.crossOrigin);
      o.d.L(g, w, {
        crossOrigin: b,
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
        var w = y(v.as, v.crossOrigin);
        o.d.m(g, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: w,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else o.d.m(g);
  }, Tt.requestFormReset = function(g) {
    o.d.r(g);
  }, Tt.unstable_batchedUpdates = function(g, v) {
    return g(v);
  }, Tt.useFormState = function(g, v, w) {
    return p.H.useFormState(g, v, w);
  }, Tt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Tt.version = "19.2.0", Tt;
}
var W8;
function or() {
  if (W8) return zs.exports;
  W8 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return c(), zs.exports = rr(), zs.exports;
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
var I8;
function ur() {
  if (I8) return x0;
  I8 = 1;
  var c = cr(), r = l4(), u = or();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function h(e) {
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
    if (h(e) !== e)
      throw Error(o(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = h(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, n = t; ; ) {
      var i = a.return;
      if (i === null) break;
      var s = i.alternate;
      if (s === null) {
        if (n = i.return, n !== null) {
          a = n;
          continue;
        }
        break;
      }
      if (i.child === s.child) {
        for (s = i.child; s; ) {
          if (s === a) return g(i), e;
          if (s === n) return g(i), t;
          s = s.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== n.return) a = i, n = s;
      else {
        for (var d = !1, m = i.child; m; ) {
          if (m === a) {
            d = !0, a = i, n = s;
            break;
          }
          if (m === n) {
            d = !0, n = i, a = s;
            break;
          }
          m = m.sibling;
        }
        if (!d) {
          for (m = s.child; m; ) {
            if (m === a) {
              d = !0, a = s, n = i;
              break;
            }
            if (m === n) {
              d = !0, n = s, a = i;
              break;
            }
            m = m.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (a.alternate !== n) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function w(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = w(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var b = Object.assign, _ = Symbol.for("react.element"), D = Symbol.for("react.transitional.element"), G = Symbol.for("react.portal"), W = Symbol.for("react.fragment"), Y = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), ae = Symbol.for("react.context"), ne = Symbol.for("react.forward_ref"), $ = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), ee = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), U = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
  function O(e) {
    return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var P = Symbol.for("react.client.reference");
  function K(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === P ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case W:
        return "Fragment";
      case H:
        return "Profiler";
      case Y:
        return "StrictMode";
      case $:
        return "Suspense";
      case pe:
        return "SuspenseList";
      case I:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case G:
          return "Portal";
        case ae:
          return e.displayName || "Context";
        case N:
          return (e._context.displayName || "Context") + ".Consumer";
        case ne:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ee:
          return t = e.displayName || null, t !== null ? t : K(e.type) || "Memo";
        case j:
          t = e._payload, e = e._init;
          try {
            return K(e(t));
          } catch {
          }
      }
    return null;
  }
  var ce = Array.isArray, B = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, J = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, te = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, fe = [], he = -1;
  function A(e) {
    return { current: e };
  }
  function Q(e) {
    0 > he || (e.current = fe[he], fe[he] = null, he--);
  }
  function le(e, t) {
    he++, fe[he] = e.current, e.current = t;
  }
  var ie = A(null), me = A(null), ye = A(null), Ee = A(null);
  function We(e, t) {
    switch (le(ye, t), le(me, e), le(ie, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? h8(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = h8(t), e = m8(t, e);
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
    Q(ie), le(ie, e);
  }
  function Me() {
    Q(ie), Q(me), Q(ye);
  }
  function f2(e) {
    e.memoizedState !== null && le(Ee, e);
    var t = ie.current, a = m8(t, e.type);
    t !== a && (le(me, e), le(ie, a));
  }
  function Ot(e) {
    me.current === e && (Q(ie), Q(me)), Ee.current === e && (Q(Ee), g0._currentValue = te);
  }
  var I2, x1;
  function ht(e) {
    if (I2 === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        I2 = t && t[1] || "", x1 = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + I2 + e + x1;
  }
  var Gt = !1;
  function H1(e, t) {
    if (!e || Gt) return "";
    Gt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var V = function() {
                throw Error();
              };
              if (Object.defineProperty(V.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(V, []);
                } catch (q) {
                  var z = q;
                }
                Reflect.construct(e, [], V);
              } else {
                try {
                  V.call();
                } catch (q) {
                  z = q;
                }
                e.call(V.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (q) {
                z = q;
              }
              (V = e()) && typeof V.catch == "function" && V.catch(function() {
              });
            }
          } catch (q) {
            if (q && z && typeof q.stack == "string")
              return [q.stack, z.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = n.DetermineComponentFrameRoot(), d = s[0], m = s[1];
      if (d && m) {
        var x = d.split(`
`), T = m.split(`
`);
        for (i = n = 0; n < x.length && !x[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; i < T.length && !T[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (n === x.length || i === T.length)
          for (n = x.length - 1, i = T.length - 1; 1 <= n && 0 <= i && x[n] !== T[i]; )
            i--;
        for (; 1 <= n && 0 <= i; n--, i--)
          if (x[n] !== T[i]) {
            if (n !== 1 || i !== 1)
              do
                if (n--, i--, 0 > i || x[n] !== T[i]) {
                  var Z = `
` + x[n].replace(" at new ", " at ");
                  return e.displayName && Z.includes("<anonymous>") && (Z = Z.replace("<anonymous>", e.displayName)), Z;
                }
              while (1 <= n && 0 <= i);
            break;
          }
      }
    } finally {
      Gt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? ht(a) : "";
  }
  function xt(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ht(e.type);
      case 16:
        return ht("Lazy");
      case 13:
        return e.child !== t && t !== null ? ht("Suspense Fallback") : ht("Suspense");
      case 19:
        return ht("SuspenseList");
      case 0:
      case 15:
        return H1(e.type, !1);
      case 11:
        return H1(e.type.render, !1);
      case 1:
        return H1(e.type, !0);
      case 31:
        return ht("Activity");
      default:
        return "";
    }
  }
  function q0(e) {
    try {
      var t = "", a = null;
      do
        t += xt(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Ie = Object.prototype.hasOwnProperty, D3 = c.unstable_scheduleCallback, Sa = c.unstable_cancelCallback, Z1 = c.unstable_shouldYield, Q1 = c.unstable_requestPaint, at = c.unstable_now, H0 = c.unstable_getCurrentPriorityLevel, G1 = c.unstable_ImmediatePriority, k3 = c.unstable_UserBlockingPriority, h2 = c.unstable_NormalPriority, Z0 = c.unstable_LowPriority, Ea = c.unstable_IdlePriority, ja = c.log, bi = c.unstable_setDisableYieldValue, m2 = null, wt = null;
  function Ft(e) {
    if (typeof ja == "function" && bi(e), wt && typeof wt.setStrictMode == "function")
      try {
        wt.setStrictMode(m2, e);
      } catch {
      }
  }
  var At = Math.clz32 ? Math.clz32 : xi, P2 = Math.log, Q0 = Math.LN2;
  function xi(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (P2(e) / Q0 | 0) | 0;
  }
  var w1 = 256, M3 = 262144, Mt = 4194304;
  function Ut(e) {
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
  function yt(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, s = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~s, n !== 0 ? i = Ut(n) : (d &= m, d !== 0 ? i = Ut(d) : a || (a = m & ~e, a !== 0 && (i = Ut(a))))) : (m = n & ~s, m !== 0 ? i = Ut(m) : d !== 0 ? i = Ut(d) : a || (a = n & ~e, a !== 0 && (i = Ut(a)))), i === 0 ? 0 : t !== 0 && t !== i && (t & s) === 0 && (s = i & -i, a = t & -t, s >= a || s === 32 && (a & 4194048) !== 0) ? t : i;
  }
  function p2(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function B3(e, t) {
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
  function F1() {
    var e = Mt;
    return Mt <<= 1, (Mt & 62914560) === 0 && (Mt = 4194304), e;
  }
  function B1(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function e3(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function t3(e, t, a, n, i, s) {
    var d = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var m = e.entanglements, x = e.expirationTimes, T = e.hiddenUpdates;
    for (a = d & ~a; 0 < a; ) {
      var Z = 31 - At(a), V = 1 << Z;
      m[Z] = 0, x[Z] = -1;
      var z = T[Z];
      if (z !== null)
        for (T[Z] = null, Z = 0; Z < z.length; Z++) {
          var q = z[Z];
          q !== null && (q.lane &= -536870913);
        }
      a &= ~V;
    }
    n !== 0 && G0(e, n, 0), s !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(d & ~t));
  }
  function G0(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var n = 31 - At(t);
    e.entangledLanes |= t, e.entanglements[n] = e.entanglements[n] | 1073741824 | a & 261930;
  }
  function n1(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var n = 31 - At(a), i = 1 << n;
      i & t | e[n] & t && (e[n] |= t), a &= ~i;
    }
  }
  function g2(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Lt(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Lt(e) {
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
  function v2(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function T3() {
    var e = J.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : O8(e.type));
  }
  function Da(e, t) {
    var a = J.p;
    try {
      return J.p = e, t();
    } finally {
      J.p = a;
    }
  }
  var Ue = Math.random().toString(36).slice(2), xe = "__reactFiber$" + Ue, Bt = "__reactProps$" + Ue, ct = "__reactContainer$" + Ue, a3 = "__reactEvents$" + Ue, n3 = "__reactListeners$" + Ue, F0 = "__reactHandles$" + Ue, ka = "__reactResources$" + Ue, y2 = "__reactMarker$" + Ue;
  function C2(e) {
    delete e[xe], delete e[Bt], delete e[a3], delete e[n3], delete e[F0];
  }
  function Yt(e) {
    var t = e[xe];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[ct] || a[xe]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = x8(e); e !== null; ) {
            if (a = e[xe]) return a;
            e = x8(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function b2(e) {
    if (e = e[xe] || e[ct]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function i3(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function A1(e) {
    var t = e[ka];
    return t || (t = e[ka] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function rt(e) {
    e[y2] = !0;
  }
  var Y0 = /* @__PURE__ */ new Set(), nt = {};
  function L1(e, t) {
    x2(e, t), x2(e + "Capture", t);
  }
  function x2(e, t) {
    for (nt[e] = t, e = 0; e < t.length; e++)
      Y0.add(t[e]);
  }
  var wi = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), V0 = {}, _3 = {};
  function Ai(e) {
    return Ie.call(_3, e) ? !0 : Ie.call(V0, e) ? !1 : wi.test(e) ? _3[e] = !0 : (V0[e] = !0, !1);
  }
  function Y1(e, t, a) {
    if (Ai(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function w2(e, t, a) {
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
  function Vt(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + n);
    }
  }
  function Xt(e) {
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
  function Ma(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Li(e, t, a) {
    var n = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, s = n.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(d) {
          a = "" + d, s.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(d) {
          a = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function A2(e) {
    if (!e._valueTracker) {
      var t = Ma(e) ? "checked" : "value";
      e._valueTracker = Li(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function X0(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), n = "";
    return e && (n = Ma(e) ? e.checked ? "true" : "false" : e.value), e = n, e !== a ? (t.setValue(e), !0) : !1;
  }
  function l3(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Si = /[\n"\\]/g;
  function $t(e) {
    return e.replace(
      Si,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ba(e, t, a, n, i, s, d, m) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Xt(t)) : e.value !== "" + Xt(t) && (e.value = "" + Xt(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? Ta(e, d, Xt(t)) : a != null ? Ta(e, d, Xt(a)) : n != null && e.removeAttribute("value"), i == null && s != null && (e.defaultChecked = !!s), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + Xt(m) : e.removeAttribute("name");
  }
  function $0(e, t, a, n, i, s, d, m) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || a != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        A2(e);
        return;
      }
      a = a != null ? "" + Xt(a) : "", t = t != null ? "" + Xt(t) : a, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = n ?? i, n = typeof n != "function" && typeof n != "symbol" && !!n, e.checked = m ? e.checked : !!n, e.defaultChecked = !!n, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), A2(e);
  }
  function Ta(e, t, a) {
    t === "number" && l3(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function d1(e, t, a, n) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < a.length; i++)
        t["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++)
        i = t.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && n && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Xt(a), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, n && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function C(e, t, a) {
    if (t != null && (t = "" + Xt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Xt(a) : "";
  }
  function S(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(o(92));
        if (ce(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        a = n;
      }
      a == null && (a = ""), t = a;
    }
    a = Xt(t), e.defaultValue = a, n = e.textContent, n === a && n !== "" && n !== null && (e.value = n), A2(e);
  }
  function X(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var se = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ce(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? n ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : n ? e.setProperty(t, a) : typeof a != "number" || a === 0 || se.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function ve(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, a != null) {
      for (var n in a)
        !a.hasOwnProperty(n) || t != null && t.hasOwnProperty(n) || (n.indexOf("--") === 0 ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "");
      for (var i in t)
        n = t[i], t.hasOwnProperty(i) && a[i] !== n && Ce(e, i, n);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Ce(e, s, t[s]);
  }
  function oe(e) {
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
  var qe = /* @__PURE__ */ new Map([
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
  ]), qt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ve(e) {
    return qt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ct() {
  }
  var Ei = null;
  function ji(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var z3 = null, N3 = null;
  function f4(e) {
    var t = b2(e);
    if (t && (e = t.stateNode)) {
      var a = e[Bt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ba(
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
              'input[name="' + $t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var i = n[Bt] || null;
                if (!i) throw Error(o(90));
                Ba(
                  n,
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
              n = a[t], n.form === e.form && X0(n);
          }
          break e;
        case "textarea":
          C(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && d1(e, !!a.multiple, t, !1);
      }
    }
  }
  var Di = !1;
  function h4(e, t, a) {
    if (Di) return e(t, a);
    Di = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (Di = !1, (z3 !== null || N3 !== null) && (Rn(), z3 && (t = z3, e = N3, N3 = z3 = null, f4(t), e)))
        for (t = 0; t < e.length; t++) f4(e[t]);
    }
  }
  function _a(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[Bt] || null;
    if (n === null) return null;
    a = n[t];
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
        (n = !n.disabled) || (e = e.type, n = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !n;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, t, typeof a)
      );
    return a;
  }
  var V1 = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ki = !1;
  if (V1)
    try {
      var za = {};
      Object.defineProperty(za, "passive", {
        get: function() {
          ki = !0;
        }
      }), window.addEventListener("test", za, za), window.removeEventListener("test", za, za);
    } catch {
      ki = !1;
    }
  var L2 = null, Mi = null, K0 = null;
  function m4() {
    if (K0) return K0;
    var e, t = Mi, a = t.length, n, i = "value" in L2 ? L2.value : L2.textContent, s = i.length;
    for (e = 0; e < a && t[e] === i[e]; e++) ;
    var d = a - e;
    for (n = 1; n <= d && t[a - n] === i[s - n]; n++) ;
    return K0 = i.slice(e, 1 < n ? 1 - n : void 0);
  }
  function J0(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function W0() {
    return !0;
  }
  function p4() {
    return !1;
  }
  function Kt(e) {
    function t(a, n, i, s, d) {
      this._reactName = a, this._targetInst = i, this.type = n, this.nativeEvent = s, this.target = d, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (a = e[m], this[m] = a ? a(s) : s[m]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? W0 : p4, this.isPropagationStopped = p4, this;
    }
    return b(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = W0);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = W0);
      },
      persist: function() {
      },
      isPersistent: W0
    }), t;
  }
  var s3 = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, I0 = Kt(s3), Na = b({}, s3, { view: 0, detail: 0 }), e7 = Kt(Na), Bi, Ti, Ra, P0 = b({}, Na, {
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
    getModifierState: zi,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ra && (Ra && e.type === "mousemove" ? (Bi = e.screenX - Ra.screenX, Ti = e.screenY - Ra.screenY) : Ti = Bi = 0, Ra = e), Bi);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ti;
    }
  }), g4 = Kt(P0), t7 = b({}, P0, { dataTransfer: 0 }), a7 = Kt(t7), n7 = b({}, Na, { relatedTarget: 0 }), _i = Kt(n7), i7 = b({}, s3, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), l7 = Kt(i7), s7 = b({}, s3, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), c7 = Kt(s7), r7 = b({}, s3, { data: 0 }), v4 = Kt(r7), o7 = {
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
  }, u7 = {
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
  }, d7 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function f7(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = d7[e]) ? !!t[e] : !1;
  }
  function zi() {
    return f7;
  }
  var h7 = b({}, Na, {
    key: function(e) {
      if (e.key) {
        var t = o7[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = J0(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? u7[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zi,
    charCode: function(e) {
      return e.type === "keypress" ? J0(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? J0(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), m7 = Kt(h7), p7 = b({}, P0, {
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
  }), y4 = Kt(p7), g7 = b({}, Na, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zi
  }), v7 = Kt(g7), y7 = b({}, s3, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), C7 = Kt(y7), b7 = b({}, P0, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), x7 = Kt(b7), w7 = b({}, s3, {
    newState: 0,
    oldState: 0
  }), A7 = Kt(w7), L7 = [9, 13, 27, 32], Ni = V1 && "CompositionEvent" in window, Oa = null;
  V1 && "documentMode" in document && (Oa = document.documentMode);
  var S7 = V1 && "TextEvent" in window && !Oa, C4 = V1 && (!Ni || Oa && 8 < Oa && 11 >= Oa), b4 = " ", x4 = !1;
  function w4(e, t) {
    switch (e) {
      case "keyup":
        return L7.indexOf(t.keyCode) !== -1;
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
  function A4(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var R3 = !1;
  function E7(e, t) {
    switch (e) {
      case "compositionend":
        return A4(t);
      case "keypress":
        return t.which !== 32 ? null : (x4 = !0, b4);
      case "textInput":
        return e = t.data, e === b4 && x4 ? null : e;
      default:
        return null;
    }
  }
  function j7(e, t) {
    if (R3)
      return e === "compositionend" || !Ni && w4(e, t) ? (e = m4(), K0 = Mi = L2 = null, R3 = !1, e) : null;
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
        return C4 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var D7 = {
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
  function L4(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!D7[e.type] : t === "textarea";
  }
  function S4(e, t, a, n) {
    z3 ? N3 ? N3.push(n) : N3 = [n] : z3 = n, t = Gn(t, "onChange"), 0 < t.length && (a = new I0(
      "onChange",
      "change",
      null,
      a,
      n
    ), e.push({ event: a, listeners: t }));
  }
  var Ua = null, qa = null;
  function k7(e) {
    c8(e, 0);
  }
  function en(e) {
    var t = i3(e);
    if (X0(t)) return e;
  }
  function E4(e, t) {
    if (e === "change") return t;
  }
  var j4 = !1;
  if (V1) {
    var Ri;
    if (V1) {
      var Oi = "oninput" in document;
      if (!Oi) {
        var D4 = document.createElement("div");
        D4.setAttribute("oninput", "return;"), Oi = typeof D4.oninput == "function";
      }
      Ri = Oi;
    } else Ri = !1;
    j4 = Ri && (!document.documentMode || 9 < document.documentMode);
  }
  function k4() {
    Ua && (Ua.detachEvent("onpropertychange", M4), qa = Ua = null);
  }
  function M4(e) {
    if (e.propertyName === "value" && en(qa)) {
      var t = [];
      S4(
        t,
        qa,
        e,
        ji(e)
      ), h4(k7, t);
    }
  }
  function M7(e, t, a) {
    e === "focusin" ? (k4(), Ua = t, qa = a, Ua.attachEvent("onpropertychange", M4)) : e === "focusout" && k4();
  }
  function B7(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return en(qa);
  }
  function T7(e, t) {
    if (e === "click") return en(t);
  }
  function _7(e, t) {
    if (e === "input" || e === "change")
      return en(t);
  }
  function z7(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var i1 = typeof Object.is == "function" ? Object.is : z7;
  function Ha(e, t) {
    if (i1(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var i = a[n];
      if (!Ie.call(t, i) || !i1(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function B4(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function T4(e, t) {
    var a = B4(e);
    e = 0;
    for (var n; a; ) {
      if (a.nodeType === 3) {
        if (n = e + a.textContent.length, e <= t && n >= t)
          return { node: a, offset: t - e };
        e = n;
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
      a = B4(a);
    }
  }
  function _4(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _4(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function z4(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = l3(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = l3(e.document);
    }
    return t;
  }
  function Ui(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var N7 = V1 && "documentMode" in document && 11 >= document.documentMode, O3 = null, qi = null, Za = null, Hi = !1;
  function N4(e, t, a) {
    var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Hi || O3 == null || O3 !== l3(n) || (n = O3, "selectionStart" in n && Ui(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Za && Ha(Za, n) || (Za = n, n = Gn(qi, "onSelect"), 0 < n.length && (t = new I0(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: n }), t.target = O3)));
  }
  function c3(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var U3 = {
    animationend: c3("Animation", "AnimationEnd"),
    animationiteration: c3("Animation", "AnimationIteration"),
    animationstart: c3("Animation", "AnimationStart"),
    transitionrun: c3("Transition", "TransitionRun"),
    transitionstart: c3("Transition", "TransitionStart"),
    transitioncancel: c3("Transition", "TransitionCancel"),
    transitionend: c3("Transition", "TransitionEnd")
  }, Zi = {}, R4 = {};
  V1 && (R4 = document.createElement("div").style, "AnimationEvent" in window || (delete U3.animationend.animation, delete U3.animationiteration.animation, delete U3.animationstart.animation), "TransitionEvent" in window || delete U3.transitionend.transition);
  function r3(e) {
    if (Zi[e]) return Zi[e];
    if (!U3[e]) return e;
    var t = U3[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in R4)
        return Zi[e] = t[a];
    return e;
  }
  var O4 = r3("animationend"), U4 = r3("animationiteration"), q4 = r3("animationstart"), R7 = r3("transitionrun"), O7 = r3("transitionstart"), U7 = r3("transitioncancel"), H4 = r3("transitionend"), Z4 = /* @__PURE__ */ new Map(), Qi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qi.push("scrollEnd");
  function S1(e, t) {
    Z4.set(e, t), L1(t, [e]);
  }
  var tn = typeof reportError == "function" ? reportError : function(e) {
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
  }, f1 = [], q3 = 0, Gi = 0;
  function an() {
    for (var e = q3, t = Gi = q3 = 0; t < e; ) {
      var a = f1[t];
      f1[t++] = null;
      var n = f1[t];
      f1[t++] = null;
      var i = f1[t];
      f1[t++] = null;
      var s = f1[t];
      if (f1[t++] = null, n !== null && i !== null) {
        var d = n.pending;
        d === null ? i.next = i : (i.next = d.next, d.next = i), n.pending = i;
      }
      s !== 0 && Q4(a, i, s);
    }
  }
  function nn(e, t, a, n) {
    f1[q3++] = e, f1[q3++] = t, f1[q3++] = a, f1[q3++] = n, Gi |= n, e.lanes |= n, e = e.alternate, e !== null && (e.lanes |= n);
  }
  function Fi(e, t, a, n) {
    return nn(e, t, a, n), ln(e);
  }
  function o3(e, t) {
    return nn(e, null, null, t), ln(e);
  }
  function Q4(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var i = !1, s = e.return; s !== null; )
      s.childLanes |= a, n = s.alternate, n !== null && (n.childLanes |= a), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (i = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, i && t !== null && (i = 31 - At(a), e = s.hiddenUpdates, n = e[i], n === null ? e[i] = [t] : n.push(t), t.lane = a | 536870912), s) : null;
  }
  function ln(e) {
    if (50 < o0)
      throw o0 = 0, Pl = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var H3 = {};
  function q7(e, t, a, n) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function l1(e, t, a, n) {
    return new q7(e, t, a, n);
  }
  function Yi(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function X1(e, t) {
    var a = e.alternate;
    return a === null ? (a = l1(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function G4(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function sn(e, t, a, n, i, s) {
    var d = 0;
    if (n = e, typeof e == "function") Yi(e) && (d = 1);
    else if (typeof e == "string")
      d = Fc(
        e,
        a,
        ie.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case I:
          return e = l1(31, a, t, i), e.elementType = I, e.lanes = s, e;
        case W:
          return u3(a.children, i, s, t);
        case Y:
          d = 8, i |= 24;
          break;
        case H:
          return e = l1(12, a, t, i | 2), e.elementType = H, e.lanes = s, e;
        case $:
          return e = l1(13, a, t, i), e.elementType = $, e.lanes = s, e;
        case pe:
          return e = l1(19, a, t, i), e.elementType = pe, e.lanes = s, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ae:
                d = 10;
                break e;
              case N:
                d = 9;
                break e;
              case ne:
                d = 11;
                break e;
              case ee:
                d = 14;
                break e;
              case j:
                d = 16, n = null;
                break e;
            }
          d = 29, a = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), n = null;
      }
    return t = l1(d, a, t, i), t.elementType = e, t.type = n, t.lanes = s, t;
  }
  function u3(e, t, a, n) {
    return e = l1(7, e, n, t), e.lanes = a, e;
  }
  function Vi(e, t, a) {
    return e = l1(6, e, null, t), e.lanes = a, e;
  }
  function F4(e) {
    var t = l1(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Xi(e, t, a) {
    return t = l1(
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
  var Y4 = /* @__PURE__ */ new WeakMap();
  function h1(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Y4.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: q0(t)
      }, Y4.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: q0(t)
    };
  }
  var Z3 = [], Q3 = 0, cn = null, Qa = 0, m1 = [], p1 = 0, S2 = null, T1 = 1, _1 = "";
  function $1(e, t) {
    Z3[Q3++] = Qa, Z3[Q3++] = cn, cn = e, Qa = t;
  }
  function V4(e, t, a) {
    m1[p1++] = T1, m1[p1++] = _1, m1[p1++] = S2, S2 = e;
    var n = T1;
    e = _1;
    var i = 32 - At(n) - 1;
    n &= ~(1 << i), a += 1;
    var s = 32 - At(t) + i;
    if (30 < s) {
      var d = i - i % 5;
      s = (n & (1 << d) - 1).toString(32), n >>= d, i -= d, T1 = 1 << 32 - At(t) + i | a << i | n, _1 = s + e;
    } else
      T1 = 1 << s | a << i | n, _1 = e;
  }
  function $i(e) {
    e.return !== null && ($1(e, 1), V4(e, 1, 0));
  }
  function Ki(e) {
    for (; e === cn; )
      cn = Z3[--Q3], Z3[Q3] = null, Qa = Z3[--Q3], Z3[Q3] = null;
    for (; e === S2; )
      S2 = m1[--p1], m1[p1] = null, _1 = m1[--p1], m1[p1] = null, T1 = m1[--p1], m1[p1] = null;
  }
  function X4(e, t) {
    m1[p1++] = T1, m1[p1++] = _1, m1[p1++] = S2, T1 = t.id, _1 = t.overflow, S2 = e;
  }
  var St = null, Xe = null, ke = !1, E2 = null, g1 = !1, Ji = Error(o(519));
  function j2(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ga(h1(t, e)), Ji;
  }
  function $4(e) {
    var t = e.stateNode, a = e.type, n = e.memoizedProps;
    switch (t[xe] = e, t[Bt] = n, a) {
      case "dialog":
        Se("cancel", t), Se("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Se("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < d0.length; a++)
          Se(d0[a], t);
        break;
      case "source":
        Se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Se("error", t), Se("load", t);
        break;
      case "details":
        Se("toggle", t);
        break;
      case "input":
        Se("invalid", t), $0(
          t,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        Se("invalid", t);
        break;
      case "textarea":
        Se("invalid", t), S(t, n.value, n.defaultValue, n.children);
    }
    a = n.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || n.suppressHydrationWarning === !0 || d8(t.textContent, a) ? (n.popover != null && (Se("beforetoggle", t), Se("toggle", t)), n.onScroll != null && Se("scroll", t), n.onScrollEnd != null && Se("scrollend", t), n.onClick != null && (t.onclick = Ct), t = !0) : t = !1, t || j2(e, !0);
  }
  function K4(e) {
    for (St = e.return; St; )
      switch (St.tag) {
        case 5:
        case 31:
        case 13:
          g1 = !1;
          return;
        case 27:
        case 3:
          g1 = !0;
          return;
        default:
          St = St.return;
      }
  }
  function G3(e) {
    if (e !== St) return !1;
    if (!ke) return K4(e), ke = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || ms(e.type, e.memoizedProps)), a = !a), a && Xe && j2(e), K4(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Xe = b8(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Xe = b8(e);
    } else
      t === 27 ? (t = Xe, Z2(e.type) ? (e = Cs, Cs = null, Xe = e) : Xe = t) : Xe = St ? y1(e.stateNode.nextSibling) : null;
    return !0;
  }
  function d3() {
    Xe = St = null, ke = !1;
  }
  function Wi() {
    var e = E2;
    return e !== null && (Pt === null ? Pt = e : Pt.push.apply(
      Pt,
      e
    ), E2 = null), e;
  }
  function Ga(e) {
    E2 === null ? E2 = [e] : E2.push(e);
  }
  var Ii = A(null), f3 = null, K1 = null;
  function D2(e, t, a) {
    le(Ii, t._currentValue), t._currentValue = a;
  }
  function J1(e) {
    e._currentValue = Ii.current, Q(Ii);
  }
  function Pi(e, t, a) {
    for (; e !== null; ) {
      var n = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function el(e, t, a, n) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var s = i.dependencies;
      if (s !== null) {
        var d = i.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var m = s;
          s = i;
          for (var x = 0; x < t.length; x++)
            if (m.context === t[x]) {
              s.lanes |= a, m = s.alternate, m !== null && (m.lanes |= a), Pi(
                s.return,
                a,
                e
              ), n || (d = null);
              break e;
            }
          s = m.next;
        }
      } else if (i.tag === 18) {
        if (d = i.return, d === null) throw Error(o(341));
        d.lanes |= a, s = d.alternate, s !== null && (s.lanes |= a), Pi(d, a, e), d = null;
      } else d = i.child;
      if (d !== null) d.return = i;
      else
        for (d = i; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (i = d.sibling, i !== null) {
            i.return = d.return, d = i;
            break;
          }
          d = d.return;
        }
      i = d;
    }
  }
  function F3(e, t, a, n) {
    e = null;
    for (var i = t, s = !1; i !== null; ) {
      if (!s) {
        if ((i.flags & 524288) !== 0) s = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var d = i.alternate;
        if (d === null) throw Error(o(387));
        if (d = d.memoizedProps, d !== null) {
          var m = i.type;
          i1(i.pendingProps.value, d.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (i === Ee.current) {
        if (d = i.alternate, d === null) throw Error(o(387));
        d.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(g0) : e = [g0]);
      }
      i = i.return;
    }
    e !== null && el(
      t,
      e,
      a,
      n
    ), t.flags |= 262144;
  }
  function rn(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!i1(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function h3(e) {
    f3 = e, K1 = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Et(e) {
    return J4(f3, e);
  }
  function on(e, t) {
    return f3 === null && h3(e), J4(e, t);
  }
  function J4(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, K1 === null) {
      if (e === null) throw Error(o(308));
      K1 = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else K1 = K1.next = t;
    return a;
  }
  var H7 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, n) {
        e.push(n);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, Z7 = c.unstable_scheduleCallback, Q7 = c.unstable_NormalPriority, ot = {
    $$typeof: ae,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function tl() {
    return {
      controller: new H7(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Fa(e) {
    e.refCount--, e.refCount === 0 && Z7(Q7, function() {
      e.controller.abort();
    });
  }
  var Ya = null, al = 0, Y3 = 0, V3 = null;
  function G7(e, t) {
    if (Ya === null) {
      var a = Ya = [];
      al = 0, Y3 = ls(), V3 = {
        status: "pending",
        value: void 0,
        then: function(n) {
          a.push(n);
        }
      };
    }
    return al++, t.then(W4, W4), t;
  }
  function W4() {
    if (--al === 0 && Ya !== null) {
      V3 !== null && (V3.status = "fulfilled");
      var e = Ya;
      Ya = null, Y3 = 0, V3 = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function F7(e, t) {
    var a = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        a.push(i);
      }
    };
    return e.then(
      function() {
        n.status = "fulfilled", n.value = t;
        for (var i = 0; i < a.length; i++) (0, a[i])(t);
      },
      function(i) {
        for (n.status = "rejected", n.reason = i, i = 0; i < a.length; i++)
          (0, a[i])(void 0);
      }
    ), n;
  }
  var I4 = B.S;
  B.S = function(e, t) {
    N5 = at(), typeof t == "object" && t !== null && typeof t.then == "function" && G7(e, t), I4 !== null && I4(e, t);
  };
  var m3 = A(null);
  function nl() {
    var e = m3.current;
    return e !== null ? e : Ye.pooledCache;
  }
  function un(e, t) {
    t === null ? le(m3, m3.current) : le(m3, t.pool);
  }
  function P4() {
    var e = nl();
    return e === null ? null : { parent: ot._currentValue, pool: e };
  }
  var X3 = Error(o(460)), il = Error(o(474)), dn = Error(o(542)), fn = { then: function() {
  } };
  function e6(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function t6(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Ct, Ct), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, n6(e), e;
      default:
        if (typeof t.status == "string") t.then(Ct, Ct);
        else {
          if (e = Ye, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(n) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = n;
              }
            },
            function(n) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = n;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, n6(e), e;
        }
        throw g3 = t, X3;
    }
  }
  function p3(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (g3 = a, X3) : a;
    }
  }
  var g3 = null;
  function a6() {
    if (g3 === null) throw Error(o(459));
    var e = g3;
    return g3 = null, e;
  }
  function n6(e) {
    if (e === X3 || e === dn)
      throw Error(o(483));
  }
  var $3 = null, Va = 0;
  function hn(e) {
    var t = Va;
    return Va += 1, $3 === null && ($3 = []), t6($3, e, t);
  }
  function Xa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function mn(e, t) {
    throw t.$$typeof === _ ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function i6(e) {
    function t(E, L) {
      if (e) {
        var M = E.deletions;
        M === null ? (E.deletions = [L], E.flags |= 16) : M.push(L);
      }
    }
    function a(E, L) {
      if (!e) return null;
      for (; L !== null; )
        t(E, L), L = L.sibling;
      return null;
    }
    function n(E) {
      for (var L = /* @__PURE__ */ new Map(); E !== null; )
        E.key !== null ? L.set(E.key, E) : L.set(E.index, E), E = E.sibling;
      return L;
    }
    function i(E, L) {
      return E = X1(E, L), E.index = 0, E.sibling = null, E;
    }
    function s(E, L, M) {
      return E.index = M, e ? (M = E.alternate, M !== null ? (M = M.index, M < L ? (E.flags |= 67108866, L) : M) : (E.flags |= 67108866, L)) : (E.flags |= 1048576, L);
    }
    function d(E) {
      return e && E.alternate === null && (E.flags |= 67108866), E;
    }
    function m(E, L, M, F) {
      return L === null || L.tag !== 6 ? (L = Vi(M, E.mode, F), L.return = E, L) : (L = i(L, M), L.return = E, L);
    }
    function x(E, L, M, F) {
      var de = M.type;
      return de === W ? Z(
        E,
        L,
        M.props.children,
        F,
        M.key
      ) : L !== null && (L.elementType === de || typeof de == "object" && de !== null && de.$$typeof === j && p3(de) === L.type) ? (L = i(L, M.props), Xa(L, M), L.return = E, L) : (L = sn(
        M.type,
        M.key,
        M.props,
        null,
        E.mode,
        F
      ), Xa(L, M), L.return = E, L);
    }
    function T(E, L, M, F) {
      return L === null || L.tag !== 4 || L.stateNode.containerInfo !== M.containerInfo || L.stateNode.implementation !== M.implementation ? (L = Xi(M, E.mode, F), L.return = E, L) : (L = i(L, M.children || []), L.return = E, L);
    }
    function Z(E, L, M, F, de) {
      return L === null || L.tag !== 7 ? (L = u3(
        M,
        E.mode,
        F,
        de
      ), L.return = E, L) : (L = i(L, M), L.return = E, L);
    }
    function V(E, L, M) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return L = Vi(
          "" + L,
          E.mode,
          M
        ), L.return = E, L;
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case D:
            return M = sn(
              L.type,
              L.key,
              L.props,
              null,
              E.mode,
              M
            ), Xa(M, L), M.return = E, M;
          case G:
            return L = Xi(
              L,
              E.mode,
              M
            ), L.return = E, L;
          case j:
            return L = p3(L), V(E, L, M);
        }
        if (ce(L) || O(L))
          return L = u3(
            L,
            E.mode,
            M,
            null
          ), L.return = E, L;
        if (typeof L.then == "function")
          return V(E, hn(L), M);
        if (L.$$typeof === ae)
          return V(
            E,
            on(E, L),
            M
          );
        mn(E, L);
      }
      return null;
    }
    function z(E, L, M, F) {
      var de = L !== null ? L.key : null;
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return de !== null ? null : m(E, L, "" + M, F);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case D:
            return M.key === de ? x(E, L, M, F) : null;
          case G:
            return M.key === de ? T(E, L, M, F) : null;
          case j:
            return M = p3(M), z(E, L, M, F);
        }
        if (ce(M) || O(M))
          return de !== null ? null : Z(E, L, M, F, null);
        if (typeof M.then == "function")
          return z(
            E,
            L,
            hn(M),
            F
          );
        if (M.$$typeof === ae)
          return z(
            E,
            L,
            on(E, M),
            F
          );
        mn(E, M);
      }
      return null;
    }
    function q(E, L, M, F, de) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return E = E.get(M) || null, m(L, E, "" + F, de);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case D:
            return E = E.get(
              F.key === null ? M : F.key
            ) || null, x(L, E, F, de);
          case G:
            return E = E.get(
              F.key === null ? M : F.key
            ) || null, T(L, E, F, de);
          case j:
            return F = p3(F), q(
              E,
              L,
              M,
              F,
              de
            );
        }
        if (ce(F) || O(F))
          return E = E.get(M) || null, Z(L, E, F, de, null);
        if (typeof F.then == "function")
          return q(
            E,
            L,
            M,
            hn(F),
            de
          );
        if (F.$$typeof === ae)
          return q(
            E,
            L,
            M,
            on(L, F),
            de
          );
        mn(L, F);
      }
      return null;
    }
    function re(E, L, M, F) {
      for (var de = null, Te = null, ue = L, Ae = L = 0, De = null; ue !== null && Ae < M.length; Ae++) {
        ue.index > Ae ? (De = ue, ue = null) : De = ue.sibling;
        var _e = z(
          E,
          ue,
          M[Ae],
          F
        );
        if (_e === null) {
          ue === null && (ue = De);
          break;
        }
        e && ue && _e.alternate === null && t(E, ue), L = s(_e, L, Ae), Te === null ? de = _e : Te.sibling = _e, Te = _e, ue = De;
      }
      if (Ae === M.length)
        return a(E, ue), ke && $1(E, Ae), de;
      if (ue === null) {
        for (; Ae < M.length; Ae++)
          ue = V(E, M[Ae], F), ue !== null && (L = s(
            ue,
            L,
            Ae
          ), Te === null ? de = ue : Te.sibling = ue, Te = ue);
        return ke && $1(E, Ae), de;
      }
      for (ue = n(ue); Ae < M.length; Ae++)
        De = q(
          ue,
          E,
          Ae,
          M[Ae],
          F
        ), De !== null && (e && De.alternate !== null && ue.delete(
          De.key === null ? Ae : De.key
        ), L = s(
          De,
          L,
          Ae
        ), Te === null ? de = De : Te.sibling = De, Te = De);
      return e && ue.forEach(function(V2) {
        return t(E, V2);
      }), ke && $1(E, Ae), de;
    }
    function ge(E, L, M, F) {
      if (M == null) throw Error(o(151));
      for (var de = null, Te = null, ue = L, Ae = L = 0, De = null, _e = M.next(); ue !== null && !_e.done; Ae++, _e = M.next()) {
        ue.index > Ae ? (De = ue, ue = null) : De = ue.sibling;
        var V2 = z(E, ue, _e.value, F);
        if (V2 === null) {
          ue === null && (ue = De);
          break;
        }
        e && ue && V2.alternate === null && t(E, ue), L = s(V2, L, Ae), Te === null ? de = V2 : Te.sibling = V2, Te = V2, ue = De;
      }
      if (_e.done)
        return a(E, ue), ke && $1(E, Ae), de;
      if (ue === null) {
        for (; !_e.done; Ae++, _e = M.next())
          _e = V(E, _e.value, F), _e !== null && (L = s(_e, L, Ae), Te === null ? de = _e : Te.sibling = _e, Te = _e);
        return ke && $1(E, Ae), de;
      }
      for (ue = n(ue); !_e.done; Ae++, _e = M.next())
        _e = q(ue, E, Ae, _e.value, F), _e !== null && (e && _e.alternate !== null && ue.delete(_e.key === null ? Ae : _e.key), L = s(_e, L, Ae), Te === null ? de = _e : Te.sibling = _e, Te = _e);
      return e && ue.forEach(function(tr) {
        return t(E, tr);
      }), ke && $1(E, Ae), de;
    }
    function Fe(E, L, M, F) {
      if (typeof M == "object" && M !== null && M.type === W && M.key === null && (M = M.props.children), typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case D:
            e: {
              for (var de = M.key; L !== null; ) {
                if (L.key === de) {
                  if (de = M.type, de === W) {
                    if (L.tag === 7) {
                      a(
                        E,
                        L.sibling
                      ), F = i(
                        L,
                        M.props.children
                      ), F.return = E, E = F;
                      break e;
                    }
                  } else if (L.elementType === de || typeof de == "object" && de !== null && de.$$typeof === j && p3(de) === L.type) {
                    a(
                      E,
                      L.sibling
                    ), F = i(L, M.props), Xa(F, M), F.return = E, E = F;
                    break e;
                  }
                  a(E, L);
                  break;
                } else t(E, L);
                L = L.sibling;
              }
              M.type === W ? (F = u3(
                M.props.children,
                E.mode,
                F,
                M.key
              ), F.return = E, E = F) : (F = sn(
                M.type,
                M.key,
                M.props,
                null,
                E.mode,
                F
              ), Xa(F, M), F.return = E, E = F);
            }
            return d(E);
          case G:
            e: {
              for (de = M.key; L !== null; ) {
                if (L.key === de)
                  if (L.tag === 4 && L.stateNode.containerInfo === M.containerInfo && L.stateNode.implementation === M.implementation) {
                    a(
                      E,
                      L.sibling
                    ), F = i(L, M.children || []), F.return = E, E = F;
                    break e;
                  } else {
                    a(E, L);
                    break;
                  }
                else t(E, L);
                L = L.sibling;
              }
              F = Xi(M, E.mode, F), F.return = E, E = F;
            }
            return d(E);
          case j:
            return M = p3(M), Fe(
              E,
              L,
              M,
              F
            );
        }
        if (ce(M))
          return re(
            E,
            L,
            M,
            F
          );
        if (O(M)) {
          if (de = O(M), typeof de != "function") throw Error(o(150));
          return M = de.call(M), ge(
            E,
            L,
            M,
            F
          );
        }
        if (typeof M.then == "function")
          return Fe(
            E,
            L,
            hn(M),
            F
          );
        if (M.$$typeof === ae)
          return Fe(
            E,
            L,
            on(E, M),
            F
          );
        mn(E, M);
      }
      return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, L !== null && L.tag === 6 ? (a(E, L.sibling), F = i(L, M), F.return = E, E = F) : (a(E, L), F = Vi(M, E.mode, F), F.return = E, E = F), d(E)) : a(E, L);
    }
    return function(E, L, M, F) {
      try {
        Va = 0;
        var de = Fe(
          E,
          L,
          M,
          F
        );
        return $3 = null, de;
      } catch (ue) {
        if (ue === X3 || ue === dn) throw ue;
        var Te = l1(29, ue, null, E.mode);
        return Te.lanes = F, Te.return = E, Te;
      } finally {
      }
    };
  }
  var v3 = i6(!0), l6 = i6(!1), k2 = !1;
  function ll(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function sl(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function M2(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function B2(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Ne & 2) !== 0) {
      var i = n.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), n.pending = t, t = ln(e), Q4(e, null, a), t;
    }
    return nn(e, n, t, a), ln(e);
  }
  function $a(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var n = t.lanes;
      n &= e.pendingLanes, a |= n, t.lanes = a, n1(e, a);
    }
  }
  function cl(e, t) {
    var a = e.updateQueue, n = e.alternate;
    if (n !== null && (n = n.updateQueue, a === n)) {
      var i = null, s = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var d = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          s === null ? i = s = d : s = s.next = d, a = a.next;
        } while (a !== null);
        s === null ? i = s = t : s = s.next = t;
      } else i = s = t;
      a = {
        baseState: n.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: s,
        shared: n.shared,
        callbacks: n.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var rl = !1;
  function Ka() {
    if (rl) {
      var e = V3;
      if (e !== null) throw e;
    }
  }
  function Ja(e, t, a, n) {
    rl = !1;
    var i = e.updateQueue;
    k2 = !1;
    var s = i.firstBaseUpdate, d = i.lastBaseUpdate, m = i.shared.pending;
    if (m !== null) {
      i.shared.pending = null;
      var x = m, T = x.next;
      x.next = null, d === null ? s = T : d.next = T, d = x;
      var Z = e.alternate;
      Z !== null && (Z = Z.updateQueue, m = Z.lastBaseUpdate, m !== d && (m === null ? Z.firstBaseUpdate = T : m.next = T, Z.lastBaseUpdate = x));
    }
    if (s !== null) {
      var V = i.baseState;
      d = 0, Z = T = x = null, m = s;
      do {
        var z = m.lane & -536870913, q = z !== m.lane;
        if (q ? (je & z) === z : (n & z) === z) {
          z !== 0 && z === Y3 && (rl = !0), Z !== null && (Z = Z.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          e: {
            var re = e, ge = m;
            z = t;
            var Fe = a;
            switch (ge.tag) {
              case 1:
                if (re = ge.payload, typeof re == "function") {
                  V = re.call(Fe, V, z);
                  break e;
                }
                V = re;
                break e;
              case 3:
                re.flags = re.flags & -65537 | 128;
              case 0:
                if (re = ge.payload, z = typeof re == "function" ? re.call(Fe, V, z) : re, z == null) break e;
                V = b({}, V, z);
                break e;
              case 2:
                k2 = !0;
            }
          }
          z = m.callback, z !== null && (e.flags |= 64, q && (e.flags |= 8192), q = i.callbacks, q === null ? i.callbacks = [z] : q.push(z));
        } else
          q = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, Z === null ? (T = Z = q, x = V) : Z = Z.next = q, d |= z;
        if (m = m.next, m === null) {
          if (m = i.shared.pending, m === null)
            break;
          q = m, m = q.next, q.next = null, i.lastBaseUpdate = q, i.shared.pending = null;
        }
      } while (!0);
      Z === null && (x = V), i.baseState = x, i.firstBaseUpdate = T, i.lastBaseUpdate = Z, s === null && (i.shared.lanes = 0), R2 |= d, e.lanes = d, e.memoizedState = V;
    }
  }
  function s6(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function c6(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        s6(a[e], t);
  }
  var K3 = A(null), pn = A(0);
  function r6(e, t) {
    e = l2, le(pn, e), le(K3, t), l2 = e | t.baseLanes;
  }
  function ol() {
    le(pn, l2), le(K3, K3.current);
  }
  function ul() {
    l2 = pn.current, Q(K3), Q(pn);
  }
  var s1 = A(null), v1 = null;
  function T2(e) {
    var t = e.alternate;
    le(it, it.current & 1), le(s1, e), v1 === null && (t === null || K3.current !== null || t.memoizedState !== null) && (v1 = e);
  }
  function dl(e) {
    le(it, it.current), le(s1, e), v1 === null && (v1 = e);
  }
  function o6(e) {
    e.tag === 22 ? (le(it, it.current), le(s1, e), v1 === null && (v1 = e)) : _2();
  }
  function _2() {
    le(it, it.current), le(s1, s1.current);
  }
  function c1(e) {
    Q(s1), v1 === e && (v1 = null), Q(it);
  }
  var it = A(0);
  function gn(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || vs(a) || ys(a)))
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
  var W1 = 0, we = null, Qe = null, ut = null, vn = !1, J3 = !1, y3 = !1, yn = 0, Wa = 0, W3 = null, Y7 = 0;
  function Pe() {
    throw Error(o(321));
  }
  function fl(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!i1(e[a], t[a])) return !1;
    return !0;
  }
  function hl(e, t, a, n, i, s) {
    return W1 = s, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, B.H = e === null || e.memoizedState === null ? V6 : Dl, y3 = !1, s = a(n, i), y3 = !1, J3 && (s = d6(
      t,
      a,
      n,
      i
    )), u6(e), s;
  }
  function u6(e) {
    B.H = e0;
    var t = Qe !== null && Qe.next !== null;
    if (W1 = 0, ut = Qe = we = null, vn = !1, Wa = 0, W3 = null, t) throw Error(o(300));
    e === null || dt || (e = e.dependencies, e !== null && rn(e) && (dt = !0));
  }
  function d6(e, t, a, n) {
    we = e;
    var i = 0;
    do {
      if (J3 && (W3 = null), Wa = 0, J3 = !1, 25 <= i) throw Error(o(301));
      if (i += 1, ut = Qe = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      B.H = X6, s = t(a, n);
    } while (J3);
    return s;
  }
  function V7() {
    var e = B.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ia(t) : t, e = e.useState()[0], (Qe !== null ? Qe.memoizedState : null) !== e && (we.flags |= 1024), t;
  }
  function ml() {
    var e = yn !== 0;
    return yn = 0, e;
  }
  function pl(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function gl(e) {
    if (vn) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      vn = !1;
    }
    W1 = 0, ut = Qe = we = null, J3 = !1, Wa = yn = 0, W3 = null;
  }
  function Ht() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ut === null ? we.memoizedState = ut = e : ut = ut.next = e, ut;
  }
  function lt() {
    if (Qe === null) {
      var e = we.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Qe.next;
    var t = ut === null ? we.memoizedState : ut.next;
    if (t !== null)
      ut = t, Qe = e;
    else {
      if (e === null)
        throw we.alternate === null ? Error(o(467)) : Error(o(310));
      Qe = e, e = {
        memoizedState: Qe.memoizedState,
        baseState: Qe.baseState,
        baseQueue: Qe.baseQueue,
        queue: Qe.queue,
        next: null
      }, ut === null ? we.memoizedState = ut = e : ut = ut.next = e;
    }
    return ut;
  }
  function Cn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ia(e) {
    var t = Wa;
    return Wa += 1, W3 === null && (W3 = []), e = t6(W3, e, t), t = we, (ut === null ? t.memoizedState : ut.next) === null && (t = t.alternate, B.H = t === null || t.memoizedState === null ? V6 : Dl), e;
  }
  function bn(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ia(e);
      if (e.$$typeof === ae) return Et(e);
    }
    throw Error(o(438, String(e)));
  }
  function vl(e) {
    var t = null, a = we.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var n = we.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (t = {
        data: n.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Cn(), we.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++)
        a[n] = U;
    return t.index++, a;
  }
  function I1(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function xn(e) {
    var t = lt();
    return yl(t, Qe, e);
  }
  function yl(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = a;
    var i = e.baseQueue, s = n.pending;
    if (s !== null) {
      if (i !== null) {
        var d = i.next;
        i.next = s.next, s.next = d;
      }
      t.baseQueue = i = s, n.pending = null;
    }
    if (s = e.baseState, i === null) e.memoizedState = s;
    else {
      t = i.next;
      var m = d = null, x = null, T = t, Z = !1;
      do {
        var V = T.lane & -536870913;
        if (V !== T.lane ? (je & V) === V : (W1 & V) === V) {
          var z = T.revertLane;
          if (z === 0)
            x !== null && (x = x.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), V === Y3 && (Z = !0);
          else if ((W1 & z) === z) {
            T = T.next, z === Y3 && (Z = !0);
            continue;
          } else
            V = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, x === null ? (m = x = V, d = s) : x = x.next = V, we.lanes |= z, R2 |= z;
          V = T.action, y3 && a(s, V), s = T.hasEagerState ? T.eagerState : a(s, V);
        } else
          z = {
            lane: V,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, x === null ? (m = x = z, d = s) : x = x.next = z, we.lanes |= V, R2 |= V;
        T = T.next;
      } while (T !== null && T !== t);
      if (x === null ? d = s : x.next = m, !i1(s, e.memoizedState) && (dt = !0, Z && (a = V3, a !== null)))
        throw a;
      e.memoizedState = s, e.baseState = d, e.baseQueue = x, n.lastRenderedState = s;
    }
    return i === null && (n.lanes = 0), [e.memoizedState, n.dispatch];
  }
  function Cl(e) {
    var t = lt(), a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch, i = a.pending, s = t.memoizedState;
    if (i !== null) {
      a.pending = null;
      var d = i = i.next;
      do
        s = e(s, d.action), d = d.next;
      while (d !== i);
      i1(s, t.memoizedState) || (dt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), a.lastRenderedState = s;
    }
    return [s, n];
  }
  function f6(e, t, a) {
    var n = we, i = lt(), s = ke;
    if (s) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var d = !i1(
      (Qe || i).memoizedState,
      a
    );
    if (d && (i.memoizedState = a, dt = !0), i = i.queue, wl(p6.bind(null, n, i, e), [
      e
    ]), i.getSnapshot !== t || d || ut !== null && ut.memoizedState.tag & 1) {
      if (n.flags |= 2048, I3(
        9,
        { destroy: void 0 },
        m6.bind(
          null,
          n,
          i,
          a,
          t
        ),
        null
      ), Ye === null) throw Error(o(349));
      s || (W1 & 127) !== 0 || h6(n, t, a);
    }
    return a;
  }
  function h6(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = we.updateQueue, t === null ? (t = Cn(), we.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function m6(e, t, a, n) {
    t.value = a, t.getSnapshot = n, g6(t) && v6(e);
  }
  function p6(e, t, a) {
    return a(function() {
      g6(t) && v6(e);
    });
  }
  function g6(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !i1(e, a);
    } catch {
      return !0;
    }
  }
  function v6(e) {
    var t = o3(e, 2);
    t !== null && e1(t, e, 2);
  }
  function bl(e) {
    var t = Ht();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), y3) {
        Ft(!0);
        try {
          a();
        } finally {
          Ft(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: I1,
      lastRenderedState: e
    }, t;
  }
  function y6(e, t, a, n) {
    return e.baseState = a, yl(
      e,
      Qe,
      typeof n == "function" ? n : I1
    );
  }
  function X7(e, t, a, n, i) {
    if (Ln(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          s.listeners.push(d);
        }
      };
      B.T !== null ? a(!0) : s.isTransition = !1, n(s), a = t.pending, a === null ? (s.next = t.pending = s, C6(t, s)) : (s.next = a.next, t.pending = a.next = s);
    }
  }
  function C6(e, t) {
    var a = t.action, n = t.payload, i = e.state;
    if (t.isTransition) {
      var s = B.T, d = {};
      B.T = d;
      try {
        var m = a(i, n), x = B.S;
        x !== null && x(d, m), b6(e, t, m);
      } catch (T) {
        xl(e, t, T);
      } finally {
        s !== null && d.types !== null && (s.types = d.types), B.T = s;
      }
    } else
      try {
        s = a(i, n), b6(e, t, s);
      } catch (T) {
        xl(e, t, T);
      }
  }
  function b6(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(n) {
        x6(e, t, n);
      },
      function(n) {
        return xl(e, t, n);
      }
    ) : x6(e, t, a);
  }
  function x6(e, t, a) {
    t.status = "fulfilled", t.value = a, w6(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, C6(e, a)));
  }
  function xl(e, t, a) {
    var n = e.pending;
    if (e.pending = null, n !== null) {
      n = n.next;
      do
        t.status = "rejected", t.reason = a, w6(t), t = t.next;
      while (t !== n);
    }
    e.action = null;
  }
  function w6(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function A6(e, t) {
    return t;
  }
  function L6(e, t) {
    if (ke) {
      var a = Ye.formState;
      if (a !== null) {
        e: {
          var n = we;
          if (ke) {
            if (Xe) {
              t: {
                for (var i = Xe, s = g1; i.nodeType !== 8; ) {
                  if (!s) {
                    i = null;
                    break t;
                  }
                  if (i = y1(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                s = i.data, i = s === "F!" || s === "F" ? i : null;
              }
              if (i) {
                Xe = y1(
                  i.nextSibling
                ), n = i.data === "F!";
                break e;
              }
            }
            j2(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return a = Ht(), a.memoizedState = a.baseState = t, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: A6,
      lastRenderedState: t
    }, a.queue = n, a = G6.bind(
      null,
      we,
      n
    ), n.dispatch = a, n = bl(!1), s = jl.bind(
      null,
      we,
      !1,
      n.queue
    ), n = Ht(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, n.queue = i, a = X7.bind(
      null,
      we,
      i,
      s,
      a
    ), i.dispatch = a, n.memoizedState = e, [t, a, !1];
  }
  function S6(e) {
    var t = lt();
    return E6(t, Qe, e);
  }
  function E6(e, t, a) {
    if (t = yl(
      e,
      t,
      A6
    )[0], e = xn(I1)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var n = Ia(t);
      } catch (d) {
        throw d === X3 ? dn : d;
      }
    else n = t;
    t = lt();
    var i = t.queue, s = i.dispatch;
    return a !== t.memoizedState && (we.flags |= 2048, I3(
      9,
      { destroy: void 0 },
      $7.bind(null, i, a),
      null
    )), [n, s, e];
  }
  function $7(e, t) {
    e.action = t;
  }
  function j6(e) {
    var t = lt(), a = Qe;
    if (a !== null)
      return E6(t, a, e);
    lt(), t = t.memoizedState, a = lt();
    var n = a.queue.dispatch;
    return a.memoizedState = e, [t, n, !1];
  }
  function I3(e, t, a, n) {
    return e = { tag: e, create: a, deps: n, inst: t, next: null }, t = we.updateQueue, t === null && (t = Cn(), we.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (n = a.next, a.next = e, e.next = n, t.lastEffect = e), e;
  }
  function D6() {
    return lt().memoizedState;
  }
  function wn(e, t, a, n) {
    var i = Ht();
    we.flags |= e, i.memoizedState = I3(
      1 | t,
      { destroy: void 0 },
      a,
      n === void 0 ? null : n
    );
  }
  function An(e, t, a, n) {
    var i = lt();
    n = n === void 0 ? null : n;
    var s = i.memoizedState.inst;
    Qe !== null && n !== null && fl(n, Qe.memoizedState.deps) ? i.memoizedState = I3(t, s, a, n) : (we.flags |= e, i.memoizedState = I3(
      1 | t,
      s,
      a,
      n
    ));
  }
  function k6(e, t) {
    wn(8390656, 8, e, t);
  }
  function wl(e, t) {
    An(2048, 8, e, t);
  }
  function K7(e) {
    we.flags |= 4;
    var t = we.updateQueue;
    if (t === null)
      t = Cn(), we.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function M6(e) {
    var t = lt().memoizedState;
    return K7({ ref: t, nextImpl: e }), function() {
      if ((Ne & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function B6(e, t) {
    return An(4, 2, e, t);
  }
  function T6(e, t) {
    return An(4, 4, e, t);
  }
  function _6(e, t) {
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
  function z6(e, t, a) {
    a = a != null ? a.concat([e]) : null, An(4, 4, _6.bind(null, t, e), a);
  }
  function Al() {
  }
  function N6(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && fl(t, n[1]) ? n[0] : (a.memoizedState = [e, t], e);
  }
  function R6(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && fl(t, n[1]))
      return n[0];
    if (n = e(), y3) {
      Ft(!0);
      try {
        e();
      } finally {
        Ft(!1);
      }
    }
    return a.memoizedState = [n, t], n;
  }
  function Ll(e, t, a) {
    return a === void 0 || (W1 & 1073741824) !== 0 && (je & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = O5(), we.lanes |= e, R2 |= e, a);
  }
  function O6(e, t, a, n) {
    return i1(a, t) ? a : K3.current !== null ? (e = Ll(e, a, n), i1(e, t) || (dt = !0), e) : (W1 & 42) === 0 || (W1 & 1073741824) !== 0 && (je & 261930) === 0 ? (dt = !0, e.memoizedState = a) : (e = O5(), we.lanes |= e, R2 |= e, t);
  }
  function U6(e, t, a, n, i) {
    var s = J.p;
    J.p = s !== 0 && 8 > s ? s : 8;
    var d = B.T, m = {};
    B.T = m, jl(e, !1, t, a);
    try {
      var x = i(), T = B.S;
      if (T !== null && T(m, x), x !== null && typeof x == "object" && typeof x.then == "function") {
        var Z = F7(
          x,
          n
        );
        Pa(
          e,
          t,
          Z,
          u1(e)
        );
      } else
        Pa(
          e,
          t,
          n,
          u1(e)
        );
    } catch (V) {
      Pa(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: V },
        u1()
      );
    } finally {
      J.p = s, d !== null && m.types !== null && (d.types = m.types), B.T = d;
    }
  }
  function J7() {
  }
  function Sl(e, t, a, n) {
    if (e.tag !== 5) throw Error(o(476));
    var i = q6(e).queue;
    U6(
      e,
      i,
      t,
      te,
      a === null ? J7 : function() {
        return H6(e), a(n);
      }
    );
  }
  function q6(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: te,
      baseState: te,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: I1,
        lastRenderedState: te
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
        lastRenderedReducer: I1,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function H6(e) {
    var t = q6(e);
    t.next === null && (t = e.alternate.memoizedState), Pa(
      e,
      t.next.queue,
      {},
      u1()
    );
  }
  function El() {
    return Et(g0);
  }
  function Z6() {
    return lt().memoizedState;
  }
  function Q6() {
    return lt().memoizedState;
  }
  function W7(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = u1();
          e = M2(a);
          var n = B2(t, e, a);
          n !== null && (e1(n, t, a), $a(n, t, a)), t = { cache: tl() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function I7(e, t, a) {
    var n = u1();
    a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ln(e) ? F6(t, a) : (a = Fi(e, t, a, n), a !== null && (e1(a, e, n), Y6(a, t, n)));
  }
  function G6(e, t, a) {
    var n = u1();
    Pa(e, t, a, n);
  }
  function Pa(e, t, a, n) {
    var i = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ln(e)) F6(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var d = t.lastRenderedState, m = s(d, a);
          if (i.hasEagerState = !0, i.eagerState = m, i1(m, d))
            return nn(e, t, i, 0), Ye === null && an(), !1;
        } catch {
        } finally {
        }
      if (a = Fi(e, t, i, n), a !== null)
        return e1(a, e, n), Y6(a, t, n), !0;
    }
    return !1;
  }
  function jl(e, t, a, n) {
    if (n = {
      lane: 2,
      revertLane: ls(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ln(e)) {
      if (t) throw Error(o(479));
    } else
      t = Fi(
        e,
        a,
        n,
        2
      ), t !== null && e1(t, e, 2);
  }
  function Ln(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we;
  }
  function F6(e, t) {
    J3 = vn = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Y6(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      n &= e.pendingLanes, a |= n, t.lanes = a, n1(e, a);
    }
  }
  var e0 = {
    readContext: Et,
    use: bn,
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
  e0.useEffectEvent = Pe;
  var V6 = {
    readContext: Et,
    use: bn,
    useCallback: function(e, t) {
      return Ht().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Et,
    useEffect: k6,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, wn(
        4194308,
        4,
        _6.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return wn(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      wn(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ht();
      t = t === void 0 ? null : t;
      var n = e();
      if (y3) {
        Ft(!0);
        try {
          e();
        } finally {
          Ft(!1);
        }
      }
      return a.memoizedState = [n, t], n;
    },
    useReducer: function(e, t, a) {
      var n = Ht();
      if (a !== void 0) {
        var i = a(t);
        if (y3) {
          Ft(!0);
          try {
            a(t);
          } finally {
            Ft(!1);
          }
        }
      } else i = t;
      return n.memoizedState = n.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, n.queue = e, e = e.dispatch = I7.bind(
        null,
        we,
        e
      ), [n.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ht();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bl(e);
      var t = e.queue, a = G6.bind(null, we, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Al,
    useDeferredValue: function(e, t) {
      var a = Ht();
      return Ll(a, e, t);
    },
    useTransition: function() {
      var e = bl(!1);
      return e = U6.bind(
        null,
        we,
        e.queue,
        !0,
        !1
      ), Ht().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var n = we, i = Ht();
      if (ke) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = t(), Ye === null)
          throw Error(o(349));
        (je & 127) !== 0 || h6(n, t, a);
      }
      i.memoizedState = a;
      var s = { value: a, getSnapshot: t };
      return i.queue = s, k6(p6.bind(null, n, s, e), [
        e
      ]), n.flags |= 2048, I3(
        9,
        { destroy: void 0 },
        m6.bind(
          null,
          n,
          s,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Ht(), t = Ye.identifierPrefix;
      if (ke) {
        var a = _1, n = T1;
        a = (n & ~(1 << 32 - At(n) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = yn++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Y7++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: El,
    useFormState: L6,
    useActionState: L6,
    useOptimistic: function(e) {
      var t = Ht();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = jl.bind(
        null,
        we,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: vl,
    useCacheRefresh: function() {
      return Ht().memoizedState = W7.bind(
        null,
        we
      );
    },
    useEffectEvent: function(e) {
      var t = Ht(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ne & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Dl = {
    readContext: Et,
    use: bn,
    useCallback: N6,
    useContext: Et,
    useEffect: wl,
    useImperativeHandle: z6,
    useInsertionEffect: B6,
    useLayoutEffect: T6,
    useMemo: R6,
    useReducer: xn,
    useRef: D6,
    useState: function() {
      return xn(I1);
    },
    useDebugValue: Al,
    useDeferredValue: function(e, t) {
      var a = lt();
      return O6(
        a,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = xn(I1)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ia(e),
        t
      ];
    },
    useSyncExternalStore: f6,
    useId: Z6,
    useHostTransitionStatus: El,
    useFormState: S6,
    useActionState: S6,
    useOptimistic: function(e, t) {
      var a = lt();
      return y6(a, Qe, e, t);
    },
    useMemoCache: vl,
    useCacheRefresh: Q6
  };
  Dl.useEffectEvent = M6;
  var X6 = {
    readContext: Et,
    use: bn,
    useCallback: N6,
    useContext: Et,
    useEffect: wl,
    useImperativeHandle: z6,
    useInsertionEffect: B6,
    useLayoutEffect: T6,
    useMemo: R6,
    useReducer: Cl,
    useRef: D6,
    useState: function() {
      return Cl(I1);
    },
    useDebugValue: Al,
    useDeferredValue: function(e, t) {
      var a = lt();
      return Qe === null ? Ll(a, e, t) : O6(
        a,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Cl(I1)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ia(e),
        t
      ];
    },
    useSyncExternalStore: f6,
    useId: Z6,
    useHostTransitionStatus: El,
    useFormState: j6,
    useActionState: j6,
    useOptimistic: function(e, t) {
      var a = lt();
      return Qe !== null ? y6(a, Qe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: vl,
    useCacheRefresh: Q6
  };
  X6.useEffectEvent = M6;
  function kl(e, t, a, n) {
    t = e.memoizedState, a = a(n, t), a = a == null ? t : b({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Ml = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var n = u1(), i = M2(n);
      i.payload = t, a != null && (i.callback = a), t = B2(e, i, n), t !== null && (e1(t, e, n), $a(t, e, n));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var n = u1(), i = M2(n);
      i.tag = 1, i.payload = t, a != null && (i.callback = a), t = B2(e, i, n), t !== null && (e1(t, e, n), $a(t, e, n));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = u1(), n = M2(a);
      n.tag = 2, t != null && (n.callback = t), t = B2(e, n, a), t !== null && (e1(t, e, a), $a(t, e, a));
    }
  };
  function $6(e, t, a, n, i, s, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, s, d) : t.prototype && t.prototype.isPureReactComponent ? !Ha(a, n) || !Ha(i, s) : !0;
  }
  function K6(e, t, a, n) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, n), t.state !== e && Ml.enqueueReplaceState(t, t.state, null);
  }
  function C3(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t)
        n !== "ref" && (a[n] = t[n]);
    }
    if (e = e.defaultProps) {
      a === t && (a = b({}, a));
      for (var i in e)
        a[i] === void 0 && (a[i] = e[i]);
    }
    return a;
  }
  function J6(e) {
    tn(e);
  }
  function W6(e) {
    console.error(e);
  }
  function I6(e) {
    tn(e);
  }
  function Sn(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function P6(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Bl(e, t, a) {
    return a = M2(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Sn(e, t);
    }, a;
  }
  function e5(e) {
    return e = M2(e), e.tag = 3, e;
  }
  function t5(e, t, a, n) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var s = n.value;
      e.payload = function() {
        return i(s);
      }, e.callback = function() {
        P6(t, a, n);
      };
    }
    var d = a.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      P6(t, a, n), typeof i != "function" && (O2 === null ? O2 = /* @__PURE__ */ new Set([this]) : O2.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function P7(e, t, a, n, i) {
    if (a.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (t = a.alternate, t !== null && F3(
        t,
        a,
        i,
        !0
      ), a = s1.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return v1 === null ? On() : a.alternate === null && et === 0 && (et = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, n === fn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([n]) : t.add(n), as(e, n, i)), !1;
          case 22:
            return a.flags |= 65536, n === fn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([n]) : a.add(n)), as(e, n, i)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return as(e, n, i), On(), !1;
    }
    if (ke)
      return t = s1.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, n !== Ji && (e = Error(o(422), { cause: n }), Ga(h1(e, a)))) : (n !== Ji && (t = Error(o(423), {
        cause: n
      }), Ga(
        h1(t, a)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, n = h1(n, a), i = Bl(
        e.stateNode,
        n,
        i
      ), cl(e, i), et !== 4 && (et = 2)), !1;
    var s = Error(o(520), { cause: n });
    if (s = h1(s, a), r0 === null ? r0 = [s] : r0.push(s), et !== 4 && (et = 2), t === null) return !0;
    n = h1(n, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = i & -i, a.lanes |= e, e = Bl(a.stateNode, n, e), cl(a, e), !1;
        case 1:
          if (t = a.type, s = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (O2 === null || !O2.has(s))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = e5(i), t5(
              i,
              e,
              a,
              n
            ), cl(a, i), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Tl = Error(o(461)), dt = !1;
  function jt(e, t, a, n) {
    t.child = e === null ? l6(t, null, a, n) : v3(
      t,
      e.child,
      a,
      n
    );
  }
  function a5(e, t, a, n, i) {
    a = a.render;
    var s = t.ref;
    if ("ref" in n) {
      var d = {};
      for (var m in n)
        m !== "ref" && (d[m] = n[m]);
    } else d = n;
    return h3(t), n = hl(
      e,
      t,
      a,
      d,
      s,
      i
    ), m = ml(), e !== null && !dt ? (pl(e, t, i), P1(e, t, i)) : (ke && m && $i(t), t.flags |= 1, jt(e, t, n, i), t.child);
  }
  function n5(e, t, a, n, i) {
    if (e === null) {
      var s = a.type;
      return typeof s == "function" && !Yi(s) && s.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = s, i5(
        e,
        t,
        s,
        n,
        i
      )) : (e = sn(
        a.type,
        null,
        n,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !Hl(e, i)) {
      var d = s.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ha, a(d, n) && e.ref === t.ref)
        return P1(e, t, i);
    }
    return t.flags |= 1, e = X1(s, n), e.ref = t.ref, e.return = t, t.child = e;
  }
  function i5(e, t, a, n, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Ha(s, n) && e.ref === t.ref)
        if (dt = !1, t.pendingProps = n = s, Hl(e, i))
          (e.flags & 131072) !== 0 && (dt = !0);
        else
          return t.lanes = e.lanes, P1(e, t, i);
    }
    return _l(
      e,
      t,
      a,
      n,
      i
    );
  }
  function l5(e, t, a, n) {
    var i = n.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | a : a, e !== null) {
          for (n = t.child = e.child, i = 0; n !== null; )
            i = i | n.lanes | n.childLanes, n = n.sibling;
          n = i & ~s;
        } else n = 0, t.child = null;
        return s5(
          e,
          t,
          s,
          a,
          n
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && un(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? r6(t, s) : ol(), o6(t);
      else
        return n = t.lanes = 536870912, s5(
          e,
          t,
          s !== null ? s.baseLanes | a : a,
          a,
          n
        );
    } else
      s !== null ? (un(t, s.cachePool), r6(t, s), _2(), t.memoizedState = null) : (e !== null && un(t, null), ol(), _2());
    return jt(e, t, i, a), t.child;
  }
  function t0(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function s5(e, t, a, n, i) {
    var s = nl();
    return s = s === null ? null : { parent: ot._currentValue, pool: s }, t.memoizedState = {
      baseLanes: a,
      cachePool: s
    }, e !== null && un(t, null), ol(), o6(t), e !== null && F3(e, t, n, !0), t.childLanes = i, null;
  }
  function En(e, t) {
    return t = Dn(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function c5(e, t, a) {
    return v3(t, e.child, null, a), e = En(t, t.pendingProps), e.flags |= 2, c1(t), t.memoizedState = null, e;
  }
  function ec(e, t, a) {
    var n = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ke) {
        if (n.mode === "hidden")
          return e = En(t, n), t.lanes = 536870912, t0(null, e);
        if (dl(t), (e = Xe) ? (e = C8(
          e,
          g1
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: S2 !== null ? { id: T1, overflow: _1 } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = F4(e), a.return = t, t.child = a, St = t, Xe = null)) : e = null, e === null) throw j2(t);
        return t.lanes = 536870912, null;
      }
      return En(t, n);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var d = s.dehydrated;
      if (dl(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = c5(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (dt || F3(e, t, a, !1), i = (a & e.childLanes) !== 0, dt || i) {
        if (n = Ye, n !== null && (d = g2(n, a), d !== 0 && d !== s.retryLane))
          throw s.retryLane = d, o3(e, d), e1(n, e, d), Tl;
        On(), t = c5(
          e,
          t,
          a
        );
      } else
        e = s.treeContext, Xe = y1(d.nextSibling), St = t, ke = !0, E2 = null, g1 = !1, e !== null && X4(t, e), t = En(t, n), t.flags |= 4096;
      return t;
    }
    return e = X1(e.child, {
      mode: n.mode,
      children: n.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function jn(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function _l(e, t, a, n, i) {
    return h3(t), a = hl(
      e,
      t,
      a,
      n,
      void 0,
      i
    ), n = ml(), e !== null && !dt ? (pl(e, t, i), P1(e, t, i)) : (ke && n && $i(t), t.flags |= 1, jt(e, t, a, i), t.child);
  }
  function r5(e, t, a, n, i, s) {
    return h3(t), t.updateQueue = null, a = d6(
      t,
      n,
      a,
      i
    ), u6(e), n = ml(), e !== null && !dt ? (pl(e, t, s), P1(e, t, s)) : (ke && n && $i(t), t.flags |= 1, jt(e, t, a, s), t.child);
  }
  function o5(e, t, a, n, i) {
    if (h3(t), t.stateNode === null) {
      var s = H3, d = a.contextType;
      typeof d == "object" && d !== null && (s = Et(d)), s = new a(n, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = Ml, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = n, s.state = t.memoizedState, s.refs = {}, ll(t), d = a.contextType, s.context = typeof d == "object" && d !== null ? Et(d) : H3, s.state = t.memoizedState, d = a.getDerivedStateFromProps, typeof d == "function" && (kl(
        t,
        a,
        d,
        n
      ), s.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (d = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), d !== s.state && Ml.enqueueReplaceState(s, s.state, null), Ja(t, n, s, i), Ka(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), n = !0;
    } else if (e === null) {
      s = t.stateNode;
      var m = t.memoizedProps, x = C3(a, m);
      s.props = x;
      var T = s.context, Z = a.contextType;
      d = H3, typeof Z == "object" && Z !== null && (d = Et(Z));
      var V = a.getDerivedStateFromProps;
      Z = typeof V == "function" || typeof s.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, Z || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m || T !== d) && K6(
        t,
        s,
        n,
        d
      ), k2 = !1;
      var z = t.memoizedState;
      s.state = z, Ja(t, n, s, i), Ka(), T = t.memoizedState, m || z !== T || k2 ? (typeof V == "function" && (kl(
        t,
        a,
        V,
        n
      ), T = t.memoizedState), (x = k2 || $6(
        t,
        a,
        x,
        n,
        z,
        T,
        d
      )) ? (Z || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = T), s.props = n, s.state = T, s.context = d, n = x) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), n = !1);
    } else {
      s = t.stateNode, sl(e, t), d = t.memoizedProps, Z = C3(a, d), s.props = Z, V = t.pendingProps, z = s.context, T = a.contextType, x = H3, typeof T == "object" && T !== null && (x = Et(T)), m = a.getDerivedStateFromProps, (T = typeof m == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (d !== V || z !== x) && K6(
        t,
        s,
        n,
        x
      ), k2 = !1, z = t.memoizedState, s.state = z, Ja(t, n, s, i), Ka();
      var q = t.memoizedState;
      d !== V || z !== q || k2 || e !== null && e.dependencies !== null && rn(e.dependencies) ? (typeof m == "function" && (kl(
        t,
        a,
        m,
        n
      ), q = t.memoizedState), (Z = k2 || $6(
        t,
        a,
        Z,
        n,
        z,
        q,
        x
      ) || e !== null && e.dependencies !== null && rn(e.dependencies)) ? (T || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(n, q, x), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        n,
        q,
        x
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || d === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = q), s.props = n, s.state = q, s.context = x, n = Z) : (typeof s.componentDidUpdate != "function" || d === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), n = !1);
    }
    return s = n, jn(e, t), n = (t.flags & 128) !== 0, s || n ? (s = t.stateNode, a = n && typeof a.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && n ? (t.child = v3(
      t,
      e.child,
      null,
      i
    ), t.child = v3(
      t,
      null,
      a,
      i
    )) : jt(e, t, a, i), t.memoizedState = s.state, e = t.child) : e = P1(
      e,
      t,
      i
    ), e;
  }
  function u5(e, t, a, n) {
    return d3(), t.flags |= 256, jt(e, t, a, n), t.child;
  }
  var zl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Nl(e) {
    return { baseLanes: e, cachePool: P4() };
  }
  function Rl(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= o1), e;
  }
  function d5(e, t, a) {
    var n = t.pendingProps, i = !1, s = (t.flags & 128) !== 0, d;
    if ((d = s) || (d = e !== null && e.memoizedState === null ? !1 : (it.current & 2) !== 0), d && (i = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ke) {
        if (i ? T2(t) : _2(), (e = Xe) ? (e = C8(
          e,
          g1
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: S2 !== null ? { id: T1, overflow: _1 } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = F4(e), a.return = t, t.child = a, St = t, Xe = null)) : e = null, e === null) throw j2(t);
        return ys(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var m = n.children;
      return n = n.fallback, i ? (_2(), i = t.mode, m = Dn(
        { mode: "hidden", children: m },
        i
      ), n = u3(
        n,
        i,
        a,
        null
      ), m.return = t, n.return = t, m.sibling = n, t.child = m, n = t.child, n.memoizedState = Nl(a), n.childLanes = Rl(
        e,
        d,
        a
      ), t.memoizedState = zl, t0(null, n)) : (T2(t), Ol(t, m));
    }
    var x = e.memoizedState;
    if (x !== null && (m = x.dehydrated, m !== null)) {
      if (s)
        t.flags & 256 ? (T2(t), t.flags &= -257, t = Ul(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (_2(), t.child = e.child, t.flags |= 128, t = null) : (_2(), m = n.fallback, i = t.mode, n = Dn(
          { mode: "visible", children: n.children },
          i
        ), m = u3(
          m,
          i,
          a,
          null
        ), m.flags |= 2, n.return = t, m.return = t, n.sibling = m, t.child = n, v3(
          t,
          e.child,
          null,
          a
        ), n = t.child, n.memoizedState = Nl(a), n.childLanes = Rl(
          e,
          d,
          a
        ), t.memoizedState = zl, t = t0(null, n));
      else if (T2(t), ys(m)) {
        if (d = m.nextSibling && m.nextSibling.dataset, d) var T = d.dgst;
        d = T, n = Error(o(419)), n.stack = "", n.digest = d, Ga({ value: n, source: null, stack: null }), t = Ul(
          e,
          t,
          a
        );
      } else if (dt || F3(e, t, a, !1), d = (a & e.childLanes) !== 0, dt || d) {
        if (d = Ye, d !== null && (n = g2(d, a), n !== 0 && n !== x.retryLane))
          throw x.retryLane = n, o3(e, n), e1(d, e, n), Tl;
        vs(m) || On(), t = Ul(
          e,
          t,
          a
        );
      } else
        vs(m) ? (t.flags |= 192, t.child = e.child, t = null) : (e = x.treeContext, Xe = y1(
          m.nextSibling
        ), St = t, ke = !0, E2 = null, g1 = !1, e !== null && X4(t, e), t = Ol(
          t,
          n.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (_2(), m = n.fallback, i = t.mode, x = e.child, T = x.sibling, n = X1(x, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = x.subtreeFlags & 65011712, T !== null ? m = X1(
      T,
      m
    ) : (m = u3(
      m,
      i,
      a,
      null
    ), m.flags |= 2), m.return = t, n.return = t, n.sibling = m, t.child = n, t0(null, n), n = t.child, m = e.child.memoizedState, m === null ? m = Nl(a) : (i = m.cachePool, i !== null ? (x = ot._currentValue, i = i.parent !== x ? { parent: x, pool: x } : i) : i = P4(), m = {
      baseLanes: m.baseLanes | a,
      cachePool: i
    }), n.memoizedState = m, n.childLanes = Rl(
      e,
      d,
      a
    ), t.memoizedState = zl, t0(e.child, n)) : (T2(t), a = e.child, e = a.sibling, a = X1(a, {
      mode: "visible",
      children: n.children
    }), a.return = t, a.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Ol(e, t) {
    return t = Dn(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Dn(e, t) {
    return e = l1(22, e, null, t), e.lanes = 0, e;
  }
  function Ul(e, t, a) {
    return v3(t, e.child, null, a), e = Ol(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function f5(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t), Pi(e.return, t, a);
  }
  function ql(e, t, a, n, i, s) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: a,
      tailMode: i,
      treeForkCount: s
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = n, d.tail = a, d.tailMode = i, d.treeForkCount = s);
  }
  function h5(e, t, a) {
    var n = t.pendingProps, i = n.revealOrder, s = n.tail;
    n = n.children;
    var d = it.current, m = (d & 2) !== 0;
    if (m ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, le(it, d), jt(e, t, n, a), n = ke ? Qa : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && f5(e, a, t);
        else if (e.tag === 19)
          f5(e, a, t);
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
          e = a.alternate, e !== null && gn(e) === null && (i = a), a = a.sibling;
        a = i, a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null), ql(
          t,
          !1,
          i,
          a,
          s,
          n
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && gn(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        ql(
          t,
          !0,
          a,
          null,
          s,
          n
        );
        break;
      case "together":
        ql(
          t,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function P1(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), R2 |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (F3(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, a = X1(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = X1(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Hl(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && rn(e)));
  }
  function tc(e, t, a) {
    switch (t.tag) {
      case 3:
        We(t, t.stateNode.containerInfo), D2(t, ot, e.memoizedState.cache), d3();
        break;
      case 27:
      case 5:
        f2(t);
        break;
      case 4:
        We(t, t.stateNode.containerInfo);
        break;
      case 10:
        D2(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, dl(t), null;
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null ? (T2(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? d5(e, t, a) : (T2(t), e = P1(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        T2(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (n = (a & t.childLanes) !== 0, n || (F3(
          e,
          t,
          a,
          !1
        ), n = (a & t.childLanes) !== 0), i) {
          if (n)
            return h5(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), le(it, it.current), n) break;
        return null;
      case 22:
        return t.lanes = 0, l5(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        D2(t, ot, e.memoizedState.cache);
    }
    return P1(e, t, a);
  }
  function m5(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        dt = !0;
      else {
        if (!Hl(e, a) && (t.flags & 128) === 0)
          return dt = !1, tc(
            e,
            t,
            a
          );
        dt = (e.flags & 131072) !== 0;
      }
    else
      dt = !1, ke && (t.flags & 1048576) !== 0 && V4(t, Qa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (e = p3(t.elementType), t.type = e, typeof e == "function")
            Yi(e) ? (n = C3(e, n), t.tag = 1, t = o5(
              null,
              t,
              e,
              n,
              a
            )) : (t.tag = 0, t = _l(
              null,
              t,
              e,
              n,
              a
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === ne) {
                t.tag = 11, t = a5(
                  null,
                  t,
                  e,
                  n,
                  a
                );
                break e;
              } else if (i === ee) {
                t.tag = 14, t = n5(
                  null,
                  t,
                  e,
                  n,
                  a
                );
                break e;
              }
            }
            throw t = K(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return _l(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return n = t.type, i = C3(
          n,
          t.pendingProps
        ), o5(
          e,
          t,
          n,
          i,
          a
        );
      case 3:
        e: {
          if (We(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          n = t.pendingProps;
          var s = t.memoizedState;
          i = s.element, sl(e, t), Ja(t, n, null, a);
          var d = t.memoizedState;
          if (n = d.cache, D2(t, ot, n), n !== s.cache && el(
            t,
            [ot],
            a,
            !0
          ), Ka(), n = d.element, s.isDehydrated)
            if (s = {
              element: n,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = u5(
                e,
                t,
                n,
                a
              );
              break e;
            } else if (n !== i) {
              i = h1(
                Error(o(424)),
                t
              ), Ga(i), t = u5(
                e,
                t,
                n,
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
              for (Xe = y1(e.firstChild), St = t, ke = !0, E2 = null, g1 = !0, a = l6(
                t,
                null,
                n,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (d3(), n === i) {
              t = P1(
                e,
                t,
                a
              );
              break e;
            }
            jt(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return jn(e, t), e === null ? (a = S8(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : ke || (a = t.type, e = t.pendingProps, n = Fn(
          ye.current
        ).createElement(a), n[xe] = t, n[Bt] = e, Dt(n, a, e), rt(n), t.stateNode = n) : t.memoizedState = S8(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return f2(t), e === null && ke && (n = t.stateNode = w8(
          t.type,
          t.pendingProps,
          ye.current
        ), St = t, g1 = !0, i = Xe, Z2(t.type) ? (Cs = i, Xe = y1(n.firstChild)) : Xe = i), jt(
          e,
          t,
          t.pendingProps.children,
          a
        ), jn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ke && ((i = n = Xe) && (n = Bc(
          n,
          t.type,
          t.pendingProps,
          g1
        ), n !== null ? (t.stateNode = n, St = t, Xe = y1(n.firstChild), g1 = !1, i = !0) : i = !1), i || j2(t)), f2(t), i = t.type, s = t.pendingProps, d = e !== null ? e.memoizedProps : null, n = s.children, ms(i, s) ? n = null : d !== null && ms(i, d) && (t.flags |= 32), t.memoizedState !== null && (i = hl(
          e,
          t,
          V7,
          null,
          null,
          a
        ), g0._currentValue = i), jn(e, t), jt(e, t, n, a), t.child;
      case 6:
        return e === null && ke && ((e = a = Xe) && (a = Tc(
          a,
          t.pendingProps,
          g1
        ), a !== null ? (t.stateNode = a, St = t, Xe = null, e = !0) : e = !1), e || j2(t)), null;
      case 13:
        return d5(e, t, a);
      case 4:
        return We(
          t,
          t.stateNode.containerInfo
        ), n = t.pendingProps, e === null ? t.child = v3(
          t,
          null,
          n,
          a
        ) : jt(e, t, n, a), t.child;
      case 11:
        return a5(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return jt(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return jt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return jt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return n = t.pendingProps, D2(t, t.type, n.value), jt(e, t, n.children, a), t.child;
      case 9:
        return i = t.type._context, n = t.pendingProps.children, h3(t), i = Et(i), n = n(i), t.flags |= 1, jt(e, t, n, a), t.child;
      case 14:
        return n5(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return i5(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return h5(e, t, a);
      case 31:
        return ec(e, t, a);
      case 22:
        return l5(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return h3(t), n = Et(ot), e === null ? (i = nl(), i === null && (i = Ye, s = tl(), i.pooledCache = s, s.refCount++, s !== null && (i.pooledCacheLanes |= a), i = s), t.memoizedState = { parent: n, cache: i }, ll(t), D2(t, ot, i)) : ((e.lanes & a) !== 0 && (sl(e, t), Ja(t, null, null, a), Ka()), i = e.memoizedState, s = t.memoizedState, i.parent !== n ? (i = { parent: n, cache: n }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), D2(t, ot, n)) : (n = s.cache, D2(t, ot, n), n !== i.cache && el(
          t,
          [ot],
          a,
          !0
        ))), jt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function e2(e) {
    e.flags |= 4;
  }
  function Zl(e, t, a, n, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Z5()) e.flags |= 8192;
        else
          throw g3 = fn, il;
    } else e.flags &= -16777217;
  }
  function p5(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !M8(t))
      if (Z5()) e.flags |= 8192;
      else
        throw g3 = fn, il;
  }
  function kn(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? F1() : 536870912, e.lanes |= t, aa |= t);
  }
  function a0(e, t) {
    if (!ke)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var n = null; a !== null; )
            a.alternate !== null && (n = a), a = a.sibling;
          n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null;
      }
  }
  function $e(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, n = 0;
    if (t)
      for (var i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= n, e.childLanes = a, t;
  }
  function ac(e, t, a) {
    var n = t.pendingProps;
    switch (Ki(t), t.tag) {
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
        return a = t.stateNode, n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), J1(ot), Me(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (G3(t) ? e2(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Wi())), $e(t), null;
      case 26:
        var i = t.type, s = t.memoizedState;
        return e === null ? (e2(t), s !== null ? ($e(t), p5(t, s)) : ($e(t), Zl(
          t,
          i,
          null,
          n,
          a
        ))) : s ? s !== e.memoizedState ? (e2(t), $e(t), p5(t, s)) : ($e(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== n && e2(t), $e(t), Zl(
          t,
          i,
          e,
          n,
          a
        )), null;
      case 27:
        if (Ot(t), a = ye.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && e2(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(o(166));
            return $e(t), null;
          }
          e = ie.current, G3(t) ? $4(t) : (e = w8(i, n, a), t.stateNode = e, e2(t));
        }
        return $e(t), null;
      case 5:
        if (Ot(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && e2(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(o(166));
            return $e(t), null;
          }
          if (s = ie.current, G3(t))
            $4(t);
          else {
            var d = Fn(
              ye.current
            );
            switch (s) {
              case 1:
                s = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                s = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    s = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    s = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    s = d.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof n.is == "string" ? d.createElement("select", {
                      is: n.is
                    }) : d.createElement("select"), n.multiple ? s.multiple = !0 : n.size && (s.size = n.size);
                    break;
                  default:
                    s = typeof n.is == "string" ? d.createElement(i, { is: n.is }) : d.createElement(i);
                }
            }
            s[xe] = t, s[Bt] = n;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                s.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = s;
            e: switch (Dt(s, i, n), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && e2(t);
          }
        }
        return $e(t), Zl(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== n && e2(t);
        else {
          if (typeof n != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ye.current, G3(t)) {
            if (e = t.stateNode, a = t.memoizedProps, n = null, i = St, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  n = i.memoizedProps;
              }
            e[xe] = t, e = !!(e.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || d8(e.nodeValue, a)), e || j2(t, !0);
          } else
            e = Fn(e).createTextNode(
              n
            ), e[xe] = t, t.stateNode = e;
        }
        return $e(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (n = G3(t), a !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[xe] = t;
            } else
              d3(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), e = !1;
          } else
            a = Wi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (c1(t), t) : (c1(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return $e(t), null;
      case 13:
        if (n = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = G3(t), n !== null && n.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(o(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(o(317));
              i[xe] = t;
            } else
              d3(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), i = !1;
          } else
            i = Wi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (c1(t), t) : (c1(t), null);
        }
        return c1(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = n !== null, e = e !== null && e.memoizedState !== null, a && (n = t.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), s = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (s = n.memoizedState.cachePool.pool), s !== i && (n.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), kn(t, t.updateQueue), $e(t), null);
      case 4:
        return Me(), e === null && os(t.stateNode.containerInfo), $e(t), null;
      case 10:
        return J1(t.type), $e(t), null;
      case 19:
        if (Q(it), n = t.memoizedState, n === null) return $e(t), null;
        if (i = (t.flags & 128) !== 0, s = n.rendering, s === null)
          if (i) a0(n, !1);
          else {
            if (et !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = gn(e), s !== null) {
                  for (t.flags |= 128, a0(n, !1), e = s.updateQueue, t.updateQueue = e, kn(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    G4(a, e), a = a.sibling;
                  return le(
                    it,
                    it.current & 1 | 2
                  ), ke && $1(t, n.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            n.tail !== null && at() > zn && (t.flags |= 128, i = !0, a0(n, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = gn(s), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, kn(t, e), a0(n, !0), n.tail === null && n.tailMode === "hidden" && !s.alternate && !ke)
                return $e(t), null;
            } else
              2 * at() - n.renderingStartTime > zn && a !== 536870912 && (t.flags |= 128, i = !0, a0(n, !1), t.lanes = 4194304);
          n.isBackwards ? (s.sibling = t.child, t.child = s) : (e = n.last, e !== null ? e.sibling = s : t.child = s, n.last = s);
        }
        return n.tail !== null ? (e = n.tail, n.rendering = e, n.tail = e.sibling, n.renderingStartTime = at(), e.sibling = null, a = it.current, le(
          it,
          i ? a & 1 | 2 : a & 1
        ), ke && $1(t, n.treeForkCount), e) : ($e(t), null);
      case 22:
      case 23:
        return c1(t), ul(), n = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== n && (t.flags |= 8192) : n && (t.flags |= 8192), n ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), a = t.updateQueue, a !== null && kn(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), n = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), n !== a && (t.flags |= 2048), e !== null && Q(m3), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), J1(ot), $e(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function nc(e, t) {
    switch (Ki(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return J1(ot), Me(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ot(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (c1(t), t.alternate === null)
            throw Error(o(340));
          d3();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (c1(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          d3();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Q(it), null;
      case 4:
        return Me(), null;
      case 10:
        return J1(t.type), null;
      case 22:
      case 23:
        return c1(t), ul(), e !== null && Q(m3), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return J1(ot), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function g5(e, t) {
    switch (Ki(t), t.tag) {
      case 3:
        J1(ot), Me();
        break;
      case 26:
      case 27:
      case 5:
        Ot(t);
        break;
      case 4:
        Me();
        break;
      case 31:
        t.memoizedState !== null && c1(t);
        break;
      case 13:
        c1(t);
        break;
      case 19:
        Q(it);
        break;
      case 10:
        J1(t.type);
        break;
      case 22:
      case 23:
        c1(t), ul(), e !== null && Q(m3);
        break;
      case 24:
        J1(ot);
    }
  }
  function n0(e, t) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var s = a.create, d = a.inst;
            n = s(), d.destroy = n;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (m) {
      Ze(t, t.return, m);
    }
  }
  function z2(e, t, a) {
    try {
      var n = t.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var s = i.next;
        n = s;
        do {
          if ((n.tag & e) === e) {
            var d = n.inst, m = d.destroy;
            if (m !== void 0) {
              d.destroy = void 0, i = t;
              var x = a, T = m;
              try {
                T();
              } catch (Z) {
                Ze(
                  i,
                  x,
                  Z
                );
              }
            }
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (Z) {
      Ze(t, t.return, Z);
    }
  }
  function v5(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        c6(t, a);
      } catch (n) {
        Ze(e, e.return, n);
      }
    }
  }
  function y5(e, t, a) {
    a.props = C3(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (n) {
      Ze(e, t, n);
    }
  }
  function i0(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(n) : a.current = n;
      }
    } catch (i) {
      Ze(e, t, i);
    }
  }
  function z1(e, t) {
    var a = e.ref, n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (i) {
          Ze(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          Ze(e, t, i);
        }
      else a.current = null;
  }
  function C5(e) {
    var t = e.type, a = e.memoizedProps, n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? n.src = a.src : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (i) {
      Ze(e, e.return, i);
    }
  }
  function Ql(e, t, a) {
    try {
      var n = e.stateNode;
      Sc(n, e.type, a, t), n[Bt] = t;
    } catch (i) {
      Ze(e, e.return, i);
    }
  }
  function b5(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Z2(e.type) || e.tag === 4;
  }
  function Gl(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || b5(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Z2(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Fl(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ct));
    else if (n !== 4 && (n === 27 && Z2(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Fl(e, t, a), e = e.sibling; e !== null; )
        Fl(e, t, a), e = e.sibling;
  }
  function Mn(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (n !== 4 && (n === 27 && Z2(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (Mn(e, t, a), e = e.sibling; e !== null; )
        Mn(e, t, a), e = e.sibling;
  }
  function x5(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var n = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      Dt(t, n, a), t[xe] = e, t[Bt] = a;
    } catch (s) {
      Ze(e, e.return, s);
    }
  }
  var t2 = !1, ft = !1, Yl = !1, w5 = typeof WeakSet == "function" ? WeakSet : Set, bt = null;
  function ic(e, t) {
    if (e = e.containerInfo, fs = Wn, e = z4(e), Ui(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var d = 0, m = -1, x = -1, T = 0, Z = 0, V = e, z = null;
            t: for (; ; ) {
              for (var q; V !== a || i !== 0 && V.nodeType !== 3 || (m = d + i), V !== s || n !== 0 && V.nodeType !== 3 || (x = d + n), V.nodeType === 3 && (d += V.nodeValue.length), (q = V.firstChild) !== null; )
                z = V, V = q;
              for (; ; ) {
                if (V === e) break t;
                if (z === a && ++T === i && (m = d), z === s && ++Z === n && (x = d), (q = V.nextSibling) !== null) break;
                V = z, z = V.parentNode;
              }
              V = q;
            }
            a = m === -1 || x === -1 ? null : { start: m, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (hs = { focusedElem: e, selectionRange: a }, Wn = !1, bt = t; bt !== null; )
      if (t = bt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, bt = e;
      else
        for (; bt !== null; ) {
          switch (t = bt, s = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  i = e[a], i.ref.impl = i.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && s !== null) {
                e = void 0, a = t, i = s.memoizedProps, s = s.memoizedState, n = a.stateNode;
                try {
                  var re = C3(
                    a.type,
                    i
                  );
                  e = n.getSnapshotBeforeUpdate(
                    re,
                    s
                  ), n.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ge) {
                  Ze(
                    a,
                    a.return,
                    ge
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  gs(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      gs(e);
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
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, bt = e;
            break;
          }
          bt = t.return;
        }
  }
  function A5(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        n2(e, a), n & 4 && n0(5, a);
        break;
      case 1:
        if (n2(e, a), n & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              Ze(a, a.return, d);
            }
          else {
            var i = C3(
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
            } catch (d) {
              Ze(
                a,
                a.return,
                d
              );
            }
          }
        n & 64 && v5(a), n & 512 && i0(a, a.return);
        break;
      case 3:
        if (n2(e, a), n & 64 && (e = a.updateQueue, e !== null)) {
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
            c6(e, t);
          } catch (d) {
            Ze(a, a.return, d);
          }
        }
        break;
      case 27:
        t === null && n & 4 && x5(a);
      case 26:
      case 5:
        n2(e, a), t === null && n & 4 && C5(a), n & 512 && i0(a, a.return);
        break;
      case 12:
        n2(e, a);
        break;
      case 31:
        n2(e, a), n & 4 && E5(e, a);
        break;
      case 13:
        n2(e, a), n & 4 && j5(e, a), n & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = hc.bind(
          null,
          a
        ), _c(e, a))));
        break;
      case 22:
        if (n = a.memoizedState !== null || t2, !n) {
          t = t !== null && t.memoizedState !== null || ft, i = t2;
          var s = ft;
          t2 = n, (ft = t) && !s ? i2(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : n2(e, a), t2 = i, ft = s;
        }
        break;
      case 30:
        break;
      default:
        n2(e, a);
    }
  }
  function L5(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, L5(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && C2(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Jt = !1;
  function a2(e, t, a) {
    for (a = a.child; a !== null; )
      S5(e, t, a), a = a.sibling;
  }
  function S5(e, t, a) {
    if (wt && typeof wt.onCommitFiberUnmount == "function")
      try {
        wt.onCommitFiberUnmount(m2, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        ft || z1(a, t), a2(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ft || z1(a, t);
        var n = Ke, i = Jt;
        Z2(a.type) && (Ke = a.stateNode, Jt = !1), a2(
          e,
          t,
          a
        ), h0(a.stateNode), Ke = n, Jt = i;
        break;
      case 5:
        ft || z1(a, t);
      case 6:
        if (n = Ke, i = Jt, Ke = null, a2(
          e,
          t,
          a
        ), Ke = n, Jt = i, Ke !== null)
          if (Jt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(a.stateNode);
            } catch (s) {
              Ze(
                a,
                t,
                s
              );
            }
          else
            try {
              Ke.removeChild(a.stateNode);
            } catch (s) {
              Ze(
                a,
                t,
                s
              );
            }
        break;
      case 18:
        Ke !== null && (Jt ? (e = Ke, v8(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), ua(e)) : v8(Ke, a.stateNode));
        break;
      case 4:
        n = Ke, i = Jt, Ke = a.stateNode.containerInfo, Jt = !0, a2(
          e,
          t,
          a
        ), Ke = n, Jt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        z2(2, a, t), ft || z2(4, a, t), a2(
          e,
          t,
          a
        );
        break;
      case 1:
        ft || (z1(a, t), n = a.stateNode, typeof n.componentWillUnmount == "function" && y5(
          a,
          t,
          n
        )), a2(
          e,
          t,
          a
        );
        break;
      case 21:
        a2(
          e,
          t,
          a
        );
        break;
      case 22:
        ft = (n = ft) || a.memoizedState !== null, a2(
          e,
          t,
          a
        ), ft = n;
        break;
      default:
        a2(
          e,
          t,
          a
        );
    }
  }
  function E5(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ua(e);
      } catch (a) {
        Ze(t, t.return, a);
      }
    }
  }
  function j5(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ua(e);
      } catch (a) {
        Ze(t, t.return, a);
      }
  }
  function lc(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new w5()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new w5()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Bn(e, t) {
    var a = lc(e);
    t.forEach(function(n) {
      if (!a.has(n)) {
        a.add(n);
        var i = mc.bind(null, e, n);
        n.then(i, i);
      }
    });
  }
  function Wt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, d = t, m = d;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (Z2(m.type)) {
                Ke = m.stateNode, Jt = !1;
                break e;
              }
              break;
            case 5:
              Ke = m.stateNode, Jt = !1;
              break e;
            case 3:
            case 4:
              Ke = m.stateNode.containerInfo, Jt = !0;
              break e;
          }
          m = m.return;
        }
        if (Ke === null) throw Error(o(160));
        S5(s, d, i), Ke = null, Jt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        D5(t, e), t = t.sibling;
  }
  var E1 = null;
  function D5(e, t) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Wt(t, e), It(e), n & 4 && (z2(3, e, e.return), n0(3, e), z2(5, e, e.return));
        break;
      case 1:
        Wt(t, e), It(e), n & 512 && (ft || a === null || z1(a, a.return)), n & 64 && t2 && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
        break;
      case 26:
        var i = E1;
        if (Wt(t, e), It(e), n & 512 && (ft || a === null || z1(a, a.return)), n & 4) {
          var s = a !== null ? a.memoizedState : null;
          if (n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  n = e.type, a = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (n) {
                    case "title":
                      s = i.getElementsByTagName("title")[0], (!s || s[y2] || s[xe] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = i.createElement(n), i.head.insertBefore(
                        s,
                        i.querySelector("head > title")
                      )), Dt(s, n, a), s[xe] = e, rt(s), n = s;
                      break e;
                    case "link":
                      var d = D8(
                        "link",
                        "href",
                        i
                      ).get(n + (a.href || ""));
                      if (d) {
                        for (var m = 0; m < d.length; m++)
                          if (s = d[m], s.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && s.getAttribute("rel") === (a.rel == null ? null : a.rel) && s.getAttribute("title") === (a.title == null ? null : a.title) && s.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            d.splice(m, 1);
                            break t;
                          }
                      }
                      s = i.createElement(n), Dt(s, n, a), i.head.appendChild(s);
                      break;
                    case "meta":
                      if (d = D8(
                        "meta",
                        "content",
                        i
                      ).get(n + (a.content || ""))) {
                        for (m = 0; m < d.length; m++)
                          if (s = d[m], s.getAttribute("content") === (a.content == null ? null : "" + a.content) && s.getAttribute("name") === (a.name == null ? null : a.name) && s.getAttribute("property") === (a.property == null ? null : a.property) && s.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && s.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            d.splice(m, 1);
                            break t;
                          }
                      }
                      s = i.createElement(n), Dt(s, n, a), i.head.appendChild(s);
                      break;
                    default:
                      throw Error(o(468, n));
                  }
                  s[xe] = e, rt(s), n = s;
                }
                e.stateNode = n;
              } else
                k8(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = j8(
                i,
                n,
                e.memoizedProps
              );
          else
            s !== n ? (s === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : s.count--, n === null ? k8(
              i,
              e.type,
              e.stateNode
            ) : j8(
              i,
              n,
              e.memoizedProps
            )) : n === null && e.stateNode !== null && Ql(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Wt(t, e), It(e), n & 512 && (ft || a === null || z1(a, a.return)), a !== null && n & 4 && Ql(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Wt(t, e), It(e), n & 512 && (ft || a === null || z1(a, a.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            X(i, "");
          } catch (re) {
            Ze(e, e.return, re);
          }
        }
        n & 4 && e.stateNode != null && (i = e.memoizedProps, Ql(
          e,
          i,
          a !== null ? a.memoizedProps : i
        )), n & 1024 && (Yl = !0);
        break;
      case 6:
        if (Wt(t, e), It(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          n = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = n;
          } catch (re) {
            Ze(e, e.return, re);
          }
        }
        break;
      case 3:
        if (Xn = null, i = E1, E1 = Yn(t.containerInfo), Wt(t, e), E1 = i, It(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ua(t.containerInfo);
          } catch (re) {
            Ze(e, e.return, re);
          }
        Yl && (Yl = !1, k5(e));
        break;
      case 4:
        n = E1, E1 = Yn(
          e.stateNode.containerInfo
        ), Wt(t, e), It(e), E1 = n;
        break;
      case 12:
        Wt(t, e), It(e);
        break;
      case 31:
        Wt(t, e), It(e), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Bn(e, n)));
        break;
      case 13:
        Wt(t, e), It(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (_n = at()), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Bn(e, n)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var x = a !== null && a.memoizedState !== null, T = t2, Z = ft;
        if (t2 = T || i, ft = Z || x, Wt(t, e), ft = Z, t2 = T, It(e), n & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (a === null || x || t2 || ft || b3(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                x = a = t;
                try {
                  if (s = x.stateNode, i)
                    d = s.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none";
                  else {
                    m = x.stateNode;
                    var V = x.memoizedProps.style, z = V != null && V.hasOwnProperty("display") ? V.display : null;
                    m.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (re) {
                  Ze(x, x.return, re);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                x = t;
                try {
                  x.stateNode.nodeValue = i ? "" : x.memoizedProps;
                } catch (re) {
                  Ze(x, x.return, re);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                x = t;
                try {
                  var q = x.stateNode;
                  i ? y8(q, !0) : y8(x.stateNode, !1);
                } catch (re) {
                  Ze(x, x.return, re);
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
        n & 4 && (n = e.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, Bn(e, a))));
        break;
      case 19:
        Wt(t, e), It(e), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Bn(e, n)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Wt(t, e), It(e);
    }
  }
  function It(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null; ) {
          if (b5(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var i = a.stateNode, s = Gl(e);
            Mn(e, s, i);
            break;
          case 5:
            var d = a.stateNode;
            a.flags & 32 && (X(d, ""), a.flags &= -33);
            var m = Gl(e);
            Mn(e, m, d);
            break;
          case 3:
          case 4:
            var x = a.stateNode.containerInfo, T = Gl(e);
            Fl(
              e,
              T,
              x
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (Z) {
        Ze(e, e.return, Z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function k5(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        k5(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function n2(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        A5(e, t.alternate, t), t = t.sibling;
  }
  function b3(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          z2(4, t, t.return), b3(t);
          break;
        case 1:
          z1(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && y5(
            t,
            t.return,
            a
          ), b3(t);
          break;
        case 27:
          h0(t.stateNode);
        case 26:
        case 5:
          z1(t, t.return), b3(t);
          break;
        case 22:
          t.memoizedState === null && b3(t);
          break;
        case 30:
          b3(t);
          break;
        default:
          b3(t);
      }
      e = e.sibling;
    }
  }
  function i2(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var n = t.alternate, i = e, s = t, d = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          i2(
            i,
            s,
            a
          ), n0(4, s);
          break;
        case 1:
          if (i2(
            i,
            s,
            a
          ), n = s, i = n.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (T) {
              Ze(n, n.return, T);
            }
          if (n = s, i = n.updateQueue, i !== null) {
            var m = n.stateNode;
            try {
              var x = i.shared.hiddenCallbacks;
              if (x !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < x.length; i++)
                  s6(x[i], m);
            } catch (T) {
              Ze(n, n.return, T);
            }
          }
          a && d & 64 && v5(s), i0(s, s.return);
          break;
        case 27:
          x5(s);
        case 26:
        case 5:
          i2(
            i,
            s,
            a
          ), a && n === null && d & 4 && C5(s), i0(s, s.return);
          break;
        case 12:
          i2(
            i,
            s,
            a
          );
          break;
        case 31:
          i2(
            i,
            s,
            a
          ), a && d & 4 && E5(i, s);
          break;
        case 13:
          i2(
            i,
            s,
            a
          ), a && d & 4 && j5(i, s);
          break;
        case 22:
          s.memoizedState === null && i2(
            i,
            s,
            a
          ), i0(s, s.return);
          break;
        case 30:
          break;
        default:
          i2(
            i,
            s,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Vl(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Fa(a));
  }
  function Xl(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Fa(e));
  }
  function j1(e, t, a, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        M5(
          e,
          t,
          a,
          n
        ), t = t.sibling;
  }
  function M5(e, t, a, n) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        j1(
          e,
          t,
          a,
          n
        ), i & 2048 && n0(9, t);
        break;
      case 1:
        j1(
          e,
          t,
          a,
          n
        );
        break;
      case 3:
        j1(
          e,
          t,
          a,
          n
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Fa(e)));
        break;
      case 12:
        if (i & 2048) {
          j1(
            e,
            t,
            a,
            n
          ), e = t.stateNode;
          try {
            var s = t.memoizedProps, d = s.id, m = s.onPostCommit;
            typeof m == "function" && m(
              d,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (x) {
            Ze(t, t.return, x);
          }
        } else
          j1(
            e,
            t,
            a,
            n
          );
        break;
      case 31:
        j1(
          e,
          t,
          a,
          n
        );
        break;
      case 13:
        j1(
          e,
          t,
          a,
          n
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, d = t.alternate, t.memoizedState !== null ? s._visibility & 2 ? j1(
          e,
          t,
          a,
          n
        ) : l0(e, t) : s._visibility & 2 ? j1(
          e,
          t,
          a,
          n
        ) : (s._visibility |= 2, P3(
          e,
          t,
          a,
          n,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && Vl(d, t);
        break;
      case 24:
        j1(
          e,
          t,
          a,
          n
        ), i & 2048 && Xl(t.alternate, t);
        break;
      default:
        j1(
          e,
          t,
          a,
          n
        );
    }
  }
  function P3(e, t, a, n, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, d = t, m = a, x = n, T = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          P3(
            s,
            d,
            m,
            x,
            i
          ), n0(8, d);
          break;
        case 23:
          break;
        case 22:
          var Z = d.stateNode;
          d.memoizedState !== null ? Z._visibility & 2 ? P3(
            s,
            d,
            m,
            x,
            i
          ) : l0(
            s,
            d
          ) : (Z._visibility |= 2, P3(
            s,
            d,
            m,
            x,
            i
          )), i && T & 2048 && Vl(
            d.alternate,
            d
          );
          break;
        case 24:
          P3(
            s,
            d,
            m,
            x,
            i
          ), i && T & 2048 && Xl(d.alternate, d);
          break;
        default:
          P3(
            s,
            d,
            m,
            x,
            i
          );
      }
      t = t.sibling;
    }
  }
  function l0(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, n = t, i = n.flags;
        switch (n.tag) {
          case 22:
            l0(a, n), i & 2048 && Vl(
              n.alternate,
              n
            );
            break;
          case 24:
            l0(a, n), i & 2048 && Xl(n.alternate, n);
            break;
          default:
            l0(a, n);
        }
        t = t.sibling;
      }
  }
  var s0 = 8192;
  function ea(e, t, a) {
    if (e.subtreeFlags & s0)
      for (e = e.child; e !== null; )
        B5(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function B5(e, t, a) {
    switch (e.tag) {
      case 26:
        ea(
          e,
          t,
          a
        ), e.flags & s0 && e.memoizedState !== null && Yc(
          a,
          E1,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        ea(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var n = E1;
        E1 = Yn(e.stateNode.containerInfo), ea(
          e,
          t,
          a
        ), E1 = n;
        break;
      case 22:
        e.memoizedState === null && (n = e.alternate, n !== null && n.memoizedState !== null ? (n = s0, s0 = 16777216, ea(
          e,
          t,
          a
        ), s0 = n) : ea(
          e,
          t,
          a
        ));
        break;
      default:
        ea(
          e,
          t,
          a
        );
    }
  }
  function T5(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function c0(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          bt = n, z5(
            n,
            e
          );
        }
      T5(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        _5(e), e = e.sibling;
  }
  function _5(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        c0(e), e.flags & 2048 && z2(9, e, e.return);
        break;
      case 3:
        c0(e);
        break;
      case 12:
        c0(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Tn(e)) : c0(e);
        break;
      default:
        c0(e);
    }
  }
  function Tn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          bt = n, z5(
            n,
            e
          );
        }
      T5(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          z2(8, t, t.return), Tn(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Tn(t));
          break;
        default:
          Tn(t);
      }
      e = e.sibling;
    }
  }
  function z5(e, t) {
    for (; bt !== null; ) {
      var a = bt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          z2(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Fa(a.memoizedState.cache);
      }
      if (n = a.child, n !== null) n.return = a, bt = n;
      else
        e: for (a = e; bt !== null; ) {
          n = bt;
          var i = n.sibling, s = n.return;
          if (L5(n), n === a) {
            bt = null;
            break e;
          }
          if (i !== null) {
            i.return = s, bt = i;
            break e;
          }
          bt = s;
        }
    }
  }
  var sc = {
    getCacheForType: function(e) {
      var t = Et(ot), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Et(ot).controller.signal;
    }
  }, cc = typeof WeakMap == "function" ? WeakMap : Map, Ne = 0, Ye = null, Le = null, je = 0, He = 0, r1 = null, N2 = !1, ta = !1, $l = !1, l2 = 0, et = 0, R2 = 0, x3 = 0, Kl = 0, o1 = 0, aa = 0, r0 = null, Pt = null, Jl = !1, _n = 0, N5 = 0, zn = 1 / 0, Nn = null, O2 = null, mt = 0, U2 = null, na = null, s2 = 0, Wl = 0, Il = null, R5 = null, o0 = 0, Pl = null;
  function u1() {
    return (Ne & 2) !== 0 && je !== 0 ? je & -je : B.T !== null ? ls() : T3();
  }
  function O5() {
    if (o1 === 0)
      if ((je & 536870912) === 0 || ke) {
        var e = M3;
        M3 <<= 1, (M3 & 3932160) === 0 && (M3 = 262144), o1 = e;
      } else o1 = 536870912;
    return e = s1.current, e !== null && (e.flags |= 32), o1;
  }
  function e1(e, t, a) {
    (e === Ye && (He === 2 || He === 9) || e.cancelPendingCommit !== null) && (ia(e, 0), q2(
      e,
      je,
      o1,
      !1
    )), e3(e, a), ((Ne & 2) === 0 || e !== Ye) && (e === Ye && ((Ne & 2) === 0 && (x3 |= a), et === 4 && q2(
      e,
      je,
      o1,
      !1
    )), N1(e));
  }
  function U5(e, t, a) {
    if ((Ne & 6) !== 0) throw Error(o(327));
    var n = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || p2(e, t), i = n ? uc(e, t) : ts(e, t, !0), s = n;
    do {
      if (i === 0) {
        ta && !n && q2(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, s && !rc(a)) {
          i = ts(e, t, !1), s = !1;
          continue;
        }
        if (i === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var m = e;
              i = r0;
              var x = m.current.memoizedState.isDehydrated;
              if (x && (ia(m, d).flags |= 256), d = ts(
                m,
                d,
                !1
              ), d !== 2) {
                if ($l && !x) {
                  m.errorRecoveryDisabledLanes |= s, x3 |= s, i = 4;
                  break e;
                }
                s = Pt, Pt = i, s !== null && (Pt === null ? Pt = s : Pt.push.apply(
                  Pt,
                  s
                ));
              }
              i = d;
            }
            if (s = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          ia(e, 0), q2(e, t, 0, !0);
          break;
        }
        e: {
          switch (n = e, s = i, s) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              q2(
                n,
                t,
                o1,
                !N2
              );
              break e;
            case 2:
              Pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (i = _n + 300 - at(), 10 < i)) {
            if (q2(
              n,
              t,
              o1,
              !N2
            ), yt(n, 0, !0) !== 0) break e;
            s2 = t, n.timeoutHandle = p8(
              q5.bind(
                null,
                n,
                a,
                Pt,
                Nn,
                Jl,
                t,
                o1,
                x3,
                aa,
                N2,
                s,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          q5(
            n,
            a,
            Pt,
            Nn,
            Jl,
            t,
            o1,
            x3,
            aa,
            N2,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    N1(e);
  }
  function q5(e, t, a, n, i, s, d, m, x, T, Z, V, z, q) {
    if (e.timeoutHandle = -1, V = t.subtreeFlags, V & 8192 || (V & 16785408) === 16785408) {
      V = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ct
      }, B5(
        t,
        s,
        V
      );
      var re = (s & 62914560) === s ? _n - at() : (s & 4194048) === s ? N5 - at() : 0;
      if (re = Vc(
        V,
        re
      ), re !== null) {
        s2 = s, e.cancelPendingCommit = re(
          X5.bind(
            null,
            e,
            t,
            s,
            a,
            n,
            i,
            d,
            m,
            x,
            Z,
            V,
            null,
            z,
            q
          )
        ), q2(e, s, d, !T);
        return;
      }
    }
    X5(
      e,
      t,
      s,
      a,
      n,
      i,
      d,
      m,
      x
    );
  }
  function rc(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var n = 0; n < a.length; n++) {
          var i = a[n], s = i.getSnapshot;
          i = i.value;
          try {
            if (!i1(s(), i)) return !1;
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
  function q2(e, t, a, n) {
    t &= ~Kl, t &= ~x3, e.suspendedLanes |= t, e.pingedLanes &= ~t, n && (e.warmLanes |= t), n = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var s = 31 - At(i), d = 1 << s;
      n[s] = -1, i &= ~d;
    }
    a !== 0 && G0(e, a, t);
  }
  function Rn() {
    return (Ne & 6) === 0 ? (u0(0), !1) : !0;
  }
  function es() {
    if (Le !== null) {
      if (He === 0)
        var e = Le.return;
      else
        e = Le, K1 = f3 = null, gl(e), $3 = null, Va = 0, e = Le;
      for (; e !== null; )
        g5(e.alternate, e), e = e.return;
      Le = null;
    }
  }
  function ia(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, Dc(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), s2 = 0, es(), Ye = e, Le = a = X1(e.current, null), je = t, He = 0, r1 = null, N2 = !1, ta = p2(e, t), $l = !1, aa = o1 = Kl = x3 = R2 = et = 0, Pt = r0 = null, Jl = !1, (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - At(n), s = 1 << i;
        t |= e[i], n &= ~s;
      }
    return l2 = t, an(), a;
  }
  function H5(e, t) {
    we = null, B.H = e0, t === X3 || t === dn ? (t = a6(), He = 3) : t === il ? (t = a6(), He = 4) : He = t === Tl ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, r1 = t, Le === null && (et = 1, Sn(
      e,
      h1(t, e.current)
    ));
  }
  function Z5() {
    var e = s1.current;
    return e === null ? !0 : (je & 4194048) === je ? v1 === null : (je & 62914560) === je || (je & 536870912) !== 0 ? e === v1 : !1;
  }
  function Q5() {
    var e = B.H;
    return B.H = e0, e === null ? e0 : e;
  }
  function G5() {
    var e = B.A;
    return B.A = sc, e;
  }
  function On() {
    et = 4, N2 || (je & 4194048) !== je && s1.current !== null || (ta = !0), (R2 & 134217727) === 0 && (x3 & 134217727) === 0 || Ye === null || q2(
      Ye,
      je,
      o1,
      !1
    );
  }
  function ts(e, t, a) {
    var n = Ne;
    Ne |= 2;
    var i = Q5(), s = G5();
    (Ye !== e || je !== t) && (Nn = null, ia(e, t)), t = !1;
    var d = et;
    e: do
      try {
        if (He !== 0 && Le !== null) {
          var m = Le, x = r1;
          switch (He) {
            case 8:
              es(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              s1.current === null && (t = !0);
              var T = He;
              if (He = 0, r1 = null, la(e, m, x, T), a && ta) {
                d = 0;
                break e;
              }
              break;
            default:
              T = He, He = 0, r1 = null, la(e, m, x, T);
          }
        }
        oc(), d = et;
        break;
      } catch (Z) {
        H5(e, Z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, K1 = f3 = null, Ne = n, B.H = i, B.A = s, Le === null && (Ye = null, je = 0, an()), d;
  }
  function oc() {
    for (; Le !== null; ) F5(Le);
  }
  function uc(e, t) {
    var a = Ne;
    Ne |= 2;
    var n = Q5(), i = G5();
    Ye !== e || je !== t ? (Nn = null, zn = at() + 500, ia(e, t)) : ta = p2(
      e,
      t
    );
    e: do
      try {
        if (He !== 0 && Le !== null) {
          t = Le;
          var s = r1;
          t: switch (He) {
            case 1:
              He = 0, r1 = null, la(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (e6(s)) {
                He = 0, r1 = null, Y5(t);
                break;
              }
              t = function() {
                He !== 2 && He !== 9 || Ye !== e || (He = 7), N1(e);
              }, s.then(t, t);
              break e;
            case 3:
              He = 7;
              break e;
            case 4:
              He = 5;
              break e;
            case 7:
              e6(s) ? (He = 0, r1 = null, Y5(t)) : (He = 0, r1 = null, la(e, t, s, 7));
              break;
            case 5:
              var d = null;
              switch (Le.tag) {
                case 26:
                  d = Le.memoizedState;
                case 5:
                case 27:
                  var m = Le;
                  if (d ? M8(d) : m.stateNode.complete) {
                    He = 0, r1 = null;
                    var x = m.sibling;
                    if (x !== null) Le = x;
                    else {
                      var T = m.return;
                      T !== null ? (Le = T, Un(T)) : Le = null;
                    }
                    break t;
                  }
              }
              He = 0, r1 = null, la(e, t, s, 5);
              break;
            case 6:
              He = 0, r1 = null, la(e, t, s, 6);
              break;
            case 8:
              es(), et = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        dc();
        break;
      } catch (Z) {
        H5(e, Z);
      }
    while (!0);
    return K1 = f3 = null, B.H = n, B.A = i, Ne = a, Le !== null ? 0 : (Ye = null, je = 0, an(), et);
  }
  function dc() {
    for (; Le !== null && !Z1(); )
      F5(Le);
  }
  function F5(e) {
    var t = m5(e.alternate, e, l2);
    e.memoizedProps = e.pendingProps, t === null ? Un(e) : Le = t;
  }
  function Y5(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = r5(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          je
        );
        break;
      case 11:
        t = r5(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          je
        );
        break;
      case 5:
        gl(t);
      default:
        g5(a, t), t = Le = G4(t, l2), t = m5(a, t, l2);
    }
    e.memoizedProps = e.pendingProps, t === null ? Un(e) : Le = t;
  }
  function la(e, t, a, n) {
    K1 = f3 = null, gl(t), $3 = null, Va = 0;
    var i = t.return;
    try {
      if (P7(
        e,
        i,
        t,
        a,
        je
      )) {
        et = 1, Sn(
          e,
          h1(a, e.current)
        ), Le = null;
        return;
      }
    } catch (s) {
      if (i !== null) throw Le = i, s;
      et = 1, Sn(
        e,
        h1(a, e.current)
      ), Le = null;
      return;
    }
    t.flags & 32768 ? (ke || n === 1 ? e = !0 : ta || (je & 536870912) !== 0 ? e = !1 : (N2 = e = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = s1.current, n !== null && n.tag === 13 && (n.flags |= 16384))), V5(t, e)) : Un(t);
  }
  function Un(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        V5(
          t,
          N2
        );
        return;
      }
      e = t.return;
      var a = ac(
        t.alternate,
        t,
        l2
      );
      if (a !== null) {
        Le = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Le = t;
        return;
      }
      Le = t = e;
    } while (t !== null);
    et === 0 && (et = 5);
  }
  function V5(e, t) {
    do {
      var a = nc(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Le = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Le = e;
        return;
      }
      Le = e = a;
    } while (e !== null);
    et = 6, Le = null;
  }
  function X5(e, t, a, n, i, s, d, m, x) {
    e.cancelPendingCommit = null;
    do
      qn();
    while (mt !== 0);
    if ((Ne & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (s = t.lanes | t.childLanes, s |= Gi, t3(
        e,
        a,
        s,
        d,
        m,
        x
      ), e === Ye && (Le = Ye = null, je = 0), na = t, U2 = e, s2 = a, Wl = s, Il = i, R5 = n, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, pc(h2, function() {
        return I5(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), n = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || n) {
        n = B.T, B.T = null, i = J.p, J.p = 2, d = Ne, Ne |= 4;
        try {
          ic(e, t, a);
        } finally {
          Ne = d, J.p = i, B.T = n;
        }
      }
      mt = 1, $5(), K5(), J5();
    }
  }
  function $5() {
    if (mt === 1) {
      mt = 0;
      var e = U2, t = na, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = B.T, B.T = null;
        var n = J.p;
        J.p = 2;
        var i = Ne;
        Ne |= 4;
        try {
          D5(t, e);
          var s = hs, d = z4(e.containerInfo), m = s.focusedElem, x = s.selectionRange;
          if (d !== m && m && m.ownerDocument && _4(
            m.ownerDocument.documentElement,
            m
          )) {
            if (x !== null && Ui(m)) {
              var T = x.start, Z = x.end;
              if (Z === void 0 && (Z = T), "selectionStart" in m)
                m.selectionStart = T, m.selectionEnd = Math.min(
                  Z,
                  m.value.length
                );
              else {
                var V = m.ownerDocument || document, z = V && V.defaultView || window;
                if (z.getSelection) {
                  var q = z.getSelection(), re = m.textContent.length, ge = Math.min(x.start, re), Fe = x.end === void 0 ? ge : Math.min(x.end, re);
                  !q.extend && ge > Fe && (d = Fe, Fe = ge, ge = d);
                  var E = T4(
                    m,
                    ge
                  ), L = T4(
                    m,
                    Fe
                  );
                  if (E && L && (q.rangeCount !== 1 || q.anchorNode !== E.node || q.anchorOffset !== E.offset || q.focusNode !== L.node || q.focusOffset !== L.offset)) {
                    var M = V.createRange();
                    M.setStart(E.node, E.offset), q.removeAllRanges(), ge > Fe ? (q.addRange(M), q.extend(L.node, L.offset)) : (M.setEnd(L.node, L.offset), q.addRange(M));
                  }
                }
              }
            }
            for (V = [], q = m; q = q.parentNode; )
              q.nodeType === 1 && V.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < V.length; m++) {
              var F = V[m];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Wn = !!fs, hs = fs = null;
        } finally {
          Ne = i, J.p = n, B.T = a;
        }
      }
      e.current = t, mt = 2;
    }
  }
  function K5() {
    if (mt === 2) {
      mt = 0;
      var e = U2, t = na, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = B.T, B.T = null;
        var n = J.p;
        J.p = 2;
        var i = Ne;
        Ne |= 4;
        try {
          A5(e, t.alternate, t);
        } finally {
          Ne = i, J.p = n, B.T = a;
        }
      }
      mt = 3;
    }
  }
  function J5() {
    if (mt === 4 || mt === 3) {
      mt = 0, Q1();
      var e = U2, t = na, a = s2, n = R5;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? mt = 5 : (mt = 0, na = U2 = null, W5(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (O2 = null), v2(a), t = t.stateNode, wt && typeof wt.onCommitFiberRoot == "function")
        try {
          wt.onCommitFiberRoot(
            m2,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        t = B.T, i = J.p, J.p = 2, B.T = null;
        try {
          for (var s = e.onRecoverableError, d = 0; d < n.length; d++) {
            var m = n[d];
            s(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          B.T = t, J.p = i;
        }
      }
      (s2 & 3) !== 0 && qn(), N1(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === Pl ? o0++ : (o0 = 0, Pl = e) : o0 = 0, u0(0);
    }
  }
  function W5(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Fa(t)));
  }
  function qn() {
    return $5(), K5(), J5(), I5();
  }
  function I5() {
    if (mt !== 5) return !1;
    var e = U2, t = Wl;
    Wl = 0;
    var a = v2(s2), n = B.T, i = J.p;
    try {
      J.p = 32 > a ? 32 : a, B.T = null, a = Il, Il = null;
      var s = U2, d = s2;
      if (mt = 0, na = U2 = null, s2 = 0, (Ne & 6) !== 0) throw Error(o(331));
      var m = Ne;
      if (Ne |= 4, _5(s.current), M5(
        s,
        s.current,
        d,
        a
      ), Ne = m, u0(0, !1), wt && typeof wt.onPostCommitFiberRoot == "function")
        try {
          wt.onPostCommitFiberRoot(m2, s);
        } catch {
        }
      return !0;
    } finally {
      J.p = i, B.T = n, W5(e, t);
    }
  }
  function P5(e, t, a) {
    t = h1(a, t), t = Bl(e.stateNode, t, 2), e = B2(e, t, 2), e !== null && (e3(e, 2), N1(e));
  }
  function Ze(e, t, a) {
    if (e.tag === 3)
      P5(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          P5(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (O2 === null || !O2.has(n))) {
            e = h1(a, e), a = e5(2), n = B2(t, a, 2), n !== null && (t5(
              a,
              n,
              t,
              e
            ), e3(n, 2), N1(n));
            break;
          }
        }
        t = t.return;
      }
  }
  function as(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new cc();
      var i = /* @__PURE__ */ new Set();
      n.set(t, i);
    } else
      i = n.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), n.set(t, i));
    i.has(a) || ($l = !0, i.add(a), e = fc.bind(null, e, t, a), t.then(e, e));
  }
  function fc(e, t, a) {
    var n = e.pingCache;
    n !== null && n.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ye === e && (je & a) === a && (et === 4 || et === 3 && (je & 62914560) === je && 300 > at() - _n ? (Ne & 2) === 0 && ia(e, 0) : Kl |= a, aa === je && (aa = 0)), N1(e);
  }
  function e8(e, t) {
    t === 0 && (t = F1()), e = o3(e, t), e !== null && (e3(e, t), N1(e));
  }
  function hc(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), e8(e, a);
  }
  function mc(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode, i = e.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    n !== null && n.delete(t), e8(e, a);
  }
  function pc(e, t) {
    return D3(e, t);
  }
  var Hn = null, sa = null, ns = !1, Zn = !1, is = !1, H2 = 0;
  function N1(e) {
    e !== sa && e.next === null && (sa === null ? Hn = sa = e : sa = sa.next = e), Zn = !0, ns || (ns = !0, vc());
  }
  function u0(e, t) {
    if (!is && Zn) {
      is = !0;
      do
        for (var a = !1, n = Hn; n !== null; ) {
          if (e !== 0) {
            var i = n.pendingLanes;
            if (i === 0) var s = 0;
            else {
              var d = n.suspendedLanes, m = n.pingedLanes;
              s = (1 << 31 - At(42 | e) + 1) - 1, s &= i & ~(d & ~m), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (a = !0, i8(n, s));
          } else
            s = je, s = yt(
              n,
              n === Ye ? s : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (s & 3) === 0 || p2(n, s) || (a = !0, i8(n, s));
          n = n.next;
        }
      while (a);
      is = !1;
    }
  }
  function gc() {
    t8();
  }
  function t8() {
    Zn = ns = !1;
    var e = 0;
    H2 !== 0 && jc() && (e = H2);
    for (var t = at(), a = null, n = Hn; n !== null; ) {
      var i = n.next, s = a8(n, t);
      s === 0 ? (n.next = null, a === null ? Hn = i : a.next = i, i === null && (sa = a)) : (a = n, (e !== 0 || (s & 3) !== 0) && (Zn = !0)), n = i;
    }
    mt !== 0 && mt !== 5 || u0(e), H2 !== 0 && (H2 = 0);
  }
  function a8(e, t) {
    for (var a = e.suspendedLanes, n = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var d = 31 - At(s), m = 1 << d, x = i[d];
      x === -1 ? ((m & a) === 0 || (m & n) !== 0) && (i[d] = B3(m, t)) : x <= t && (e.expiredLanes |= m), s &= ~m;
    }
    if (t = Ye, a = je, a = yt(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n = e.callbackNode, a === 0 || e === t && (He === 2 || He === 9) || e.cancelPendingCommit !== null)
      return n !== null && n !== null && Sa(n), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || p2(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (n !== null && Sa(n), v2(a)) {
        case 2:
        case 8:
          a = k3;
          break;
        case 32:
          a = h2;
          break;
        case 268435456:
          a = Ea;
          break;
        default:
          a = h2;
      }
      return n = n8.bind(null, e), a = D3(a, n), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return n !== null && n !== null && Sa(n), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function n8(e, t) {
    if (mt !== 0 && mt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (qn() && e.callbackNode !== a)
      return null;
    var n = je;
    return n = yt(
      e,
      e === Ye ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n === 0 ? null : (U5(e, n, t), a8(e, at()), e.callbackNode != null && e.callbackNode === a ? n8.bind(null, e) : null);
  }
  function i8(e, t) {
    if (qn()) return null;
    U5(e, t, !0);
  }
  function vc() {
    kc(function() {
      (Ne & 6) !== 0 ? D3(
        G1,
        gc
      ) : t8();
    });
  }
  function ls() {
    if (H2 === 0) {
      var e = Y3;
      e === 0 && (e = w1, w1 <<= 1, (w1 & 261888) === 0 && (w1 = 256)), H2 = e;
    }
    return H2;
  }
  function l8(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ve("" + e);
  }
  function s8(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function yc(e, t, a, n, i) {
    if (t === "submit" && a && a.stateNode === i) {
      var s = l8(
        (i[Bt] || null).action
      ), d = n.submitter;
      d && (t = (t = d[Bt] || null) ? l8(t.formAction) : d.getAttribute("formAction"), t !== null && (s = t, d = null));
      var m = new I0(
        "action",
        "action",
        null,
        n,
        i
      );
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (H2 !== 0) {
                  var x = d ? s8(i, d) : new FormData(i);
                  Sl(
                    a,
                    {
                      pending: !0,
                      data: x,
                      method: i.method,
                      action: s
                    },
                    null,
                    x
                  );
                }
              } else
                typeof s == "function" && (m.preventDefault(), x = d ? s8(i, d) : new FormData(i), Sl(
                  a,
                  {
                    pending: !0,
                    data: x,
                    method: i.method,
                    action: s
                  },
                  s,
                  x
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var ss = 0; ss < Qi.length; ss++) {
    var cs = Qi[ss], Cc = cs.toLowerCase(), bc = cs[0].toUpperCase() + cs.slice(1);
    S1(
      Cc,
      "on" + bc
    );
  }
  S1(O4, "onAnimationEnd"), S1(U4, "onAnimationIteration"), S1(q4, "onAnimationStart"), S1("dblclick", "onDoubleClick"), S1("focusin", "onFocus"), S1("focusout", "onBlur"), S1(R7, "onTransitionRun"), S1(O7, "onTransitionStart"), S1(U7, "onTransitionCancel"), S1(H4, "onTransitionEnd"), x2("onMouseEnter", ["mouseout", "mouseover"]), x2("onMouseLeave", ["mouseout", "mouseover"]), x2("onPointerEnter", ["pointerout", "pointerover"]), x2("onPointerLeave", ["pointerout", "pointerover"]), L1(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), L1(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), L1("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), L1(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), L1(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), L1(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var d0 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), xc = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(d0)
  );
  function c8(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a], i = n.event;
      n = n.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var d = n.length - 1; 0 <= d; d--) {
            var m = n[d], x = m.instance, T = m.currentTarget;
            if (m = m.listener, x !== s && i.isPropagationStopped())
              break e;
            s = m, i.currentTarget = T;
            try {
              s(i);
            } catch (Z) {
              tn(Z);
            }
            i.currentTarget = null, s = x;
          }
        else
          for (d = 0; d < n.length; d++) {
            if (m = n[d], x = m.instance, T = m.currentTarget, m = m.listener, x !== s && i.isPropagationStopped())
              break e;
            s = m, i.currentTarget = T;
            try {
              s(i);
            } catch (Z) {
              tn(Z);
            }
            i.currentTarget = null, s = x;
          }
      }
    }
  }
  function Se(e, t) {
    var a = t[a3];
    a === void 0 && (a = t[a3] = /* @__PURE__ */ new Set());
    var n = e + "__bubble";
    a.has(n) || (r8(t, e, 2, !1), a.add(n));
  }
  function rs(e, t, a) {
    var n = 0;
    t && (n |= 4), r8(
      a,
      e,
      n,
      t
    );
  }
  var Qn = "_reactListening" + Math.random().toString(36).slice(2);
  function os(e) {
    if (!e[Qn]) {
      e[Qn] = !0, Y0.forEach(function(a) {
        a !== "selectionchange" && (xc.has(a) || rs(a, !1, e), rs(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Qn] || (t[Qn] = !0, rs("selectionchange", !1, t));
    }
  }
  function r8(e, t, a, n) {
    switch (O8(t)) {
      case 2:
        var i = Kc;
        break;
      case 8:
        i = Jc;
        break;
      default:
        i = Ls;
    }
    a = i.bind(
      null,
      t,
      a,
      e
    ), i = void 0, !ki || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), n ? i !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, a, !0) : i !== void 0 ? e.addEventListener(t, a, {
      passive: i
    }) : e.addEventListener(t, a, !1);
  }
  function us(e, t, a, n, i) {
    var s = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (; ; ) {
        if (n === null) return;
        var d = n.tag;
        if (d === 3 || d === 4) {
          var m = n.stateNode.containerInfo;
          if (m === i) break;
          if (d === 4)
            for (d = n.return; d !== null; ) {
              var x = d.tag;
              if ((x === 3 || x === 4) && d.stateNode.containerInfo === i)
                return;
              d = d.return;
            }
          for (; m !== null; ) {
            if (d = Yt(m), d === null) return;
            if (x = d.tag, x === 5 || x === 6 || x === 26 || x === 27) {
              n = s = d;
              continue e;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    h4(function() {
      var T = s, Z = ji(a), V = [];
      e: {
        var z = Z4.get(e);
        if (z !== void 0) {
          var q = I0, re = e;
          switch (e) {
            case "keypress":
              if (J0(a) === 0) break e;
            case "keydown":
            case "keyup":
              q = m7;
              break;
            case "focusin":
              re = "focus", q = _i;
              break;
            case "focusout":
              re = "blur", q = _i;
              break;
            case "beforeblur":
            case "afterblur":
              q = _i;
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
              q = g4;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = a7;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = v7;
              break;
            case O4:
            case U4:
            case q4:
              q = l7;
              break;
            case H4:
              q = C7;
              break;
            case "scroll":
            case "scrollend":
              q = e7;
              break;
            case "wheel":
              q = x7;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = c7;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = y4;
              break;
            case "toggle":
            case "beforetoggle":
              q = A7;
          }
          var ge = (t & 4) !== 0, Fe = !ge && (e === "scroll" || e === "scrollend"), E = ge ? z !== null ? z + "Capture" : null : z;
          ge = [];
          for (var L = T, M; L !== null; ) {
            var F = L;
            if (M = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || M === null || E === null || (F = _a(L, E), F != null && ge.push(
              f0(L, F, M)
            )), Fe) break;
            L = L.return;
          }
          0 < ge.length && (z = new q(
            z,
            re,
            null,
            a,
            Z
          ), V.push({ event: z, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (z = e === "mouseover" || e === "pointerover", q = e === "mouseout" || e === "pointerout", z && a !== Ei && (re = a.relatedTarget || a.fromElement) && (Yt(re) || re[ct]))
            break e;
          if ((q || z) && (z = Z.window === Z ? Z : (z = Z.ownerDocument) ? z.defaultView || z.parentWindow : window, q ? (re = a.relatedTarget || a.toElement, q = T, re = re ? Yt(re) : null, re !== null && (Fe = h(re), ge = re.tag, re !== Fe || ge !== 5 && ge !== 27 && ge !== 6) && (re = null)) : (q = null, re = T), q !== re)) {
            if (ge = g4, F = "onMouseLeave", E = "onMouseEnter", L = "mouse", (e === "pointerout" || e === "pointerover") && (ge = y4, F = "onPointerLeave", E = "onPointerEnter", L = "pointer"), Fe = q == null ? z : i3(q), M = re == null ? z : i3(re), z = new ge(
              F,
              L + "leave",
              q,
              a,
              Z
            ), z.target = Fe, z.relatedTarget = M, F = null, Yt(Z) === T && (ge = new ge(
              E,
              L + "enter",
              re,
              a,
              Z
            ), ge.target = M, ge.relatedTarget = Fe, F = ge), Fe = F, q && re)
              t: {
                for (ge = wc, E = q, L = re, M = 0, F = E; F; F = ge(F))
                  M++;
                F = 0;
                for (var de = L; de; de = ge(de))
                  F++;
                for (; 0 < M - F; )
                  E = ge(E), M--;
                for (; 0 < F - M; )
                  L = ge(L), F--;
                for (; M--; ) {
                  if (E === L || L !== null && E === L.alternate) {
                    ge = E;
                    break t;
                  }
                  E = ge(E), L = ge(L);
                }
                ge = null;
              }
            else ge = null;
            q !== null && o8(
              V,
              z,
              q,
              ge,
              !1
            ), re !== null && Fe !== null && o8(
              V,
              Fe,
              re,
              ge,
              !0
            );
          }
        }
        e: {
          if (z = T ? i3(T) : window, q = z.nodeName && z.nodeName.toLowerCase(), q === "select" || q === "input" && z.type === "file")
            var Te = E4;
          else if (L4(z))
            if (j4)
              Te = _7;
            else {
              Te = B7;
              var ue = M7;
            }
          else
            q = z.nodeName, !q || q.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? T && oe(T.elementType) && (Te = E4) : Te = T7;
          if (Te && (Te = Te(e, T))) {
            S4(
              V,
              Te,
              a,
              Z
            );
            break e;
          }
          ue && ue(e, z, T), e === "focusout" && T && z.type === "number" && T.memoizedProps.value != null && Ta(z, "number", z.value);
        }
        switch (ue = T ? i3(T) : window, e) {
          case "focusin":
            (L4(ue) || ue.contentEditable === "true") && (O3 = ue, qi = T, Za = null);
            break;
          case "focusout":
            Za = qi = O3 = null;
            break;
          case "mousedown":
            Hi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Hi = !1, N4(V, a, Z);
            break;
          case "selectionchange":
            if (N7) break;
          case "keydown":
          case "keyup":
            N4(V, a, Z);
        }
        var Ae;
        if (Ni)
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
          R3 ? w4(e, a) && (De = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (De = "onCompositionStart");
        De && (C4 && a.locale !== "ko" && (R3 || De !== "onCompositionStart" ? De === "onCompositionEnd" && R3 && (Ae = m4()) : (L2 = Z, Mi = "value" in L2 ? L2.value : L2.textContent, R3 = !0)), ue = Gn(T, De), 0 < ue.length && (De = new v4(
          De,
          e,
          null,
          a,
          Z
        ), V.push({ event: De, listeners: ue }), Ae ? De.data = Ae : (Ae = A4(a), Ae !== null && (De.data = Ae)))), (Ae = S7 ? E7(e, a) : j7(e, a)) && (De = Gn(T, "onBeforeInput"), 0 < De.length && (ue = new v4(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          Z
        ), V.push({
          event: ue,
          listeners: De
        }), ue.data = Ae)), yc(
          V,
          e,
          T,
          a,
          Z
        );
      }
      c8(V, t);
    });
  }
  function f0(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Gn(e, t) {
    for (var a = t + "Capture", n = []; e !== null; ) {
      var i = e, s = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || s === null || (i = _a(e, a), i != null && n.unshift(
        f0(e, i, s)
      ), i = _a(e, t), i != null && n.push(
        f0(e, i, s)
      )), e.tag === 3) return n;
      e = e.return;
    }
    return [];
  }
  function wc(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function o8(e, t, a, n, i) {
    for (var s = t._reactName, d = []; a !== null && a !== n; ) {
      var m = a, x = m.alternate, T = m.stateNode;
      if (m = m.tag, x !== null && x === n) break;
      m !== 5 && m !== 26 && m !== 27 || T === null || (x = T, i ? (T = _a(a, s), T != null && d.unshift(
        f0(a, T, x)
      )) : i || (T = _a(a, s), T != null && d.push(
        f0(a, T, x)
      ))), a = a.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var Ac = /\r\n?/g, Lc = /\u0000|\uFFFD/g;
  function u8(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ac, `
`).replace(Lc, "");
  }
  function d8(e, t) {
    return t = u8(t), u8(e) === t;
  }
  function Ge(e, t, a, n, i, s) {
    switch (a) {
      case "children":
        typeof n == "string" ? t === "body" || t === "textarea" && n === "" || X(e, n) : (typeof n == "number" || typeof n == "bigint") && t !== "body" && X(e, "" + n);
        break;
      case "className":
        w2(e, "class", n);
        break;
      case "tabIndex":
        w2(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        w2(e, a, n);
        break;
      case "style":
        ve(e, n, s);
        break;
      case "data":
        if (t !== "object") {
          w2(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        n = Ve("" + n), e.setAttribute(a, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (a === "formAction" ? (t !== "input" && Ge(e, t, "name", i.name, i, null), Ge(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Ge(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Ge(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Ge(e, t, "encType", i.encType, i, null), Ge(e, t, "method", i.method, i, null), Ge(e, t, "target", i.target, i, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        n = Ve("" + n), e.setAttribute(a, n);
        break;
      case "onClick":
        n != null && (e.onclick = Ct);
        break;
      case "onScroll":
        n != null && Se("scroll", e);
        break;
      case "onScrollEnd":
        n != null && Se("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(o(61));
          if (a = n.__html, a != null) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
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
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Ve("" + n), e.setAttributeNS(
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
        n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, "" + n) : e.removeAttribute(a);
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
        n && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0 ? e.setAttribute(a, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? e.removeAttribute(a) : e.setAttribute(a, n);
        break;
      case "popover":
        Se("beforetoggle", e), Se("toggle", e), Y1(e, "popover", n);
        break;
      case "xlinkActuate":
        Vt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Vt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Vt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Vt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Vt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Vt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Vt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Vt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Vt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Y1(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = qe.get(a) || a, Y1(e, a, n));
    }
  }
  function ds(e, t, a, n, i, s) {
    switch (a) {
      case "style":
        ve(e, n, s);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(o(61));
          if (a = n.__html, a != null) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof n == "string" ? X(e, n) : (typeof n == "number" || typeof n == "bigint") && X(e, "" + n);
        break;
      case "onScroll":
        n != null && Se("scroll", e);
        break;
      case "onScrollEnd":
        n != null && Se("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = Ct);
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
        if (!nt.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), t = a.slice(2, i ? a.length - 7 : void 0), s = e[Bt] || null, s = s != null ? s[a] : null, typeof s == "function" && e.removeEventListener(t, s, i), typeof n == "function")) {
              typeof s != "function" && s !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, n, i);
              break e;
            }
            a in e ? e[a] = n : n === !0 ? e.setAttribute(a, "") : Y1(e, a, n);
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
        Se("error", e), Se("load", e);
        var n = !1, i = !1, s;
        for (s in a)
          if (a.hasOwnProperty(s)) {
            var d = a[s];
            if (d != null)
              switch (s) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Ge(e, t, s, d, a, null);
              }
          }
        i && Ge(e, t, "srcSet", a.srcSet, a, null), n && Ge(e, t, "src", a.src, a, null);
        return;
      case "input":
        Se("invalid", e);
        var m = s = d = i = null, x = null, T = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var Z = a[n];
            if (Z != null)
              switch (n) {
                case "name":
                  i = Z;
                  break;
                case "type":
                  d = Z;
                  break;
                case "checked":
                  x = Z;
                  break;
                case "defaultChecked":
                  T = Z;
                  break;
                case "value":
                  s = Z;
                  break;
                case "defaultValue":
                  m = Z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Z != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Ge(e, t, n, Z, a, null);
              }
          }
        $0(
          e,
          s,
          m,
          x,
          T,
          d,
          i,
          !1
        );
        return;
      case "select":
        Se("invalid", e), n = d = s = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (m = a[i], m != null))
            switch (i) {
              case "value":
                s = m;
                break;
              case "defaultValue":
                d = m;
                break;
              case "multiple":
                n = m;
              default:
                Ge(e, t, i, m, a, null);
            }
        t = s, a = d, e.multiple = !!n, t != null ? d1(e, !!n, t, !1) : a != null && d1(e, !!n, a, !0);
        return;
      case "textarea":
        Se("invalid", e), s = i = n = null;
        for (d in a)
          if (a.hasOwnProperty(d) && (m = a[d], m != null))
            switch (d) {
              case "value":
                n = m;
                break;
              case "defaultValue":
                i = m;
                break;
              case "children":
                s = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(o(91));
                break;
              default:
                Ge(e, t, d, m, a, null);
            }
        S(e, n, i, s);
        return;
      case "option":
        for (x in a)
          if (a.hasOwnProperty(x) && (n = a[x], n != null))
            switch (x) {
              case "selected":
                e.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Ge(e, t, x, n, a, null);
            }
        return;
      case "dialog":
        Se("beforetoggle", e), Se("toggle", e), Se("cancel", e), Se("close", e);
        break;
      case "iframe":
      case "object":
        Se("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < d0.length; n++)
          Se(d0[n], e);
        break;
      case "image":
        Se("error", e), Se("load", e);
        break;
      case "details":
        Se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Se("error", e), Se("load", e);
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
          if (a.hasOwnProperty(T) && (n = a[T], n != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ge(e, t, T, n, a, null);
            }
        return;
      default:
        if (oe(t)) {
          for (Z in a)
            a.hasOwnProperty(Z) && (n = a[Z], n !== void 0 && ds(
              e,
              t,
              Z,
              n,
              a,
              void 0
            ));
          return;
        }
    }
    for (m in a)
      a.hasOwnProperty(m) && (n = a[m], n != null && Ge(e, t, m, n, a, null));
  }
  function Sc(e, t, a, n) {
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
        var i = null, s = null, d = null, m = null, x = null, T = null, Z = null;
        for (q in a) {
          var V = a[q];
          if (a.hasOwnProperty(q) && V != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = V;
              default:
                n.hasOwnProperty(q) || Ge(e, t, q, null, n, V);
            }
        }
        for (var z in n) {
          var q = n[z];
          if (V = a[z], n.hasOwnProperty(z) && (q != null || V != null))
            switch (z) {
              case "type":
                s = q;
                break;
              case "name":
                i = q;
                break;
              case "checked":
                T = q;
                break;
              case "defaultChecked":
                Z = q;
                break;
              case "value":
                d = q;
                break;
              case "defaultValue":
                m = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(o(137, t));
                break;
              default:
                q !== V && Ge(
                  e,
                  t,
                  z,
                  q,
                  n,
                  V
                );
            }
        }
        Ba(
          e,
          d,
          m,
          x,
          T,
          Z,
          s,
          i
        );
        return;
      case "select":
        q = d = m = z = null;
        for (s in a)
          if (x = a[s], a.hasOwnProperty(s) && x != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                q = x;
              default:
                n.hasOwnProperty(s) || Ge(
                  e,
                  t,
                  s,
                  null,
                  n,
                  x
                );
            }
        for (i in n)
          if (s = n[i], x = a[i], n.hasOwnProperty(i) && (s != null || x != null))
            switch (i) {
              case "value":
                z = s;
                break;
              case "defaultValue":
                m = s;
                break;
              case "multiple":
                d = s;
              default:
                s !== x && Ge(
                  e,
                  t,
                  i,
                  s,
                  n,
                  x
                );
            }
        t = m, a = d, n = q, z != null ? d1(e, !!a, z, !1) : !!n != !!a && (t != null ? d1(e, !!a, t, !0) : d1(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        q = z = null;
        for (m in a)
          if (i = a[m], a.hasOwnProperty(m) && i != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ge(e, t, m, null, n, i);
            }
        for (d in n)
          if (i = n[d], s = a[d], n.hasOwnProperty(d) && (i != null || s != null))
            switch (d) {
              case "value":
                z = i;
                break;
              case "defaultValue":
                q = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(o(91));
                break;
              default:
                i !== s && Ge(e, t, d, i, n, s);
            }
        C(e, z, q);
        return;
      case "option":
        for (var re in a)
          if (z = a[re], a.hasOwnProperty(re) && z != null && !n.hasOwnProperty(re))
            switch (re) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ge(
                  e,
                  t,
                  re,
                  null,
                  n,
                  z
                );
            }
        for (x in n)
          if (z = n[x], q = a[x], n.hasOwnProperty(x) && z !== q && (z != null || q != null))
            switch (x) {
              case "selected":
                e.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Ge(
                  e,
                  t,
                  x,
                  z,
                  n,
                  q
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
        for (var ge in a)
          z = a[ge], a.hasOwnProperty(ge) && z != null && !n.hasOwnProperty(ge) && Ge(e, t, ge, null, n, z);
        for (T in n)
          if (z = n[T], q = a[T], n.hasOwnProperty(T) && z !== q && (z != null || q != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(o(137, t));
                break;
              default:
                Ge(
                  e,
                  t,
                  T,
                  z,
                  n,
                  q
                );
            }
        return;
      default:
        if (oe(t)) {
          for (var Fe in a)
            z = a[Fe], a.hasOwnProperty(Fe) && z !== void 0 && !n.hasOwnProperty(Fe) && ds(
              e,
              t,
              Fe,
              void 0,
              n,
              z
            );
          for (Z in n)
            z = n[Z], q = a[Z], !n.hasOwnProperty(Z) || z === q || z === void 0 && q === void 0 || ds(
              e,
              t,
              Z,
              z,
              n,
              q
            );
          return;
        }
    }
    for (var E in a)
      z = a[E], a.hasOwnProperty(E) && z != null && !n.hasOwnProperty(E) && Ge(e, t, E, null, n, z);
    for (V in n)
      z = n[V], q = a[V], !n.hasOwnProperty(V) || z === q || z == null && q == null || Ge(e, t, V, z, n, q);
  }
  function f8(e) {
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
  function Ec() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
        var i = a[n], s = i.transferSize, d = i.initiatorType, m = i.duration;
        if (s && m && f8(d)) {
          for (d = 0, m = i.responseEnd, n += 1; n < a.length; n++) {
            var x = a[n], T = x.startTime;
            if (T > m) break;
            var Z = x.transferSize, V = x.initiatorType;
            Z && f8(V) && (x = x.responseEnd, d += Z * (x < m ? 1 : (m - T) / (x - T)));
          }
          if (--n, t += 8 * (s + d) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var fs = null, hs = null;
  function Fn(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function h8(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function m8(e, t) {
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
  function ms(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ps = null;
  function jc() {
    var e = window.event;
    return e && e.type === "popstate" ? e === ps ? !1 : (ps = e, !0) : (ps = null, !1);
  }
  var p8 = typeof setTimeout == "function" ? setTimeout : void 0, Dc = typeof clearTimeout == "function" ? clearTimeout : void 0, g8 = typeof Promise == "function" ? Promise : void 0, kc = typeof queueMicrotask == "function" ? queueMicrotask : typeof g8 < "u" ? function(e) {
    return g8.resolve(null).then(e).catch(Mc);
  } : p8;
  function Mc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Z2(e) {
    return e === "head";
  }
  function v8(e, t) {
    var a = t, n = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (n === 0) {
            e.removeChild(i), ua(t);
            return;
          }
          n--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          n++;
        else if (a === "html")
          h0(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, h0(a);
          for (var s = a.firstChild; s; ) {
            var d = s.nextSibling, m = s.nodeName;
            s[y2] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && s.rel.toLowerCase() === "stylesheet" || a.removeChild(s), s = d;
          }
        } else
          a === "body" && h0(e.ownerDocument.body);
      a = i;
    } while (a);
    ua(t);
  }
  function y8(e, t) {
    var a = e;
    e = 0;
    do {
      var n = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), n && n.nodeType === 8)
        if (a = n.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = n;
    } while (a);
  }
  function gs(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          gs(a), C2(a);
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
  function Bc(e, t, a, n) {
    for (; e.nodeType === 1; ) {
      var i = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (n) {
        if (!e[y2])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = y1(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Tc(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = y1(e.nextSibling), e === null)) return null;
    return e;
  }
  function C8(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = y1(e.nextSibling), e === null)) return null;
    return e;
  }
  function vs(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ys(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function _c(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var n = function() {
        t(), a.removeEventListener("DOMContentLoaded", n);
      };
      a.addEventListener("DOMContentLoaded", n), e._reactRetry = n;
    }
  }
  function y1(e) {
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
  var Cs = null;
  function b8(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return y1(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function x8(e) {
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
  function w8(e, t, a) {
    switch (t = Fn(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function h0(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    C2(e);
  }
  var C1 = /* @__PURE__ */ new Map(), A8 = /* @__PURE__ */ new Set();
  function Yn(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var c2 = J.d;
  J.d = {
    f: zc,
    r: Nc,
    D: Rc,
    C: Oc,
    L: Uc,
    m: qc,
    X: Zc,
    S: Hc,
    M: Qc
  };
  function zc() {
    var e = c2.f(), t = Rn();
    return e || t;
  }
  function Nc(e) {
    var t = b2(e);
    t !== null && t.tag === 5 && t.type === "form" ? H6(t) : c2.r(e);
  }
  var ca = typeof document > "u" ? null : document;
  function L8(e, t, a) {
    var n = ca;
    if (n && typeof t == "string" && t) {
      var i = $t(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), A8.has(i) || (A8.add(i), e = { rel: e, crossOrigin: a, href: t }, n.querySelector(i) === null && (t = n.createElement("link"), Dt(t, "link", e), rt(t), n.head.appendChild(t)));
    }
  }
  function Rc(e) {
    c2.D(e), L8("dns-prefetch", e, null);
  }
  function Oc(e, t) {
    c2.C(e, t), L8("preconnect", e, t);
  }
  function Uc(e, t, a) {
    c2.L(e, t, a);
    var n = ca;
    if (n && e && t) {
      var i = 'link[rel="preload"][as="' + $t(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + $t(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + $t(
        a.imageSizes
      ) + '"]')) : i += '[href="' + $t(e) + '"]';
      var s = i;
      switch (t) {
        case "style":
          s = ra(e);
          break;
        case "script":
          s = oa(e);
      }
      C1.has(s) || (e = b(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), C1.set(s, e), n.querySelector(i) !== null || t === "style" && n.querySelector(m0(s)) || t === "script" && n.querySelector(p0(s)) || (t = n.createElement("link"), Dt(t, "link", e), rt(t), n.head.appendChild(t)));
    }
  }
  function qc(e, t) {
    c2.m(e, t);
    var a = ca;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + $t(n) + '"][href="' + $t(e) + '"]', s = i;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = oa(e);
      }
      if (!C1.has(s) && (e = b({ rel: "modulepreload", href: e }, t), C1.set(s, e), a.querySelector(i) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(p0(s)))
              return;
        }
        n = a.createElement("link"), Dt(n, "link", e), rt(n), a.head.appendChild(n);
      }
    }
  }
  function Hc(e, t, a) {
    c2.S(e, t, a);
    var n = ca;
    if (n && e) {
      var i = A1(n).hoistableStyles, s = ra(e);
      t = t || "default";
      var d = i.get(s);
      if (!d) {
        var m = { loading: 0, preload: null };
        if (d = n.querySelector(
          m0(s)
        ))
          m.loading = 5;
        else {
          e = b(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = C1.get(s)) && bs(e, a);
          var x = d = n.createElement("link");
          rt(x), Dt(x, "link", e), x._p = new Promise(function(T, Z) {
            x.onload = T, x.onerror = Z;
          }), x.addEventListener("load", function() {
            m.loading |= 1;
          }), x.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, Vn(d, t, n);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: m
        }, i.set(s, d);
      }
    }
  }
  function Zc(e, t) {
    c2.X(e, t);
    var a = ca;
    if (a && e) {
      var n = A1(a).hoistableScripts, i = oa(e), s = n.get(i);
      s || (s = a.querySelector(p0(i)), s || (e = b({ src: e, async: !0 }, t), (t = C1.get(i)) && xs(e, t), s = a.createElement("script"), rt(s), Dt(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, n.set(i, s));
    }
  }
  function Qc(e, t) {
    c2.M(e, t);
    var a = ca;
    if (a && e) {
      var n = A1(a).hoistableScripts, i = oa(e), s = n.get(i);
      s || (s = a.querySelector(p0(i)), s || (e = b({ src: e, async: !0, type: "module" }, t), (t = C1.get(i)) && xs(e, t), s = a.createElement("script"), rt(s), Dt(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, n.set(i, s));
    }
  }
  function S8(e, t, a, n) {
    var i = (i = ye.current) ? Yn(i) : null;
    if (!i) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = ra(a.href), a = A1(
          i
        ).hoistableStyles, n = a.get(t), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = ra(a.href);
          var s = A1(
            i
          ).hoistableStyles, d = s.get(e);
          if (d || (i = i.ownerDocument || i, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, d), (s = i.querySelector(
            m0(e)
          )) && !s._p && (d.instance = s, d.state.loading = 5), C1.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, C1.set(e, a), s || Gc(
            i,
            e,
            a,
            d.state
          ))), t && n === null)
            throw Error(o(528, ""));
          return d;
        }
        if (t && n !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = oa(a), a = A1(
          i
        ).hoistableScripts, n = a.get(t), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function ra(e) {
    return 'href="' + $t(e) + '"';
  }
  function m0(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function E8(e) {
    return b({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Gc(e, t, a, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? n.loading = 1 : (t = e.createElement("link"), n.preload = t, t.addEventListener("load", function() {
      return n.loading |= 1;
    }), t.addEventListener("error", function() {
      return n.loading |= 2;
    }), Dt(t, "link", a), rt(t), e.head.appendChild(t));
  }
  function oa(e) {
    return '[src="' + $t(e) + '"]';
  }
  function p0(e) {
    return "script[async]" + e;
  }
  function j8(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var n = e.querySelector(
            'style[data-href~="' + $t(a.href) + '"]'
          );
          if (n)
            return t.instance = n, rt(n), n;
          var i = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return n = (e.ownerDocument || e).createElement(
            "style"
          ), rt(n), Dt(n, "style", i), Vn(n, a.precedence, e), t.instance = n;
        case "stylesheet":
          i = ra(a.href);
          var s = e.querySelector(
            m0(i)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, rt(s), s;
          n = E8(a), (i = C1.get(i)) && bs(n, i), s = (e.ownerDocument || e).createElement("link"), rt(s);
          var d = s;
          return d._p = new Promise(function(m, x) {
            d.onload = m, d.onerror = x;
          }), Dt(s, "link", n), t.state.loading |= 4, Vn(s, a.precedence, e), t.instance = s;
        case "script":
          return s = oa(a.src), (i = e.querySelector(
            p0(s)
          )) ? (t.instance = i, rt(i), i) : (n = a, (i = C1.get(s)) && (n = b({}, a), xs(n, i)), e = e.ownerDocument || e, i = e.createElement("script"), rt(i), Dt(i, "link", n), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (n = t.instance, t.state.loading |= 4, Vn(n, a.precedence, e));
    return t.instance;
  }
  function Vn(e, t, a) {
    for (var n = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = n.length ? n[n.length - 1] : null, s = i, d = 0; d < n.length; d++) {
      var m = n[d];
      if (m.dataset.precedence === t) s = m;
      else if (s !== i) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function bs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function xs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Xn = null;
  function D8(e, t, a) {
    if (Xn === null) {
      var n = /* @__PURE__ */ new Map(), i = Xn = /* @__PURE__ */ new Map();
      i.set(a, n);
    } else
      i = Xn, n = i.get(a), n || (n = /* @__PURE__ */ new Map(), i.set(a, n));
    if (n.has(e)) return n;
    for (n.set(e, null), a = a.getElementsByTagName(e), i = 0; i < a.length; i++) {
      var s = a[i];
      if (!(s[y2] || s[xe] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = s.getAttribute(t) || "";
        d = e + d;
        var m = n.get(d);
        m ? m.push(s) : n.set(d, [s]);
      }
    }
    return n;
  }
  function k8(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Fc(e, t, a) {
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
  function M8(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Yc(e, t, a, n) {
    if (a.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = ra(n.href), s = t.querySelector(
          m0(i)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = $n.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = s, rt(s);
          return;
        }
        s = t.ownerDocument || t, n = E8(n), (i = C1.get(i)) && bs(n, i), s = s.createElement("link"), rt(s);
        var d = s;
        d._p = new Promise(function(m, x) {
          d.onload = m, d.onerror = x;
        }), Dt(s, "link", n), a.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = $n.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var ws = 0;
  function Vc(e, t) {
    return e.stylesheets && e.count === 0 && Jn(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var n = setTimeout(function() {
        if (e.stylesheets && Jn(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ws === 0 && (ws = 62500 * Ec());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Jn(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > ws ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(n), clearTimeout(i);
      };
    } : null;
  }
  function $n() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Jn(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Kn = null;
  function Jn(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Kn = /* @__PURE__ */ new Map(), t.forEach(Xc, e), Kn = null, $n.call(e));
  }
  function Xc(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Kn.get(e);
      if (a) var n = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Kn.set(e, a);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < i.length; s++) {
          var d = i[s];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (a.set(d.dataset.precedence, d), n = d);
        }
        n && a.set(null, n);
      }
      i = t.instance, d = i.getAttribute("data-precedence"), s = a.get(d) || n, s === n && a.set(null, i), a.set(d, i), this.count++, n = $n.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), s ? s.parentNode.insertBefore(i, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var g0 = {
    $$typeof: ae,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0
  };
  function $c(e, t, a, n, i, s, d, m, x) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = B1(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = B1(0), this.hiddenUpdates = B1(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = s, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function B8(e, t, a, n, i, s, d, m, x, T, Z, V) {
    return e = new $c(
      e,
      t,
      a,
      d,
      x,
      T,
      Z,
      V,
      m
    ), t = 1, s === !0 && (t |= 24), s = l1(3, null, null, t), e.current = s, s.stateNode = e, t = tl(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: n,
      isDehydrated: a,
      cache: t
    }, ll(s), e;
  }
  function T8(e) {
    return e ? (e = H3, e) : H3;
  }
  function _8(e, t, a, n, i, s) {
    i = T8(i), n.context === null ? n.context = i : n.pendingContext = i, n = M2(t), n.payload = { element: a }, s = s === void 0 ? null : s, s !== null && (n.callback = s), a = B2(e, n, t), a !== null && (e1(a, e, t), $a(a, e, t));
  }
  function z8(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function As(e, t) {
    z8(e, t), (e = e.alternate) && z8(e, t);
  }
  function N8(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = o3(e, 67108864);
      t !== null && e1(t, e, 67108864), As(e, 67108864);
    }
  }
  function R8(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = u1();
      t = Lt(t);
      var a = o3(e, t);
      a !== null && e1(a, e, t), As(e, t);
    }
  }
  var Wn = !0;
  function Kc(e, t, a, n) {
    var i = B.T;
    B.T = null;
    var s = J.p;
    try {
      J.p = 2, Ls(e, t, a, n);
    } finally {
      J.p = s, B.T = i;
    }
  }
  function Jc(e, t, a, n) {
    var i = B.T;
    B.T = null;
    var s = J.p;
    try {
      J.p = 8, Ls(e, t, a, n);
    } finally {
      J.p = s, B.T = i;
    }
  }
  function Ls(e, t, a, n) {
    if (Wn) {
      var i = Ss(n);
      if (i === null)
        us(
          e,
          t,
          n,
          In,
          a
        ), U8(e, n);
      else if (Ic(
        i,
        e,
        t,
        a,
        n
      ))
        n.stopPropagation();
      else if (U8(e, n), t & 4 && -1 < Wc.indexOf(e)) {
        for (; i !== null; ) {
          var s = b2(i);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var d = Ut(s.pendingLanes);
                  if (d !== 0) {
                    var m = s;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; d; ) {
                      var x = 1 << 31 - At(d);
                      m.entanglements[1] |= x, d &= ~x;
                    }
                    N1(s), (Ne & 6) === 0 && (zn = at() + 500, u0(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = o3(s, 2), m !== null && e1(m, s, 2), Rn(), As(s, 2);
            }
          if (s = Ss(n), s === null && us(
            e,
            t,
            n,
            In,
            a
          ), s === i) break;
          i = s;
        }
        i !== null && n.stopPropagation();
      } else
        us(
          e,
          t,
          n,
          null,
          a
        );
    }
  }
  function Ss(e) {
    return e = ji(e), Es(e);
  }
  var In = null;
  function Es(e) {
    if (In = null, e = Yt(e), e !== null) {
      var t = h(e);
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
    return In = e, null;
  }
  function O8(e) {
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
        switch (H0()) {
          case G1:
            return 2;
          case k3:
            return 8;
          case h2:
          case Z0:
            return 32;
          case Ea:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var js = !1, Q2 = null, G2 = null, F2 = null, v0 = /* @__PURE__ */ new Map(), y0 = /* @__PURE__ */ new Map(), Y2 = [], Wc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function U8(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Q2 = null;
        break;
      case "dragenter":
      case "dragleave":
        G2 = null;
        break;
      case "mouseover":
      case "mouseout":
        F2 = null;
        break;
      case "pointerover":
      case "pointerout":
        v0.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        y0.delete(t.pointerId);
    }
  }
  function C0(e, t, a, n, i, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: n,
      nativeEvent: s,
      targetContainers: [i]
    }, t !== null && (t = b2(t), t !== null && N8(t)), e) : (e.eventSystemFlags |= n, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Ic(e, t, a, n, i) {
    switch (t) {
      case "focusin":
        return Q2 = C0(
          Q2,
          e,
          t,
          a,
          n,
          i
        ), !0;
      case "dragenter":
        return G2 = C0(
          G2,
          e,
          t,
          a,
          n,
          i
        ), !0;
      case "mouseover":
        return F2 = C0(
          F2,
          e,
          t,
          a,
          n,
          i
        ), !0;
      case "pointerover":
        var s = i.pointerId;
        return v0.set(
          s,
          C0(
            v0.get(s) || null,
            e,
            t,
            a,
            n,
            i
          )
        ), !0;
      case "gotpointercapture":
        return s = i.pointerId, y0.set(
          s,
          C0(
            y0.get(s) || null,
            e,
            t,
            a,
            n,
            i
          )
        ), !0;
    }
    return !1;
  }
  function q8(e) {
    var t = Yt(e.target);
    if (t !== null) {
      var a = h(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, Da(e.priority, function() {
              R8(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = y(a), t !== null) {
            e.blockedOn = t, Da(e.priority, function() {
              R8(a);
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
  function Pn(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Ss(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(
          a.type,
          a
        );
        Ei = n, a.target.dispatchEvent(n), Ei = null;
      } else
        return t = b2(a), t !== null && N8(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function H8(e, t, a) {
    Pn(e) && a.delete(t);
  }
  function Pc() {
    js = !1, Q2 !== null && Pn(Q2) && (Q2 = null), G2 !== null && Pn(G2) && (G2 = null), F2 !== null && Pn(F2) && (F2 = null), v0.forEach(H8), y0.forEach(H8);
  }
  function ei(e, t) {
    e.blockedOn === t && (e.blockedOn = null, js || (js = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Pc
    )));
  }
  var ti = null;
  function Z8(e) {
    ti !== e && (ti = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        ti === e && (ti = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], n = e[t + 1], i = e[t + 2];
          if (typeof n != "function") {
            if (Es(n || a) === null)
              continue;
            break;
          }
          var s = b2(a);
          s !== null && (e.splice(t, 3), t -= 3, Sl(
            s,
            {
              pending: !0,
              data: i,
              method: a.method,
              action: n
            },
            n,
            i
          ));
        }
      }
    ));
  }
  function ua(e) {
    function t(x) {
      return ei(x, e);
    }
    Q2 !== null && ei(Q2, e), G2 !== null && ei(G2, e), F2 !== null && ei(F2, e), v0.forEach(t), y0.forEach(t);
    for (var a = 0; a < Y2.length; a++) {
      var n = Y2[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < Y2.length && (a = Y2[0], a.blockedOn === null); )
      q8(a), a.blockedOn === null && Y2.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (n = 0; n < a.length; n += 3) {
        var i = a[n], s = a[n + 1], d = i[Bt] || null;
        if (typeof s == "function")
          d || Z8(a);
        else if (d) {
          var m = null;
          if (s && s.hasAttribute("formAction")) {
            if (i = s, d = s[Bt] || null)
              m = d.formAction;
            else if (Es(i) !== null) continue;
          } else m = d.action;
          typeof m == "function" ? a[n + 1] = m : (a.splice(n, 3), n -= 3), Z8(a);
        }
      }
  }
  function Q8() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(d) {
            return i = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), n || setTimeout(a, 20);
    }
    function a() {
      if (!n && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        n = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function Ds(e) {
    this._internalRoot = e;
  }
  ai.prototype.render = Ds.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var a = t.current, n = u1();
    _8(a, n, e, t, null, null);
  }, ai.prototype.unmount = Ds.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      _8(e.current, 2, null, e, null, null), Rn(), t[ct] = null;
    }
  };
  function ai(e) {
    this._internalRoot = e;
  }
  ai.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = T3();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Y2.length && t !== 0 && t < Y2[a].priority; a++) ;
      Y2.splice(a, 0, e), a === 0 && q8(e);
    }
  };
  var G8 = r.version;
  if (G8 !== "19.2.0")
    throw Error(
      o(
        527,
        G8,
        "19.2.0"
      )
    );
  J.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = v(t), e = e !== null ? w(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var er = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ni = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ni.isDisabled && ni.supportsFiber)
      try {
        m2 = ni.inject(
          er
        ), wt = ni;
      } catch {
      }
  }
  return x0.createRoot = function(e, t) {
    if (!f(e)) throw Error(o(299));
    var a = !1, n = "", i = J6, s = W6, d = I6;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = B8(
      e,
      1,
      !1,
      null,
      null,
      a,
      n,
      null,
      i,
      s,
      d,
      Q8
    ), e[ct] = t.current, os(e), new Ds(t);
  }, x0.hydrateRoot = function(e, t, a) {
    if (!f(e)) throw Error(o(299));
    var n = !1, i = "", s = J6, d = W6, m = I6, x = null;
    return a != null && (a.unstable_strictMode === !0 && (n = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (s = a.onUncaughtError), a.onCaughtError !== void 0 && (d = a.onCaughtError), a.onRecoverableError !== void 0 && (m = a.onRecoverableError), a.formState !== void 0 && (x = a.formState)), t = B8(
      e,
      1,
      !0,
      t,
      a ?? null,
      n,
      i,
      x,
      s,
      d,
      m,
      Q8
    ), t.context = T8(null), a = t.current, n = u1(), n = Lt(n), i = M2(n), i.callback = null, B2(a, i, n), a = n, t.current.lanes = a, e3(t, a), N1(t), e[ct] = t.current, os(e), new ai(t);
  }, x0.version = "19.2.0", x0;
}
var P8;
function dr() {
  if (P8) return Bs.exports;
  P8 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return c(), Bs.exports = ur(), Bs.exports;
}
var fr = dr();
const va = { v: "vehicle", m: "map", s: "media" }, hr = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, j9 = {}, D9 = {}, Ks = [0, 637, 1283, 1920], mr = [0, 628, 1274, 1920], k9 = (c) => hr[c] ?? c, e9 = (c, r, u, o) => ({ x: c, y: 0, width: r, height: 980, opacity: u, radius: o });
for (const c of Object.keys(va)) for (const r of Object.keys(va)) for (const u of Object.keys(va)) {
  if (c === u && c !== r) continue;
  const o = c + r + u, f = k9(o), h = c === u, p = {};
  for (const [_, D] of Object.entries(va)) {
    const G = o.indexOf(_), W = o.split(_).length - 1;
    p[D] = G < 0 ? e9(_ === "m" ? -646 : 1938, 628, 0, h ? 0 : 24) : e9(G * 646, mr[W], 1, h ? 0 : 24);
  }
  const y = p.vehicle, g = +(y.opacity === 1 && y.width === 628), v = +(f === "single"), w = +(f === "map");
  let b = Ks[1];
  h ? b = f === "map" ? 1920 : 0 : c === r && (b = Ks[2]), j9[f] = o, D9[f] = {
    panes: p,
    split: { position: b, second: r !== u && c !== r ? 1283 : 1920 },
    weights: { single: v, dual: 1 - g - v - w, triple: g, map: w },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: y.width }
  };
}
const Nt = Object.freeze(D9);
function M9(c, r = "main") {
  const u = j9[c], o = [...new Set(u)], [f, h, p] = o;
  let y, g, v;
  if (p)
    y = o, r === "second" ? (v = 2, g = [p + p + p, h + p + p, u, f + h + h]) : (v = 1, g = [h + h + p, u, f + f + h, f + f + f]);
  else if (r === "left" || r === "right" || !h) {
    const b = r === "left" || r === "main" && Nt[c].split.position === 0, _ = h ? Object.keys(va).find((D) => !o.includes(D)) : f === "m" ? b ? "s" : "v" : "m";
    v = b ? 0 : 3, y = b ? [_, ...o] : [...o, _], b ? g = [u, _ + f + (h ?? f), _ + _ + f, _.repeat(3)] : g = [_.repeat(3), (h ?? f) + _ + _, f + (h ?? f) + _, u];
  } else
    v = u[0] === u[1] ? 2 : 1, y = o, g = [h + h + h, f + h + h, f + f + h, f + f + f];
  return { frames: g.map((b, _) => {
    const D = k9(b), G = Nt[D], W = { ...G.panes };
    for (const Y of y) {
      if (b.includes(Y)) continue;
      const H = va[Y], N = y.indexOf(Y) < y.indexOf(b[0]);
      W[H] = { ...W[H], x: N ? -646 : 1938 };
    }
    return { mode: D, position: Ks[_], layout: { ...G, panes: W } };
  }), start: v, fromThreePanes: o.length === 3 };
}
function pr(c, r, u = 0, o = c.frames[c.start].position) {
  const f = (y) => c.frames.reduce((g, v) => Math.abs(y - v.position) < Math.abs(y - g.position) ? v : g), h = f(r), p = Math.abs(r - h.position) < 96 ? h : f(r + Math.max(-240, Math.min(240, u * 0.16)));
  return c.fromThreePanes && p === c.frames[c.start] && o - r >= 64 ? c.frames[c.start - 1] : p;
}
const X2 = (c) => JSON.parse(JSON.stringify(c)), fa = (c) => Math.max(0, Math.min(1, c));
function B9(c, r, u = []) {
  for (const [o, f] of Object.entries(c))
    typeof f == "number" ? r([...u, o], f) : B9(f, r, [...u, o]);
}
function _t(c, r) {
  return r.reduce((u, o) => u[o], c);
}
function D1(c, r, u) {
  const o = r.slice(0, -1).reduce((f, h) => f[h], c);
  o[r[r.length - 1]] = u;
}
function t9(c, r) {
  const u = r <= 637 ? 0 : r <= 1283 ? 1 : 2, o = c.frames[u], f = c.frames[u + 1];
  return { from: o.layout, to: f.layout, t: fa((r - o.position) / (f.position - o.position)) };
}
function s4(c, r, u, o, f = 13) {
  const h = c - u, p = r + f * h, y = Math.exp(-f * o);
  return {
    position: u + (h + p * o) * y,
    velocity: (r - f * p * o) * y
  };
}
function gr({
  onFrame: c = () => {
  },
  initialMode: r = "single",
  reducedMotion: u = !1,
  continuous: o = !1,
  frequency: f = 12,
  requestFrame: h = (g) => requestAnimationFrame(g),
  cancelFrame: p = (g) => cancelAnimationFrame(g),
  now: y = () => performance.now()
} = {}) {
  if (!Nt[r]) throw new RangeError(`Unknown HMI layout: ${r}`);
  let g = r, v = Nt[g], w = X2(Nt[g]);
  const b = X2(w), _ = [];
  B9(b, (U) => {
    _.push(U), D1(b, U, 0);
  });
  let D = null, G = null, W = !1, Y = !1, H = !0, N = !1, ae = y(), ne = 0, $ = null;
  function pe() {
    const U = X2(w);
    for (const P of Object.values(U.panes))
      P.opacity = fa(P.opacity), P.width = Math.max(1, P.width), P.radius = Math.max(0, P.radius);
    U.split.position = Math.max(0, Math.min(1920, U.split.position));
    for (const P of Object.keys(U.weights)) U.weights[P] = fa(U.weights[P]);
    const k = Object.values(U.weights).reduce((P, K) => P + K, 0) || 1;
    for (const P of Object.keys(U.weights)) U.weights[P] /= k;
    U.camera.topWeight = fa(U.camera.topWeight);
    const O = fa((U.camera.topWeight - 0.28) / 0.72);
    return U.camera.topWeight = O * O * (3 - 2 * O), U.camera.homeWeight = 1 - U.camera.topWeight, { ...U, mode: g, settled: H, time: ae, delta: ne, dragging: !!$, grab: $ && { handle: $.handle, position: $.previous } };
  }
  function ee() {
    !W && !Y && D === null && (!H && !$ || o || N) && (D = h(j));
  }
  function j(U) {
    if (D = null, W || Y) return;
    if (N = !1, ae = U, ne = G === null ? 0 : Math.max(0, Math.min(64, U - G)), G = U, $) {
      c(pe()), ee();
      return;
    }
    const k = v;
    let O = 0, P = 0;
    for (const K of _) {
      const ce = u ? { position: _t(k, K), velocity: 0 } : s4(_t(w, K), _t(b, K), _t(k, K), ne / 1e3, f);
      D1(w, K, ce.position), D1(b, K, ce.velocity), O = Math.max(O, Math.abs(ce.position - _t(k, K))), P = Math.max(P, Math.abs(ce.velocity));
    }
    H = O < 0.18 && P < 2, H && (v = Nt[g], w = X2(v), _.forEach((K) => D1(b, K, 0))), c(pe()), ee();
  }
  const I = {
    setMode(U, k = Nt[U]) {
      if (!W) {
        if (!Nt[U]) throw new RangeError(`Unknown HMI layout: ${U}`);
        U === g && !$ && H || ($ = null, g = U, v = k, H = !1, D === null && (G = y()), u && (v = Nt[g], w = X2(v), _.forEach((O) => D1(b, O, 0)), H = !0), c(pe()), ee());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(U, k = y(), O = "main", P) {
      if (W || $ || !Number.isFinite(U)) return !1;
      const K = M9(g, O);
      let ce = K.frames[K.start].position;
      O === "main" && (ce = w.split.position), O === "second" && (ce = w.split.second), ce = Math.max(0, Math.min(1920, P ?? ce));
      const { from: B, to: J, t: te } = t9(K, ce), fe = X2(B);
      for (const he of _) D1(fe, he, _t(B, he) + (_t(J, he) - _t(B, he)) * te);
      $ = { pointerX: U, base: ce, previous: ce, timestamp: k, velocity: 0, handle: O, track: K, startMode: g, start: X2(w), pathStart: fe };
      for (const he of Object.keys(w.panes))
        w.panes[he].opacity === 0 && fe.panes[he].opacity === 0 && ($.start.panes[he] = { ...fe.panes[he] });
      return _.forEach((he) => D1(b, he, 0)), H = !1, D !== null && p(D), D = null, G = k, c(pe()), ee(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(U, k = y()) {
      if (!$ || W || !Number.isFinite(U)) return;
      const O = Math.max(0, Math.min(1920, $.base + U - $.pointerX));
      if (O === $.previous) return;
      const P = Math.max(1, k - $.timestamp), K = (O - $.previous) / P * 1e3, ce = 1 - Math.exp(-P / 40);
      $.velocity += (K - $.velocity) * ce, $.velocity = Math.max(-4500, Math.min(4500, $.velocity));
      const { from: B, to: J, t: te } = t9($.track, O), fe = O >= $.base ? 1920 - $.base : $.base, he = 1 - fa(Math.abs(O - $.base) / Math.max(1, fe));
      for (const A of _) {
        const Q = _t(B, A), le = Q + (_t(J, A) - Q) * te + (_t($.start, A) - _t($.pathStart, A)) * he, ie = _t(w, A);
        D1(w, A, le);
        const me = O - $.previous, ye = Math.abs(me) > 1e-3 ? (le - ie) / me : 0;
        D1(b, A, ye * $.velocity);
      }
      if ($.handle === "main" || $.handle === "second") {
        const A = $.handle === "main" ? "position" : "second";
        w.split[A] = O, b.split[A] = $.velocity;
      }
      $.previous = O, $.timestamp = k, ae = k, ne = P, u ? c(pe()) : (N = !0, ee());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: U = !1 } = {}) {
      if (!$ || W) return g;
      const k = Math.max(0, y() - $.timestamp), O = $.velocity * Math.exp(-k / 80), P = U ? $.track.frames[$.track.start] : pr($.track, $.previous, O, $.base), K = P.mode, ce = Math.exp(-k / 80);
      for (const B of _) {
        const J = _t(P.layout, B) - _t(w, B), te = Math.sign(J), fe = _t(b, B) * ce * te, he = Math.min(Math.max(0, fe), f * Math.abs(J));
        D1(b, B, te * he);
      }
      return G = y(), $ = null, I.setMode(K, P.layout), K;
    },
    getSnapshot: pe,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      W || (N = !0, ee());
    },
    setReducedMotion(U) {
      W || (u = !!U, u && !H && !$ && (v = Nt[g], w = X2(v), _.forEach((k) => D1(b, k, 0)), H = !0, c(pe())), ee());
    },
    setContinuous(U) {
      o = !!U, ee();
    },
    pause() {
      Y = !0, D !== null && p(D), D = null, G = null;
    },
    resume() {
      W || (Y = !1, G = y(), ee());
    },
    dispose() {
      W = !0, $ = null, D !== null && p(D), D = null;
    }
  };
  return c(pe()), ee(), I;
}
const vr = 1080, Ns = (c) => Math.max(0, Math.min(1, c));
function yr({
  onFrame: c = () => {
  },
  reducedMotion: r = !1,
  requestFrame: u = (p) => requestAnimationFrame(p),
  cancelFrame: o = (p) => cancelAnimationFrame(p),
  now: f = () => performance.now(),
  initialOpen: h = !1
} = {}) {
  let p = h ? 1 : 0, y = p, g = 0, v = !1, w = !0, b = !1, _ = !1, D = null, G = f(), W = 0, Y = p, H = y, N = 0, ae = 0;
  const ne = () => ({ progress: Ns(p), target: y, dragging: v, settled: w }), $ = () => c(ne()), pe = () => {
    D !== null && o(D), D = null;
  }, ee = () => {
    !b && !_ && !v && !w && D === null && (D = u(j));
  };
  function j(U) {
    if (D = null, b || _ || v) return;
    const k = s4(p, g, y, Math.min(64, Math.max(0, U - G)) / 1e3, 17);
    G = U, p = Ns(k.position), g = k.velocity, (p === 0 && g < 0 || p === 1 && g > 0) && (g = 0), w = Math.abs(p - y) < 15e-5 && Math.abs(g) < 2e-3, w && (p = y, g = 0), $(), ee();
  }
  function I(U, k = !1) {
    y = U, v = !1, k || (g = 0), w = r || Math.abs(p - y) < 15e-5 && Math.abs(g) < 2e-3, w && (p = y, g = 0), G = f(), $(), ee();
  }
  return {
    getSnapshot: ne,
    setOpen(U) {
      b || I(U ? 1 : 0, !0);
    },
    begin(U, k = f()) {
      b || (pe(), v = !0, w = !1, W = N = U, ae = k, Y = p, H = y, g = 0, $());
    },
    move(U, k = f()) {
      if (!v || b) return;
      const O = Ns(Y + (U - W) / vr);
      if (O === p) return;
      const P = Math.max(1, k - ae), K = (O - p) / (P / 1e3);
      g += (K - g) * (1 - Math.exp(-P / 40)), p = O, N = U, ae = k, $();
    },
    release(U = f()) {
      if (!v || b) return y === 1;
      g *= Math.exp(-Math.max(0, U - ae) / 80), g = Math.max(-3, Math.min(3, g));
      const k = Math.abs(N - W), O = p + g * 0.18, P = k <= 24 ? H : Math.abs(g) > 0.65 ? +(g > 0) : +(O > (H ? 0.65 : 0.35));
      return I(P, !0), P === 1;
    },
    cancel() {
      v && !b && I(H);
    },
    setReducedMotion(U) {
      r = !!U, r && !v && I(y);
    },
    pause() {
      _ = !0, pe();
    },
    resume() {
      _ = !1, G = f(), ee();
    },
    dispose() {
      b = !0, pe();
    }
  };
}
const Cr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, br = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, xr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, wr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>23457955-75C9-55AB-AE4B-7803681FC95B</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, Ar = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>F016533D-638E-5FE8-8E3B-969778BE20B9</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, Lr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Sr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Er = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, jr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Dr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, kr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Mr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Br = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Tr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4F5FD3D2-75E1-52E9-B901-FE4E880AAEDC</title>
    <g id="weather-asset-air" stroke="none" fill="none" fill-rule="nonzero">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M23.9620911,11.9389764 C23.1504002,11.9389764 22.4923977,11.2810642 22.4923977,10.4694883 C22.4923977,9.65791223 23.1504002,9 23.9620911,9 C24.773782,9 25.4317845,9.65791223 25.4317845,10.4694883 C25.4317845,11.2810642 24.773782,11.9389764 23.9620911,11.9389764 Z M23.9620911,18.5516735 C22.9474788,18.5516735 22.1249735,17.7292827 22.1249735,16.7148129 C22.1249735,15.7003436 22.9474788,14.8779529 23.9620911,14.8779529 C24.9767034,14.8779529 25.7992087,15.7003436 25.7992087,16.7148129 C25.7992087,17.7292827 24.9767034,18.5516735 23.9620911,18.5516735 Z M23.9620911,25.8991148 C22.7445575,25.8991148 21.7575505,24.9122458 21.7575505,23.6948825 C21.7575505,22.4775181 22.7445575,21.4906502 23.9620911,21.4906502 C25.1796247,21.4906502 26.1666318,22.4775181 26.1666318,23.6948825 C26.1666318,24.9122458 25.1796247,25.8991148 23.9620911,25.8991148 Z M23.9620911,32.5118116 C22.9474788,32.5118116 22.1249735,31.6894224 22.1249735,30.6749521 C22.1249735,29.6604817 22.9474788,28.8380904 23.9620911,28.8380904 C24.9767034,28.8380904 25.7992087,29.6604817 25.7992087,30.6749521 C25.7992087,31.6894224 24.9767034,32.5118116 23.9620911,32.5118116 Z M23.9620911,38.389765 C23.1504002,38.389765 22.4923977,37.7318524 22.4923977,36.9202761 C22.4923977,36.1086998 23.1504002,35.4507872 23.9620911,35.4507872 C24.773782,35.4507872 25.4317845,36.1086998 25.4317845,36.9202761 C25.4317845,37.7318524 24.773782,38.389765 23.9620911,38.389765 Z M17.3484692,14.143209 C16.5367798,14.143209 15.8787752,13.4852965 15.8787752,12.6737206 C15.8787752,11.8621448 16.5367798,11.2042323 17.3484692,11.2042323 C18.1601586,11.2042323 18.8181626,11.8621448 18.8181626,12.6737206 C18.8181626,13.4852965 18.1601586,14.143209 17.3484692,14.143209 Z M17.3484692,21.4906502 C16.3338575,21.4906502 15.5113516,20.6682589 15.5113516,19.6537896 C15.5113516,18.6393203 16.3338575,17.8169291 17.3484692,17.8169291 C18.3630804,17.8169291 19.1855868,18.6393203 19.1855868,19.6537896 C19.1855868,20.6682589 18.3630804,21.4906502 17.3484692,21.4906502 Z M17.3484692,28.8380904 C16.3338575,28.8380904 15.5113516,28.0157012 15.5113516,27.0012309 C15.5113516,25.9867606 16.3338575,25.1643703 17.3484692,25.1643703 C18.3630804,25.1643703 19.1855868,25.9867606 19.1855868,27.0012309 C19.1855868,28.0157012 18.3630804,28.8380904 17.3484692,28.8380904 Z M17.3484692,36.1855327 C16.5367798,36.1855327 15.8787752,35.5276201 15.8787752,34.7160438 C15.8787752,33.9044675 16.5367798,33.2465549 17.3484692,33.2465549 C18.1601586,33.2465549 18.8181626,33.9044675 18.8181626,34.7160438 C18.8181626,35.5276201 18.1601586,36.1855327 17.3484692,36.1855327 Z M30.5757141,14.143209 C29.7640221,14.143209 29.1060197,13.4852965 29.1060197,12.6737206 C29.1060197,11.8621448 29.7640221,11.2042323 30.5757141,11.2042323 C31.387404,11.2042323 32.0454064,11.8621448 32.0454064,12.6737206 C32.0454064,13.4852965 31.387404,14.143209 30.5757141,14.143209 Z M30.5757141,21.4906502 C29.5611019,21.4906502 28.7385955,20.6682589 28.7385955,19.6537896 C28.7385955,18.6393203 29.5611019,17.8169291 30.5757141,17.8169291 C31.5903264,17.8169291 32.4128306,18.6393203 32.4128306,19.6537896 C32.4128306,20.6682589 31.5903264,21.4906502 30.5757141,21.4906502 Z M30.5757141,28.8380904 C29.5611019,28.8380904 28.7385955,28.0157012 28.7385955,27.0012309 C28.7385955,25.9867606 29.5611019,25.1643703 30.5757141,25.1643703 C31.5903264,25.1643703 32.4128306,25.9867606 32.4128306,27.0012309 C32.4128306,28.0157012 31.5903264,28.8380904 30.5757141,28.8380904 Z M30.5757141,36.1855327 C29.7640221,36.1855327 29.1060197,35.5276201 29.1060197,34.7160438 C29.1060197,33.9044675 29.7640221,33.2465549 30.5757141,33.2465549 C31.387404,33.2465549 32.0454064,33.9044675 32.0454064,34.7160438 C32.0454064,35.5276201 31.387404,36.1855327 30.5757141,36.1855327 Z M36.4544877,17.0821852 C35.6428001,17.0821852 34.9847954,16.4242726 34.9847954,15.6126968 C34.9847954,14.801121 35.6428001,14.143209 36.4544877,14.143209 C37.2661775,14.143209 37.9241822,14.801121 37.9241822,15.6126968 C37.9241822,16.4242726 37.2661775,17.0821852 36.4544877,17.0821852 Z M36.4544877,25.1643703 C35.6428001,25.1643703 34.9847954,24.5064588 34.9847954,23.6948825 C34.9847954,22.8833051 35.6428001,22.2253936 36.4544877,22.2253936 C37.2661775,22.2253936 37.9241822,22.8833051 37.9241822,23.6948825 C37.9241822,24.5064588 37.2661775,25.1643703 36.4544877,25.1643703 Z M36.4544877,33.2465549 C35.6428001,33.2465549 34.9847954,32.5886423 34.9847954,31.7770682 C34.9847954,30.9654897 35.6428001,30.3075793 36.4544877,30.3075793 C37.2661775,30.3075793 37.9241822,30.9654897 37.9241822,31.7770682 C37.9241822,32.5886423 37.2661775,33.2465549 36.4544877,33.2465549 Z M11.4696938,17.0821852 C10.6580043,17.0821852 10,16.4242726 10,15.6126968 C10,14.801121 10.6580043,14.143209 11.4696938,14.143209 C12.2813833,14.143209 12.9393876,14.801121 12.9393876,15.6126968 C12.9393876,16.4242726 12.2813833,17.0821852 11.4696938,17.0821852 Z M11.4696938,25.1643703 C10.6580043,25.1643703 10,24.5064588 10,23.6948825 C10,22.8833051 10.6580043,22.2253936 11.4696938,22.2253936 C12.2813833,22.2253936 12.9393876,22.8833051 12.9393876,23.6948825 C12.9393876,24.5064588 12.2813833,25.1643703 11.4696938,25.1643703 Z M11.4696938,33.2465549 C10.6580043,33.2465549 10,32.5886423 10,31.7770682 C10,30.9654897 10.6580043,30.3075793 11.4696938,30.3075793 C12.2813833,30.3075793 12.9393876,30.9654897 12.9393876,31.7770682 C12.9393876,32.5886423 12.2813833,33.2465549 11.4696938,33.2465549 Z" id="形状"></path>
        </g>
    </g>
</svg>`, _r = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532FBFD7-17EE-5F41-B419-E6DCC39D9748</title>
    <g id="weather-asset-car-wash" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/洗车指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M18.5448251,11.5694012 C18.5448251,10.8936673 17.9329773,10.0372002 16.7092815,9 C15.4855862,10.0372002 14.8737385,10.8936673 14.8737385,11.5694012 C14.8737385,12.5830019 15.6955396,13.4046875 16.7092815,13.4046875 C17.7230245,13.4046875 18.5448251,12.5830019 18.5448251,11.5694012 Z M25.519889,11.5694012 C25.519889,10.8936673 24.9080415,10.0372002 23.6843465,9 C22.4606508,10.0372002 21.8488029,10.8936673 21.8488029,11.5694012 C21.8488029,12.5830019 22.6706035,13.4046875 23.6843465,13.4046875 C24.6980895,13.4046875 25.519889,12.5830019 25.519889,11.5694012 Z M32.494954,11.5694012 C32.494954,10.8936673 31.8831065,10.0372002 30.6594115,9 C29.435715,10.0372002 28.8238668,10.8936673 28.8238668,11.5694012 C28.8238668,12.5830019 29.6456685,13.4046875 30.6594115,13.4046875 C31.6731545,13.4046875 32.494954,12.5830019 32.494954,11.5694012 Z M25.9154511,34.6940134 L27.9705435,37.262516 C28.5583957,37.9972285 29.3228317,38.3645848 30.2638515,38.3645848 L33.9633893,38.3645848 C35.9213016,38.3645848 36.9002577,37.3857649 36.9002577,35.428125 L36.9002577,26.6996542 C37.0592557,26.6471786 37.2180824,26.5937317 37.3767375,26.5393137 C37.9701479,26.3357775 38.368693,25.7777905 38.368693,25.1505267 C38.368693,24.3396458 37.7112515,23.6822974 36.9002577,23.6822974 C36.7381343,23.6822974 36.5771309,23.7091406 36.4237778,23.7617403 C36.2918706,23.8069838 36.1598387,23.8515045 36.0276821,23.8953025 L33.7073161,17.3218488 C33.1310172,15.6892275 31.9770843,14.8729169 30.2455172,14.8729169 L17.1231752,14.8729169 C15.39161,14.8729169 14.2376772,15.6892275 13.6613768,17.3218488 L11.3410111,23.8952992 C11.208888,23.8515119 11.0768563,23.8069908 10.9449162,23.7617359 C10.7915641,23.7091368 10.6305589,23.6822924 10.4684346,23.6822924 C9.65744054,23.6822924 9,24.3396397 9,25.1505212 C9,25.7777856 9.3985458,26.3357698 9.99195309,26.5393065 C10.1506211,26.5937294 10.3094482,26.6471766 10.4684346,26.6996481 L10.4684346,35.428125 C10.4684346,37.3857649 11.447391,38.3645848 13.4053037,38.3645848 L17.1048426,38.3645848 C18.0458632,38.3645848 18.8102992,37.9972285 19.3981506,37.262516 L21.4532441,34.6940134 L25.9154511,34.6940134 Z M30.9378768,18.2991608 L33.2031627,24.7165774 C30.096403,25.4952832 26.9234646,25.8846362 23.6843476,25.8846362 C20.4452247,25.8846362 17.2722853,25.4952825 14.1655296,24.7165752 L16.4308157,18.2991608 C16.546076,17.9726369 16.7768626,17.809375 17.1231752,17.809375 L30.2455172,17.809375 C30.5918314,17.809375 30.8226179,17.9726369 30.9378768,18.2991608 Z M23.6843476,28.8210938 C20.186267,28.8210938 16.759919,28.3985565 13.4053037,27.5534819 L13.4053037,35.428125 L17.1048426,35.428125 L19.1599349,32.8596201 C19.7477864,32.1249105 20.5122227,31.7575558 21.4532441,31.7575558 L25.91545,31.7575558 C26.8564692,31.7575558 27.6209055,32.1249105 28.2087592,32.8596201 L30.2638515,35.428125 L33.9633893,35.428125 L33.9633893,27.5534819 C30.608767,28.3985572 27.1824198,28.8210938 23.6843476,28.8210938 Z" id="形状"></path>
        </g>
    </g>
</svg>`, zr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EDC8F7DA-9A03-5A5C-9200-A4DAF7482098</title>
    <g id="weather-asset-clothing" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/穿衣指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M24.2216245,13.0470871 C25.4350342,13.0470871 26.5003618,12.6500529 27.4176073,11.8559845 C28.5142673,10.906597 29.6548748,10.7537485 30.8394298,11.397439 L37.9735003,15.2741122 C39.1260254,15.9003978 39.6007233,16.8614055 39.3975941,18.1571353 L38.7606191,22.2203907 C38.5218395,23.743586 37.6318127,24.529026 36.0905386,24.5767108 L34.8561119,24.6149027 L34.8568008,32.6742173 C34.8569014,33.8302987 34.4480459,34.8169676 33.6302343,35.634224 C32.8124253,36.4514789 31.8253984,36.8597472 30.6691538,36.8590298 L17.768876,36.8509886 C16.6136493,36.8502703 15.6277464,36.4413886 14.8111672,35.6243437 C13.9945876,34.8072988 13.5863469,33.8212447 13.5864453,32.6661815 L13.5871327,24.6033751 L12.3527114,24.5651843 C10.8114411,24.5175006 9.92141401,23.7320609 9.68263024,22.2088653 L9.04565345,18.1456083 C8.84252784,16.849876 9.31722637,15.8888682 10.469749,15.2625848 L17.5957272,11.3903084 C18.7819859,10.7456922 19.923702,10.8995408 21.0208756,11.8518541 C21.9389001,12.6486761 23.0058164,13.0470871 24.2216245,13.0470871 Z M24.2216245,15.8367224 C22.3111048,15.8367224 20.6345248,15.2106351 19.1918843,13.9584605 C19.0688332,13.8516575 18.9808727,13.8126207 18.9280028,13.8413501 L11.8020243,17.7136268 L12.4390017,21.7768833 L16.3773898,21.8987307 L16.3764707,32.6664188 C16.3763918,33.5957972 16.8411062,34.0607764 17.7706139,34.0613563 L30.6708933,34.0693941 C31.0563082,34.0696349 31.3853174,33.9335455 31.6579209,33.6611255 C31.9305244,33.3887073 32.0668092,33.059817 32.0667755,32.6744546 L32.0658553,21.9102594 L36.0042453,21.7884109 L36.6412208,17.7251539 L29.5071541,13.8484804 C29.4544245,13.8198277 29.3666637,13.8586523 29.2438717,13.9649541 C27.8024607,15.2127997 26.1283783,15.8367224 24.2216245,15.8367224 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Nr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532D06BC-44A2-5FE8-A1D7-D175E2347CE7</title>
    <g id="weather-asset-cold" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/感冒指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M14,29.5552072 L14,19.2776036 C14,13.6014395 18.6020827,9 24.2790404,9 C29.9559983,9 34.5580808,13.6014395 34.5580808,19.2776036 L34.5580808,29.5552072 C34.5580808,35.231371 29.9559983,39.8328098 24.2790404,39.8328098 C18.6020827,39.8328098 14,35.231371 14,29.5552072 Z M31.6212124,19.2776036 L31.6212124,22.9481827 L16.9368689,22.9481827 L16.9368689,19.2776036 C16.9368689,17.250402 17.653693,15.5200775 19.087341,14.0866299 C20.5209891,12.6531822 22.2515556,11.9364581 24.2790404,11.9364581 C26.3065249,11.9364581 28.0370913,12.653182 29.4707398,14.0866299 C30.9043882,15.5200782 31.6212124,17.2504028 31.6212124,19.2776036 Z M25.0118247,15.3000266 C25.0118247,15.8415202 24.6209222,16.291726 24.1058773,16.3839233 L24.1061504,16.3855701 C22.8460375,16.5943192 21.8209949,17.5100312 21.4701246,18.7343801 C21.36697,19.2355708 20.9232117,19.6124342 20.3914188,19.6124342 C19.7831725,19.6124342 19.2900926,19.1194236 19.2900926,18.5112623 C19.2900926,18.4141258 19.3026711,18.3199266 19.3262894,18.2302053 L19.3245091,18.2297318 C19.3328743,18.1982785 19.3415146,18.1669121 19.350428,18.1356394 C19.6241361,17.1749732 20.1468094,16.3278995 20.8422527,15.6636325 C20.8743392,15.6329858 20.9068003,15.6027184 20.9396308,15.5728414 L20.9431495,15.5696425 L20.9464133,15.5666792 C21.6941971,14.8884323 22.6282498,14.4154227 23.6604163,14.2277351 C23.7402459,14.2088448 23.8239142,14.1988547 23.9104987,14.1988547 C24.5187445,14.1988547 25.0118247,14.6918654 25.0118247,15.3000266 Z M16.9368689,29.5552072 C16.9368689,31.5824081 17.653693,33.3127325 19.087341,34.7461804 C20.5209898,36.1796283 22.2515563,36.8963522 24.2790404,36.8963522 C26.3065249,36.8963522 28.0370913,36.1796283 29.4707398,34.7461804 C30.9043882,33.3127325 31.6212124,31.5824081 31.6212124,29.5552072 L31.6212124,25.8846408 L16.9368689,25.8846408 L16.9368689,29.5552072 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Rr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14E2F1AA-77B0-5C1D-ACDC-1BD8E97F7674</title>
    <g id="weather-asset-daily" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/15天天气" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M16.3694521,15.8947369 L16.3694521,17.3684212 C16.3694521,18.1823144 17.029335,18.842105 17.8433421,18.842105 C18.6573492,18.842105 19.3172332,18.1823144 19.3172332,17.3684212 L19.3172332,15.8947369 L28.1605752,15.8947369 L28.1605752,17.3684212 C28.1605752,18.1823144 28.8204566,18.842105 29.6344663,18.842105 C30.4484716,18.842105 31.1083552,18.1823144 31.1083552,17.3684212 L31.1083552,15.8947369 L34.0561373,15.8947369 C35.0387299,15.8947369 35.5300262,16.385965 35.5300262,17.3684212 L35.5300262,20.3157899 L11.9477807,20.3157899 L11.9477807,17.3684212 C11.9477807,16.385965 12.4390775,15.8947369 13.421671,15.8947369 L16.3694521,15.8947369 Z M16.3694521,12.9473684 L13.421671,12.9473684 C12.2006603,12.9473684 11.1584625,13.3790005 10.2950775,14.2422648 C9.4316925,15.1055292 9,16.1475813 9,17.3684212 L9,33.5789475 C9,34.7997865 9.4316925,35.8418374 10.2950775,36.7051002 C11.1584634,37.5683667 12.2006612,38 13.421671,38 L34.0561373,38 C35.2771442,38 36.3193409,37.5683667 37.1827275,36.7051002 C38.0461147,35.8418389 38.4778084,34.799788 38.4778084,33.5789475 L38.4778084,17.3684212 C38.4778084,16.1475817 38.0461147,15.1055296 37.1827275,14.2422648 C36.3193409,13.3790005 35.2771442,12.9473684 34.0561373,12.9473684 L31.1083552,12.9473684 L31.1083552,11.4736842 C31.1083552,10.6597908 30.4484716,10 29.6344663,10 C28.8204566,10 28.1605752,10.6597908 28.1605752,11.4736842 L28.1605752,12.9473684 L19.3172332,12.9473684 L19.3172332,11.4736842 C19.3172332,10.6597908 18.6573492,10 17.8433421,10 C17.029335,10 16.3694521,10.6597908 16.3694521,11.4736842 L16.3694521,12.9473684 Z M11.9477807,23.2631575 L11.9477807,33.5789475 C11.9477807,34.5614041 12.4390775,35.0526324 13.421671,35.0526324 L34.0561373,35.0526324 C35.0387299,35.0526324 35.5300262,34.5614041 35.5300262,33.5789475 L35.5300262,23.2631575 L11.9477807,23.2631575 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Or = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Ur = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E870B9A-AA6F-5494-9A64-8EF947164A0E</title>
    <g id="weather-asset-exercise" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/运动指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M35.1249141,14.4437492 C34.7999981,14.0412047 34.4523866,13.6541769 34.0829749,13.2848183 C31.2122902,10.4145333 27.2811871,8.8605917 23.2344541,9.00984184 C23.1176569,9.01369866 23.0016652,9.00437053 22.8847788,9.01109755 C19.2678273,9.20340063 15.8618645,10.7202987 13.2969863,13.2848183 C10.7321082,15.8493385 9.21499779,19.2548243 9.02410311,22.8640935 C8.99414126,23.3846758 8.99225743,23.9040022 9.01764427,24.4200086 C9.17005501,27.516859 10.3051965,30.4934329 12.2550491,32.908974 C12.579965,33.3115167 12.9275765,33.6985445 13.2969863,34.0679045 C16.054194,36.8247263 19.7931465,38.3645852 23.6598385,38.3645852 L23.6626199,38.3645852 L23.6641469,38.3645852 C23.6884559,38.3645852 23.7129461,38.3625227 23.7372568,38.3624346 C23.989869,38.3612685 24.2425716,38.3559757 24.4951838,38.3416247 C28.1121347,38.1493215 31.5180997,36.6324231 34.0829749,34.0679045 C36.6478562,31.5033837 38.164963,28.0978957 38.355858,24.4886243 C38.3858212,23.968042 38.3877078,23.4487161 38.3623173,22.9327103 C38.2099053,19.8358593 37.0746756,16.8592871 35.1249141,14.4437492 Z M24.673429,11.9746644 C24.8304153,11.9876698 24.9866841,12.0059671 25.1426841,12.0251616 C25.3531327,12.051083 25.5625977,12.0816686 25.7708061,12.1188915 C25.9288673,12.1472345 26.0862121,12.1787169 26.2427496,12.2134281 C26.4461139,12.2584548 26.6476824,12.3097592 26.8480874,12.3655487 C27.0034569,12.4087809 27.1583793,12.4531795 27.3116883,12.5026901 C27.5096687,12.5666416 27.7046899,12.6384864 27.8989037,12.7128427 C28.0486229,12.7701565 28.1985228,12.8266634 28.3458196,12.890077 C28.539496,12.973492 28.7289549,13.0664145 28.9180559,13.1602339 C29.0588934,13.2301052 29.2009898,13.2971963 29.339046,13.3727184 C29.5320043,13.4783771 29.7188619,13.5950687 29.9059887,13.7115807 C30.0319375,13.789973 30.1604864,13.8637908 30.2835635,13.9470264 C30.4864762,14.0843468 30.6810518,14.234674 30.8756231,14.3849108 C30.9746587,14.4613299 31.0778199,14.5315595 31.1746138,14.6113873 C31.4614921,14.8479983 31.7393154,15.0975261 32.0046644,15.3628396 C32.2818571,15.640172 32.5406566,15.9321246 32.7866345,16.2329576 C32.8636006,16.3271359 32.9325871,16.4267848 33.0064129,16.5230261 C33.1691409,16.7350617 33.3280083,16.9494296 33.4753073,17.1712419 C33.5538892,17.2896377 33.6263751,17.4114416 33.7005604,17.5323487 C33.8291055,17.7421417 33.9525438,17.9544466 34.0674578,18.1714149 C34.1360847,18.3009319 34.2018377,18.4318844 34.2655285,18.5638246 C34.3723698,18.785278 34.4709561,19.0102292 34.5637125,19.2377809 C34.6166373,19.3676586 34.6704635,19.4969962 34.718723,19.6286661 C34.8102234,19.8786431 34.889526,20.1327446 34.9638898,20.3885512 C34.9967225,20.501565 35.0345795,20.6129645 35.0640933,20.7270542 C35.1583773,21.0920183 35.2382108,21.4612864 35.2970618,21.8350396 C35.2979588,21.8407805 35.2995717,21.8464306 35.3004665,21.8521716 C35.3560868,22.2093306 35.3886486,22.5707969 35.4110743,22.9335163 C32.5780643,22.7566411 29.8784495,21.5518776 27.8466051,19.5203168 C25.8161962,17.490193 24.6118015,14.7932855 24.4335547,11.9628244 C24.5133931,11.9677578 24.5937695,11.9681162 24.673429,11.9746644 Z M22.0330193,35.3055843 C21.8328842,35.2773309 21.6354423,35.2378682 21.4373716,35.19939 C21.2192942,35.1570543 21.0006805,35.1168709 20.7858338,35.0623381 C20.6014884,35.0154255 20.4208202,34.9562298 20.239075,34.9005298 C20.0567924,34.8446486 19.87442,34.7894898 19.6951863,34.7248213 C19.5154163,34.6600619 19.3389647,34.5871412 19.1626016,34.5135923 C18.9837281,34.4388756 18.8061988,34.3613822 18.6310929,34.2778732 C18.464867,34.1987667 18.3004363,34.1158881 18.1379781,34.0289748 C17.9542599,33.9304931 17.7741303,33.8253703 17.5956147,33.7170255 C17.4501119,33.6288557 17.3042496,33.5414932 17.1624247,33.4468673 C16.9604052,33.3118757 16.7651153,33.166124 16.5710809,33.0183099 C16.4608316,32.934356 16.3473537,32.8554262 16.2398858,32.7674376 C15.9412541,32.522662 15.650965,32.2655097 15.3752981,31.9898809 C15.0978372,31.7123674 14.8389452,31.4201461 14.5928815,31.1191369 C14.5165414,31.0257652 14.4483648,30.9271905 14.3750745,30.8317586 C14.2118989,30.6190953 14.052402,30.4038294 13.9046559,30.1813905 C13.8261629,30.063172 13.7536802,29.9415492 13.679673,29.8207325 C13.550855,29.6104885 13.4270602,29.3976441 13.3119671,29.1802276 C13.2437906,29.0513376 13.1783051,28.9212815 13.1149727,28.7901523 C13.0078632,28.5681588 12.9090073,28.3425788 12.8160718,28.1144881 C12.7632346,27.9848819 12.7094111,27.8556324 12.6612388,27.7242323 C12.5694696,27.4733595 12.4899002,27.2182697 12.4153542,26.9615689 C12.3828806,26.8497185 12.3452936,26.7394851 12.3161391,26.6266519 C12.2216788,26.2612385 12.1417505,25.8916108 12.0829034,25.5174987 C12.0820064,25.511848 12.0803916,25.5062871 12.0794944,25.5005473 C12.0238767,25.1433877 11.9914031,24.7819209 11.9689767,24.419202 C14.8019864,24.5960783 17.5015125,25.8008423 19.5333575,27.8324026 C21.5659184,29.8646814 22.7711219,32.5650004 22.9473935,35.3988678 C22.640508,35.3802107 22.3357782,35.3481011 22.0330193,35.3055843 Z M32.0046644,31.9898809 C30.3219562,33.6711881 28.1841714,34.7785452 25.8714546,35.2110492 C25.6500617,31.6689581 24.1515194,28.2938762 21.6116686,25.7543801 C19.0714603,23.2145266 15.7016485,21.7015759 12.1549376,21.4890013 C12.5871413,19.1814548 13.6942948,17.0447745 15.3752981,15.3628396 C17.0580058,13.681533 19.1958837,12.5741762 21.5085068,12.1416736 C21.7299031,15.6837635 23.2284431,19.0588432 25.7682934,21.5983377 C28.308771,24.138461 31.6848631,25.6288096 35.2277162,25.8499937 C34.7974855,28.1628334 33.688986,30.3046271 32.0046644,31.9898809 Z" id="形状"></path>
        </g>
    </g>
</svg>`, qr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>5C4308C0-431E-51E5-824A-67A140953705</title>
    <g id="weather-asset-hourly" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/24小时" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M38.3967371,23.6963125 C38.3967371,31.8128628 31.8160544,38.392625 23.6983686,38.392625 C15.5806836,38.392625 9,31.8128628 9,23.6963125 C9,15.579763 15.5806836,9 23.6983686,9 C31.8160544,9 38.3967371,15.579763 38.3967371,23.6963125 Z M35.4570621,23.6963125 C35.4570621,17.2030727 30.1925157,11.9392624 23.6983686,11.9392624 C17.2042203,11.9392624 11.9396736,17.2030727 11.9396736,23.6963125 C11.9396736,30.1895512 17.2042203,35.4533612 23.6983686,35.4533612 C30.1925157,35.4533612 35.4570621,30.1895512 35.4570621,23.6963125 Z M22.228531,16.3481563 L22.228531,23.676208 C22.2233267,24.0589925 22.3667824,24.4434216 22.6588993,24.7354975 L27.8555579,29.9314304 C28.4295648,30.5053559 29.3602151,30.5053559 29.934222,29.9314304 C30.5082278,29.3575037 30.5082278,28.4269836 29.934222,27.8530548 L25.168205,23.0877077 L25.168205,16.3481563 C25.168205,15.5365014 24.5101363,14.8785249 23.6983686,14.8785249 C22.8865987,14.8785249 22.228531,15.5365014 22.228531,16.3481563 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Hr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C0FCF94A-447F-52F4-BA8C-00CEA6F9744F</title>
    <g id="weather-asset-lifestyle" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/生活指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.8558474,19.5604939 C38.5225483,20.0272199 38.684592,20.9459781 38.2177742,21.6125694 C37.7738045,22.2465346 36.9209277,22.4240848 36.265009,22.0384002 L36.265009,25.4771785 C36.265009,26.2907322 35.605402,26.9502448 34.7917378,26.9502448 C33.9780713,26.9502448 33.3184643,26.2907322 33.3184643,25.4771785 L33.3184643,19.9812041 L23.7429725,13.2773125 L14.1659198,19.9828341 L14.1659198,35.0538675 L19.3230938,35.0538675 C20.13676,35.0538675 20.7963659,35.7133822 20.7963659,36.5269326 C20.7963659,37.3404852 20.13676,38 19.3230938,38 L14.1659198,38 C12.5385877,38 11.2193742,36.6576725 11.2193742,35.0305695 L11.2193742,22.0401811 C10.5634534,22.425827 9.71059508,22.2482724 9.26662914,21.6143095 C8.79982871,20.9477419 8.96182921,20.0290195 9.62847161,19.5622597 L22.7607033,10.3675273 C23.0700861,10.0946162 23.4771436,9.96823335 23.8773858,10.0067893 C24.1805024,10.033537 24.4738601,10.1535257 24.7113193,10.3586212 L37.8558474,19.5604939 Z M35.7970475,32.4486983 C36.0959808,32.1700733 36.2657294,31.7798149 36.2657294,31.371198 C36.2657294,30.5576465 35.6061224,29.8981328 34.792456,29.8981328 C34.4195979,29.8981328 34.0606026,30.0394886 33.7874048,30.2941296 L30.8451683,33.0365094 L28.6691184,30.9930647 C28.1062159,30.4644665 27.2306178,30.4601567 26.6625386,30.98319 L24.2182035,33.2337084 C23.9152692,33.5126251 23.7429117,33.9055826 23.7429117,34.3173327 C23.7429117,35.1308853 24.4025187,35.7904001 25.2161841,35.7904001 C25.5859339,35.7904001 25.9421668,35.6513831 26.2141646,35.4009548 L27.6506177,34.0784009 L29.8328079,36.1276148 C30.3982407,36.6585883 31.2785934,36.6602279 31.8459975,36.1313656 L35.7970475,32.4486983 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Zr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Qr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC5445E3-3AB3-50A2-BFEE-C7D4BFD101FA</title>
    <g id="weather-asset-pm" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M15.529436,12.8368603 C15.529436,13.8513304 14.7069307,14.6737206 13.6923185,14.6737206 C12.6777062,14.6737206 11.8552014,13.8513304 11.8552014,12.8368603 C11.8552014,11.8223906 12.6777062,11 13.6923185,11 C14.7069307,11 15.529436,11.8223906 15.529436,12.8368603 Z M29.4915272,13.2042323 C29.4915272,14.4215966 28.5045212,15.4084645 27.2869865,15.4084645 C26.0694518,15.4084645 25.0824459,14.4215966 25.0824459,13.2042323 C25.0824459,11.9868681 26.0694518,11 27.2869865,11 C28.5045212,11 29.4915272,11.9868681 29.4915272,13.2042323 Z M36.1051491,20.9190452 C36.1051491,22.3393037 34.9536426,23.4906502 33.5331843,23.4906502 C32.1127282,23.4906502 30.9612216,22.3393037 30.9612216,20.9190452 C30.9612216,19.4987875 32.1127282,18.3474413 33.5331843,18.3474413 C34.9536426,18.3474413 36.1051491,19.4987875 36.1051491,20.9190452 Z M24.3475986,20.9190452 C24.3475986,21.9335155 23.5250922,22.7559058 22.510481,22.7559058 C21.495871,22.7559058 20.6733646,21.9335155 20.6733646,20.9190452 C20.6733646,19.9045748 21.495871,19.0821852 22.510481,19.0821852 C23.5250922,19.0821852 24.3475986,19.9045748 24.3475986,20.9190452 Z M16.2642827,22.7559058 C16.2642827,23.9732691 15.2772767,24.960138 14.0597421,24.960138 C12.8422075,24.960138 11.8552014,23.9732691 11.8552014,22.7559058 C11.8552014,21.5385419 12.8422075,20.5516735 14.0597421,20.5516735 C15.2772767,20.5516735 16.2642827,21.5385419 16.2642827,22.7559058 Z M30.2263733,27.1643703 C30.2263733,28.3817336 29.2393674,29.3686037 28.0218327,29.3686037 C26.8043001,29.3686037 25.817292,28.3817336 25.817292,27.1643703 C25.817292,25.947007 26.8043001,24.960138 28.0218327,24.960138 C29.2393674,24.960138 30.2263733,25.947007 30.2263733,27.1643703 Z M24.6232555,32.6739635 C19.4550946,30.0564237 14.480735,30.2163125 9.70017672,33.1536298 C9.26508216,33.4209756 9,33.8950012 9,34.4056183 C9,35.2171923 9.65800367,35.875105 10.4696938,35.875105 C10.7413692,35.875105 11.0077492,35.7998304 11.239211,35.6576079 C15.085904,33.2939868 19.1045084,33.1733826 23.2950241,35.2957953 C29.7575035,38.5688722 34.9022088,38.1478955 38.72914,34.032865 L38.7309796,34.0308911 C38.9842869,33.7589186 39.1250898,33.4010493 39.1250898,33.029407 C39.1250898,32.217834 38.4670851,31.5599202 37.6553953,31.5599202 C37.2469138,31.5599202 36.8568897,31.7299062 36.5788255,32.02909 C33.7561412,35.0661657 29.7709512,35.2811235 24.6232555,32.6739635 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Gr = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Fr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>75168435-CE4E-5820-AB53-6D22A93FAC14</title>
    <g id="weather-asset-search" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, Yr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC4202AB-B0B1-5668-8206-239865F17FD5</title>
    <g id="weather-asset-sunrise" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日出" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.9634498,16.0167364 L21.3138288,17.6649161 C21.0382124,17.9402927 20.6645174,18.0949802 20.2748787,18.0949802 C19.4631106,18.0949802 18.8050426,17.4370036 18.8050426,16.6253488 C18.8050426,16.2353919 18.9600486,15.861422 19.235929,15.5857815 L23.3620067,11.4633075 C23.6398158,11.1676732 24.0274845,11 24.4331969,11 C24.8230484,11 25.1969318,11.1548574 25.4725847,11.4305011 L29.6294664,15.5872505 C29.9050818,15.8628553 30.0599162,16.2366375 30.0599162,16.6263805 C30.0599162,17.4380354 29.4018475,18.0960119 28.5900787,18.0960119 C28.2002284,18.0960119 27.8263449,17.9411546 27.550691,17.6655105 L25.9031237,16.0179957 L25.9031237,19.8219139 C25.9031237,20.6335687 25.245055,21.2915447 24.4332862,21.2915447 C23.6215185,21.2915447 22.9634498,20.6335687 22.9634498,19.8219139 L22.9634498,16.0167364 Z M12.3701793,22.1346463 L14.448842,24.2130185 C15.0228489,24.7869451 15.9534978,24.7869451 16.5275052,24.2130185 C17.1015121,23.639093 17.1015121,22.7085729 16.5275052,22.1346463 L14.448842,20.0562737 C13.8748351,19.4823475 12.944186,19.4823475 12.3701793,20.0562737 C11.796172,20.6302009 11.796172,21.560719 12.3701793,22.1346463 Z M33.6828118,24.2130185 L35.7614771,22.1346463 C36.335484,21.560719 36.335484,20.6302009 35.7614771,20.0562737 C35.187469,19.4823475 34.2568198,19.4823475 33.6828118,20.0562737 L31.6041488,22.1346463 C31.0301419,22.7085729 31.0301419,23.639093 31.6041488,24.2130185 C32.1781568,24.7869451 33.1088049,24.7869451 33.6828118,24.2130185 Z M31.4439623,32.8525133 C31.6683204,32.1391984 31.7824716,31.3958225 31.7824716,30.6480665 C31.7824716,26.5897902 28.4921303,23.2999091 24.4332862,23.2999091 C20.3744444,23.2999091 17.0841025,26.5897902 17.0841025,30.6480665 C17.0841025,31.3958225 17.1982536,32.1391984 17.4226115,32.8525133 L20.6145389,32.8525133 C20.2275239,32.1822755 20.0237759,31.4219882 20.0237759,30.6480665 C20.0237759,28.2130996 21.9979809,26.2391719 24.4332862,26.2391719 C26.8685938,26.2391719 28.8427966,28.2130996 28.8427966,30.6480665 C28.8427966,31.4219882 28.6390507,32.1822755 28.2520346,32.8525133 L31.4439623,32.8525133 Z M13.4095103,28.4436186 L10.4698369,28.4436186 C9.65806843,28.4436186 9,29.1015964 9,29.9132494 C9,30.7249058 9.65806843,31.3828813 10.4698369,31.3828813 L13.4095103,31.3828813 C14.2212787,31.3828813 14.8793473,30.7249058 14.8793473,29.9132494 C14.8793473,29.1015964 14.2212787,28.4436186 13.4095103,28.4436186 Z M38.3967371,28.4436186 L35.4570621,28.4436186 C34.6452955,28.4436186 33.9872268,29.1015964 33.9872268,29.9132494 C33.9872268,30.7249058 34.6452955,31.3828813 35.4570621,31.3828813 L38.3967371,31.3828813 C39.2085037,31.3828813 39.8665724,30.7249058 39.8665724,29.9132494 C39.8665724,29.1015964 39.2085037,28.4436186 38.3967371,28.4436186 Z M39.8665724,35.7917749 C39.8665724,34.9801196 39.2085037,34.322143 38.3967371,34.322143 L10.4698369,34.322143 C9.65806843,34.322143 9,34.9801196 9,35.7917749 C9,36.603429 9.65806843,37.2614068 10.4698369,37.2614068 L38.3967371,37.2614068 C39.2085037,37.2614068 39.8665724,36.603429 39.8665724,35.7917749 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Vr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4DC70388-4A3B-5838-9246-6D2002F5C17E</title>
    <g id="weather-asset-sunset" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日落" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M25.9031237,16.9842355 L27.5493461,15.3380662 C27.8249989,15.0624226 28.1988824,14.9075649 28.5887327,14.9075649 C29.4005015,14.9075649 30.0585702,15.5655414 30.0585702,16.3771962 C30.0585702,16.7669393 29.9037358,17.140722 29.6281204,17.4163262 L25.5388155,21.5055025 C25.259753,21.8230133 24.8574712,22.0050116 24.4347226,22.0050116 C24.2059958,22.0050116 23.980424,21.9516398 23.7759561,21.84914 C23.6176558,21.7702177 23.4749034,21.6633713 23.3545657,21.533742 L19.2386182,17.4179271 C18.9628388,17.1421563 18.808003,16.7683741 18.808003,16.3786316 C18.808003,15.5669767 19.466071,14.9090003 20.2778397,14.9090003 C20.6676923,14.9090003 21.0415757,15.0638575 21.3172264,15.3395011 L22.9634498,16.9856714 L22.9634498,12.4696313 C22.9634498,11.6579764 23.6215185,11 24.4332862,11 C25.245055,11 25.9031237,11.6579764 25.9031237,12.4696313 L25.9031237,16.9842355 Z M12.4962691,22.8653366 L14.5749318,24.9437078 C15.1489387,25.5176344 16.0795876,25.5176344 16.6535951,24.9437078 C17.227602,24.3697812 17.227602,23.4392621 16.6535951,22.8653366 L14.5749318,20.7869627 C14.0009249,20.2130367 13.0702757,20.2130367 12.4962691,20.7869627 C11.9222619,21.3608899 11.9222619,22.2914089 12.4962691,22.8653366 Z M36.3703048,22.8653366 L34.2916395,24.9437078 C33.7176337,25.5176344 32.7869845,25.5176344 32.2129787,24.9437078 C31.6389718,24.3697812 31.6389718,23.4392621 32.2129787,22.8653366 L34.2916395,20.7869627 C34.8656498,20.2130367 35.7962968,20.2130367 36.3703048,20.7869627 C36.9443117,21.3608899 36.9443117,22.2914089 36.3703048,22.8653366 Z M31.4439623,33.5832014 C31.6683204,32.8698865 31.7824716,32.1265129 31.7824716,31.3787546 C31.7824716,27.3204794 28.4921303,24.0305995 24.4332862,24.0305995 C20.3744444,24.0305995 17.0841025,27.3204794 17.0841025,31.3787546 C17.0841025,32.1265129 17.1982536,32.8698865 17.4226115,33.5832014 L20.6145389,33.5832014 C20.2275239,32.9129647 20.0237759,32.1526786 20.0237759,31.3787546 C20.0237759,28.94379 21.9979809,26.9698611 24.4332862,26.9698611 C26.8685938,26.9698611 28.8427966,28.94379 28.8427966,31.3787546 C28.8427966,32.1526786 28.6390507,32.9129647 28.2520346,33.5832014 L31.4439623,33.5832014 Z M10.4698369,29.1743078 L13.4095103,29.1743078 C14.2212787,29.1743078 14.8793473,29.8322845 14.8793473,30.6439398 C14.8793473,31.4555939 14.2212787,32.1135706 13.4095103,32.1135706 L10.4698369,32.1135706 C9.65806843,32.1135706 9,31.4555939 9,30.6439398 C9,29.8322845 9.65806843,29.1743078 10.4698369,29.1743078 Z M35.4570621,29.1743078 L38.3967371,29.1743078 C39.2085037,29.1743078 39.8665724,29.8322845 39.8665724,30.6439398 C39.8665724,31.4555939 39.2085037,32.1135706 38.3967371,32.1135706 L35.4570621,32.1135706 C34.6452955,32.1135706 33.9872268,31.4555939 33.9872268,30.6439398 C33.9872268,29.8322845 34.6452955,29.1743078 35.4570621,29.1743078 Z M38.3967371,35.0528333 C39.2085037,35.0528333 39.8665724,35.7108099 39.8665724,36.5224641 C39.8665724,37.3341172 39.2085037,37.9920949 38.3967371,37.9920949 L10.4698369,37.9920949 C9.65806843,37.9920949 9,37.3341172 9,36.5224641 C9,35.7108099 9.65806843,35.0528333 10.4698369,35.0528333 L38.3967371,35.0528333 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Xr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1733px" height="80px" viewBox="0 0 1733 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>76E8495A-9CFD-5B86-B2A4-BC511EE2832E</title>
    <g id="weather-asset-temperature-curve" stroke="none" fill="none" fill-opacity="0.159999996" fill-rule="evenodd">
        <path d="M1702.05444,67.2629555 C1717.87443,71.4467145 1727.46807,73.8408221 1730.83537,74.4452784 C1730.94387,74.4645092 1731.05322,74.4741246 1731.16343,74.4741246 C1731.22368,74.4741246 1731.28371,74.4712098 1731.34353,74.4653802 C1731.40335,74.4595506 1731.46271,74.4508313 1731.52162,74.4392223 C1731.5807,74.4276181 1731.63902,74.4131821 1731.69658,74.3959143 C1731.75413,74.3786513 1731.81061,74.3586375 1731.86602,74.3358731 C1731.92174,74.3131171 1731.97614,74.287719 1732.02923,74.259679 C1732.08219,74.2316383 1732.13362,74.2010942 1732.18352,74.1680468 C1732.23355,74.1350079 1732.28185,74.0996202 1732.32845,74.0618839 C1732.37492,74.0241518 1732.4194,73.9842554 1732.4619,73.9421947 C1732.50451,73.9001388 1732.54489,73.8561197 1732.58304,73.8101373 C1732.62112,73.7641597 1732.65688,73.7164428 1732.69031,73.6669867 C1732.72374,73.6175348 1732.75466,73.5665792 1732.78307,73.5141199 C1732.81136,73.4616702 1732.83698,73.4079663 1732.85994,73.3530082 C1732.88302,73.2980597 1732.90329,73.242127 1732.92074,73.1852101 C1732.93819,73.1282932 1732.95279,73.0706651 1732.96455,73.0123259 C1732.97637,72.9539952 1733,72.8952328 1733,72.8360386 L1733,72.6580266 L1733,72.5003035 C1733,72.4478351 1732.98139,72.3956624 1732.97226,72.3437856 C1732.96302,72.2919087 1732.95151,72.240526 1732.93773,72.1896373 C1732.92402,72.1387492 1732.90807,72.0885447 1732.88988,72.0390238 C1732.8717,71.9895029 1732.8514,71.9408572 1732.82899,71.8930868 C1732.80658,71.8453169 1732.78215,71.7986 1732.7557,71.7529361 C1732.72906,71.7072727 1732.70059,71.6628355 1732.67029,71.6196244 C1732.63973,71.5764139 1732.60744,71.5345914 1732.57339,71.494157 C1732.53917,71.4537227 1732.50329,71.4148311 1732.46575,71.3774823 C1732.42816,71.3401335 1732.38903,71.3044664 1732.34838,71.270481 C1732.30766,71.2364951 1732.26551,71.2043226 1732.22191,71.1739635 C1732.17832,71.1436044 1732.13356,71.1151714 1732.08764,71.0886644 C1732.0416,71.0621581 1731.99448,71.037677 1731.94629,71.0152214 C1731.89811,70.9927663 1731.84906,70.9724244 1731.79916,70.9541956 C1731.74914,70.9359675 1731.69841,70.9199148 1731.64698,70.9060377 C1731.59567,70.8921696 1731.54381,70.8805307 1731.4914,70.8711208 C1728.22292,70.2841679 1718.727,67.9115826 1703.00362,63.7533649 C1676.05525,56.6265766 1654.09019,51.1114513 1637.10846,47.2079889 C1607.05747,40.3004006 1580.27698,35.2767099 1556.76698,32.136917 C1521.1533,27.704899 1479.9456,28.393408 1433.1439,34.2024439 C1405.48343,37.6356718 1364.90131,44.7927253 1311.39751,55.6736043 C1273.25982,63.4295321 1245.52809,68.6103894 1228.20232,71.2161762 C1199.75593,75.494497 1176.11552,77.1078619 1157.28109,76.056271 C1157.26731,76.0554996 1157.25357,76.0545735 1157.23985,76.0534927 C1131.94978,74.0687319 1107.00322,69.9729208 1082.40018,63.7660592 C1067.67311,60.0507232 1047.15769,53.7845249 1020.85392,44.9674644 C989.822917,34.5658186 965.628822,27.5044931 948.27164,23.7834878 C919.463494,17.6076296 889.363167,14.8605075 857.970658,15.5421215 C845.505299,15.4707758 830.12376,16.2174593 811.82604,17.7821719 C800.621453,18.7403217 782.389337,20.599838 757.12969,23.3607207 C710.350556,28.4736879 673.310797,31.8859118 646.010411,33.5973924 C599.262223,36.5280704 554.501761,36.9691038 511.729026,34.9204927 C498.064631,34.4188873 482.578799,33.0661331 465.27153,30.8622299 C454.602505,29.5036399 437.575528,27.0033067 414.1906,23.3612302 C375.435223,17.3252908 343.789747,12.9017011 319.254171,10.0904612 C277.188902,5.27070142 233.502846,2.00213999 188.196004,0.284776931 C142.008339,-1.31090217 79.7960603,3.79917205 1.55916604,15.6149996 L1.55922144,15.6153584 C1.50550836,15.6234695 1.45226422,15.6339177 1.399489,15.6467032 C1.34671379,15.6594886 1.29461499,15.674561 1.2431926,15.6919203 C1.19177024,15.7092784 1.14122646,15.7288552 1.09156126,15.7506509 C1.04189605,15.7724454 0.993304692,15.7963733 0.945787172,15.8224347 C0.898269738,15.8484954 0.852012914,15.8765857 0.807016699,15.9067056 C0.762020546,15.9368267 0.718461906,15.9688594 0.676340779,16.0028035 C0.634219774,16.0367471 0.593701904,16.0724693 0.554787169,16.1099701 C0.515872496,16.1474709 0.478713905,16.1866025 0.443311397,16.2273651 C0.407909011,16.2681264 0.374401941,16.3103591 0.342790186,16.354063 C0.311178493,16.3977664 0.281586407,16.4427689 0.254013931,16.4890704 C0.226441515,16.5353701 0.200997051,16.582787 0.177680539,16.6313209 C0.154364149,16.6798543 0.13326743,16.7293146 0.114390382,16.779702 C0.0955134573,16.8300863 0.0789303812,16.8811996 0.0646411541,16.933042 C0.0503519882,16.9848843 0.0384128482,17.0372504 0.0288237339,17.0901402 C0.0192347421,17.14303 0,17.1962356 0,17.249757 L0,17.410638 L0,17.5886473 C0,17.6478403 0.0235533121,17.7066042 0.0352874911,17.7649392 C0.0470215477,17.8232766 0.0616184153,17.880904 0.079078094,17.9378215 C0.0965377726,17.9947396 0.116776227,18.0506742 0.139793456,18.1056251 C0.162810625,18.160579 0.188495746,18.2142835 0.216848819,18.2667386 C0.24520177,18.3191943 0.276086166,18.3701496 0.309502006,18.4196045 C0.342917724,18.46906 0.378703949,18.5167771 0.41686068,18.562756 C0.455017472,18.6087348 0.495360995,18.6527527 0.537891248,18.6948098 C0.580421502,18.7368693 0.624933677,18.7767657 0.671427776,18.814499 C0.717921874,18.8522322 0.766174076,18.8876211 0.816184381,18.9206655 C0.866194563,18.9537105 0.917722069,18.9842522 0.9707669,19.0122904 C1.02381167,19.0403287 1.07811828,19.0657285 1.13368673,19.0884899 C1.18925511,19.111252 1.24581775,19.1312657 1.30337466,19.1485312 C1.36093161,19.1657966 1.41920565,19.1802314 1.47819678,19.1918355 C1.53718788,19.2034397 1.59661203,19.2121569 1.65646925,19.2179871 C1.71632646,19.2238179 1.77632848,19.2267333 1.83647531,19.2267333 C1.92942596,19.2267333 2.02184392,19.2197948 2.11372919,19.2059176 L2.11378459,19.2062764 C80.1242926,7.4246392 142.104798,2.3275565 188.055301,3.91502827 C233.267822,5.62881521 276.859838,8.89021812 318.831348,13.699237 C343.317201,16.504781 374.913101,20.9216736 413.619048,26.9499149 C437.038007,30.59729 454.099106,33.102451 464.802345,34.4653981 C482.22015,36.6833758 497.803142,38.0446284 511.551321,38.5491558 C554.460839,40.6043171 599.358005,40.1622764 646.242818,37.2230338 C673.600384,35.5079687 710.697208,32.0908401 757.53329,26.9716479 C782.764019,24.2139265 800.967098,22.3572375 812.142528,21.4015811 C830.34036,19.8454131 845.617766,19.1032608 857.974745,19.1751241 C857.991827,19.1752234 858.008889,19.1750866 858.025928,19.1747136 C889.138044,18.4973598 918.960524,21.2171009 947.493369,27.333937 C964.714503,31.0257904 988.774876,38.0505098 1019.67449,48.4080949 C1046.06753,57.2550738 1066.67338,63.5477878 1081.49205,67.2862371 C1106.31146,73.5476832 1131.47768,77.6783649 1156.99069,79.6782822 C1157.00446,79.6793582 1157.01824,79.6802843 1157.03201,79.6810605 C1176.12771,80.751591 1200.03522,79.1271693 1228.75456,74.8077954 C1246.14322,72.1925527 1273.93752,67.0006386 1312.13748,59.2320531 C1365.54772,48.3701924 1406.03568,41.2285331 1433.60136,37.8070753 C1480.0976,32.0359452 1520.9889,31.3459697 1556.27526,35.7371489 C1579.67113,38.8617024 1606.33831,43.8648434 1636.27683,50.746572 C1653.21852,54.6408183 1675.14439,60.1462795 1702.05444,67.2629555 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)"></path>
    </g>
</svg>`, $r = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9A0B8A72-6C93-5474-BA13-05861FCF6C7B</title>
    <g id="weather-asset-traffic" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/交通指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.2159112,22.7458337 C22.2159112,21.9349533 22.8733516,21.2776049 23.6843465,21.2776049 C24.4953392,21.2776049 25.1527807,21.9349533 25.1527807,22.7458337 L25.1527807,26.4164063 C25.1527807,27.2272866 24.4953392,27.8846362 23.6843465,27.8846362 C22.8733516,27.8846362 22.2159112,27.2272866 22.2159112,26.4164063 L22.2159112,22.7458337 Z M22.2159112,32.2893237 C22.2159112,31.4784433 22.8733516,30.8210938 23.6843465,30.8210938 C24.4953392,30.8210938 25.1527807,31.4784433 25.1527807,32.2893237 L25.1527807,35.9598973 C25.1527807,36.7707755 24.4953392,37.428125 23.6843465,37.428125 C22.8733516,37.428125 22.2159112,36.7707755 22.2159112,35.9598973 L22.2159112,32.2893237 Z M22.2159112,13.2023438 C22.2159112,12.3914632 22.8733516,11.7341146 23.6843465,11.7341146 C24.4953392,11.7341146 25.1527807,12.3914632 25.1527807,13.2023438 L25.1527807,16.8729169 C25.1527807,17.6837972 24.4953392,18.3411462 23.6843465,18.3411462 C22.8733516,18.3411462 22.2159112,17.6837972 22.2159112,16.8729169 L22.2159112,13.2023438 Z M32.494954,12.4682292 C32.494954,12.5286631 32.4986847,12.5890389 32.5061291,12.6490127 L35.4171852,36.1078816 C35.5084339,36.8432155 36.1333725,37.3953266 36.8744454,37.3953266 C37.6854392,37.3953266 38.3428807,36.7379771 38.3428807,35.9270989 C38.3428807,35.8666638 38.3391499,35.8062882 38.3317055,35.7463135 L35.4206472,12.2874457 C35.3294007,11.5521122 34.7044643,11 33.9633893,11 C33.1523954,11 32.494954,11.6573487 32.494954,12.4682292 Z M14.8737385,12.4682292 C14.8737385,12.5291091 14.8699516,12.5899308 14.8623992,12.6503409 L11.9255302,36.1420075 C11.8336737,36.8767534 11.2089999,37.428125 10.4684346,37.428125 C9.65743993,37.428125 9,36.7707755 9,35.9598973 C9,35.8990152 9.0037867,35.8381963 9.01133911,35.7777849 L11.9481761,12.286378 C12.0400647,11.5513736 12.6647386,11 13.4053037,11 C14.2162977,11 14.8737385,11.6573487 14.8737385,12.4682292 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Kr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E945746-FA85-5A15-AC38-4F0C8D056D6B</title>
    <g id="weather-asset-uv" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.3619786,29.1039913 C38.0499122,27.3665574 38.3938767,25.5635215 38.3938767,23.6948836 C38.3938767,21.8262457 38.0499107,20.0232096 37.3619786,18.2857753 C36.6150274,16.3992862 35.5241141,14.738705 34.0892389,13.304032 C32.654357,11.8693523 30.9935446,10.7785926 29.1068017,10.0317528 C27.3691218,9.3439176 25.565834,9 23.6969384,9 C21.8280398,9 20.0247511,9.34391755 18.2870723,10.0317527 C16.4003234,10.7785953 14.7395104,11.8693548 13.3046331,13.3040312 C11.8697564,14.7387076 10.7788444,16.3992889 10.031897,18.2857753 C9.34396567,20.0232118 9,21.8262483 9,23.6948847 C9,25.5635189 9.34396567,27.3665545 10.031897,29.1039913 C10.7788435,30.9904769 11.8697555,32.6510584 13.3046331,34.0857359 C14.7395097,35.5204126 16.4003228,36.6111726 18.2870723,37.3580157 C20.0247452,38.04585 21.8280339,38.3897672 23.6969384,38.3897672 C25.5658414,38.3897672 27.3691292,38.04585 29.1068017,37.3580157 C30.993552,36.6111726 32.6543643,35.5204126 34.0892389,34.0857359 C35.5241192,32.6510562 36.6150325,30.9904747 37.3619786,29.1039913 Z M34.6289688,19.3675976 C35.1793148,20.7575468 35.4544877,22.1999755 35.4544877,23.6948836 C35.4544877,25.189791 35.1793148,26.6322204 34.6289688,28.0221718 C34.0314112,29.5313604 33.1586817,30.8598251 32.0107803,32.0075659 C30.862876,33.1553089 29.5342262,34.027917 28.0248308,34.6253904 C26.6346894,35.1756578 25.1920586,35.4507916 23.6969384,35.4507916 C22.2018167,35.4507916 20.7591859,35.1756578 19.369046,34.6253904 C17.8596467,34.0279126 16.530996,33.1553045 15.3830939,32.0075659 C14.2351917,30.8598236 13.3624622,29.5313589 12.7649054,28.0221718 C12.2145602,26.6322218 11.9393876,25.1897928 11.9393876,23.6948847 C11.9393876,22.1999751 12.2145602,20.7575454 12.7649054,19.3675955 C13.3624632,17.8584067 14.2351927,16.5299419 15.3830939,15.382201 C16.530995,14.2344608 17.8596457,13.3618534 19.369046,12.7643787 C20.7591896,12.2141105 22.2018204,11.9389764 23.6969384,11.9389764 C25.1920549,11.9389764 26.6346857,12.2141105 28.0248308,12.7643787 C29.5342291,13.3618516 30.8628789,14.2344592 32.0107803,15.3822014 C33.1586787,16.5299417 34.0314082,17.8584071 34.6289688,19.3675976 Z M31.8959634,26.9403467 C32.3087218,25.8978859 32.5151009,24.8160645 32.5151009,23.6948825 C32.5151009,22.5736998 32.3087218,21.4918784 31.8959634,20.4494183 C31.4477957,19.3175288 30.7932485,18.3211799 29.9323217,17.4603717 C29.0713942,16.5995649 28.0749059,15.9451092 26.9428566,15.4970046 C25.9002492,15.0843035 24.8182765,14.8779529 23.6969384,14.8779529 C22.5756002,14.8779529 21.4936275,15.0843035 20.4510201,15.4970046 C19.3189701,15.9451099 18.3224819,16.5995656 17.4615553,17.4603717 C16.6006288,18.3211778 15.9460816,19.3175267 15.4979135,20.4494183 C15.0851547,21.4918798 14.8787752,22.5737012 14.8787752,23.6948825 C14.8787752,24.8160638 15.0851547,25.8978852 15.4979135,26.9403467 C15.9460816,28.0722376 16.6006288,29.0685866 17.4615553,29.9293937 C18.3224846,30.7902015 19.3189729,31.4446571 20.4510201,31.8927606 C21.493626,32.3054613 22.5755988,32.5118116 23.6969384,32.5118116 C24.8182772,32.5118116 25.90025,32.3054613 26.9428566,31.8927606 C28.0749029,31.4446571 29.0713913,30.7902015 29.9323217,29.9293937 C30.79325,29.0685836 31.4477972,28.0722347 31.8959634,26.9403467 Z M29.1629558,21.531239 C29.438128,22.2262136 29.5757141,22.9474281 29.5757141,23.6948825 C29.5757141,24.4423362 29.438128,25.1635503 29.1629558,25.8585249 C28.8641773,26.6131203 28.427812,27.2773529 27.8538599,27.8512225 C27.2799099,28.4250944 26.6155845,28.8613987 25.8608835,29.1601353 C25.1658131,29.4352691 24.4444981,29.5728359 23.6969384,29.5728359 C22.9493794,29.5728359 22.228064,29.4352691 21.5329921,29.1601353 C20.7782934,28.8613987 20.1139681,28.4250944 19.5400163,27.8512225 C18.9660658,27.2773529 18.5297007,26.6131203 18.230921,25.8585249 C17.9557487,25.1635503 17.8181626,24.4423362 17.8181626,23.6948825 C17.8181626,22.9474281 17.9557487,22.2262136 18.230921,21.531239 C18.5297,20.776645 18.9660651,20.1124127 19.5400163,19.5385419 C20.1139673,18.9646717 20.7782926,18.5283676 21.5329921,18.2296298 C22.228064,17.954496 22.9493794,17.8169291 23.6969384,17.8169291 C24.4444966,17.8169291 25.1658117,17.954496 25.8608835,18.2296298 C26.6155845,18.5283676 27.2799099,18.9646717 27.8538599,19.5385419 C28.427812,20.1124134 28.8641773,20.7766458 29.1629558,21.531239 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Jr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>D6C9BE68-AB6B-5EBB-872D-44C0429DEAB5</title>
    <g id="weather-asset-visibility" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M39.4481537,22.9619404 C34.891643,15.6539801 29.7297151,12 23.9623701,12 C18.1950272,12 13.0330989,15.6539801 8.47658509,22.9619404 C7.84113775,23.9811001 7.8411383,25.0002592 8.47658674,26.0194176 C13.0331037,33.3273395 18.1950315,36.9813005 23.9623701,36.9813005 C29.7297034,36.9813005 34.8916313,33.3273391 39.4481537,26.0194165 C40.0836,25.0002625 40.0836,23.9811038 39.4481537,22.9619404 Z M10.9872262,24.4906767 C14.963916,18.1228765 19.2889643,14.9389764 23.9623712,14.9389764 C28.6357791,14.9389764 32.9608258,18.1228761 36.9375115,24.4906756 C32.9608325,30.8584447 28.6357853,34.0423249 23.9623701,34.0423249 C19.2889611,34.0423249 14.9639132,30.8584421 10.9872262,24.4906767 Z M18.81854,24.4906502 C18.81854,27.3311661 21.1215549,29.6338581 23.9624671,29.6338581 C26.8033814,29.6338581 29.1063967,27.3311661 29.1063967,24.4906502 C29.1063967,21.6501336 26.8033814,19.3474413 23.9624671,19.3474413 C21.1215549,19.3474413 18.81854,21.6501336 18.81854,24.4906502 Z M21.7579264,24.4906502 C21.7579264,23.2732858 22.7449334,22.286418 23.9624671,22.286418 C25.1800029,22.286418 26.1670077,23.2732858 26.1670077,24.4906502 C26.1670077,25.7080136 25.1800029,26.6948825 23.9624671,26.6948825 C22.7449334,26.6948825 21.7579264,25.7080136 21.7579264,24.4906502 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Wr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>808D0C83-013B-5071-9FF2-0EC88D2D3280</title>
    <g id="functional-svg-0DC665B8-3664-494B-A5E6-EE61FF44C7BF" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="2.5" cx="15" cy="15" r="13.75"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="2.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, Ir = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="32px" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>CF44BB44-1FE4-5D56-9FAE-23E83AC0224A</title>
    <defs>
        <path d="M32,32 L0,32 L0,0 L32,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="32" height="32"></rect>
    </defs>
    <g id="functional-svg-35ABACF6-B1E5-4057-9ED4-CC166C8D75DB" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/下一首" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M22.4000031,18.844444 L22.4000031,25.6 C22.4000031,25.6524027 22.4025716,25.7046792 22.4077087,25.7568296 C22.4128447,25.8089784 22.4205239,25.8607496 22.4307463,25.9121432 C22.4409697,25.9635389 22.4536876,26.0143099 22.4688999,26.064456 C22.4841116,26.1146016 22.5017436,26.1638805 22.5217959,26.2122928 C22.5418497,26.2607056 22.5642276,26.3080189 22.5889295,26.3542328 C22.6136319,26.4004477 22.6405393,26.44534 22.6696519,26.4889096 C22.6987644,26.5324808 22.7299425,26.5745203 22.7631863,26.615028 C22.7964305,26.6555352 22.8315788,26.6943155 22.8686311,26.7313688 C22.9056855,26.7684232 22.9444668,26.8035725 22.9849751,26.8368168 C23.0254807,26.8700595 23.0675185,26.9012371 23.1110887,26.9303496 C23.1546604,26.9594632 23.1995532,26.9863707 23.2457671,27.011072 C23.291982,27.0357749 23.3392956,27.0581523 23.3877079,27.078204 C23.4361207,27.0982584 23.4854004,27.1158915 23.5355471,27.1311032 C23.5856927,27.1463155 23.6364628,27.1590328 23.6878575,27.1692552 C23.7392527,27.1794797 23.7910257,27.1871595 23.8431767,27.1922944 C23.8953271,27.1974315 23.9476025,27.2 24.0000031,27.2 C24.0524057,27.2 24.1046817,27.1974315 24.1568311,27.1922944 C24.2089809,27.1871584 24.2607532,27.1794781 24.3121479,27.1692536 C24.3635431,27.1590323 24.4143135,27.1463155 24.4644591,27.1311032 C24.5146047,27.1158915 24.5638836,27.0982584 24.6122959,27.078204 C24.6607087,27.0581523 24.708022,27.0357749 24.7542359,27.011072 C24.8004519,26.9863707 24.8453441,26.9594632 24.8889127,26.9303496 C24.9324849,26.9012371 24.9745244,26.8700595 25.0150311,26.8368168 C25.0555393,26.8035725 25.0943196,26.7684232 25.1313719,26.7313688 C25.1684263,26.6943155 25.2035756,26.6555349 25.2368199,26.6150272 C25.2700636,26.57452 25.3012412,26.5324803 25.3303527,26.488908 C25.3594663,26.4453384 25.3863737,26.4004467 25.4110751,26.3542328 C25.435778,26.3080179 25.4581553,26.260704 25.4782071,26.2122912 C25.4982615,26.1638789 25.515894,26.1146 25.5311047,26.0644544 C25.546318,26.0143093 25.5590359,25.9635389 25.5692583,25.9121432 C25.5794828,25.8607496 25.5871625,25.8089779 25.5922975,25.756828 C25.5974345,25.7046787 25.6000046,25.6524027 25.6000046,25.6 L25.6000046,6.4 C25.6000046,6.34759808 25.5974351,6.29532229 25.5922991,6.24317264 C25.587162,6.19102293 25.5794812,6.13925053 25.5692567,6.08785544 C25.5590343,6.03646035 25.5463175,5.98569003 25.5311063,5.93554448 C25.5158945,5.88539888 25.4982615,5.83611952 25.4782071,5.7877064 C25.4581553,5.73929328 25.435778,5.69197952 25.4110751,5.64576512 C25.3863737,5.59955076 25.3594663,5.55465824 25.3303527,5.51108756 C25.3012412,5.46751695 25.2700636,5.42547801 25.2368199,5.38497076 C25.2035756,5.34446351 25.1684263,5.30568296 25.1313719,5.26862912 C25.0943196,5.23157534 25.0555399,5.19642673 25.0150327,5.16318328 C24.974526,5.12993982 24.9324865,5.09876159 24.8889143,5.0696486 C24.8453447,5.04053562 24.8004524,5.01362808 24.7542375,4.98892597 C24.7080225,4.96422384 24.6607087,4.9418461 24.6122959,4.92179274 C24.5638836,4.90173937 24.5146047,4.88410695 24.4644591,4.86889546 C24.4143135,4.85368397 24.3635431,4.84096667 24.3121479,4.83074355 C24.2607532,4.82052043 24.2089815,4.81284073 24.1568327,4.80770444 C24.1046823,4.80256815 24.0524057,4.8 24.0000031,4.8 C23.9476025,4.8 23.8953271,4.80256815 23.8431767,4.80770444 C23.7910257,4.81284073 23.7392527,4.82052043 23.6878575,4.83074355 C23.6364628,4.84096667 23.5856921,4.85368397 23.5355455,4.86889546 C23.4853999,4.88410695 23.4361207,4.90173937 23.3877079,4.92179274 C23.3392956,4.9418461 23.2919825,4.96422384 23.2457687,4.98892596 C23.1995537,5.01362808 23.1546609,5.04053562 23.1110903,5.0696486 C23.0675201,5.09876159 23.0254812,5.12993981 22.9849735,5.16318326 C22.9444663,5.19642672 22.9056855,5.23157534 22.8686311,5.26862912 C22.8315788,5.30568296 22.7964305,5.34446351 22.7631863,5.38497076 C22.7299425,5.42547805 22.6987644,5.46751699 22.6696519,5.51108761 C22.6405393,5.55465825 22.6136319,5.59955076 22.5889295,5.64576512 C22.5642276,5.69197952 22.5418497,5.73929328 22.5217959,5.7877064 C22.5017436,5.83611952 22.4841116,5.88539888 22.4688999,5.93554448 C22.4536876,5.98569003 22.4409697,6.03646035 22.4307463,6.08785544 C22.4205239,6.13925053 22.4128447,6.19102293 22.4077087,6.24317264 C22.4025716,6.29532229 22.4000031,6.34759808 22.4000031,6.4 L22.4000031,13.1555552 L10.4313721,6.06303312 C8.29824521,4.79895811 5.60000458,6.33642696 5.60000458,8.8159664 L5.60000458,23.1840336 C5.60000458,25.6635728 8.29824521,27.2010424 10.4313736,25.9369656 L22.4000031,18.844444 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, Pr = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="32px" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A90E6D15-9A2F-5554-BC9B-0C77B9B60405</title>
    <defs>
        <path d="M32,32 L0,32 L0,0 L32,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="32" height="32"></rect>
    </defs>
    <g id="functional-svg-3A02D405-99C2-42DF-9CCA-B56804B457F3" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/下一首备份" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M5.39799142,21.6437721 C4.11826446,23.7766497 5.6546267,26.4901585 8.14196918,26.4901585 L25.6383499,26.4901585 C28.1256915,26.4901585 29.6620555,23.7766497 28.3823283,21.6437721 L19.6341371,7.0634557 C18.3912459,4.9919709 15.3890731,4.9919709 14.1461819,7.0634557 L5.39799142,21.6437721 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)" transform="translate(16.8902, 16) rotate(90) translate(-16.8902, -16)"></path>
            </g>
        </g>
    </g>
</svg>`, eo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>128182DC-8379-545F-833E-9C2A787F275C</title>
    <defs>
        <path d="M80,80 L0,80 L0,0 L80,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="80" height="80"></rect>
    </defs>
    <g id="首页/dock/icon/首页" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M55,58 L25,58 C23.8954401,58 23,57.104599 23,56 L23,38 L22.359417,38 C20.5082541,38 19.650578,35.701677 21.04918,34.488947 L38.6546,19.22325 C39.4174,18.52975 40.5826,18.52975 41.3454,19.22325 L58.950821,34.488948 C60.349422,35.701677 59.491745,38 57.640583,38 L57,38 L57,56 C57,57.104599 56.104599,58 55,58 Z M42,54.000252 L53,54.000252 L53,34.31543 L40,23.4060497 L27,34.31543 L27,54.000252 L38,54.000252 L38,44.00025 C38,42.895679 38.89543,42.00025 40,42.00025 C41.10457,42.00025 42,42.895679 42,44.00025 L42,54.000252 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="nonzero" mask="url(#mask-3)"></path>
    </g>
</svg>`, to = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>44154751-6296-5F7C-AE8B-4EF8E4A973FA</title>
    <g id="functional-svg-56EDA33C-1AED-4C50-B5A0-018B852EEAA1" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/首页/车模桌面/后尾门控制" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M10.032636,18.5483721 L10.1333743,18.6581758 C10.3871925,18.9242109 10.5712995,19.0843881 11.4759396,19.8252803 L18.6290165,25.0725938 L18.6414581,25.0817206 L18.6534158,25.091463 C20.4752668,26.5757935 21.1397165,27.6394657 21.1397165,29.2447524 C21.1397165,31.3412185 19.4260587,32.5 16.764395,32.5 L7.29066067,32.5 C6.48580101,32.5 5.83333333,31.8528262 5.83333333,31.0544968 C5.83333333,30.2561675 6.48580101,29.6089936 7.29066067,29.6089936 L16.764395,29.6089936 C17.3913035,29.6089936 17.8218161,29.5379174 18.0557734,29.4201666 C18.176483,29.3594134 18.1978436,29.3265895 18.1978436,29.2447524 C18.1978436,28.6454292 17.945435,28.271019 16.8208226,27.3524658 L9.66757598,22.1049467 L9.6547718,22.0955537 L9.6424806,22.0855091 C8.57824734,21.2158023 8.35595182,21.02202 7.98724338,20.6355647 C7.04648262,19.649523 6.63516166,18.6125741 6.63516166,17.2030304 C6.63516166,14.7043378 8.91473466,13.0201751 11.8819855,13.0201751 L14.8244306,13.0200781 C15.5065536,9.83863963 18.3941004,7.5 21.791693,7.5 L28.5896245,7.5 C29.4057635,7.5 30.0671171,8.15614172 30.0669255,8.9656589 L30.0665823,10.4153141 L32.7094603,10.4158351 C33.5143,10.4159938 34.1666667,11.063196 34.1666667,11.8615056 C34.1666667,12.6598548 33.514098,13.3070001 32.7092184,13.3068414 L30.0664395,13.3063204 L30.0664395,15.6241607 L32.7093544,15.6242259 C33.5142116,15.6242457 34.1666667,16.2714231 34.1666667,17.06975 C34.1666667,17.8680818 33.5141864,18.5152521 32.7093242,18.5152322 L30.0665823,18.5151671 L30.0669256,19.9656978 C30.0671171,20.7752149 29.4057634,21.4313567 28.5896245,21.4313567 L21.791693,21.4313567 C18.3940986,21.4313567 15.5065507,19.0927147 14.8244306,15.9112786 L11.8820057,15.9111815 C10.4706633,15.9111815 9.57703456,16.4964052 9.57703456,17.2030304 C9.57703456,17.8242163 9.68534713,18.1528329 10.032636,18.5483721 Z M21.791693,10.3910064 C19.5409397,10.3910064 17.6984151,12.1250109 17.6113927,14.3039916 L17.6081681,14.4673081 C17.608999,16.7146511 19.4797045,18.5403503 21.7916756,18.5403503 L27.1249116,18.5401991 L27.1249116,10.3910064 L21.791693,10.3910064 Z" id="形状"></path>
        </g>
    </g>
</svg>`, ao = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>E9A17D7A-097D-506B-8F9F-7B6A447E5E9F</title>
    <defs>
        <path d="M40,40 L0,40 L0,0 L40,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="40" height="40"></rect>
        <rect id="path-4" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="首页/dock/icon/箭头备份" stroke="none" fill="none" transform="translate(20, 20) scale(-1, 1) translate(-20, -20)" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <mask id="mask-5" fill="white">
            <use xlink:href="#path-4"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M25.1633609,7.27061493 C25.9444095,8.05166351 25.9444095,9.31799347 25.1633609,10.0990421 L15.2632931,19.9976829 L25.1633609,29.8980319 C25.9444095,30.6790805 25.9444095,31.9454105 25.1633609,32.7264591 C24.3823123,33.5075076 23.1159824,33.5075076 22.3349338,32.7264591 L11.0212253,21.4127506 C10.2812845,20.6728098 10.2423403,19.4973256 10.9043925,18.7115382 L11.0212253,18.5843234 L22.3349338,7.27061493 C23.1159824,6.48956634 24.3823123,6.48956634 25.1633609,7.27061493 Z" id="形状结合" fill-opacity="0.6" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" mask="url(#mask-5)"></path>
    </g>
</svg>`, no = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>5944C1A4-2D63-51B1-9CE3-5D59DEB08843</title>
    <defs>
        <path d="M48,0 L48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
    </defs>
    <g id="icon/状态栏/无线充电/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <rect id="容器" fill-opacity="0" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" x="0" y="0" width="48" height="48"></rect>
        <path d="M18.2282987,25.0725933 C18.2282987,24.9239723 18.2945449,24.758838 18.4435988,24.5606767 L25.9956672,15.1149898 C26.1612827,14.9168285 26.3600214,14.8177479 26.55876,14.8177479 C26.7574986,14.8177479 26.9231142,14.9003151 27.039045,15.0654494 C27.1549759,15.2305838 27.1549759,15.4452585 27.0556066,15.6929601 L24.5382505,22.4304431 L29.2086085,22.4304431 C29.3742241,22.4304431 29.5067165,22.4799834 29.6060858,22.579064 C29.7220167,22.6781447 29.7717013,22.7937388 29.7717013,22.9423597 C29.7717013,23.0909806 29.7054551,23.256115 29.5564012,23.4377629 L22.0043328,32.8834498 C21.8387173,33.0816111 21.6565402,33.1972051 21.4578016,33.1806917 C21.2590629,33.1806917 21.0934474,33.0981245 20.9775165,32.9329901 C20.8615856,32.7678557 20.8615856,32.553181 20.9443934,32.3054794 L23.4617495,25.5679965 L18.7913915,25.5679965 C18.6257759,25.5679965 18.4932835,25.5184561 18.3939142,25.4193755 C18.2779833,25.3202949 18.2282987,25.2047008 18.2282987,25.0560799 L18.2282987,25.0725933 Z" id="闪电" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="nonzero"></path>
        <path d="M15.6753494,17.145068 C14.157392,18.9991114 13.2466038,21.3694998 13.2466038,23.9526142 C13.2466038,26.5597345 14.1743993,28.9501567 15.7178275,30.8117175 M32.300828,30.7891545 C33.8330738,28.9308599 34.7533962,26.5492134 34.7533962,23.9526142 C34.7533962,21.3870428 33.8549371,19.0313179 32.3554939,17.1829143" id="形状" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" stroke-linecap="round"></path>
        <path d="M10.4178486,12.8585237 C7.93970031,15.8842823 6.4527114,19.7531752 6.4527114,23.9693731 C6.4527114,28.2023087 7.95153011,32.0851765 10.4474094,35.1162183 M37.5675669,35.0980061 C40.0544644,32.0696302 41.5472886,28.1938355 41.5472886,23.9693731 C41.5472886,19.7648273 40.0685074,15.9056694 37.6026748,12.8836293" id="形状" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" stroke-linecap="round"></path>
    </g>
</svg>`, io = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>1AE72C8E-5BAA-58AF-AF21-E55D1366D77A</title>
    <defs>
        <path d="M24,24 L0,24 L0,0 L24,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="24" height="24"></rect>
    </defs>
    <g id="functional-svg-7E594BFB-2DD2-42D3-BE0B-4C42557FE070" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/下拉" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M19.467815,10.1751502 C20.609686,8.998186 19.792529,7 18.169334,7 L5.8306508,7 C4.20750298,7 3.39033026,8.998186 4.53212327,10.1751502 L10.5572057,16.3858175 C11.3516273,17.204717 12.6483736,17.204717 13.4427948,16.3858175 L19.467815,10.1751502 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, lo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>1054C99C-EF8E-5EB8-B086-B6D3347E87DE</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
        <rect id="path-4" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="icon/状态栏/电量/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <g id="Clipped" stroke-width="1" fill-rule="evenodd" mask="url(#mask-3)">
            <g transform="translate(4, 4)">
                <mask id="mask-5" fill="white">
                    <use xlink:href="#path-4"></use>
                </mask>
                <g id="矩形" stroke="none" fill="none"></g>
                <g id="编组" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" mask="url(#mask-5)">
                    <g transform="translate(3, 11)">
                        <rect id="矩形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" fill="none" x="0" y="0" width="31" height="18" rx="4"></rect>
                        <rect id="矩形" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" x="34" y="5" width="3" height="8" rx="1.5"></rect>
                        <path d="M3,4 L3,14 C3,14.552299 3.44775391,15 4,15 L17,15 L17,3 L4,3 C3.44775391,3 3,3.44771576 3,4 Z" id="路径" stroke="none" fill="color(display-p3 0.071 0.880 0.420)" fill-rule="evenodd"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, so = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9691E526-B76C-5ED7-B795-E6CA3A26F390</title>
    <defs>
        <path d="M48,0 L48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-AAF01DB1-486D-491A-B65D-CC16EAFA9DD1" stroke="none" fill="none">
        <g id="icon/状态栏/个人热点/默认_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <rect id="容器" fill-opacity="0" fill-rule="evenodd" x="0" y="0" width="48" height="48"></rect>
            <path d="M24.4545455,13.0909091 C28.7222003,13.0909091 32.1818182,16.5505269 32.1818182,20.8181818 C32.1818182,25.0858367 28.7222003,28.5454545 24.4545455,28.5454545 L20.1736542,28.5460408 C20.0030449,28.1247766 19.9090909,27.6642694 19.9090909,27.1818182 C19.9090909,26.6995789 20.0029624,26.2392644 20.1734294,25.8181508 L24.4545455,25.8181818 C27.2159692,25.8181818 29.4545455,23.5796056 29.4545455,20.8181818 C29.4545455,18.0567581 27.2159692,15.8181818 24.4545455,15.8181818 L15.3636364,15.8181818 C12.6022126,15.8181818 10.3636364,18.0567581 10.3636364,20.8181818 C10.3636364,23.3084005 12.1840948,25.3734284 14.5667761,25.7550299 C14.4926862,26.2186724 14.4545455,26.6957912 14.4545455,27.1818182 C14.4545455,27.6298961 14.4869627,28.0704026 14.5495797,28.5011202 C10.6645816,28.0963425 7.63636364,24.8109012 7.63636364,20.8181818 C7.63636364,16.5505269 11.0959815,13.0909091 15.3636364,13.0909091 L24.4545455,13.0909091 Z" id="形状结合" fill-rule="nonzero"></path>
            <path d="M27.8263891,19.4540662 C27.996971,19.8753014 28.0909091,20.3357714 28.0909091,20.8181818 C28.0909091,21.3006331 27.9969551,21.7611402 27.8263458,22.1824044 L23.5454545,22.1818182 C20.7840308,22.1818182 18.5454545,24.4203944 18.5454545,27.1818182 C18.5454545,29.9432419 20.7840308,32.1818182 23.5454545,32.1818182 L32.6363636,32.1818182 C35.3977874,32.1818182 37.6363636,29.9432419 37.6363636,27.1818182 C37.6363636,24.6915995 35.8159052,22.6265716 33.4332239,22.2449701 C33.5073684,21.780644 33.5454545,21.3038607 33.5454545,20.8181818 C33.5454545,20.369724 33.5129823,19.9288504 33.4502609,19.4977841 C37.3350798,19.9032902 40.3636364,23.1888756 40.3636364,27.1818182 C40.3636364,31.4494731 36.9040185,34.9090909 32.6363636,34.9090909 L23.5454545,34.9090909 C19.2777997,34.9090909 15.8181818,31.4494731 15.8181818,27.1818182 C15.8181818,22.9141633 19.2777997,19.4545455 23.5454545,19.4545455 Z" id="形状结合" fill-rule="nonzero"></path>
        </g>
    </g>
</svg>`, co = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>0E9A0347-655F-57FB-A363-D2438BC9EB85</title>
    <defs>
        <path d="M44,44 L4,44 L4,4 L44,4 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="functional-svg-AE4351BB-7D2C-468F-8586-58626D7348D2" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/车模桌面/后尾门控制" xlink:href="#path-1">
            <g id="Clipped" transform="translate(4, 4)">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M10.117646,15.9999882 L10.117646,13.6000108 C10.117646,12.298643 10.3767409,11.052893 10.8949307,9.86276068 C11.3950876,8.71404173 12.1008184,7.69704765 13.0121232,6.81177842 C13.923428,5.92651022 14.9703233,5.24094247 16.1528091,4.75507515 C17.3779693,4.25169172 18.6603667,4 20,4 C21.3396362,4 22.6220337,4.25169111 23.8471938,4.75507332 C25.0296977,5.24094185 26.0765996,5.92651022 26.9878993,6.81177842 C27.8991957,7.69704765 28.6049226,8.71404173 29.10508,9.86276068 C29.6232898,11.052893 29.8823947,12.298643 29.8823947,13.6000108 L29.8823947,15.9999882 L30,15.9999886 C32.2091345,15.9999949 34,17.7908655 34,20 L34,32 C34,34.209139 32.209139,36 30,36 L10,36 C7.790861,36 6,34.209139 6,32 L6,20 C6,17.7908655 7.79086546,15.9999949 10,15.9999886 L10.117646,15.9999882 Z M13.4117695,15.9999882 L13.4117695,13.6000108 C13.4117695,11.8326994 14.0549858,10.3242045 15.3414186,9.07452621 C16.627851,7.82484905 18.180712,7.20001046 20.0000015,7.20001046 C21.819291,7.20001046 23.3721683,7.82484156 24.6586333,9.07452621 C25.9450318,10.3242045 26.588231,11.8326994 26.588231,13.6000108 L26.588231,15.9999882 L13.4117695,15.9999882 Z M30.7059361,31.8000467 L30.7059361,20.2000376 C30.7059361,19.6477528 30.2582209,19.2000376 29.7059361,19.2000376 L10.294116,19.2000376 C9.74183121,19.2000376 9.29411596,19.6477528 9.29411596,20.2000376 L9.29411596,31.8000467 C9.29411596,32.3523314 9.74183121,32.8000467 10.294116,32.8000467 L29.7059361,32.8000467 C30.2582209,32.8000467 30.7059361,32.3523314 30.7059361,31.8000467 Z M20.0000015,28.0000725 C21.3644686,28.0000725 22.4706257,26.9255199 22.4706257,25.6000364 C22.4706257,24.274552 21.3644686,23.1999994 20.0000015,23.1999994 C18.6355353,23.1999994 17.5293782,24.274552 17.5293782,25.6000364 C17.5293782,26.9255199 18.6355353,28.0000725 20.0000015,28.0000725 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, ro = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="10px" height="80px" viewBox="0 0 10 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>DEF6FBDE-29A2-5303-9E53-C175A846E19B</title>
    <defs>
        <path d="M4,0 L6,0 C8.209139,0 10,1.790861 10,4 L10,76 C10,78.209139 8.209139,80 6,80 L4,80 C1.790861,80 0,78.209139 0,76 L0,4 C0,1.790861 1.790861,0 4,0 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A" stroke="none" fill="none" fill-opacity="0.3" fill-rule="evenodd" stroke-opacity="0.3" stroke-width="0.5">
        <g id="首页/分屏/分屏控制器" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)" stroke="color(display-p3 1.000 1.000 1.000)">
            <rect x="0.25" y="0.25" width="9.5" height="79.5" rx="4"></rect>
        </g>
    </g>
</svg>`, oo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C31F52CE-00B2-55AC-97F0-36D087C278FA</title>
    <defs>
        <path d="M40,19.3235956 L40,34.4444444 C40,36.4081236 38.4081236,38 36.4444444,38 L17.601056,38 C12.298544,38 8,33.8080889 8,28.6764667 L8,19.3235956 C8,14.1743178 12.282464,10 17.601056,10 L30.39888,10 C35.70144,10 40,14.19188 40,19.3235956 Z M17.601056,13.1111111 C14.055328,13.1111111 11.2,15.8871244 11.2,19.3235956 L11.2,28.6764667 C11.2,32.0960444 14.072192,34.8888889 17.601056,34.8888889 L35.9111111,34.8888889 C36.4020309,34.8888889 36.8,34.4909198 36.8,34 L36.8,19.3235956 C36.8,15.90394 33.92784,13.1111111 30.39888,13.1111111 Z M30.4,23.3333333 L30.4,24.6666667 C30.4,25.1575864 30.0020309,25.5555556 29.5111111,25.5555556 L28.0888889,25.5555556 C27.5979691,25.5555556 27.2,25.1575864 27.2,24.6666667 L27.2,23.3333333 C27.2,22.8424136 27.5979691,22.4444444 28.0888889,22.4444444 L29.5111111,22.4444444 C30.0020309,22.4444444 30.4,22.8424136 30.4,23.3333333 Z M20.8,23.3333333 L20.8,24.6666667 C20.8,25.1575864 20.4020309,25.5555556 19.9111111,25.5555556 L18.4888889,25.5555556 C17.9979691,25.5555556 17.6,25.1575864 17.6,24.6666667 L17.6,23.3333333 C17.6,22.8424136 17.9979691,22.4444444 18.4888889,22.4444444 L19.9111111,22.4444444 C20.4020309,22.4444444 20.8,22.8424136 20.8,23.3333333 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-C11B68B1-4C37-4B2A-8415-673BFE18A4A5" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/状态栏/消息/默认_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M8,19.3235956 C8,14.1743178 12.282464,10 17.601056,10 L30.39888,10 C35.70144,10 40,14.19188 40,19.3235956 L40,34.4444444 C40,36.4081236 38.4081236,38 36.4444444,38 L17.601056,38 C12.298544,38 8,33.8080889 8,28.6764667 L8,19.3235956 Z M36.8,34 L36.8,19.3235956 C36.8,15.90394 33.92784,13.1111111 30.39888,13.1111111 L17.601056,13.1111111 C14.055328,13.1111111 11.2,15.8871244 11.2,19.3235956 L11.2,28.6764667 C11.2,32.0960444 14.072192,34.8888889 17.601056,34.8888889 L35.9111111,34.8888889 C36.4020309,34.8888889 36.8,34.4909198 36.8,34 Z M28.0888889,22.4444444 L29.5111111,22.4444444 C30.0020309,22.4444444 30.4,22.8424136 30.4,23.3333333 L30.4,24.6666667 C30.4,25.1575864 30.0020309,25.5555556 29.5111111,25.5555556 L28.0888889,25.5555556 C27.5979691,25.5555556 27.2,25.1575864 27.2,24.6666667 L27.2,23.3333333 C27.2,22.8424136 27.5979691,22.4444444 28.0888889,22.4444444 Z M18.4888889,22.4444444 L19.9111111,22.4444444 C20.4020309,22.4444444 20.8,22.8424136 20.8,23.3333333 L20.8,24.6666667 C20.8,25.1575864 20.4020309,25.5555556 19.9111111,25.5555556 L18.4888889,25.5555556 C17.9979691,25.5555556 17.6,25.1575864 17.6,24.6666667 L17.6,23.3333333 C17.6,22.8424136 17.9979691,22.4444444 18.4888889,22.4444444 Z" id="形状"></path>
        </g>
    </g>
</svg>`, uo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>F5C993C9-B90B-5F04-A3CD-01A46DD5E115</title>
    <defs>
        <path d="M23.7902842,20.0344306 C25.0469174,20.2100307 25.8070184,20.9673117 26.070587,22.3062735 C27.8966946,31.583124 31.2953479,38.4149186 36.2665469,42.8016572 L36.2662839,42.8019562 C36.3726059,42.8957789 36.4678702,42.9997339 36.5520769,43.1138212 C36.6362842,43.2279086 36.7075485,43.3495769 36.7658699,43.4788262 C36.8241912,43.6080762 36.8682669,43.7420142 36.8980969,43.8806402 C36.9279255,44.0192649 36.9428399,44.1594759 36.9428399,44.3012732 C36.9428399,44.3667626 36.9396295,44.4320949 36.9332089,44.4972702 C36.9267902,44.5624436 36.9171925,44.6271449 36.9044159,44.6913742 C36.8916405,44.7556056 36.8757472,44.8190559 36.8567359,44.8817252 C36.8377259,44.9443946 36.8156895,45.0059809 36.7906269,45.0664842 C36.7655655,45.1269909 36.7375995,45.1861226 36.7067289,45.2438792 C36.6758562,45.3016352 36.6422282,45.3577386 36.6058449,45.4121892 C36.5694615,45.4666446 36.5304965,45.5191839 36.4889499,45.5698072 C36.4474052,45.6204306 36.4034782,45.6688956 36.3571689,45.7152022 C36.3108609,45.7615116 36.2623945,45.8054392 36.2117699,45.8469852 C36.1611465,45.8885312 36.1086082,45.9274952 36.0541549,45.9638772 C35.9997035,46.0002612 35.9435992,46.0338889 35.8858419,46.0647602 C35.8280865,46.0956316 35.7689562,46.1235979 35.7084509,46.1486592 C35.6479475,46.1737226 35.5863612,46.1957599 35.5236919,46.2147712 C35.4610225,46.2337826 35.3975722,46.2496752 35.3333409,46.2624492 C35.2691102,46.2752259 35.2044082,46.2848242 35.1392349,46.2912442 C35.0740609,46.2976636 35.0087289,46.3008732 34.9432389,46.3008732 C34.8224295,46.3008719 34.7026045,46.2900119 34.5837639,46.2682932 C34.4649232,46.2465752 34.3490032,46.2143526 34.2360039,46.1716252 C34.1230032,46.1288952 34.0147642,46.0763572 33.9112869,46.0140112 C33.8078089,45.9516652 33.7107785,45.8805256 33.6201959,45.8005922 L33.6199299,45.8008942 C28.7167025,41.4741336 25.1878323,35.1963411 23.0333193,26.9675169 C22.9090893,27.2383891 22.7869027,27.5013996 22.6667593,27.7565484 C22.4260274,28.2677907 22.3499855,28.7811306 22.4386337,29.296568 C24.2861615,40.0389402 26.5901789,47.6358142 29.3506859,52.0871902 C38.7324165,44.7154002 48.7478229,43.3026566 59.3969049,47.8489592 C60.3741969,48.2661852 61.0484712,48.9747266 61.4197279,49.9745832 C61.7822792,50.9509912 61.7464845,51.9145766 61.3123439,52.8653392 L59.6673939,56.4677712 C58.9892779,57.9528379 57.8377642,58.6953712 56.2128529,58.6953712 L31.2505489,58.6953712 C30.2420035,58.6953712 29.3862932,58.3536216 28.6834181,57.6701222 C24.3414641,53.4478629 20.9458282,44.2160069 18.4965104,29.9745541 C18.2654665,28.6311621 18.4492584,27.323813 19.0478862,26.052507 C19.6303943,24.8154331 20.2659347,23.3788126 20.9545074,21.7426455 C21.5121536,20.4175821 22.4574126,19.8481771 23.7902842,20.0344306 Z M32.5238519,54.6953712 L56.0794379,54.6953712 L57.5744029,51.4214042 C48.7399062,47.7366176 40.3897225,48.8279399 32.5238519,54.6953712 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-C626371D-5590-4361-A7E6-47CA6EA72606" stroke="none" fill="none" fill-rule="evenodd">
        <g id="首页/dock/icon/座椅" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M32.5238519,54.6953712 L56.0794379,54.6953712 L57.5744029,51.4214042 C48.7399062,47.7366176 40.3897225,48.8279399 32.5238519,54.6953712 Z M29.3506859,52.0871902 C38.7324165,44.7154002 48.7478229,43.3026566 59.3969049,47.8489592 C60.3741969,48.2661852 61.0484712,48.9747266 61.4197279,49.9745832 C61.7822792,50.9509912 61.7464845,51.9145766 61.3123439,52.8653392 L59.6673939,56.4677712 C58.9892779,57.9528379 57.8377642,58.6953712 56.2128529,58.6953712 L31.2505489,58.6953712 C30.2420035,58.6953712 29.3862932,58.3536216 28.6834181,57.6701222 C24.3414641,53.4478629 20.9458282,44.2160069 18.4965104,29.9745541 C18.2654665,28.6311621 18.4492584,27.323813 19.0478862,26.052507 C19.6303943,24.8154331 20.2659347,23.3788126 20.9545074,21.7426455 C21.5121536,20.4175821 22.4574126,19.8481771 23.7902842,20.0344306 C25.0469174,20.2100307 25.8070184,20.9673117 26.070587,22.3062735 C27.8966946,31.583124 31.2953479,38.4149186 36.2665469,42.8016572 L36.2662839,42.8019562 C36.3726059,42.8957789 36.4678702,42.9997339 36.5520769,43.1138212 C36.6362842,43.2279086 36.7075485,43.3495769 36.7658699,43.4788262 C36.8241912,43.6080762 36.8682669,43.7420142 36.8980969,43.8806402 C36.9279255,44.0192649 36.9428399,44.1594759 36.9428399,44.3012732 C36.9428399,44.3667626 36.9396295,44.4320949 36.9332089,44.4972702 C36.9267902,44.5624436 36.9171925,44.6271449 36.9044159,44.6913742 C36.8916405,44.7556056 36.8757472,44.8190559 36.8567359,44.8817252 C36.8377259,44.9443946 36.8156895,45.0059809 36.7906269,45.0664842 C36.7655655,45.1269909 36.7375995,45.1861226 36.7067289,45.2438792 C36.6758562,45.3016352 36.6422282,45.3577386 36.6058449,45.4121892 C36.5694615,45.4666446 36.5304965,45.5191839 36.4889499,45.5698072 C36.4474052,45.6204306 36.4034782,45.6688956 36.3571689,45.7152022 C36.3108609,45.7615116 36.2623945,45.8054392 36.2117699,45.8469852 C36.1611465,45.8885312 36.1086082,45.9274952 36.0541549,45.9638772 C35.9997035,46.0002612 35.9435992,46.0338889 35.8858419,46.0647602 C35.8280865,46.0956316 35.7689562,46.1235979 35.7084509,46.1486592 C35.6479475,46.1737226 35.5863612,46.1957599 35.5236919,46.2147712 C35.4610225,46.2337826 35.3975722,46.2496752 35.3333409,46.2624492 C35.2691102,46.2752259 35.2044082,46.2848242 35.1392349,46.2912442 C35.0740609,46.2976636 35.0087289,46.3008732 34.9432389,46.3008732 C34.8224295,46.3008719 34.7026045,46.2900119 34.5837639,46.2682932 C34.4649232,46.2465752 34.3490032,46.2143526 34.2360039,46.1716252 C34.1230032,46.1288952 34.0147642,46.0763572 33.9112869,46.0140112 C33.8078089,45.9516652 33.7107785,45.8805256 33.6201959,45.8005922 L33.6199299,45.8008942 C28.7167025,41.4741336 25.1878323,35.1963411 23.0333193,26.9675169 C22.9090893,27.2383891 22.7869027,27.5013996 22.6667593,27.7565484 C22.4260274,28.2677907 22.3499855,28.7811306 22.4386337,29.296568 C24.2861615,40.0389402 26.5901789,47.6358142 29.3506859,52.0871902 Z" id="形状"></path>
        </g>
    </g>
</svg>`, fo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C1DA117C-0A28-5DAD-B89E-DF67EFC585E7</title>
    <defs>
        <path d="M41.332853,21.1900238 C42.729999,21.8938023 43.428572,23.0278878 43.428572,24.5922804 L43.428572,55.407722 C43.428572,56.9721147 42.729999,58.1062 41.332853,58.809978 C39.935705,59.5137593 38.6085923,59.4000637 37.351515,58.468891 L26.5185089,50.444443 L22.4285722,50.444443 C20.3772292,50.444443 18.626298,49.719183 17.1757785,48.268663 C15.7252595,46.818145 15,45.0672143 15,43.015871 L15,36.984129 C15,34.9327857 15.7252592,33.1818547 17.1757781,31.731336 C18.6262972,30.2808162 20.3772286,29.5555563 22.4285722,29.5555563 L26.5185108,29.5555563 L37.351515,21.5311089 C38.6085937,20.5999398 39.9357063,20.4862448 41.332853,21.1900238 Z M28.728937,32.89607 C28.1353997,33.3357273 27.4693116,33.555556 26.7306728,33.555556 L22.4285722,33.555556 C21.481798,33.555556 20.6736758,33.8902913 20.0042055,34.559762 C19.3347351,35.2292327 19,36.037355 19,36.984129 L19,43.015871 C19,45.3015857 20.1428574,46.444443 22.4285722,46.444443 L26.7306728,46.444443 C27.4693116,46.444443 28.1353997,46.664272 28.728937,47.10393 L39.428572,55.029591 L39.428572,24.9704142 Z M52.781838,28.9238635 C52.847025,28.9302838 52.9117402,28.9398832 52.9759836,28.9526616 C53.0402275,28.9654405 53.1036907,28.9813373 53.1663731,29.0003521 C53.229055,29.0193665 53.2906539,29.0414066 53.3511695,29.0664725 C53.4116866,29.0915399 53.4708292,29.1195124 53.5285972,29.1503901 C53.5863653,29.1812677 53.6424808,29.214902 53.6969438,29.2512928 C53.7514077,29.2876846 53.8039568,29.3266577 53.8545911,29.3682122 C53.9052259,29.4097672 53.9537015,29.4537029 54.000018,29.5000193 C55.3924083,30.8924096 56.4653861,32.4982195 57.2189496,34.3174508 C57.9725163,36.1366855 58.3493078,38.0308593 58.3493242,39.9999722 C58.3493456,41.9690876 57.972591,43.8632546 57.2190605,45.6824733 C56.4655323,47.5016934 55.3925853,49.1074836 54.0002223,50.4998466 C53.9539049,50.546164 53.9054301,50.590101 53.8547952,50.6316548 C53.8041607,50.6732082 53.7516115,50.7121804 53.6971478,50.7485714 C53.642685,50.7849633 53.5865695,50.8185976 53.5288013,50.8494741 C53.4710339,50.8803525 53.4118911,50.9083242 53.3513726,50.9333893 C53.290857,50.9584562 53.2292581,50.9804972 53.1665759,50.9995123 C53.1038947,51.0185264 53.0404318,51.0344221 52.9761874,51.0471995 C52.9119439,51.0599807 52.8472286,51.0695814 52.7820414,51.0760014 C52.7168541,51.0824205 52.6515092,51.0856296 52.5860066,51.0856287 C52.520505,51.0856306 52.4551603,51.0824217 52.3899726,51.0760021 C52.3247858,51.0695825 52.26007,51.0599824 52.1958251,51.0472017 C52.1315816,51.0344242 52.0681195,51.0185282 52.0054387,50.9995137 C51.9427556,50.9804996 51.8811562,50.9584581 51.8206406,50.9333893 C51.760125,50.9083252 51.7009826,50.8803539 51.6432134,50.8494755 C51.5854461,50.818598 51.5293303,50.7849626 51.4748661,50.7485693 C51.4204038,50.7121797 51.3678549,50.6732077 51.3172195,50.6316534 C51.2665873,50.5900986 51.2181123,50.5461623 51.1717945,50.4998445 C51.1254785,50.4535285 51.0815429,50.4050533 51.0399877,50.3544188 C50.9984319,50.3037838 50.959459,50.251234 50.923069,50.1967693 C50.8866784,50.1423079 50.8530444,50.0861931 50.822167,50.0284249 C50.79129,49.9706561 50.763318,49.911513 50.7382511,49.8509955 C50.7131841,49.7904808 50.6911436,49.7288819 50.6721295,49.6661988 C50.6531135,49.6035176 50.6372166,49.5400545 50.6244387,49.4758096 C50.6116599,49.4115685 50.6020602,49.3468541 50.5956397,49.2816664 C50.589221,49.2164796 50.5860112,49.151134 50.5860103,49.0856295 C50.5860103,49.0201278 50.5892201,48.9547836 50.5956397,48.8895969 C50.6020611,48.8244092 50.611661,48.7596931 50.6244394,48.6954487 C50.6372187,48.6312052 50.6531154,48.5677424 50.6721295,48.5050602 C50.6911446,48.442378 50.7131851,48.3807786 50.7382511,48.3202621 C50.7633185,48.2597469 50.7912909,48.2006052 50.8221684,48.142837 C50.8530454,48.0850682 50.8866796,48.0289518 50.9230711,47.9744876 C50.9594626,47.9200253 50.9984355,47.8674773 51.0399898,47.8168438 C51.0815446,47.7662098 51.1254806,47.717734 51.171798,47.6714167 C52.1890791,46.6541375 52.9729894,45.4809215 53.5235291,44.1517687 C54.0740752,42.8226093 54.3493406,41.4386915 54.3493253,40.0000152 C54.3493119,38.5613265 54.0740173,37.1773913 53.5234414,35.8482097 C52.972865,34.5190238 52.1889148,33.3457704 51.1715909,32.3284464 C51.1252758,32.2821314 51.0813398,32.2336556 51.0397842,32.1830206 C50.9982302,32.1323867 50.9592574,32.0798377 50.9228657,32.0253737 C50.8864748,31.9709109 50.8528405,31.9147954 50.8219627,31.8570274 C50.7910851,31.7992593 50.7631126,31.7401167 50.7380453,31.6795996 C50.7129787,31.6190836 50.6909382,31.5574847 50.6719237,31.4948029 C50.6529095,31.4321209 50.6370129,31.3686579 50.624234,31.304414 C50.611455,31.2401703 50.6018551,31.1754547 50.5954343,31.1102672 C50.5890144,31.0450807 50.5858042,30.979736 50.5858037,30.9142329 C50.5858041,30.848731 50.589014,30.7833861 50.5954337,30.7181983 C50.6018538,30.6530111 50.6114533,30.5882954 50.6242323,30.5240513 C50.6370115,30.4598079 50.6529081,30.3963452 50.6719221,30.3336631 C50.6909364,30.2709807 50.7129768,30.2093814 50.7380435,30.1488651 C50.7631106,30.0883493 50.7910833,30.0292078 50.8219618,29.9714405 C50.8528387,29.9136718 50.8864726,29.8575557 50.9228636,29.803092 C50.9592554,29.7486294 50.9982283,29.6960809 51.0397824,29.6454467 C51.081337,29.5948128 51.125273,29.5463372 51.1715909,29.5000193 C51.2179074,29.4537027 51.2663832,29.4097671 51.3170175,29.368213 C51.3676513,29.3266584 51.4201997,29.2876851 51.4746624,29.2512932 C51.529126,29.2149023 51.5852419,29.1812681 51.6430102,29.1503907 C51.700778,29.1195127 51.7599198,29.0915402 51.8204357,29.0664729 C51.8809521,29.0414062 51.9425511,29.0193655 52.0052328,29.000351 C52.0679155,28.9813373 52.1313786,28.9654408 52.1956221,28.9526615 C52.259866,28.9398827 52.3245813,28.930283 52.3897682,28.9238624 C52.454956,28.9174428 52.5203009,28.9142327 52.585803,28.9142323 C52.6513055,28.9142323 52.7166505,28.9174428 52.781838,28.9238635 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="首页/dock/icon/声音" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="编组" transform="translate(15, 20.7356)">
                <path d="M11.5185089,29.7088418 L22.351515,37.7332898 C23.6085923,38.6644625 24.935705,38.7781581 26.332853,38.0743768 C27.729999,37.3705988 28.428572,36.2365135 28.428572,34.6721208 L28.428572,3.85667919 C28.428572,2.29228659 27.729999,1.15820105 26.332853,0.454422571 C24.9357063,-0.249356409 23.6085937,-0.135661383 22.351515,0.795507651 L11.5185108,8.81995509 L7.4285722,8.81995509 C5.3772286,8.81995509 3.62629725,9.54521499 2.17577815,10.9957348 C0.72525925,12.4462535 0,14.1971845 0,16.2485278 L0,22.2802698 C0,24.3316131 0.725259503,26.0825438 2.17577851,27.5330618 C3.62629797,28.9835818 5.3772292,29.7088418 7.4285722,29.7088418 L11.5185089,29.7088418 Z M24.428572,34.2939898 L13.728937,26.3683288 C13.1353997,25.9286708 12.4693116,25.7088418 11.7306728,25.7088418 L7.4285722,25.7088418 C5.1428574,25.7088418 4,24.5659845 4,22.2802698 L4,16.2485278 C4,15.3017538 4.3347351,14.4936315 5.0042055,13.8241608 C5.67367577,13.1546901 6.481798,12.8199548 7.4285722,12.8199548 L11.7306728,12.8199548 C12.4693116,12.8199548 13.1353997,12.6001261 13.728937,12.1604688 L24.428572,4.23481299 L24.428572,34.2939898 Z" id="形状"></path>
                <g transform="translate(37.5859, 19.2643) rotate(45) translate(-37.5859, -19.2643)translate(29.1613, 10.8398)" id="路径">
                    <path d="M12.8492648,14.8489718 C12.8492661,13.4103205 12.5739855,12.0264232 12.0234228,10.6972799 C11.4728601,9.36812735 10.6889245,8.19490764 9.67161583,7.17762072 C8.65429985,6.16032367 7.48104721,5.37639642 6.15185789,4.82583896 C4.82266525,4.27527897 3.43871327,4 2,4 C1.93450063,4 1.86915563,3.99678991 1.80396697,3.99036978 C1.7387803,3.98394931 1.67406464,3.97434954 1.60981997,3.96157048 C1.54557664,3.94879168 1.48211397,3.93289511 1.41943198,3.91388078 C1.35674998,3.89486638 1.29515031,3.87282578 1.23463298,3.84775898 C1.17411698,3.82269245 1.11497498,3.79472045 1.05720698,3.76384298 C0.999438983,3.73296525 0.943323317,3.69933075 0.888859985,3.66293948 C0.834396652,3.62654842 0.781847653,3.58757572 0.731212987,3.54602139 C0.680579655,3.50446712 0.632103989,3.46053135 0.58578599,3.41421409 C0.539469324,3.36789696 0.495533325,3.31942136 0.453977992,3.26878729 C0.412423326,3.21815322 0.373450327,3.16560443 0.337058994,3.11114089 C0.300668328,3.05667769 0.267033995,3.00056216 0.236155996,2.9427943 C0.205277996,2.8850261 0.177305664,2.82588383 0.152238997,2.7653675 C0.127172998,2.7048513 0.105133332,2.6432522 0.0861199985,2.5805702 C0.0671046655,2.51788834 0.0512073325,2.45442544 0.0384279993,2.39018151 C0.0256499996,2.32593771 0.0160506664,2.26122231 0.00962999984,2.19603531 C0.00320999995,2.13084818 0,2.06550338 0,2 C0,1.93449845 0.00321033328,1.86915371 0.00963099984,1.80396672 C0.0160509997,1.73877958 0.0256499996,1.67406405 0.0384279993,1.60982012 C0.0512073325,1.54557625 0.0671043322,1.48211335 0.0861189985,1.41943142 C0.105132998,1.35674942 0.127172998,1.29515022 0.152238997,1.23463383 C0.177305664,1.17411743 0.205277663,1.11497523 0.236154996,1.05720723 C0.267033662,0.999439189 0.300668328,0.943323497 0.337058994,0.888860151 C0.373450327,0.834396885 0.412422993,0.7818482 0.453976992,0.731214094 C0.495532325,0.680579988 0.539468324,0.632104306 0.58578499,0.585787046 C0.632102323,0.539469787 0.680578322,0.495533991 0.731212987,0.453979659 C0.781846987,0.412425313 0.834395319,0.37345251 0.888857985,0.337061251 C0.943321317,0.300670011 0.999437316,0.267035558 1.05720598,0.236157892 C1.11497398,0.205280219 1.17411565,0.177308013 1.23463098,0.152241274 C1.29514831,0.127174541 1.35674798,0.10513398 1.41942998,0.0861195909 C1.48211197,0.0671052005 1.54557464,0.0512085428 1.60981797,0.0384296177 C1.67406264,0.0256506932 1.73877864,0.0160510337 1.80396597,0.00963063896 C1.86915397,0.00321024422 1.93449863,0 2,0 C3.96913727,0 5.86332623,0.376769168 7.68256687,1.13031013 C9.50181217,1.88385118 11.1076271,2.95680246 12.5000118,4.34916397 C13.8924018,5.74152368 14.9653744,7.34730775 15.7189297,9.16651619 C16.4724877,10.985724 16.8492647,12.8798772 16.8492647,14.8489758 C16.8492647,14.9144785 16.846056,14.9798235 16.8396347,15.0450108 C16.8332134,15.1101975 16.823613,15.1749128 16.8108337,15.2391568 C16.7980557,15.3034008 16.782159,15.3668634 16.7631437,15.4295448 C16.7441304,15.4922268 16.722089,15.5538261 16.6970197,15.6143428 C16.6719537,15.6748588 16.643982,15.7340011 16.6131047,15.7917698 C16.5822274,15.8495371 16.5485924,15.9056521 16.5121997,15.9601148 C16.4758104,16.0145794 16.4368384,16.0671288 16.3952837,16.1177628 C16.3537284,16.1683961 16.3097917,16.2168711 16.2634737,16.2631878 C16.2171584,16.3095058 16.1686837,16.3534424 16.1180497,16.3949978 C16.0674164,16.4365524 16.0148671,16.4755251 15.9604017,16.5119158 C15.9059397,16.5483078 15.8498251,16.5819421 15.7920577,16.6128188 C15.7342891,16.6436974 15.6751461,16.6716691 15.6146287,16.6967338 C15.5541147,16.7218018 15.4925161,16.7438431 15.4298327,16.7628578 C15.3671514,16.7818718 15.3036877,16.7977678 15.2394417,16.8105458 C15.1751997,16.8233251 15.1104847,16.8329254 15.0452967,16.8393468 C14.9801107,16.8457654 14.9147661,16.8489748 14.8492627,16.8489748 C14.7837621,16.8489748 14.7184177,16.8457648 14.6532297,16.8393448 C14.5880411,16.8329248 14.5233248,16.8233244 14.4590808,16.8105438 C14.3948388,16.7977658 14.3313768,16.7818694 14.2686948,16.7628548 C14.2060128,16.7438394 14.1444131,16.7217981 14.0838958,16.6967308 C14.0233804,16.6716654 13.9642384,16.6436934 13.9064698,16.6128148 C13.8487011,16.5819388 13.7925851,16.5483044 13.7381218,16.5119118 C13.6836604,16.4755224 13.6311124,16.4365504 13.5804778,16.3949958 C13.5298451,16.3534404 13.4813691,16.3095038 13.4350498,16.2631858 C13.3887331,16.2168691 13.3447974,16.1683941 13.3032428,16.1177608 C13.2616888,16.0671254 13.2227158,16.0145761 13.1863238,15.9601128 C13.1499331,15.9056494 13.1162988,15.8495338 13.0854208,15.7917658 C13.0545434,15.7339971 13.0265711,15.6748548 13.0015038,15.6143388 C12.9764384,15.5538228 12.9543984,15.4922238 12.9353838,15.4295418 C12.9163684,15.3668598 12.9004711,15.3033965 12.8876918,15.2391518 C12.8749138,15.1749085 12.8653148,15.1101935 12.8588948,15.0450068 C12.8524748,14.9798195 12.8492648,14.9144745 12.8492648,14.8489718 Z"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, ho = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>FD4E7427-3D95-551D-A84C-C42722139D73</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
    </defs>
    <g id="icon/状态栏/桌面切换/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <g id="编组" stroke-width="1" fill-rule="evenodd" mask="url(#mask-3)">
            <g transform="translate(6.667, 7.5)">
                <rect id="矩形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" fill="none" x="0" y="8.5" width="24" height="19" rx="3"></rect>
                <path d="M27,19 L24,19 L24,22 L27,22 C28.24264,22 29.3033,21.56066 30.18198,20.68198 C31.06066,19.8033 31.5,18.74264 31.5,17.5 L31.5,4.5 C31.5,3.25735973 31.06066,2.19669961 30.18198,1.31801963 C29.3033,0.439339877 28.24264,0 27,0 L9,0 C7.75735927,0 6.6966991,0.439339877 5.81801951,1.31801963 C4.93933977,2.19669948 4.5,3.25735977 4.5,4.5 L4.5,8.5 L7.5,8.5 L7.5,4.5 C7.5,3.5 8,3 9,3 L27,3 C28,3 28.5,3.5 28.5,4.5 L28.5,17.5 C28.5,18.5 28,19 27,19 Z" id="路径" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
                <path d="M14.852107,18.3278134 L22.999807,25.6178617 L25.000191,23.3821383 L16.852491,16.0920894 C16.1812083,15.491468 15.3951983,15.1942774 14.494461,15.2004215 C13.5937243,15.2067581 12.8119077,15.5148104 12.149011,16.1246748 L0.9844152,26.396104 L3.0155848,28.603897 L14.18018,18.3324687 C14.4027467,18.1277066 14.6267223,18.1261548 14.852107,18.3278134 Z" id="路径" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
                <circle id="椭圆形" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" cx="7" cy="14.5" r="2"></circle>
                <path d="M19.5628741,25.0684618 C19.1279299,25.2135519 18.889313,25.6788114 19.0505602,26.1080221 C21.2102663,31.8565497 25.2066347,34.960431 30.1562206,36.02493 C30.4127206,36.080029 30.6811146,36.104032 30.9434136,36.104032 L36.1849136,36.104032 C36.5547176,36.104032 36.7399136,35.65693 36.4784166,35.395432 L31.2541206,30.1711402 C30.9926156,29.9096427 30.5455176,30.0948501 30.5455176,30.4646506 L30.5455176,32.6904306 C26.5494744,31.6456108 23.7694984,29.101918 22.2055894,25.0593523 C22.0401689,24.6317323 21.5728761,24.3979906 21.1379396,24.5430712 L19.5628741,25.0684618 Z" id="路径" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" transform="translate(27.8004, 30.302) scale(-1, 1) translate(-27.8004, -30.302)"></path>
            </g>
        </g>
    </g>
</svg>`, mo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EDE64869-8CBC-5AC1-B60D-860F2DF3C1EE</title>
    <defs>
        <path d="M48,0 L48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-E9F2086B-1BFB-4DA4-8461-E200A0360D10" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/状态栏/wifi/4格_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="icon/statusbar_wlan_56">
                <rect id="容器" fill-opacity="0" x="0" y="0" width="48" height="48"></rect>
                <path d="M23.7857143,30 C24.9115513,30 25.9042999,30.2661769 26.7639601,30.7985307 C27.1317782,31.0263061 27.1964392,31.53208 26.8997522,31.8469587 L24.2921748,34.6144228 C24.0219127,34.9012563 23.5660615,34.9017908 23.2951276,34.6155917 L20.6741662,31.8469587 C20.3758528,31.5318375 20.4446134,31.0224975 20.8138625,30.7945776 C21.6720501,30.2648592 22.6626674,30 23.7857143,30 Z M23.79427,24 C26.4240246,24 28.8564579,24.8082532 30.7733192,26.1686115 C31.1310572,26.4229535 31.1889668,26.9269151 30.8981504,27.2499216 L29.6423184,28.64476 C29.3582343,28.9602889 28.8881885,29.0238933 28.5342539,28.7893884 C28.5178068,28.7784911 28.5020233,28.7681861 28.4869034,28.7584734 C27.1933877,27.9275479 25.571023,27.4285714 23.79427,27.4285714 C22.0275568,27.4285714 20.4134921,27.9219248 19.1235956,28.7444195 C19.1007085,28.7590133 19.0763597,28.7749164 19.0505491,28.7921289 C18.697818,29.0273569 18.229903,28.9598415 17.9462217,28.64476 L16.7173003,27.279811 C16.4134309,26.9423067 16.46634,26.4151668 16.8372054,26.1530511 C18.7537468,24.8010718 21.1762243,24 23.79427,24 Z M23.79427,18 C27.9233758,18 31.718092,19.3887639 34.6818402,21.7052548 C35.0679523,22.0074221 35.1123846,22.5677787 34.7875725,22.9287433 L33.6228622,24.2230892 C33.3240248,24.5551881 32.8200014,24.599357 32.4667358,24.3258668 C32.4468433,24.3104665 32.4279172,24.2959563 32.4099574,24.2823363 C30.0581843,22.4988386 27.0629546,21.4285714 23.79427,21.4285714 C20.5270008,21.4285714 17.5329496,22.497912 15.181638,24.2800199 C15.1635943,24.2936956 15.1445802,24.3082654 15.1245956,24.3237295 C14.7707116,24.5975644 14.2649835,24.5557085 13.9656779,24.2230892 L12.8099269,22.9386998 C12.4806015,22.5727196 12.5228385,22.0053113 12.9107332,21.7021044 C15.8770878,19.3863352 19.6687765,18 23.79427,18 Z M23.79427,12 C29.4390761,12 34.6167141,13.947644 38.6366791,17.1859753 C38.646503,17.1938891 38.6704363,17.2137634 38.708479,17.2455982 C39.0792854,17.5558954 39.1244119,18.1105659 38.8009538,18.4699495 L37.6451384,19.7541377 C37.3406858,20.0924048 36.8248579,20.1316292 36.4716317,19.8446671 C36.4334413,19.813641 36.3982051,19.7853292 36.3659233,19.7597316 C32.955674,17.0556021 28.5761829,15.4285714 23.79427,15.4285714 C19.0121039,15.4285714 14.6324022,17.0557745 11.2220749,19.7601612 C11.1898567,19.7857102 11.1546896,19.8139679 11.1165736,19.8449343 C10.763438,20.13183 10.2486396,20.0915679 9.94425986,19.7533862 L8.78843502,18.4692048 C8.46182684,18.1063262 8.51104586,17.5456254 8.88919321,17.2368239 C8.91131536,17.2187585 8.93233521,17.2017038 8.95225277,17.1856597 C12.9721624,13.9475175 18.1496473,12 23.79427,12 Z" id="形状备份-6" fill-rule="nonzero"></path>
            </g>
        </g>
    </g>
</svg>`, po = `<?xml version='1.0' encoding='UTF-8'?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="48px" height="48px" viewBox="0 0 48 48" version="1.1">
    <title>DB638D8F-1604-5F4F-9B7C-457880BD01C8</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1" />
    </defs>
    <g id="functional-svg-ED812415-BFAD-4A52-B2BE-2ED601289075" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/状态栏/移动数据/5G_5格_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <rect id="容器" fill-opacity="0" x="0" y="0" width="48" height="48" />
            <g id="icon" stroke-width="1" transform="translate(6.8571, 10.2857)">
                <rect id="矩形" x="0" y="18" width="4.28571429" height="7.71428571" rx="1.71428571" />
                <rect id="矩形备份-57" x="7.71428571" y="16.2857143" width="4.28571429" height="9.42857143" rx="1.71428571" />
                <rect id="矩形备份-58" x="15.4285714" y="10.2857143" width="4.28571429" height="15.4285714" rx="1.71428571" />
                <rect id="矩形备份-59" x="23.1428571" y="4.28571429" width="4.28571429" height="21.4285714" rx="1.71428571" />
                <rect id="矩形备份-60" x="30.8571429" y="0" width="4.28571429" height="25.7142857" rx="1.71428571" />
            </g>
            <g id="g" stroke-width="1" transform="translate(4.9286, 7.7143)">
                <path d="M12.2044072,12.9942857 C11.3924072,12.9942857 10.7056929,12.8441429 10.1442644,12.5438571 C9.5828358,12.2435714 9.1528358,11.8182857 8.85426437,11.268 C8.55569294,10.7177143 8.3918358,10.0731429 8.36269294,9.33428571 C8.35355008,8.92971429 8.34897866,8.50057143 8.34897866,8.04685714 C8.34897866,7.59314286 8.35355008,7.16228571 8.36269294,6.75428571 C8.3918358,6.01485714 8.55612151,5.374 8.85555008,4.83171429 C9.15497866,4.28942857 9.58812151,3.86857143 10.1549787,3.56914286 C10.7218358,3.26971429 11.4049787,3.12 12.2044072,3.12 C12.8524072,3.12 13.4124072,3.21114286 13.8844072,3.39342857 C14.3564072,3.57571429 14.7461215,3.80671429 15.0535501,4.08642857 C15.3609787,4.36614286 15.5909787,4.65585714 15.7435501,4.95557143 C15.8961215,5.25528571 15.9769787,5.52171429 15.9861215,5.75485714 C15.9935501,5.83714286 15.9694072,5.90428571 15.9136929,5.95628571 C15.8579787,6.00828571 15.7852644,6.03428571 15.6955501,6.03428571 L14.8821215,6.03428571 C14.7964072,6.03428571 14.7331215,6.015 14.6922644,5.97642857 C14.6514072,5.93785714 14.6118358,5.87342857 14.5735501,5.78314286 C14.4924072,5.54428571 14.3581215,5.31085714 14.1706929,5.08285714 C13.9832644,4.85485714 13.7308358,4.66567857 13.4134072,4.51532143 C13.0959787,4.36496429 12.6929787,4.28978571 12.2044072,4.28978571 C11.4798358,4.28978571 10.8950858,4.48582143 10.4501572,4.87789286 C10.0052287,5.26996429 9.76619294,5.91828571 9.73305008,6.82285714 C9.70562151,7.63371429 9.70562151,8.448 9.73305008,9.26571429 C9.76619294,10.1748571 10.0069429,10.8286071 10.4553001,11.2269643 C10.9036572,11.6253214 11.4901215,11.8245 12.2146929,11.8245 C12.6958358,11.8245 13.1272644,11.7348929 13.5089787,11.5556786 C13.8906929,11.3764643 14.1912644,11.1004286 14.4106929,10.7275714 C14.6301215,10.3547143 14.7398358,9.87942857 14.7398358,9.30171429 L14.7398358,8.73085714 L12.6801215,8.73085714 C12.5869787,8.73085714 12.5112644,8.69985714 12.4529787,8.63785714 C12.3946929,8.57585714 12.3655501,8.49828571 12.3655501,8.40514286 L12.3655501,7.96371429 C12.3655501,7.86314286 12.3946929,7.78371429 12.4529787,7.72542857 C12.5112644,7.66714286 12.5869787,7.638 12.6801215,7.638 L15.7718358,7.638 C15.8724072,7.638 15.9518358,7.66714286 16.0101215,7.72542857 C16.0684072,7.78371429 16.0975501,7.86314286 16.0975501,7.96371429 L16.0975501,9.27857143 C16.0975501,10.0271429 15.9428358,10.6802857 15.6334072,11.238 C15.3239787,11.7957143 14.8781215,12.2278571 14.2958358,12.5344286 C13.7135501,12.841 13.0164072,12.9942857 12.2044072,12.9942857 Z" id="路径" fill-rule="nonzero" />
                <g id="5"><path d="M4.4306208104 13.1422857141375Q3.34462081153125 13.1422857141375 2.599335098021875 12.761714285962501Q1.8540493845125 12.3811428577875 1.461906527778125 11.776428572703125Q1.06976367104375 11.17171428761875 1.0423350996437502 10.50485714545625Q1.0311922425125 10.38142857415625 1.114763670996875 10.309000002803124Q1.19833509948125 10.236571431449999 1.32176367078125 10.236571431449999H2.0529065271625Q2.1831922413125002 10.236571431449999 2.2774779555 10.296571431387498Q2.3717636696875 10.356571431325 2.4240493839187502 10.53400000256875Q2.56976366948125 11.04142857346875 2.8744779548781247 11.3628571445625Q3.179192240275 11.68428571565625 3.585049382709375 11.82828571550625Q3.99090652514375 11.97228571535625 4.43319223896875 11.97228571535625Q5.0203350955 11.97228571535625 5.507620809278125 11.73142857275Q5.99490652305625 11.49057143014375 6.2841922370406245 11.020000002062499Q6.573477951025 10.549428573981249 6.573477951025 9.87400000325625Q6.573477951025 9.253428575331249 6.288049379893749 8.812000004362499Q6.0026208087625 8.37057143339375 5.516620809268749 8.130142862215624Q5.030620809775 7.8897142910374995 4.43319223896875 7.8897142910374995Q3.9797636680125 7.8897142910374995 3.687906525459375 7.999000005209375Q3.39604938290625 8.10828571938125 3.2010493831093747 8.2548571478Q3.0060493833125 8.40142857621875 2.8483350977625 8.510714290390624Q2.6906208122125 8.620000004562499 2.4969065267 8.620000004562499H1.7846208131562502Q1.66119224185625 8.620000004562499 1.566477956240625 8.5308571475125Q1.4717636706250001 8.4417142904625 1.48290652775625 8.3182857191625L1.9200493844437498 3.7437142953562503Q1.9363350987125 3.5774285812437494 2.0271922414750003 3.4887142956218744Q2.1180493842375 3.4000000099999994 2.2654779555125 3.4000000099999994H7.04747795053125Q7.1871922361000005 3.4000000099999994 7.2746208074375005 3.4874285813374994Q7.362049378775 3.5748571526749995 7.362049378775 3.71457143824375V4.255428580537499Q7.362049378775 4.39514286610625 7.2746208074375005 4.48257143744375Q7.1871922361000005 4.57000000878125 7.04747795053125 4.57000000878125H3.0986208117875L2.84404938348125 7.270857148825Q3.03862081185 7.1440000061 3.4573350971281247 6.9742857205625Q3.87604938240625 6.804571435025 4.626049381625 6.804571435025Q5.30147795235 6.804571435025 5.8980493803 7.0098571490968755Q6.49462080825 7.21514286316875 6.957906522053125 7.612428577040625Q7.42119223585625 8.0097142909125 7.68004937844375 8.580142861746875Q7.93890652103125 9.15057143258125 7.93890652103125 9.8920000032375Q7.93890652103125 10.9308571450125 7.484192235790625 11.65685714425625Q7.0294779505500005 12.3828571435 6.239620808515625 12.76257142881875Q5.44976366648125 13.1422857141375 4.4306208104 13.1422857141375Z" fill-rule="nonzero" /></g>
            </g>
        </g>
    </g>
</svg>`, go = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>19E2145B-8C6F-5D12-B30D-6D8C75214D77</title>
    <defs>
        <path d="M36.6666667,36.6666667 L3.33333333,36.6666667 L3.33333333,3.33333333 L36.6666667,3.33333333 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="33.3333333" height="33.3333333"></rect>
    </defs>
    <g id="functional-svg-FA7BB3B0-A69A-4682-810F-68C9180218FD" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/车模桌面/后尾门控制" xlink:href="#path-1">
            <g id="Clipped" transform="translate(3.3333, 3.3333)">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M26.2063342,8.03182007 L26.1107125,7.93618916 C26.1043433,7.92994224 26.0980367,7.92363449 26.09179,7.91726591 L24.424745,6.25010191 L21.8818683,6.25010191 L18.5028092,8.09336382 L28.7620558,14.2490143 C29.0130633,14.3993135 29.1666667,14.6706652 29.1666667,14.9633793 L29.1666667,18.7503577 C29.1666667,19.691486 28.98458,20.5926024 28.6204033,21.4537068 C28.2688578,22.2848018 27.7729472,23.0204449 27.1326717,23.660636 C26.49231,24.3009965 25.7566669,24.7969071 24.9257425,25.1483677 C24.0699136,25.5103477 23.1743869,25.692429 22.2391625,25.6947152 L22.2222217,25.6947152 C21.4551592,25.6947152 20.8333333,25.0728893 20.8333333,24.3058268 C20.8333333,23.5387643 21.4551592,22.9169368 22.2222217,22.9169368 L22.2358467,22.9170035 C23.3806222,22.9137846 24.3581681,22.5069752 25.1684842,21.6965752 C25.9820308,20.8829429 26.3888042,19.9008704 26.3888042,18.7503577 L26.3888042,16.064301 L16.9764208,10.4167692 L11.9444951,10.4169377 L5.54324683,10.4169377 C4.77618491,10.4169377 4.16666667,9.79980466 4.16666667,9.03274257 L4.16666667,9.02335324 C4.16666667,8.25629116 4.77618491,7.63916016 5.54324717,7.63916016 L11.9444951,7.63916016 L13.5346742,7.63916057 L20.8005283,3.67594408 C21.045305,3.54242967 21.3197092,3.47249353 21.5985633,3.47249353 L24.884925,3.47249353 C25.3269208,3.47249353 25.7508592,3.64796964 26.0634108,3.96052052 L28.0598767,5.95710616 L28.071,5.96822974 L28.1705233,6.06775941 C28.2268478,6.12408285 28.2758625,6.20409241 28.3175675,6.30778807 C28.4191942,6.50471882 28.4722217,6.72310891 28.4722217,6.94471557 C28.4722217,7.71177766 27.8503942,8.33360432 27.0833333,8.33360432 C26.9336142,8.33360432 26.7848775,8.30939607 26.6428867,8.26191666 C26.4829733,8.23224266 26.3300592,8.15554382 26.2063342,8.03182007 Z M13.1944025,29.8612993 C16.2626908,29.8612993 18.7500017,27.3741168 18.7500017,24.3058285 C18.7500017,21.2375402 16.2626908,18.7503577 13.1944025,18.7503577 C10.6057489,18.7503577 8.4306085,20.520886 7.81389908,22.9170243 L5.69449525,22.9169368 C5.67422867,22.9169368 5.654127,22.9175502 5.634223,22.918971 C5.6080255,22.9174852 5.58179517,22.9169368 5.5555555,22.9169368 C4.78849337,22.9169368 4.16666667,23.5387643 4.16666667,24.3058268 C4.16666667,25.0728893 4.78849337,25.6947152 5.5555555,25.6947152 C5.581792,25.6947152 5.60802867,25.6941668 5.634223,25.692681 C5.65413017,25.6941035 5.67422542,25.6947152 5.69449525,25.6947152 L7.81389908,25.6946327 C8.4306085,28.090771 10.6057489,29.8612993 13.1944025,29.8612993 Z M15.15859,22.3415135 C15.7009556,22.8838785 15.9721383,23.5386502 15.9721383,24.3058285 C15.9721383,25.0728368 15.7009556,25.7275235 15.15859,26.2698885 C14.616225,26.8124235 13.9614958,27.083691 13.1944025,27.083691 C12.4273943,27.083691 11.7726652,26.8124235 11.2302153,26.2698885 C10.6878498,25.7275235 10.4166671,25.0728368 10.4166671,24.3058285 C10.4166671,23.5386502 10.6878498,22.8838785 11.2302153,22.3415135 C11.7726652,21.7991485 12.4273943,21.527966 13.1944025,21.527966 C13.9614958,21.527966 14.616225,21.7991485 15.15859,22.3415135 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, vo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>1054C99C-EF8E-5EB8-B086-B6D3347E87DE</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
        <rect id="path-4" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="icon/状态栏/电量/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <g id="Clipped" stroke-width="1" fill-rule="evenodd" mask="url(#mask-3)">
            <g transform="translate(4, 4)">
                <mask id="mask-5" fill="white">
                    <use xlink:href="#path-4"></use>
                </mask>
                <g id="矩形" stroke="none" fill="none"></g>
                <g id="编组" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" mask="url(#mask-5)">
                    <g transform="translate(3, 11)">
                        <rect id="矩形" stroke="#2a2e33" stroke-width="3" fill="none" x="0" y="0" width="31" height="18" rx="4"></rect>
                        <rect id="矩形" stroke="none" fill="#2a2e33" fill-rule="evenodd" x="34" y="5" width="3" height="8" rx="1.5"></rect>
                        <path d="M3,4 L3,14 C3,14.552299 3.44775391,15 4,15 L17,15 L17,3 L4,3 C3.44775391,3 3,3.44771576 3,4 Z" id="路径" stroke="none" fill="color(display-p3 0.071 0.880 0.420)" fill-rule="evenodd"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, yo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="24px" height="26px" viewBox="1 0 24 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>51B5942B-416C-454C-B603-7FB9FFD20950</title>
    <defs>
        <circle id="path-1" cx="60" cy="40" r="16"></circle>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="linearGradient-3">
            <stop stop-color="color(display-p3 0.820 0.859 0.886)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.965 0.992 1.000)" offset="99.9313772%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="linearGradient-4">
            <stop stop-color="color(display-p3 0.820 0.859 0.886)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.941 0.976 1.000)" offset="99.9313772%"></stop>
        </linearGradient>
    </defs>
    <g id="组件库" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="通用/状态栏/默认_88px" transform="translate(-67, -34)">
            <g id="层叠" transform="translate(60, 8)">
                <g id="Clipped" transform="translate(-40, -4)">
                    <mask id="mask-2" fill="white">
                        <use xlink:href="#path-1"></use>
                    </mask>
                    <g id="椭圆形"></g>
                    <g id="编组" mask="url(#mask-2)">
                        <path d="M63.2634356,44.9926414 L63.2635346,45.997261 C63.2636336,46.8298225 63.8741336,47.5364227 64.6979366,47.6573028 C64.8012316,47.6755905 64.9040376,47.6944618 65.0060346,47.7139091 L65.3100356,47.7739791 C65.3603366,47.7842826 65.4105296,47.7947196 65.4604336,47.8053016 L65.7580336,47.870449 C65.8565366,47.8927307 65.9542316,47.9155616 66.0512316,47.9389305 L66.3398366,48.0106697 C66.4352336,48.0351219 66.5299306,48.060112 66.6237336,48.0856208 L66.9029316,48.1637306 C67.0412366,48.2035598 67.1777346,48.2445602 67.3123326,48.2866821 L67.5789336,48.3724403 C67.6669316,48.4015197 67.7540356,48.4310913 67.8403316,48.4611511 L68.0963366,48.5527725 C68.2229306,48.5993003 68.3475346,48.6469001 68.4699326,48.6955413 L68.7120366,48.7941818 C68.7917326,48.8275222 68.8705366,48.8613128 68.9483336,48.8955497 L69.1786346,48.9995727 C69.3681336,49.0873413 69.5512316,49.1778297 69.7278366,49.2708816 L69.9365306,49.3837699 C71.6827316,50.3536491 72.7272336,51.58469 72.7272336,52.9243392 C72.7272336,56.0533404 67.0291366,56.0000006 60.0000346,56.0000006 C52.9709244,56.0000006 47.2727356,56.0533404 47.2727356,52.9243392 C47.2727356,51.4795913 48.4875641,50.1611595 50.4873238,49.1604003 L50.7085648,49.0524902 C50.7459526,49.0347213 50.7835922,49.0170593 50.8214951,48.9995002 L51.0518456,48.8954811 C51.0907326,48.8783721 51.1298752,48.8613624 51.1692543,48.8444709 L51.408432,48.744461 C51.8522339,48.5636024 52.3249321,48.3965606 52.823082,48.2448692 L53.0973053,48.1636695 L53.3764534,48.0855598 C53.4703026,48.0600509 53.5649643,48.0350608 53.6604042,48.0106124 L53.9490242,47.9388694 C53.9975128,47.9271812 54.0461922,47.9156303 54.0950546,47.9042205 L54.3904648,47.8374023 C54.4400635,47.8265419 54.4898453,47.8158226 54.539814,47.8052406 L54.8417244,47.7434692 L55.1478119,47.6851196 C55.199173,47.6756896 55.2507019,47.6664009 55.3023949,47.6572494 C56.126133,47.5363807 56.7366447,46.8297424 56.7366219,45.9971809 L56.7366028,44.9926414 L63.2634356,44.9926414 Z" id="路径" fill="color(display-p3 0.000 0.000 0.000)"></path>
                        <path d="M63.2634356,44.9926414 L63.2635346,45.997261 C63.2636336,46.8298225 63.8741336,47.5364227 64.6979366,47.6573028 C64.8012316,47.6755905 64.9040376,47.6944618 65.0060346,47.7139091 L65.3100356,47.7739791 C65.3603366,47.7842826 65.4105296,47.7947196 65.4604336,47.8053016 L65.7580336,47.870449 C65.8565366,47.8927307 65.9542316,47.9155616 66.0512316,47.9389305 L66.3398366,48.0106697 C66.4352336,48.0351219 66.5299306,48.060112 66.6237336,48.0856208 L66.9029316,48.1637306 C67.0412366,48.2035598 67.1777346,48.2445602 67.3123326,48.2866821 L67.5789336,48.3724403 C67.6669316,48.4015197 67.7540356,48.4310913 67.8403316,48.4611511 L68.0963366,48.5527725 C68.2229306,48.5993003 68.3475346,48.6469001 68.4699326,48.6955413 L68.7120366,48.7941818 C68.7917326,48.8275222 68.8705366,48.8613128 68.9483336,48.8955497 L69.1786346,48.9995727 C69.3681336,49.0873413 69.5512316,49.1778297 69.7278366,49.2708816 L69.9365306,49.3837699 C71.6827316,50.3536491 72.7272336,51.58469 72.7272336,52.9243392 C72.7272336,56.0533404 67.0291366,56.0000006 60.0000346,56.0000006 C52.9709244,56.0000006 47.2727356,56.0533404 47.2727356,52.9243392 C47.2727356,51.4795913 48.4875641,50.1611595 50.4873238,49.1604003 L50.7085648,49.0524902 C50.7459526,49.0347213 50.7835922,49.0170593 50.8214951,48.9995002 L51.0518456,48.8954811 C51.0907326,48.8783721 51.1298752,48.8613624 51.1692543,48.8444709 L51.408432,48.744461 C51.8522339,48.5636024 52.3249321,48.3965606 52.823082,48.2448692 L53.0973053,48.1636695 L53.3764534,48.0855598 C53.4703026,48.0600509 53.5649643,48.0350608 53.6604042,48.0106124 L53.9490242,47.9388694 C53.9975128,47.9271812 54.0461922,47.9156303 54.0950546,47.9042205 L54.3904648,47.8374023 C54.4400635,47.8265419 54.4898453,47.8158226 54.539814,47.8052406 L54.8417244,47.7434692 L55.1478119,47.6851196 C55.199173,47.6756896 55.2507019,47.6664009 55.3023949,47.6572494 C56.126133,47.5363807 56.7366447,46.8297424 56.7366219,45.9971809 L56.7366028,44.9926414 L63.2634356,44.9926414 Z" id="路径" fill="url(#linearGradient-3)"></path>
                        <path d="M64.337479,44.3609655 C64.66378,43.6421665 64.823677,43.4321675 64.968979,43.2877655 C65.765678,42.5120655 66.535378,41.6405675 66.773979,40.5169487 C66.996475,39.4628754 66.77758,38.9097557 66.520981,38.4644661 C66.520981,37.3529969 66.467178,35.7127457 66.196274,34.700428 C64.968979,31.7458172 62.3333359,30.4563103 59.9703674,30.5502377 C57.6074066,30.644165 54.8179856,32.1017762 53.8455277,34.700428 C53.5441017,35.491848 53.4592094,36.7911759 53.4843292,37.8348084 L53.4610024,38.4627266 C53.2295494,38.9010582 53.0016861,39.4576569 53.2259636,40.5152054 C53.4627991,41.6405675 54.2325058,42.5137675 55.0434876,43.2999685 C55.1762581,43.4321675 55.5912857,43.9957655 55.7886467,44.3679655 C56.0416374,44.8445665 57.6857681,47.2918665 60.1234474,47.2918665 C62.5611191,47.2918665 64.011177,45.0798685 64.337479,44.3609655 Z" id="路径" fill="color(display-p3 0.000 0.000 0.000)"></path>
                        <path d="M64.337479,44.3609655 C64.66378,43.6421665 64.823677,43.4321675 64.968979,43.2877655 C65.765678,42.5120655 66.535378,41.6405675 66.773979,40.5169487 C66.996475,39.4628754 66.77758,38.9097557 66.520981,38.4644661 C66.520981,37.3529969 66.467178,35.7127457 66.196274,34.700428 C64.968979,31.7458172 62.3333359,30.4563103 59.9703674,30.5502377 C57.6074066,30.644165 54.8179856,32.1017762 53.8455277,34.700428 C53.5441017,35.491848 53.4592094,36.7911759 53.4843292,37.8348084 L53.4610024,38.4627266 C53.2295494,38.9010582 53.0016861,39.4576569 53.2259636,40.5152054 C53.4627991,41.6405675 54.2325058,42.5137675 55.0434876,43.2999685 C55.1762581,43.4321675 55.5912857,43.9957655 55.7886467,44.3679655 C56.0416374,44.8445665 57.6857681,47.2918665 60.1234474,47.2918665 C62.5611191,47.2918665 64.011177,45.0798685 64.337479,44.3609655 Z" id="路径" fill="url(#linearGradient-4)"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, Co = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, bo = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, xo = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>6A36D63C-F965-5568-990C-D904A13C5BD7</title>
    <g id="navigation-search" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, wo = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Ao = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Lo = /* @__PURE__ */ Object.assign({
  "../../public/hmi-assets/apps-20261112/surround/auto-park.svg": Cr,
  "../../public/hmi-assets/apps-20261112/surround/camera-front-selected.svg": br,
  "../../public/hmi-assets/apps-20261112/surround/camera-front.svg": xr,
  "../../public/hmi-assets/apps-20261112/surround/camera-rear-selected.svg": wr,
  "../../public/hmi-assets/apps-20261112/surround/camera-rear.svg": Ar,
  "../../public/hmi-assets/apps-20261112/surround/corner.svg": Lr,
  "../../public/hmi-assets/apps-20261112/surround/mirror.svg": Sr,
  "../../public/hmi-assets/apps-20261112/surround/settings.svg": Er,
  "../../public/hmi-assets/apps-20261112/surround/top-view.svg": jr,
  "../../public/hmi-assets/apps-20261112/surround/wheel-front-selected.svg": Dr,
  "../../public/hmi-assets/apps-20261112/surround/wheel-front.svg": kr,
  "../../public/hmi-assets/apps-20261112/surround/wheel-rear-selected.svg": Mr,
  "../../public/hmi-assets/apps-20261112/surround/wheel-rear.svg": Br,
  "../../public/hmi-assets/apps-20261112/weather/air.svg": Tr,
  "../../public/hmi-assets/apps-20261112/weather/car-wash.svg": _r,
  "../../public/hmi-assets/apps-20261112/weather/clothing.svg": zr,
  "../../public/hmi-assets/apps-20261112/weather/cold.svg": Nr,
  "../../public/hmi-assets/apps-20261112/weather/daily.svg": Rr,
  "../../public/hmi-assets/apps-20261112/weather/dropdown.svg": Or,
  "../../public/hmi-assets/apps-20261112/weather/exercise.svg": Ur,
  "../../public/hmi-assets/apps-20261112/weather/hourly.svg": qr,
  "../../public/hmi-assets/apps-20261112/weather/lifestyle.svg": Hr,
  "../../public/hmi-assets/apps-20261112/weather/location.svg": Zr,
  "../../public/hmi-assets/apps-20261112/weather/pm.svg": Qr,
  "../../public/hmi-assets/apps-20261112/weather/refresh.svg": Gr,
  "../../public/hmi-assets/apps-20261112/weather/search.svg": Fr,
  "../../public/hmi-assets/apps-20261112/weather/sunrise.svg": Yr,
  "../../public/hmi-assets/apps-20261112/weather/sunset.svg": Vr,
  "../../public/hmi-assets/apps-20261112/weather/temperature-curve.svg": Xr,
  "../../public/hmi-assets/apps-20261112/weather/traffic.svg": $r,
  "../../public/hmi-assets/apps-20261112/weather/uv.svg": Kr,
  "../../public/hmi-assets/apps-20261112/weather/visibility.svg": Jr,
  "../../public/hmi-assets/icons/0DC665B8-3664-494B-A5E6-EE61FF44C7BF.svg": Wr,
  "../../public/hmi-assets/icons/35ABACF6-B1E5-4057-9ED4-CC166C8D75DB.svg": Ir,
  "../../public/hmi-assets/icons/3A02D405-99C2-42DF-9CCA-B56804B457F3.svg": Pr,
  "../../public/hmi-assets/icons/509A478C-6CDC-491D-AE25-4DC4E4B0E0D3.svg": eo,
  "../../public/hmi-assets/icons/56EDA33C-1AED-4C50-B5A0-018B852EEAA1.svg": to,
  "../../public/hmi-assets/icons/5E89F55E-C012-4530-B245-E48B005016EA.svg": ao,
  "../../public/hmi-assets/icons/5E948316-B439-45E2-AAF3-511882F33ED0.svg": no,
  "../../public/hmi-assets/icons/7E594BFB-2DD2-42D3-BE0B-4C42557FE070.svg": io,
  "../../public/hmi-assets/icons/947DCB8D-5B50-4AA1-827A-FC04446DBB4B.svg": lo,
  "../../public/hmi-assets/icons/AAF01DB1-486D-491A-B65D-CC16EAFA9DD1.svg": so,
  "../../public/hmi-assets/icons/AE4351BB-7D2C-468F-8586-58626D7348D2.svg": co,
  "../../public/hmi-assets/icons/AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A.svg": ro,
  "../../public/hmi-assets/icons/C11B68B1-4C37-4B2A-8415-673BFE18A4A5.svg": oo,
  "../../public/hmi-assets/icons/C626371D-5590-4361-A7E6-47CA6EA72606.svg": uo,
  "../../public/hmi-assets/icons/D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25.svg": fo,
  "../../public/hmi-assets/icons/DCA6F526-E052-4D5F-A177-8CEB7AAC38AC.svg": ho,
  "../../public/hmi-assets/icons/E9F2086B-1BFB-4DA4-8461-E200A0360D10.svg": mo,
  "../../public/hmi-assets/icons/ED812415-BFAD-4A52-B2BE-2ED601289075.svg": po,
  "../../public/hmi-assets/icons/FA7BB3B0-A69A-4682-810F-68C9180218FD.svg": go,
  "../../public/hmi-assets/icons/battery-light.svg": vo,
  "../../public/hmi-assets/icons/login-avatar.svg": yo,
  "../../public/hmi-assets/navigation-20261112/charge.svg": Co,
  "../../public/hmi-assets/navigation-20261112/north.svg": bo,
  "../../public/hmi-assets/navigation-20261112/search.svg": xo,
  "../../public/hmi-assets/navigation-20261112/settings.svg": wo,
  "../../public/hmi-assets/navigation-20261112/traffic.svg": Ao
}), Rs = /* @__PURE__ */ new Map();
function j3(c) {
  const r = Lo["../../public" + c];
  return r ? (Rs.has(c) || Rs.set(c, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(r)), Rs.get(c)) : c;
}
const T9 = {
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
function c4(c, r) {
  var u;
  return ((u = c[r]) == null ? void 0 : u[0]) ?? r;
}
const So = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAGgAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAIm1kYXQSAAoFGAA2BCAyDxQAAwwwxAAAeUzf04wubQ==";
function Eo(c) {
  return new Promise((r) => {
    const u = new Image(), o = (h) => {
      clearTimeout(f), u.onload = u.onerror = null, r(h);
    }, f = setTimeout(() => o(!1), 120);
    u.onload = () => o(u.naturalWidth > 0), u.onerror = () => o(!1), u.src = c;
  });
}
function jo(c) {
  return Object.fromEntries(Object.entries(c).filter(([, [r]]) => !r.endsWith(".avif")));
}
function _9(c, r) {
  return r == null ? void 0 : r.map(([u, o]) => {
    var f;
    return `${c4(c, u)} ${((f = c[u]) == null ? void 0 : f[1]) ?? o}w`;
  }).join(", ");
}
function Do(c, { src: r, candidates: u, designWidth: o, sizes: f }) {
  const h = `${r}?size=screen`, p = o && c[h] && c[r] ? [[h, c[h][1]], [r, c[r][1]]] : u;
  return {
    src: c4(c, r),
    srcset: _9(c, p),
    sizes: f ?? (p && o ? `min(${o / 19.2}vw, ${o / 10.8}vh)` : void 0)
  };
}
const z9 = R.createContext(!1);
let vi = T9;
async function ko() {
  await (window.hmiAvifSupport ?? Eo(So)) || (vi = jo(T9));
}
function N0(c, r) {
  return R.useContext(z9) && r ? r : c;
}
function ba(c) {
  return c4(vi, c);
}
function N9(c) {
  return Do(vi, c);
}
function Mo(c) {
  return _9(vi, c);
}
function a9(c, r = "high") {
  const u = new Image(), o = () => typeof u.decode == "function" ? u.decode() : u.complete ? u.naturalWidth ? Promise.resolve() : Promise.reject(new Error("图片不可用")) : new Promise((f, h) => {
    u.onload = f, u.onerror = h;
  });
  return u.fetchPriority = r, u.src = ba(c), o().catch((f) => {
    if (ba(c) === c) throw f;
    return u.src = c, o();
  }).then(() => u);
}
const ii = /* @__PURE__ */ new Map();
function R9() {
  const c = navigator.connection;
  return (c == null ? void 0 : c.saveData) || ["slow-2g", "2g"].includes(c == null ? void 0 : c.effectiveType);
}
function xa(c, r = "low", u) {
  if (r === "low" && R9() || u != null && u.aborted) return Promise.resolve();
  const o = r === "low" ? c.slice(0, 1) : c;
  return Promise.all(o.map((f) => {
    const { src: h, srcset: p, sizes: y } = N9(f), g = JSON.stringify([h, p, y]), v = r === "high" ? f.priority ?? "high" : r, w = ii.get(g);
    if (w)
      return (w.image.fetchPriority === "low" || v === "high") && (w.image.fetchPriority = v), r !== "low" && (w.keep = !0), w.ready;
    const b = new Image();
    b.fetchPriority = v;
    let _;
    const D = new Promise((Y) => {
      _ = Y;
    }), G = () => {
      b.onload = b.onerror = null, u == null || u.removeEventListener("abort", W), ii.delete(g), _();
    }, W = () => {
      var Y;
      (Y = ii.get(g)) != null && Y.keep || (G(), b.removeAttribute("srcset"), b.removeAttribute("src"));
    };
    return b.onload = b.onerror = G, ii.set(g, { image: b, ready: D, keep: r !== "low" }), u == null || u.addEventListener("abort", W, { once: !0 }), y && (b.sizes = y), p && (b.srcset = p), b.src = h, D;
  }));
}
function ha(c, r, u = 150) {
  var p;
  if (!r.length || document.hidden || navigator.onLine === !1 || R9() || ((p = navigator.connection) == null ? void 0 : p.effectiveType) === "3g") return;
  const o = new AbortController(), f = () => o.signal.aborted || document.hidden || navigator.onLine === !1;
  let h;
  return xa(c, "auto", o.signal).then(() => {
    f() || (h = setTimeout(async () => {
      for (let y = 0; y < r.length && !f(); y += 2)
        await Promise.all(r.slice(y, y + 2).map((g) => xa([g], "low", o.signal)));
    }, u));
  }), () => {
    clearTimeout(h), o.abort();
  };
}
function Re({ src: c, srcSet: r, sizes: u, candidates: o, designWidth: f, ...h }) {
  const p = N9({ src: c, sizes: u, candidates: o, designWidth: f }), y = R.useRef(null);
  R.useEffect(() => {
    const v = y.current, w = () => {
      !v || v.naturalWidth || !v.complete || ((r ?? p.srcset) && (v.srcset = r ?? p.srcset), v.src = p.src);
    };
    return window.addEventListener("online", w), () => window.removeEventListener("online", w);
  }, [p.src, p.srcset, r]);
  function g({ currentTarget: v }) {
    v.getAttribute("src") === c && !v.srcset || (v.removeAttribute("srcset"), v.src = c);
  }
  return /* @__PURE__ */ l.jsx(
    "img",
    {
      ref: y,
      decoding: "async",
      onError: g,
      src: p.src,
      srcSet: r ?? p.srcset,
      sizes: p.sizes,
      ...h
    }
  );
}
const n9 = (c) => `/hmi-assets/bitmaps/${c}.png`, w0 = (c) => j3(`/hmi-assets/navigation-20261112/${c}.svg`), i9 = (c) => Math.max(0, Math.min(1, c || 0)), Bo = R.memo(function({ pane: r, onFeedback: u }) {
  const [o, f] = R.useState(""), [h, p] = R.useState(!0), y = N0(n9("map"), "/hmi-assets/bitmaps/map-light.webp"), g = i9((r.width - 628) / 646), v = i9((r.width - 1274) / 646), w = v > 0.98, b = g > 0.98;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": w, children: [
    /* @__PURE__ */ l.jsx(
      Re,
      {
        className: "hmi-navigation-image",
        src: y,
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * v, top: -50 * (g - v), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * v } }),
    /* @__PURE__ */ l.jsx(
      Re,
      {
        className: "hmi-navigation-position",
        src: n9("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * v, top: 589 - 31 * g + 50 * v, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ l.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (_) => {
      _.preventDefault(), u(o.trim() ? `已输入目的地「${o.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ l.jsx("img", { src: w0("search"), alt: "" }),
      /* @__PURE__ */ l.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: o, onChange: (_) => f(_.target.value) })
    ] }),
    /* @__PURE__ */ l.jsxs(
      "nav",
      {
        className: "hmi-navigation-tools",
        "aria-label": "地图工具",
        "aria-hidden": !b,
        inert: !b,
        style: { opacity: g, transform: `translateY(${20 * (1 - g)}px)` },
        children: [
          /* @__PURE__ */ l.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => u("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ l.jsx("img", { src: w0("north"), alt: "" }),
            /* @__PURE__ */ l.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ l.jsxs("button", { "aria-label": "路况显示", "aria-pressed": h, onClick: () => {
            p(!h), u(h ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ l.jsx("img", { src: w0("traffic"), alt: "" }),
            /* @__PURE__ */ l.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ l.jsxs("button", { "aria-label": "查找充电站", onClick: () => u("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ l.jsx("img", { src: w0("charge"), alt: "" }),
            /* @__PURE__ */ l.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ l.jsxs("button", { "aria-label": "地图设置", onClick: () => u("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ l.jsx("img", { src: w0("settings"), alt: "" }),
            /* @__PURE__ */ l.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), l9 = (c, r = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${r}`, To = [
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
], _o = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], a1 = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: l9("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...To.map((c, r) => Object.freeze({ id: r + 1, kind: "playlist", title: c, artist: "", image: l9(`playlist-${String(r + 1).padStart(2, "0")}`, r < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(_o[r] || [0, 0, 180, 180]) }))
]), Js = "/hmi-assets/apps-20261112/music/icons/", A0 = "/hmi-assets/settings/", O1 = "/hmi-assets/apps-20261112/", Zt = (c, r) => ({ src: c, ...r }), ma = (c, r) => Zt(c, { priority: "auto", ...r }), zo = ["music", "weather", "surround", "seat", "climate", "apps"], O9 = "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw", fi = [1724, 3840].map((c) => [`${O1}seat/seats-${c}.png`, c]), U9 = "min(117.4vw, 208.7vh)", hi = [2254, 4508, 8360].map((c) => [
  `${O1}weather/${c === 8360 ? "background.png" : `background-${c}.png`}`,
  c
]);
function b1(c, r, u, o) {
  const f = (p, y) => Zt(`${A0}cars/${p}${u ? "-light" : ""}.webp`, { designWidth: y }), h = (p, y) => Zt(`${A0}${p}/${y}${u ? "-light.webp" : ".png"}`);
  switch (`${c}/${r}`) {
    case "driving/main":
      return [f(o), ma(`${A0}cars/wheels/${o}.webp`)];
    case "energy/charge":
      return [f("charge", 1448)];
    case "energy/discharge":
      return [f("discharge", 1448)];
    case "system/main":
      return [f("system", 1448)];
    case "lights/ambient":
      return [h("detail-light-energy", "cabin")];
    case "sound/effects":
      return [h("detail-sound", "sound-interior"), Zt(`${A0}detail-sound/sound-wave.png`), Zt(`${A0}detail-sound/sound-glow.png`)];
    case "devices/main":
      return ["devices-interior", "devices-shadow"].map((p) => h("detail-sound", p));
    case "assist/active":
      return ["forward-collision", "emergency-braking", "emergency-steering"].map((p) => h("detail-driving", p));
    default:
      return [];
  }
}
function No(c, r, u, o) {
  switch (c) {
    case "quick":
      return [
        ...b1("energy", "charge", u, o),
        ...b1("driving", "main", u, o)
      ];
    case "lights":
      return r === "exterior" ? b1("lights", "ambient", u, o) : [];
    case "energy":
      return [
        ...b1("energy", r === "charge" ? "discharge" : "charge", u, o),
        ...b1("driving", "main", u, o)
      ];
    case "driving":
      return b1("assist", "active", u, o);
    case "devices":
      return b1("system", "main", u, o);
    case "sound":
      return r === "volume" ? b1("sound", "effects", u, o) : [];
    default:
      return [];
  }
}
function R1(c, r) {
  switch (c) {
    case "map":
      return [
        Zt(r ? "/hmi-assets/bitmaps/map-light.webp" : "/hmi-assets/bitmaps/map.png"),
        ma("/hmi-assets/bitmaps/map-position.png")
      ];
    case "music":
      return a1.map(({ image: u, artworkSize: o }, f) => (f ? ma : Zt)(u, { designWidth: o }));
    case "immersive":
      return ["lyric-poster", "stupid-love"].map((u) => Zt(`${O1}music/immersive/${u}.webp`));
    case "seat":
      return [r ? Zt(`${O1}seat/seats-light.webp`) : Zt(fi[0][0], {
        candidates: fi,
        sizes: O9
      }), Zt(`${O1}seat/background${r ? "-light.webp" : ".png"}`)];
    case "climate":
      return [
        Zt(`${O1}climate/background${r ? "-light.webp" : ".png"}`, { designWidth: 1920 }),
        ma(`${O1}climate/overlay${r ? "-light.webp" : ".svg"}`),
        ...["foot", "face", "windshield"].map((u) => ma(`${O1}climate/${u}.png`, { designWidth: 1920 }))
      ];
    case "surround":
      return [
        Zt(`${O1}surround/ground.png`, { designWidth: 610 }),
        ...["camera-front", "wheel-left-ground", "wheel-right-ground"].map((u) => ma(`${O1}surround/${u}.png`))
      ];
    case "weather":
      return [Zt(hi[0][0], { candidates: hi, sizes: U9 })];
    case "apps":
      return [Zt("/hmi-assets/app-center/background@2x.png")];
    default:
      return [];
  }
}
const k0 = "/hmi-assets/apps-20261112/seat/", s9 = /* @__PURE__ */ new WeakMap(), Ro = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], q9 = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], Oo = () => Object.fromEntries(q9.map((c) => [c.key, { automatic: !1, level: 0 }]));
function Os({ name: c }) {
  return /* @__PURE__ */ l.jsx("img", { src: `${k0}${c}.svg`, alt: "", draggable: "false" });
}
function Uo({ settings: c, onClimate: r, onFeedback: u }) {
  const o = N0(`${k0}background.png`, `${k0}background-light.webp`), f = N0(`${k0}seats-1724.png`, `${k0}seats-light.webp`), [h, p] = R.useState(() => s9.get(c) || Oo()), y = (b, _) => {
    p((D) => {
      const G = { ...D, [b.key]: { ...D[b.key], ..._ } };
      return c && typeof c == "object" && s9.set(c, G), G;
    });
  }, g = (b) => {
    const _ = !h[b.key].automatic;
    y(b, { automatic: _ }), u == null || u(`${b.name}座椅自动通风${_ ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, v = (b) => {
    const _ = (h[b.key].level + 1) % 4;
    y(b, { level: _, automatic: !1 }), u == null || u(`${b.name}座椅通风：${_ ? `${_}档` : "关闭"}。`);
  }, w = (b) => u == null ? void 0 : u(`已选择${b}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ l.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ l.jsx(Re, { className: "hmi-seat-background", src: o, alt: "", draggable: "false" }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ l.jsx(
      Re,
      {
        src: f,
        candidates: f === fi[0][0] ? fi : void 0,
        sizes: O9,
        alt: "",
        draggable: "false",
        fetchPriority: "high"
      }
    ) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: r, children: "空调" }),
      /* @__PURE__ */ l.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => u == null ? void 0 : u("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ l.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => w("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: Ro.map(([b, _], D) => /* @__PURE__ */ l.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + D * 112 },
        "aria-pressed": b === "ventilation",
        onClick: () => b === "ventilation" ? u == null ? void 0 : u("可独立调节四个座椅的通风或自动通风。") : w(_),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ l.jsx(Os, { name: b }) }),
          /* @__PURE__ */ l.jsx("span", { className: "hmi-seat-menu-label", children: _ })
        ]
      },
      b
    )) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: q9.map((b) => /* @__PURE__ */ l.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${b.name}座椅通风`, style: { left: b.x, top: b.y }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${b.name}座椅自动通风`, "aria-pressed": h[b.key].automatic, onClick: () => g(b), children: /* @__PURE__ */ l.jsx(Os, { name: "auto" }) }),
      /* @__PURE__ */ l.jsx(
        "button",
        {
          type: "button",
          className: "hmi-seat-level",
          "aria-label": `${b.name}座椅通风档位`,
          "aria-pressed": h[b.key].level > 0 && !h[b.key].automatic,
          "aria-description": h[b.key].automatic ? "自动模式，点击切换手动档位" : h[b.key].level ? `${h[b.key].level}档，点击切换下一档` : "关闭，点击开启1档",
          title: `${b.name}通风${h[b.key].automatic ? "：自动" : h[b.key].level ? `：${h[b.key].level}档` : "：关闭"}`,
          onClick: () => v(b),
          children: /* @__PURE__ */ l.jsx(Os, { name: `fan-${h[b.key].automatic ? 0 : h[b.key].level}` })
        }
      )
    ] }, b.key)) })
  ] });
}
const pa = "/hmi-assets/apps-20261112/climate/", c9 = [18, 109.5, 201, 292.25, 384], li = ({ name: c, className: r = "" }) => /* @__PURE__ */ l.jsx("img", { className: r, src: `${pa}${c}.svg`, alt: "", draggable: "false" });
function qo({ store: c, snapshot: r, onSeat: u, onFeedback: o }) {
  const f = N0(`${pa}background.png`, `${pa}background-light.webp`), h = N0(`${pa}overlay.svg`, `${pa}overlay-light.webp`), [p, y] = R.useState(!0), [g, v] = R.useState(3), [w, b] = R.useState({ left: !1, right: !1 }), [_, D] = R.useState(!1), [G, W] = R.useState(!1), [Y, H] = R.useState(null), { values: N, session: ae } = r;
  R.useEffect(() => {
    Y && ae.temperature !== (Y === "cool" ? 16 : 30) && H(null);
  }, [ae.temperature, Y]);
  const ne = (O) => o == null ? void 0 : o(O), $ = () => {
    y((O) => !O), ne(`空调${p ? "已关闭" : "已开启"}；温度保持 ${ae.temperature.toFixed(1)}°。`);
  }, pe = (O) => {
    const P = Math.max(1, Math.min(5, Number(O)));
    v(P), y(!0), b({ left: !1, right: !1 }), H(null), ne(`空调风量已调至 ${P} 档。`);
  }, ee = (O) => {
    const P = !w[O];
    b((K) => _ ? { left: P, right: P } : { ...K, [O]: P }), P && y(!0), H(null), ne(`${O === "left" ? "主驾" : "副驾"}自动空调${P ? "已开启" : "已关闭"}。`);
  }, j = () => {
    const O = !_;
    D(O), O && b({ left: w.left, right: w.left }), ne(`空调同步${O ? "已开启" : "已关闭"}。`);
  }, I = (O, P) => {
    c.toggle(O), ne(`${P}${N[O] ? "已关闭" : "已开启"}。`);
  }, U = (O) => {
    const P = Y === O ? null : O;
    H(P), P && (y(!0), v(5), b({ left: !1, right: !1 }), c.setSession("temperature", P === "cool" ? 16 : 30)), ne(P ? `最大制${P === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, k = (O, P, K, ce, B) => /* @__PURE__ */ l.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: B },
      "aria-label": P,
      "aria-pressed": !!K,
      onClick: ce,
      children: /* @__PURE__ */ l.jsx(li, { name: O })
    }
  );
  return /* @__PURE__ */ l.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx(Re, { className: "hmi-climate-background", src: f, designWidth: 1920, alt: "", draggable: "false", fetchPriority: "high" }),
      ["foot", "face", "windshield"].map((O) => /* @__PURE__ */ l.jsx(Re, { className: "hmi-climate-airflow", style: { opacity: p ? 0.8 : 0 }, src: `${pa}${O}.png`, designWidth: 1920, alt: "", draggable: "false" }, O)),
      /* @__PURE__ */ l.jsx(Re, { className: "hmi-climate-overlay", src: h, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => ne("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ l.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: u, children: "座椅" }),
      /* @__PURE__ */ l.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => ne("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => ne("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ l.jsx(li, { name: "vehicle" }) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ l.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ l.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ l.jsx(li, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ l.jsx("div", { className: "hmi-climate-fan-fill", style: { width: p ? c9[g - 1] + 12 : 0 } }),
        c9.map((O, P) => /* @__PURE__ */ l.jsx("i", { className: p && P === g - 1 ? "is-current" : "", style: { left: O, visibility: p && P < g - 1 ? "hidden" : "visible" } }, P)),
        /* @__PURE__ */ l.jsx("input", { "aria-label": "空调风量", "aria-valuetext": p ? `${g}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: g, onChange: (O) => pe(O.target.value) })
      ] }),
      /* @__PURE__ */ l.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: p ? g : 0 }),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": _, onClick: j, children: "同步" }),
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": w.left, onClick: () => ee("left"), children: "自动" }),
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          k("rear-defog", "后挡风除雾", N.climateRearDefog, () => I("climateRearDefog", "后挡风除雾"), 40),
          k("front-defog", "前挡风除雾", N.climateFrontDefog, () => I("climateFrontDefog", "前挡风除雾"), 138),
          k("recirc", "内循环", G, () => {
            W(!G), ne(`内循环${G ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": p, "data-off": !p, onClick: $, children: /* @__PURE__ */ l.jsx(li, { name: "power" }) }),
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          k("maxcool", "最大制冷", Y === "cool", () => U("cool"), 40),
          k("maxheat", "最大制热", Y === "heat", () => U("heat"), 138),
          k("fragrance", "香氛开关", N.fragrancePower, () => I("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": w.right, onClick: () => ee("right"), children: "自动" }),
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": _, onClick: j, children: "同步" })
      ] })
    ] })
  ] });
}
const Ho = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), Zo = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, r9 = {
  icons: Ho,
  symbolMap: Zo
};
function Qo(c, r) {
  const u = Number.isFinite(c) && c > 0 ? c : 1, o = Number.isFinite(r) && r > 0 ? r : 1;
  return u * o > 4 ? 8 : 4;
}
const H9 = R.createContext({ scale: 1, pixelRatio: 1 });
function yi({ name: c, symbolId: r, className: u = "", ...o }) {
  var w;
  const { scale: f, pixelRatio: h } = R.useContext(H9), p = c || ((w = r9.symbolMap[r]) == null ? void 0 : w.name), y = r9.icons[p];
  if (!y) throw new Error(`Missing source App icon: ${c || r}`);
  const g = Qo(f, h), v = y.variants[g];
  return /* @__PURE__ */ l.jsx(
    Re,
    {
      alt: "",
      draggable: "false",
      ...o,
      className: u,
      "data-hmi-app-icon": p,
      "data-icon-design-width": y.nativeSize[0],
      "data-icon-asset-scale": g,
      width: y.nativeSize[0],
      height: y.nativeSize[1],
      src: v.url,
      srcSet: Mo([[v.url, v.size[0]]]),
      sizes: `${y.nativeSize[0] * f}px`
    }
  );
}
const Go = [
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
function Fo({ onOpenApp: c, onOpenSettings: r, onMap: u, onFeedback: o }) {
  const f = ([, h, p, y]) => {
    p === "app" ? c(y) : p === "settings" ? r(y) : p === "map" ? u() : o(`${h}服务待接入`);
  };
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      className: "hmi-app-center",
      "aria-label": "应用中心",
      style: { backgroundImage: `url('${ba("/hmi-assets/app-center/background@2x.png")}')` },
      children: [
        /* @__PURE__ */ l.jsx("div", { className: "hmi-app-center-grid", children: Go.map((h) => /* @__PURE__ */ l.jsxs(
          "button",
          {
            type: "button",
            className: "hmi-app-center-item",
            onClick: () => f(h),
            children: [
              /* @__PURE__ */ l.jsx(yi, { name: `center-${h[0]}` }),
              /* @__PURE__ */ l.jsx("span", { children: h[1] })
            ]
          },
          h[0]
        )) }),
        /* @__PURE__ */ l.jsx("img", { className: "hmi-app-center-pagination", src: "/hmi-assets/app-center/pagination.svg", alt: "第1页", draggable: "false" })
      ]
    }
  );
}
const L0 = (c) => `/hmi-assets/control-center/${c}.svg`, o9 = /* @__PURE__ */ new WeakMap(), Yo = [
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
], Vo = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function Xo({ settings: c, scene: r, vehicle: u, onFeedback: o, onOpenSettings: f, onOpenApp: h, progress: p = 1 }) {
  const { values: y } = R.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, v] = R.useState(() => o9.get(c) || {
    "rear-screen": !1
  }), w = (Y) => o == null ? void 0 : o(Y), b = (Y, H) => {
    const N = { ...g, [Y]: !g[Y] };
    o9.set(c, N), v(N), w(`${H}：${N[Y] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, _ = (Y, H) => {
    if (Y === "lock")
      r.setState({ locked: !u.locked }), w(`车辆状态：${u.locked ? "已解锁" : "已锁定"}。`);
    else if (Y === "charge")
      r.setState({ chargePort: !u.chargePort }), w(`充电口状态：${u.chargePort ? "关闭" : "打开"}。`);
    else if (Y === "windows" || Y === "child-lock" || Y === "trunk")
      f == null || f("doors");
    else if (Y === "seat")
      h == null || h("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes(Y)) {
      const N = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[Y];
      c.toggle(N), w(`${H}：${y[N] ? "关闭" : "开启"}。`);
    } else Y === "hud" ? f == null || f("display", "hud") : Object.prototype.hasOwnProperty.call(g, Y) ? b(Y, H) : w(`${H}：原稿未提供展开界面，待后续接入。`);
  }, D = (Y) => Y === "lock" ? u.locked : Y === "charge" ? u.chargePort : Y === "wireless" ? y.wirelessCharging : Y === "fragrance" ? y.fragrancePower : Y === "front-defog" ? y.climateFrontDefog : Y === "rear-defog" ? y.climateRearDefog : Object.prototype.hasOwnProperty.call(g, Y) ? g[Y] : void 0, G = y.centerBrightness, W = 48 + 254 * G / 100;
  return /* @__PURE__ */ l.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": p, children: [
    /* @__PURE__ */ l.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx(Re, { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-control-center-content", children: [
      Yo.map(([Y, H, N, ae, ne]) => /* @__PURE__ */ l.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: N, top: ae },
          "aria-label": H,
          "aria-pressed": D(Y),
          onClick: () => _(Y, H),
          children: [
            /* @__PURE__ */ l.jsx("span", { children: H }),
            /* @__PURE__ */ l.jsx("img", { className: "hmi-control-tile-icon", src: L0(Y), alt: "", draggable: "false" }),
            ne && /* @__PURE__ */ l.jsx("img", { className: "hmi-control-tile-corner", src: L0("corner"), alt: "", draggable: "false" })
          ]
        },
        Y
      )),
      /* @__PURE__ */ l.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-phone",
          "aria-label": "手机互联",
          onClick: () => w("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ l.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ l.jsx(Re, { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ l.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ l.jsx("div", { className: "hmi-control-light-options", children: Vo.map(([Y, H, N, ae], ne) => /* @__PURE__ */ l.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * ne },
            "aria-label": H,
            "aria-pressed": u.lights.mode === Y,
            onClick: () => r.setState({ lights: { mode: Y } }),
            children: ae ? /* @__PURE__ */ l.jsx("img", { src: L0(ae), alt: "", draggable: "false" }) : N
          },
          Y
        )) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ l.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ l.jsx("img", { src: L0("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ l.jsx("div", { style: { width: W }, children: /* @__PURE__ */ l.jsx("i", {}) }),
          /* @__PURE__ */ l.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${G}%`,
              min: "0",
              max: "100",
              step: "1",
              value: G,
              onChange: (Y) => c.set("centerBrightness", Number(Y.target.value))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-custom",
          "aria-label": "自定义快捷控制",
          onClick: () => w("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ l.jsx("img", { src: L0("custom"), alt: "", draggable: "false" }),
            /* @__PURE__ */ l.jsx("span", { children: "自定义" })
          ]
        }
      ),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-control-pagination", "aria-label": "快捷控制第1页，共2页", children: [
        /* @__PURE__ */ l.jsx("i", {}),
        /* @__PURE__ */ l.jsx("i", {})
      ] })
    ] })
  ] });
}
const $o = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function Ko(c) {
  const r = $o.map(([f, h, p, y, g]) => ({
    key: f,
    name: h,
    axis: p,
    radians: y * Math.PI / 180,
    frequency: g,
    position: 0,
    velocity: 0,
    target: 0,
    nodes: []
  }));
  function u(f) {
    const h = r.map((p) => Object.entries(f).map(([y, g]) => {
      const v = g.getObjectByName(y + "__" + p.name);
      if (!v) throw new Error("缺少车身活动部件 " + y + "__" + p.name);
      return p.key === "trunk" && v.attach(g.getObjectByName(y + "__TaillightsTrunk")), { node: v, closed: v.rotation[p.axis] };
    }));
    r.forEach((p, y) => {
      p.nodes = h[y];
      for (const { node: g, closed: v } of p.nodes) g.rotation[p.axis] = v + p.radians * p.position;
    });
  }
  u(c);
  let o = null;
  return {
    setGroups: u,
    setTargets(f) {
      for (const h of r) {
        let p = h.key === "chargePort" ? Number(f.chargePort) : f.doors[h.key];
        h.key === "trunk" && (p *= f.trunkHeight), p !== h.target && o === null && (o = performance.now()), h.target = p;
      }
    },
    advance(f) {
      if (o === null) return { changed: !1, moving: !1 };
      const h = Math.max(0, (f - o) / 1e3);
      let p = !1, y = !1;
      for (const g of r) {
        if (g.position === g.target && g.velocity === 0) continue;
        const v = s4(g.position, g.velocity, g.target, h, g.frequency);
        Math.abs(v.position - g.target) < 6e-4 && Math.abs(v.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = v.position, g.velocity = v.velocity, p = !0);
        for (const { node: w, closed: b } of g.nodes) w.rotation[g.axis] = b + g.radians * g.position;
        y = !0;
      }
      return o = p ? f : null, { changed: y, moving: p };
    }
  };
}
const T0 = 120, mi = (c) => (c % T0 + T0) % T0, si = (c) => mi(Math.round(c * T0 / (2 * Math.PI))), pi = (c, r) => Math.min(mi(c - r), mi(r - c)), Ws = [1, 119], Ci = [3, 117, 6, 114, 9, 111, 12, 108, 15, 105, 18, 102], Us = [...Ws, ...Ci], Is = [30, 90, 60, 45, 75, 24, 96, 38, 82, 52, 68], u9 = { lead: Ci, ring: Is };
function d9(c, r, u = 0) {
  let o = u;
  for (const f of r)
    pi(f, c) < pi(o, c) && (o = f);
  return o;
}
async function Jo(c, r, u = Ci) {
  var h, p;
  if (!c.ok) throw Error("Missing orbit strip");
  const o = (p = (h = c.body) == null ? void 0 : h.getReader) == null ? void 0 : p.call(h);
  let f = o ? new Uint8Array() : new Uint8Array(await c.arrayBuffer());
  for (const y of u) {
    let g;
    for (; ; ) {
      if (f.length >= 4) {
        if (g = 4 + new DataView(f.buffer, f.byteOffset).getUint32(0, !0), g < 16 || g > 512e3) throw Error("Invalid orbit frame");
        if (f.length >= g) break;
      }
      const v = await (o == null ? void 0 : o.read());
      if (!v || v.done) throw Error("Incomplete orbit strip");
      const w = new Uint8Array(f.length + v.value.length);
      w.set(f), w.set(v.value, f.length), f = w;
    }
    r(y, new Blob([f.subarray(4, g)], { type: "image/webp" })), f = f.subarray(g);
  }
}
function Wo(c, r) {
  if (!(!c || c.hidden || r.aborted || !matchMedia("(pointer: coarse)").matches))
    return new Promise((u) => {
      const o = c.parentElement;
      let f = setTimeout(y, 1400);
      function h() {
        clearTimeout(f), f = setTimeout(y, 4e3);
      }
      function p() {
        clearTimeout(f), f = setTimeout(y, 350);
      }
      function y() {
        clearTimeout(f), o.removeEventListener("pointerdown", h), o.removeEventListener("pointermove", g), o.removeEventListener("lostpointercapture", p), r.removeEventListener("abort", y), u();
      }
      function g(v) {
        v.buttons && h();
      }
      o.addEventListener("pointerdown", h), o.addEventListener("pointermove", g), o.addEventListener("lostpointercapture", p), r.addEventListener("abort", y, { once: !0 });
    });
}
function Io(c, r) {
  var k, O, P;
  const u = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set();
  let p = 0, y = 1, g = 0, v = !1, w = !1;
  const b = /* @__PURE__ */ new Set();
  let _ = !1, D = !1, G = !1, W = !0;
  const Y = ((k = navigator.connection) == null ? void 0 : k.saveData) || ((P = (O = navigator.connection) == null ? void 0 : O.effectiveType) == null ? void 0 : P.endsWith("2g")), H = innerWidth * Math.min(devicePixelRatio || 1, 1.5) > 1440 ? 2880 : 1440;
  function N() {
    if (G || !_ || !D) return;
    const K = si(p), ce = d9(K, [0, ...o.keys()], g);
    ce !== g && (g = ce, c.replaceChildren(...ce ? [o.get(ce)] : []), c.dataset.frame = String(ce), W && (W = !1, performance.mark("hmi-orbit-first-turn")));
  }
  const ae = /* @__PURE__ */ new Set();
  function ne(K) {
    if (!K || !u.has(K) || o.has(K) || ae.has(K)) return;
    ae.add(K);
    const ce = new Image();
    ce.draggable = !1, ce.alt = "", ce.onload = () => {
      if (ae.delete(K), !G && (o.set(K, ce), N(), !v && o.has(1) && o.has(119) && (v = !0, performance.mark("hmi-orbit-ready"), r()), o.size > 6)) {
        const B = si(p), J = [...o.keys()].filter((te) => te !== g && (v || te !== 1 && te !== 119));
        J.sort((te, fe) => pi(fe, B) - pi(te, B)), o.delete(J[0]);
      }
    }, ce.onerror = () => {
      G || (ae.delete(K), URL.revokeObjectURL(u.get(K)), u.delete(K), h.add(K));
    }, ce.src = u.get(K);
  }
  function $() {
    if (G || !_ || document.hidden) return;
    const K = si(p), ce = (te) => mi(K + y * te), B = w ? [K, ce(1), ce(3), ce(6), ce(-1), ce(2)] : [];
    if (D && !Y)
      for (const te of Object.keys(u9))
        b.has(te) || (b.add(te), pe(te, !0));
    const J = w ? [...B, ...Us, ...Is] : D ? Us : Ws;
    if (v || (ne(1), ne(119)), w) {
      const te = d9(K, u.keys(), g);
      ne(te);
      for (const fe of B.slice(0, 3)) ae.size < 3 && ne(fe);
    } else D && (ne(3), ne(117));
    N();
    for (const te of J) {
      if (f.size >= (f.has("ring") || f.has("lead") ? 4 : w ? 5 : 4)) break;
      if (!te || u.has(te) || f.has(te) || h.has(te) || f.has("lead") && Ci.includes(te) || f.has("ring") && Is.includes(te) || Y && (!D || !Ws.includes(te) && !B.includes(te))) continue;
      const fe = B.includes(te) || Us.includes(te);
      if (!fe && f.size >= 2) break;
      pe(te, fe);
    }
  }
  async function pe(K, ce) {
    var le, ie;
    const B = u9[K], J = K + (B ? ".bin" : ".webp"), te = "/hmi-assets/orbit-v1/" + H + "/" + J, fe = (le = window.hmiOrbitHead) == null ? void 0 : le.get(te);
    (ie = window.hmiOrbitHead) == null || ie.delete(te);
    const he = (fe == null ? void 0 : fe.controller) ?? new AbortController();
    f.set(K, he);
    let A;
    function Q() {
      clearTimeout(A), A = setTimeout(() => he.abort(), B ? 16e3 : 1e4);
    }
    Q();
    try {
      const me = await ((fe == null ? void 0 : fe.request) ?? fetch(te, {
        priority: ce ? "high" : "low",
        signal: he.signal
      }));
      if (B) {
        await Jo(me, (Ee, We) => {
          f.get(K) === he && (Q(), u.set(Ee, URL.createObjectURL(We)), $());
        }, B);
        return;
      }
      if (!me.ok) throw Error("Missing orbit frame");
      const ye = await me.blob();
      !G && f.get(K) === he && u.set(K, URL.createObjectURL(ye));
    } catch {
      !B && f.get(K) === he && h.add(K);
    } finally {
      clearTimeout(A), f.get(K) === he && (f.delete(K), $());
    }
  }
  function ee() {
    if (window.hmiOrbitHead) {
      for (const { controller: K } of window.hmiOrbitHead.values()) K.abort();
      delete window.hmiOrbitHead;
    }
  }
  function j() {
    for (const K of f.values()) K.abort();
    f.clear();
  }
  function I() {
    h.clear(), $();
  }
  function U() {
    document.hidden ? j() : I();
  }
  return window.addEventListener("online", I), document.addEventListener("visibilitychange", U), {
    update(K, ce) {
      _ = K, D = ce, _ ? I() : j(), D && _ && !document.hidden && ee();
    },
    turn(K, ce) {
      !_ || !D || !K || (h.delete(si(p - Math.PI * K * ce)), y = -Math.sign(K), p -= Math.PI * K * ce, w = !0, $());
    },
    get yaw() {
      return 2 * Math.PI * g / T0;
    },
    dispose() {
      G = !0, ee(), j(), document.removeEventListener("visibilitychange", U), window.removeEventListener("online", I), c.replaceChildren();
      for (const K of u.values()) URL.revokeObjectURL(K);
      u.clear(), o.clear();
    }
  };
}
let Po = 1;
const pt = (c) => JSON.parse(JSON.stringify(c)), ui = (c, r, u) => Math.max(r, Math.min(u, c)), eu = () => ({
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
}), Z9 = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function Ps(c, r, u = "") {
  var o;
  for (const [f, h] of Object.entries(r || {})) {
    if (!Object.prototype.hasOwnProperty.call(c, f)) continue;
    const p = u ? `${u}.${f}` : f;
    c[f] && typeof c[f] == "object" && !Array.isArray(c[f]) ? Ps(c[f], h, p) : typeof c[f] == "number" && Number.isFinite(h) ? c[f] = ui(h, 0, 1) : (typeof c[f] == "boolean" && typeof h == "boolean" || typeof c[f] == "string" && ((o = Z9[p]) != null && o.includes(h))) && (c[f] = h);
  }
}
function f9(c, r) {
  if (!(r != null && r.lights)) return;
  const u = c.lights;
  if (Object.prototype.hasOwnProperty.call(r.lights, "mode") && Z9["lights.mode"].includes(r.lights.mode)) {
    if (u.mode === "auto") return;
    u.lowBeam = u.mode === "lowBeam", u.position = u.mode === "position", u.highBeam = !1;
  } else u.mode !== "auto" && (Object.prototype.hasOwnProperty.call(r.lights, "lowBeam") || Object.prototype.hasOwnProperty.call(r.lights, "position")) && (u.mode = u.lowBeam ? "lowBeam" : u.position ? "position" : "off");
}
class h9 {
  constructor({ initialState: r, invalidate: u = null } = {}) {
    this.id = `hmi-vehicle-scene-${Po++}`, this.state = eu(), Ps(this.state, r), f9(this.state, r), this.environment = {
      sky: null,
      ground: null,
      reflections: null,
      exposure: 1,
      shadows: { enabled: !0, dynamic: !0 }
    }, this.pointerState = { dragging: !1, x: 0, y: 0, deltaX: 0, deltaY: 0, orbit: { yaw: 0, pitch: 0 } }, this.adapter = null, this.frame = null, this.listeners = /* @__PURE__ */ new Set(), this.disposed = !1, this.invalidate = u, this.lastViewport = null, this.lastCamera = null;
  }
  /**
   * Optional real-renderer hooks:
   * initialize(snapshot), setVehicleState(state), setEnvironment(environment),
   * resize(viewport), setCamera(composition), setPointer(pointer), render(frame),
   * dispose(). Adapter owns a persistent model, not one model per layout.
   */
  connect(r) {
    var u, o, f, h, p, y, g, v, w, b;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return r === this.adapter ? () => {
    } : ((o = (u = this.adapter) == null ? void 0 : u.dispose) == null || o.call(u), this.adapter = r || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((h = (f = this.adapter).initialize) == null || h.call(f, this.getSnapshot()), (y = (p = this.adapter).setVehicleState) == null || y.call(p, pt(this.state)), (v = (g = this.adapter).setEnvironment) == null || v.call(g, pt(this.environment)), (b = (w = this.adapter).setPointer) == null || b.call(w, { ...pt(this.pointerState), deltaX: 0, deltaY: 0 }), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var _, D;
      this.adapter === r && ((D = (_ = this.adapter) == null ? void 0 : _.dispose) == null || D.call(_), this.adapter = null, this.notify());
    });
  }
  updateFrame(r) {
    var h, p, y, g, v, w, b;
    if (this.disposed) return;
    this.frame = pt(r);
    const u = (h = r.panes) == null ? void 0 : h.vehicle, o = u ? JSON.stringify(u) : null;
    u && o !== this.lastViewport && ((y = (p = this.adapter) == null ? void 0 : p.resize) == null || y.call(p, pt(u)), this.lastViewport = o);
    const f = r.camera ? JSON.stringify(r.camera) : null;
    r.camera && f !== this.lastCamera && ((v = (g = this.adapter) == null ? void 0 : g.setCamera) == null || v.call(g, pt(r.camera)), this.lastCamera = f), (b = (w = this.adapter) == null ? void 0 : w.render) == null || b.call(w, pt(r));
  }
  setState(r) {
    var u, o;
    if (!this.disposed)
      return Ps(this.state, r), f9(this.state, r), (o = (u = this.adapter) == null ? void 0 : u.setVehicleState) == null || o.call(u, pt(this.state)), this.notify(), this.requestRender(), pt(this.state);
  }
  setEnvironment(r = {}) {
    var o, f;
    if (this.disposed) return;
    const u = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const h of u)
      !Object.prototype.hasOwnProperty.call(r, h) || r[h] === void 0 || (h === "shadows" && r.shadows && typeof r.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...pt(r.shadows) } : this.environment[h] = pt(r[h]));
    (f = (o = this.adapter) == null ? void 0 : o.setEnvironment) == null || f.call(o, pt(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: r, x: u = this.pointerState.x, y: o = this.pointerState.y } = {}) {
    var y, g;
    if (this.disposed) return;
    const f = this.pointerState, h = ui(Number.isFinite(u) ? u : f.x, -1, 1), p = ui(Number.isFinite(o) ? o : f.y, -1, 1);
    return f.deltaX = r === "move" && f.dragging ? h - f.x : 0, f.deltaY = r === "move" && f.dragging ? p - f.y : 0, r === "start" && (f.dragging = !0), (r === "end" || r === "cancel") && (f.dragging = !1), f.x = h, f.y = p, f.orbit.yaw += f.deltaX, f.orbit.pitch = ui(f.orbit.pitch + f.deltaY, -1, 1), (g = (y = this.adapter) == null ? void 0 : y.setPointer) == null || g.call(y, pt(f)), this.requestRender(), pt(f);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(r) {
    this.invalidate = r;
  }
  requestRender() {
    var r, u;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((u = (r = this.adapter) == null ? void 0 : r.render) == null || u.call(r, pt(this.frame))));
  }
  getSnapshot() {
    return {
      id: this.id,
      status: this.disposed ? "disposed" : this.adapter ? "connected" : "awaiting-vehicle-assets",
      state: pt(this.state),
      environment: pt(this.environment),
      pointer: pt(this.pointerState),
      frame: this.frame ? pt(this.frame) : null
    };
  }
  subscribe(r) {
    return this.listeners.add(r), r(this.getSnapshot()), () => this.listeners.delete(r);
  }
  notify() {
    for (const r of this.listeners) r(this.getSnapshot());
  }
  dispose() {
    var r, u;
    this.disposed || (this.disposed = !0, (u = (r = this.adapter) == null ? void 0 : r.dispose) == null || u.call(r), this.adapter = null, this.notify(), this.listeners.clear(), this.invalidate = null);
  }
}
const ya = "/hmi-assets/", m9 = {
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
function gi({ name: c, className: r = "" }) {
  const u = `hmi-source-icon ${r}`;
  return c === "pause" ? /* @__PURE__ */ l.jsx("img", { draggable: "false", className: u, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ l.jsx(yi, { symbolId: m9[c], className: u }) : /* @__PURE__ */ l.jsx("img", { draggable: "false", className: u, "data-chrome-icon": c, src: j3(`${ya}icons/${m9[c]}.svg`), alt: "" });
}
function U1({ name: c, label: r, x: u, y: o, size: f, onClick: h, children: p, ...y }) {
  return /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: u, top: o, width: f, height: f }, "aria-label": r, onClick: h, ...y, children: p || /* @__PURE__ */ l.jsx(gi, { name: c }) });
}
function tu({ playing: c = !1, onTogglePlay: r, muted: u = !1, onVolume: o, track: f, progress: h = 55, onNext: p, temperature: y = 23, onTemperatureChange: g, onHome: v, onMap: w, onMedia: b, onSurround: _, onWeather: D, onVehicle: G, onSeat: W, onClimate: Y, onApps: H, onArtworkIntent: N }) {
  const ae = Number.isFinite(Number(y)) ? Number(y) : 23, ne = (f == null ? void 0 : f.id) === 0 ? `${f.image}?size=dock` : (f == null ? void 0 : f.image) || `${ya}bitmaps/album-current.png`, $ = (U) => g == null ? void 0 : g(Math.min(30, Math.max(16, ae + U))), pe = R.useRef(), ee = () => clearTimeout(pe.current);
  R.useEffect(() => ee, []);
  const j = (U) => ({
    onPointerEnter: (k) => {
      k.pointerType === "mouse" && (ee(), pe.current = setTimeout(() => N == null ? void 0 : N(U, "low"), 100));
    },
    onPointerLeave: ee,
    onPointerDown: () => {
      ee(), N == null || N(U, "high");
    }
  }), I = [
    ["vehicle", "车辆控制", G],
    ["map", "地图", w],
    ["surround", "全景影像", _],
    ["music", "QQ音乐", b],
    ["weather", "天气", D],
    ["apps", "更多应用", H]
  ];
  return /* @__PURE__ */ l.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ l.jsx(U1, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: v }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-dock-cover-button", ...j("music"), onClick: b, "aria-label": "打开音乐", children: /* @__PURE__ */ l.jsx(Re, { src: ne, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-dock-track", ...j("music"), onClick: b, children: f != null && f.id ? f.title : "The Clouds In …" }),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(h), children: [
        /* @__PURE__ */ l.jsx("span", { style: { width: `${h}%` } }),
        /* @__PURE__ */ l.jsx("i", { style: { left: `calc(${h}% - 4px)` } })
      ] }),
      /* @__PURE__ */ l.jsx(U1, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: r, "aria-pressed": c, children: /* @__PURE__ */ l.jsx(gi, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ l.jsx(U1, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: p })
    ] }),
    I.map(([U, k, O], P) => /* @__PURE__ */ l.jsx(
      U1,
      {
        name: U,
        label: k,
        x: 652 + P * 116,
        y: 22,
        size: 56,
        onClick: O,
        ...j(U)
      },
      U
    )),
    /* @__PURE__ */ l.jsx(U1, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => $(-0.5), children: /* @__PURE__ */ l.jsx(gi, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${ae.toFixed(1)}度，点击打开空调界面`, onClick: Y, ...j("climate"), children: /* @__PURE__ */ l.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: ae.toFixed(1) }) }),
    /* @__PURE__ */ l.jsx(U1, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => $(0.5) }),
    /* @__PURE__ */ l.jsx(U1, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: W, ...j("seat") }),
    /* @__PURE__ */ l.jsx(U1, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": u, onClick: o })
  ] });
}
function au({ singleWeight: c = 1, wirelessEnabled: r = !0, darkArtwork: u = !1, onSwitch: o, onFeedback: f }) {
  const h = Math.max(0, Math.min(1, c)), p = h < 0.01, y = h < 0.99, g = (v, w, b, _ = 1) => /* @__PURE__ */ l.jsx("div", { className: "hmi-status-icon", style: { left: w, opacity: _ }, role: "img", "aria-label": b, "aria-hidden": _ < 0.01, children: /* @__PURE__ */ l.jsx(gi, { name: v }) }, v);
  return /* @__PURE__ */ l.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": u, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-status-home", style: { opacity: h, pointerEvents: p ? "none" : "auto" }, inert: p, "aria-hidden": p, children: [
      /* @__PURE__ */ l.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => f == null ? void 0 : f("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ l.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ l.jsx("img", { src: j3(`${ya}icons/login-avatar.svg`), alt: "", draggable: "false" }) }),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ l.jsx(U1, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => f == null ? void 0 : f("暂无新消息") }),
      /* @__PURE__ */ l.jsx(U1, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: o }),
      /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => f == null ? void 0 : f("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * h, r ? "无线充电" : "无线充电已关闭", r ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", h),
    g("wifi", 1393 + 80 * h, "无线网络已连接"),
    g("signal", 1481 + 80 * h, "5G信号"),
    g("battery", 1569 + 80 * h, "电量"),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * h, width: 51 }, children: "50%" }),
    /* @__PURE__ */ l.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * h, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - h, pointerEvents: h > 0.99 ? "none" : "auto" }, tabIndex: h > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": h > 0.99, onClick: () => f == null ? void 0 : f("账户服务待接入"), children: y && /* @__PURE__ */ l.jsx(
      "img",
      {
        src: `${ya}bitmaps/profile-160.webp`,
        srcSet: `${ya}bitmaps/profile-160.webp 160w, ${ya}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const Q9 = "/hmi-assets/", nu = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, iu = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function S0({ name: c, className: r = "" }) {
  const u = `hmi-media-icon ${r}`;
  return c === "pause" ? /* @__PURE__ */ l.jsx("img", { className: u, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ l.jsx(yi, { name: "media-qq-music", className: u }) : /* @__PURE__ */ l.jsx("img", { className: u, src: `${Q9}icons/${nu[c]}.svg`, alt: "", draggable: "false" });
}
function lu({ playing: c = !1, onTogglePlay: r, onSelectTrack: u, trackIndex: o = 0, onExpand: f, onFeedback: h }) {
  const [p, y] = R.useState("推荐"), g = Math.max(0, Math.min(a1.length - 1, o)), v = a1[g], w = (D) => {
    u == null || u(D), h == null || h("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, b = (D) => {
    y(D), D !== "推荐" && (h == null || h(`已选择「${D}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, _ = () => {
    r == null || r();
  };
  return /* @__PURE__ */ l.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "hmi-media-source", onClick: f, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ l.jsx(S0, { name: "qq" }),
        /* @__PURE__ */ l.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ l.jsx(S0, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((D, G) => /* @__PURE__ */ l.jsx(
        "button",
        {
          className: `hmi-media-tab${p === D ? " is-active" : ""}`,
          style: { left: [298, 394, 490][G], width: G === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": p === D,
          "aria-controls": "hmi-music-library",
          onClick: () => b(D),
          children: D
        },
        D
      )) })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${p}歌单`, tabIndex: 0, children: /* @__PURE__ */ l.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => w(1), children: [
        /* @__PURE__ */ l.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ l.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ l.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => w(2), children: [
        /* @__PURE__ */ l.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ l.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ l.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => w(3), children: [
        /* @__PURE__ */ l.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ l.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ l.jsx(S0, { name: "play" }) })
      ] }),
      /* @__PURE__ */ l.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ l.jsx("div", { className: "hmi-media-albums", children: iu.map((D, G) => /* @__PURE__ */ l.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => w(G + 1),
          "aria-label": `选择歌单：${D.title.replace(`
`, " ")}`,
          "aria-pressed": g === G + 1,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ l.jsx(Re, { src: `${Q9}bitmaps/${D.image}`, alt: "", draggable: "false", style: { left: D.rect[0], top: D.rect[1], width: D.rect[2], height: D.rect[3] } }) }),
            /* @__PURE__ */ l.jsx("span", { className: "hmi-media-album-title", children: D.title })
          ]
        },
        D.image
      )) })
    ] }) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ l.jsx(Re, { className: "hmi-media-current-cover", src: v.id === 0 ? `${v.image}?size=dock` : v.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ l.jsx("strong", { children: v.title.replace(`
`, " ") }),
        /* @__PURE__ */ l.jsx("span", { children: v.artist })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: _, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ l.jsx(S0, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ l.jsx("button", { className: "hmi-media-next", onClick: () => w((g + 1) % a1.length), "aria-label": "下一首", children: /* @__PURE__ */ l.jsx(S0, { name: "next" }) })
    ] })
  ] });
}
const Oe = (c = 408, r = 128, u, o) => ({
  position: "absolute",
  left: c - 408,
  top: `calc(${r}px - var(--hmi-settings-origin-y, 128px))`,
  width: u,
  height: o
}), su = (c, r) => c != null && c.startsWith("/") ? c : `/hmi-assets/settings/${r ? "common/" : ""}icons/${c}.svg`, r4 = R.createContext(!1);
function wa(c, r) {
  return R.useContext(r4) && r ? r : c;
}
function Qt({ name: c, common: r = !1, ...u }) {
  return /* @__PURE__ */ l.jsx("img", { "data-settings-icon": !0, src: su(c, r), alt: "", draggable: "false", ...u });
}
function G9({ src: c, lightSrc: r, x: u, y: o, width: f, height: h, style: p, ...y }) {
  const g = wa(c, r);
  return /* @__PURE__ */ l.jsx(Re, { alt: "", draggable: "false", src: g, style: { ...Oe(u, o, f, h), ...p }, ...y });
}
function La({ x: c = 408, y: r, width: u = 1448, height: o, radius: f = 32, style: h, children: p, ...y }) {
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-detail-card", style: { ...Oe(c, r, u, o), borderRadius: f, ...h }, ...y, children: p });
}
function Rt({ x: c = 440, y: r, width: u, height: o, size: f = 24, lineHeight: h = 36, weight: p = 400, color: y, children: g, style: v, as: w = "p", ...b }) {
  return /* @__PURE__ */ l.jsx(w, { className: "hmi-detail-text", style: { ...Oe(c, r, u, o), fontSize: f, lineHeight: `${h}px`, fontWeight: p, color: y, ...v }, ...b, children: g });
}
function ze({ x: c = 440, y: r, info: u = !0, children: o, style: f }) {
  return /* @__PURE__ */ l.jsxs("h3", { className: "hmi-setting-title", style: { ...Oe(c, r), ...f }, children: [
    o,
    u && /* @__PURE__ */ l.jsx(Qt, { name: "info" })
  ] });
}
function o4({ name: c, src: r, label: u }) {
  const o = wa(`/hmi-assets/settings/cars/${c}.webp`, `/hmi-assets/settings/cars/${c}-light.webp`);
  return /* @__PURE__ */ l.jsx(
    Re,
    {
      className: "hmi-settings-car-art",
      src: r ?? o,
      designWidth: r ? void 0 : 1448,
      alt: u,
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function vt({ title: c, y: r, height: u, children: o }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(Rt, { as: "h2", x: 408, y: r, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: c }),
    /* @__PURE__ */ l.jsx(La, { y: r + 60, height: u, children: o })
  ] });
}
function tt({ x: c = 440, y: r, width: u = 1384, style: o }) {
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-divider", style: { ...Oe(c, r - 0.5, u, 1), ...o } });
}
function Je({ x: c = 440, y: r, width: u = 1384, value: o, onChange: f, children: h, label: p, description: y, icon: g, disabled: v = !1, style: w }) {
  return /* @__PURE__ */ l.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${y ? "has-description" : ""}`, style: { ...Oe(c, r, u, 128), ...w }, children: [
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": p || h, "aria-checked": !!o, disabled: v, onClick: () => f(!o), children: /* @__PURE__ */ l.jsx("span", {}) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ l.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        g && /* @__PURE__ */ l.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ l.jsx(Qt, { name: typeof g == "string" ? g : "wiper-row" }) }),
        h
      ] }),
      y && /* @__PURE__ */ l.jsx("p", { children: y })
    ] })
  ] });
}
function kt({ x: c = 440, y: r, width: u = 1384, height: o = 80, items: f, value: h, onChange: p, label: y, disabled: g = !1, style: v }) {
  const w = f.map((b, _) => typeof b == "string" ? { value: _, label: b } : b);
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": y, style: { ...Oe(c, r, u, o), ...v }, children: w.map((b) => /* @__PURE__ */ l.jsxs("button", { type: "button", "aria-label": b.ariaLabel || void 0, disabled: g || b.disabled, "aria-pressed": h === b.value, onClick: () => p(b.value), children: [
    b.icon && /* @__PURE__ */ l.jsx(Qt, { name: b.icon, common: b.common ?? !0 }),
    /* @__PURE__ */ l.jsx("span", { children: b.label })
  ] }, b.value)) });
}
function cu({ x: c = 440, y: r, width: u = 676, value: o, onChange: f, label: h, min: p = 0, max: y = 100, step: g = 1, minLabel: v = "小", maxLabel: w = "大", suffix: b = "", hideValue: _ = !1, disabled: D = !1, style: G, thumbWidth: W = 145 }) {
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ...Oe(c, r, u, 80), "--hmi-detail-thumb-width": `${W}px`, ...G }, children: [
    /* @__PURE__ */ l.jsx("span", { className: "hmi-slider-min", children: v }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-slider-max", children: w }),
    /* @__PURE__ */ l.jsx("output", { "aria-hidden": "true", style: { left: (u - W) / 2, width: W }, children: _ ? "" : `${o}${b}` }),
    /* @__PURE__ */ l.jsx("input", { type: "range", "aria-label": h, "aria-valuetext": _ ? void 0 : `${o}${b}`, min: p, max: y, step: g, disabled: D, value: o, onChange: (Y) => f(Number(Y.target.value)) })
  ] });
}
function W2({ x: c = 440, y: r, width: u = 320, height: o = 80, children: f, label: h, icon: p, common: y = !1, corner: g = !1, onClick: v, disabled: w = !1, style: b }) {
  return /* @__PURE__ */ l.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": h || (typeof f == "string" ? f : void 0), disabled: w, style: { ...Oe(c, r, u, o), ...b }, onClick: v, children: [
    p && /* @__PURE__ */ l.jsx(Qt, { name: p, common: y }),
    /* @__PURE__ */ l.jsx("span", { children: f }),
    g && /* @__PURE__ */ l.jsx(Qt, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const ru = "/hmi-assets/settings/icons/info.svg", ou = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function uu(c, r) {
  return c.enabledWhen ? (Array.isArray(c.enabledWhen) ? c.enabledWhen : [c.enabledWhen]).every((o) => r[o.key] === o.value) : !0;
}
function du({ control: c, values: r, session: u, store: o, onFeedback: f }) {
  var Y, H;
  const { type: h, key: p, label: y } = c, g = uu(c, r), v = c.sessionKey ? u[c.sessionKey] : r[p], w = ((Y = c.descriptionLabels) == null ? void 0 : Y[String(v)]) ?? c.description, b = c.icon || ou[p], _ = ((H = c.valueLabels) == null ? void 0 : H[String(v)]) ?? c.value ?? (typeof v == "boolean" ? v ? "已开启" : "已关闭" : v) ?? "—", D = (N) => {
    c.sessionKey ? o.setSession(c.sessionKey, N) : o.set(p, N), c.feedback && f(c.feedback);
  }, G = (c.options || []).map((N) => typeof N == "object" ? N : { value: N, label: String(N) }), W = () => {
    c.command && o.command(c.command), f(c.feedback || `${y}：相关服务待接入。`);
  };
  return /* @__PURE__ */ l.jsx("div", { className: `hmi-framework-control hmi-framework-control--${h}`, "data-setting": p, children: h === "toggle" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      "button",
      {
        type: "button",
        className: "hmi-setting-toggle",
        role: "switch",
        "aria-label": y,
        "aria-checked": !!v,
        disabled: !g,
        onClick: () => D(!v),
        children: /* @__PURE__ */ l.jsx("span", {})
      }
    ),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ l.jsx("span", { children: y }),
      w && /* @__PURE__ */ l.jsx("p", { children: w })
    ] })
  ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    (h !== "action" || c.buttonLabel && c.buttonLabel !== y) && /* @__PURE__ */ l.jsxs("div", { className: "hmi-framework-label", children: [
      b && /* @__PURE__ */ l.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${b}.svg`, alt: "" }),
      /* @__PURE__ */ l.jsx("h3", { children: y }),
      c.info && /* @__PURE__ */ l.jsx("img", { src: ru, alt: "" })
    ] }),
    w && /* @__PURE__ */ l.jsx("p", { className: "hmi-framework-description", children: w }),
    h === "segments" && /* @__PURE__ */ l.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": y, children: G.map((N) => /* @__PURE__ */ l.jsx(
      "button",
      {
        type: "button",
        disabled: !g,
        "aria-pressed": v === N.value,
        onClick: () => D(N.value),
        children: N.label
      },
      String(N.value)
    )) }),
    h === "range" && /* @__PURE__ */ l.jsxs("div", { className: `hmi-framework-range${c.key === "ambientHuePosition" ? " is-color" : ""}`, children: [
      /* @__PURE__ */ l.jsx("span", { children: c.minLabel ?? c.min ?? 0 }),
      /* @__PURE__ */ l.jsx(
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
          onChange: (N) => D(Number(N.target.value))
        }
      ),
      /* @__PURE__ */ l.jsx("span", { children: c.maxLabel ?? c.max ?? 100 }),
      !c.hideValue && /* @__PURE__ */ l.jsxs("output", { "aria-hidden": "true", children: [
        v,
        c.unit || ""
      ] })
    ] }),
    h === "action" && /* @__PURE__ */ l.jsx(
      "button",
      {
        type: "button",
        className: "hmi-framework-action",
        disabled: !g,
        onClick: W,
        children: c.buttonLabel || y
      }
    ),
    h === "status" && /* @__PURE__ */ l.jsx("output", { className: "hmi-framework-value", children: _ })
  ] }) });
}
function fu({ page: c, snapshot: r, store: u, onFeedback: o }) {
  return c ? c.pending ? /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-framework", children: /* @__PURE__ */ l.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ l.jsx("h2", { children: c.title }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-framework-card hmi-framework-empty", children: [
      /* @__PURE__ */ l.jsx("h3", { children: "暂无可用内容" }),
      /* @__PURE__ */ l.jsx("p", { children: "此页面将在后续完善。" })
    ] })
  ] }) }) : /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-framework", "data-framework-page": c.sourceId, children: c.sections.map((f, h) => /* @__PURE__ */ l.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ l.jsx("h2", { children: f.title }),
    f.description && /* @__PURE__ */ l.jsx("p", { className: "hmi-framework-description", children: f.description }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-framework-card", children: f.controls.map((p, y) => /* @__PURE__ */ l.jsx(
      du,
      {
        control: p,
        values: r.values,
        session: r.session,
        store: u,
        onFeedback: o
      },
      `${p.key || p.label}-${p.type}-${y}`
    )) })
  ] }, `${f.title}-${h}`)) }) : null;
}
const S3 = [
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
], hu = {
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
}, mu = {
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
}, e4 = "var(--hmi-text-secondary)", q1 = (c, r) => (u) => c.set(r, u), st = (c, r, u) => ({ value: c, label: r, ...u ? { icon: u } : {} }), pu = /* @__PURE__ */ l.jsx(Qt, { name: "info", className: "hmi-le-row-info" });
function Aa({ y: c, title: r, field: u, snapshot: o, store: f, withInfo: h = !1, ...p }) {
  return /* @__PURE__ */ l.jsxs(Je, { y: c - 8, value: o.values[u], onChange: q1(f, u), label: r, ...p, children: [
    r,
    h && pu
  ] });
}
function R0({ y: c, children: r, ...u }) {
  return /* @__PURE__ */ l.jsx(Rt, { y: c, size: 20, lineHeight: 30, color: e4, ...u, children: r });
}
function gu({ snapshot: c, store: r }) {
  const u = c.values;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ l.jsx(vt, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ l.jsx(ze, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ l.jsx(kt, { y: 398, width: 1030, label: "车外灯光", value: u.exteriorLightMode, onChange: q1(r, "exteriorLightMode"), items: [
      st("off", "关闭"),
      { ...st("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...st("position", "", "position-light"), ariaLabel: "位置灯" },
      st("auto", "自动")
    ] }),
    /* @__PURE__ */ l.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: Oe(1502, 398, 322, 80), "aria-pressed": u.rearFogLight, onClick: () => r.set("rearFogLight", !u.rearFogLight), children: [
      /* @__PURE__ */ l.jsx(Qt, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ l.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ l.jsx(tt, { y: 534 }),
    /* @__PURE__ */ l.jsx(Qt, { common: !0, name: "headlight-height", style: Oe(440, 590, 48, 48) }),
    /* @__PURE__ */ l.jsx(ze, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ l.jsx(kt, { y: 662, label: "前照明灯高度调节", value: u.headlightHeight, onChange: q1(r, "headlightHeight"), items: [
      st("lowest", "最低"),
      st("low", "低"),
      st("middle", "中"),
      st("high", "高"),
      st("highest", "最高")
    ] }),
    /* @__PURE__ */ l.jsx(tt, { y: 798 }),
    /* @__PURE__ */ l.jsx(Je, { y: 854, value: u.intelligentHighBeam, onChange: q1(r, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ l.jsx(Je, { y: 1014, value: u.rearPositionWithDrl, onChange: q1(r, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ l.jsx(vt, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ l.jsx(kt, { y: 1388, label: "伴我回家", value: u.followMeHome, onChange: q1(r, "followMeHome"), items: [st("off", "关闭"), st("15", "15s"), st("30", "30s"), st("60", "60s")] }),
    /* @__PURE__ */ l.jsx(R0, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ l.jsx(tt, { y: 1570 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ l.jsx(kt, { y: 1692, label: "迎送宾灯光", value: u.welcomeLighting, onChange: q1(r, "welcomeLighting"), items: [st("off", "关闭"), st("cheerful", "欢快"), st("comfort", "舒适"), st("free", "自由")] }),
    /* @__PURE__ */ l.jsx(tt, { y: 1828 }),
    /* @__PURE__ */ l.jsx(Aa, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: c, store: r }),
    /* @__PURE__ */ l.jsx(Aa, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: c, store: r })
  ] });
}
function vu({ snapshot: c, store: r }) {
  const u = wa("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), o = c.values;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ l.jsx("div", { className: "hmi-le-cabin-mask-x", style: Oe(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ l.jsx(Re, { src: u, alt: "", draggable: "false", fetchPriority: "high" }) }) }) }) }),
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: Oe(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": o.ambientEnabled, onClick: () => r.set("ambientEnabled", !o.ambientEnabled), children: /* @__PURE__ */ l.jsx(Qt, { common: !0, name: "close" }) }),
    /* @__PURE__ */ l.jsx(La, { y: 702, height: 468 }),
    /* @__PURE__ */ l.jsx(ze, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ l.jsx(kt, { y: 800, width: 676, label: "氛围灯模式", value: o.ambientMode, onChange: q1(r, "ambientMode"), disabled: !o.ambientEnabled, items: [st("static", "静态"), st("music", "音乐律动")] }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-le-brightness", style: Oe(1148, 800, 676, 80), children: [
      /* @__PURE__ */ l.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * o.ambientBrightness) } }),
      /* @__PURE__ */ l.jsx(Qt, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ l.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: o.ambientBrightness, disabled: !o.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (f) => r.set("ambientBrightness", Number(f.target.value)) })
    ] }),
    /* @__PURE__ */ l.jsx(tt, { y: 936 }),
    /* @__PURE__ */ l.jsx(ze, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ l.jsx(kt, { y: 1058, width: 676, label: "氛围灯颜色模式", value: o.ambientColorMode, onChange: q1(r, "ambientColorMode"), disabled: !o.ambientEnabled, items: [st("single", "单色"), st("multiple", "多色")] }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-le-hue", style: Oe(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ l.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * o.ambientHuePosition } }),
      /* @__PURE__ */ l.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: o.ambientHuePosition, disabled: !o.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (f) => r.set("ambientHuePosition", Number(f.target.value)) })
    ] })
  ] });
}
function yu({ snapshot: c, store: r, discharge: u }) {
  const o = u ? "dischargeLimit" : "chargeLimit", f = c.values[o], h = u ? 93 + (f - 15) * 6.68 : 627 + (f - 92) * 6.68;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("div", { className: `hmi-le-energy-bar ${u ? "is-discharge" : ""}`, style: Oe(468, 900, 676, 80), children: /* @__PURE__ */ l.jsx("div", {}) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-le-ticks", style: Oe(u ? 524 : 842, 988, u ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: u ? 71 : 51 }, (p, y) => /* @__PURE__ */ l.jsx("i", { style: { left: y * 6, height: y === 0 || y === (u ? 70 : 30) || y === 50 && !u ? 16 : 8 } }, y)) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-le-limit-marker", style: Oe(468 + Math.min(674, Math.max(2, h)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsxs(Rt, { x: 468 + Math.min(674, Math.max(2, h)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      f,
      "%"
    ] }),
    /* @__PURE__ */ l.jsx("input", { className: "hmi-le-limit-input", style: Oe(468, 876, 676, 128), "aria-label": u ? "放电电量限值" : "充电限值", "aria-valuetext": `${f}%`, type: "range", min: "0", max: "100", step: "1", value: f, onChange: (p) => r.set(o, Number(p.target.value)) }),
    !u && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(R0, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ l.jsx(R0, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function F9({ snapshot: c, store: r, onFeedback: u, discharge: o = !1 }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(La, { y: 232, height: o ? 832 : 866, children: /* @__PURE__ */ l.jsx(o4, { name: o ? "discharge" : "charge", label: o ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-le-cltc", style: Oe(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 440, size: 28, lineHeight: 42, color: e4, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ l.jsxs(W2, { x: 468, y: 522, width: 321, onClick: () => u == null ? void 0 : u(`当前仅为原型${o ? "放" : "充"}电会话状态；未连接车辆${o ? "放" : "充"}电设备。`), children: [
      "停止",
      o ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ l.jsx(tt, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ l.jsx(ze, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 760, size: 28, lineHeight: 42, color: e4, children: o ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ l.jsx(yu, { snapshot: c, store: r, discharge: o })
  ] });
}
function Cu({ snapshot: c, store: r, onFeedback: u }) {
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ l.jsx(F9, { snapshot: c, store: r, onFeedback: u }),
    /* @__PURE__ */ l.jsx(La, { y: 1154, height: 1024 }),
    /* @__PURE__ */ l.jsx(Aa, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: c, store: r }),
    /* @__PURE__ */ l.jsx(W2, { y: 1314, width: 321, corner: !0, disabled: !c.values.scheduledCharging, onClick: () => u == null ? void 0 : u("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ l.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ l.jsx("span", { children: "每天" }),
      /* @__PURE__ */ l.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ l.jsx(tt, { y: 1450 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ l.jsx(W2, { y: 1572, width: 321, onClick: () => u == null ? void 0 : u("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ l.jsx(R0, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ l.jsx(Aa, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: c, store: r, withInfo: !0 }),
    /* @__PURE__ */ l.jsx(tt, { y: 1898 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ l.jsx(cu, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: c.values.chargeCurrentLimit, onChange: q1(r, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ l.jsx(R0, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function bu({ snapshot: c, store: r, onFeedback: u }) {
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ l.jsx(F9, { snapshot: c, store: r, onFeedback: u, discharge: !0 }),
    /* @__PURE__ */ l.jsx(La, { y: 1120, height: 320 }),
    /* @__PURE__ */ l.jsx(Aa, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: c, store: r, withInfo: !0 }),
    /* @__PURE__ */ l.jsx(Aa, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: c, store: r, withInfo: !0 })
  ] });
}
const xu = {
  "lights/exterior": { Component: gu, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: vu, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: Cu, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: bu, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, wu = `// Coordinates are on the full driving-mode card, including its empty right side.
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
`, Au = `// UVs are registered to the entire Sketch card, including its empty right side.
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
`, Lu = `precision highp float;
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
`, Su = ["sport", "eco", "comfort", "performance", "snow"], Eu = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, ju = Lu.replace("#include FLOW", wu).replace("#include ATMOSPHERE", Au);
function Du(c) {
  const r = document.createElement("canvas");
  r.width = 1040, r.height = 500;
  const u = r.getContext("2d");
  u.fillStyle = "#f00", u.fillRect(0, 0, r.width, r.height);
  const o = [0, 5, 1, 3, 4][c];
  u.setTransform(r.width / 1300, 0, 0, r.height / 624 * 270 / 218, 0, 198 * r.height / 624), u.fillStyle = "black", u.strokeStyle = "black", u.lineWidth = 4, u.lineJoin = "round", u.filter = "blur(1.2px)";
  const f = new Path2D(`M142 142 Q164 127 199 117 Q237 107 296 106
    Q345 ${79 + o} 380 ${69 + o} Q438 ${50 + o} 513 ${59 + o}
    Q584 ${62 + o} 655 85 Q691 97 721 96 L719 109 L730 143
    L730 163 Q722 179 660 185 Q651 197 619 198 Q581 202 568 184
    L301 184 Q295 199 253 199 Q220 199 209 185 L143 178 Z`);
  if (u.fill(f), u.stroke(f), c === 0) {
    u.setTransform(r.width / 2172, 0, 0, r.height / 1044, 0, 0);
    const h = new Path2D(`M348 586 Q405 562 482 560 Q592 564 715 557
      Q821 552 928 550 Q1024 545 1098 550 L1118 564 Q1135 582 1163 588
      Q1165 606 1155 624 L1123 646 Q1105 652 1098 654
      Q1080 583 1014 586 Q938 586 927 659 L916 682
      Q755 689 537 692 L509 687 Q507 609 457 590
      Q401 567 354 602 Z`);
    h.addPath(new Path2D("M484 591 L526 588 L526 598 L500 611 L485 605 Z")), h.addPath(new Path2D("M708 571 L756 568 L756 578 L708 581 Z")), h.addPath(new Path2D("M917 565 L964 560 L964 571 L917 577 Z")), u.filter = "blur(1.4px)", u.globalCompositeOperation = "lighter", u.fillStyle = "#0f0", u.fill(h, "evenodd");
  }
  return r;
}
function ku(c) {
  const r = document.createElement("canvas");
  r.width = 128, r.height = 64;
  const u = r.getContext("2d");
  u.fillStyle = "#19181a", u.fillRect(0, 0, r.width, r.height), u.drawImage(c, 540, 767, 378, 88, 0, 0, r.width, r.height);
  const { data: o } = u.getImageData(0, 0, r.width, r.height), f = new Uint8Array(r.width * r.height);
  for (let h = 0; h < r.height; h++) {
    const p = h * r.width;
    let y = 0, g = 0;
    for (let b = 0; b < r.width; b++) {
      const _ = (p + b) * 4, D = Math.round(0.21 * o[_] + 0.72 * o[_ + 1] + 0.07 * o[_ + 2]);
      f[p + b] = D, y += D, g += D * D;
    }
    const v = y / r.width, w = Math.sqrt(Math.max(16, g / r.width - v * v));
    for (let b = 0; b < r.width; b++)
      f[p + b] = Math.min(255, Math.max(0, 128 + 47 * (f[p + b] - v) / w));
  }
  return { width: r.width, height: r.height, values: f };
}
function Mu(c, r) {
  const u = r.createProgram(), o = [];
  for (const [N, ae] of [[r.VERTEX_SHADER, Eu], [r.FRAGMENT_SHADER, ju]]) {
    const ne = r.createShader(N);
    r.shaderSource(ne, ae), r.compileShader(ne), r.attachShader(u, ne), o.push(ne);
  }
  r.linkProgram(u);
  const f = r.getProgramParameter(u, r.LINK_STATUS), h = f ? "" : o.map((N) => r.getShaderInfoLog(N)).join(`
`) + r.getProgramInfoLog(u);
  if (o.forEach((N) => r.deleteShader(N)), !f)
    throw r.deleteProgram(u), new Error(h);
  r.useProgram(u);
  const p = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, p), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), r.STATIC_DRAW);
  const y = r.getAttribLocation(u, "point");
  r.enableVertexAttribArray(y), r.vertexAttribPointer(y, 2, r.FLOAT, !1, 0, 0);
  const g = ["uArt", "uMask", "uPrevious", "uRoad"].map((N, ae) => {
    const ne = r.createTexture();
    return r.activeTexture(r.TEXTURE0 + ae), r.bindTexture(r.TEXTURE_2D, ne), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, 1, 1, 0, r.RGBA, r.UNSIGNED_BYTE, new Uint8Array(4)), r.uniform1i(r.getUniformLocation(u, N), ae), ne;
  }), v = r.getUniformLocation(u, "uMode"), w = r.getUniformLocation(u, "uTime"), b = r.getUniformLocation(u, "uHandoff"), _ = r.getUniformLocation(u, "uWheelPace"), D = r.getUniformLocation(u, "uCard"), G = r.getUniformLocation(u, "uLight");
  let W = null, Y = !1, H = !1;
  return {
    use(N, ae, ne, $, pe) {
      if (N === W) return;
      Y = !!W, [g[0], g[2]] = [g[2], g[0]], r.activeTexture(r.TEXTURE2), r.bindTexture(r.TEXTURE_2D, g[2]), W = N;
      const ee = Su.indexOf(ae);
      if ([N, Du(ee)].forEach((j, I) => {
        r.activeTexture(r.TEXTURE0 + I), r.bindTexture(r.TEXTURE_2D, g[I]), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, j);
      }), ee === 0 && (r.uniform2f(_, ne, $), !H)) {
        const j = ku(N);
        r.activeTexture(r.TEXTURE3), r.bindTexture(r.TEXTURE_2D, g[3]), r.texImage2D(r.TEXTURE_2D, 0, r.LUMINANCE, j.width, j.height, 0, r.LUMINANCE, r.UNSIGNED_BYTE, j.values), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.MIRRORED_REPEAT), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.MIRRORED_REPEAT), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR), r.generateMipmap(r.TEXTURE_2D), H = !0;
      }
      pe ? r.uniform3f(D, 238 / 255, 242 / 255, 252 / 255) : r.uniform3f(D, 0.098, 0.094, 0.102), r.uniform1f(G, Number(pe)), r.uniform1i(v, ee);
    },
    resize() {
      const N = c.getBoundingClientRect(), ae = Math.min(devicePixelRatio, 2), ne = Math.max(1, Math.min(1564, Math.round(N.width * ae))), $ = Math.max(1, Math.min(1044, Math.round(N.height * ae)));
      (c.width !== ne || c.height !== $) && (c.width = ne, c.height = $), r.viewport(0, 0, ne, $);
    },
    draw(N) {
      const ae = Math.min(1, N / 0.32);
      r.uniform1f(b, Y ? 1 - ae * ae * (3 - 2 * ae) : 0), r.uniform1f(w, N), r.drawArrays(r.TRIANGLES, 0, 3);
    },
    dispose() {
      g.forEach((N) => r.deleteTexture(N)), r.deleteBuffer(p), r.deleteProgram(u);
    }
  };
}
function Bu({ image: c, mode: r, visible: u, wheelPeriod: o, wheelRise: f, light: h }) {
  const p = R.useRef(null), y = R.useRef(null), g = R.useRef(null);
  return R.useLayoutEffect(() => {
    var v;
    y.current = { image: c, mode: r, visible: u, wheelPeriod: o, wheelRise: f, light: h }, (v = g.current) == null || v.call(g);
  }, [c, r, u, o, f, h]), R.useLayoutEffect(() => {
    const v = p.current, w = matchMedia("(prefers-reduced-motion:reduce)");
    let b = null, _ = null, D = 0, G = 0, W = 0, Y = null, H = !1;
    function N() {
      cancelAnimationFrame(D), D = 0, G = 0;
    }
    function ae(ee) {
      G && (W += Math.min(0.08, (ee - G) / 1e3)), G = ee, _.draw(W), D = requestAnimationFrame(ae);
    }
    function ne() {
      const { image: ee, mode: j, visible: I, wheelPeriod: U, wheelRise: k, light: O } = y.current;
      if (!ee || !I || w.matches || H) {
        N();
        return;
      }
      if (!_) {
        if (b = v.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !b || b.isContextLost()) return;
        try {
          _ = Mu(v, b);
        } catch (P) {
          console.error("Driving light shader", P), H = !0;
          return;
        }
      }
      Y !== ee && (_.use(ee, j, U, k, O), Y = ee, W = 0, G = 0), _.resize(), _.draw(W), D || (D = requestAnimationFrame(ae));
    }
    const $ = (ee) => {
      ee.preventDefault(), N(), _ = null, Y = null;
    }, pe = () => {
      H = !1, ne();
    };
    return g.current = ne, w.addEventListener("change", ne), window.addEventListener("resize", ne), v.addEventListener("webglcontextlost", $), v.addEventListener("webglcontextrestored", pe), ne(), () => {
      N(), g.current = null, w.removeEventListener("change", ne), window.removeEventListener("resize", ne), v.removeEventListener("webglcontextlost", $), v.removeEventListener("webglcontextrestored", pe), _ == null || _.dispose(), b && queueMicrotask(() => {
        var ee;
        v.isConnected || (ee = b.getExtension("WEBGL_lose_context")) == null || ee.loseContext();
      });
    };
  }, []), /* @__PURE__ */ l.jsx("canvas", { ref: p, className: "hmi-mode-light", "aria-hidden": "true" });
}
const Y9 = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, qs = "/hmi-assets/settings/cars";
let ci;
function Tu(c) {
  if (ci) return ci;
  const r = c.naturalWidth / 4, u = 2 * Math.PI / (80 * Y9.sport.period);
  return ci = [0, 1].map((o) => {
    const f = document.createElement("canvas");
    f.width = f.height = r;
    const h = f.getContext("2d");
    h.translate(r / 2, r / 2), h.beginPath(), h.arc(0, 0, r / 2, 0, 2 * Math.PI), h.clip(), h.globalCompositeOperation = "lighter";
    const p = 32;
    for (let y = 0; y < p; y++) {
      const g = (y + 0.5) / p;
      h.globalAlpha = (0.44 + 1.68 * (1 - g) ** 2) / p, h.save(), h.rotate(g * u), h.drawImage(c, r, o * r, r, r, -r / 2, -r / 2, r, r), h.restore();
    }
    return f;
  }), ci;
}
function _u({ surface: c }) {
  const r = R.useRef(null);
  return R.useLayoutEffect(() => {
    r.current.getContext("2d").drawImage(c, 0, 0);
  }, [c]), /* @__PURE__ */ l.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ l.jsx("canvas", { ref: r, width: c.width, height: c.height }),
    /* @__PURE__ */ l.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function p9({ axle: c, rear: r, reflected: u, shutter: o }) {
  const [f, h, p, y, g] = c, v = {
    left: `${(f + 0.5 - p) / 2172 * 100}%`,
    top: `${((u ? g : h) + 0.5) / 1044 * 100}%`,
    width: `${2 * p / 2172 * 100}%`,
    "--wheel-projection": y / p * (u ? 0.82 : 1),
    "--axle-row": r ? "100%" : "0%"
  };
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (u ? " hmi-wheel-reflection" : ""), style: v, children: [
    (!u || !o) && /* @__PURE__ */ l.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-wheel-face", children: o ? /* @__PURE__ */ l.jsx(_u, { surface: o }) : /* @__PURE__ */ l.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !u && /* @__PURE__ */ l.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function zu({ mode: c }) {
  const r = R.useRef(null), u = R.useContext(r4), o = `${qs}/${c.key}${u ? "-light" : ""}.webp`, [f, h] = R.useState(!1), [p, y] = R.useState(() => ({ mode: c, light: u, src: o, moving: !1 }));
  R.useEffect(() => {
    let G = !0;
    const W = a9(`${qs}/wheels/${c.key}.webp`, "auto").catch(() => null), Y = { mode: c, light: u, src: o, moving: !1 };
    return a9(o).then(async (H) => {
      if (!G) return;
      y({ ...Y, image: H });
      const N = await W;
      G && N && y({
        ...Y,
        image: H,
        moving: !0,
        shutters: c.key === "sport" ? Tu(N) : null
      });
    }).catch(() => {
      G && y(Y);
    }), () => {
      G = !1;
    };
  }, [c, u, o]), R.useEffect(() => {
    let G = !1;
    const W = () => h(G && !document.hidden), Y = new IntersectionObserver(([H]) => {
      G = H.isIntersecting, W();
    });
    return Y.observe(r.current), document.addEventListener("visibilitychange", W), () => {
      Y.disconnect(), document.removeEventListener("visibilitychange", W);
    };
  }, []);
  const { key: g, title: v } = p.mode, { axles: w, period: b, rise: _, reflection: D } = Y9[g];
  return /* @__PURE__ */ l.jsxs("div", { ref: r, className: "hmi-driving-art", "data-light": p.light, "data-running": f, style: {
    "--wheel-atlas": `url("${qs}/wheels/${g}.webp")`,
    "--wheel-period": `${b}s`,
    "--wheel-rise": `${_}s`,
    "--launch-end": `${-180 * _ / b}deg`,
    "--reflection-strength": D
  }, children: [
    /* @__PURE__ */ l.jsx(o4, { name: g, src: p.src, label: `${v}模式车模` }),
    /* @__PURE__ */ l.jsx(Bu, { image: p.image, light: p.light, mode: g, visible: f, wheelPeriod: b, wheelRise: _ }),
    p.moving && /* @__PURE__ */ l.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: w.map((G, W) => {
      var Y, H;
      return /* @__PURE__ */ l.jsxs(E3.Fragment, { children: [
        /* @__PURE__ */ l.jsx(p9, { axle: G, rear: W === 1, shutter: (Y = p.shutters) == null ? void 0 : Y[W] }),
        /* @__PURE__ */ l.jsx(p9, { axle: G, rear: W === 1, shutter: (H = p.shutters) == null ? void 0 : H[W], reflected: !0 })
      ] }, W);
    }) }, g)
  ] });
}
const V9 = (c) => `/hmi-assets/settings/detail-driving/${c}.png`, X9 = (c) => `/hmi-assets/settings/detail-driving/${c}-light.webp`, J2 = (c, r) => c.map((u, o) => ({ value: u, label: r[o] })), g9 = J2(["low", "middle", "high"], ["低", "中", "高"]), Hs = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function M0({ y: c, children: r }) {
  return /* @__PURE__ */ l.jsx(Rt, { y: c, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: r });
}
function ri(c) {
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ l.jsx(Je, { ...c, style: { height: 112 } }) });
}
function Nu({ value: c, onChange: r }) {
  const u = Hs.find((o) => o.key === c) || Hs[0];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(vt, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ l.jsx(zu, { mode: u }) }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: u.title }),
    /* @__PURE__ */ l.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ...Oe(552, 287, 8, 8), background: u.color } }),
    /* @__PURE__ */ l.jsx(G9, { src: V9(`word-${u.key}`), lightSrc: X9(`word-${u.key}`), x: 570, y: 268, width: u.wordWidth, height: 53 }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ...Oe(468, 342, 130, 48), "--mode-color": u.color }, children: [
      /* @__PURE__ */ l.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ l.jsx(Qt, { name: "check", common: !0, style: u.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: u.description }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: Oe(1436, 264, 360, 576), children: Hs.map((o) => /* @__PURE__ */ l.jsxs("button", { type: "button", "aria-pressed": c === o.key, onClick: () => r(o.key), children: [
      /* @__PURE__ */ l.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ l.jsx(Qt, { name: `mode-${o.key}`, common: !0 }) }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-driving-mode-label", children: o.title }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-driving-mode-summary", children: o.summary })
    ] }, o.key)) })
  ] });
}
function Ru({ snapshot: c, store: r }) {
  const u = c.values, o = (f) => (h) => r.set(f, h);
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ l.jsx(Nu, { value: u.drivingMode, onChange: o("drivingMode") }),
    /* @__PURE__ */ l.jsx(vt, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ l.jsx(kt, { y: 1114, value: u.regenerationLevel, onChange: o("regenerationLevel"), label: "能量回收等级", items: [...g9, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ l.jsx(M0, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ l.jsx(tt, { y: 1296 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ l.jsx(kt, { y: 1418, width: 1030, value: u.powerMode, onChange: o("powerMode"), label: "动力模式", items: J2(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ l.jsx(M0, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ l.jsx(ri, { y: 1576, value: u.forceElectric, onChange: o("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ l.jsx(vt, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ l.jsx(kt, { y: 1934, width: 1030, value: u.suspensionHeight, onChange: o("suspensionHeight"), label: "悬架高度", items: g9, disabled: u.suspensionServiceMode }) }),
    /* @__PURE__ */ l.jsx(M0, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ l.jsx(ri, { y: 2092, value: u.speedAdaptiveSuspension, onChange: o("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ l.jsx(Je, { y: 2236, value: u.easyLoading, onChange: o("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ l.jsx(ri, { y: 2396, value: u.easyEntrySuspension, onChange: o("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ l.jsx(Je, { y: 2540, value: u.suspensionServiceMode, onChange: o("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ l.jsx(vt, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ l.jsx(Je, { y: 2848, value: u.electronicParking, onChange: o("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ l.jsx(Je, { y: 3008, value: u.stabilityControl, onChange: o("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ l.jsx(Je, { y: 3168, value: u.hillDescent, onChange: o("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ l.jsx(ri, { y: 3328, value: u.comfortStop, onChange: o("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ l.jsx(Je, { y: 3472, value: u.crabMode, onChange: o("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ l.jsx(tt, { y: 3656 }),
    /* @__PURE__ */ l.jsx(ze, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ l.jsx(kt, { y: 3778, width: 676, value: u.autoHoldActivation, onChange: o("autoHoldActivation"), label: "自动驻车", items: J2(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ l.jsx(M0, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function w3({ name: c, y: r }) {
  const u = r < 980;
  return /* @__PURE__ */ l.jsx(
    G9,
    {
      src: V9(c),
      lightSrc: X9(c),
      x: 1348,
      y: r,
      width: 476,
      height: 180,
      className: "hmi-adas-figure",
      loading: u ? "eager" : "lazy",
      fetchPriority: u ? "high" : "low"
    }
  );
}
function Ou({ snapshot: c, store: r }) {
  const u = c.values, o = (f) => (h) => r.set(f, h);
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ l.jsx(vt, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ l.jsx(Je, { y: 348, value: u.forwardCollisionWarning, onChange: o("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ l.jsx(w3, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ l.jsx(ze, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ l.jsx(kt, { y: 574, width: 1030, value: u.forwardWarningSensitivity, onChange: o("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !u.forwardCollisionWarning, items: J2(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ l.jsx(tt, { y: 710 }),
    /* @__PURE__ */ l.jsx(Je, { y: 766, value: u.automaticEmergencyBraking, onChange: o("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ l.jsx(w3, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ l.jsx(tt, { y: 950 }),
    /* @__PURE__ */ l.jsx(Je, { y: 1006, value: u.emergencySteering, onChange: o("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ l.jsx(w3, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ l.jsx(vt, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ l.jsx(Je, { y: 1314, value: u.rearCollisionWarning, onChange: o("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ l.jsx(w3, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ l.jsx(tt, { y: 1498 }),
    /* @__PURE__ */ l.jsx(Je, { y: 1554, value: u.lowSpeedEmergencyBraking, onChange: o("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ l.jsx(w3, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ l.jsx(vt, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ l.jsx(Je, { y: 1862, value: u.laneDepartureAssist, onChange: o("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ l.jsx(w3, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ l.jsx(ze, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ l.jsx(kt, { y: 2088, width: 676, value: u.laneAssistMode, onChange: o("laneAssistMode"), label: "车道偏离辅助模式", disabled: !u.laneDepartureAssist, items: J2(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ l.jsx(ze, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ l.jsx(kt, { y: 2266, width: 676, value: u.laneWarningMode, onChange: o("laneWarningMode"), label: "车道偏离报警方式", disabled: !u.laneDepartureAssist, items: J2(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ l.jsx(tt, { y: 2402 }),
    /* @__PURE__ */ l.jsx(Je, { y: 2458, value: u.emergencyLaneKeeping, onChange: o("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ l.jsx(w3, { name: "lane-keeping", y: 2426 })
  ] });
}
function Uu({ value: c, onChange: r }) {
  const u = c <= 50 ? 342 * c / 50 : 342 + 326 * (c - 50) / 50;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-center-brightness", style: Oe(440, 330, 676, 80), children: [
    /* @__PURE__ */ l.jsx("span", { className: "hmi-center-brightness-fill", style: { width: u } }),
    /* @__PURE__ */ l.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ l.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ l.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c, "aria-label": "中控屏亮度调节", onChange: (o) => r(Number(o.target.value)) })
  ] });
}
function qu({ snapshot: c, store: r, onFeedback: u }) {
  const o = c.values, f = (h) => (p) => r.set(h, p);
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ l.jsx(La, { y: 232, height: 1030 }),
    /* @__PURE__ */ l.jsx(ze, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ l.jsx(Uu, { value: o.centerBrightness, onChange: f("centerBrightness") }),
    /* @__PURE__ */ l.jsx(W2, { x: 1148, y: 330, width: 322, onClick: () => u == null ? void 0 : u("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ l.jsx(tt, { y: 466 }),
    /* @__PURE__ */ l.jsx(ze, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ l.jsx(kt, { y: 588, width: 1030, value: o.systemTheme, onChange: f("systemTheme"), label: "系统主题", items: J2(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ l.jsx(M0, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ l.jsx(tt, { y: 770 }),
    /* @__PURE__ */ l.jsx(ze, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ l.jsx(kt, { y: 892, width: 676, value: o.timeFormat, onChange: f("timeFormat"), label: "时间制式", items: J2(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ l.jsx(tt, { y: 1028 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ l.jsx(W2, { y: 1150, onClick: () => u == null ? void 0 : u("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const Hu = {
  "driving/main": { Component: Ru, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: Ou, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: qu, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, L3 = (c) => `/hmi-assets/settings/detail-sound/${c}.png`, t4 = (c) => `/hmi-assets/settings/detail-sound/${c}-light.webp`, u4 = "var(--hmi-text-secondary)", v9 = (c, r) => c.map((u, o) => ({ value: u, label: r[o] }));
function $9() {
  const c = [
    ["interior", 0.04, 2, 0],
    ["fridge", -0.02, 1, 0],
    ["device", 0.02, 0.52, 0],
    ["lamp", -0.02, 0.52, 0],
    ["glow", 0, 2, 135],
    ["glow-soft", 0, 2, 138.6188214026187]
  ];
  return /* @__PURE__ */ l.jsx("svg", { width: "0", height: "0", "aria-hidden": "true", className: "hmi-sds-filter-definitions", children: /* @__PURE__ */ l.jsx("defs", { children: c.map(([r, u, o, f]) => /* @__PURE__ */ l.jsxs("filter", { id: `hmi-sds-${r}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB", children: [
    /* @__PURE__ */ l.jsx("feColorMatrix", { type: "hueRotate", values: f }),
    /* @__PURE__ */ l.jsx("feColorMatrix", { type: "saturate", values: o }),
    /* @__PURE__ */ l.jsxs("feComponentTransfer", { children: [
      /* @__PURE__ */ l.jsx("feFuncR", { type: "linear", slope: "1", intercept: u }),
      /* @__PURE__ */ l.jsx("feFuncG", { type: "linear", slope: "1", intercept: u }),
      /* @__PURE__ */ l.jsx("feFuncB", { type: "linear", slope: "1", intercept: u })
    ] }),
    r === "glow-soft" && /* @__PURE__ */ l.jsx("feGaussianBlur", { stdDeviation: "14.4814814814815" })
  ] }, r)) }) });
}
function Zu({ x: c, y: r, label: u, field: o, icon: f, snapshot: h, store: p }) {
  const y = h.values[o], g = y <= 50 ? y / 50 * 342 : 342 + (y - 50) / 50 * 326;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-volume", style: Oe(c, r, 676, 80), children: [
    /* @__PURE__ */ l.jsx("span", { className: "hmi-sds-volume-fill", style: { width: g } }),
    /* @__PURE__ */ l.jsx(Qt, { name: f, common: !0, className: "hmi-sds-volume-icon" }),
    /* @__PURE__ */ l.jsx("output", { "aria-hidden": "true", children: y }),
    /* @__PURE__ */ l.jsx(
      "input",
      {
        type: "range",
        min: "0",
        max: "100",
        step: "1",
        value: y,
        "aria-label": `${u}音量`,
        "aria-valuetext": `${y}${o === "mediaVolume" && h.session.muted ? "，已静音" : ""}`,
        onChange: (v) => p.set(o, Number(v.target.value))
      }
    )
  ] });
}
function Qu({ snapshot: c, store: r }) {
  const { values: u } = c, o = (f, h, p, y) => /* @__PURE__ */ l.jsx(Je, { y: y ? p : p - 8, value: u[f], onChange: (g) => r.set(f, g), description: y, children: h }, f);
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ l.jsx(vt, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([f, h, p, y, g]) => /* @__PURE__ */ l.jsxs(E3.Fragment, { children: [
      /* @__PURE__ */ l.jsx(ze, { x: f, y: h, info: !1, children: p }),
      /* @__PURE__ */ l.jsx(Zu, { x: f, y: h + 66, label: p, field: y, icon: g, snapshot: c, store: r })
    ] }, y)),
    /* @__PURE__ */ l.jsx(vt, { title: "舱内声音", y: 760, height: 1136 }),
    o("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    o("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    o("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    o("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    o("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ l.jsx(tt, { y: 1676 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ l.jsx(kt, { y: 1798, width: 1030, label: "仪表提示音", items: v9(["low", "middle", "high"], ["低", "中", "高"]), value: u.clusterPromptVolume, onChange: (f) => r.set("clusterPromptVolume", f) }),
    /* @__PURE__ */ l.jsx(Rt, { y: 1894, size: 20, lineHeight: 30, color: u4, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ l.jsx(vt, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    o("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    o("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    o("duckMediaForDoor", "开门时压低媒体音量", 2392),
    o("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ l.jsx(vt, { title: "舱外声音", y: 2736, height: 192 }),
    o("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ l.jsx(vt, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ l.jsx(ze, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ l.jsx(kt, { y: 3202, width: 1030, label: "驾驶辅助播报", items: v9(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: u.assistAnnouncement, onChange: (f) => r.set("assistAnnouncement", f) }),
    o("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function Zs({ y: c, label: r, field: u, items: o, values: f, store: h, disabled: p = !1, onFeedback: y }) {
  return /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": r, children: o.map(([g, v, w], b) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: Oe(440 + b % 3 * 236, c + Math.floor(b / 3) * 104, 204, 80),
      "aria-pressed": f[u] === g,
      disabled: p,
      onClick: () => {
        h.set(u, g), w && (y == null || y(`${v}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        v,
        w && /* @__PURE__ */ l.jsx(Qt, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    g
  )) });
}
function Gu() {
  const c = wa(L3("sound-interior"), t4("sound-interior")), r = `url(${ba(L3("sound-wave"))})`;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-art-clip", style: Oe(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ l.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ l.jsx(Re, { src: c, alt: "", draggable: "false", className: "hmi-sds-interior", fetchPriority: "high" }) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: r, WebkitMaskImage: r } }),
    /* @__PURE__ */ l.jsx(Re, { src: L3("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ l.jsx(Re, { src: L3("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function Fu({ snapshot: c, store: r, onFeedback: u }) {
  const { values: o } = c;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ l.jsx($9, {}),
    /* @__PURE__ */ l.jsx(vt, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ l.jsx(Gu, {}),
    /* @__PURE__ */ l.jsx(ze, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ l.jsx(Zs, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: o, store: r }),
    /* @__PURE__ */ l.jsx(Rt, { y: 614, size: 20, lineHeight: 30, color: u4, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ l.jsx(tt, { y: 700, width: 676 }),
    /* @__PURE__ */ l.jsx(ze, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ l.jsx(Je, { y: 822, value: o.intelligentSoundFocus, onChange: (f) => r.set("intelligentSoundFocus", f), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ l.jsx(Zs, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: o, store: r, disabled: o.intelligentSoundFocus, onFeedback: u }),
    /* @__PURE__ */ l.jsx(tt, { y: 1214, width: 676 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ l.jsx(Je, { y: 1336, value: o.aiMusicStyleAdaptation, onChange: (f) => r.set("aiMusicStyleAdaptation", f), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ l.jsx(Zs, { y: 1488, label: "声场音色", field: "soundTone", items: [
      ["standard", "标准"],
      ["pop", "流行"],
      ["folk", "民谣"],
      ["electronic", "电子"],
      ["rock", "摇滚"],
      ["classic", "古典"],
      ["jazz", "爵士"],
      ["equalizer", "均衡器", !0]
    ], values: o, store: r, disabled: o.aiMusicStyleAdaptation, onFeedback: u })
  ] });
}
const Yu = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function Vu({ snapshot: c, store: r, onFeedback: u }) {
  const o = wa(L3("devices-interior"), t4("devices-interior")), f = wa(L3("devices-shadow"), t4("devices-shadow"));
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ l.jsx($9, {}),
    /* @__PURE__ */ l.jsx(vt, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-sds-art-clip", style: Oe(408, 204, 1448, 1322), children: /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ l.jsx(Re, { src: f, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ l.jsx(Re, { src: o, alt: "", draggable: "false", className: "hmi-sds-device-interior", fetchPriority: "high", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ l.jsx(ze, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ l.jsx(ze, { y: 710, info: !1, children: "智能家居" }),
    Yu.map(([h, p, y, g, v, w, b]) => /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-device", style: Oe(440, y, 676, 132), children: [
      /* @__PURE__ */ l.jsx(Re, { src: L3(g), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + w, top: 16 + w, width: v, height: v, filter: `url(#hmi-sds-${b})` } }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-sds-device-name", children: p }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-sds-device-state", children: c.values[h] ? "已开启" : "已关机" }),
      /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": p, "aria-checked": c.values[h], onClick: () => {
        r.set(h, !c.values[h]), u("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ l.jsx(Qt, { name: "close", common: !0 }) })
    ] }, h)),
    /* @__PURE__ */ l.jsx(tt, { y: 654, width: 676 }),
    /* @__PURE__ */ l.jsx(tt, { y: 1292, width: 676 }),
    /* @__PURE__ */ l.jsx(ze, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ l.jsx(W2, { y: 1414, width: 322, onClick: () => u("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ l.jsx(W2, { x: 794, y: 1414, width: 322, onClick: () => u("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function Xu({ snapshot: c, store: r, onFeedback: u }) {
  const { values: o } = c;
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ l.jsx(vt, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ l.jsx(o4, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ l.jsx(ze, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ l.jsx(Rt, { x: 468, y: 412, color: u4, children: "已是最新版本" }),
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-sds-version-link", style: Oe(644, 412, 96, 36), onClick: () => u("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ l.jsx(Je, { x: 468, y: 480, width: 1328, value: o.automaticUpdate, onChange: (f) => r.set("automaticUpdate", f), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ l.jsx(Je, { x: 468, y: 632, width: 1328, value: o.downloadUpdateWhenLocked, onChange: (f) => r.set("downloadUpdateWhenLocked", f), children: "锁车下载更新包" }),
    /* @__PURE__ */ l.jsx(vt, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ l.jsx(ze, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((f, h) => /* @__PURE__ */ l.jsx(Je, { x: 468, y: f, width: 1328, label: `信息隐藏${h ? "（第二处原稿入口）" : ""}`, value: o.hidePersonalInformation, onChange: (p) => r.set("hidePersonalInformation", p), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, f)),
    /* @__PURE__ */ l.jsx(vt, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ l.jsx(ze, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ l.jsx(W2, { x: 468, y: 1556, width: 322, onClick: () => u("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const $u = {
  "sound/volume": { Component: Qu, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: Fu, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: Vu, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: Xu, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, Ku = (c) => `/hmi-assets/settings/icons/${c}.svg`, Ju = { quick: 2698, doors: 3560 }, Wu = { ...xu, ...Hu, ...$u }, d2 = (c, r, u, o) => ({ left: c - 408, top: r - 128, width: u, height: o });
function O0({ name: c, ...r }) {
  return /* @__PURE__ */ l.jsx("img", { "data-settings-icon": !0, src: Ku(c), draggable: "false", alt: "", ...r });
}
function Ca({ title: c, y: r, height: u }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("h2", { className: "hmi-settings-section-title", style: d2(408, r, 1448, 36), children: c }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-card", style: d2(408, r + 60, 1448, u) })
  ] });
}
function zt({ children: c, y: r, info: u = !0 }) {
  return /* @__PURE__ */ l.jsxs("h3", { className: "hmi-setting-title", style: d2(440, r), children: [
    c,
    u && /* @__PURE__ */ l.jsx(O0, { name: "info" })
  ] });
}
function M1({ y: c, full: r = !1 }) {
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-divider", style: d2(440, c - 0.5, r ? 1416 : 1384, 1) });
}
function a4({ children: c, y: r }) {
  return /* @__PURE__ */ l.jsx("p", { className: "hmi-setting-hint", style: d2(440, r, 1384, 30), children: c });
}
function u2({ children: c, label: r, x: u = 440, y: o, width: f = 320, icon: h, corner: p, onClick: y }) {
  return /* @__PURE__ */ l.jsxs("button", { type: "button", className: "hmi-setting-action", style: d2(u, o, f, 80), "aria-label": r || c, onClick: y, children: [
    h && /* @__PURE__ */ l.jsx(O0, { name: h }),
    /* @__PURE__ */ l.jsx("span", { children: c }),
    p && /* @__PURE__ */ l.jsx(O0, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function K9({ children: c, label: r, y: u, value: o, onChange: f, description: h, icon: p = !1 }) {
  return /* @__PURE__ */ l.jsxs("div", { className: `hmi-setting-toggle-row ${h ? "has-description" : ""}`, style: d2(440, u, 1384, 128), children: [
    /* @__PURE__ */ l.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": o, "aria-label": r || c, onClick: () => f(!o), children: /* @__PURE__ */ l.jsx("span", {}) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ l.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        p && /* @__PURE__ */ l.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ l.jsx(O0, { name: "wiper-row" }) }),
        c
      ] }),
      h && /* @__PURE__ */ l.jsx("p", { children: h })
    ] })
  ] });
}
function J9({ label: c, items: r, value: u, onChange: o, y: f, width: h = 1384 }) {
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-setting-segments", style: d2(440, f, h, 80), role: "group", "aria-label": c, children: r.map((p, y) => /* @__PURE__ */ l.jsx("button", { type: "button", "aria-pressed": u === y, onClick: () => o(y), children: p }, p)) });
}
function Qs({ label: c, value: r, onChange: u, y: o, min: f = 0, max: h = 100, width: p = 676 }) {
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-setting-slider", style: d2(440, o, p, 80), children: [
    /* @__PURE__ */ l.jsx("span", { className: "hmi-slider-min", children: f === 0 ? "关闭" : `${f}%` }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-slider-max", children: f === 0 ? "开启" : `${h}%` }),
    /* @__PURE__ */ l.jsxs("output", { "aria-hidden": "true", style: { left: (p - 145) / 2 }, children: [
      r,
      "%"
    ] }),
    /* @__PURE__ */ l.jsx("input", { type: "range", "aria-label": c, "aria-valuetext": `${r}%`, min: f, max: h, step: 1, value: r, onChange: (y) => u(Number(y.target.value)) })
  ] });
}
function Iu({ values: c, store: r, onFeedback: u }) {
  const o = (f, h, p, y = {}) => /* @__PURE__ */ l.jsx(K9, { y: p, value: c[f], onChange: (g) => r.set(f, g), ...y, children: h }, f);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(Ca, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ l.jsx(zt, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ l.jsx(u2, { y: 302, corner: !0, onClick: () => u("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ l.jsx(M1, { y: 438, full: !0 }),
    /* @__PURE__ */ l.jsx(zt, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ l.jsx(u2, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => u("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ l.jsx(a4, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ l.jsx(Ca, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ l.jsx(zt, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ l.jsx(J9, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: c.wiperSensitivity, onChange: (f) => r.set("wiperSensitivity", f) }),
    /* @__PURE__ */ l.jsx(a4, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ l.jsx(M1, { y: 1114 }),
    o("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ l.jsx(Ca, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ l.jsx(zt, { y: 1478, children: "座椅迎宾" }),
    o("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ l.jsx(M1, { y: 1712 }),
    /* @__PURE__ */ l.jsx(zt, { y: 1768, children: "无线充电" }),
    o("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ l.jsx(M1, { y: 2002 }),
    /* @__PURE__ */ l.jsx(zt, { y: 2058, children: "哨兵模式" }),
    o("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ l.jsx(M1, { y: 2292 }),
    /* @__PURE__ */ l.jsx(zt, { y: 2348, children: "洗车模式" }),
    o("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function Pu({ values: c, vehicle: r, store: u, onFeedback: o }) {
  const f = (p, y, g, v) => /* @__PURE__ */ l.jsx(K9, { y: g, label: v, value: c[p], onChange: (w) => u.set(p, w), children: y }, p), h = (p, y) => {
    u.command(p), o(y);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(Ca, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ l.jsx(zt, { y: 236, children: "车窗" }),
    /* @__PURE__ */ l.jsx(u2, { y: 302, width: 322, icon: "windows-open", onClick: () => h("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ l.jsx(u2, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => h("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ l.jsx(u2, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => h("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    f("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ l.jsx(M1, { y: 574 }),
    /* @__PURE__ */ l.jsx(zt, { y: 630, children: "天窗" }),
    /* @__PURE__ */ l.jsx(Qs, { label: "天窗开度", y: 696, value: c.sunroof, onChange: (p) => u.set("sunroof", p) }),
    /* @__PURE__ */ l.jsx(u2, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => h("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ l.jsx(M1, { y: 832 }),
    /* @__PURE__ */ l.jsx(zt, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ l.jsx(Qs, { label: "遮阳帘开度", y: 954, value: c.sunshade, onChange: (p) => u.set("sunshade", p) }),
    /* @__PURE__ */ l.jsx(M1, { y: 1090 }),
    /* @__PURE__ */ l.jsx(zt, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ l.jsx(u2, { y: 1212, width: 322, icon: "trunk-open", onClick: () => h("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ l.jsx(u2, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => h("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ l.jsx(M1, { y: 1348 }),
    /* @__PURE__ */ l.jsx(zt, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ l.jsx(Qs, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: c.trunkHeight, onChange: (p) => u.set("trunkHeight", p) }),
    /* @__PURE__ */ l.jsx(Ca, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ l.jsx(zt, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ l.jsx(u2, { y: 1796, icon: "lock", label: "上锁", onClick: () => h("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ l.jsx(M1, { y: 1932 }),
    /* @__PURE__ */ l.jsx(zt, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ l.jsx(J9, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: c.unlockMode === "driver" ? 0 : 1, onChange: (p) => u.set("unlockMode", p === 0 ? "driver" : "all") }),
    /* @__PURE__ */ l.jsx(a4, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    f("parkUnlock", "P挡解锁", 2204),
    f("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ l.jsx(Ca, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ l.jsx(zt, { y: 2648, children: "远程钥匙" }),
    f("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    f("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ l.jsx(M1, { y: 3026 }),
    /* @__PURE__ */ l.jsx(zt, { y: 3082, children: "蓝牙钥匙" }),
    f("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    f("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function ed({ open: c, page: r, onPageChange: u, store: o, snapshot: f, onFeedback: h }) {
  const p = R.useRef(null), y = R.useRef(null), g = R.useRef(null), v = f.values.systemTheme === "light", w = S3.find((j) => j.key === r) || S3[0], b = f.navigation.subpages[w.key] || w.tabs[0].key, _ = f.values.drivingMode, D = w.tabs, G = R.useRef(null), W = D.length > 1, Y = r === "quick" || r === "doors", H = hu[`${w.key}/${b}`], N = Wu[`${w.key}/${b}`], ae = N == null ? void 0 : N.Component, ne = (N == null ? void 0 : N.originY) ?? (W ? 220 : 128);
  R.useEffect(() => () => clearTimeout(g.current), [c]), R.useEffect(() => {
    if (c)
      return ha(
        b1(w.key, b, v, _),
        No(w.key, b, v, _)
      );
  }, [c, w.key, b, v, _]);
  const $ = (j, I, U = !1) => {
    if (clearTimeout(g.current), !c || j === w.key && I === b) return;
    const k = b1(j, I, v, _);
    k.length && (U ? xa(k, "high") : g.current = setTimeout(() => xa(k), 100));
  }, pe = (j, I) => ({
    onPointerEnter: (U) => {
      U.pointerType === "mouse" && $(j, I);
    },
    onPointerLeave: () => clearTimeout(g.current),
    onPointerDown: () => $(j, I, !0),
    onFocus: (U) => {
      U.currentTarget.matches(":focus-visible") && $(j, I);
    }
  });
  R.useLayoutEffect(() => {
    if (!c) {
      G.current = null;
      return;
    }
    const j = p.current;
    j.scrollTop = o.getScroll(w.key, b);
    const I = D.findIndex((U) => U.key === b);
    if (G.current) {
      const U = G.current.category === w.key ? Math.sign(I - G.current.index) : 0;
      j.style.setProperty("--settings-offset", U * 16 + "px"), j.dataset.arrive = "true";
    } else
      delete j.dataset.arrive;
    G.current = { category: w.key, index: I };
  }, [w.key, b, c, o, D]), R.useLayoutEffect(() => {
    if (!c) return;
    const j = y.current, I = j == null ? void 0 : j.querySelector('[aria-current="page"]');
    I && (j.scrollTop = Math.max(0, I.offsetTop + I.offsetHeight - j.clientHeight));
  }, [w.key, c]);
  const ee = (j) => {
    var k;
    const I = D.findIndex((O) => O.key === b), U = j.key === "Home" ? 0 : j.key === "End" ? D.length - 1 : j.key === "ArrowRight" ? (I + 1) % D.length : j.key === "ArrowLeft" ? (I + D.length - 1) % D.length : -1;
    U < 0 || (j.preventDefault(), u(w.key, D[U].key), (k = j.currentTarget.querySelectorAll('[role="tab"]')[U]) == null || k.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ l.jsx(r4.Provider, { value: v, children: /* @__PURE__ */ l.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !c, hidden: !c, children: [
    /* @__PURE__ */ l.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ l.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: y, children: S3.map(({ key: j, title: I, tabs: U }) => /* @__PURE__ */ l.jsxs(
      "button",
      {
        type: "button",
        "aria-current": r === j ? "page" : void 0,
        ...pe(j, f.navigation.subpages[j] || U[0].key),
        onClick: () => u(j),
        children: [
          /* @__PURE__ */ l.jsx(O0, { name: `nav-${j}` }),
          /* @__PURE__ */ l.jsx("span", { children: I })
        ]
      },
      j
    )) }),
    W && /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${w.title}分类`, onKeyDown: ee, children: D.map((j) => /* @__PURE__ */ l.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${w.key}-${j.key}`,
        "aria-selected": b === j.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: b === j.key ? 0 : -1,
        ...pe(w.key, j.key),
        onClick: () => u(w.key, j.key),
        children: j.title
      },
      j.key
    )) }),
    /* @__PURE__ */ l.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${W ? " has-tabs" : ""}`,
        ref: p,
        style: N != null && N.originY ? { top: ne, height: 980 - ne } : void 0,
        role: W ? "tabpanel" : "region",
        "aria-label": `${w.title}设置内容`,
        tabIndex: 0,
        onScroll: (j) => {
          c && o.setScroll(w.key, b, j.currentTarget.scrollTop);
        },
        children: Y ? /* @__PURE__ */ l.jsx("div", { className: "hmi-settings-long-content", style: { height: Ju[r] - 228 }, children: r === "quick" ? /* @__PURE__ */ l.jsx(Iu, { ...f, store: o, onFeedback: h }) : /* @__PURE__ */ l.jsx(Pu, { ...f, store: o, onFeedback: h }) }) : ae ? /* @__PURE__ */ l.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": N.sourceId,
            style: { height: N.height - ne - 100, "--hmi-settings-origin-y": `${ne}px` },
            children: /* @__PURE__ */ l.jsx(ae, { snapshot: f, store: o, onFeedback: h })
          }
        ) : /* @__PURE__ */ l.jsx(fu, { page: H, snapshot: f, store: o, onFeedback: h })
      },
      w.key + "/" + b
    )
  ] }) });
}
const r2 = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], td = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], Gs = /* @__PURE__ */ new WeakMap(), o2 = (c, r, u, o) => ({ left: c, top: r - 88, width: u, height: o }), Fs = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function n4({ name: c, colored: r = !1, className: u = "", style: o }) {
  const f = `${Js}${c}.svg`;
  return r ? /* @__PURE__ */ l.jsx("img", { src: f, alt: "", draggable: "false", className: `hmi-music-icon ${u}`, style: o }) : /* @__PURE__ */ l.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${u}`, style: { maskImage: `url(${f})`, WebkitMaskImage: `url(${f})`, ...o } });
}
function y9({ track: c, size: r = 180 }) {
  const u = r / c.artworkSize, [o, f, h, p] = c.artworkRect;
  return /* @__PURE__ */ l.jsx(Re, { src: c.image, designWidth: r, alt: "", draggable: "false", style: { left: o * u, top: f * u, width: h * u, height: p * u } });
}
function $2({ name: c, label: r, x: u, y: o = 884, size: f = 48, iconSize: h = f, active: p, onClick: y, className: g = "", dialog: v, colored: w = !1 }) {
  return /* @__PURE__ */ l.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: o2(u, o, f, f),
      "aria-label": r,
      "aria-pressed": p,
      "aria-haspopup": v ? "dialog" : void 0,
      "aria-controls": v,
      onClick: y,
      children: /* @__PURE__ */ l.jsx(n4, { name: c, colored: w, style: { width: h, height: h } })
    }
  );
}
function ad({ snapshot: c, store: r, onClose: u, onFeedback: o, onOpenImmersive: f, splitLibrary: h = !1 }) {
  const p = E3.useId(), { session: y, values: g } = c, v = Math.max(0, Math.min(a1.length - 1, y.trackIndex)), w = a1[v], b = r2.some((k) => k.key === y.musicTab) ? y.musicTab : "recommend", _ = Math.max(0, Math.min(299, y.musicProgress ?? 103)), D = _ <= 103 ? _ / 103 * 180 : 180 + (_ - 103) / 196 * 340, G = R.useRef(null), W = R.useRef(null), Y = R.useRef(null), [H, N] = R.useState(0), ae = (k) => o == null ? void 0 : o(k);
  R.useLayoutEffect(() => {
    const k = G.current;
    k.scrollTop = Gs.get(r) || 0;
    const O = k.scrollHeight - k.clientHeight;
    return N(O > 0 ? k.scrollTop / O : 0), () => Gs.set(r, k.scrollTop);
  }, [r]);
  const ne = (k) => {
    r.selectMusicTrack(k), ae(k === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${a1[k].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, $ = () => {
    r.setSession("playing", !y.playing), ae("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, pe = (k) => {
    r.setSession("musicTab", k), k !== "recommend" && ae(`已选择「${r2.find((O) => O.key === k).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, ee = (k) => {
    const O = r2.findIndex((K) => K.key === b), P = k.key === "Home" ? 0 : k.key === "End" ? r2.length - 1 : k.key === "ArrowRight" ? (O + 1) % r2.length : k.key === "ArrowLeft" ? (O + r2.length - 1) % r2.length : -1;
    P < 0 || (k.preventDefault(), pe(r2[P].key), W.current.querySelectorAll('[role="tab"]')[P].focus({ preventScroll: !0 }));
  }, j = (k) => {
    k.target.closest("input") || (k.key === "ArrowUp" || k.key === "ArrowDown" ? (k.preventDefault(), r.set("mediaVolume", g.mediaVolume + (k.key === "ArrowUp" ? 1 : -1)), ae(`媒体音量：${r.getSnapshot().values.mediaVolume}`)) : k.target === k.currentTarget && k.key === " " && (k.preventDefault(), $()));
  }, I = (k) => {
    const O = k.currentTarget, P = O.scrollHeight - O.clientHeight;
    Gs.set(r, O.scrollTop), N(P > 0 ? O.scrollTop / P : 0);
  }, U = (k) => {
    if (!Y.current) return;
    const O = G.current, P = O.getBoundingClientRect().height / O.clientHeight, K = O.clientHeight - 120, ce = Math.max(0, Math.min(1, Y.current.fraction + (k.clientY - Y.current.y) / P / K));
    O.scrollTop = ce * (O.scrollHeight - O.clientHeight);
  };
  return /* @__PURE__ */ l.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (k) => {
    k.key === "Escape" && u && (k.preventDefault(), k.stopPropagation(), u());
  }, children: [
    /* @__PURE__ */ l.jsxs("button", { hidden: h, type: "button", className: "hmi-music-source", style: o2(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => ae("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ l.jsx(yi, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ l.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ l.jsx(n4, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    f && !h && /* @__PURE__ */ l.jsx(
      $2,
      {
        name: "fullscreen",
        label: "全屏播放器",
        x: 532,
        y: 112,
        className: "hmi-music-fullscreen",
        dialog: "hmi-immersive-player",
        colored: !0,
        onClick: f
      }
    ),
    /* @__PURE__ */ l.jsxs("div", { hidden: h, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${y.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: j, children: [
      /* @__PURE__ */ l.jsx("div", { className: "hmi-music-current-cover", style: o2(140, 206, 360, 360), children: /* @__PURE__ */ l.jsx(y9, { track: w, size: 360 }) }),
      /* @__PURE__ */ l.jsxs("div", { className: `hmi-music-current-title${w.vip ? " has-vip" : ""}`, style: o2(w.vip ? 108 : 60, 606, w.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ l.jsx("h1", { title: w.title.replace(`
`, " "), children: w.title.replace(`
`, " ") }),
        w.vip && /* @__PURE__ */ l.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ l.jsx("p", { className: "hmi-music-artist", style: o2(170, 662, 300, 36), children: w.artist || "已选择歌单" }),
      /* @__PURE__ */ l.jsx($2, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => ae("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ l.jsx($2, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!y.musicAccompaniment, onClick: () => {
        r.setSession("musicAccompaniment", !y.musicAccompaniment), ae("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-music-progress", style: o2(60, 798, 520, 8), children: [
        /* @__PURE__ */ l.jsx("span", { className: "hmi-music-progress-fill", style: { width: D } }),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, D - 8) } }),
        /* @__PURE__ */ l.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: _, "aria-label": "播放进度预览", "aria-valuetext": Fs(_), onChange: (k) => r.setSession("musicProgress", Number(k.target.value)), onPointerUp: () => ae("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-music-time", style: o2(60, 814, 55, 30), children: Fs(_) }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-music-time hmi-music-duration", style: o2(525, 814, 55, 30), children: w.durationSeconds === null ? "--:--" : Fs(w.durationSeconds) }),
      /* @__PURE__ */ l.jsx(
        $2,
        {
          name: y.musicLiked ? "like-filled" : "like",
          label: y.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!y.musicLiked,
          onClick: () => {
            r.setSession("musicLiked", !y.musicLiked), ae(y.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ l.jsx($2, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => ne((v + a1.length - 1) % a1.length) }),
      /* @__PURE__ */ l.jsx($2, { name: y.playing ? "pause" : "play", label: y.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!y.playing, onClick: $ }),
      /* @__PURE__ */ l.jsx($2, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => ne((v + 1) % a1.length) }),
      /* @__PURE__ */ l.jsx($2, { name: "loop", label: "循环播放", x: 532, active: !!y.musicLoop, onClick: () => {
        r.setSession("musicLoop", !y.musicLoop), ae(y.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: W, onKeyDown: ee, children: r2.map((k) => /* @__PURE__ */ l.jsx(
      "button",
      {
        type: "button",
        id: `${p}-tab-${k.key}`,
        role: "tab",
        "aria-selected": b === k.key,
        "aria-controls": p,
        tabIndex: b === k.key ? 0 : -1,
        style: o2(k.x, 115, k.width, 49),
        onClick: () => pe(k.key),
        children: k.label
      },
      k.key
    )) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-music-scroll", id: p, role: "tabpanel", "aria-labelledby": `${p}-tab-${b}`, ref: G, tabIndex: 0, onScroll: I, children: /* @__PURE__ */ l.jsxs("div", { className: "hmi-music-scroll-content", children: [
      td.map((k) => /* @__PURE__ */ l.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${k.className}`, style: { left: k.x }, onClick: () => ae(`「${k.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ l.jsx("strong", { children: k.name }),
        /* @__PURE__ */ l.jsx("span", { children: k.description }),
        k.play && /* @__PURE__ */ l.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ l.jsx(n4, { name: "card-play" }) })
      ] }, k.name)),
      /* @__PURE__ */ l.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ l.jsx("div", { className: "hmi-music-playlists", children: a1.slice(1).map((k) => /* @__PURE__ */ l.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${k.title.replace(`
`, " ")}`, "aria-pressed": v === k.id, onClick: () => ne(k.id), children: [
        /* @__PURE__ */ l.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ l.jsx(y9, { track: k }) }),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-music-playlist-title", children: k.title })
      ] }, k.id)) })
    ] }) }),
    /* @__PURE__ */ l.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + H * 652 }, onPointerDown: (k) => {
      Y.current = { y: k.clientY, fraction: H }, k.currentTarget.setPointerCapture(k.pointerId), k.preventDefault();
    }, onPointerMove: U, onPointerUp: () => {
      Y.current = null;
    }, onPointerCancel: () => {
      Y.current = null;
    } })
  ] });
}
const nd = E3.memo(ad), A3 = "/hmi-assets/apps-20261112/music/immersive/", _0 = [0, 2.5, 6.5], id = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], C9 = (c) => c >= _0[2] ? 2 : c >= _0[1] ? 1 : 0;
function E0({ src: c }) {
  return /* @__PURE__ */ l.jsx("img", { src: c, alt: "", draggable: "false" });
}
function ld({ liked: c, onToggleFavorite: r, onClose: u }) {
  const o = R.useRef(null), f = R.useRef(null), h = R.useRef(null), p = R.useRef(), [y, g] = R.useState(!0), [v, w] = R.useState(!0), [b, _] = R.useState(0);
  function D(N = v) {
    window.clearTimeout(p.current), g(!0), N && (p.current = window.setTimeout(() => g(!1), 2e3));
  }
  R.useLayoutEffect(() => {
    f.current.focus({ preventScroll: !0 });
  }, []), R.useEffect(() => {
    const N = o.current;
    return N.paused && N.play().catch(() => w(!1)), () => {
      window.clearTimeout(p.current), N.pause();
    };
  }, []);
  function G() {
    const N = o.current;
    N.paused ? N.play().catch(() => w(!1)) : N.pause();
  }
  function W(N) {
    const ae = o.current;
    if (!ae.readyState) return;
    const ne = (C9(ae.currentTime) + N + _0.length) % _0.length;
    ae.currentTime = _0[ne], _(ne), D();
  }
  function Y(N) {
    if (N.stopPropagation(), N.key === "Escape") {
      N.preventDefault(), u();
      return;
    }
    D(), N.key === "Tab" && (N.shiftKey && N.target === f.current ? (N.preventDefault(), h.current.focus()) : !N.shiftKey && N.target === h.current && (N.preventDefault(), f.current.focus()));
  }
  const H = ba(A3 + "lyric-poster.webp");
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${H}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": y,
      onPointerMove: () => D(),
      onPointerDown: () => D(),
      onFocus: () => D(),
      onKeyDown: Y,
      children: [
        /* @__PURE__ */ l.jsx(
          "video",
          {
            ref: o,
            className: "hmi-immersive-motion",
            src: A3 + "lyric-motion.mp4?v=smooth-light",
            poster: H,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (N) => _(C9(N.currentTarget.currentTime)),
            onPlaying: () => {
              w(!0), D(!0);
            },
            onPause: () => {
              w(!1), D(!1);
            }
          }
        ),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-immersive-lyric-text", children: id[b] }),
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ l.jsx("button", { ref: f, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: u, children: /* @__PURE__ */ l.jsx(E0, { src: A3 + "close.svg" }) }),
          /* @__PURE__ */ l.jsx(Re, { className: "hmi-immersive-cover", src: A3 + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ l.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ l.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ l.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ l.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ l.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: r, children: /* @__PURE__ */ l.jsx(E0, { src: Js + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ l.jsx("button", { type: "button", "aria-label": v ? "暂停" : "播放", onClick: G, children: /* @__PURE__ */ l.jsx(E0, { src: v ? A3 + "pause.svg" : Js + "play.svg" }) }),
            /* @__PURE__ */ l.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => W(-1), children: /* @__PURE__ */ l.jsx(E0, { src: A3 + "previous.svg" }) }),
            /* @__PURE__ */ l.jsx("button", { ref: h, type: "button", "aria-label": "下一句歌词", onClick: () => W(1), children: /* @__PURE__ */ l.jsx(E0, { src: A3 + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const d4 = "/hmi-assets/apps-20261112/weather/", gt = (c, r, u, o) => ({ position: "absolute", left: c, top: r, width: u, height: o }), sd = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], cd = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], rd = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function b9() {
  return /* @__PURE__ */ l.jsx(
    Re,
    {
      className: "hmi-weather-background",
      src: hi[0][0],
      candidates: hi,
      sizes: U9,
      alt: "",
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function Be({ x: c, y: r, width: u, size: o = 28, line: f = 42, weight: h = 400, dim: p = !1, center: y = !1, children: g, style: v }) {
  return /* @__PURE__ */ l.jsx("span", { className: "hmi-weather-text", style: { ...gt(c, r, u, f), fontSize: o, lineHeight: `${f}px`, fontWeight: h, color: p ? "rgb(255 255 255 / .6)" : void 0, textAlign: y ? "center" : "left", ...v }, children: g });
}
function t1({ name: c, x: r, y: u, size: o = 48, dim: f = !1 }) {
  return /* @__PURE__ */ l.jsx("img", { className: "hmi-weather-image", src: j3(`${d4}${c}.svg`), alt: "", draggable: "false", style: { ...gt(r, u, o, o), opacity: f ? 0.6 : 1 } });
}
function x9({ name: c, x: r, y: u }) {
  return /* @__PURE__ */ l.jsx(Re, { className: "hmi-weather-image", src: `${d4}${c}.png`, alt: "", draggable: "false", style: gt(r, u, 74, 74) });
}
function Ys({ y: c, height: r, icon: u, title: o, divider: f = !0 }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("div", { className: "hmi-weather-panel", style: gt(40, c, 1840, r) }),
    /* @__PURE__ */ l.jsx(t1, { name: u, x: 72, y: c + 16, dim: !0 }),
    /* @__PURE__ */ l.jsx(Be, { x: 128, y: c + 19, width: 240, dim: !0, children: o }),
    f && /* @__PURE__ */ l.jsx("div", { className: "hmi-weather-divider", style: gt(41, c + 79, 1838, 1) })
  ] });
}
function od({ onClose: c, onFeedback: r }) {
  const [u, o] = R.useState(!1), f = (h) => r == null ? void 0 : r(h);
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      className: "hmi-weather-app",
      "data-scrolled": u,
      "aria-label": "天气",
      "data-source-frame": "DC0C9F83-D316-4B60-9462-28CC89ABC1BE",
      onKeyDown: (h) => {
        h.key === "Escape" && (h.preventDefault(), h.stopPropagation(), c == null || c());
      },
      children: [
        /* @__PURE__ */ l.jsx(b9, {}),
        /* @__PURE__ */ l.jsx("div", { className: "hmi-weather-scroll", onScroll: (h) => o(h.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ l.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ l.jsx(b9, {}),
          /* @__PURE__ */ l.jsxs("button", { className: "hmi-weather-location", style: gt(40, 103, 218, 66), onClick: () => f("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ l.jsx(t1, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ l.jsx(Be, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ l.jsx(t1, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ l.jsxs("button", { className: "hmi-weather-button", style: gt(318, 112, 120, 48), onClick: () => f("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ l.jsx(t1, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ l.jsx(Be, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ l.jsxs("button", { className: "hmi-weather-button", style: gt(1641, 112, 239, 48), onClick: () => f("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ l.jsx(t1, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ l.jsx(Be, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ l.jsx(Be, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ l.jsx("button", { className: "hmi-weather-alert", style: gt(369, 266, 140, 38), onClick: () => f("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ l.jsx(Be, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ l.jsx(Be, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ l.jsx(Be, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ l.jsx(t1, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ l.jsx(Be, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ l.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: gt(875, 273, 123, 38), children: /* @__PURE__ */ l.jsx(Be, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ l.jsx(t1, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ l.jsx(Be, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ l.jsx("span", { className: "hmi-weather-aqi", style: gt(938, 361, 60, 38), children: /* @__PURE__ */ l.jsx(Be, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
          /* @__PURE__ */ l.jsx(t1, { name: "uv", x: 1079, y: 268 }),
          /* @__PURE__ */ l.jsx(Be, { x: 1135, y: 271, width: 140, children: "紫外线指数" }),
          /* @__PURE__ */ l.jsx(Be, { x: 1383, y: 271, width: 56, children: "中等" }),
          /* @__PURE__ */ l.jsx(t1, { name: "visibility", x: 1079, y: 356 }),
          /* @__PURE__ */ l.jsx(Be, { x: 1135, y: 359, width: 84, children: "能见度" }),
          /* @__PURE__ */ l.jsx(Be, { x: 1371, y: 359, width: 68, children: "10km" }),
          /* @__PURE__ */ l.jsx(t1, { name: "uv", x: 1520, y: 268 }),
          /* @__PURE__ */ l.jsx(Be, { x: 1576, y: 271, width: 56, children: "风" }),
          /* @__PURE__ */ l.jsx(Be, { x: 1740, y: 271, width: 140, children: "西南风13级" }),
          /* @__PURE__ */ l.jsx(t1, { name: "visibility", x: 1520, y: 356 }),
          /* @__PURE__ */ l.jsx(Be, { x: 1576, y: 359, width: 56, children: "气压" }),
          /* @__PURE__ */ l.jsx(Be, { x: 1754, y: 359, width: 126, children: "1,004 hPa" }),
          [1038, 1479].map((h) => /* @__PURE__ */ l.jsx("div", { className: "hmi-weather-divider", style: gt(h, 268, 1, 136) }, h)),
          /* @__PURE__ */ l.jsx(Ys, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ l.jsx(t1, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ l.jsx(Be, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ l.jsx(t1, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ l.jsx(Be, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ l.jsx("div", { className: "hmi-weather-chart", style: gt(40, 870, 1840, 160), children: /* @__PURE__ */ l.jsx("img", { src: j3(`${d4}temperature-curve.svg`), alt: "", draggable: "false", style: gt(120, 8, 1733, 80) }) }),
          sd.map(([h, p, y, g, v, w]) => /* @__PURE__ */ l.jsxs(E3.Fragment, { children: [
            /* @__PURE__ */ l.jsx(Be, { x: g, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: h }),
            /* @__PURE__ */ l.jsx(x9, { name: p, x: g + 23, y: 692 }),
            /* @__PURE__ */ l.jsx(Be, { x: g, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ l.jsx("span", { className: "hmi-weather-chart-point", style: gt(g + 54, v, 12, 12) }),
            /* @__PURE__ */ l.jsxs(Be, { x: g, y: w, width: 120, size: 32, line: 48, center: !0, children: [
              y,
              "°"
            ] })
          ] }, h)),
          /* @__PURE__ */ l.jsx(Ys, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          cd.map(([h, p, y, g], v) => /* @__PURE__ */ l.jsxs("div", { className: `hmi-weather-day${v === 0 ? " is-past" : ""}`, style: gt(100 + v * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ l.jsx(Be, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: h }),
            /* @__PURE__ */ l.jsx(Be, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: p }),
            /* @__PURE__ */ l.jsx(x9, { name: y, x: 23, y: 160 }),
            /* @__PURE__ */ l.jsx(Be, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: g }),
            /* @__PURE__ */ l.jsx(Be, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ l.jsx("span", { className: "hmi-weather-temperature-track", style: gt(54, 368, 12, 108), children: /* @__PURE__ */ l.jsx("span", {}) }),
            /* @__PURE__ */ l.jsx(Be, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ l.jsx("span", { className: "hmi-weather-aqi", style: gt(30, 550, 60, 38), children: /* @__PURE__ */ l.jsx(Be, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, p)),
          /* @__PURE__ */ l.jsx(Ys, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          rd.map(([h, p, y], g) => /* @__PURE__ */ l.jsxs("button", { className: "hmi-weather-index", style: gt(80 + g * 360, 1966, 320, 148), onClick: () => f(`${y}原稿示例：${p}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ l.jsx(t1, { name: h, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ l.jsx(Be, { x: 112, y: 33, width: 196, weight: 600, children: p }),
            /* @__PURE__ */ l.jsx(Be, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: y })
          ] }, h))
        ] }) })
      ]
    }
  );
}
const B0 = "/hmi-assets/apps-20261112/surround/", w9 = /* @__PURE__ */ new WeakMap();
function ga({ name: c, selected: r = !1, className: u = "" }) {
  return /* @__PURE__ */ l.jsx("img", { className: `hmi-surround-icon ${u}`, src: j3(`${B0}${c}${r ? "-selected" : ""}.svg`), alt: "", draggable: "false" });
}
function A9({ value: c, onChange: r, kind: u, label: o }) {
  const f = u === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ l.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${u}`, role: "group", "aria-label": o, children: ["front", "rear"].map((h, p) => /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": f[p], "aria-pressed": c === h, onClick: () => r(h), children: /* @__PURE__ */ l.jsx(ga, { name: `${u}-${h}`, selected: c === h }) }, h)) });
}
function ud({ scene: c, vehicleSnapshot: r, onClose: u, onOverhead: o, onFeedback: f }) {
  const [h, p] = R.useState(() => w9.get(c) || { camera: "front", wheel: "rear" }), y = (v, w) => {
    p((b) => {
      const _ = { ...b, [v]: w };
      return c && typeof c == "object" && w9.set(c, _), _;
    }), v === "camera" ? f == null || f(w === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : f == null || f(w === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, g = (v) => {
    v.key === "Escape" && u && (v.preventDefault(), v.stopPropagation(), u());
  };
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (c == null ? void 0 : c.id) || (r == null ? void 0 : r.id),
      onKeyDown: g,
      children: [
        /* @__PURE__ */ l.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ l.jsx(Re, { className: "hmi-surround-ground", src: `${B0}ground.png`, designWidth: 610, alt: "", draggable: "false", fetchPriority: "high" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ l.jsx(Re, { className: "hmi-surround-front-image", src: `${B0}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ l.jsx(Re, { className: "hmi-surround-wheel-left-image", src: `${B0}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ l.jsx(Re, { className: "hmi-surround-wheel-right-image", src: `${B0}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ l.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => f == null ? void 0 : f("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ l.jsx(ga, { name: "mirror" }) }),
        /* @__PURE__ */ l.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => f == null ? void 0 : f("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ l.jsx(ga, { name: "settings" }) }),
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ l.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: o, children: [
            /* @__PURE__ */ l.jsx(ga, { name: "top-view" }),
            /* @__PURE__ */ l.jsx(ga, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ l.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ l.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => f == null ? void 0 : f("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ l.jsx(ga, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ l.jsx(A9, { kind: "camera", label: "摄像头方向", value: h.camera, onChange: (v) => y("camera", v) }),
        /* @__PURE__ */ l.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ l.jsx(A9, { kind: "wheel", label: "近轮视角", value: h.wheel, onChange: (v) => y("wheel", v) })
      ]
    }
  );
}
const dd = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function fd({ open: c, snapshot: r, store: u, onClose: o }) {
  const f = R.useRef(null);
  R.useEffect(() => {
    var y;
    if (!c) return;
    const p = document.activeElement;
    return (y = f.current.querySelector("input")) == null || y.focus({ preventScroll: !0 }), () => {
      const g = p != null && p.isConnected && p.matches('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') && !p.closest("[hidden],[inert]") ? p : document.querySelector('.hmi-dock button[aria-label="音量调节"]');
      g == null || g.focus({ preventScroll: !0 });
    };
  }, [c]);
  const h = (p) => {
    if (p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), o()), p.key !== "Tab") return;
    const y = [...f.current.querySelectorAll("input")], g = y.indexOf(document.activeElement);
    p.shiftKey && g === 0 ? (p.preventDefault(), y[y.length - 1].focus()) : !p.shiftKey && g === y.length - 1 && (p.preventDefault(), y[0].focus());
  };
  return /* @__PURE__ */ l.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (p) => {
    p.target === p.currentTarget && o();
  }, children: /* @__PURE__ */ l.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: f, onKeyDown: h, children: dd.map(([p, y, g], v) => {
    const w = p === "mediaVolume" && r.session.muted ? 0 : r.values[p];
    return /* @__PURE__ */ l.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + v * 112 }, children: [
      /* @__PURE__ */ l.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * w / 100 } }),
      /* @__PURE__ */ l.jsx("img", { className: w < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ l.jsx("span", { className: "hmi-volume-channel-label", style: { color: w < 20 ? "#fff" : "#000" }, children: y }),
      /* @__PURE__ */ l.jsx("output", { "aria-hidden": "true", children: w }),
      /* @__PURE__ */ l.jsx("input", { type: "range", "aria-label": `${y}音量`, min: "0", max: "100", step: "1", value: w, onChange: (b) => u.set(p, Number(b.target.value)) })
    ] }, p);
  }) }) });
}
const L9 = (c) => JSON.parse(JSON.stringify(c));
function U0(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(U0), Object.freeze(c)), c;
}
const K2 = U0({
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
  ...mu
}), j0 = U0({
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
U0(Object.fromEntries(
  Object.entries(K2).map(([c, r]) => [c, r.default])
));
const i4 = ["frontLeft", "frontRight", "rearLeft", "rearRight"], Vs = (c, r) => Math.abs(c - r) < 1e-4;
function S9(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function hd(c, r) {
  return r.reduce((u, o) => u == null ? void 0 : u[o], c);
}
function md(c, r) {
  return c.reduceRight((u, o) => ({ [o]: u }), r);
}
function pd(c, r = 0.1) {
  const u = i4.map((o) => c[o]);
  return u.every((o) => Vs(o, 0)) ? "closed" : u.every((o) => Vs(o, 1)) ? "open" : u.every((o) => Vs(o, r)) ? "vent" : "mixed";
}
function da(c, r, u = K2) {
  const o = Object.prototype.hasOwnProperty.call(u, c) ? u[c] : null;
  if (!o) throw new RangeError(`Unknown HMI setting: ${c}`);
  if (o.type === "boolean") {
    if (typeof r != "boolean") throw new TypeError(`${c} requires a boolean`);
    return r;
  }
  if (o.type === "choice") {
    if (!o.choices.includes(r)) throw new RangeError(`Unknown ${c} option: ${r}`);
    return r;
  }
  const f = typeof r == "string" && r.trim() ? Number(r) : r;
  if (typeof f != "number" || !Number.isFinite(f)) throw new TypeError(`${c} requires a finite number`);
  const h = Math.max(o.min, Math.min(o.max, f));
  return o.min + Math.round((h - o.min) / o.step) * o.step;
}
function gd({ scene: c, initialValues: r = {}, initialSession: u = {}, initialNavigation: o = {}, ventPosition: f = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(f) || f <= 0 || f >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const h = Object.fromEntries(Object.entries(K2).filter(([, j]) => !j.scene).map(([j, I]) => [j, I.default]));
  for (const [j, I] of Object.entries(r)) {
    const U = da(j, I);
    if (K2[j].scene)
      throw new TypeError(`Initialize ${j} through VehicleScene.initialState`);
    h[j] = U;
  }
  const p = Object.fromEntries(Object.entries(j0).map(([j, I]) => [j, I.default]));
  for (const [j, I] of Object.entries(u)) p[j] = da(j, I, j0);
  const y = K2.mediaVolume;
  let g = y ? h.mediaVolume > y.min ? h.mediaVolume : y.default : null;
  y && h.mediaVolume <= y.min && (p.muted = !0);
  const v = new Map(S3.map((j) => [j.key, j])), w = {
    category: v.has(o.category) ? o.category : "quick",
    subpages: Object.fromEntries(S3.map((j) => {
      var U;
      const I = (U = o.subpages) == null ? void 0 : U[j.key];
      return [j.key, j.tabs.some((k) => k.key === I) ? I : j.tabs[0].key];
    }))
  }, b = /* @__PURE__ */ new Map();
  function _(j, I) {
    const U = v.get(j);
    if (!U) throw new RangeError(`Unknown settings category: ${j}`);
    const k = I ?? w.subpages[j];
    if (!U.tabs.some((O) => O.key === k)) throw new RangeError(`Unknown ${j} settings tab: ${k}`);
    return `${j}/${k}`;
  }
  const D = /* @__PURE__ */ new Set();
  let G = !1, W = c.getSnapshot(), Y, H;
  function N() {
    if (G) return;
    const j = JSON.stringify([h, p, w, W.id, W.state]);
    if (j === Y) return;
    Y = j;
    const I = L9(W.state), U = { ...h };
    for (const [k, O] of Object.entries(K2)) {
      const P = S9(O);
      if (!P) continue;
      const K = hd(I, P.path);
      U[k] = da(k, O.type === "range" ? Number((K * P.scale).toFixed(6)) : K);
    }
    H = U0({
      values: U,
      vehicle: I,
      windowMode: pd(I.windows, f),
      sceneId: W.id,
      session: { ...p },
      navigation: L9(w)
    });
    for (const k of D) k(H);
  }
  N();
  const ae = c.subscribe((j) => {
    W = j, N();
  });
  function ne(j, I) {
    if (G) return H;
    const U = da(j, I), k = K2[j];
    if (k.scene) {
      const O = S9(k), P = md(O.path, k.type === "range" ? U / O.scale : U);
      j === "sunroof" && (P.sunroofVent = !1), c.setState(P);
    } else
      h[j] = U, j === "mediaVolume" && (U > y.min ? (g = U, p.muted = !1) : p.muted = !0), N();
    return H;
  }
  function $(j, I) {
    if (G) return H;
    if (!i4.includes(j)) throw new RangeError(`Unknown vehicle window: ${j}`);
    if (!Number.isFinite(I)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [j]: Math.max(0, Math.min(1, I)) } }), H;
  }
  function pe(j) {
    if (G) return H;
    const I = { "windows.open": 1, "windows.close": 0, "windows.vent": f };
    if (Object.prototype.hasOwnProperty.call(I, j))
      c.setState({ windows: Object.fromEntries(i4.map((U) => [U, I[j]])) });
    else if (j === "lock" || j === "unlock")
      c.setState({ locked: j === "lock" });
    else if (j === "trunk.open" || j === "trunk.close")
      c.setState({ doors: { trunk: j === "trunk.open" ? 1 : 0 } });
    else if (j === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${j}`);
    return H;
  }
  function ee(j, I) {
    if (G) return H;
    const U = da(j, I, j0);
    return j === "muted" && y && (U && h.mediaVolume > y.min && (g = h.mediaVolume), !U && h.mediaVolume <= y.min && (h.mediaVolume = g)), p[j] = U, N(), H;
  }
  return {
    getSnapshot: () => H,
    subscribe(j) {
      return G ? () => {
      } : (D.add(j), j(H), () => D.delete(j));
    },
    set: ne,
    setSession: ee,
    selectMusicTrack(j) {
      return G || (p.trackIndex = da("trackIndex", j, j0), p.musicProgress = p.trackIndex === 0 ? j0.musicProgress.default : 0, N()), H;
    },
    toggleMute() {
      return ee("muted", !p.muted);
    },
    navigate(j, I) {
      if (G) return H;
      const U = _(j, I).slice(j.length + 1);
      return w.category = j, w.subpages[j] = U, N(), H;
    },
    getScroll(j, I) {
      return b.get(_(j, I)) ?? 0;
    },
    setScroll(j, I, U) {
      if (!G) {
        if (!Number.isFinite(U)) throw new TypeError("Settings scroll position requires a finite number");
        b.set(_(j, I), Math.max(0, U));
      }
    },
    toggle(j) {
      var I;
      if (G) return H;
      if (((I = K2[j]) == null ? void 0 : I.type) !== "boolean") throw new TypeError(`${j} is not a toggle`);
      return ne(j, !H.values[j]);
    },
    setWindow: $,
    command: pe,
    dispose() {
      G || (G = !0, ae(), D.clear());
    }
  };
}
const W9 = (c) => `/hmi-assets/bitmaps/${c}.png`, I9 = "/hmi-assets/bitmaps/purple-vehicle-preview", vd = "/hmi-assets/bitmaps/approved-vehicle-home";
function Xs({ source: c = I9, fallbackSource: r = W9("purple-vehicle-reference"), fetchPriority: u = "low", ...o }) {
  const [f, h] = R.useState(0);
  return /* @__PURE__ */ l.jsxs("picture", { children: [
    f === 0 && /* @__PURE__ */ l.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ l.jsx(
      "img",
      {
        ...o,
        src: f < 2 ? `${c}.webp` : r,
        decoding: "async",
        fetchPriority: u,
        onError: () => h((p) => Math.min(p + 1, 2))
      }
    )
  ] });
}
const di = (c) => j3(`/hmi-assets/icons/${c}.svg`), D0 = ["single", "dual", "triple", "map"], oi = zo, E9 = new Set(S3.map((c) => c.key)), yd = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], Cd = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", k1 = E3.memo(function({ active: r, children: u }) {
  const o = R.useRef(!1);
  return r && (o.current = !0), o.current ? u : null;
}, (c, r) => !c.active && !r.active), bd = E3.memo(lu);
function xd({ weights: c }) {
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ l.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ l.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const wd = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function Ad({ scene: c, snapshot: r, opacity: u, active: o, onFeedback: f }) {
  const h = r.state, p = (y, g) => {
    const v = h.doors[y] ? 0 : 1;
    if (v && h.locked) {
      f("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [y]: v } }), f(`${g}状态：${v ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "hmi-vehicle-controls", inert: !o, style: { opacity: u }, children: [
    wd.map(([y, g, v, w]) => /* @__PURE__ */ l.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: v, top: w },
        "aria-pressed": !!h.doors[y],
        onClick: () => p(y, g),
        children: g
      },
      y
    )),
    /* @__PURE__ */ l.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": h.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": h.locked,
        onClick: () => {
          c.setState({ locked: !h.locked }), f(h.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: h.locked ? /* @__PURE__ */ l.jsx("img", { src: di("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ l.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
          /* @__PURE__ */ l.jsx("rect", { x: "12", y: "21", width: "24", height: "18", rx: "3" }),
          /* @__PURE__ */ l.jsx("path", { d: "M16 21v-5a8 8 0 0 1 15.5-3" }),
          /* @__PURE__ */ l.jsx("circle", { cx: "24", cy: "30", r: "1" })
        ] })
      }
    ),
    /* @__PURE__ */ l.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-charge",
        "aria-label": "充电口",
        "aria-pressed": h.chargePort,
        onClick: () => {
          if (!h.chargePort && h.locked) {
            f("车辆已上锁，请先解锁。");
            return;
          }
          c.setState({ chargePort: !h.chargePort }), f(h.chargePort ? "充电口状态：关闭。" : "充电口状态：打开。");
        },
        children: /* @__PURE__ */ l.jsx("img", { src: di("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ l.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!h.doors.trunk, onClick: () => p("trunk", "后备门"), children: /* @__PURE__ */ l.jsx("img", { src: di("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function $s(c, r = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: r, visibility: r <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function Ld() {
  const c = new URLSearchParams(location.search), r = c.get("app") === "music" ? "music" : Object.prototype.hasOwnProperty.call(Nt, c.get("mode")) ? c.get("mode") : "triple", u = c.has("capture"), [o, f] = R.useState(r), [h, p] = R.useState(() => ({ ...Nt[r], mode: r, settled: !0 })), [y, g] = R.useState(1), [v, w] = R.useState(() => window.devicePixelRatio || 1), [b, _] = R.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [D] = R.useState(() => new h9({ initialState: { locked: !1 } })), [G, W] = R.useState(() => D.getSnapshot()), [Y] = R.useState(() => new h9({ initialState: { locked: !1 } })), [H] = R.useState(() => gd({ scene: Y, initialNavigation: {
    category: c.get("settings"),
    subpages: { [c.get("settings")]: c.get("tab") }
  } })), N = R.useSyncExternalStore(H.subscribe, H.getSnapshot), { playing: ae, temperature: ne, trackIndex: $, muted: pe } = N.session, ee = N.navigation.category, j = N.values.systemTheme === "light" ? "light" : "dark", I = j === "light" ? "/hmi-assets/bitmaps/map-light.webp" : W9("map"), [U, k] = R.useState(E9.has(c.get("settings")) && !oi.includes(c.get("app"))), [O, P] = R.useState(c.get("app") !== "music" && oi.includes(c.get("app")) ? c.get("app") : null), [K, ce] = R.useState(c.get("volume") === "1"), [B, J] = R.useState(!1), te = R.useRef(null), fe = R.useCallback((C) => {
    te.current = C.currentTarget, J(!0);
  }, []), he = R.useCallback(() => {
    J(!1), requestAnimationFrame(() => {
      var C;
      return (C = te.current) == null ? void 0 : C.focus({ preventScroll: !0 });
    });
  }, []), A = R.useRef(location.href), Q = R.useRef(null), le = R.useRef(null), ie = R.useRef(null), me = R.useRef(null), ye = R.useRef(null), Ee = R.useRef(null), We = R.useRef(null), Me = O || (U ? "settings" : o === "music" ? "music" : "home"), f2 = R.useRef(Me);
  R.useLayoutEffect(() => {
    const C = f2.current;
    if (C === Me) return;
    let S = "dock";
    C === "climate" && Me === "seat" ? S = "next-tab" : C === "seat" && Me === "climate" ? S = "previous-tab" : C !== "home" && Me !== "home" && (S = "peer"), We.current.dataset.navigation = S, f2.current = Me;
  }, [Me]);
  const Ot = R.useRef(null), I2 = R.useRef(null), x1 = R.useRef(null), ht = R.useRef(null), Gt = R.useRef(null), H1 = R.useRef(!1), [xt, q0] = R.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), Ie = xt.progress > 1e-3 || xt.target === 1 || xt.dragging, D3 = Ie || Me === "apps" || Me === "weather", Sa = Me === "home" && o === "single", Z1 = R.useCallback((C) => {
    var X, se;
    C && !((X = Ot.current) != null && X.getSnapshot().progress) && (x1.current = document.activeElement), (se = Ot.current) == null || se.setOpen(C);
    const S = new URL(location.href);
    C ? S.searchParams.set("panel", "control") : S.searchParams.delete("panel"), history.replaceState(null, "", S);
  }, []), Q1 = R.useCallback(() => Z1(!1), [Z1]);
  R.useEffect(() => {
    const C = matchMedia("(prefers-reduced-motion: reduce)"), S = yr({ initialOpen: c.get("panel") === "control", reducedMotion: C.matches, onFrame: q0 });
    Ot.current = S;
    const X = () => S.setReducedMotion(C.matches), se = () => document.hidden ? S.pause() : S.resume();
    return C.addEventListener("change", X), document.addEventListener("visibilitychange", se), () => {
      C.removeEventListener("change", X), document.removeEventListener("visibilitychange", se), S.dispose();
    };
  }, []), R.useEffect(() => {
    var C, S, X;
    if (xt.settled) {
      if (xt.progress === 1)
        x1.current || (x1.current = document.querySelector(".hmi-control-center-trigger")), (C = I2.current) == null || C.focus({ preventScroll: !0 });
      else if (x1.current || (S = I2.current) != null && S.contains(document.activeElement)) {
        const se = x1.current;
        x1.current = null, (X = se != null && se.isConnected && se.tabIndex >= 0 && !se.closest("[hidden],[inert]") ? se : document.querySelector(".hmi-control-center-trigger")) == null || X.focus({ preventScroll: !0 });
      }
    }
  }, [xt.settled, xt.progress]);
  const [at, H0] = R.useState(!1), [G1, k3] = R.useState(null), [h2, Z0] = R.useState(!1), [Ea, ja] = R.useState(0), [bi, m2] = R.useState("正在加载 3D 车模…"), wt = u && c.has("preview") && window.parent !== window, Ft = R.useRef(null), At = R.useRef(null), P2 = R.useRef(null), [Q0, xi] = R.useState(!1), [w1, M3] = R.useState(!wt), Mt = h2 && !G1 && G.status === "connected", Ut = !Mt && o === "single" && h.weights.single > 0.999 && !U && !O;
  R.useLayoutEffect(() => {
    if (Mt) return;
    const C = Io(At.current, () => xi(!0));
    return P2.current = C, () => {
      C.dispose(), P2.current = null;
    };
  }, [Mt]), R.useLayoutEffect(() => {
    var C;
    (C = P2.current) == null || C.update(Ut, w1);
  }, [Ut, w1]), R.useEffect(() => {
    if (G1 !== "load" || !at) return;
    const C = () => ja((S) => S + 1);
    return window.addEventListener("online", C, { once: !0 }), () => window.removeEventListener("online", C);
  }, [G1, at]), R.useLayoutEffect(() => {
    var oe;
    if (!wt) return;
    const C = window.location.origin, S = ({ origin: qe, source: qt, data: Ve }) => {
      qe !== C || qt !== window.parent || Ve === "hmi:activate-vehicle" && M3(!0);
    };
    window.addEventListener("message", S), window.parent.postMessage("hmi:runtime-ready", C);
    const X = (oe = Ee.current) == null ? void 0 : oe.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let se = !1;
    const Ce = () => {
      se || (se = !0, window.parent.postMessage("hmi:interface-ready", C));
    };
    Ft.current = Ce;
    const ve = window.setTimeout(Ce, 1200);
    return !X || X.complete && X.naturalWidth ? Ce() : X.addEventListener("load", Ce, { once: !0 }), () => {
      window.clearTimeout(ve), X == null || X.removeEventListener("load", Ce), window.removeEventListener("message", S), Ft.current = null;
    };
  }, [wt]), R.useEffect(() => {
    w1 && !U && !O && Nt[o].panes.vehicle.opacity > 0 && h.panes.vehicle.opacity > 0.01 ? H0(!0) : at && !h2 && (window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), H0(!1), ja((S) => S + 1));
  }, [w1, U, O, o, h.panes.vehicle.opacity, at, h2]), R.useEffect(() => {
    if (!at) return;
    const C = new AbortController();
    let S;
    const X = ye.current;
    k3(null), Z0(!1), m2("正在加载 3D 车模…");
    const se = () => {
      C.signal.aborted || k3((ve) => ve || "context");
    };
    X.addEventListener("webglcontextlost", se);
    async function Ce() {
      var qt;
      const ve = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, [{ createVehicleRenderer: oe }] = await Promise.all([
        import(
          /* @vite-ignore */
          ve
        ),
        Wo(At.current, C.signal)
      ]);
      if (C.signal.aborted) return;
      const qe = await oe({
        createAccessMotion: Ko,
        canvas: X,
        signal: C.signal,
        onLoadStatus: (Ve) => {
          C.signal.aborted || m2(Ve);
        },
        onFirstFrame: () => {
          var Ve;
          C.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), Z0(!0), (Ve = Ft.current) == null || Ve.call(Ft));
        },
        invalidate: () => {
          var Ve;
          return (Ve = ie.current) == null ? void 0 : Ve.invalidate();
        }
      });
      if (C.signal.aborted) {
        qe.dispose();
        return;
      }
      qe.setOrbitYaw(((qt = P2.current) == null ? void 0 : qt.yaw) ?? 0), S = D.connect(qe);
    }
    return Ce().catch((ve) => {
      C.signal.aborted || (console.error("HMI vehicle", ve), window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), k3(ve.code === "vehicle-gpu-unavailable" ? "unavailable" : "load"));
    }), () => {
      C.abort(), X.removeEventListener("webglcontextlost", se), S == null || S();
    };
  }, [at, Ea, D]), R.useLayoutEffect(() => {
    const C = h.panes.vehicle, S = C.opacity > 0 && C.x < 1920 && C.x + C.width > 0, X = () => D.updateFrame({ ...h, theme: j, present: S && !U && !O && !document.hidden, display: { scale: y, pixelRatio: window.devicePixelRatio || 1 } });
    return X(), document.addEventListener("visibilitychange", X), () => document.removeEventListener("visibilitychange", X);
  }, [h, y, D, U, O, j]);
  const yt = R.useCallback((C) => _(C), []), p2 = R.useCallback(() => {
    k(!1);
    const C = new URL(location.href);
    C.searchParams.delete("settings"), C.searchParams.delete("tab"), history.replaceState(null, "", C);
  }, []), B3 = R.useCallback(() => {
    const { category: C, subpages: S } = H.getSnapshot().navigation, X = new URL(location.href);
    X.searchParams.delete("app"), X.searchParams.delete("volume"), X.searchParams.set("settings", C), S[C] !== "main" ? X.searchParams.set("tab", S[C]) : X.searchParams.delete("tab"), history.replaceState(null, "", X);
  }, [H]), F1 = R.useCallback((C, S, X) => {
    const { navigation: se, values: Ce } = H.getSnapshot();
    xa(b1(C, S ?? se.subpages[C], Ce.systemTheme === "light", Ce.drivingMode), X);
  }, [H]), B1 = R.useCallback((C, S) => {
    xa(R1(C, H.getSnapshot().values.systemTheme === "light"), S);
  }, [H]);
  R.useEffect(() => {
    if (O !== "seat" && O !== "climate") return;
    const C = j === "light", S = O === "seat" ? "climate" : "seat";
    return ha(R1(O, C), R1(S, C));
  }, [O, j]), R.useEffect(() => {
    if (U || B) return;
    const C = j === "light";
    if (O === "apps")
      return ha(R1("apps", C), [
        ...R1("map", C),
        ...R1("music", C)
      ], 350);
    if (!O) {
      if (o === "music")
        return ha([], R1("immersive", C), 480);
      if (o === "dual" || o === "map")
        return ha([], R1("music", C), 250);
      if (o === "single" && w1)
        return ha([], [
          ...R1("map", C),
          R1("music", C)[0],
          ...b1("energy", "charge", C)
        ], 600);
    }
  }, [U, O, B, o, j, w1]);
  const e3 = R.useCallback((C, S) => {
    C === "vehicle" ? F1(H.getSnapshot().navigation.category, void 0, S) : B1(C, S);
  }, [H, F1, B1]), t3 = R.useCallback((C = H.getSnapshot().navigation.category, S) => {
    Q1(), J(!1), le.current = document.activeElement, H.navigate(E9.has(C) ? C : "quick", S), F1(C, S, "high"), k(!0), P(null), ce(!1), B3(), _("设置更改会在本次会话中保留。");
  }, [H, B3, F1]), G0 = R.useCallback((C, S) => {
    F1(C, S, "high"), H.navigate(C, S), B3();
  }, [H, B3, F1]), n1 = R.useCallback((C) => {
    var X, se, Ce, ve;
    if (!Object.prototype.hasOwnProperty.call(Nt, C)) return;
    C !== "single" && B1("map", "high"), Q1(), J(!1), (se = (X = document.activeElement) == null ? void 0 : X.closest) != null && se.call(X, ".hmi-settings, .hmi-fullscreen-app") && ((Ce = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || Ce.focus({ preventScroll: !0 })), k(!1), P(null), ce(!1), f(C), (ve = ie.current) == null || ve.setMode(C);
    const S = new URL(location.href);
    S.searchParams.set("mode", C), S.searchParams.delete("settings"), S.searchParams.delete("tab"), S.searchParams.delete("app"), S.searchParams.delete("volume"), history.replaceState(null, "", S);
  }, [B1]), g2 = R.useCallback(() => {
    var Ce, ve, oe;
    const C = new URLSearchParams(location.search);
    J(!1), (Ce = Ot.current) == null || Ce.setOpen(C.get("panel") === "control");
    const S = oi.includes(C.get("app")) ? C.get("app") : null;
    P(S === "music" ? null : S), ce(C.get("volume") === "1");
    const X = S3.find((qe) => qe.key === C.get("settings"));
    if (k(!!X && !S), X) {
      const qe = (ve = X.tabs.find((qt) => qt.key === C.get("tab"))) == null ? void 0 : ve.key;
      H.navigate(X.key, qe);
    }
    const se = S === "music" ? "music" : Object.prototype.hasOwnProperty.call(Nt, C.get("mode")) ? C.get("mode") : "triple";
    f(se), (oe = ie.current) == null || oe.setMode(se);
  }, [H]), Lt = R.useCallback((C) => {
    var se, Ce, ve;
    if (!oi.includes(C)) return;
    B1(C, "high");
    const S = (Ce = (se = document.activeElement) == null ? void 0 : se.closest) == null ? void 0 : Ce.call(se, ".hmi-seat-tabs,.hmi-climate-tabs");
    Q1(), J(!1);
    const X = new URL(location.href);
    X.searchParams.has("app") || (A.current = location.href, Q.current = document.activeElement), X.searchParams.set("app", C), X.searchParams.delete("settings"), X.searchParams.delete("tab"), X.searchParams.delete("volume"), history.replaceState(null, "", X), C === "music" && (f("music"), (ve = ie.current) == null || ve.setMode("music")), P(C === "music" ? null : C), k(!1), ce(!1), S && ["climate", "seat"].includes(C) && requestAnimationFrame(() => {
      var oe;
      (oe = document.getElementById(`hmi-${C}-tab`)) == null || oe.focus({ preventScroll: !0 });
    }), _(C === "apps" ? "应用中心" : C === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : C === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : C === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : C === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, [B1]), v2 = R.useCallback(() => {
    const C = new URL(A.current);
    C.searchParams.delete("app"), C.searchParams.delete("volume"), history.replaceState(null, "", C), g2(), requestAnimationFrame(() => {
      const S = Q.current, X = S != null && S.isConnected && !S.closest("[hidden],[inert]") ? S : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      X == null || X.focus({ preventScroll: !0 });
    });
  }, [g2]), T3 = R.useCallback(() => {
    ce(!1);
    const C = new URL(location.href);
    C.searchParams.delete("volume"), history.replaceState(null, "", C);
  }, []), Da = R.useCallback(() => {
    ce(!0);
    const C = new URL(location.href);
    C.searchParams.set("volume", "1"), history.replaceState(null, "", C);
  }, []);
  R.useEffect(() => (window.addEventListener("popstate", g2), () => window.removeEventListener("popstate", g2)), [g2]), R.useEffect(() => {
    const C = matchMedia("(prefers-reduced-motion: reduce)"), S = gr({ initialMode: r, reducedMotion: C.matches, onFrame(oe) {
      var qe;
      oe.settled && ((qe = D.frame) != null && qe.settled) && oe.mode === D.frame.mode ? D.updateFrame({ ...D.frame, time: oe.time, delta: oe.delta }) : p(oe);
    } });
    ie.current = S, D.setInvalidator(S.invalidate);
    const X = D.subscribe((oe) => {
      var qe;
      W(oe), (qe = S.invalidate) == null || qe.call(S);
    }), se = () => S.setReducedMotion(C.matches), Ce = () => document.hidden ? S.pause() : S.resume();
    C.addEventListener("change", se), document.addEventListener("visibilitychange", Ce);
    const ve = (oe) => {
      var qt;
      if (oe.defaultPrevented) return;
      const qe = new URLSearchParams(location.search);
      if (qe.has("volume")) {
        oe.key === "Escape" && (oe.preventDefault(), T3());
        return;
      }
      if (oe.key === "Escape" && (((qt = Ot.current) == null ? void 0 : qt.getSnapshot().progress) > 0 || qe.has("panel"))) {
        oe.preventDefault(), Q1();
        return;
      }
      if (oe.key === "Escape" && qe.has("app")) {
        oe.preventDefault(), v2();
        return;
      }
      if (oe.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        oe.preventDefault(), p2();
        const Ve = le.current, Ct = Ve != null && Ve.isConnected && !Ve.closest(".hmi-settings, [hidden], [inert]") ? Ve : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        Ct == null || Ct.focus({ preventScroll: !0 });
        return;
      }
      oe.target instanceof Element && oe.target.closest("input,textarea,select") || oe.metaKey || oe.ctrlKey || oe.altKey || ["1", "2", "3", "4"].includes(oe.key) && (oe.preventDefault(), n1(D0[Number(oe.key) - 1]));
    };
    return window.addEventListener("keydown", ve), window.hmi = {
      setMode: n1,
      openSettings: t3,
      closeSettings: p2,
      openApp: Lt,
      closeApp: v2,
      openVolume: Da,
      closeVolume: T3,
      openControlCenter: () => Z1(!0),
      closeControlCenter: Q1,
      getSnapshot: () => ({ layout: S.getSnapshot(), vehicle: D.getSnapshot(), settings: H.getSnapshot() }),
      scene: D,
      settings: H,
      connectVehicleRenderer(oe) {
        var Ve;
        const qe = typeof oe == "function" ? oe({ canvas: ye.current, scene: D }) : oe, qt = D.connect(qe);
        return S.setContinuous(!!qe), (Ve = S.invalidate) == null || Ve.call(S), () => {
          qt(), S.setContinuous(D.getSnapshot().status === "connected");
        };
      }
    }, () => {
      C.removeEventListener("change", se), document.removeEventListener("visibilitychange", Ce), window.removeEventListener("keydown", ve), X(), H.dispose(), Y.dispose(), S.dispose(), D.dispose(), delete window.hmi;
    };
  }, []), R.useLayoutEffect(() => {
    const C = me.current, S = (se, Ce) => {
      var ve, oe;
      g(Math.max(0.05, Math.min(se / 1920, Ce / 1080))), (oe = (ve = ie.current) == null ? void 0 : ve.invalidate) == null || oe.call(ve);
    };
    S(C.clientWidth, C.clientHeight);
    const X = new ResizeObserver(([{ contentRect: se }]) => {
      S(se.width, se.height);
    });
    return X.observe(C), () => X.disconnect();
  }, []), R.useEffect(() => {
    const C = window.matchMedia(`(resolution: ${v}dppx)`), S = () => w(window.devicePixelRatio || 1);
    return C.addEventListener("change", S), window.addEventListener("resize", S), () => {
      C.removeEventListener("change", S), window.removeEventListener("resize", S);
    };
  }, [v]);
  const { weights: Ue, panes: xe } = h, Bt = Me === "home" && h.camera.topWeight < 0.5 && xe.vehicle.opacity > 0.5 && xe.vehicle.x + xe.vehicle.width > 1440, ct = Nt[o], a3 = Object.keys(ct.panes).filter((C) => ct.panes[C].opacity).sort((C, S) => ct.panes[C].x - ct.panes[S].x), n3 = a3.length, F0 = xe[a3[0]], ka = n3 === 1 ? h.split.position : F0.x + F0.width + 9, y2 = n3 === 3 ? xe[a3[2]].x - 9 : 1920, C2 = ct.camera.topWeight === 1, Yt = Math.max(0, Math.min(1, (xe.media.width - 628) / 646)), b2 = xe.map.opacity > 0 || ct.panes.map.opacity > 0, i3 = xe.media.opacity > 0 || ct.panes.media.opacity > 0, A1 = Math.max(0, Math.min(1, (xe.media.width - 1274) / 646)), rt = Math.max(0, Math.min(xe.map.x + xe.map.width, xe.vehicle.x + xe.vehicle.width) - Math.max(xe.map.x, xe.vehicle.x)), Y0 = xe.map.opacity * (1 - Math.min(1, rt / Math.min(xe.map.width, xe.vehicle.width)) * 0.88), nt = U || !!O, L1 = at || !nt && xe.vehicle.opacity > 0.01, x2 = R.useRef({ entered: !1, restore: null });
  R.useEffect(() => {
    const C = x2.current, S = G.state.lights.mode, X = h.camera.topWeight;
    if (C.restore !== null && S !== "lowBeam" && (C.restore = null), !C.entered && Mt && !nt && C2 && X >= 0.54)
      C.entered = !0, S === "off" || S === "auto" ? (C.restore = S, D.setState({ lights: { mode: "lowBeam" } })) : S === "position" && (C.restore = "position", D.setState({ lights: { mode: "lowBeam" } }));
    else if (C.entered && X < 0.42 && !C2) {
      C.entered = !1;
      const se = C.restore;
      C.restore = null, se !== null && D.setState({ lights: { mode: se } });
    }
  }, [h.camera.topWeight, C2, D, nt, Mt, G.state.lights.mode]);
  const wi = a1[$] || a1[0], V0 = `/hmi-assets/bitmaps/approved-vehicle-top-${j}`, _3 = Ue.single > 0.999, Ai = {
    left: -111.015625 + 94.015625 * Ue.single,
    top: -67 * Ue.single,
    width: 1496.03125 + (1954 - 1496.03125) * Ue.single,
    height: 980 + 300 * Ue.single,
    opacity: 1 - Ue.triple
  }, Y1 = (C, S) => {
    var Ce, ve, oe, qe;
    if (C.target.closest("button") || (Ce = ht.current) != null && Ce.active) return;
    const X = Ee.current.getBoundingClientRect();
    S === "start" && C.currentTarget.setPointerCapture(C.pointerId);
    const se = D.pointer({ phase: S, x: (C.clientX - X.left) / X.width * 2 - 1, y: (C.clientY - X.top) / X.height * 2 - 1 });
    Ut && (se != null && se.dragging) && ((ve = P2.current) == null || ve.turn(se.deltaX, X.width / X.height)), (qe = (oe = ie.current) == null ? void 0 : oe.invalidate) == null || qe.call(oe);
  }, w2 = (C) => {
    const S = We.current.getBoundingClientRect();
    return { x: (C.clientX - S.left) / y, y: (C.clientY - S.top) / y };
  }, Vt = (C) => {
    f(C);
    const S = new URL(location.href);
    S.searchParams.set("mode", C), C !== "music" && S.searchParams.delete("app"), history.replaceState(null, "", S);
  }, Xt = R.useCallback(() => H.setSession("playing", !H.getSnapshot().session.playing), [H]), Ma = H.selectMusicTrack, Li = R.useCallback(() => Lt("music"), [Lt]), A2 = (C) => {
    const S = Gt.current;
    !S || C && C.pointerId !== S.id || (Gt.current = null, Vt(ie.current.endSplitDrag({ cancel: !0 })), S.owner.hasPointerCapture(S.id) && S.owner.releasePointerCapture(S.id));
  }, X0 = (C) => {
    var ve;
    if (C.button !== 0 || !C.isPrimary || nt || Ie) return;
    if (Gt.current) {
      if (Gt.current.id !== C.pointerId) return;
      A2(C);
    }
    const S = C.currentTarget, X = w2(C).x, se = S.dataset.handle, Ce = se === "main" ? ka : se === "second" ? y2 : void 0;
    (ve = ie.current) != null && ve.beginSplitDrag(X, C.timeStamp, se, Ce) && (Gt.current = { id: C.pointerId, owner: S, x: X, clientX: C.clientX, scale: y, moved: !1 }, C.preventDefault(), S.setPointerCapture(C.pointerId));
  }, l3 = (C) => {
    var se;
    const S = Gt.current;
    if (!S || S.id !== C.pointerId) return;
    const X = S.x + (C.clientX - S.clientX) / S.scale;
    Math.abs(X - S.x) > 3 && (S.moved = !0), (se = ie.current) == null || se.updateSplitDrag(X, C.timeStamp);
  }, Si = (C) => {
    const S = Gt.current;
    !S || S.id !== C.pointerId || (l3(C), Gt.current = null, S.moved && (H1.current = !0), Vt(ie.current.endSplitDrag({ cancel: !S.moved })), S.owner.hasPointerCapture(S.id) && S.owner.releasePointerCapture(S.id));
  }, $t = (C) => {
    const { frames: S, start: X } = M9(o, C.currentTarget.dataset.handle), se = { ArrowLeft: S[Math.max(0, X - 1)].mode, ArrowRight: S[Math.min(3, X + 1)].mode, Home: "triple", Enter: o === "dual" ? "triple" : "dual", " ": "dual" };
    se[C.key] && (C.preventDefault(), n1(se[C.key]));
  }, Ba = (C) => {
    var X;
    if (!C.isPrimary || C.button !== 0 || B || (((X = ht.current) == null ? void 0 : X.id) === C.pointerId && d1(C), ht.current || Gt.current && Gt.current.id !== C.pointerId) || (H1.current = !1, K || C.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const S = w2(C);
    !Ie && (G.status === "connected" || Ut) && C.target.closest(".hmi-vehicle-pane") && S.y > 88 && (o !== "single" || S.x > 64) || !Ie && (nt && S.y > 88 || C.target.closest("button") && S.y > 88) || Ie && C.target.closest("button") && !C.target.closest(".hmi-pull-dismiss") || (ht.current = { id: C.pointerId, x: S.x, y: S.y, time: C.timeStamp, active: !1, axis: null, open: Ie });
  }, $0 = (C) => {
    var ve;
    const S = ht.current;
    if (!S || S.id !== C.pointerId) return;
    if (!C.buttons) {
      d1(C);
      return;
    }
    const X = w2(C), se = X.x - S.x, Ce = X.y - S.y;
    if (!S.active) {
      if (Math.max(Math.abs(se), Math.abs(Ce)) < 9) return;
      if (!S.open && !nt && ["single", "map"].includes(o) && Math.abs(se) > Math.abs(Ce) * 1.2) {
        if (!((ve = ie.current) != null && ve.beginSplitDrag(S.x, S.time))) {
          ht.current = null;
          return;
        }
        S.axis = "split";
      } else if (Math.abs(Ce) > Math.abs(se) * 1.2 && (S.open || Ce > 0))
        S.axis = "pull", x1.current = document.activeElement, Ot.current.begin(S.y, S.time);
      else {
        ht.current = null;
        return;
      }
      S.active = !0, C.currentTarget.setPointerCapture(C.pointerId), D.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    C.preventDefault(), C.stopPropagation(), S.axis === "pull" ? Ot.current.move(X.y, C.timeStamp) : ie.current.updateSplitDrag(X.x, C.timeStamp);
  }, Ta = (C) => {
    const S = ht.current;
    if (!(!S || S.id !== C.pointerId) && (ht.current = null, !!S.active)) {
      if (H1.current = !0, C.preventDefault(), C.stopPropagation(), S.axis === "pull") {
        const X = Ot.current.release(C.timeStamp), se = new URL(location.href);
        X ? se.searchParams.set("panel", "control") : se.searchParams.delete("panel"), history.replaceState(null, "", se);
      } else Vt(ie.current.endSplitDrag());
      C.currentTarget.hasPointerCapture(C.pointerId) && C.currentTarget.releasePointerCapture(C.pointerId);
    }
  }, d1 = (C) => {
    const S = ht.current;
    !S || C && C.pointerId !== S.id || (ht.current = null, S != null && S.active && (S.axis === "pull" ? Ot.current.cancel() : Vt(ie.current.endSplitDrag({ cancel: !0 }))));
  };
  return R.useEffect(() => {
    const C = We.current;
    let S = 0, X = 0;
    const se = (ve) => {
      if (B || K || ve.target.closest("input,textarea,select")) return;
      const oe = Ot.current.getSnapshot(), qe = C.getBoundingClientRect(), qt = (ve.clientY - qe.top) / y <= 88, Ve = !nt && !ve.target.closest(".hmi-media-pane,.hmi-dock");
      if (oe.target === 0 && (!qt && !Ve || oe.progress > 0) || oe.dragging) return;
      const Ct = ve.deltaY * (ve.deltaMode === 1 ? 20 : ve.deltaMode === 2 ? 600 : 1) / y;
      oe.target === 0 && Ct < 0 || oe.target === 1 && Ct > 0 || (ve.preventDefault(), ve.timeStamp - X > 220 && (S = 0), S += Ct, X = ve.timeStamp, Math.abs(S) > 100 && (Z1(Ct > 0), S = 0));
    }, Ce = () => {
      d1(), A2();
    };
    return C.addEventListener("wheel", se, { passive: !1 }), window.addEventListener("blur", Ce), window.addEventListener("resize", Ce), () => {
      C.removeEventListener("wheel", se), window.removeEventListener("blur", Ce), window.removeEventListener("resize", Ce);
    };
  }, [y, nt, K, B, Z1]), /* @__PURE__ */ l.jsx(z9.Provider, { value: j === "light", children: /* @__PURE__ */ l.jsx(H9.Provider, { value: { scale: y, pixelRatio: v }, children: /* @__PURE__ */ l.jsxs("main", { className: `hmi-workbench ${u ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ l.jsx("div", { className: "hmi-viewport", ref: me, children: /* @__PURE__ */ l.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * y, height: 1080 * y }, children: /* @__PURE__ */ l.jsxs("div", { ref: We, className: "hmi-stage", onClickCapture: (C) => {
      H1.current && C.detail > 0 && (C.preventDefault(), C.stopPropagation(), H1.current = !1);
    }, onPointerDownCapture: Ba, onPointerMoveCapture: $0, onPointerUpCapture: Ta, onPointerCancelCapture: d1, onLostPointerCapture: (C) => {
      C.target === C.currentTarget && d1(C);
    }, "data-control-center": Ie, "data-split-dragging": !!h.dragging, "data-mode": o, "data-view": Me, "data-theme": j, "data-settled": h.settled, "data-scene-id": D.id, style: { transform: `scale(${y})` }, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-base-layer", inert: K || B, "aria-hidden": K || B, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "hmi-content-layer", inert: Ie, "aria-hidden": Ie, children: [
          (o === "map" || Ue.map > 0) && /* @__PURE__ */ l.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: Ue.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ l.jsx("img", { src: ba(I), decoding: "async", alt: "" }),
            /* @__PURE__ */ l.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          L1 && (o === "single" || Ue.single > 0) && /* @__PURE__ */ l.jsx("div", { className: "hmi-dock-underlay", style: { opacity: Ue.single }, children: /* @__PURE__ */ l.jsx(Xs, { alt: "" }) }),
          /* @__PURE__ */ l.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": j === "light" && h.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: nt || !ct.panes.vehicle.opacity,
              "aria-hidden": nt || !ct.panes.vehicle.opacity,
              ref: Ee,
              style: $s(xe.vehicle),
              onPointerDown: (C) => Y1(C, "start"),
              onPointerMove: (C) => Y1(C, "move"),
              onPointerUp: (C) => Y1(C, "end"),
              onPointerCancel: (C) => Y1(C, "cancel"),
              children: [
                L1 && !Mt && Ue.triple > 0 && /* @__PURE__ */ l.jsx(
                  Xs,
                  {
                    className: "hmi-top-loading",
                    source: V0,
                    fallbackSource: j === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: Ue.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  j
                ),
                L1 && !Mt && Ue.triple < 1 && /* @__PURE__ */ l.jsx(
                  Xs,
                  {
                    className: "hmi-purple-reference",
                    source: _3 ? vd : I9,
                    style: _3 ? { inset: 0, width: "100%", height: "100%" } : Ai,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": Ue.triple > 0.99,
                    draggable: "false"
                  },
                  _3
                ),
                !Mt && /* @__PURE__ */ l.jsx("div", { ref: At, hidden: !Ut, className: "hmi-vehicle-orbit", "aria-hidden": "true" }),
                /* @__PURE__ */ l.jsx("canvas", { className: "hmi-vehicle-canvas", ref: ye, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: Mt ? "visible" : "hidden" } }, Ea),
                !Mt && (G1 || !Ut || !Q0) && /* @__PURE__ */ l.jsx("div", { className: "hmi-car-status", role: "status", children: G1 === "unavailable" ? Ut && Q0 ? "当前设备可横向拖动查看车模" : "当前设备显示车模图片，座舱功能仍可使用" : G1 ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                  "实时车模暂未就绪 ",
                  /* @__PURE__ */ l.jsx("button", { onClick: () => ja((C) => C + 1), children: "继续加载" })
                ] }) : bi }),
                /* @__PURE__ */ l.jsx(xd, { weights: Ue }),
                /* @__PURE__ */ l.jsx(Ad, { scene: D, snapshot: G, opacity: Ue.triple, active: C2 && Mt, onFeedback: yt })
              ]
            }
          ),
          /* @__PURE__ */ l.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: nt || !ct.panes.map.opacity, "aria-hidden": nt, style: $s(xe.map, Y0), children: /* @__PURE__ */ l.jsx(k1, { active: b2, children: /* @__PURE__ */ l.jsx(Bo, { pane: xe.map, weights: Ue, onFeedback: yt }) }) }),
          /* @__PURE__ */ l.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: nt || !ct.panes.media.opacity, "aria-hidden": nt, style: $s(xe.media), children: [
            /* @__PURE__ */ l.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - Yt, visibility: Yt === 1 ? "hidden" : void 0 }, inert: Yt > 0.5, children: /* @__PURE__ */ l.jsx(k1, { active: i3, children: /* @__PURE__ */ l.jsx(
              bd,
              {
                playing: ae,
                onTogglePlay: Xt,
                trackIndex: $,
                onSelectTrack: Ma,
                onExpand: Li,
                onFeedback: yt
              }
            ) }) }),
            /* @__PURE__ */ l.jsx("div", { className: "hmi-wide-music", inert: Yt <= 0.5, style: { opacity: Yt, visibility: Yt === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - A1)}px,0,0)` }, children: /* @__PURE__ */ l.jsx(k1, { active: Yt > 0 || o === "music", children: /* @__PURE__ */ l.jsx(
              nd,
              {
                snapshot: N,
                store: H,
                onFeedback: yt,
                splitLibrary: A1 === 0,
                onOpenImmersive: A1 === 1 ? fe : void 0
              }
            ) }) })
          ] }),
          /* @__PURE__ */ l.jsx(k1, { active: U, children: /* @__PURE__ */ l.jsx(ed, { open: U, page: ee, onPageChange: G0, store: H, snapshot: N, onFeedback: yt }) }),
          /* @__PURE__ */ l.jsx(k1, { active: O === "weather", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: O !== "weather", hidden: O !== "weather", children: /* @__PURE__ */ l.jsx(od, { onClose: v2, onFeedback: yt }) }) }),
          /* @__PURE__ */ l.jsx(k1, { active: O === "surround", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-fullscreen-app", inert: O !== "surround", hidden: O !== "surround", children: /* @__PURE__ */ l.jsx(ud, { onOverhead: () => n1("triple"), scene: D, vehicleSnapshot: G, onClose: v2, onFeedback: yt }) }) }),
          /* @__PURE__ */ l.jsx(k1, { active: O === "seat", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-fullscreen-app", inert: O !== "seat", hidden: O !== "seat", children: /* @__PURE__ */ l.jsx(Uo, { settings: H, onClimate: () => Lt("climate"), onFeedback: yt }) }) }),
          /* @__PURE__ */ l.jsx(k1, { active: O === "climate", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-fullscreen-app", inert: O !== "climate", hidden: O !== "climate", children: /* @__PURE__ */ l.jsx(qo, { store: H, snapshot: N, onSeat: () => Lt("seat"), onFeedback: yt }) }) }),
          /* @__PURE__ */ l.jsx(k1, { active: O === "apps", children: /* @__PURE__ */ l.jsx("div", { className: "hmi-fullscreen-app", inert: O !== "apps", hidden: O !== "apps", children: /* @__PURE__ */ l.jsx(Fo, { onOpenApp: Lt, onOpenSettings: t3, onMap: () => n1("dual"), onFeedback: yt }) }) })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: xt.progress, pointerEvents: Ie ? "auto" : "none" } }),
        /* @__PURE__ */ l.jsxs(
          "section",
          {
            ref: I2,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !Ie,
            "aria-hidden": !Ie,
            "data-progress": xt.progress.toFixed(4),
            style: { transform: `translate3d(0,${(xt.progress - 1) * 1080}px,0)`, visibility: Ie ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ l.jsx(k1, { active: Ie, children: /* @__PURE__ */ l.jsx(Xo, { settings: H, scene: D, vehicle: G.state, onFeedback: yt, onOpenSettings: t3, onOpenApp: Lt, onClose: Q1, progress: xt.progress }) }),
              /* @__PURE__ */ l.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: Q1 })
            ]
          }
        ),
        /* @__PURE__ */ l.jsx(
          au,
          {
            darkArtwork: D3 || Bt,
            singleWeight: nt ? 1 : (Ue.single + (Ue.map || 0) + A1 * xe.media.opacity) * (1 - xt.progress) + xt.progress,
            wirelessEnabled: N.values.wirelessCharging,
            onSwitch: () => n1(D0[(D0.indexOf(o) + 1) % D0.length]),
            onFeedback: yt
          }
        ),
        /* @__PURE__ */ l.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": Ie, onClick: () => Z1(!Ie), onKeyDown: (C) => {
          C.key === "ArrowDown" && (C.preventDefault(), Z1(!0));
        } }),
        ["main", "second", "left", "right"].map((C) => {
          var oe;
          const S = C === "left" || C === "right", X = ((oe = h.grab) == null ? void 0 : oe.handle) === C, se = C === "main" || (C === "second" ? n3 === 3 : n3 < 3 && (n3 !== 1 || (C === "left" ? ct.split.position !== 0 : ct.split.position !== 1920))), Ce = X ? h.grab.position : S ? C === "left" ? 0 : 1920 : C === "second" ? y2 : ka, ve = nt || Ie || !se && !X;
          return /* @__PURE__ */ l.jsx(
            "button",
            {
              className: "hmi-split-handle" + (S && !X ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": C,
              hidden: ve,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[C],
              style: { left: Math.max(14, Math.min(1896, Ce - 5)) },
              onPointerDown: X0,
              onPointerMove: l3,
              onPointerUp: Si,
              onPointerCancel: A2,
              onLostPointerCapture: A2,
              onKeyDown: $t,
              onDoubleClick: () => n1("triple"),
              children: /* @__PURE__ */ l.jsx("img", { src: di(Cd), alt: "" })
            },
            C
          );
        }),
        /* @__PURE__ */ l.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": D3 || Sa, style: !nt && !Ie ? { "--hmi-dock-underlay-opacity": Ue.triple } : void 0, children: /* @__PURE__ */ l.jsx(
          tu,
          {
            playing: ae,
            onTogglePlay: () => H.setSession("playing", !ae),
            temperature: ne,
            track: wi,
            progress: N.session.musicProgress / 299 * 100,
            onNext: () => Ma(($ + 1) % a1.length),
            muted: pe,
            onVolume: Da,
            onClimate: () => Lt("climate"),
            onApps: () => Lt("apps"),
            onArtworkIntent: e3,
            onTemperatureChange: (C) => H.setSession("temperature", C),
            onHome: () => n1("triple"),
            onSeat: () => Lt("seat"),
            onMap: () => n1("dual"),
            onMedia: () => Lt("music"),
            onSurround: () => Lt("surround"),
            onWeather: () => Lt("weather"),
            onVehicle: () => t3(ee),
            onFeedback: yt
          }
        ) })
      ] }),
      /* @__PURE__ */ l.jsx(k1, { active: K, children: /* @__PURE__ */ l.jsx(fd, { open: K, snapshot: N, store: H, onClose: T3 }) }),
      B && /* @__PURE__ */ l.jsx(
        ld,
        {
          liked: N.session.musicLiked,
          onClose: he,
          onToggleFavorite: () => H.setSession("musicLiked", !H.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !u && /* @__PURE__ */ l.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ l.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        D0.map((C, S) => /* @__PURE__ */ l.jsxs("button", { "aria-pressed": !nt && o === C, onClick: () => n1(C), children: [
          yd[S],
          /* @__PURE__ */ l.jsx("kbd", { children: S + 1 })
        ] }, C)),
        /* @__PURE__ */ l.jsx("button", { "aria-pressed": U, onClick: () => t3(ee), children: "车辆设置" }),
        /* @__PURE__ */ l.jsx("span", { className: "hmi-motion-status", role: "status", children: xt.dragging ? "拖动中" : xt.settled ? h.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ l.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: b })
    ] })
  ] }) }) });
}
let z0, P9 = !1;
window.parent !== window && window.addEventListener("message", ({ origin: c, source: r, data: u }) => {
  c !== location.origin || r !== window.parent || u !== "hmi:dispose" || (P9 = !0, window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), z0 == null || z0.unmount());
});
ko().then(() => {
  P9 || (z0 = fr.createRoot(document.getElementById("hmi-root")), z0.render(/* @__PURE__ */ l.jsx(Ld, {})));
});

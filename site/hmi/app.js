function xg(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var to = { exports: {} }, Ii = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ph;
function Sg() {
  if (ph) return Ii;
  ph = 1;
  var c = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function f(r, d, h) {
    var y = null;
    if (h !== void 0 && (y = "" + h), d.key !== void 0 && (y = "" + d.key), "key" in d) {
      h = {};
      for (var g in d)
        g !== "key" && (h[g] = d[g]);
    } else h = d;
    return d = h.ref, {
      $$typeof: c,
      type: r,
      key: y,
      ref: d !== void 0 ? d : null,
      props: h
    };
  }
  return Ii.Fragment = u, Ii.jsx = f, Ii.jsxs = f, Ii;
}
var gh;
function jg() {
  return gh || (gh = 1, to.exports = Sg()), to.exports;
}
var i = jg(), ao = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yh;
function Eg() {
  if (yh) return ge;
  yh = 1;
  var c = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), h = Symbol.for("react.consumer"), y = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), A = Symbol.for("react.activity"), _ = Symbol.iterator;
  function R(S) {
    return S === null || typeof S != "object" ? null : (S = _ && S[_] || S["@@iterator"], typeof S == "function" ? S : null);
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
  }, K = Object.assign, X = {};
  function M(S, Y, J) {
    this.props = S, this.context = Y, this.refs = X, this.updater = J || Z;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(S, Y) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, Y, "setState");
  }, M.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function Q() {
  }
  Q.prototype = M.prototype;
  function V(S, Y, J) {
    this.props = S, this.context = Y, this.refs = X, this.updater = J || Z;
  }
  var te = V.prototype = new Q();
  te.constructor = V, K(te, M.prototype), te.isPureReactComponent = !0;
  var $ = Array.isArray;
  function me() {
  }
  var W = { H: null, A: null, T: null, S: null }, q = Object.prototype.hasOwnProperty;
  function ee(S, Y, J) {
    var le = J.ref;
    return {
      $$typeof: c,
      type: S,
      key: Y,
      ref: le !== void 0 ? le : null,
      props: J
    };
  }
  function O(S, Y) {
    return ee(S.type, Y, S.props);
  }
  function w(S) {
    return typeof S == "object" && S !== null && S.$$typeof === c;
  }
  function F(S) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(J) {
      return Y[J];
    });
  }
  var ae = /\/+/g;
  function fe(S, Y) {
    return typeof S == "object" && S !== null && S.key != null ? F("" + S.key) : Y.toString(36);
  }
  function je(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(me, me) : (S.status = "pending", S.then(
          function(Y) {
            S.status === "pending" && (S.status = "fulfilled", S.value = Y);
          },
          function(Y) {
            S.status === "pending" && (S.status = "rejected", S.reason = Y);
          }
        )), S.status) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function B(S, Y, J, le, de) {
    var ye = typeof S;
    (ye === "undefined" || ye === "boolean") && (S = null);
    var we = !1;
    if (S === null) we = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          we = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case c:
            case u:
              we = !0;
              break;
            case E:
              return we = S._init, B(
                we(S._payload),
                Y,
                J,
                le,
                de
              );
          }
      }
    if (we)
      return de = de(S), we = le === "" ? "." + fe(S, 0) : le, $(de) ? (J = "", we != null && (J = we.replace(ae, "$&/") + "/"), B(de, Y, J, "", function(Dt) {
        return Dt;
      })) : de != null && (w(de) && (de = O(
        de,
        J + (de.key == null || S && S.key === de.key ? "" : ("" + de.key).replace(
          ae,
          "$&/"
        ) + "/") + we
      )), Y.push(de)), 1;
    we = 0;
    var Ue = le === "" ? "." : le + ":";
    if ($(S))
      for (var Ze = 0; Ze < S.length; Ze++)
        le = S[Ze], ye = Ue + fe(le, Ze), we += B(
          le,
          Y,
          J,
          ye,
          de
        );
    else if (Ze = R(S), typeof Ze == "function")
      for (S = Ze.call(S), Ze = 0; !(le = S.next()).done; )
        le = le.value, ye = Ue + fe(le, Ze++), we += B(
          le,
          Y,
          J,
          ye,
          de
        );
    else if (ye === "object") {
      if (typeof S.then == "function")
        return B(
          je(S),
          Y,
          J,
          le,
          de
        );
      throw Y = String(S), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return we;
  }
  function I(S, Y, J) {
    if (S == null) return S;
    var le = [], de = 0;
    return B(S, le, "", "", function(ye) {
      return Y.call(J, ye, de++);
    }), le;
  }
  function ce(S) {
    if (S._status === -1) {
      var Y = S._result;
      Y = Y(), Y.then(
        function(J) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = J);
        },
        function(J) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = J);
        }
      ), S._status === -1 && (S._status = 0, S._result = Y);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var Se = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  }, he = {
    map: I,
    forEach: function(S, Y, J) {
      I(
        S,
        function() {
          Y.apply(this, arguments);
        },
        J
      );
    },
    count: function(S) {
      var Y = 0;
      return I(S, function() {
        Y++;
      }), Y;
    },
    toArray: function(S) {
      return I(S, function(Y) {
        return Y;
      }) || [];
    },
    only: function(S) {
      if (!w(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return ge.Activity = A, ge.Children = he, ge.Component = M, ge.Fragment = f, ge.Profiler = d, ge.PureComponent = V, ge.StrictMode = r, ge.Suspense = v, ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, ge.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return W.H.useMemoCache(S);
    }
  }, ge.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, ge.cacheSignal = function() {
    return null;
  }, ge.cloneElement = function(S, Y, J) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var le = K({}, S.props), de = S.key;
    if (Y != null)
      for (ye in Y.key !== void 0 && (de = "" + Y.key), Y)
        !q.call(Y, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && Y.ref === void 0 || (le[ye] = Y[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) le.children = J;
    else if (1 < ye) {
      for (var we = Array(ye), Ue = 0; Ue < ye; Ue++)
        we[Ue] = arguments[Ue + 2];
      le.children = we;
    }
    return ee(S.type, de, le);
  }, ge.createContext = function(S) {
    return S = {
      $$typeof: y,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: h,
      _context: S
    }, S;
  }, ge.createElement = function(S, Y, J) {
    var le, de = {}, ye = null;
    if (Y != null)
      for (le in Y.key !== void 0 && (ye = "" + Y.key), Y)
        q.call(Y, le) && le !== "key" && le !== "__self" && le !== "__source" && (de[le] = Y[le]);
    var we = arguments.length - 2;
    if (we === 1) de.children = J;
    else if (1 < we) {
      for (var Ue = Array(we), Ze = 0; Ze < we; Ze++)
        Ue[Ze] = arguments[Ze + 2];
      de.children = Ue;
    }
    if (S && S.defaultProps)
      for (le in we = S.defaultProps, we)
        de[le] === void 0 && (de[le] = we[le]);
    return ee(S, ye, de);
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(S) {
    return { $$typeof: g, render: S };
  }, ge.isValidElement = w, ge.lazy = function(S) {
    return {
      $$typeof: E,
      _payload: { _status: -1, _result: S },
      _init: ce
    };
  }, ge.memo = function(S, Y) {
    return {
      $$typeof: p,
      type: S,
      compare: Y === void 0 ? null : Y
    };
  }, ge.startTransition = function(S) {
    var Y = W.T, J = {};
    W.T = J;
    try {
      var le = S(), de = W.S;
      de !== null && de(J, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(me, Se);
    } catch (ye) {
      Se(ye);
    } finally {
      Y !== null && J.types !== null && (Y.types = J.types), W.T = Y;
    }
  }, ge.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, ge.use = function(S) {
    return W.H.use(S);
  }, ge.useActionState = function(S, Y, J) {
    return W.H.useActionState(S, Y, J);
  }, ge.useCallback = function(S, Y) {
    return W.H.useCallback(S, Y);
  }, ge.useContext = function(S) {
    return W.H.useContext(S);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(S, Y) {
    return W.H.useDeferredValue(S, Y);
  }, ge.useEffect = function(S, Y) {
    return W.H.useEffect(S, Y);
  }, ge.useEffectEvent = function(S) {
    return W.H.useEffectEvent(S);
  }, ge.useId = function() {
    return W.H.useId();
  }, ge.useImperativeHandle = function(S, Y, J) {
    return W.H.useImperativeHandle(S, Y, J);
  }, ge.useInsertionEffect = function(S, Y) {
    return W.H.useInsertionEffect(S, Y);
  }, ge.useLayoutEffect = function(S, Y) {
    return W.H.useLayoutEffect(S, Y);
  }, ge.useMemo = function(S, Y) {
    return W.H.useMemo(S, Y);
  }, ge.useOptimistic = function(S, Y) {
    return W.H.useOptimistic(S, Y);
  }, ge.useReducer = function(S, Y, J) {
    return W.H.useReducer(S, Y, J);
  }, ge.useRef = function(S) {
    return W.H.useRef(S);
  }, ge.useState = function(S) {
    return W.H.useState(S);
  }, ge.useSyncExternalStore = function(S, Y, J) {
    return W.H.useSyncExternalStore(
      S,
      Y,
      J
    );
  }, ge.useTransition = function() {
    return W.H.useTransition();
  }, ge.version = "19.2.0", ge;
}
var vh;
function wo() {
  return vh || (vh = 1, ao.exports = Eg()), ao.exports;
}
var U = wo();
const rn = /* @__PURE__ */ xg(U);
var lo = { exports: {} }, Pi = {}, no = { exports: {} }, io = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bh;
function Ag() {
  return bh || (bh = 1, (function(c) {
    function u(B, I) {
      var ce = B.length;
      B.push(I);
      e: for (; 0 < ce; ) {
        var Se = ce - 1 >>> 1, he = B[Se];
        if (0 < d(he, I))
          B[Se] = I, B[ce] = he, ce = Se;
        else break e;
      }
    }
    function f(B) {
      return B.length === 0 ? null : B[0];
    }
    function r(B) {
      if (B.length === 0) return null;
      var I = B[0], ce = B.pop();
      if (ce !== I) {
        B[0] = ce;
        e: for (var Se = 0, he = B.length, S = he >>> 1; Se < S; ) {
          var Y = 2 * (Se + 1) - 1, J = B[Y], le = Y + 1, de = B[le];
          if (0 > d(J, ce))
            le < he && 0 > d(de, J) ? (B[Se] = de, B[le] = ce, Se = le) : (B[Se] = J, B[Y] = ce, Se = Y);
          else if (le < he && 0 > d(de, ce))
            B[Se] = de, B[le] = ce, Se = le;
          else break e;
        }
      }
      return I;
    }
    function d(B, I) {
      var ce = B.sortIndex - I.sortIndex;
      return ce !== 0 ? ce : B.id - I.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      c.unstable_now = function() {
        return h.now();
      };
    } else {
      var y = Date, g = y.now();
      c.unstable_now = function() {
        return y.now() - g;
      };
    }
    var v = [], p = [], E = 1, A = null, _ = 3, R = !1, Z = !1, K = !1, X = !1, M = typeof setTimeout == "function" ? setTimeout : null, Q = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function te(B) {
      for (var I = f(p); I !== null; ) {
        if (I.callback === null) r(p);
        else if (I.startTime <= B)
          r(p), I.sortIndex = I.expirationTime, u(v, I);
        else break;
        I = f(p);
      }
    }
    function $(B) {
      if (K = !1, te(B), !Z)
        if (f(v) !== null)
          Z = !0, me || (me = !0, F());
        else {
          var I = f(p);
          I !== null && je($, I.startTime - B);
        }
    }
    var me = !1, W = -1, q = 5, ee = -1;
    function O() {
      return X ? !0 : !(c.unstable_now() - ee < q);
    }
    function w() {
      if (X = !1, me) {
        var B = c.unstable_now();
        ee = B;
        var I = !0;
        try {
          e: {
            Z = !1, K && (K = !1, Q(W), W = -1), R = !0;
            var ce = _;
            try {
              t: {
                for (te(B), A = f(v); A !== null && !(A.expirationTime > B && O()); ) {
                  var Se = A.callback;
                  if (typeof Se == "function") {
                    A.callback = null, _ = A.priorityLevel;
                    var he = Se(
                      A.expirationTime <= B
                    );
                    if (B = c.unstable_now(), typeof he == "function") {
                      A.callback = he, te(B), I = !0;
                      break t;
                    }
                    A === f(v) && r(v), te(B);
                  } else r(v);
                  A = f(v);
                }
                if (A !== null) I = !0;
                else {
                  var S = f(p);
                  S !== null && je(
                    $,
                    S.startTime - B
                  ), I = !1;
                }
              }
              break e;
            } finally {
              A = null, _ = ce, R = !1;
            }
            I = void 0;
          }
        } finally {
          I ? F() : me = !1;
        }
      }
    }
    var F;
    if (typeof V == "function")
      F = function() {
        V(w);
      };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), fe = ae.port2;
      ae.port1.onmessage = w, F = function() {
        fe.postMessage(null);
      };
    } else
      F = function() {
        M(w, 0);
      };
    function je(B, I) {
      W = M(function() {
        B(c.unstable_now());
      }, I);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, c.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < B ? Math.floor(1e3 / B) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, c.unstable_next = function(B) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = _;
      }
      var ce = _;
      _ = I;
      try {
        return B();
      } finally {
        _ = ce;
      }
    }, c.unstable_requestPaint = function() {
      X = !0;
    }, c.unstable_runWithPriority = function(B, I) {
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
      var ce = _;
      _ = B;
      try {
        return I();
      } finally {
        _ = ce;
      }
    }, c.unstable_scheduleCallback = function(B, I, ce) {
      var Se = c.unstable_now();
      switch (typeof ce == "object" && ce !== null ? (ce = ce.delay, ce = typeof ce == "number" && 0 < ce ? Se + ce : Se) : ce = Se, B) {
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
      return he = ce + he, B = {
        id: E++,
        callback: I,
        priorityLevel: B,
        startTime: ce,
        expirationTime: he,
        sortIndex: -1
      }, ce > Se ? (B.sortIndex = ce, u(p, B), f(v) === null && B === f(p) && (K ? (Q(W), W = -1) : K = !0, je($, ce - Se))) : (B.sortIndex = he, u(v, B), Z || R || (Z = !0, me || (me = !0, F()))), B;
    }, c.unstable_shouldYield = O, c.unstable_wrapCallback = function(B) {
      var I = _;
      return function() {
        var ce = _;
        _ = I;
        try {
          return B.apply(this, arguments);
        } finally {
          _ = ce;
        }
      };
    };
  })(io)), io;
}
var xh;
function Dg() {
  return xh || (xh = 1, no.exports = Ag()), no.exports;
}
var so = { exports: {} }, zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sh;
function Cg() {
  if (Sh) return zt;
  Sh = 1;
  var c = wo();
  function u(v) {
    var p = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        p += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return "Minified React error #" + v + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function h(v, p, E) {
    var A = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: A == null ? null : "" + A,
      children: v,
      containerInfo: p,
      implementation: E
    };
  }
  var y = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(v, p) {
    if (v === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, zt.createPortal = function(v, p) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(u(299));
    return h(v, p, null, E);
  }, zt.flushSync = function(v) {
    var p = y.T, E = r.p;
    try {
      if (y.T = null, r.p = 2, v) return v();
    } finally {
      y.T = p, r.p = E, r.d.f();
    }
  }, zt.preconnect = function(v, p) {
    typeof v == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(v, p));
  }, zt.prefetchDNS = function(v) {
    typeof v == "string" && r.d.D(v);
  }, zt.preinit = function(v, p) {
    if (typeof v == "string" && p && typeof p.as == "string") {
      var E = p.as, A = g(E, p.crossOrigin), _ = typeof p.integrity == "string" ? p.integrity : void 0, R = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      E === "style" ? r.d.S(
        v,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: A,
          integrity: _,
          fetchPriority: R
        }
      ) : E === "script" && r.d.X(v, {
        crossOrigin: A,
        integrity: _,
        fetchPriority: R,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, zt.preinitModule = function(v, p) {
    if (typeof v == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var E = g(
            p.as,
            p.crossOrigin
          );
          r.d.M(v, {
            crossOrigin: E,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0
          });
        }
      } else p == null && r.d.M(v);
  }, zt.preload = function(v, p) {
    if (typeof v == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var E = p.as, A = g(E, p.crossOrigin);
      r.d.L(v, E, {
        crossOrigin: A,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, zt.preloadModule = function(v, p) {
    if (typeof v == "string")
      if (p) {
        var E = g(p.as, p.crossOrigin);
        r.d.m(v, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: E,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0
        });
      } else r.d.m(v);
  }, zt.requestFormReset = function(v) {
    r.d.r(v);
  }, zt.unstable_batchedUpdates = function(v, p) {
    return v(p);
  }, zt.useFormState = function(v, p, E) {
    return y.H.useFormState(v, p, E);
  }, zt.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, zt.version = "19.2.0", zt;
}
var jh;
function wg() {
  if (jh) return so.exports;
  jh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), so.exports = Cg(), so.exports;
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
var Eh;
function Tg() {
  if (Eh) return Pi;
  Eh = 1;
  var c = Dg(), u = wo(), f = wg();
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
  function y(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (h(e) !== e)
      throw Error(r(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (t = h(e), t === null) throw Error(r(188));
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
          if (s === a) return v(n), e;
          if (s === l) return v(n), t;
          s = s.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) a = n, l = s;
      else {
        for (var o = !1, m = n.child; m; ) {
          if (m === a) {
            o = !0, a = n, l = s;
            break;
          }
          if (m === l) {
            o = !0, l = n, a = s;
            break;
          }
          m = m.sibling;
        }
        if (!o) {
          for (m = s.child; m; ) {
            if (m === a) {
              o = !0, a = s, l = n;
              break;
            }
            if (m === l) {
              o = !0, l = s, a = n;
              break;
            }
            m = m.sibling;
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
  var A = Object.assign, _ = Symbol.for("react.element"), R = Symbol.for("react.transitional.element"), Z = Symbol.for("react.portal"), K = Symbol.for("react.fragment"), X = Symbol.for("react.strict_mode"), M = Symbol.for("react.profiler"), Q = Symbol.for("react.consumer"), V = Symbol.for("react.context"), te = Symbol.for("react.forward_ref"), $ = Symbol.for("react.suspense"), me = Symbol.for("react.suspense_list"), W = Symbol.for("react.memo"), q = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), O = Symbol.for("react.memo_cache_sentinel"), w = Symbol.iterator;
  function F(e) {
    return e === null || typeof e != "object" ? null : (e = w && e[w] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ae = Symbol.for("react.client.reference");
  function fe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ae ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case K:
        return "Fragment";
      case M:
        return "Profiler";
      case X:
        return "StrictMode";
      case $:
        return "Suspense";
      case me:
        return "SuspenseList";
      case ee:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Z:
          return "Portal";
        case V:
          return e.displayName || "Context";
        case Q:
          return (e._context.displayName || "Context") + ".Consumer";
        case te:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case W:
          return t = e.displayName || null, t !== null ? t : fe(e.type) || "Memo";
        case q:
          t = e._payload, e = e._init;
          try {
            return fe(e(t));
          } catch {
          }
      }
    return null;
  }
  var je = Array.isArray, B = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Se = [], he = -1;
  function S(e) {
    return { current: e };
  }
  function Y(e) {
    0 > he || (e.current = Se[he], Se[he] = null, he--);
  }
  function J(e, t) {
    he++, Se[he] = e.current, e.current = t;
  }
  var le = S(null), de = S(null), ye = S(null), we = S(null);
  function Ue(e, t) {
    switch (J(ye, t), J(de, e), J(le, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Um(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Um(t), e = Hm(t, e);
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
    Y(le), J(le, e);
  }
  function Ze() {
    Y(le), Y(de), Y(ye);
  }
  function Dt(e) {
    e.memoizedState !== null && J(we, e);
    var t = le.current, a = Hm(t, e.type);
    t !== a && (J(de, e), J(le, a));
  }
  function cl(e) {
    de.current === e && (Y(le), Y(de)), we.current === e && (Y(we), $i._currentValue = ce);
  }
  var na, qt;
  function yt(e) {
    if (na === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        na = t && t[1] || "", qt = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + na + e + qt;
  }
  var Oa = !1;
  function ot(e, t) {
    if (!e || Oa) return "";
    Oa = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var G = function() {
                throw Error();
              };
              if (Object.defineProperty(G.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(G, []);
                } catch (L) {
                  var z = L;
                }
                Reflect.construct(e, [], G);
              } else {
                try {
                  G.call();
                } catch (L) {
                  z = L;
                }
                e.call(G.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                z = L;
              }
              (G = e()) && typeof G.catch == "function" && G.catch(function() {
              });
            }
          } catch (L) {
            if (L && z && typeof L.stack == "string")
              return [L.stack, z.stack];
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
      var s = l.DetermineComponentFrameRoot(), o = s[0], m = s[1];
      if (o && m) {
        var x = o.split(`
`), N = m.split(`
`);
        for (n = l = 0; l < x.length && !x[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === x.length || n === N.length)
          for (l = x.length - 1, n = N.length - 1; 1 <= l && 0 <= n && x[l] !== N[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (x[l] !== N[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || x[l] !== N[n]) {
                  var k = `
` + x[l].replace(" at new ", " at ");
                  return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      Oa = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? yt(a) : "";
  }
  function Vc(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return yt(e.type);
      case 16:
        return yt("Lazy");
      case 13:
        return e.child !== t && t !== null ? yt("Suspense Fallback") : yt("Suspense");
      case 19:
        return yt("SuspenseList");
      case 0:
      case 15:
        return ot(e.type, !1);
      case 11:
        return ot(e.type.render, !1);
      case 1:
        return ot(e.type, !0);
      case 31:
        return yt("Activity");
      default:
        return "";
    }
  }
  function et(e) {
    try {
      var t = "", a = null;
      do
        t += Vc(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var on = Object.prototype.hasOwnProperty, ii = c.unstable_scheduleCallback, ma = c.unstable_cancelCallback, _a = c.unstable_shouldYield, hs = c.unstable_requestPaint, Rt = c.unstable_now, ps = c.unstable_getCurrentPriorityLevel, fn = c.unstable_ImmediatePriority, gs = c.unstable_UserBlockingPriority, Hl = c.unstable_NormalPriority, ys = c.unstable_LowPriority, vs = c.unstable_IdlePriority, Xc = c.log, bs = c.unstable_setDisableYieldValue, ka = null, Ct = null;
  function Ea(e) {
    if (typeof Xc == "function" && bs(e), Ct && typeof Ct.setStrictMode == "function")
      try {
        Ct.setStrictMode(ka, e);
      } catch {
      }
  }
  var tt = Math.clz32 ? Math.clz32 : dn, Ot = Math.log, xs = Math.LN2;
  function dn(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ot(e) / xs | 0) | 0;
  }
  var Aa = 256, mn = 262144, _t = 4194304;
  function Jt(e) {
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
  function vt(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, s = e.suspendedLanes, o = e.pingedLanes;
    e = e.warmLanes;
    var m = l & 134217727;
    return m !== 0 ? (l = m & ~s, l !== 0 ? n = Jt(l) : (o &= m, o !== 0 ? n = Jt(o) : a || (a = m & ~e, a !== 0 && (n = Jt(a))))) : (m = l & ~s, m !== 0 ? n = Jt(m) : o !== 0 ? n = Jt(o) : a || (a = l & ~e, a !== 0 && (n = Jt(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & s) === 0 && (s = n & -n, a = t & -t, s >= a || s === 32 && (a & 4194048) !== 0) ? t : n;
  }
  function Da(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function si(e, t) {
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
  function ci() {
    var e = _t;
    return _t <<= 1, (_t & 62914560) === 0 && (_t = 4194304), e;
  }
  function $e(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Oe(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Zc(e, t, a, l, n, s) {
    var o = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var m = e.entanglements, x = e.expirationTimes, N = e.hiddenUpdates;
    for (a = o & ~a; 0 < a; ) {
      var k = 31 - tt(a), G = 1 << k;
      m[k] = 0, x[k] = -1;
      var z = N[k];
      if (z !== null)
        for (N[k] = null, k = 0; k < z.length; k++) {
          var L = z[k];
          L !== null && (L.lane &= -536870913);
        }
      a &= ~G;
    }
    l !== 0 && wt(e, l, 0), s !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(o & ~t));
  }
  function wt(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - tt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function hn(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - tt(a), n = 1 << l;
      n & t | e[l] & t && (e[l] |= t), a &= ~n;
    }
  }
  function ul(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : pn(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function pn(e) {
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
  function gn(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ui() {
    var e = I.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : uh(e.type));
  }
  function ql(e, t) {
    var a = I.p;
    try {
      return I.p = e, t();
    } finally {
      I.p = a;
    }
  }
  var Tt = Math.random().toString(36).slice(2), ft = "__reactFiber$" + Tt, Nt = "__reactProps$" + Tt, ha = "__reactContainer$" + Tt, ri = "__reactEvents$" + Tt, Kc = "__reactListeners$" + Tt, dt = "__reactHandles$" + Tt, Ss = "__reactResources$" + Tt, Yl = "__reactMarker$" + Tt;
  function oi(e) {
    delete e[ft], delete e[Nt], delete e[ri], delete e[Kc], delete e[dt];
  }
  function pa(e) {
    var t = e[ft];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[ha] || a[ft]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Zm(e); e !== null; ) {
            if (a = e[ft]) return a;
            e = Zm(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Ca(e) {
    if (e = e[ft] || e[ha]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function wa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function rl(e) {
    var t = e[Ss];
    return t || (t = e[Ss] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function at(e) {
    e[Yl] = !0;
  }
  var js = /* @__PURE__ */ new Set(), Gl = {};
  function Ua(e, t) {
    Ha(e, t), Ha(e + "Capture", t);
  }
  function Ha(e, t) {
    for (Gl[e] = t, e = 0; e < t.length; e++)
      js.add(t[e]);
  }
  var $c = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Es = {}, As = {};
  function Jc(e) {
    return on.call(As, e) ? !0 : on.call(Es, e) ? !1 : $c.test(e) ? As[e] = !0 : (Es[e] = !0, !1);
  }
  function yn(e, t, a) {
    if (Jc(t))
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
  function Ta(e, t, a) {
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
  function b(e, t, a, l) {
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
  function D(e) {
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
  function P(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ne(e, t, a) {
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
        set: function(o) {
          a = "" + o, s.call(this, o);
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
  function xe(e) {
    if (!e._valueTracker) {
      var t = P(e) ? "checked" : "value";
      e._valueTracker = ne(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function pe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = P(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function re(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Je = /[\n"\\]/g;
  function Qe(e) {
    return e.replace(
      Je,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Yt(e, t, a, l, n, s, o, m) {
    e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t != null ? o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + D(t)) : e.value !== "" + D(t) && (e.value = "" + D(t)) : o !== "submit" && o !== "reset" || e.removeAttribute("value"), t != null ? Fc(e, o, D(t)) : a != null ? Fc(e, o, D(a)) : l != null && e.removeAttribute("value"), n == null && s != null && (e.defaultChecked = !!s), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + D(m) : e.removeAttribute("name");
  }
  function ga(e, t, a, l, n, s, o, m) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || a != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        xe(e);
        return;
      }
      a = a != null ? "" + D(a) : "", t = t != null ? "" + D(t) : a, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = m ? e.checked : !!l, e.defaultChecked = !!l, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), xe(e);
  }
  function Fc(e, t, a) {
    t === "number" && re(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function vn(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < a.length; n++)
        t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + D(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Bo(e, t, a) {
    if (t != null && (t = "" + D(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + D(a) : "";
  }
  function Lo(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (je(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = D(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), xe(e);
  }
  function bn(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var p0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ro(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || p0.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Oo(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var n in t)
        l = t[n], t.hasOwnProperty(n) && a[n] !== l && Ro(e, n, l);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Ro(e, s, t[s]);
  }
  function Wc(e) {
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
  var g0 = /* @__PURE__ */ new Map([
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
  ]), y0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ds(e) {
    return y0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function qa() {
  }
  var Ic = null;
  function Pc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var xn = null, Sn = null;
  function _o(e) {
    var t = Ca(e);
    if (t && (e = t.stateNode)) {
      var a = e[Nt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Yt(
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
              'input[name="' + Qe(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[Nt] || null;
                if (!n) throw Error(r(90));
                Yt(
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
              l = a[t], l.form === e.form && pe(l);
          }
          break e;
        case "textarea":
          Bo(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && vn(e, !!a.multiple, t, !1);
      }
    }
  }
  var eu = !1;
  function ko(e, t, a) {
    if (eu) return e(t, a);
    eu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (eu = !1, (xn !== null || Sn !== null) && (dc(), xn && (t = xn, e = Sn, Sn = xn = null, _o(t), e)))
        for (t = 0; t < e.length; t++) _o(e[t]);
    }
  }
  function fi(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[Nt] || null;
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
  var Ya = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tu = !1;
  if (Ya)
    try {
      var di = {};
      Object.defineProperty(di, "passive", {
        get: function() {
          tu = !0;
        }
      }), window.addEventListener("test", di, di), window.removeEventListener("test", di, di);
    } catch {
      tu = !1;
    }
  var ol = null, au = null, Cs = null;
  function Uo() {
    if (Cs) return Cs;
    var e, t = au, a = t.length, l, n = "value" in ol ? ol.value : ol.textContent, s = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++) ;
    var o = a - e;
    for (l = 1; l <= o && t[a - l] === n[s - l]; l++) ;
    return Cs = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function ws(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ts() {
    return !0;
  }
  function Ho() {
    return !1;
  }
  function Gt(e) {
    function t(a, l, n, s, o) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = s, this.target = o, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (a = e[m], this[m] = a ? a(s) : s[m]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Ts : Ho, this.isPropagationStopped = Ho, this;
    }
    return A(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ts);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ts);
      },
      persist: function() {
      },
      isPersistent: Ts
    }), t;
  }
  var Ql = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ns = Gt(Ql), mi = A({}, Ql, { view: 0, detail: 0 }), v0 = Gt(mi), lu, nu, hi, zs = A({}, mi, {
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
    getModifierState: su,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== hi && (hi && e.type === "mousemove" ? (lu = e.screenX - hi.screenX, nu = e.screenY - hi.screenY) : nu = lu = 0, hi = e), lu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : nu;
    }
  }), qo = Gt(zs), b0 = A({}, zs, { dataTransfer: 0 }), x0 = Gt(b0), S0 = A({}, mi, { relatedTarget: 0 }), iu = Gt(S0), j0 = A({}, Ql, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), E0 = Gt(j0), A0 = A({}, Ql, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), D0 = Gt(A0), C0 = A({}, Ql, { data: 0 }), Yo = Gt(C0), w0 = {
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
  }, T0 = {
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
  }, N0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function z0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = N0[e]) ? !!t[e] : !1;
  }
  function su() {
    return z0;
  }
  var M0 = A({}, mi, {
    key: function(e) {
      if (e.key) {
        var t = w0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ws(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? T0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: su,
    charCode: function(e) {
      return e.type === "keypress" ? ws(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ws(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), B0 = Gt(M0), L0 = A({}, zs, {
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
  }), Go = Gt(L0), R0 = A({}, mi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: su
  }), O0 = Gt(R0), _0 = A({}, Ql, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), k0 = Gt(_0), U0 = A({}, zs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), H0 = Gt(U0), q0 = A({}, Ql, {
    newState: 0,
    oldState: 0
  }), Y0 = Gt(q0), G0 = [9, 13, 27, 32], cu = Ya && "CompositionEvent" in window, pi = null;
  Ya && "documentMode" in document && (pi = document.documentMode);
  var Q0 = Ya && "TextEvent" in window && !pi, Qo = Ya && (!cu || pi && 8 < pi && 11 >= pi), Vo = " ", Xo = !1;
  function Zo(e, t) {
    switch (e) {
      case "keyup":
        return G0.indexOf(t.keyCode) !== -1;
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
  function Ko(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var jn = !1;
  function V0(e, t) {
    switch (e) {
      case "compositionend":
        return Ko(t);
      case "keypress":
        return t.which !== 32 ? null : (Xo = !0, Vo);
      case "textInput":
        return e = t.data, e === Vo && Xo ? null : e;
      default:
        return null;
    }
  }
  function X0(e, t) {
    if (jn)
      return e === "compositionend" || !cu && Zo(e, t) ? (e = Uo(), Cs = au = ol = null, jn = !1, e) : null;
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
        return Qo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Z0 = {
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
  function $o(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Z0[e.type] : t === "textarea";
  }
  function Jo(e, t, a, l) {
    xn ? Sn ? Sn.push(l) : Sn = [l] : xn = l, t = bc(t, "onChange"), 0 < t.length && (a = new Ns(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var gi = null, yi = null;
  function K0(e) {
    Bm(e, 0);
  }
  function Ms(e) {
    var t = wa(e);
    if (pe(t)) return e;
  }
  function Fo(e, t) {
    if (e === "change") return t;
  }
  var Wo = !1;
  if (Ya) {
    var uu;
    if (Ya) {
      var ru = "oninput" in document;
      if (!ru) {
        var Io = document.createElement("div");
        Io.setAttribute("oninput", "return;"), ru = typeof Io.oninput == "function";
      }
      uu = ru;
    } else uu = !1;
    Wo = uu && (!document.documentMode || 9 < document.documentMode);
  }
  function Po() {
    gi && (gi.detachEvent("onpropertychange", ef), yi = gi = null);
  }
  function ef(e) {
    if (e.propertyName === "value" && Ms(yi)) {
      var t = [];
      Jo(
        t,
        yi,
        e,
        Pc(e)
      ), ko(K0, t);
    }
  }
  function $0(e, t, a) {
    e === "focusin" ? (Po(), gi = t, yi = a, gi.attachEvent("onpropertychange", ef)) : e === "focusout" && Po();
  }
  function J0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ms(yi);
  }
  function F0(e, t) {
    if (e === "click") return Ms(t);
  }
  function W0(e, t) {
    if (e === "input" || e === "change")
      return Ms(t);
  }
  function I0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ft = typeof Object.is == "function" ? Object.is : I0;
  function vi(e, t) {
    if (Ft(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!on.call(t, n) || !Ft(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function tf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function af(e, t) {
    var a = tf(e);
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
      a = tf(a);
    }
  }
  function lf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? lf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function nf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = re(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = re(e.document);
    }
    return t;
  }
  function ou(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var P0 = Ya && "documentMode" in document && 11 >= document.documentMode, En = null, fu = null, bi = null, du = !1;
  function sf(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    du || En == null || En !== re(l) || (l = En, "selectionStart" in l && ou(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), bi && vi(bi, l) || (bi = l, l = bc(fu, "onSelect"), 0 < l.length && (t = new Ns(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = En)));
  }
  function Vl(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var An = {
    animationend: Vl("Animation", "AnimationEnd"),
    animationiteration: Vl("Animation", "AnimationIteration"),
    animationstart: Vl("Animation", "AnimationStart"),
    transitionrun: Vl("Transition", "TransitionRun"),
    transitionstart: Vl("Transition", "TransitionStart"),
    transitioncancel: Vl("Transition", "TransitionCancel"),
    transitionend: Vl("Transition", "TransitionEnd")
  }, mu = {}, cf = {};
  Ya && (cf = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
  function Xl(e) {
    if (mu[e]) return mu[e];
    if (!An[e]) return e;
    var t = An[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in cf)
        return mu[e] = t[a];
    return e;
  }
  var uf = Xl("animationend"), rf = Xl("animationiteration"), of = Xl("animationstart"), ep = Xl("transitionrun"), tp = Xl("transitionstart"), ap = Xl("transitioncancel"), ff = Xl("transitionend"), df = /* @__PURE__ */ new Map(), hu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hu.push("scrollEnd");
  function ya(e, t) {
    df.set(e, t), Ua(t, [e]);
  }
  var Bs = typeof reportError == "function" ? reportError : function(e) {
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
  }, ia = [], Dn = 0, pu = 0;
  function Ls() {
    for (var e = Dn, t = pu = Dn = 0; t < e; ) {
      var a = ia[t];
      ia[t++] = null;
      var l = ia[t];
      ia[t++] = null;
      var n = ia[t];
      ia[t++] = null;
      var s = ia[t];
      if (ia[t++] = null, l !== null && n !== null) {
        var o = l.pending;
        o === null ? n.next = n : (n.next = o.next, o.next = n), l.pending = n;
      }
      s !== 0 && mf(a, n, s);
    }
  }
  function Rs(e, t, a, l) {
    ia[Dn++] = e, ia[Dn++] = t, ia[Dn++] = a, ia[Dn++] = l, pu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function gu(e, t, a, l) {
    return Rs(e, t, a, l), Os(e);
  }
  function Zl(e, t) {
    return Rs(e, null, null, t), Os(e);
  }
  function mf(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, s = e.return; s !== null; )
      s.childLanes |= a, l = s.alternate, l !== null && (l.childLanes |= a), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (n = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, n && t !== null && (n = 31 - tt(a), e = s.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), s) : null;
  }
  function Os(e) {
    if (50 < Yi)
      throw Yi = 0, Dr = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Cn = {};
  function lp(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Wt(e, t, a, l) {
    return new lp(e, t, a, l);
  }
  function yu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ga(e, t) {
    var a = e.alternate;
    return a === null ? (a = Wt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function hf(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function _s(e, t, a, l, n, s) {
    var o = 0;
    if (l = e, typeof e == "function") yu(e) && (o = 1);
    else if (typeof e == "string")
      o = ug(
        e,
        a,
        le.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case ee:
          return e = Wt(31, a, t, n), e.elementType = ee, e.lanes = s, e;
        case K:
          return Kl(a.children, n, s, t);
        case X:
          o = 8, n |= 24;
          break;
        case M:
          return e = Wt(12, a, t, n | 2), e.elementType = M, e.lanes = s, e;
        case $:
          return e = Wt(13, a, t, n), e.elementType = $, e.lanes = s, e;
        case me:
          return e = Wt(19, a, t, n), e.elementType = me, e.lanes = s, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case V:
                o = 10;
                break e;
              case Q:
                o = 9;
                break e;
              case te:
                o = 11;
                break e;
              case W:
                o = 14;
                break e;
              case q:
                o = 16, l = null;
                break e;
            }
          o = 29, a = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Wt(o, a, t, n), t.elementType = e, t.type = l, t.lanes = s, t;
  }
  function Kl(e, t, a, l) {
    return e = Wt(7, e, l, t), e.lanes = a, e;
  }
  function vu(e, t, a) {
    return e = Wt(6, e, null, t), e.lanes = a, e;
  }
  function pf(e) {
    var t = Wt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function bu(e, t, a) {
    return t = Wt(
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
  var gf = /* @__PURE__ */ new WeakMap();
  function sa(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = gf.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: et(t)
      }, gf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: et(t)
    };
  }
  var wn = [], Tn = 0, ks = null, xi = 0, ca = [], ua = 0, fl = null, Na = 1, za = "";
  function Qa(e, t) {
    wn[Tn++] = xi, wn[Tn++] = ks, ks = e, xi = t;
  }
  function yf(e, t, a) {
    ca[ua++] = Na, ca[ua++] = za, ca[ua++] = fl, fl = e;
    var l = Na;
    e = za;
    var n = 32 - tt(l) - 1;
    l &= ~(1 << n), a += 1;
    var s = 32 - tt(t) + n;
    if (30 < s) {
      var o = n - n % 5;
      s = (l & (1 << o) - 1).toString(32), l >>= o, n -= o, Na = 1 << 32 - tt(t) + n | a << n | l, za = s + e;
    } else
      Na = 1 << s | a << n | l, za = e;
  }
  function xu(e) {
    e.return !== null && (Qa(e, 1), yf(e, 1, 0));
  }
  function Su(e) {
    for (; e === ks; )
      ks = wn[--Tn], wn[Tn] = null, xi = wn[--Tn], wn[Tn] = null;
    for (; e === fl; )
      fl = ca[--ua], ca[ua] = null, za = ca[--ua], ca[ua] = null, Na = ca[--ua], ca[ua] = null;
  }
  function vf(e, t) {
    ca[ua++] = Na, ca[ua++] = za, ca[ua++] = fl, Na = t.id, za = t.overflow, fl = e;
  }
  var xt = null, Ve = null, Te = !1, dl = null, ra = !1, ju = Error(r(519));
  function ml(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Si(sa(t, e)), ju;
  }
  function bf(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[ft] = e, t[Nt] = l, a) {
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
        for (a = 0; a < Qi.length; a++)
          Ae(Qi[a], t);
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
        Ae("invalid", t), ga(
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
        Ae("invalid", t), Lo(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || _m(t.textContent, a) ? (l.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), l.onScroll != null && Ae("scroll", t), l.onScrollEnd != null && Ae("scrollend", t), l.onClick != null && (t.onclick = qa), t = !0) : t = !1, t || ml(e, !0);
  }
  function xf(e) {
    for (xt = e.return; xt; )
      switch (xt.tag) {
        case 5:
        case 31:
        case 13:
          ra = !1;
          return;
        case 27:
        case 3:
          ra = !0;
          return;
        default:
          xt = xt.return;
      }
  }
  function Nn(e) {
    if (e !== xt) return !1;
    if (!Te) return xf(e), Te = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || qr(e.type, e.memoizedProps)), a = !a), a && Ve && ml(e), xf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ve = Xm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ve = Xm(e);
    } else
      t === 27 ? (t = Ve, wl(e.type) ? (e = Xr, Xr = null, Ve = e) : Ve = t) : Ve = xt ? fa(e.stateNode.nextSibling) : null;
    return !0;
  }
  function $l() {
    Ve = xt = null, Te = !1;
  }
  function Eu() {
    var e = dl;
    return e !== null && (Zt === null ? Zt = e : Zt.push.apply(
      Zt,
      e
    ), dl = null), e;
  }
  function Si(e) {
    dl === null ? dl = [e] : dl.push(e);
  }
  var Au = S(null), Jl = null, Va = null;
  function hl(e, t, a) {
    J(Au, t._currentValue), t._currentValue = a;
  }
  function Xa(e) {
    e._currentValue = Au.current, Y(Au);
  }
  function Du(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Cu(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var s = n.dependencies;
      if (s !== null) {
        var o = n.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var m = s;
          s = n;
          for (var x = 0; x < t.length; x++)
            if (m.context === t[x]) {
              s.lanes |= a, m = s.alternate, m !== null && (m.lanes |= a), Du(
                s.return,
                a,
                e
              ), l || (o = null);
              break e;
            }
          s = m.next;
        }
      } else if (n.tag === 18) {
        if (o = n.return, o === null) throw Error(r(341));
        o.lanes |= a, s = o.alternate, s !== null && (s.lanes |= a), Du(o, a, e), o = null;
      } else o = n.child;
      if (o !== null) o.return = n;
      else
        for (o = n; o !== null; ) {
          if (o === e) {
            o = null;
            break;
          }
          if (n = o.sibling, n !== null) {
            n.return = o.return, o = n;
            break;
          }
          o = o.return;
        }
      n = o;
    }
  }
  function zn(e, t, a, l) {
    e = null;
    for (var n = t, s = !1; n !== null; ) {
      if (!s) {
        if ((n.flags & 524288) !== 0) s = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var o = n.alternate;
        if (o === null) throw Error(r(387));
        if (o = o.memoizedProps, o !== null) {
          var m = n.type;
          Ft(n.pendingProps.value, o.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (n === we.current) {
        if (o = n.alternate, o === null) throw Error(r(387));
        o.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push($i) : e = [$i]);
      }
      n = n.return;
    }
    e !== null && Cu(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function Us(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ft(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Fl(e) {
    Jl = e, Va = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function St(e) {
    return Sf(Jl, e);
  }
  function Hs(e, t) {
    return Jl === null && Fl(e), Sf(e, t);
  }
  function Sf(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Va === null) {
      if (e === null) throw Error(r(308));
      Va = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Va = Va.next = t;
    return a;
  }
  var np = typeof AbortController < "u" ? AbortController : function() {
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
  }, ip = c.unstable_scheduleCallback, sp = c.unstable_NormalPriority, st = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function wu() {
    return {
      controller: new np(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ji(e) {
    e.refCount--, e.refCount === 0 && ip(sp, function() {
      e.controller.abort();
    });
  }
  var Ei = null, Tu = 0, Mn = 0, Bn = null;
  function cp(e, t) {
    if (Ei === null) {
      var a = Ei = [];
      Tu = 0, Mn = Mr(), Bn = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Tu++, t.then(jf, jf), t;
  }
  function jf() {
    if (--Tu === 0 && Ei !== null) {
      Bn !== null && (Bn.status = "fulfilled");
      var e = Ei;
      Ei = null, Mn = 0, Bn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function up(e, t) {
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
  var Ef = B.S;
  B.S = function(e, t) {
    sm = Rt(), typeof t == "object" && t !== null && typeof t.then == "function" && cp(e, t), Ef !== null && Ef(e, t);
  };
  var Wl = S(null);
  function Nu() {
    var e = Wl.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function qs(e, t) {
    t === null ? J(Wl, Wl.current) : J(Wl, t.pool);
  }
  function Af() {
    var e = Nu();
    return e === null ? null : { parent: st._currentValue, pool: e };
  }
  var Ln = Error(r(460)), zu = Error(r(474)), Ys = Error(r(542)), Gs = { then: function() {
  } };
  function Df(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Cf(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(qa, qa), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Tf(e), e;
      default:
        if (typeof t.status == "string") t.then(qa, qa);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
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
            throw e = t.reason, Tf(e), e;
        }
        throw Pl = t, Ln;
    }
  }
  function Il(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Pl = a, Ln) : a;
    }
  }
  var Pl = null;
  function wf() {
    if (Pl === null) throw Error(r(459));
    var e = Pl;
    return Pl = null, e;
  }
  function Tf(e) {
    if (e === Ln || e === Ys)
      throw Error(r(483));
  }
  var Rn = null, Ai = 0;
  function Qs(e) {
    var t = Ai;
    return Ai += 1, Rn === null && (Rn = []), Cf(Rn, e, t);
  }
  function Di(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Vs(e, t) {
    throw t.$$typeof === _ ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Nf(e) {
    function t(C, j) {
      if (e) {
        var T = C.deletions;
        T === null ? (C.deletions = [j], C.flags |= 16) : T.push(j);
      }
    }
    function a(C, j) {
      if (!e) return null;
      for (; j !== null; )
        t(C, j), j = j.sibling;
      return null;
    }
    function l(C) {
      for (var j = /* @__PURE__ */ new Map(); C !== null; )
        C.key !== null ? j.set(C.key, C) : j.set(C.index, C), C = C.sibling;
      return j;
    }
    function n(C, j) {
      return C = Ga(C, j), C.index = 0, C.sibling = null, C;
    }
    function s(C, j, T) {
      return C.index = T, e ? (T = C.alternate, T !== null ? (T = T.index, T < j ? (C.flags |= 67108866, j) : T) : (C.flags |= 67108866, j)) : (C.flags |= 1048576, j);
    }
    function o(C) {
      return e && C.alternate === null && (C.flags |= 67108866), C;
    }
    function m(C, j, T, H) {
      return j === null || j.tag !== 6 ? (j = vu(T, C.mode, H), j.return = C, j) : (j = n(j, T), j.return = C, j);
    }
    function x(C, j, T, H) {
      var ue = T.type;
      return ue === K ? k(
        C,
        j,
        T.props.children,
        H,
        T.key
      ) : j !== null && (j.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === q && Il(ue) === j.type) ? (j = n(j, T.props), Di(j, T), j.return = C, j) : (j = _s(
        T.type,
        T.key,
        T.props,
        null,
        C.mode,
        H
      ), Di(j, T), j.return = C, j);
    }
    function N(C, j, T, H) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== T.containerInfo || j.stateNode.implementation !== T.implementation ? (j = bu(T, C.mode, H), j.return = C, j) : (j = n(j, T.children || []), j.return = C, j);
    }
    function k(C, j, T, H, ue) {
      return j === null || j.tag !== 7 ? (j = Kl(
        T,
        C.mode,
        H,
        ue
      ), j.return = C, j) : (j = n(j, T), j.return = C, j);
    }
    function G(C, j, T) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return j = vu(
          "" + j,
          C.mode,
          T
        ), j.return = C, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case R:
            return T = _s(
              j.type,
              j.key,
              j.props,
              null,
              C.mode,
              T
            ), Di(T, j), T.return = C, T;
          case Z:
            return j = bu(
              j,
              C.mode,
              T
            ), j.return = C, j;
          case q:
            return j = Il(j), G(C, j, T);
        }
        if (je(j) || F(j))
          return j = Kl(
            j,
            C.mode,
            T,
            null
          ), j.return = C, j;
        if (typeof j.then == "function")
          return G(C, Qs(j), T);
        if (j.$$typeof === V)
          return G(
            C,
            Hs(C, j),
            T
          );
        Vs(C, j);
      }
      return null;
    }
    function z(C, j, T, H) {
      var ue = j !== null ? j.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return ue !== null ? null : m(C, j, "" + T, H);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case R:
            return T.key === ue ? x(C, j, T, H) : null;
          case Z:
            return T.key === ue ? N(C, j, T, H) : null;
          case q:
            return T = Il(T), z(C, j, T, H);
        }
        if (je(T) || F(T))
          return ue !== null ? null : k(C, j, T, H, null);
        if (typeof T.then == "function")
          return z(
            C,
            j,
            Qs(T),
            H
          );
        if (T.$$typeof === V)
          return z(
            C,
            j,
            Hs(C, T),
            H
          );
        Vs(C, T);
      }
      return null;
    }
    function L(C, j, T, H, ue) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return C = C.get(T) || null, m(j, C, "" + H, ue);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case R:
            return C = C.get(
              H.key === null ? T : H.key
            ) || null, x(j, C, H, ue);
          case Z:
            return C = C.get(
              H.key === null ? T : H.key
            ) || null, N(j, C, H, ue);
          case q:
            return H = Il(H), L(
              C,
              j,
              T,
              H,
              ue
            );
        }
        if (je(H) || F(H))
          return C = C.get(T) || null, k(j, C, H, ue, null);
        if (typeof H.then == "function")
          return L(
            C,
            j,
            T,
            Qs(H),
            ue
          );
        if (H.$$typeof === V)
          return L(
            C,
            j,
            T,
            Hs(j, H),
            ue
          );
        Vs(j, H);
      }
      return null;
    }
    function ie(C, j, T, H) {
      for (var ue = null, ze = null, se = j, be = j = 0, Ce = null; se !== null && be < T.length; be++) {
        se.index > be ? (Ce = se, se = null) : Ce = se.sibling;
        var Me = z(
          C,
          se,
          T[be],
          H
        );
        if (Me === null) {
          se === null && (se = Ce);
          break;
        }
        e && se && Me.alternate === null && t(C, se), j = s(Me, j, be), ze === null ? ue = Me : ze.sibling = Me, ze = Me, se = Ce;
      }
      if (be === T.length)
        return a(C, se), Te && Qa(C, be), ue;
      if (se === null) {
        for (; be < T.length; be++)
          se = G(C, T[be], H), se !== null && (j = s(
            se,
            j,
            be
          ), ze === null ? ue = se : ze.sibling = se, ze = se);
        return Te && Qa(C, be), ue;
      }
      for (se = l(se); be < T.length; be++)
        Ce = L(
          se,
          C,
          be,
          T[be],
          H
        ), Ce !== null && (e && Ce.alternate !== null && se.delete(
          Ce.key === null ? be : Ce.key
        ), j = s(
          Ce,
          j,
          be
        ), ze === null ? ue = Ce : ze.sibling = Ce, ze = Ce);
      return e && se.forEach(function(Bl) {
        return t(C, Bl);
      }), Te && Qa(C, be), ue;
    }
    function oe(C, j, T, H) {
      if (T == null) throw Error(r(151));
      for (var ue = null, ze = null, se = j, be = j = 0, Ce = null, Me = T.next(); se !== null && !Me.done; be++, Me = T.next()) {
        se.index > be ? (Ce = se, se = null) : Ce = se.sibling;
        var Bl = z(C, se, Me.value, H);
        if (Bl === null) {
          se === null && (se = Ce);
          break;
        }
        e && se && Bl.alternate === null && t(C, se), j = s(Bl, j, be), ze === null ? ue = Bl : ze.sibling = Bl, ze = Bl, se = Ce;
      }
      if (Me.done)
        return a(C, se), Te && Qa(C, be), ue;
      if (se === null) {
        for (; !Me.done; be++, Me = T.next())
          Me = G(C, Me.value, H), Me !== null && (j = s(Me, j, be), ze === null ? ue = Me : ze.sibling = Me, ze = Me);
        return Te && Qa(C, be), ue;
      }
      for (se = l(se); !Me.done; be++, Me = T.next())
        Me = L(se, C, be, Me.value, H), Me !== null && (e && Me.alternate !== null && se.delete(Me.key === null ? be : Me.key), j = s(Me, j, be), ze === null ? ue = Me : ze.sibling = Me, ze = Me);
      return e && se.forEach(function(bg) {
        return t(C, bg);
      }), Te && Qa(C, be), ue;
    }
    function Ye(C, j, T, H) {
      if (typeof T == "object" && T !== null && T.type === K && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case R:
            e: {
              for (var ue = T.key; j !== null; ) {
                if (j.key === ue) {
                  if (ue = T.type, ue === K) {
                    if (j.tag === 7) {
                      a(
                        C,
                        j.sibling
                      ), H = n(
                        j,
                        T.props.children
                      ), H.return = C, C = H;
                      break e;
                    }
                  } else if (j.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === q && Il(ue) === j.type) {
                    a(
                      C,
                      j.sibling
                    ), H = n(j, T.props), Di(H, T), H.return = C, C = H;
                    break e;
                  }
                  a(C, j);
                  break;
                } else t(C, j);
                j = j.sibling;
              }
              T.type === K ? (H = Kl(
                T.props.children,
                C.mode,
                H,
                T.key
              ), H.return = C, C = H) : (H = _s(
                T.type,
                T.key,
                T.props,
                null,
                C.mode,
                H
              ), Di(H, T), H.return = C, C = H);
            }
            return o(C);
          case Z:
            e: {
              for (ue = T.key; j !== null; ) {
                if (j.key === ue)
                  if (j.tag === 4 && j.stateNode.containerInfo === T.containerInfo && j.stateNode.implementation === T.implementation) {
                    a(
                      C,
                      j.sibling
                    ), H = n(j, T.children || []), H.return = C, C = H;
                    break e;
                  } else {
                    a(C, j);
                    break;
                  }
                else t(C, j);
                j = j.sibling;
              }
              H = bu(T, C.mode, H), H.return = C, C = H;
            }
            return o(C);
          case q:
            return T = Il(T), Ye(
              C,
              j,
              T,
              H
            );
        }
        if (je(T))
          return ie(
            C,
            j,
            T,
            H
          );
        if (F(T)) {
          if (ue = F(T), typeof ue != "function") throw Error(r(150));
          return T = ue.call(T), oe(
            C,
            j,
            T,
            H
          );
        }
        if (typeof T.then == "function")
          return Ye(
            C,
            j,
            Qs(T),
            H
          );
        if (T.$$typeof === V)
          return Ye(
            C,
            j,
            Hs(C, T),
            H
          );
        Vs(C, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, j !== null && j.tag === 6 ? (a(C, j.sibling), H = n(j, T), H.return = C, C = H) : (a(C, j), H = vu(T, C.mode, H), H.return = C, C = H), o(C)) : a(C, j);
    }
    return function(C, j, T, H) {
      try {
        Ai = 0;
        var ue = Ye(
          C,
          j,
          T,
          H
        );
        return Rn = null, ue;
      } catch (se) {
        if (se === Ln || se === Ys) throw se;
        var ze = Wt(29, se, null, C.mode);
        return ze.lanes = H, ze.return = C, ze;
      } finally {
      }
    };
  }
  var en = Nf(!0), zf = Nf(!1), pl = !1;
  function Mu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function gl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function yl(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Le & 2) !== 0) {
      var n = l.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = Os(e), mf(e, null, a), t;
    }
    return Rs(e, l, t, a), Os(e);
  }
  function Ci(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, hn(e, a);
    }
  }
  function Lu(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, s = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var o = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          s === null ? n = s = o : s = s.next = o, a = a.next;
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
  var Ru = !1;
  function wi() {
    if (Ru) {
      var e = Bn;
      if (e !== null) throw e;
    }
  }
  function Ti(e, t, a, l) {
    Ru = !1;
    var n = e.updateQueue;
    pl = !1;
    var s = n.firstBaseUpdate, o = n.lastBaseUpdate, m = n.shared.pending;
    if (m !== null) {
      n.shared.pending = null;
      var x = m, N = x.next;
      x.next = null, o === null ? s = N : o.next = N, o = x;
      var k = e.alternate;
      k !== null && (k = k.updateQueue, m = k.lastBaseUpdate, m !== o && (m === null ? k.firstBaseUpdate = N : m.next = N, k.lastBaseUpdate = x));
    }
    if (s !== null) {
      var G = n.baseState;
      o = 0, k = N = x = null, m = s;
      do {
        var z = m.lane & -536870913, L = z !== m.lane;
        if (L ? (De & z) === z : (l & z) === z) {
          z !== 0 && z === Mn && (Ru = !0), k !== null && (k = k.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          e: {
            var ie = e, oe = m;
            z = t;
            var Ye = a;
            switch (oe.tag) {
              case 1:
                if (ie = oe.payload, typeof ie == "function") {
                  G = ie.call(Ye, G, z);
                  break e;
                }
                G = ie;
                break e;
              case 3:
                ie.flags = ie.flags & -65537 | 128;
              case 0:
                if (ie = oe.payload, z = typeof ie == "function" ? ie.call(Ye, G, z) : ie, z == null) break e;
                G = A({}, G, z);
                break e;
              case 2:
                pl = !0;
            }
          }
          z = m.callback, z !== null && (e.flags |= 64, L && (e.flags |= 8192), L = n.callbacks, L === null ? n.callbacks = [z] : L.push(z));
        } else
          L = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, k === null ? (N = k = L, x = G) : k = k.next = L, o |= z;
        if (m = m.next, m === null) {
          if (m = n.shared.pending, m === null)
            break;
          L = m, m = L.next, L.next = null, n.lastBaseUpdate = L, n.shared.pending = null;
        }
      } while (!0);
      k === null && (x = G), n.baseState = x, n.firstBaseUpdate = N, n.lastBaseUpdate = k, s === null && (n.shared.lanes = 0), jl |= o, e.lanes = o, e.memoizedState = G;
    }
  }
  function Mf(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Bf(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Mf(a[e], t);
  }
  var On = S(null), Xs = S(0);
  function Lf(e, t) {
    e = el, J(Xs, e), J(On, t), el = e | t.baseLanes;
  }
  function Ou() {
    J(Xs, el), J(On, On.current);
  }
  function _u() {
    el = Xs.current, Y(On), Y(Xs);
  }
  var It = S(null), oa = null;
  function vl(e) {
    var t = e.alternate;
    J(lt, lt.current & 1), J(It, e), oa === null && (t === null || On.current !== null || t.memoizedState !== null) && (oa = e);
  }
  function ku(e) {
    J(lt, lt.current), J(It, e), oa === null && (oa = e);
  }
  function Rf(e) {
    e.tag === 22 ? (J(lt, lt.current), J(It, e), oa === null && (oa = e)) : bl();
  }
  function bl() {
    J(lt, lt.current), J(It, It.current);
  }
  function Pt(e) {
    Y(It), oa === e && (oa = null), Y(lt);
  }
  var lt = S(0);
  function Zs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Qr(a) || Vr(a)))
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
  var Za = 0, ve = null, He = null, ct = null, Ks = !1, _n = !1, tn = !1, $s = 0, Ni = 0, kn = null, rp = 0;
  function We() {
    throw Error(r(321));
  }
  function Uu(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Ft(e[a], t[a])) return !1;
    return !0;
  }
  function Hu(e, t, a, l, n, s) {
    return Za = s, ve = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, B.H = e === null || e.memoizedState === null ? yd : er, tn = !1, s = a(l, n), tn = !1, _n && (s = _f(
      t,
      a,
      l,
      n
    )), Of(e), s;
  }
  function Of(e) {
    B.H = Bi;
    var t = He !== null && He.next !== null;
    if (Za = 0, ct = He = ve = null, Ks = !1, Ni = 0, kn = null, t) throw Error(r(300));
    e === null || ut || (e = e.dependencies, e !== null && Us(e) && (ut = !0));
  }
  function _f(e, t, a, l) {
    ve = e;
    var n = 0;
    do {
      if (_n && (kn = null), Ni = 0, _n = !1, 25 <= n) throw Error(r(301));
      if (n += 1, ct = He = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      B.H = vd, s = t(a, l);
    } while (_n);
    return s;
  }
  function op() {
    var e = B.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? zi(t) : t, e = e.useState()[0], (He !== null ? He.memoizedState : null) !== e && (ve.flags |= 1024), t;
  }
  function qu() {
    var e = $s !== 0;
    return $s = 0, e;
  }
  function Yu(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Gu(e) {
    if (Ks) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ks = !1;
    }
    Za = 0, ct = He = ve = null, _n = !1, Ni = $s = 0, kn = null;
  }
  function kt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ct === null ? ve.memoizedState = ct = e : ct = ct.next = e, ct;
  }
  function nt() {
    if (He === null) {
      var e = ve.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = He.next;
    var t = ct === null ? ve.memoizedState : ct.next;
    if (t !== null)
      ct = t, He = e;
    else {
      if (e === null)
        throw ve.alternate === null ? Error(r(467)) : Error(r(310));
      He = e, e = {
        memoizedState: He.memoizedState,
        baseState: He.baseState,
        baseQueue: He.baseQueue,
        queue: He.queue,
        next: null
      }, ct === null ? ve.memoizedState = ct = e : ct = ct.next = e;
    }
    return ct;
  }
  function Js() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function zi(e) {
    var t = Ni;
    return Ni += 1, kn === null && (kn = []), e = Cf(kn, e, t), t = ve, (ct === null ? t.memoizedState : ct.next) === null && (t = t.alternate, B.H = t === null || t.memoizedState === null ? yd : er), e;
  }
  function Fs(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return zi(e);
      if (e.$$typeof === V) return St(e);
    }
    throw Error(r(438, String(e)));
  }
  function Qu(e) {
    var t = null, a = ve.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = ve.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Js(), ve.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = O;
    return t.index++, a;
  }
  function Ka(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ws(e) {
    var t = nt();
    return Vu(t, He, e);
  }
  function Vu(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue, s = l.pending;
    if (s !== null) {
      if (n !== null) {
        var o = n.next;
        n.next = s.next, s.next = o;
      }
      t.baseQueue = n = s, l.pending = null;
    }
    if (s = e.baseState, n === null) e.memoizedState = s;
    else {
      t = n.next;
      var m = o = null, x = null, N = t, k = !1;
      do {
        var G = N.lane & -536870913;
        if (G !== N.lane ? (De & G) === G : (Za & G) === G) {
          var z = N.revertLane;
          if (z === 0)
            x !== null && (x = x.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), G === Mn && (k = !0);
          else if ((Za & z) === z) {
            N = N.next, z === Mn && (k = !0);
            continue;
          } else
            G = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, x === null ? (m = x = G, o = s) : x = x.next = G, ve.lanes |= z, jl |= z;
          G = N.action, tn && a(s, G), s = N.hasEagerState ? N.eagerState : a(s, G);
        } else
          z = {
            lane: G,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, x === null ? (m = x = z, o = s) : x = x.next = z, ve.lanes |= G, jl |= G;
        N = N.next;
      } while (N !== null && N !== t);
      if (x === null ? o = s : x.next = m, !Ft(s, e.memoizedState) && (ut = !0, k && (a = Bn, a !== null)))
        throw a;
      e.memoizedState = s, e.baseState = o, e.baseQueue = x, l.lastRenderedState = s;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Xu(e) {
    var t = nt(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, n = a.pending, s = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var o = n = n.next;
      do
        s = e(s, o.action), o = o.next;
      while (o !== n);
      Ft(s, t.memoizedState) || (ut = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), a.lastRenderedState = s;
    }
    return [s, l];
  }
  function kf(e, t, a) {
    var l = ve, n = nt(), s = Te;
    if (s) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var o = !Ft(
      (He || n).memoizedState,
      a
    );
    if (o && (n.memoizedState = a, ut = !0), n = n.queue, $u(qf.bind(null, l, n, e), [
      e
    ]), n.getSnapshot !== t || o || ct !== null && ct.memoizedState.tag & 1) {
      if (l.flags |= 2048, Un(
        9,
        { destroy: void 0 },
        Hf.bind(
          null,
          l,
          n,
          a,
          t
        ),
        null
      ), Ge === null) throw Error(r(349));
      s || (Za & 127) !== 0 || Uf(l, t, a);
    }
    return a;
  }
  function Uf(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ve.updateQueue, t === null ? (t = Js(), ve.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Hf(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Yf(t) && Gf(e);
  }
  function qf(e, t, a) {
    return a(function() {
      Yf(t) && Gf(e);
    });
  }
  function Yf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Ft(e, a);
    } catch {
      return !0;
    }
  }
  function Gf(e) {
    var t = Zl(e, 2);
    t !== null && Kt(t, e, 2);
  }
  function Zu(e) {
    var t = kt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), tn) {
        Ea(!0);
        try {
          a();
        } finally {
          Ea(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ka,
      lastRenderedState: e
    }, t;
  }
  function Qf(e, t, a, l) {
    return e.baseState = a, Vu(
      e,
      He,
      typeof l == "function" ? l : Ka
    );
  }
  function fp(e, t, a, l, n) {
    if (ec(e)) throw Error(r(485));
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
        then: function(o) {
          s.listeners.push(o);
        }
      };
      B.T !== null ? a(!0) : s.isTransition = !1, l(s), a = t.pending, a === null ? (s.next = t.pending = s, Vf(t, s)) : (s.next = a.next, t.pending = a.next = s);
    }
  }
  function Vf(e, t) {
    var a = t.action, l = t.payload, n = e.state;
    if (t.isTransition) {
      var s = B.T, o = {};
      B.T = o;
      try {
        var m = a(n, l), x = B.S;
        x !== null && x(o, m), Xf(e, t, m);
      } catch (N) {
        Ku(e, t, N);
      } finally {
        s !== null && o.types !== null && (s.types = o.types), B.T = s;
      }
    } else
      try {
        s = a(n, l), Xf(e, t, s);
      } catch (N) {
        Ku(e, t, N);
      }
  }
  function Xf(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Zf(e, t, l);
      },
      function(l) {
        return Ku(e, t, l);
      }
    ) : Zf(e, t, a);
  }
  function Zf(e, t, a) {
    t.status = "fulfilled", t.value = a, Kf(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Vf(e, a)));
  }
  function Ku(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, Kf(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Kf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function $f(e, t) {
    return t;
  }
  function Jf(e, t) {
    if (Te) {
      var a = Ge.formState;
      if (a !== null) {
        e: {
          var l = ve;
          if (Te) {
            if (Ve) {
              t: {
                for (var n = Ve, s = ra; n.nodeType !== 8; ) {
                  if (!s) {
                    n = null;
                    break t;
                  }
                  if (n = fa(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                s = n.data, n = s === "F!" || s === "F" ? n : null;
              }
              if (n) {
                Ve = fa(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            ml(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = kt(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: $f,
      lastRenderedState: t
    }, a.queue = l, a = hd.bind(
      null,
      ve,
      l
    ), l.dispatch = a, l = Zu(!1), s = Pu.bind(
      null,
      ve,
      !1,
      l.queue
    ), l = kt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, a = fp.bind(
      null,
      ve,
      n,
      s,
      a
    ), n.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function Ff(e) {
    var t = nt();
    return Wf(t, He, e);
  }
  function Wf(e, t, a) {
    if (t = Vu(
      e,
      t,
      $f
    )[0], e = Ws(Ka)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = zi(t);
      } catch (o) {
        throw o === Ln ? Ys : o;
      }
    else l = t;
    t = nt();
    var n = t.queue, s = n.dispatch;
    return a !== t.memoizedState && (ve.flags |= 2048, Un(
      9,
      { destroy: void 0 },
      dp.bind(null, n, a),
      null
    )), [l, s, e];
  }
  function dp(e, t) {
    e.action = t;
  }
  function If(e) {
    var t = nt(), a = He;
    if (a !== null)
      return Wf(t, a, e);
    nt(), t = t.memoizedState, a = nt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Un(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ve.updateQueue, t === null && (t = Js(), ve.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Pf() {
    return nt().memoizedState;
  }
  function Is(e, t, a, l) {
    var n = kt();
    ve.flags |= e, n.memoizedState = Un(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Ps(e, t, a, l) {
    var n = nt();
    l = l === void 0 ? null : l;
    var s = n.memoizedState.inst;
    He !== null && l !== null && Uu(l, He.memoizedState.deps) ? n.memoizedState = Un(t, s, a, l) : (ve.flags |= e, n.memoizedState = Un(
      1 | t,
      s,
      a,
      l
    ));
  }
  function ed(e, t) {
    Is(8390656, 8, e, t);
  }
  function $u(e, t) {
    Ps(2048, 8, e, t);
  }
  function mp(e) {
    ve.flags |= 4;
    var t = ve.updateQueue;
    if (t === null)
      t = Js(), ve.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function td(e) {
    var t = nt().memoizedState;
    return mp({ ref: t, nextImpl: e }), function() {
      if ((Le & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ad(e, t) {
    return Ps(4, 2, e, t);
  }
  function ld(e, t) {
    return Ps(4, 4, e, t);
  }
  function nd(e, t) {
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
  function id(e, t, a) {
    a = a != null ? a.concat([e]) : null, Ps(4, 4, nd.bind(null, t, e), a);
  }
  function Ju() {
  }
  function sd(e, t) {
    var a = nt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Uu(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function cd(e, t) {
    var a = nt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Uu(t, l[1]))
      return l[0];
    if (l = e(), tn) {
      Ea(!0);
      try {
        e();
      } finally {
        Ea(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function Fu(e, t, a) {
    return a === void 0 || (Za & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = um(), ve.lanes |= e, jl |= e, a);
  }
  function ud(e, t, a, l) {
    return Ft(a, t) ? a : On.current !== null ? (e = Fu(e, a, l), Ft(e, t) || (ut = !0), e) : (Za & 42) === 0 || (Za & 1073741824) !== 0 && (De & 261930) === 0 ? (ut = !0, e.memoizedState = a) : (e = um(), ve.lanes |= e, jl |= e, t);
  }
  function rd(e, t, a, l, n) {
    var s = I.p;
    I.p = s !== 0 && 8 > s ? s : 8;
    var o = B.T, m = {};
    B.T = m, Pu(e, !1, t, a);
    try {
      var x = n(), N = B.S;
      if (N !== null && N(m, x), x !== null && typeof x == "object" && typeof x.then == "function") {
        var k = up(
          x,
          l
        );
        Mi(
          e,
          t,
          k,
          aa(e)
        );
      } else
        Mi(
          e,
          t,
          l,
          aa(e)
        );
    } catch (G) {
      Mi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: G },
        aa()
      );
    } finally {
      I.p = s, o !== null && m.types !== null && (o.types = m.types), B.T = o;
    }
  }
  function hp() {
  }
  function Wu(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var n = od(e).queue;
    rd(
      e,
      n,
      t,
      ce,
      a === null ? hp : function() {
        return fd(e), a(l);
      }
    );
  }
  function od(e) {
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
        lastRenderedReducer: Ka,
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
        lastRenderedReducer: Ka,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function fd(e) {
    var t = od(e);
    t.next === null && (t = e.alternate.memoizedState), Mi(
      e,
      t.next.queue,
      {},
      aa()
    );
  }
  function Iu() {
    return St($i);
  }
  function dd() {
    return nt().memoizedState;
  }
  function md() {
    return nt().memoizedState;
  }
  function pp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = aa();
          e = gl(a);
          var l = yl(t, e, a);
          l !== null && (Kt(l, t, a), Ci(l, t, a)), t = { cache: wu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function gp(e, t, a) {
    var l = aa();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ec(e) ? pd(t, a) : (a = gu(e, t, a, l), a !== null && (Kt(a, e, l), gd(a, t, l)));
  }
  function hd(e, t, a) {
    var l = aa();
    Mi(e, t, a, l);
  }
  function Mi(e, t, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ec(e)) pd(t, n);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var o = t.lastRenderedState, m = s(o, a);
          if (n.hasEagerState = !0, n.eagerState = m, Ft(m, o))
            return Rs(e, t, n, 0), Ge === null && Ls(), !1;
        } catch {
        } finally {
        }
      if (a = gu(e, t, n, l), a !== null)
        return Kt(a, e, l), gd(a, t, l), !0;
    }
    return !1;
  }
  function Pu(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Mr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ec(e)) {
      if (t) throw Error(r(479));
    } else
      t = gu(
        e,
        a,
        l,
        2
      ), t !== null && Kt(t, e, 2);
  }
  function ec(e) {
    var t = e.alternate;
    return e === ve || t !== null && t === ve;
  }
  function pd(e, t) {
    _n = Ks = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function gd(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, hn(e, a);
    }
  }
  var Bi = {
    readContext: St,
    use: Fs,
    useCallback: We,
    useContext: We,
    useEffect: We,
    useImperativeHandle: We,
    useLayoutEffect: We,
    useInsertionEffect: We,
    useMemo: We,
    useReducer: We,
    useRef: We,
    useState: We,
    useDebugValue: We,
    useDeferredValue: We,
    useTransition: We,
    useSyncExternalStore: We,
    useId: We,
    useHostTransitionStatus: We,
    useFormState: We,
    useActionState: We,
    useOptimistic: We,
    useMemoCache: We,
    useCacheRefresh: We
  };
  Bi.useEffectEvent = We;
  var yd = {
    readContext: St,
    use: Fs,
    useCallback: function(e, t) {
      return kt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: St,
    useEffect: ed,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Is(
        4194308,
        4,
        nd.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Is(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Is(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = kt();
      t = t === void 0 ? null : t;
      var l = e();
      if (tn) {
        Ea(!0);
        try {
          e();
        } finally {
          Ea(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = kt();
      if (a !== void 0) {
        var n = a(t);
        if (tn) {
          Ea(!0);
          try {
            a(t);
          } finally {
            Ea(!1);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = gp.bind(
        null,
        ve,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = kt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Zu(e);
      var t = e.queue, a = hd.bind(null, ve, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Ju,
    useDeferredValue: function(e, t) {
      var a = kt();
      return Fu(a, e, t);
    },
    useTransition: function() {
      var e = Zu(!1);
      return e = rd.bind(
        null,
        ve,
        e.queue,
        !0,
        !1
      ), kt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = ve, n = kt();
      if (Te) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), Ge === null)
          throw Error(r(349));
        (De & 127) !== 0 || Uf(l, t, a);
      }
      n.memoizedState = a;
      var s = { value: a, getSnapshot: t };
      return n.queue = s, ed(qf.bind(null, l, s, e), [
        e
      ]), l.flags |= 2048, Un(
        9,
        { destroy: void 0 },
        Hf.bind(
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
      var e = kt(), t = Ge.identifierPrefix;
      if (Te) {
        var a = za, l = Na;
        a = (l & ~(1 << 32 - tt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = $s++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = rp++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Iu,
    useFormState: Jf,
    useActionState: Jf,
    useOptimistic: function(e) {
      var t = kt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Pu.bind(
        null,
        ve,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Qu,
    useCacheRefresh: function() {
      return kt().memoizedState = pp.bind(
        null,
        ve
      );
    },
    useEffectEvent: function(e) {
      var t = kt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Le & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, er = {
    readContext: St,
    use: Fs,
    useCallback: sd,
    useContext: St,
    useEffect: $u,
    useImperativeHandle: id,
    useInsertionEffect: ad,
    useLayoutEffect: ld,
    useMemo: cd,
    useReducer: Ws,
    useRef: Pf,
    useState: function() {
      return Ws(Ka);
    },
    useDebugValue: Ju,
    useDeferredValue: function(e, t) {
      var a = nt();
      return ud(
        a,
        He.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ws(Ka)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : zi(e),
        t
      ];
    },
    useSyncExternalStore: kf,
    useId: dd,
    useHostTransitionStatus: Iu,
    useFormState: Ff,
    useActionState: Ff,
    useOptimistic: function(e, t) {
      var a = nt();
      return Qf(a, He, e, t);
    },
    useMemoCache: Qu,
    useCacheRefresh: md
  };
  er.useEffectEvent = td;
  var vd = {
    readContext: St,
    use: Fs,
    useCallback: sd,
    useContext: St,
    useEffect: $u,
    useImperativeHandle: id,
    useInsertionEffect: ad,
    useLayoutEffect: ld,
    useMemo: cd,
    useReducer: Xu,
    useRef: Pf,
    useState: function() {
      return Xu(Ka);
    },
    useDebugValue: Ju,
    useDeferredValue: function(e, t) {
      var a = nt();
      return He === null ? Fu(a, e, t) : ud(
        a,
        He.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Xu(Ka)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : zi(e),
        t
      ];
    },
    useSyncExternalStore: kf,
    useId: dd,
    useHostTransitionStatus: Iu,
    useFormState: If,
    useActionState: If,
    useOptimistic: function(e, t) {
      var a = nt();
      return He !== null ? Qf(a, He, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Qu,
    useCacheRefresh: md
  };
  vd.useEffectEvent = td;
  function tr(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : A({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var ar = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = aa(), n = gl(l);
      n.payload = t, a != null && (n.callback = a), t = yl(e, n, l), t !== null && (Kt(t, e, l), Ci(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = aa(), n = gl(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = yl(e, n, l), t !== null && (Kt(t, e, l), Ci(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = aa(), l = gl(a);
      l.tag = 2, t != null && (l.callback = t), t = yl(e, l, a), t !== null && (Kt(t, e, a), Ci(t, e, a));
    }
  };
  function bd(e, t, a, l, n, s, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, s, o) : t.prototype && t.prototype.isPureReactComponent ? !vi(a, l) || !vi(n, s) : !0;
  }
  function xd(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && ar.enqueueReplaceState(t, t.state, null);
  }
  function an(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = A({}, a));
      for (var n in e)
        a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function Sd(e) {
    Bs(e);
  }
  function jd(e) {
    console.error(e);
  }
  function Ed(e) {
    Bs(e);
  }
  function tc(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Ad(e, t, a) {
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
  function lr(e, t, a) {
    return a = gl(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      tc(e, t);
    }, a;
  }
  function Dd(e) {
    return e = gl(e), e.tag = 3, e;
  }
  function Cd(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var s = l.value;
      e.payload = function() {
        return n(s);
      }, e.callback = function() {
        Ad(t, a, l);
      };
    }
    var o = a.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
      Ad(t, a, l), typeof n != "function" && (El === null ? El = /* @__PURE__ */ new Set([this]) : El.add(this));
      var m = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function yp(e, t, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && zn(
        t,
        a,
        n,
        !0
      ), a = It.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return oa === null ? mc() : a.alternate === null && Ie === 0 && (Ie = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === Gs ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Tr(e, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === Gs ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Tr(e, l, n)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return Tr(e, l, n), mc(), !1;
    }
    if (Te)
      return t = It.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== ju && (e = Error(r(422), { cause: l }), Si(sa(e, a)))) : (l !== ju && (t = Error(r(423), {
        cause: l
      }), Si(
        sa(t, a)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = sa(l, a), n = lr(
        e.stateNode,
        l,
        n
      ), Lu(e, n), Ie !== 4 && (Ie = 2)), !1;
    var s = Error(r(520), { cause: l });
    if (s = sa(s, a), qi === null ? qi = [s] : qi.push(s), Ie !== 4 && (Ie = 2), t === null) return !0;
    l = sa(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = n & -n, a.lanes |= e, e = lr(a.stateNode, l, e), Lu(a, e), !1;
        case 1:
          if (t = a.type, s = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (El === null || !El.has(s))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = Dd(n), Cd(
              n,
              e,
              a,
              l
            ), Lu(a, n), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var nr = Error(r(461)), ut = !1;
  function jt(e, t, a, l) {
    t.child = e === null ? zf(t, null, a, l) : en(
      t,
      e.child,
      a,
      l
    );
  }
  function wd(e, t, a, l, n) {
    a = a.render;
    var s = t.ref;
    if ("ref" in l) {
      var o = {};
      for (var m in l)
        m !== "ref" && (o[m] = l[m]);
    } else o = l;
    return Fl(t), l = Hu(
      e,
      t,
      a,
      o,
      s,
      n
    ), m = qu(), e !== null && !ut ? (Yu(e, t, n), $a(e, t, n)) : (Te && m && xu(t), t.flags |= 1, jt(e, t, l, n), t.child);
  }
  function Td(e, t, a, l, n) {
    if (e === null) {
      var s = a.type;
      return typeof s == "function" && !yu(s) && s.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = s, Nd(
        e,
        t,
        s,
        l,
        n
      )) : (e = _s(
        a.type,
        null,
        l,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !dr(e, n)) {
      var o = s.memoizedProps;
      if (a = a.compare, a = a !== null ? a : vi, a(o, l) && e.ref === t.ref)
        return $a(e, t, n);
    }
    return t.flags |= 1, e = Ga(s, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Nd(e, t, a, l, n) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (vi(s, l) && e.ref === t.ref)
        if (ut = !1, t.pendingProps = l = s, dr(e, n))
          (e.flags & 131072) !== 0 && (ut = !0);
        else
          return t.lanes = e.lanes, $a(e, t, n);
    }
    return ir(
      e,
      t,
      a,
      l,
      n
    );
  }
  function zd(e, t, a, l) {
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
        return Md(
          e,
          t,
          s,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && qs(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Lf(t, s) : Ou(), Rf(t);
      else
        return l = t.lanes = 536870912, Md(
          e,
          t,
          s !== null ? s.baseLanes | a : a,
          a,
          l
        );
    } else
      s !== null ? (qs(t, s.cachePool), Lf(t, s), bl(), t.memoizedState = null) : (e !== null && qs(t, null), Ou(), bl());
    return jt(e, t, n, a), t.child;
  }
  function Li(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Md(e, t, a, l, n) {
    var s = Nu();
    return s = s === null ? null : { parent: st._currentValue, pool: s }, t.memoizedState = {
      baseLanes: a,
      cachePool: s
    }, e !== null && qs(t, null), Ou(), Rf(t), e !== null && zn(e, t, l, !0), t.childLanes = n, null;
  }
  function ac(e, t) {
    return t = nc(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Bd(e, t, a) {
    return en(t, e.child, null, a), e = ac(t, t.pendingProps), e.flags |= 2, Pt(t), t.memoizedState = null, e;
  }
  function vp(e, t, a) {
    var l = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Te) {
        if (l.mode === "hidden")
          return e = ac(t, l), t.lanes = 536870912, Li(null, e);
        if (ku(t), (e = Ve) ? (e = Vm(
          e,
          ra
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: fl !== null ? { id: Na, overflow: za } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = pf(e), a.return = t, t.child = a, xt = t, Ve = null)) : e = null, e === null) throw ml(t);
        return t.lanes = 536870912, null;
      }
      return ac(t, l);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (ku(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Bd(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ut || zn(e, t, a, !1), n = (a & e.childLanes) !== 0, ut || n) {
        if (l = Ge, l !== null && (o = ul(l, a), o !== 0 && o !== s.retryLane))
          throw s.retryLane = o, Zl(e, o), Kt(l, e, o), nr;
        mc(), t = Bd(
          e,
          t,
          a
        );
      } else
        e = s.treeContext, Ve = fa(o.nextSibling), xt = t, Te = !0, dl = null, ra = !1, e !== null && vf(t, e), t = ac(t, l), t.flags |= 4096;
      return t;
    }
    return e = Ga(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function lc(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function ir(e, t, a, l, n) {
    return Fl(t), a = Hu(
      e,
      t,
      a,
      l,
      void 0,
      n
    ), l = qu(), e !== null && !ut ? (Yu(e, t, n), $a(e, t, n)) : (Te && l && xu(t), t.flags |= 1, jt(e, t, a, n), t.child);
  }
  function Ld(e, t, a, l, n, s) {
    return Fl(t), t.updateQueue = null, a = _f(
      t,
      l,
      a,
      n
    ), Of(e), l = qu(), e !== null && !ut ? (Yu(e, t, s), $a(e, t, s)) : (Te && l && xu(t), t.flags |= 1, jt(e, t, a, s), t.child);
  }
  function Rd(e, t, a, l, n) {
    if (Fl(t), t.stateNode === null) {
      var s = Cn, o = a.contextType;
      typeof o == "object" && o !== null && (s = St(o)), s = new a(l, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = ar, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = l, s.state = t.memoizedState, s.refs = {}, Mu(t), o = a.contextType, s.context = typeof o == "object" && o !== null ? St(o) : Cn, s.state = t.memoizedState, o = a.getDerivedStateFromProps, typeof o == "function" && (tr(
        t,
        a,
        o,
        l
      ), s.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (o = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), o !== s.state && ar.enqueueReplaceState(s, s.state, null), Ti(t, l, s, n), wi(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      s = t.stateNode;
      var m = t.memoizedProps, x = an(a, m);
      s.props = x;
      var N = s.context, k = a.contextType;
      o = Cn, typeof k == "object" && k !== null && (o = St(k));
      var G = a.getDerivedStateFromProps;
      k = typeof G == "function" || typeof s.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, k || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m || N !== o) && xd(
        t,
        s,
        l,
        o
      ), pl = !1;
      var z = t.memoizedState;
      s.state = z, Ti(t, l, s, n), wi(), N = t.memoizedState, m || z !== N || pl ? (typeof G == "function" && (tr(
        t,
        a,
        G,
        l
      ), N = t.memoizedState), (x = pl || bd(
        t,
        a,
        x,
        l,
        z,
        N,
        o
      )) ? (k || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = N), s.props = l, s.state = N, s.context = o, l = x) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      s = t.stateNode, Bu(e, t), o = t.memoizedProps, k = an(a, o), s.props = k, G = t.pendingProps, z = s.context, N = a.contextType, x = Cn, typeof N == "object" && N !== null && (x = St(N)), m = a.getDerivedStateFromProps, (N = typeof m == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (o !== G || z !== x) && xd(
        t,
        s,
        l,
        x
      ), pl = !1, z = t.memoizedState, s.state = z, Ti(t, l, s, n), wi();
      var L = t.memoizedState;
      o !== G || z !== L || pl || e !== null && e.dependencies !== null && Us(e.dependencies) ? (typeof m == "function" && (tr(
        t,
        a,
        m,
        l
      ), L = t.memoizedState), (k = pl || bd(
        t,
        a,
        k,
        l,
        z,
        L,
        x
      ) || e !== null && e.dependencies !== null && Us(e.dependencies)) ? (N || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(l, L, x), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        l,
        L,
        x
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || o === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = L), s.props = l, s.state = L, s.context = x, l = k) : (typeof s.componentDidUpdate != "function" || o === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return s = l, lc(e, t), l = (t.flags & 128) !== 0, s || l ? (s = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && l ? (t.child = en(
      t,
      e.child,
      null,
      n
    ), t.child = en(
      t,
      null,
      a,
      n
    )) : jt(e, t, a, n), t.memoizedState = s.state, e = t.child) : e = $a(
      e,
      t,
      n
    ), e;
  }
  function Od(e, t, a, l) {
    return $l(), t.flags |= 256, jt(e, t, a, l), t.child;
  }
  var sr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function cr(e) {
    return { baseLanes: e, cachePool: Af() };
  }
  function ur(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= ta), e;
  }
  function _d(e, t, a) {
    var l = t.pendingProps, n = !1, s = (t.flags & 128) !== 0, o;
    if ((o = s) || (o = e !== null && e.memoizedState === null ? !1 : (lt.current & 2) !== 0), o && (n = !0, t.flags &= -129), o = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Te) {
        if (n ? vl(t) : bl(), (e = Ve) ? (e = Vm(
          e,
          ra
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: fl !== null ? { id: Na, overflow: za } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = pf(e), a.return = t, t.child = a, xt = t, Ve = null)) : e = null, e === null) throw ml(t);
        return Vr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var m = l.children;
      return l = l.fallback, n ? (bl(), n = t.mode, m = nc(
        { mode: "hidden", children: m },
        n
      ), l = Kl(
        l,
        n,
        a,
        null
      ), m.return = t, l.return = t, m.sibling = l, t.child = m, l = t.child, l.memoizedState = cr(a), l.childLanes = ur(
        e,
        o,
        a
      ), t.memoizedState = sr, Li(null, l)) : (vl(t), rr(t, m));
    }
    var x = e.memoizedState;
    if (x !== null && (m = x.dehydrated, m !== null)) {
      if (s)
        t.flags & 256 ? (vl(t), t.flags &= -257, t = or(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (bl(), t.child = e.child, t.flags |= 128, t = null) : (bl(), m = l.fallback, n = t.mode, l = nc(
          { mode: "visible", children: l.children },
          n
        ), m = Kl(
          m,
          n,
          a,
          null
        ), m.flags |= 2, l.return = t, m.return = t, l.sibling = m, t.child = l, en(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = cr(a), l.childLanes = ur(
          e,
          o,
          a
        ), t.memoizedState = sr, t = Li(null, l));
      else if (vl(t), Vr(m)) {
        if (o = m.nextSibling && m.nextSibling.dataset, o) var N = o.dgst;
        o = N, l = Error(r(419)), l.stack = "", l.digest = o, Si({ value: l, source: null, stack: null }), t = or(
          e,
          t,
          a
        );
      } else if (ut || zn(e, t, a, !1), o = (a & e.childLanes) !== 0, ut || o) {
        if (o = Ge, o !== null && (l = ul(o, a), l !== 0 && l !== x.retryLane))
          throw x.retryLane = l, Zl(e, l), Kt(o, e, l), nr;
        Qr(m) || mc(), t = or(
          e,
          t,
          a
        );
      } else
        Qr(m) ? (t.flags |= 192, t.child = e.child, t = null) : (e = x.treeContext, Ve = fa(
          m.nextSibling
        ), xt = t, Te = !0, dl = null, ra = !1, e !== null && vf(t, e), t = rr(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (bl(), m = l.fallback, n = t.mode, x = e.child, N = x.sibling, l = Ga(x, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = x.subtreeFlags & 65011712, N !== null ? m = Ga(
      N,
      m
    ) : (m = Kl(
      m,
      n,
      a,
      null
    ), m.flags |= 2), m.return = t, l.return = t, l.sibling = m, t.child = l, Li(null, l), l = t.child, m = e.child.memoizedState, m === null ? m = cr(a) : (n = m.cachePool, n !== null ? (x = st._currentValue, n = n.parent !== x ? { parent: x, pool: x } : n) : n = Af(), m = {
      baseLanes: m.baseLanes | a,
      cachePool: n
    }), l.memoizedState = m, l.childLanes = ur(
      e,
      o,
      a
    ), t.memoizedState = sr, Li(e.child, l)) : (vl(t), a = e.child, e = a.sibling, a = Ga(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function rr(e, t) {
    return t = nc(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function nc(e, t) {
    return e = Wt(22, e, null, t), e.lanes = 0, e;
  }
  function or(e, t, a) {
    return en(t, e.child, null, a), e = rr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function kd(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Du(e.return, t, a);
  }
  function fr(e, t, a, l, n, s) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: s
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = l, o.tail = a, o.tailMode = n, o.treeForkCount = s);
  }
  function Ud(e, t, a) {
    var l = t.pendingProps, n = l.revealOrder, s = l.tail;
    l = l.children;
    var o = lt.current, m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, J(lt, o), jt(e, t, l, a), l = Te ? xi : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && kd(e, a, t);
        else if (e.tag === 19)
          kd(e, a, t);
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
          e = a.alternate, e !== null && Zs(e) === null && (n = a), a = a.sibling;
        a = n, a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), fr(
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
          if (e = n.alternate, e !== null && Zs(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = a, a = n, n = e;
        }
        fr(
          t,
          !0,
          a,
          null,
          s,
          l
        );
        break;
      case "together":
        fr(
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
  function $a(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), jl |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (zn(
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
  function dr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Us(e)));
  }
  function bp(e, t, a) {
    switch (t.tag) {
      case 3:
        Ue(t, t.stateNode.containerInfo), hl(t, st, e.memoizedState.cache), $l();
        break;
      case 27:
      case 5:
        Dt(t);
        break;
      case 4:
        Ue(t, t.stateNode.containerInfo);
        break;
      case 10:
        hl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ku(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (vl(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? _d(e, t, a) : (vl(t), e = $a(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        vl(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (zn(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), n) {
          if (l)
            return Ud(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), J(lt, lt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, zd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        hl(t, st, e.memoizedState.cache);
    }
    return $a(e, t, a);
  }
  function Hd(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ut = !0;
      else {
        if (!dr(e, a) && (t.flags & 128) === 0)
          return ut = !1, bp(
            e,
            t,
            a
          );
        ut = (e.flags & 131072) !== 0;
      }
    else
      ut = !1, Te && (t.flags & 1048576) !== 0 && yf(t, xi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Il(t.elementType), t.type = e, typeof e == "function")
            yu(e) ? (l = an(e, l), t.tag = 1, t = Rd(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = ir(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === te) {
                t.tag = 11, t = wd(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === W) {
                t.tag = 14, t = Td(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = fe(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return ir(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, n = an(
          l,
          t.pendingProps
        ), Rd(
          e,
          t,
          l,
          n,
          a
        );
      case 3:
        e: {
          if (Ue(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var s = t.memoizedState;
          n = s.element, Bu(e, t), Ti(t, l, null, a);
          var o = t.memoizedState;
          if (l = o.cache, hl(t, st, l), l !== s.cache && Cu(
            t,
            [st],
            a,
            !0
          ), wi(), l = o.element, s.isDehydrated)
            if (s = {
              element: l,
              isDehydrated: !1,
              cache: o.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Od(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== n) {
              n = sa(
                Error(r(424)),
                t
              ), Si(n), t = Od(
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
              for (Ve = fa(e.firstChild), xt = t, Te = !0, dl = null, ra = !0, a = zf(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if ($l(), l === n) {
              t = $a(
                e,
                t,
                a
              );
              break e;
            }
            jt(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return lc(e, t), e === null ? (a = Fm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Te || (a = t.type, e = t.pendingProps, l = xc(
          ye.current
        ).createElement(a), l[ft] = t, l[Nt] = e, Et(l, a, e), at(l), t.stateNode = l) : t.memoizedState = Fm(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Dt(t), e === null && Te && (l = t.stateNode = Km(
          t.type,
          t.pendingProps,
          ye.current
        ), xt = t, ra = !0, n = Ve, wl(t.type) ? (Xr = n, Ve = fa(l.firstChild)) : Ve = n), jt(
          e,
          t,
          t.pendingProps.children,
          a
        ), lc(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Te && ((n = l = Ve) && (l = Jp(
          l,
          t.type,
          t.pendingProps,
          ra
        ), l !== null ? (t.stateNode = l, xt = t, Ve = fa(l.firstChild), ra = !1, n = !0) : n = !1), n || ml(t)), Dt(t), n = t.type, s = t.pendingProps, o = e !== null ? e.memoizedProps : null, l = s.children, qr(n, s) ? l = null : o !== null && qr(n, o) && (t.flags |= 32), t.memoizedState !== null && (n = Hu(
          e,
          t,
          op,
          null,
          null,
          a
        ), $i._currentValue = n), lc(e, t), jt(e, t, l, a), t.child;
      case 6:
        return e === null && Te && ((e = a = Ve) && (a = Fp(
          a,
          t.pendingProps,
          ra
        ), a !== null ? (t.stateNode = a, xt = t, Ve = null, e = !0) : e = !1), e || ml(t)), null;
      case 13:
        return _d(e, t, a);
      case 4:
        return Ue(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = en(
          t,
          null,
          l,
          a
        ) : jt(e, t, l, a), t.child;
      case 11:
        return wd(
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
        return l = t.pendingProps, hl(t, t.type, l.value), jt(e, t, l.children, a), t.child;
      case 9:
        return n = t.type._context, l = t.pendingProps.children, Fl(t), n = St(n), l = l(n), t.flags |= 1, jt(e, t, l, a), t.child;
      case 14:
        return Td(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Nd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Ud(e, t, a);
      case 31:
        return vp(e, t, a);
      case 22:
        return zd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Fl(t), l = St(st), e === null ? (n = Nu(), n === null && (n = Ge, s = wu(), n.pooledCache = s, s.refCount++, s !== null && (n.pooledCacheLanes |= a), n = s), t.memoizedState = { parent: l, cache: n }, Mu(t), hl(t, st, n)) : ((e.lanes & a) !== 0 && (Bu(e, t), Ti(t, null, null, a), wi()), n = e.memoizedState, s = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), hl(t, st, l)) : (l = s.cache, hl(t, st, l), l !== n.cache && Cu(
          t,
          [st],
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
    throw Error(r(156, t.tag));
  }
  function Ja(e) {
    e.flags |= 4;
  }
  function mr(e, t, a, l, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (dm()) e.flags |= 8192;
        else
          throw Pl = Gs, zu;
    } else e.flags &= -16777217;
  }
  function qd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !th(t))
      if (dm()) e.flags |= 8192;
      else
        throw Pl = Gs, zu;
  }
  function ic(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ci() : 536870912, e.lanes |= t, Gn |= t);
  }
  function Ri(e, t) {
    if (!Te)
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
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 65011712, l |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function xp(e, t, a) {
    var l = t.pendingProps;
    switch (Su(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xe(t), null;
      case 1:
        return Xe(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Xa(st), Ze(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Nn(t) ? Ja(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Eu())), Xe(t), null;
      case 26:
        var n = t.type, s = t.memoizedState;
        return e === null ? (Ja(t), s !== null ? (Xe(t), qd(t, s)) : (Xe(t), mr(
          t,
          n,
          null,
          l,
          a
        ))) : s ? s !== e.memoizedState ? (Ja(t), Xe(t), qd(t, s)) : (Xe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ja(t), Xe(t), mr(
          t,
          n,
          e,
          l,
          a
        )), null;
      case 27:
        if (cl(t), a = ye.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Ja(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Xe(t), null;
          }
          e = le.current, Nn(t) ? bf(t) : (e = Km(n, l, a), t.stateNode = e, Ja(t));
        }
        return Xe(t), null;
      case 5:
        if (cl(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Ja(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Xe(t), null;
          }
          if (s = le.current, Nn(t))
            bf(t);
          else {
            var o = xc(
              ye.current
            );
            switch (s) {
              case 1:
                s = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                s = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    s = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    s = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    s = o.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof l.is == "string" ? o.createElement("select", {
                      is: l.is
                    }) : o.createElement("select"), l.multiple ? s.multiple = !0 : l.size && (s.size = l.size);
                    break;
                  default:
                    s = typeof l.is == "string" ? o.createElement(n, { is: l.is }) : o.createElement(n);
                }
            }
            s[ft] = t, s[Nt] = l;
            e: for (o = t.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                s.appendChild(o.stateNode);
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
            t.stateNode = s;
            e: switch (Et(s, n, l), n) {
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
        return Xe(t), mr(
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
          if (e = ye.current, Nn(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, n = xt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[ft] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || _m(e.nodeValue, a)), e || ml(t, !0);
          } else
            e = xc(e).createTextNode(
              l
            ), e[ft] = t, t.stateNode = e;
        }
        return Xe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Nn(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ft] = t;
            } else
              $l(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), e = !1;
          } else
            a = Eu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Pt(t), t) : (Pt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Xe(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Nn(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ft] = t;
            } else
              $l(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), n = !1;
          } else
            n = Eu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Pt(t), t) : (Pt(t), null);
        }
        return Pt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), s = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (s = l.memoizedState.cachePool.pool), s !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), ic(t, t.updateQueue), Xe(t), null);
      case 4:
        return Ze(), e === null && Or(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return Xa(t.type), Xe(t), null;
      case 19:
        if (Y(lt), l = t.memoizedState, l === null) return Xe(t), null;
        if (n = (t.flags & 128) !== 0, s = l.rendering, s === null)
          if (n) Ri(l, !1);
          else {
            if (Ie !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Zs(e), s !== null) {
                  for (t.flags |= 128, Ri(l, !1), e = s.updateQueue, t.updateQueue = e, ic(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    hf(a, e), a = a.sibling;
                  return J(
                    lt,
                    lt.current & 1 | 2
                  ), Te && Qa(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Rt() > oc && (t.flags |= 128, n = !0, Ri(l, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Zs(s), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, ic(t, e), Ri(l, !0), l.tail === null && l.tailMode === "hidden" && !s.alternate && !Te)
                return Xe(t), null;
            } else
              2 * Rt() - l.renderingStartTime > oc && a !== 536870912 && (t.flags |= 128, n = !0, Ri(l, !1), t.lanes = 4194304);
          l.isBackwards ? (s.sibling = t.child, t.child = s) : (e = l.last, e !== null ? e.sibling = s : t.child = s, l.last = s);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Rt(), e.sibling = null, a = lt.current, J(
          lt,
          n ? a & 1 | 2 : a & 1
        ), Te && Qa(t, l.treeForkCount), e) : (Xe(t), null);
      case 22:
      case 23:
        return Pt(t), _u(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), a = t.updateQueue, a !== null && ic(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Y(Wl), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Xa(st), Xe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(r(156, t.tag));
  }
  function Sp(e, t) {
    switch (Su(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xa(st), Ze(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return cl(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Pt(t), t.alternate === null)
            throw Error(r(340));
          $l();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Pt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          $l();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Y(lt), null;
      case 4:
        return Ze(), null;
      case 10:
        return Xa(t.type), null;
      case 22:
      case 23:
        return Pt(t), _u(), e !== null && Y(Wl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Xa(st), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Yd(e, t) {
    switch (Su(t), t.tag) {
      case 3:
        Xa(st), Ze();
        break;
      case 26:
      case 27:
      case 5:
        cl(t);
        break;
      case 4:
        Ze();
        break;
      case 31:
        t.memoizedState !== null && Pt(t);
        break;
      case 13:
        Pt(t);
        break;
      case 19:
        Y(lt);
        break;
      case 10:
        Xa(t.type);
        break;
      case 22:
      case 23:
        Pt(t), _u(), e !== null && Y(Wl);
        break;
      case 24:
        Xa(st);
    }
  }
  function Oi(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var s = a.create, o = a.inst;
            l = s(), o.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (m) {
      ke(t, t.return, m);
    }
  }
  function xl(e, t, a) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var s = n.next;
        l = s;
        do {
          if ((l.tag & e) === e) {
            var o = l.inst, m = o.destroy;
            if (m !== void 0) {
              o.destroy = void 0, n = t;
              var x = a, N = m;
              try {
                N();
              } catch (k) {
                ke(
                  n,
                  x,
                  k
                );
              }
            }
          }
          l = l.next;
        } while (l !== s);
      }
    } catch (k) {
      ke(t, t.return, k);
    }
  }
  function Gd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Bf(t, a);
      } catch (l) {
        ke(e, e.return, l);
      }
    }
  }
  function Qd(e, t, a) {
    a.props = an(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      ke(e, t, l);
    }
  }
  function _i(e, t) {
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
      ke(e, t, n);
    }
  }
  function Ma(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          ke(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          ke(e, t, n);
        }
      else a.current = null;
  }
  function Vd(e) {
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
      ke(e, e.return, n);
    }
  }
  function hr(e, t, a) {
    try {
      var l = e.stateNode;
      Qp(l, e.type, a, t), l[Nt] = t;
    } catch (n) {
      ke(e, e.return, n);
    }
  }
  function Xd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && wl(e.type) || e.tag === 4;
  }
  function pr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Xd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && wl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gr(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = qa));
    else if (l !== 4 && (l === 27 && wl(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (gr(e, t, a), e = e.sibling; e !== null; )
        gr(e, t, a), e = e.sibling;
  }
  function sc(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && wl(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (sc(e, t, a), e = e.sibling; e !== null; )
        sc(e, t, a), e = e.sibling;
  }
  function Zd(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      Et(t, l, a), t[ft] = e, t[Nt] = a;
    } catch (s) {
      ke(e, e.return, s);
    }
  }
  var Fa = !1, rt = !1, yr = !1, Kd = typeof WeakSet == "function" ? WeakSet : Set, bt = null;
  function jp(e, t) {
    if (e = e.containerInfo, Ur = wc, e = nf(e), ou(e)) {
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
            var o = 0, m = -1, x = -1, N = 0, k = 0, G = e, z = null;
            t: for (; ; ) {
              for (var L; G !== a || n !== 0 && G.nodeType !== 3 || (m = o + n), G !== s || l !== 0 && G.nodeType !== 3 || (x = o + l), G.nodeType === 3 && (o += G.nodeValue.length), (L = G.firstChild) !== null; )
                z = G, G = L;
              for (; ; ) {
                if (G === e) break t;
                if (z === a && ++N === n && (m = o), z === s && ++k === l && (x = o), (L = G.nextSibling) !== null) break;
                G = z, z = G.parentNode;
              }
              G = L;
            }
            a = m === -1 || x === -1 ? null : { start: m, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Hr = { focusedElem: e, selectionRange: a }, wc = !1, bt = t; bt !== null; )
      if (t = bt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, bt = e;
      else
        for (; bt !== null; ) {
          switch (t = bt, s = t.alternate, e = t.flags, t.tag) {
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
                  var ie = an(
                    a.type,
                    n
                  );
                  e = l.getSnapshotBeforeUpdate(
                    ie,
                    s
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (oe) {
                  ke(
                    a,
                    a.return,
                    oe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  Gr(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Gr(e);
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
            e.return = t.return, bt = e;
            break;
          }
          bt = t.return;
        }
  }
  function $d(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ia(e, a), l & 4 && Oi(5, a);
        break;
      case 1:
        if (Ia(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (o) {
              ke(a, a.return, o);
            }
          else {
            var n = an(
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
            } catch (o) {
              ke(
                a,
                a.return,
                o
              );
            }
          }
        l & 64 && Gd(a), l & 512 && _i(a, a.return);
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
            Bf(e, t);
          } catch (o) {
            ke(a, a.return, o);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Zd(a);
      case 26:
      case 5:
        Ia(e, a), t === null && l & 4 && Vd(a), l & 512 && _i(a, a.return);
        break;
      case 12:
        Ia(e, a);
        break;
      case 31:
        Ia(e, a), l & 4 && Wd(e, a);
        break;
      case 13:
        Ia(e, a), l & 4 && Id(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Mp.bind(
          null,
          a
        ), Wp(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Fa, !l) {
          t = t !== null && t.memoizedState !== null || rt, n = Fa;
          var s = rt;
          Fa = l, (rt = t) && !s ? Pa(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Ia(e, a), Fa = n, rt = s;
        }
        break;
      case 30:
        break;
      default:
        Ia(e, a);
    }
  }
  function Jd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Jd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && oi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Qt = !1;
  function Wa(e, t, a) {
    for (a = a.child; a !== null; )
      Fd(e, t, a), a = a.sibling;
  }
  function Fd(e, t, a) {
    if (Ct && typeof Ct.onCommitFiberUnmount == "function")
      try {
        Ct.onCommitFiberUnmount(ka, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        rt || Ma(a, t), Wa(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        rt || Ma(a, t);
        var l = Ke, n = Qt;
        wl(a.type) && (Ke = a.stateNode, Qt = !1), Wa(
          e,
          t,
          a
        ), Xi(a.stateNode), Ke = l, Qt = n;
        break;
      case 5:
        rt || Ma(a, t);
      case 6:
        if (l = Ke, n = Qt, Ke = null, Wa(
          e,
          t,
          a
        ), Ke = l, Qt = n, Ke !== null)
          if (Qt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(a.stateNode);
            } catch (s) {
              ke(
                a,
                t,
                s
              );
            }
          else
            try {
              Ke.removeChild(a.stateNode);
            } catch (s) {
              ke(
                a,
                t,
                s
              );
            }
        break;
      case 18:
        Ke !== null && (Qt ? (e = Ke, Gm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Fn(e)) : Gm(Ke, a.stateNode));
        break;
      case 4:
        l = Ke, n = Qt, Ke = a.stateNode.containerInfo, Qt = !0, Wa(
          e,
          t,
          a
        ), Ke = l, Qt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        xl(2, a, t), rt || xl(4, a, t), Wa(
          e,
          t,
          a
        );
        break;
      case 1:
        rt || (Ma(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Qd(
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
        rt = (l = rt) || a.memoizedState !== null, Wa(
          e,
          t,
          a
        ), rt = l;
        break;
      default:
        Wa(
          e,
          t,
          a
        );
    }
  }
  function Wd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Fn(e);
      } catch (a) {
        ke(t, t.return, a);
      }
    }
  }
  function Id(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Fn(e);
      } catch (a) {
        ke(t, t.return, a);
      }
  }
  function Ep(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Kd()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Kd()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function cc(e, t) {
    var a = Ep(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = Bp.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function Vt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l], s = e, o = t, m = o;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (wl(m.type)) {
                Ke = m.stateNode, Qt = !1;
                break e;
              }
              break;
            case 5:
              Ke = m.stateNode, Qt = !1;
              break e;
            case 3:
            case 4:
              Ke = m.stateNode.containerInfo, Qt = !0;
              break e;
          }
          m = m.return;
        }
        if (Ke === null) throw Error(r(160));
        Fd(s, o, n), Ke = null, Qt = !1, s = n.alternate, s !== null && (s.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Pd(t, e), t = t.sibling;
  }
  var va = null;
  function Pd(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Vt(t, e), Xt(e), l & 4 && (xl(3, e, e.return), Oi(3, e), xl(5, e, e.return));
        break;
      case 1:
        Vt(t, e), Xt(e), l & 512 && (rt || a === null || Ma(a, a.return)), l & 64 && Fa && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var n = va;
        if (Vt(t, e), Xt(e), l & 512 && (rt || a === null || Ma(a, a.return)), l & 4) {
          var s = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (l) {
                    case "title":
                      s = n.getElementsByTagName("title")[0], (!s || s[Yl] || s[ft] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = n.createElement(l), n.head.insertBefore(
                        s,
                        n.querySelector("head > title")
                      )), Et(s, l, a), s[ft] = e, at(s), l = s;
                      break e;
                    case "link":
                      var o = Pm(
                        "link",
                        "href",
                        n
                      ).get(l + (a.href || ""));
                      if (o) {
                        for (var m = 0; m < o.length; m++)
                          if (s = o[m], s.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && s.getAttribute("rel") === (a.rel == null ? null : a.rel) && s.getAttribute("title") === (a.title == null ? null : a.title) && s.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            o.splice(m, 1);
                            break t;
                          }
                      }
                      s = n.createElement(l), Et(s, l, a), n.head.appendChild(s);
                      break;
                    case "meta":
                      if (o = Pm(
                        "meta",
                        "content",
                        n
                      ).get(l + (a.content || ""))) {
                        for (m = 0; m < o.length; m++)
                          if (s = o[m], s.getAttribute("content") === (a.content == null ? null : "" + a.content) && s.getAttribute("name") === (a.name == null ? null : a.name) && s.getAttribute("property") === (a.property == null ? null : a.property) && s.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && s.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            o.splice(m, 1);
                            break t;
                          }
                      }
                      s = n.createElement(l), Et(s, l, a), n.head.appendChild(s);
                      break;
                    default:
                      throw Error(r(468, l));
                  }
                  s[ft] = e, at(s), l = s;
                }
                e.stateNode = l;
              } else
                eh(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Im(
                n,
                l,
                e.memoizedProps
              );
          else
            s !== l ? (s === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : s.count--, l === null ? eh(
              n,
              e.type,
              e.stateNode
            ) : Im(
              n,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && hr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Vt(t, e), Xt(e), l & 512 && (rt || a === null || Ma(a, a.return)), a !== null && l & 4 && hr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Vt(t, e), Xt(e), l & 512 && (rt || a === null || Ma(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            bn(n, "");
          } catch (ie) {
            ke(e, e.return, ie);
          }
        }
        l & 4 && e.stateNode != null && (n = e.memoizedProps, hr(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), l & 1024 && (yr = !0);
        break;
      case 6:
        if (Vt(t, e), Xt(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (ie) {
            ke(e, e.return, ie);
          }
        }
        break;
      case 3:
        if (Ec = null, n = va, va = Sc(t.containerInfo), Vt(t, e), va = n, Xt(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Fn(t.containerInfo);
          } catch (ie) {
            ke(e, e.return, ie);
          }
        yr && (yr = !1, em(e));
        break;
      case 4:
        l = va, va = Sc(
          e.stateNode.containerInfo
        ), Vt(t, e), Xt(e), va = l;
        break;
      case 12:
        Vt(t, e), Xt(e);
        break;
      case 31:
        Vt(t, e), Xt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, cc(e, l)));
        break;
      case 13:
        Vt(t, e), Xt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (rc = Rt()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, cc(e, l)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var x = a !== null && a.memoizedState !== null, N = Fa, k = rt;
        if (Fa = N || n, rt = k || x, Vt(t, e), rt = k, Fa = N, Xt(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (a === null || x || Fa || rt || ln(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                x = a = t;
                try {
                  if (s = x.stateNode, n)
                    o = s.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
                  else {
                    m = x.stateNode;
                    var G = x.memoizedProps.style, z = G != null && G.hasOwnProperty("display") ? G.display : null;
                    m.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (ie) {
                  ke(x, x.return, ie);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                x = t;
                try {
                  x.stateNode.nodeValue = n ? "" : x.memoizedProps;
                } catch (ie) {
                  ke(x, x.return, ie);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                x = t;
                try {
                  var L = x.stateNode;
                  n ? Qm(L, !0) : Qm(x.stateNode, !1);
                } catch (ie) {
                  ke(x, x.return, ie);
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
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, cc(e, a))));
        break;
      case 19:
        Vt(t, e), Xt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, cc(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Vt(t, e), Xt(e);
    }
  }
  function Xt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Xd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var n = a.stateNode, s = pr(e);
            sc(e, s, n);
            break;
          case 5:
            var o = a.stateNode;
            a.flags & 32 && (bn(o, ""), a.flags &= -33);
            var m = pr(e);
            sc(e, m, o);
            break;
          case 3:
          case 4:
            var x = a.stateNode.containerInfo, N = pr(e);
            gr(
              e,
              N,
              x
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (k) {
        ke(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function em(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        em(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Ia(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        $d(e, t.alternate, t), t = t.sibling;
  }
  function ln(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          xl(4, t, t.return), ln(t);
          break;
        case 1:
          Ma(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Qd(
            t,
            t.return,
            a
          ), ln(t);
          break;
        case 27:
          Xi(t.stateNode);
        case 26:
        case 5:
          Ma(t, t.return), ln(t);
          break;
        case 22:
          t.memoizedState === null && ln(t);
          break;
        case 30:
          ln(t);
          break;
        default:
          ln(t);
      }
      e = e.sibling;
    }
  }
  function Pa(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, n = e, s = t, o = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Pa(
            n,
            s,
            a
          ), Oi(4, s);
          break;
        case 1:
          if (Pa(
            n,
            s,
            a
          ), l = s, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (N) {
              ke(l, l.return, N);
            }
          if (l = s, n = l.updateQueue, n !== null) {
            var m = l.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  Mf(x[n], m);
            } catch (N) {
              ke(l, l.return, N);
            }
          }
          a && o & 64 && Gd(s), _i(s, s.return);
          break;
        case 27:
          Zd(s);
        case 26:
        case 5:
          Pa(
            n,
            s,
            a
          ), a && l === null && o & 4 && Vd(s), _i(s, s.return);
          break;
        case 12:
          Pa(
            n,
            s,
            a
          );
          break;
        case 31:
          Pa(
            n,
            s,
            a
          ), a && o & 4 && Wd(n, s);
          break;
        case 13:
          Pa(
            n,
            s,
            a
          ), a && o & 4 && Id(n, s);
          break;
        case 22:
          s.memoizedState === null && Pa(
            n,
            s,
            a
          ), _i(s, s.return);
          break;
        case 30:
          break;
        default:
          Pa(
            n,
            s,
            a
          );
      }
      t = t.sibling;
    }
  }
  function vr(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && ji(a));
  }
  function br(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ji(e));
  }
  function ba(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        tm(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function tm(e, t, a, l) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ba(
          e,
          t,
          a,
          l
        ), n & 2048 && Oi(9, t);
        break;
      case 1:
        ba(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        ba(
          e,
          t,
          a,
          l
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ji(e)));
        break;
      case 12:
        if (n & 2048) {
          ba(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var s = t.memoizedProps, o = s.id, m = s.onPostCommit;
            typeof m == "function" && m(
              o,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (x) {
            ke(t, t.return, x);
          }
        } else
          ba(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        ba(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        ba(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, o = t.alternate, t.memoizedState !== null ? s._visibility & 2 ? ba(
          e,
          t,
          a,
          l
        ) : ki(e, t) : s._visibility & 2 ? ba(
          e,
          t,
          a,
          l
        ) : (s._visibility |= 2, Hn(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && vr(o, t);
        break;
      case 24:
        ba(
          e,
          t,
          a,
          l
        ), n & 2048 && br(t.alternate, t);
        break;
      default:
        ba(
          e,
          t,
          a,
          l
        );
    }
  }
  function Hn(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, o = t, m = a, x = l, N = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Hn(
            s,
            o,
            m,
            x,
            n
          ), Oi(8, o);
          break;
        case 23:
          break;
        case 22:
          var k = o.stateNode;
          o.memoizedState !== null ? k._visibility & 2 ? Hn(
            s,
            o,
            m,
            x,
            n
          ) : ki(
            s,
            o
          ) : (k._visibility |= 2, Hn(
            s,
            o,
            m,
            x,
            n
          )), n && N & 2048 && vr(
            o.alternate,
            o
          );
          break;
        case 24:
          Hn(
            s,
            o,
            m,
            x,
            n
          ), n && N & 2048 && br(o.alternate, o);
          break;
        default:
          Hn(
            s,
            o,
            m,
            x,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ki(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            ki(a, l), n & 2048 && vr(
              l.alternate,
              l
            );
            break;
          case 24:
            ki(a, l), n & 2048 && br(l.alternate, l);
            break;
          default:
            ki(a, l);
        }
        t = t.sibling;
      }
  }
  var Ui = 8192;
  function qn(e, t, a) {
    if (e.subtreeFlags & Ui)
      for (e = e.child; e !== null; )
        am(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function am(e, t, a) {
    switch (e.tag) {
      case 26:
        qn(
          e,
          t,
          a
        ), e.flags & Ui && e.memoizedState !== null && rg(
          a,
          va,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        qn(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = va;
        va = Sc(e.stateNode.containerInfo), qn(
          e,
          t,
          a
        ), va = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Ui, Ui = 16777216, qn(
          e,
          t,
          a
        ), Ui = l) : qn(
          e,
          t,
          a
        ));
        break;
      default:
        qn(
          e,
          t,
          a
        );
    }
  }
  function lm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Hi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, im(
            l,
            e
          );
        }
      lm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        nm(e), e = e.sibling;
  }
  function nm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Hi(e), e.flags & 2048 && xl(9, e, e.return);
        break;
      case 3:
        Hi(e);
        break;
      case 12:
        Hi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, uc(e)) : Hi(e);
        break;
      default:
        Hi(e);
    }
  }
  function uc(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, im(
            l,
            e
          );
        }
      lm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          xl(8, t, t.return), uc(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, uc(t));
          break;
        default:
          uc(t);
      }
      e = e.sibling;
    }
  }
  function im(e, t) {
    for (; bt !== null; ) {
      var a = bt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          xl(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          ji(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, bt = l;
      else
        e: for (a = e; bt !== null; ) {
          l = bt;
          var n = l.sibling, s = l.return;
          if (Jd(l), l === a) {
            bt = null;
            break e;
          }
          if (n !== null) {
            n.return = s, bt = n;
            break e;
          }
          bt = s;
        }
    }
  }
  var Ap = {
    getCacheForType: function(e) {
      var t = St(st), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return St(st).controller.signal;
    }
  }, Dp = typeof WeakMap == "function" ? WeakMap : Map, Le = 0, Ge = null, Ee = null, De = 0, _e = 0, ea = null, Sl = !1, Yn = !1, xr = !1, el = 0, Ie = 0, jl = 0, nn = 0, Sr = 0, ta = 0, Gn = 0, qi = null, Zt = null, jr = !1, rc = 0, sm = 0, oc = 1 / 0, fc = null, El = null, mt = 0, Al = null, Qn = null, tl = 0, Er = 0, Ar = null, cm = null, Yi = 0, Dr = null;
  function aa() {
    return (Le & 2) !== 0 && De !== 0 ? De & -De : B.T !== null ? Mr() : ui();
  }
  function um() {
    if (ta === 0)
      if ((De & 536870912) === 0 || Te) {
        var e = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), ta = e;
      } else ta = 536870912;
    return e = It.current, e !== null && (e.flags |= 32), ta;
  }
  function Kt(e, t, a) {
    (e === Ge && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null) && (Vn(e, 0), Dl(
      e,
      De,
      ta,
      !1
    )), Oe(e, a), ((Le & 2) === 0 || e !== Ge) && (e === Ge && ((Le & 2) === 0 && (nn |= a), Ie === 4 && Dl(
      e,
      De,
      ta,
      !1
    )), Ba(e));
  }
  function rm(e, t, a) {
    if ((Le & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Da(e, t), n = l ? Tp(e, t) : wr(e, t, !0), s = l;
    do {
      if (n === 0) {
        Yn && !l && Dl(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, s && !Cp(a)) {
          n = wr(e, t, !1), s = !1;
          continue;
        }
        if (n === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var o = 0;
          else
            o = e.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            t = o;
            e: {
              var m = e;
              n = qi;
              var x = m.current.memoizedState.isDehydrated;
              if (x && (Vn(m, o).flags |= 256), o = wr(
                m,
                o,
                !1
              ), o !== 2) {
                if (xr && !x) {
                  m.errorRecoveryDisabledLanes |= s, nn |= s, n = 4;
                  break e;
                }
                s = Zt, Zt = n, s !== null && (Zt === null ? Zt = s : Zt.push.apply(
                  Zt,
                  s
                ));
              }
              n = o;
            }
            if (s = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Vn(e, 0), Dl(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, s = n, s) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Dl(
                l,
                t,
                ta,
                !Sl
              );
              break e;
            case 2:
              Zt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (n = rc + 300 - Rt(), 10 < n)) {
            if (Dl(
              l,
              t,
              ta,
              !Sl
            ), vt(l, 0, !0) !== 0) break e;
            tl = t, l.timeoutHandle = qm(
              om.bind(
                null,
                l,
                a,
                Zt,
                fc,
                jr,
                t,
                ta,
                nn,
                Gn,
                Sl,
                s,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          om(
            l,
            a,
            Zt,
            fc,
            jr,
            t,
            ta,
            nn,
            Gn,
            Sl,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ba(e);
  }
  function om(e, t, a, l, n, s, o, m, x, N, k, G, z, L) {
    if (e.timeoutHandle = -1, G = t.subtreeFlags, G & 8192 || (G & 16785408) === 16785408) {
      G = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: qa
      }, am(
        t,
        s,
        G
      );
      var ie = (s & 62914560) === s ? rc - Rt() : (s & 4194048) === s ? sm - Rt() : 0;
      if (ie = og(
        G,
        ie
      ), ie !== null) {
        tl = s, e.cancelPendingCommit = ie(
          vm.bind(
            null,
            e,
            t,
            s,
            a,
            l,
            n,
            o,
            m,
            x,
            k,
            G,
            null,
            z,
            L
          )
        ), Dl(e, s, o, !N);
        return;
      }
    }
    vm(
      e,
      t,
      s,
      a,
      l,
      n,
      o,
      m,
      x
    );
  }
  function Cp(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], s = n.getSnapshot;
          n = n.value;
          try {
            if (!Ft(s(), n)) return !1;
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
  function Dl(e, t, a, l) {
    t &= ~Sr, t &= ~nn, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var s = 31 - tt(n), o = 1 << s;
      l[s] = -1, n &= ~o;
    }
    a !== 0 && wt(e, a, t);
  }
  function dc() {
    return (Le & 6) === 0 ? (Gi(0), !1) : !0;
  }
  function Cr() {
    if (Ee !== null) {
      if (_e === 0)
        var e = Ee.return;
      else
        e = Ee, Va = Jl = null, Gu(e), Rn = null, Ai = 0, e = Ee;
      for (; e !== null; )
        Yd(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function Vn(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, Zp(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), tl = 0, Cr(), Ge = e, Ee = a = Ga(e.current, null), De = t, _e = 0, ea = null, Sl = !1, Yn = Da(e, t), xr = !1, Gn = ta = Sr = nn = jl = Ie = 0, Zt = qi = null, jr = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var n = 31 - tt(l), s = 1 << n;
        t |= e[n], l &= ~s;
      }
    return el = t, Ls(), a;
  }
  function fm(e, t) {
    ve = null, B.H = Bi, t === Ln || t === Ys ? (t = wf(), _e = 3) : t === zu ? (t = wf(), _e = 4) : _e = t === nr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ea = t, Ee === null && (Ie = 1, tc(
      e,
      sa(t, e.current)
    ));
  }
  function dm() {
    var e = It.current;
    return e === null ? !0 : (De & 4194048) === De ? oa === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === oa : !1;
  }
  function mm() {
    var e = B.H;
    return B.H = Bi, e === null ? Bi : e;
  }
  function hm() {
    var e = B.A;
    return B.A = Ap, e;
  }
  function mc() {
    Ie = 4, Sl || (De & 4194048) !== De && It.current !== null || (Yn = !0), (jl & 134217727) === 0 && (nn & 134217727) === 0 || Ge === null || Dl(
      Ge,
      De,
      ta,
      !1
    );
  }
  function wr(e, t, a) {
    var l = Le;
    Le |= 2;
    var n = mm(), s = hm();
    (Ge !== e || De !== t) && (fc = null, Vn(e, t)), t = !1;
    var o = Ie;
    e: do
      try {
        if (_e !== 0 && Ee !== null) {
          var m = Ee, x = ea;
          switch (_e) {
            case 8:
              Cr(), o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              It.current === null && (t = !0);
              var N = _e;
              if (_e = 0, ea = null, Xn(e, m, x, N), a && Yn) {
                o = 0;
                break e;
              }
              break;
            default:
              N = _e, _e = 0, ea = null, Xn(e, m, x, N);
          }
        }
        wp(), o = Ie;
        break;
      } catch (k) {
        fm(e, k);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Va = Jl = null, Le = l, B.H = n, B.A = s, Ee === null && (Ge = null, De = 0, Ls()), o;
  }
  function wp() {
    for (; Ee !== null; ) pm(Ee);
  }
  function Tp(e, t) {
    var a = Le;
    Le |= 2;
    var l = mm(), n = hm();
    Ge !== e || De !== t ? (fc = null, oc = Rt() + 500, Vn(e, t)) : Yn = Da(
      e,
      t
    );
    e: do
      try {
        if (_e !== 0 && Ee !== null) {
          t = Ee;
          var s = ea;
          t: switch (_e) {
            case 1:
              _e = 0, ea = null, Xn(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Df(s)) {
                _e = 0, ea = null, gm(t);
                break;
              }
              t = function() {
                _e !== 2 && _e !== 9 || Ge !== e || (_e = 7), Ba(e);
              }, s.then(t, t);
              break e;
            case 3:
              _e = 7;
              break e;
            case 4:
              _e = 5;
              break e;
            case 7:
              Df(s) ? (_e = 0, ea = null, gm(t)) : (_e = 0, ea = null, Xn(e, t, s, 7));
              break;
            case 5:
              var o = null;
              switch (Ee.tag) {
                case 26:
                  o = Ee.memoizedState;
                case 5:
                case 27:
                  var m = Ee;
                  if (o ? th(o) : m.stateNode.complete) {
                    _e = 0, ea = null;
                    var x = m.sibling;
                    if (x !== null) Ee = x;
                    else {
                      var N = m.return;
                      N !== null ? (Ee = N, hc(N)) : Ee = null;
                    }
                    break t;
                  }
              }
              _e = 0, ea = null, Xn(e, t, s, 5);
              break;
            case 6:
              _e = 0, ea = null, Xn(e, t, s, 6);
              break;
            case 8:
              Cr(), Ie = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Np();
        break;
      } catch (k) {
        fm(e, k);
      }
    while (!0);
    return Va = Jl = null, B.H = l, B.A = n, Le = a, Ee !== null ? 0 : (Ge = null, De = 0, Ls(), Ie);
  }
  function Np() {
    for (; Ee !== null && !_a(); )
      pm(Ee);
  }
  function pm(e) {
    var t = Hd(e.alternate, e, el);
    e.memoizedProps = e.pendingProps, t === null ? hc(e) : Ee = t;
  }
  function gm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ld(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = Ld(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        Gu(t);
      default:
        Yd(a, t), t = Ee = hf(t, el), t = Hd(a, t, el);
    }
    e.memoizedProps = e.pendingProps, t === null ? hc(e) : Ee = t;
  }
  function Xn(e, t, a, l) {
    Va = Jl = null, Gu(t), Rn = null, Ai = 0;
    var n = t.return;
    try {
      if (yp(
        e,
        n,
        t,
        a,
        De
      )) {
        Ie = 1, tc(
          e,
          sa(a, e.current)
        ), Ee = null;
        return;
      }
    } catch (s) {
      if (n !== null) throw Ee = n, s;
      Ie = 1, tc(
        e,
        sa(a, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Te || l === 1 ? e = !0 : Yn || (De & 536870912) !== 0 ? e = !1 : (Sl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = It.current, l !== null && l.tag === 13 && (l.flags |= 16384))), ym(t, e)) : hc(t);
  }
  function hc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ym(
          t,
          Sl
        );
        return;
      }
      e = t.return;
      var a = xp(
        t.alternate,
        t,
        el
      );
      if (a !== null) {
        Ee = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function ym(e, t) {
    do {
      var a = Sp(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ee = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = a;
    } while (e !== null);
    Ie = 6, Ee = null;
  }
  function vm(e, t, a, l, n, s, o, m, x) {
    e.cancelPendingCommit = null;
    do
      pc();
    while (mt !== 0);
    if ((Le & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      if (s = t.lanes | t.childLanes, s |= pu, Zc(
        e,
        a,
        s,
        o,
        m,
        x
      ), e === Ge && (Ee = Ge = null, De = 0), Qn = t, Al = e, tl = a, Er = s, Ar = n, cm = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Lp(Hl, function() {
        return Em(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = B.T, B.T = null, n = I.p, I.p = 2, o = Le, Le |= 4;
        try {
          jp(e, t, a);
        } finally {
          Le = o, I.p = n, B.T = l;
        }
      }
      mt = 1, bm(), xm(), Sm();
    }
  }
  function bm() {
    if (mt === 1) {
      mt = 0;
      var e = Al, t = Qn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = B.T, B.T = null;
        var l = I.p;
        I.p = 2;
        var n = Le;
        Le |= 4;
        try {
          Pd(t, e);
          var s = Hr, o = nf(e.containerInfo), m = s.focusedElem, x = s.selectionRange;
          if (o !== m && m && m.ownerDocument && lf(
            m.ownerDocument.documentElement,
            m
          )) {
            if (x !== null && ou(m)) {
              var N = x.start, k = x.end;
              if (k === void 0 && (k = N), "selectionStart" in m)
                m.selectionStart = N, m.selectionEnd = Math.min(
                  k,
                  m.value.length
                );
              else {
                var G = m.ownerDocument || document, z = G && G.defaultView || window;
                if (z.getSelection) {
                  var L = z.getSelection(), ie = m.textContent.length, oe = Math.min(x.start, ie), Ye = x.end === void 0 ? oe : Math.min(x.end, ie);
                  !L.extend && oe > Ye && (o = Ye, Ye = oe, oe = o);
                  var C = af(
                    m,
                    oe
                  ), j = af(
                    m,
                    Ye
                  );
                  if (C && j && (L.rangeCount !== 1 || L.anchorNode !== C.node || L.anchorOffset !== C.offset || L.focusNode !== j.node || L.focusOffset !== j.offset)) {
                    var T = G.createRange();
                    T.setStart(C.node, C.offset), L.removeAllRanges(), oe > Ye ? (L.addRange(T), L.extend(j.node, j.offset)) : (T.setEnd(j.node, j.offset), L.addRange(T));
                  }
                }
              }
            }
            for (G = [], L = m; L = L.parentNode; )
              L.nodeType === 1 && G.push({
                element: L,
                left: L.scrollLeft,
                top: L.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < G.length; m++) {
              var H = G[m];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          wc = !!Ur, Hr = Ur = null;
        } finally {
          Le = n, I.p = l, B.T = a;
        }
      }
      e.current = t, mt = 2;
    }
  }
  function xm() {
    if (mt === 2) {
      mt = 0;
      var e = Al, t = Qn, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = B.T, B.T = null;
        var l = I.p;
        I.p = 2;
        var n = Le;
        Le |= 4;
        try {
          $d(e, t.alternate, t);
        } finally {
          Le = n, I.p = l, B.T = a;
        }
      }
      mt = 3;
    }
  }
  function Sm() {
    if (mt === 4 || mt === 3) {
      mt = 0, hs();
      var e = Al, t = Qn, a = tl, l = cm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? mt = 5 : (mt = 0, Qn = Al = null, jm(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (El = null), gn(a), t = t.stateNode, Ct && typeof Ct.onCommitFiberRoot == "function")
        try {
          Ct.onCommitFiberRoot(
            ka,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = B.T, n = I.p, I.p = 2, B.T = null;
        try {
          for (var s = e.onRecoverableError, o = 0; o < l.length; o++) {
            var m = l[o];
            s(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          B.T = t, I.p = n;
        }
      }
      (tl & 3) !== 0 && pc(), Ba(e), n = e.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? e === Dr ? Yi++ : (Yi = 0, Dr = e) : Yi = 0, Gi(0);
    }
  }
  function jm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ji(t)));
  }
  function pc() {
    return bm(), xm(), Sm(), Em();
  }
  function Em() {
    if (mt !== 5) return !1;
    var e = Al, t = Er;
    Er = 0;
    var a = gn(tl), l = B.T, n = I.p;
    try {
      I.p = 32 > a ? 32 : a, B.T = null, a = Ar, Ar = null;
      var s = Al, o = tl;
      if (mt = 0, Qn = Al = null, tl = 0, (Le & 6) !== 0) throw Error(r(331));
      var m = Le;
      if (Le |= 4, nm(s.current), tm(
        s,
        s.current,
        o,
        a
      ), Le = m, Gi(0, !1), Ct && typeof Ct.onPostCommitFiberRoot == "function")
        try {
          Ct.onPostCommitFiberRoot(ka, s);
        } catch {
        }
      return !0;
    } finally {
      I.p = n, B.T = l, jm(e, t);
    }
  }
  function Am(e, t, a) {
    t = sa(a, t), t = lr(e.stateNode, t, 2), e = yl(e, t, 2), e !== null && (Oe(e, 2), Ba(e));
  }
  function ke(e, t, a) {
    if (e.tag === 3)
      Am(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Am(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (El === null || !El.has(l))) {
            e = sa(a, e), a = Dd(2), l = yl(t, a, 2), l !== null && (Cd(
              a,
              l,
              t,
              e
            ), Oe(l, 2), Ba(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Tr(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Dp();
      var n = /* @__PURE__ */ new Set();
      l.set(t, n);
    } else
      n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
    n.has(a) || (xr = !0, n.add(a), e = zp.bind(null, e, t, a), t.then(e, e));
  }
  function zp(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ge === e && (De & a) === a && (Ie === 4 || Ie === 3 && (De & 62914560) === De && 300 > Rt() - rc ? (Le & 2) === 0 && Vn(e, 0) : Sr |= a, Gn === De && (Gn = 0)), Ba(e);
  }
  function Dm(e, t) {
    t === 0 && (t = ci()), e = Zl(e, t), e !== null && (Oe(e, t), Ba(e));
  }
  function Mp(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Dm(e, a);
  }
  function Bp(e, t) {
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
        throw Error(r(314));
    }
    l !== null && l.delete(t), Dm(e, a);
  }
  function Lp(e, t) {
    return ii(e, t);
  }
  var gc = null, Zn = null, Nr = !1, yc = !1, zr = !1, Cl = 0;
  function Ba(e) {
    e !== Zn && e.next === null && (Zn === null ? gc = Zn = e : Zn = Zn.next = e), yc = !0, Nr || (Nr = !0, Op());
  }
  function Gi(e, t) {
    if (!zr && yc) {
      zr = !0;
      do
        for (var a = !1, l = gc; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var s = 0;
            else {
              var o = l.suspendedLanes, m = l.pingedLanes;
              s = (1 << 31 - tt(42 | e) + 1) - 1, s &= n & ~(o & ~m), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (a = !0, Nm(l, s));
          } else
            s = De, s = vt(
              l,
              l === Ge ? s : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (s & 3) === 0 || Da(l, s) || (a = !0, Nm(l, s));
          l = l.next;
        }
      while (a);
      zr = !1;
    }
  }
  function Rp() {
    Cm();
  }
  function Cm() {
    yc = Nr = !1;
    var e = 0;
    Cl !== 0 && Xp() && (e = Cl);
    for (var t = Rt(), a = null, l = gc; l !== null; ) {
      var n = l.next, s = wm(l, t);
      s === 0 ? (l.next = null, a === null ? gc = n : a.next = n, n === null && (Zn = a)) : (a = l, (e !== 0 || (s & 3) !== 0) && (yc = !0)), l = n;
    }
    mt !== 0 && mt !== 5 || Gi(e), Cl !== 0 && (Cl = 0);
  }
  function wm(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var o = 31 - tt(s), m = 1 << o, x = n[o];
      x === -1 ? ((m & a) === 0 || (m & l) !== 0) && (n[o] = si(m, t)) : x <= t && (e.expiredLanes |= m), s &= ~m;
    }
    if (t = Ge, a = De, a = vt(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && ma(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Da(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && ma(l), gn(a)) {
        case 2:
        case 8:
          a = gs;
          break;
        case 32:
          a = Hl;
          break;
        case 268435456:
          a = vs;
          break;
        default:
          a = Hl;
      }
      return l = Tm.bind(null, e), a = ii(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && ma(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Tm(e, t) {
    if (mt !== 0 && mt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (pc() && e.callbackNode !== a)
      return null;
    var l = De;
    return l = vt(
      e,
      e === Ge ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (rm(e, l, t), wm(e, Rt()), e.callbackNode != null && e.callbackNode === a ? Tm.bind(null, e) : null);
  }
  function Nm(e, t) {
    if (pc()) return null;
    rm(e, t, !0);
  }
  function Op() {
    Kp(function() {
      (Le & 6) !== 0 ? ii(
        fn,
        Rp
      ) : Cm();
    });
  }
  function Mr() {
    if (Cl === 0) {
      var e = Mn;
      e === 0 && (e = Aa, Aa <<= 1, (Aa & 261888) === 0 && (Aa = 256)), Cl = e;
    }
    return Cl;
  }
  function zm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ds("" + e);
  }
  function Mm(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function _p(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var s = zm(
        (n[Nt] || null).action
      ), o = l.submitter;
      o && (t = (t = o[Nt] || null) ? zm(t.formAction) : o.getAttribute("formAction"), t !== null && (s = t, o = null));
      var m = new Ns(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Cl !== 0) {
                  var x = o ? Mm(n, o) : new FormData(n);
                  Wu(
                    a,
                    {
                      pending: !0,
                      data: x,
                      method: n.method,
                      action: s
                    },
                    null,
                    x
                  );
                }
              } else
                typeof s == "function" && (m.preventDefault(), x = o ? Mm(n, o) : new FormData(n), Wu(
                  a,
                  {
                    pending: !0,
                    data: x,
                    method: n.method,
                    action: s
                  },
                  s,
                  x
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Br = 0; Br < hu.length; Br++) {
    var Lr = hu[Br], kp = Lr.toLowerCase(), Up = Lr[0].toUpperCase() + Lr.slice(1);
    ya(
      kp,
      "on" + Up
    );
  }
  ya(uf, "onAnimationEnd"), ya(rf, "onAnimationIteration"), ya(of, "onAnimationStart"), ya("dblclick", "onDoubleClick"), ya("focusin", "onFocus"), ya("focusout", "onBlur"), ya(ep, "onTransitionRun"), ya(tp, "onTransitionStart"), ya(ap, "onTransitionCancel"), ya(ff, "onTransitionEnd"), Ha("onMouseEnter", ["mouseout", "mouseover"]), Ha("onMouseLeave", ["mouseout", "mouseover"]), Ha("onPointerEnter", ["pointerout", "pointerover"]), Ha("onPointerLeave", ["pointerout", "pointerover"]), Ua(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ua(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ua("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ua(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ua(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ua(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Qi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Hp = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qi)
  );
  function Bm(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], n = l.event;
      l = l.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var o = l.length - 1; 0 <= o; o--) {
            var m = l[o], x = m.instance, N = m.currentTarget;
            if (m = m.listener, x !== s && n.isPropagationStopped())
              break e;
            s = m, n.currentTarget = N;
            try {
              s(n);
            } catch (k) {
              Bs(k);
            }
            n.currentTarget = null, s = x;
          }
        else
          for (o = 0; o < l.length; o++) {
            if (m = l[o], x = m.instance, N = m.currentTarget, m = m.listener, x !== s && n.isPropagationStopped())
              break e;
            s = m, n.currentTarget = N;
            try {
              s(n);
            } catch (k) {
              Bs(k);
            }
            n.currentTarget = null, s = x;
          }
      }
    }
  }
  function Ae(e, t) {
    var a = t[ri];
    a === void 0 && (a = t[ri] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (Lm(t, e, 2, !1), a.add(l));
  }
  function Rr(e, t, a) {
    var l = 0;
    t && (l |= 4), Lm(
      a,
      e,
      l,
      t
    );
  }
  var vc = "_reactListening" + Math.random().toString(36).slice(2);
  function Or(e) {
    if (!e[vc]) {
      e[vc] = !0, js.forEach(function(a) {
        a !== "selectionchange" && (Hp.has(a) || Rr(a, !1, e), Rr(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vc] || (t[vc] = !0, Rr("selectionchange", !1, t));
    }
  }
  function Lm(e, t, a, l) {
    switch (uh(t)) {
      case 2:
        var n = mg;
        break;
      case 8:
        n = hg;
        break;
      default:
        n = Fr;
    }
    a = n.bind(
      null,
      t,
      a,
      e
    ), n = void 0, !tu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, a, !0) : n !== void 0 ? e.addEventListener(t, a, {
      passive: n
    }) : e.addEventListener(t, a, !1);
  }
  function _r(e, t, a, l, n) {
    var s = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var o = l.tag;
        if (o === 3 || o === 4) {
          var m = l.stateNode.containerInfo;
          if (m === n) break;
          if (o === 4)
            for (o = l.return; o !== null; ) {
              var x = o.tag;
              if ((x === 3 || x === 4) && o.stateNode.containerInfo === n)
                return;
              o = o.return;
            }
          for (; m !== null; ) {
            if (o = pa(m), o === null) return;
            if (x = o.tag, x === 5 || x === 6 || x === 26 || x === 27) {
              l = s = o;
              continue e;
            }
            m = m.parentNode;
          }
        }
        l = l.return;
      }
    ko(function() {
      var N = s, k = Pc(a), G = [];
      e: {
        var z = df.get(e);
        if (z !== void 0) {
          var L = Ns, ie = e;
          switch (e) {
            case "keypress":
              if (ws(a) === 0) break e;
            case "keydown":
            case "keyup":
              L = B0;
              break;
            case "focusin":
              ie = "focus", L = iu;
              break;
            case "focusout":
              ie = "blur", L = iu;
              break;
            case "beforeblur":
            case "afterblur":
              L = iu;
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
              L = qo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              L = x0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              L = O0;
              break;
            case uf:
            case rf:
            case of:
              L = E0;
              break;
            case ff:
              L = k0;
              break;
            case "scroll":
            case "scrollend":
              L = v0;
              break;
            case "wheel":
              L = H0;
              break;
            case "copy":
            case "cut":
            case "paste":
              L = D0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              L = Go;
              break;
            case "toggle":
            case "beforetoggle":
              L = Y0;
          }
          var oe = (t & 4) !== 0, Ye = !oe && (e === "scroll" || e === "scrollend"), C = oe ? z !== null ? z + "Capture" : null : z;
          oe = [];
          for (var j = N, T; j !== null; ) {
            var H = j;
            if (T = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || T === null || C === null || (H = fi(j, C), H != null && oe.push(
              Vi(j, H, T)
            )), Ye) break;
            j = j.return;
          }
          0 < oe.length && (z = new L(
            z,
            ie,
            null,
            a,
            k
          ), G.push({ event: z, listeners: oe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (z = e === "mouseover" || e === "pointerover", L = e === "mouseout" || e === "pointerout", z && a !== Ic && (ie = a.relatedTarget || a.fromElement) && (pa(ie) || ie[ha]))
            break e;
          if ((L || z) && (z = k.window === k ? k : (z = k.ownerDocument) ? z.defaultView || z.parentWindow : window, L ? (ie = a.relatedTarget || a.toElement, L = N, ie = ie ? pa(ie) : null, ie !== null && (Ye = h(ie), oe = ie.tag, ie !== Ye || oe !== 5 && oe !== 27 && oe !== 6) && (ie = null)) : (L = null, ie = N), L !== ie)) {
            if (oe = qo, H = "onMouseLeave", C = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (oe = Go, H = "onPointerLeave", C = "onPointerEnter", j = "pointer"), Ye = L == null ? z : wa(L), T = ie == null ? z : wa(ie), z = new oe(
              H,
              j + "leave",
              L,
              a,
              k
            ), z.target = Ye, z.relatedTarget = T, H = null, pa(k) === N && (oe = new oe(
              C,
              j + "enter",
              ie,
              a,
              k
            ), oe.target = T, oe.relatedTarget = Ye, H = oe), Ye = H, L && ie)
              t: {
                for (oe = qp, C = L, j = ie, T = 0, H = C; H; H = oe(H))
                  T++;
                H = 0;
                for (var ue = j; ue; ue = oe(ue))
                  H++;
                for (; 0 < T - H; )
                  C = oe(C), T--;
                for (; 0 < H - T; )
                  j = oe(j), H--;
                for (; T--; ) {
                  if (C === j || j !== null && C === j.alternate) {
                    oe = C;
                    break t;
                  }
                  C = oe(C), j = oe(j);
                }
                oe = null;
              }
            else oe = null;
            L !== null && Rm(
              G,
              z,
              L,
              oe,
              !1
            ), ie !== null && Ye !== null && Rm(
              G,
              Ye,
              ie,
              oe,
              !0
            );
          }
        }
        e: {
          if (z = N ? wa(N) : window, L = z.nodeName && z.nodeName.toLowerCase(), L === "select" || L === "input" && z.type === "file")
            var ze = Fo;
          else if ($o(z))
            if (Wo)
              ze = W0;
            else {
              ze = J0;
              var se = $0;
            }
          else
            L = z.nodeName, !L || L.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? N && Wc(N.elementType) && (ze = Fo) : ze = F0;
          if (ze && (ze = ze(e, N))) {
            Jo(
              G,
              ze,
              a,
              k
            );
            break e;
          }
          se && se(e, z, N), e === "focusout" && N && z.type === "number" && N.memoizedProps.value != null && Fc(z, "number", z.value);
        }
        switch (se = N ? wa(N) : window, e) {
          case "focusin":
            ($o(se) || se.contentEditable === "true") && (En = se, fu = N, bi = null);
            break;
          case "focusout":
            bi = fu = En = null;
            break;
          case "mousedown":
            du = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            du = !1, sf(G, a, k);
            break;
          case "selectionchange":
            if (P0) break;
          case "keydown":
          case "keyup":
            sf(G, a, k);
        }
        var be;
        if (cu)
          e: {
            switch (e) {
              case "compositionstart":
                var Ce = "onCompositionStart";
                break e;
              case "compositionend":
                Ce = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ce = "onCompositionUpdate";
                break e;
            }
            Ce = void 0;
          }
        else
          jn ? Zo(e, a) && (Ce = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Qo && a.locale !== "ko" && (jn || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && jn && (be = Uo()) : (ol = k, au = "value" in ol ? ol.value : ol.textContent, jn = !0)), se = bc(N, Ce), 0 < se.length && (Ce = new Yo(
          Ce,
          e,
          null,
          a,
          k
        ), G.push({ event: Ce, listeners: se }), be ? Ce.data = be : (be = Ko(a), be !== null && (Ce.data = be)))), (be = Q0 ? V0(e, a) : X0(e, a)) && (Ce = bc(N, "onBeforeInput"), 0 < Ce.length && (se = new Yo(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          k
        ), G.push({
          event: se,
          listeners: Ce
        }), se.data = be)), _p(
          G,
          e,
          N,
          a,
          k
        );
      }
      Bm(G, t);
    });
  }
  function Vi(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function bc(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var n = e, s = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || s === null || (n = fi(e, a), n != null && l.unshift(
        Vi(e, n, s)
      ), n = fi(e, t), n != null && l.push(
        Vi(e, n, s)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function qp(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Rm(e, t, a, l, n) {
    for (var s = t._reactName, o = []; a !== null && a !== l; ) {
      var m = a, x = m.alternate, N = m.stateNode;
      if (m = m.tag, x !== null && x === l) break;
      m !== 5 && m !== 26 && m !== 27 || N === null || (x = N, n ? (N = fi(a, s), N != null && o.unshift(
        Vi(a, N, x)
      )) : n || (N = fi(a, s), N != null && o.push(
        Vi(a, N, x)
      ))), a = a.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var Yp = /\r\n?/g, Gp = /\u0000|\uFFFD/g;
  function Om(e) {
    return (typeof e == "string" ? e : "" + e).replace(Yp, `
`).replace(Gp, "");
  }
  function _m(e, t) {
    return t = Om(t), Om(e) === t;
  }
  function qe(e, t, a, l, n, s) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || bn(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && bn(e, "" + l);
        break;
      case "className":
        Ta(e, "class", l);
        break;
      case "tabIndex":
        Ta(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ta(e, a, l);
        break;
      case "style":
        Oo(e, l, s);
        break;
      case "data":
        if (t !== "object") {
          Ta(e, "data", l);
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
        l = Ds("" + l), e.setAttribute(a, l);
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
          typeof s == "function" && (a === "formAction" ? (t !== "input" && qe(e, t, "name", n.name, n, null), qe(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), qe(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), qe(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (qe(e, t, "encType", n.encType, n, null), qe(e, t, "method", n.method, n, null), qe(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Ds("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = qa);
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
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(r(60));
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
        a = Ds("" + l), e.setAttributeNS(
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
        Ae("beforetoggle", e), Ae("toggle", e), yn(e, "popover", l);
        break;
      case "xlinkActuate":
        b(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        b(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        b(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        b(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        b(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        b(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        b(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        b(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        b(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        yn(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = g0.get(a) || a, yn(e, a, l));
    }
  }
  function kr(e, t, a, l, n, s) {
    switch (a) {
      case "style":
        Oo(e, l, s);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(r(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? bn(e, l) : (typeof l == "number" || typeof l == "bigint") && bn(e, "" + l);
        break;
      case "onScroll":
        l != null && Ae("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ae("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = qa);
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
        if (!Gl.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), t = a.slice(2, n ? a.length - 7 : void 0), s = e[Nt] || null, s = s != null ? s[a] : null, typeof s == "function" && e.removeEventListener(t, s, n), typeof l == "function")) {
              typeof s != "function" && s !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, n);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : yn(e, a, l);
          }
    }
  }
  function Et(e, t, a) {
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
            var o = a[s];
            if (o != null)
              switch (s) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  qe(e, t, s, o, a, null);
              }
          }
        n && qe(e, t, "srcSet", a.srcSet, a, null), l && qe(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ae("invalid", e);
        var m = s = o = n = null, x = null, N = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var k = a[l];
            if (k != null)
              switch (l) {
                case "name":
                  n = k;
                  break;
                case "type":
                  o = k;
                  break;
                case "checked":
                  x = k;
                  break;
                case "defaultChecked":
                  N = k;
                  break;
                case "value":
                  s = k;
                  break;
                case "defaultValue":
                  m = k;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (k != null)
                    throw Error(r(137, t));
                  break;
                default:
                  qe(e, t, l, k, a, null);
              }
          }
        ga(
          e,
          s,
          m,
          x,
          N,
          o,
          n,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), l = o = s = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (m = a[n], m != null))
            switch (n) {
              case "value":
                s = m;
                break;
              case "defaultValue":
                o = m;
                break;
              case "multiple":
                l = m;
              default:
                qe(e, t, n, m, a, null);
            }
        t = s, a = o, e.multiple = !!l, t != null ? vn(e, !!l, t, !1) : a != null && vn(e, !!l, a, !0);
        return;
      case "textarea":
        Ae("invalid", e), s = n = l = null;
        for (o in a)
          if (a.hasOwnProperty(o) && (m = a[o], m != null))
            switch (o) {
              case "value":
                l = m;
                break;
              case "defaultValue":
                n = m;
                break;
              case "children":
                s = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(r(91));
                break;
              default:
                qe(e, t, o, m, a, null);
            }
        Lo(e, l, n, s);
        return;
      case "option":
        for (x in a)
          if (a.hasOwnProperty(x) && (l = a[x], l != null))
            switch (x) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                qe(e, t, x, l, a, null);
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
        for (l = 0; l < Qi.length; l++)
          Ae(Qi[l], e);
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
        for (N in a)
          if (a.hasOwnProperty(N) && (l = a[N], l != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                qe(e, t, N, l, a, null);
            }
        return;
      default:
        if (Wc(t)) {
          for (k in a)
            a.hasOwnProperty(k) && (l = a[k], l !== void 0 && kr(
              e,
              t,
              k,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (m in a)
      a.hasOwnProperty(m) && (l = a[m], l != null && qe(e, t, m, l, a, null));
  }
  function Qp(e, t, a, l) {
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
        var n = null, s = null, o = null, m = null, x = null, N = null, k = null;
        for (L in a) {
          var G = a[L];
          if (a.hasOwnProperty(L) && G != null)
            switch (L) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = G;
              default:
                l.hasOwnProperty(L) || qe(e, t, L, null, l, G);
            }
        }
        for (var z in l) {
          var L = l[z];
          if (G = a[z], l.hasOwnProperty(z) && (L != null || G != null))
            switch (z) {
              case "type":
                s = L;
                break;
              case "name":
                n = L;
                break;
              case "checked":
                N = L;
                break;
              case "defaultChecked":
                k = L;
                break;
              case "value":
                o = L;
                break;
              case "defaultValue":
                m = L;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(r(137, t));
                break;
              default:
                L !== G && qe(
                  e,
                  t,
                  z,
                  L,
                  l,
                  G
                );
            }
        }
        Yt(
          e,
          o,
          m,
          x,
          N,
          k,
          s,
          n
        );
        return;
      case "select":
        L = o = m = z = null;
        for (s in a)
          if (x = a[s], a.hasOwnProperty(s) && x != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                L = x;
              default:
                l.hasOwnProperty(s) || qe(
                  e,
                  t,
                  s,
                  null,
                  l,
                  x
                );
            }
        for (n in l)
          if (s = l[n], x = a[n], l.hasOwnProperty(n) && (s != null || x != null))
            switch (n) {
              case "value":
                z = s;
                break;
              case "defaultValue":
                m = s;
                break;
              case "multiple":
                o = s;
              default:
                s !== x && qe(
                  e,
                  t,
                  n,
                  s,
                  l,
                  x
                );
            }
        t = m, a = o, l = L, z != null ? vn(e, !!a, z, !1) : !!l != !!a && (t != null ? vn(e, !!a, t, !0) : vn(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        L = z = null;
        for (m in a)
          if (n = a[m], a.hasOwnProperty(m) && n != null && !l.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                qe(e, t, m, null, l, n);
            }
        for (o in l)
          if (n = l[o], s = a[o], l.hasOwnProperty(o) && (n != null || s != null))
            switch (o) {
              case "value":
                z = n;
                break;
              case "defaultValue":
                L = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== s && qe(e, t, o, n, l, s);
            }
        Bo(e, z, L);
        return;
      case "option":
        for (var ie in a)
          if (z = a[ie], a.hasOwnProperty(ie) && z != null && !l.hasOwnProperty(ie))
            switch (ie) {
              case "selected":
                e.selected = !1;
                break;
              default:
                qe(
                  e,
                  t,
                  ie,
                  null,
                  l,
                  z
                );
            }
        for (x in l)
          if (z = l[x], L = a[x], l.hasOwnProperty(x) && z !== L && (z != null || L != null))
            switch (x) {
              case "selected":
                e.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                qe(
                  e,
                  t,
                  x,
                  z,
                  l,
                  L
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
        for (var oe in a)
          z = a[oe], a.hasOwnProperty(oe) && z != null && !l.hasOwnProperty(oe) && qe(e, t, oe, null, l, z);
        for (N in l)
          if (z = l[N], L = a[N], l.hasOwnProperty(N) && z !== L && (z != null || L != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, t));
                break;
              default:
                qe(
                  e,
                  t,
                  N,
                  z,
                  l,
                  L
                );
            }
        return;
      default:
        if (Wc(t)) {
          for (var Ye in a)
            z = a[Ye], a.hasOwnProperty(Ye) && z !== void 0 && !l.hasOwnProperty(Ye) && kr(
              e,
              t,
              Ye,
              void 0,
              l,
              z
            );
          for (k in l)
            z = l[k], L = a[k], !l.hasOwnProperty(k) || z === L || z === void 0 && L === void 0 || kr(
              e,
              t,
              k,
              z,
              l,
              L
            );
          return;
        }
    }
    for (var C in a)
      z = a[C], a.hasOwnProperty(C) && z != null && !l.hasOwnProperty(C) && qe(e, t, C, null, l, z);
    for (G in l)
      z = l[G], L = a[G], !l.hasOwnProperty(G) || z === L || z == null && L == null || qe(e, t, G, z, l, L);
  }
  function km(e) {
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
  function Vp() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], s = n.transferSize, o = n.initiatorType, m = n.duration;
        if (s && m && km(o)) {
          for (o = 0, m = n.responseEnd, l += 1; l < a.length; l++) {
            var x = a[l], N = x.startTime;
            if (N > m) break;
            var k = x.transferSize, G = x.initiatorType;
            k && km(G) && (x = x.responseEnd, o += k * (x < m ? 1 : (m - N) / (x - N)));
          }
          if (--l, t += 8 * (s + o) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ur = null, Hr = null;
  function xc(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Um(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Hm(e, t) {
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
  function qr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Yr = null;
  function Xp() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Yr ? !1 : (Yr = e, !0) : (Yr = null, !1);
  }
  var qm = typeof setTimeout == "function" ? setTimeout : void 0, Zp = typeof clearTimeout == "function" ? clearTimeout : void 0, Ym = typeof Promise == "function" ? Promise : void 0, Kp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ym < "u" ? function(e) {
    return Ym.resolve(null).then(e).catch($p);
  } : qm;
  function $p(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function wl(e) {
    return e === "head";
  }
  function Gm(e, t) {
    var a = t, l = 0;
    do {
      var n = a.nextSibling;
      if (e.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), Fn(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          Xi(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, Xi(a);
          for (var s = a.firstChild; s; ) {
            var o = s.nextSibling, m = s.nodeName;
            s[Yl] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && s.rel.toLowerCase() === "stylesheet" || a.removeChild(s), s = o;
          }
        } else
          a === "body" && Xi(e.ownerDocument.body);
      a = n;
    } while (a);
    Fn(t);
  }
  function Qm(e, t) {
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
  function Gr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Gr(a), oi(a);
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
  function Jp(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Yl])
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
      if (e = fa(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Fp(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = fa(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = fa(e.nextSibling), e === null)) return null;
    return e;
  }
  function Qr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Vr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Wp(e, t) {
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
  function fa(e) {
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
  var Xr = null;
  function Xm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return fa(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Zm(e) {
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
  function Km(e, t, a) {
    switch (t = xc(a), e) {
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
  function Xi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    oi(e);
  }
  var da = /* @__PURE__ */ new Map(), $m = /* @__PURE__ */ new Set();
  function Sc(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var al = I.d;
  I.d = {
    f: Ip,
    r: Pp,
    D: eg,
    C: tg,
    L: ag,
    m: lg,
    X: ig,
    S: ng,
    M: sg
  };
  function Ip() {
    var e = al.f(), t = dc();
    return e || t;
  }
  function Pp(e) {
    var t = Ca(e);
    t !== null && t.tag === 5 && t.type === "form" ? fd(t) : al.r(e);
  }
  var Kn = typeof document > "u" ? null : document;
  function Jm(e, t, a) {
    var l = Kn;
    if (l && typeof t == "string" && t) {
      var n = Qe(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), $m.has(n) || ($m.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), Et(t, "link", e), at(t), l.head.appendChild(t)));
    }
  }
  function eg(e) {
    al.D(e), Jm("dns-prefetch", e, null);
  }
  function tg(e, t) {
    al.C(e, t), Jm("preconnect", e, t);
  }
  function ag(e, t, a) {
    al.L(e, t, a);
    var l = Kn;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + Qe(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + Qe(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + Qe(
        a.imageSizes
      ) + '"]')) : n += '[href="' + Qe(e) + '"]';
      var s = n;
      switch (t) {
        case "style":
          s = $n(e);
          break;
        case "script":
          s = Jn(e);
      }
      da.has(s) || (e = A(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), da.set(s, e), l.querySelector(n) !== null || t === "style" && l.querySelector(Zi(s)) || t === "script" && l.querySelector(Ki(s)) || (t = l.createElement("link"), Et(t, "link", e), at(t), l.head.appendChild(t)));
    }
  }
  function lg(e, t) {
    al.m(e, t);
    var a = Kn;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Qe(l) + '"][href="' + Qe(e) + '"]', s = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Jn(e);
      }
      if (!da.has(s) && (e = A({ rel: "modulepreload", href: e }, t), da.set(s, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ki(s)))
              return;
        }
        l = a.createElement("link"), Et(l, "link", e), at(l), a.head.appendChild(l);
      }
    }
  }
  function ng(e, t, a) {
    al.S(e, t, a);
    var l = Kn;
    if (l && e) {
      var n = rl(l).hoistableStyles, s = $n(e);
      t = t || "default";
      var o = n.get(s);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = l.querySelector(
          Zi(s)
        ))
          m.loading = 5;
        else {
          e = A(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = da.get(s)) && Zr(e, a);
          var x = o = l.createElement("link");
          at(x), Et(x, "link", e), x._p = new Promise(function(N, k) {
            x.onload = N, x.onerror = k;
          }), x.addEventListener("load", function() {
            m.loading |= 1;
          }), x.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, jc(o, t, l);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: m
        }, n.set(s, o);
      }
    }
  }
  function ig(e, t) {
    al.X(e, t);
    var a = Kn;
    if (a && e) {
      var l = rl(a).hoistableScripts, n = Jn(e), s = l.get(n);
      s || (s = a.querySelector(Ki(n)), s || (e = A({ src: e, async: !0 }, t), (t = da.get(n)) && Kr(e, t), s = a.createElement("script"), at(s), Et(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(n, s));
    }
  }
  function sg(e, t) {
    al.M(e, t);
    var a = Kn;
    if (a && e) {
      var l = rl(a).hoistableScripts, n = Jn(e), s = l.get(n);
      s || (s = a.querySelector(Ki(n)), s || (e = A({ src: e, async: !0, type: "module" }, t), (t = da.get(n)) && Kr(e, t), s = a.createElement("script"), at(s), Et(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(n, s));
    }
  }
  function Fm(e, t, a, l) {
    var n = (n = ye.current) ? Sc(n) : null;
    if (!n) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = $n(a.href), a = rl(
          n
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = $n(a.href);
          var s = rl(
            n
          ).hoistableStyles, o = s.get(e);
          if (o || (n = n.ownerDocument || n, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, o), (s = n.querySelector(
            Zi(e)
          )) && !s._p && (o.instance = s, o.state.loading = 5), da.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, da.set(e, a), s || cg(
            n,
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
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Jn(a), a = rl(
          n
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
  function $n(e) {
    return 'href="' + Qe(e) + '"';
  }
  function Zi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Wm(e) {
    return A({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function cg(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), Et(t, "link", a), at(t), e.head.appendChild(t));
  }
  function Jn(e) {
    return '[src="' + Qe(e) + '"]';
  }
  function Ki(e) {
    return "script[async]" + e;
  }
  function Im(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Qe(a.href) + '"]'
          );
          if (l)
            return t.instance = l, at(l), l;
          var n = A({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), at(l), Et(l, "style", n), jc(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = $n(a.href);
          var s = e.querySelector(
            Zi(n)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, at(s), s;
          l = Wm(a), (n = da.get(n)) && Zr(l, n), s = (e.ownerDocument || e).createElement("link"), at(s);
          var o = s;
          return o._p = new Promise(function(m, x) {
            o.onload = m, o.onerror = x;
          }), Et(s, "link", l), t.state.loading |= 4, jc(s, a.precedence, e), t.instance = s;
        case "script":
          return s = Jn(a.src), (n = e.querySelector(
            Ki(s)
          )) ? (t.instance = n, at(n), n) : (l = a, (n = da.get(s)) && (l = A({}, a), Kr(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), at(n), Et(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, jc(l, a.precedence, e));
    return t.instance;
  }
  function jc(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, s = n, o = 0; o < l.length; o++) {
      var m = l[o];
      if (m.dataset.precedence === t) s = m;
      else if (s !== n) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Zr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Kr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ec = null;
  function Pm(e, t, a) {
    if (Ec === null) {
      var l = /* @__PURE__ */ new Map(), n = Ec = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = Ec, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var s = a[n];
      if (!(s[Yl] || s[ft] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = s.getAttribute(t) || "";
        o = e + o;
        var m = l.get(o);
        m ? m.push(s) : l.set(o, [s]);
      }
    }
    return l;
  }
  function eh(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ug(e, t, a) {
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
  function th(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function rg(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = $n(l.href), s = t.querySelector(
          Zi(n)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ac.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = s, at(s);
          return;
        }
        s = t.ownerDocument || t, l = Wm(l), (n = da.get(n)) && Zr(l, n), s = s.createElement("link"), at(s);
        var o = s;
        o._p = new Promise(function(m, x) {
          o.onload = m, o.onerror = x;
        }), Et(s, "link", l), a.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Ac.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var $r = 0;
  function og(e, t) {
    return e.stylesheets && e.count === 0 && Cc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Cc(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && $r === 0 && ($r = 62500 * Vp());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Cc(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > $r ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function Ac() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Cc(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Dc = null;
  function Cc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Dc = /* @__PURE__ */ new Map(), t.forEach(fg, e), Dc = null, Ac.call(e));
  }
  function fg(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Dc.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Dc.set(e, a);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < n.length; s++) {
          var o = n[s];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (a.set(o.dataset.precedence, o), l = o);
        }
        l && a.set(null, l);
      }
      n = t.instance, o = n.getAttribute("data-precedence"), s = a.get(o) || l, s === l && a.set(null, n), a.set(o, n), this.count++, l = Ac.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), s ? s.parentNode.insertBefore(n, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var $i = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: ce,
    _currentValue2: ce,
    _threadCount: 0
  };
  function dg(e, t, a, l, n, s, o, m, x) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $e(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $e(0), this.hiddenUpdates = $e(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = s, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ah(e, t, a, l, n, s, o, m, x, N, k, G) {
    return e = new dg(
      e,
      t,
      a,
      o,
      x,
      N,
      k,
      G,
      m
    ), t = 1, s === !0 && (t |= 24), s = Wt(3, null, null, t), e.current = s, s.stateNode = e, t = wu(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Mu(s), e;
  }
  function lh(e) {
    return e ? (e = Cn, e) : Cn;
  }
  function nh(e, t, a, l, n, s) {
    n = lh(n), l.context === null ? l.context = n : l.pendingContext = n, l = gl(t), l.payload = { element: a }, s = s === void 0 ? null : s, s !== null && (l.callback = s), a = yl(e, l, t), a !== null && (Kt(a, e, t), Ci(a, e, t));
  }
  function ih(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Jr(e, t) {
    ih(e, t), (e = e.alternate) && ih(e, t);
  }
  function sh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Zl(e, 67108864);
      t !== null && Kt(t, e, 67108864), Jr(e, 67108864);
    }
  }
  function ch(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = aa();
      t = pn(t);
      var a = Zl(e, t);
      a !== null && Kt(a, e, t), Jr(e, t);
    }
  }
  var wc = !0;
  function mg(e, t, a, l) {
    var n = B.T;
    B.T = null;
    var s = I.p;
    try {
      I.p = 2, Fr(e, t, a, l);
    } finally {
      I.p = s, B.T = n;
    }
  }
  function hg(e, t, a, l) {
    var n = B.T;
    B.T = null;
    var s = I.p;
    try {
      I.p = 8, Fr(e, t, a, l);
    } finally {
      I.p = s, B.T = n;
    }
  }
  function Fr(e, t, a, l) {
    if (wc) {
      var n = Wr(l);
      if (n === null)
        _r(
          e,
          t,
          l,
          Tc,
          a
        ), rh(e, l);
      else if (gg(
        n,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (rh(e, l), t & 4 && -1 < pg.indexOf(e)) {
        for (; n !== null; ) {
          var s = Ca(n);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var o = Jt(s.pendingLanes);
                  if (o !== 0) {
                    var m = s;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var x = 1 << 31 - tt(o);
                      m.entanglements[1] |= x, o &= ~x;
                    }
                    Ba(s), (Le & 6) === 0 && (oc = Rt() + 500, Gi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Zl(s, 2), m !== null && Kt(m, s, 2), dc(), Jr(s, 2);
            }
          if (s = Wr(l), s === null && _r(
            e,
            t,
            l,
            Tc,
            a
          ), s === n) break;
          n = s;
        }
        n !== null && l.stopPropagation();
      } else
        _r(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function Wr(e) {
    return e = Pc(e), Ir(e);
  }
  var Tc = null;
  function Ir(e) {
    if (Tc = null, e = pa(e), e !== null) {
      var t = h(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Tc = e, null;
  }
  function uh(e) {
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
        switch (ps()) {
          case fn:
            return 2;
          case gs:
            return 8;
          case Hl:
          case ys:
            return 32;
          case vs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Pr = !1, Tl = null, Nl = null, zl = null, Ji = /* @__PURE__ */ new Map(), Fi = /* @__PURE__ */ new Map(), Ml = [], pg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function rh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Tl = null;
        break;
      case "dragenter":
      case "dragleave":
        Nl = null;
        break;
      case "mouseover":
      case "mouseout":
        zl = null;
        break;
      case "pointerover":
      case "pointerout":
        Ji.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fi.delete(t.pointerId);
    }
  }
  function Wi(e, t, a, l, n, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: s,
      targetContainers: [n]
    }, t !== null && (t = Ca(t), t !== null && sh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function gg(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return Tl = Wi(
          Tl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return Nl = Wi(
          Nl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return zl = Wi(
          zl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var s = n.pointerId;
        return Ji.set(
          s,
          Wi(
            Ji.get(s) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return s = n.pointerId, Fi.set(
          s,
          Wi(
            Fi.get(s) || null,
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
  function oh(e) {
    var t = pa(e.target);
    if (t !== null) {
      var a = h(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = y(a), t !== null) {
            e.blockedOn = t, ql(e.priority, function() {
              ch(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(a), t !== null) {
            e.blockedOn = t, ql(e.priority, function() {
              ch(a);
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
  function Nc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Wr(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        Ic = l, a.target.dispatchEvent(l), Ic = null;
      } else
        return t = Ca(a), t !== null && sh(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function fh(e, t, a) {
    Nc(e) && a.delete(t);
  }
  function yg() {
    Pr = !1, Tl !== null && Nc(Tl) && (Tl = null), Nl !== null && Nc(Nl) && (Nl = null), zl !== null && Nc(zl) && (zl = null), Ji.forEach(fh), Fi.forEach(fh);
  }
  function zc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Pr || (Pr = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      yg
    )));
  }
  var Mc = null;
  function dh(e) {
    Mc !== e && (Mc = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Mc === e && (Mc = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (Ir(l || a) === null)
              continue;
            break;
          }
          var s = Ca(a);
          s !== null && (e.splice(t, 3), t -= 3, Wu(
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
  function Fn(e) {
    function t(x) {
      return zc(x, e);
    }
    Tl !== null && zc(Tl, e), Nl !== null && zc(Nl, e), zl !== null && zc(zl, e), Ji.forEach(t), Fi.forEach(t);
    for (var a = 0; a < Ml.length; a++) {
      var l = Ml[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ml.length && (a = Ml[0], a.blockedOn === null); )
      oh(a), a.blockedOn === null && Ml.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], s = a[l + 1], o = n[Nt] || null;
        if (typeof s == "function")
          o || dh(a);
        else if (o) {
          var m = null;
          if (s && s.hasAttribute("formAction")) {
            if (n = s, o = s[Nt] || null)
              m = o.formAction;
            else if (Ir(n) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? a[l + 1] = m : (a.splice(l, 3), l -= 3), dh(a);
        }
      }
  }
  function mh() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(o) {
            return n = o;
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
  function eo(e) {
    this._internalRoot = e;
  }
  Bc.prototype.render = eo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = aa();
    nh(a, l, e, t, null, null);
  }, Bc.prototype.unmount = eo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      nh(e.current, 2, null, e, null, null), dc(), t[ha] = null;
    }
  };
  function Bc(e) {
    this._internalRoot = e;
  }
  Bc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ui();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ml.length && t !== 0 && t < Ml[a].priority; a++) ;
      Ml.splice(a, 0, e), a === 0 && oh(e);
    }
  };
  var hh = u.version;
  if (hh !== "19.2.0")
    throw Error(
      r(
        527,
        hh,
        "19.2.0"
      )
    );
  I.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = p(t), e = e !== null ? E(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var vg = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Lc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Lc.isDisabled && Lc.supportsFiber)
      try {
        ka = Lc.inject(
          vg
        ), Ct = Lc;
      } catch {
      }
  }
  return Pi.createRoot = function(e, t) {
    if (!d(e)) throw Error(r(299));
    var a = !1, l = "", n = Sd, s = jd, o = Ed;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = ah(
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
      o,
      mh
    ), e[ha] = t.current, Or(e), new eo(t);
  }, Pi.hydrateRoot = function(e, t, a) {
    if (!d(e)) throw Error(r(299));
    var l = !1, n = "", s = Sd, o = jd, m = Ed, x = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (s = a.onUncaughtError), a.onCaughtError !== void 0 && (o = a.onCaughtError), a.onRecoverableError !== void 0 && (m = a.onRecoverableError), a.formState !== void 0 && (x = a.formState)), t = ah(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      n,
      x,
      s,
      o,
      m,
      mh
    ), t.context = lh(null), a = t.current, l = aa(), l = pn(l), n = gl(l), n.callback = null, yl(a, n, l), a = l, t.current.lanes = a, Oe(t, a), Ba(t), e[ha] = t.current, Or(e), new Bc(t);
  }, Pi.version = "19.2.0", Pi;
}
var Ah;
function Ng() {
  if (Ah) return lo.exports;
  Ah = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), lo.exports = Tg(), lo.exports;
}
var zg = Ng();
const ei = { v: "vehicle", m: "map", s: "media" }, Mg = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, Wh = {}, Ih = {}, bo = [0, 637, 1283, 1920], Bg = [0, 628, 1274, 1920], Ph = (c) => Mg[c] ?? c, Dh = (c, u, f, r) => ({ x: c, y: 0, width: u, height: 980, opacity: f, radius: r });
for (const c of Object.keys(ei)) for (const u of Object.keys(ei)) for (const f of Object.keys(ei)) {
  if (c === f && c !== u) continue;
  const r = c + u + f, d = Ph(r), h = c === f, y = {};
  for (const [_, R] of Object.entries(ei)) {
    const Z = r.indexOf(_), K = r.split(_).length - 1;
    y[R] = Z < 0 ? Dh(_ === "m" ? -646 : 1938, 628, 0, h ? 0 : 24) : Dh(Z * 646, Bg[K], 1, h ? 0 : 24);
  }
  const g = y.vehicle, v = +(g.opacity === 1 && g.width === 628), p = +(d === "single"), E = +(d === "map");
  let A = bo[1];
  h ? A = d === "map" ? 1920 : 0 : c === u && (A = bo[2]), Wh[d] = r, Ih[d] = {
    panes: y,
    split: { position: A, second: u !== f && c !== u ? 1283 : 1920 },
    weights: { single: p, dual: 1 - v - p - E, triple: v, map: E },
    camera: { homeWeight: 1 - v, topWeight: v, framingWidth: g.width }
  };
}
const Ut = Object.freeze(Ih);
function e0(c, u = "main") {
  const f = Wh[c], r = [...new Set(f)], [d, h, y] = r;
  let g, v, p;
  if (y)
    g = r, u === "second" ? (p = 2, v = [y + y + y, h + y + y, f, d + h + h]) : (p = 1, v = [h + h + y, f, d + d + h, d + d + d]);
  else if (u === "left" || u === "right" || !h) {
    const A = u === "left" || u === "main" && Ut[c].split.position === 0, _ = h ? Object.keys(ei).find((R) => !r.includes(R)) : d === "m" ? A ? "s" : "v" : "m";
    p = A ? 0 : 3, g = A ? [_, ...r] : [...r, _], A ? v = [f, _ + d + (h ?? d), _ + _ + d, _.repeat(3)] : v = [_.repeat(3), (h ?? d) + _ + _, d + (h ?? d) + _, f];
  } else
    p = f[0] === f[1] ? 2 : 1, g = r, v = [h + h + h, d + h + h, d + d + h, d + d + d];
  return { frames: v.map((A, _) => {
    const R = Ph(A), Z = Ut[R], K = { ...Z.panes };
    for (const X of g) {
      if (A.includes(X)) continue;
      const M = ei[X], Q = g.indexOf(X) < g.indexOf(A[0]);
      K[M] = { ...K[M], x: Q ? -646 : 1938 };
    }
    return { mode: R, position: bo[_], layout: { ...Z, panes: K } };
  }), start: p, fromThreePanes: r.length === 3 };
}
function Lg(c, u, f = 0, r = c.frames[c.start].position) {
  const d = (g) => c.frames.reduce((v, p) => Math.abs(g - p.position) < Math.abs(g - v.position) ? p : v), h = d(u), y = Math.abs(u - h.position) < 96 ? h : d(u + Math.max(-240, Math.min(240, f * 0.16)));
  return c.fromThreePanes && y === c.frames[c.start] && r - u >= 64 ? c.frames[c.start - 1] : y;
}
const Ll = (c) => JSON.parse(JSON.stringify(c)), In = (c) => Math.max(0, Math.min(1, c));
function t0(c, u, f = []) {
  for (const [r, d] of Object.entries(c))
    typeof d == "number" ? u([...f, r], d) : t0(d, u, [...f, r]);
}
function Mt(c, u) {
  return u.reduce((f, r) => f[r], c);
}
function xa(c, u, f) {
  const r = u.slice(0, -1).reduce((d, h) => d[h], c);
  r[u.at(-1)] = f;
}
function Ch(c, u) {
  const f = u <= 637 ? 0 : u <= 1283 ? 1 : 2, r = c.frames[f], d = c.frames[f + 1];
  return { from: r.layout, to: d.layout, t: In((u - r.position) / (d.position - r.position)) };
}
function To(c, u, f, r, d = 13) {
  const h = c - f, y = u + d * h, g = Math.exp(-d * r);
  return {
    position: f + (h + y * r) * g,
    velocity: (u - d * y * r) * g
  };
}
function Rg({
  onFrame: c = () => {
  },
  initialMode: u = "single",
  reducedMotion: f = !1,
  continuous: r = !1,
  frequency: d = 12,
  requestFrame: h = (v) => requestAnimationFrame(v),
  cancelFrame: y = (v) => cancelAnimationFrame(v),
  now: g = () => performance.now()
} = {}) {
  if (!Ut[u]) throw new RangeError(`Unknown HMI layout: ${u}`);
  let v = u, p = Ut[v], E = Ll(Ut[v]);
  const A = Ll(E), _ = [];
  t0(A, (O) => {
    _.push(O), xa(A, O, 0);
  });
  let R = null, Z = null, K = !1, X = !1, M = !0, Q = !1, V = g(), te = 0, $ = null;
  function me() {
    const O = Ll(E);
    for (const ae of Object.values(O.panes))
      ae.opacity = In(ae.opacity), ae.width = Math.max(1, ae.width), ae.radius = Math.max(0, ae.radius);
    O.split.position = Math.max(0, Math.min(1920, O.split.position));
    for (const ae of Object.keys(O.weights)) O.weights[ae] = In(O.weights[ae]);
    const w = Object.values(O.weights).reduce((ae, fe) => ae + fe, 0) || 1;
    for (const ae of Object.keys(O.weights)) O.weights[ae] /= w;
    O.camera.topWeight = In(O.camera.topWeight);
    const F = In((O.camera.topWeight - 0.28) / 0.72);
    return O.camera.topWeight = F * F * (3 - 2 * F), O.camera.homeWeight = 1 - O.camera.topWeight, { ...O, mode: v, settled: M, time: V, delta: te, dragging: !!$, grab: $ && { handle: $.handle, position: $.previous } };
  }
  function W() {
    !K && !X && R === null && (!M && !$ || r || Q) && (R = h(q));
  }
  function q(O) {
    if (R = null, K || X) return;
    if (Q = !1, V = O, te = Z === null ? 0 : Math.max(0, Math.min(64, O - Z)), Z = O, $) {
      c(me()), W();
      return;
    }
    const w = p;
    let F = 0, ae = 0;
    for (const fe of _) {
      const je = f ? { position: Mt(w, fe), velocity: 0 } : To(Mt(E, fe), Mt(A, fe), Mt(w, fe), te / 1e3, d);
      xa(E, fe, je.position), xa(A, fe, je.velocity), F = Math.max(F, Math.abs(je.position - Mt(w, fe))), ae = Math.max(ae, Math.abs(je.velocity));
    }
    M = F < 0.18 && ae < 2, M && (p = Ut[v], E = Ll(p), _.forEach((fe) => xa(A, fe, 0))), c(me()), W();
  }
  const ee = {
    setMode(O, w = Ut[O]) {
      if (!K) {
        if (!Ut[O]) throw new RangeError(`Unknown HMI layout: ${O}`);
        O === v && !$ && M || ($ = null, v = O, p = w, M = !1, R === null && (Z = g()), f && (p = Ut[v], E = Ll(p), _.forEach((F) => xa(A, F, 0)), M = !0), c(me()), W());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(O, w = g(), F = "main", ae) {
      if (K || $ || !Number.isFinite(O)) return !1;
      const fe = e0(v, F);
      let je = fe.frames[fe.start].position;
      F === "main" && (je = E.split.position), F === "second" && (je = E.split.second), je = Math.max(0, Math.min(1920, ae ?? je));
      const { from: B, to: I, t: ce } = Ch(fe, je), Se = Ll(B);
      for (const he of _) xa(Se, he, Mt(B, he) + (Mt(I, he) - Mt(B, he)) * ce);
      $ = { pointerX: O, base: je, previous: je, timestamp: w, velocity: 0, handle: F, track: fe, startMode: v, start: Ll(E), pathStart: Se };
      for (const he of Object.keys(E.panes))
        E.panes[he].opacity === 0 && Se.panes[he].opacity === 0 && ($.start.panes[he] = { ...Se.panes[he] });
      return _.forEach((he) => xa(A, he, 0)), M = !1, R !== null && y(R), R = null, Z = w, c(me()), W(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(O, w = g()) {
      if (!$ || K || !Number.isFinite(O)) return;
      const F = Math.max(0, Math.min(1920, $.base + O - $.pointerX));
      if (F === $.previous) return;
      const ae = Math.max(1, w - $.timestamp), fe = (F - $.previous) / ae * 1e3, je = 1 - Math.exp(-ae / 40);
      $.velocity += (fe - $.velocity) * je, $.velocity = Math.max(-4500, Math.min(4500, $.velocity));
      const { from: B, to: I, t: ce } = Ch($.track, F), Se = F >= $.base ? 1920 - $.base : $.base, he = 1 - In(Math.abs(F - $.base) / Math.max(1, Se));
      for (const S of _) {
        const Y = Mt(B, S), J = Y + (Mt(I, S) - Y) * ce + (Mt($.start, S) - Mt($.pathStart, S)) * he, le = Mt(E, S);
        xa(E, S, J);
        const de = F - $.previous, ye = Math.abs(de) > 1e-3 ? (J - le) / de : 0;
        xa(A, S, ye * $.velocity);
      }
      if ($.handle === "main" || $.handle === "second") {
        const S = $.handle === "main" ? "position" : "second";
        E.split[S] = F, A.split[S] = $.velocity;
      }
      $.previous = F, $.timestamp = w, V = w, te = ae, f ? c(me()) : (Q = !0, W());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: O = !1 } = {}) {
      if (!$ || K) return v;
      const w = Math.max(0, g() - $.timestamp), F = $.velocity * Math.exp(-w / 80), ae = O ? $.track.frames[$.track.start] : Lg($.track, $.previous, F, $.base), fe = ae.mode, je = Math.exp(-w / 80);
      for (const B of _) {
        const I = Mt(ae.layout, B) - Mt(E, B), ce = Math.sign(I), Se = Mt(A, B) * je * ce, he = Math.min(Math.max(0, Se), d * Math.abs(I));
        xa(A, B, ce * he);
      }
      return Z = g(), $ = null, ee.setMode(fe, ae.layout), fe;
    },
    getSnapshot: me,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      K || (Q = !0, W());
    },
    setReducedMotion(O) {
      K || (f = !!O, f && !M && !$ && (p = Ut[v], E = Ll(p), _.forEach((w) => xa(A, w, 0)), M = !0, c(me())), W());
    },
    setContinuous(O) {
      r = !!O, W();
    },
    pause() {
      X = !0, R !== null && y(R), R = null, Z = null;
    },
    resume() {
      K || (X = !1, Z = g(), W());
    },
    dispose() {
      K = !0, $ = null, R !== null && y(R), R = null;
    }
  };
  return c(me()), W(), ee;
}
const Og = 1080, co = (c) => Math.max(0, Math.min(1, c));
function _g({
  onFrame: c = () => {
  },
  reducedMotion: u = !1,
  requestFrame: f = (y) => requestAnimationFrame(y),
  cancelFrame: r = (y) => cancelAnimationFrame(y),
  now: d = () => performance.now(),
  initialOpen: h = !1
} = {}) {
  let y = h ? 1 : 0, g = y, v = 0, p = !1, E = !0, A = !1, _ = !1, R = null, Z = d(), K = 0, X = y, M = g, Q = 0, V = 0;
  const te = () => ({ progress: co(y), target: g, dragging: p, settled: E }), $ = () => c(te()), me = () => {
    R !== null && r(R), R = null;
  }, W = () => {
    !A && !_ && !p && !E && R === null && (R = f(q));
  };
  function q(O) {
    if (R = null, A || _ || p) return;
    const w = To(y, v, g, Math.min(64, Math.max(0, O - Z)) / 1e3, 17);
    Z = O, y = co(w.position), v = w.velocity, (y === 0 && v < 0 || y === 1 && v > 0) && (v = 0), E = Math.abs(y - g) < 15e-5 && Math.abs(v) < 2e-3, E && (y = g, v = 0), $(), W();
  }
  function ee(O, w = !1) {
    g = O, p = !1, w || (v = 0), E = u || Math.abs(y - g) < 15e-5 && Math.abs(v) < 2e-3, E && (y = g, v = 0), Z = d(), $(), W();
  }
  return {
    getSnapshot: te,
    setOpen(O) {
      A || ee(O ? 1 : 0, !0);
    },
    begin(O, w = d()) {
      A || (me(), p = !0, E = !1, K = Q = O, V = w, X = y, M = g, v = 0, $());
    },
    move(O, w = d()) {
      if (!p || A) return;
      const F = co(X + (O - K) / Og);
      if (F === y) return;
      const ae = Math.max(1, w - V), fe = (F - y) / (ae / 1e3);
      v += (fe - v) * (1 - Math.exp(-ae / 40)), y = F, Q = O, V = w, $();
    },
    release(O = d()) {
      if (!p || A) return g === 1;
      v *= Math.exp(-Math.max(0, O - V) / 80), v = Math.max(-3, Math.min(3, v));
      const w = Math.abs(Q - K), F = y + v * 0.18, ae = w <= 24 ? M : Math.abs(v) > 0.65 ? +(v > 0) : +(F > (M ? 0.65 : 0.35));
      return ee(ae, !0), ae === 1;
    },
    cancel() {
      p && !A && ee(M);
    },
    setReducedMotion(O) {
      u = !!O, u && !p && ee(g);
    },
    pause() {
      _ = !0, me();
    },
    resume() {
      _ = !1, Z = d(), W();
    },
    dispose() {
      A = !0, me();
    }
  };
}
const wh = (c) => `/hmi-assets/bitmaps/${c}.png`, es = (c) => `/hmi-assets/navigation-20261112/${c}.svg`, Th = (c) => Math.max(0, Math.min(1, c || 0)), kg = U.memo(function({ pane: u, onFeedback: f }) {
  const [r, d] = U.useState(""), [h, y] = U.useState(!0), g = Th((u.width - 628) / 646), v = Th((u.width - 1274) / 646), p = v > 0.98, E = g > 0.98;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": p, children: [
    /* @__PURE__ */ i.jsx(
      "img",
      {
        className: "hmi-navigation-image",
        src: wh("map"),
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * v, top: -50 * (g - v), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * v } }),
    /* @__PURE__ */ i.jsx(
      "img",
      {
        className: "hmi-navigation-position",
        src: wh("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * v, top: 589 - 31 * g + 50 * v, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ i.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (A) => {
      A.preventDefault(), f(r.trim() ? `已输入目的地「${r.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ i.jsx("img", { src: es("search"), alt: "" }),
      /* @__PURE__ */ i.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: r, onChange: (A) => d(A.target.value) })
    ] }),
    /* @__PURE__ */ i.jsxs(
      "nav",
      {
        className: "hmi-navigation-tools",
        "aria-label": "地图工具",
        "aria-hidden": !E,
        inert: !E,
        style: { opacity: g, transform: `translateY(${20 * (1 - g)}px)` },
        children: [
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => f("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: es("north"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "路况显示", "aria-pressed": h, onClick: () => {
            y(!h), f(h ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ i.jsx("img", { src: es("traffic"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "查找充电站", onClick: () => f("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: es("charge"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "地图设置", onClick: () => f("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: es("settings"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), ss = "/hmi-assets/apps-20261112/seat/", Nh = /* @__PURE__ */ new WeakMap(), Ug = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], a0 = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], Hg = () => Object.fromEntries(a0.map((c) => [c.key, { automatic: !1, level: 0 }]));
function uo({ name: c }) {
  return /* @__PURE__ */ i.jsx("img", { src: `${ss}${c}.svg`, alt: "", draggable: "false" });
}
function qg({ settings: c, onClimate: u, onFeedback: f }) {
  const [r, d] = U.useState(() => Nh.get(c) || Hg()), h = (p, E) => {
    d((A) => {
      const _ = { ...A, [p.key]: { ...A[p.key], ...E } };
      return c && typeof c == "object" && Nh.set(c, _), _;
    });
  }, y = (p) => {
    const E = !r[p.key].automatic;
    h(p, { automatic: E }), f == null || f(`${p.name}座椅自动通风${E ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, g = (p) => {
    const E = (r[p.key].level + 1) % 4;
    h(p, { level: E, automatic: !1 }), f == null || f(`${p.name}座椅通风：${E ? `${E}档` : "关闭"}。`);
  }, v = (p) => f == null ? void 0 : f(`已选择${p}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ i.jsx("img", { className: "hmi-seat-background", src: `${ss}background.png`, alt: "", draggable: "false" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ i.jsx(
      "img",
      {
        src: ss + "seats-1724.png",
        srcSet: ss + "seats-1724.png 1724w, " + ss + "seats-3840.png 3840w",
        sizes: "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: u, children: "空调" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => f == null ? void 0 : f("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => v("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: Ug.map(([p, E], A) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + A * 112 },
        "aria-pressed": p === "ventilation",
        onClick: () => p === "ventilation" ? f == null ? void 0 : f("可独立调节四个座椅的通风或自动通风。") : v(E),
        children: [
          /* @__PURE__ */ i.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ i.jsx(uo, { name: p }) }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-seat-menu-label", children: E })
        ]
      },
      p
    )) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: a0.map((p) => /* @__PURE__ */ i.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${p.name}座椅通风`, style: { left: p.x, top: p.y }, children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${p.name}座椅自动通风`, "aria-pressed": r[p.key].automatic, onClick: () => y(p), children: /* @__PURE__ */ i.jsx(uo, { name: "auto" }) }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: "hmi-seat-level",
          "aria-label": `${p.name}座椅通风档位`,
          "aria-pressed": r[p.key].level > 0 && !r[p.key].automatic,
          "aria-description": r[p.key].automatic ? "自动模式，点击切换手动档位" : r[p.key].level ? `${r[p.key].level}档，点击切换下一档` : "关闭，点击开启1档",
          title: `${p.name}通风${r[p.key].automatic ? "：自动" : r[p.key].level ? `：${r[p.key].level}档` : "：关闭"}`,
          onClick: () => g(p),
          children: /* @__PURE__ */ i.jsx(uo, { name: `fan-${r[p.key].automatic ? 0 : r[p.key].level}` })
        }
      )
    ] }, p.key)) })
  ] });
}
const Uc = "/hmi-assets/apps-20261112/climate/", zh = [18, 109.5, 201, 292.25, 384], Rc = ({ name: c, className: u = "" }) => /* @__PURE__ */ i.jsx("img", { className: u, src: `${Uc}${c}.svg`, alt: "", draggable: "false" });
function Yg({ store: c, snapshot: u, onSeat: f, onFeedback: r }) {
  const [d, h] = U.useState(!0), [y, g] = U.useState(3), [v, p] = U.useState({ left: !1, right: !1 }), [E, A] = U.useState(!1), [_, R] = U.useState(!1), [Z, K] = U.useState(null), { values: X, session: M } = u;
  U.useEffect(() => {
    Z && M.temperature !== (Z === "cool" ? 16 : 30) && K(null);
  }, [M.temperature, Z]);
  const Q = (O) => r == null ? void 0 : r(O), V = () => {
    h((O) => !O), Q(`空调${d ? "已关闭" : "已开启"}；温度保持 ${M.temperature.toFixed(1)}°。`);
  }, te = (O) => {
    const w = Math.max(1, Math.min(5, Number(O)));
    g(w), h(!0), p({ left: !1, right: !1 }), K(null), Q(`空调风量已调至 ${w} 档。`);
  }, $ = (O) => {
    const w = !v[O];
    p((F) => E ? { left: w, right: w } : { ...F, [O]: w }), w && h(!0), K(null), Q(`${O === "left" ? "主驾" : "副驾"}自动空调${w ? "已开启" : "已关闭"}。`);
  }, me = () => {
    const O = !E;
    A(O), O && p({ left: v.left, right: v.left }), Q(`空调同步${O ? "已开启" : "已关闭"}。`);
  }, W = (O, w) => {
    c.toggle(O), Q(`${w}${X[O] ? "已关闭" : "已开启"}。`);
  }, q = (O) => {
    const w = Z === O ? null : O;
    K(w), w && (h(!0), g(5), p({ left: !1, right: !1 }), c.setSession("temperature", w === "cool" ? 16 : 30)), Q(w ? `最大制${w === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, ee = (O, w, F, ae, fe) => /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: fe },
      "aria-label": w,
      "aria-pressed": !!F,
      onClick: ae,
      children: /* @__PURE__ */ i.jsx(Rc, { name: O })
    }
  );
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx("img", { className: "hmi-climate-background", src: `${Uc}background.png`, alt: "", draggable: "false" }),
      ["foot", "face", "windshield"].map((O) => /* @__PURE__ */ i.jsx("img", { className: "hmi-climate-airflow", style: { opacity: d ? 0.8 : 0 }, src: `${Uc}${O}.png`, alt: "", draggable: "false" }, O)),
      /* @__PURE__ */ i.jsx("img", { className: "hmi-climate-overlay", src: `${Uc}overlay.svg`, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => Q("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: f, children: "座椅" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => Q("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => Q("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ i.jsx(Rc, { name: "vehicle" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ i.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ i.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ i.jsx(Rc, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-climate-fan-fill", style: { width: d ? zh[y - 1] + 12 : 0 } }),
        zh.map((O, w) => /* @__PURE__ */ i.jsx("i", { className: d && w === y - 1 ? "is-current" : "", style: { left: O, visibility: d && w < y - 1 ? "hidden" : "visible" } }, w)),
        /* @__PURE__ */ i.jsx("input", { "aria-label": "空调风量", "aria-valuetext": d ? `${y}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: y, onChange: (O) => te(O.target.value) })
      ] }),
      /* @__PURE__ */ i.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: d ? y : 0 }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": E, onClick: me, children: "同步" }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": v.left, onClick: () => $("left"), children: "自动" }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          ee("rear-defog", "后挡风除雾", X.climateRearDefog, () => W("climateRearDefog", "后挡风除雾"), 40),
          ee("front-defog", "前挡风除雾", X.climateFrontDefog, () => W("climateFrontDefog", "前挡风除雾"), 138),
          ee("recirc", "内循环", _, () => {
            R(!_), Q(`内循环${_ ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": d, "data-off": !d, onClick: V, children: /* @__PURE__ */ i.jsx(Rc, { name: "power" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          ee("maxcool", "最大制冷", Z === "cool", () => q("cool"), 40),
          ee("maxheat", "最大制热", Z === "heat", () => q("heat"), 138),
          ee("fragrance", "香氛开关", X.fragrancePower, () => W("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": v.right, onClick: () => $("right"), children: "自动" }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": E, onClick: me, children: "同步" })
      ] })
    ] })
  ] });
}
const Gg = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), Qg = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, Mh = {
  icons: Gg,
  symbolMap: Qg
};
function Vg(c, u) {
  const f = Number.isFinite(c) && c > 0 ? c : 1, r = Number.isFinite(u) && u > 0 ? u : 1;
  return f * r > 4 ? 8 : 4;
}
const l0 = U.createContext({ scale: 1, pixelRatio: 1 });
function Qc({ name: c, symbolId: u, className: f = "", ...r }) {
  var E;
  const { scale: d, pixelRatio: h } = U.useContext(l0), y = c || ((E = Mh.symbolMap[u]) == null ? void 0 : E.name), g = Mh.icons[y];
  if (!g) throw new Error(`Missing source App icon: ${c || u}`);
  const v = Vg(d, h), p = g.variants[v];
  return /* @__PURE__ */ i.jsx(
    "img",
    {
      alt: "",
      draggable: "false",
      ...r,
      className: f,
      "data-hmi-app-icon": y,
      "data-icon-design-width": g.nativeSize[0],
      "data-icon-asset-scale": v,
      width: g.nativeSize[0],
      height: g.nativeSize[1],
      src: p.url,
      srcSet: `${p.url} ${p.size[0]}w`,
      sizes: `${g.nativeSize[0] * d}px`
    }
  );
}
const Xg = [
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
function Zg({ onOpenApp: c, onOpenSettings: u, onMap: f, onFeedback: r }) {
  const d = ([, h, y, g]) => {
    y === "app" ? c(g) : y === "settings" ? u(g) : y === "map" ? f() : r(`${h}服务待接入`);
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-app-center", "aria-label": "应用中心", children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-app-center-grid", children: Xg.map((h) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        className: "hmi-app-center-item",
        onClick: () => d(h),
        children: [
          /* @__PURE__ */ i.jsx(Qc, { name: `center-${h[0]}` }),
          /* @__PURE__ */ i.jsx("span", { children: h[1] })
        ]
      },
      h[0]
    )) }),
    /* @__PURE__ */ i.jsx("img", { className: "hmi-app-center-pagination", src: "/hmi-assets/app-center/pagination.svg", alt: "第1页", draggable: "false" })
  ] });
}
const ts = (c) => `/hmi-assets/control-center/${c}.svg`, Bh = /* @__PURE__ */ new WeakMap(), Kg = [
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
], $g = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function Jg({ settings: c, scene: u, vehicle: f, onFeedback: r, onOpenSettings: d, onOpenApp: h, progress: y = 1 }) {
  const { values: g } = U.useSyncExternalStore(c.subscribe, c.getSnapshot), [v, p] = U.useState(() => Bh.get(c) || {
    "rear-screen": !1
  }), E = (X) => r == null ? void 0 : r(X), A = (X, M) => {
    const Q = { ...v, [X]: !v[X] };
    Bh.set(c, Q), p(Q), E(`${M}：${Q[X] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, _ = (X, M) => {
    if (X === "lock")
      u.setState({ locked: !f.locked }), E(`车辆状态：${f.locked ? "已解锁" : "已锁定"}。`);
    else if (X === "charge")
      u.setState({ chargePort: !f.chargePort }), E(`充电口状态：${f.chargePort ? "关闭" : "打开"}。`);
    else if (X === "windows" || X === "child-lock" || X === "trunk")
      d == null || d("doors");
    else if (X === "seat")
      h == null || h("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes(X)) {
      const Q = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[X];
      c.toggle(Q), E(`${M}：${g[Q] ? "关闭" : "开启"}。`);
    } else X === "hud" ? d == null || d("display", "hud") : Object.hasOwn(v, X) ? A(X, M) : E(`${M}：原稿未提供展开界面，待后续接入。`);
  }, R = (X) => X === "lock" ? f.locked : X === "charge" ? f.chargePort : X === "wireless" ? g.wirelessCharging : X === "fragrance" ? g.fragrancePower : X === "front-defog" ? g.climateFrontDefog : X === "rear-defog" ? g.climateRearDefog : Object.hasOwn(v, X) ? v[X] : void 0, Z = g.centerBrightness, K = 48 + 254 * Z / 100;
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": y, children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("img", { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-center-content", children: [
      Kg.map(([X, M, Q, V, te]) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: Q, top: V },
          "aria-label": M,
          "aria-pressed": R(X),
          onClick: () => _(X, M),
          children: [
            /* @__PURE__ */ i.jsx("span", { children: M }),
            /* @__PURE__ */ i.jsx("img", { className: "hmi-control-tile-icon", src: ts(X), alt: "", draggable: "false" }),
            te && /* @__PURE__ */ i.jsx("img", { className: "hmi-control-tile-corner", src: ts("corner"), alt: "", draggable: "false" })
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
          onClick: () => E("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ i.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ i.jsx("img", { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ i.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-control-light-options", children: $g.map(([X, M, Q, V], te) => /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * te },
            "aria-label": M,
            "aria-pressed": f.lights.mode === X,
            onClick: () => u.setState({ lights: { mode: X } }),
            children: V ? /* @__PURE__ */ i.jsx("img", { src: ts(V), alt: "", draggable: "false" }) : Q
          },
          X
        )) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ i.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ i.jsx("img", { src: ts("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ i.jsx("div", { style: { width: K }, children: /* @__PURE__ */ i.jsx("i", {}) }),
          /* @__PURE__ */ i.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${Z}%`,
              min: "0",
              max: "100",
              step: "1",
              value: Z,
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
          onClick: () => E("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ i.jsx("img", { src: ts("custom"), alt: "", draggable: "false" }),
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
const Fg = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function Wg(c) {
  const u = Fg.map(([r, d, h, y, g]) => {
    const v = Object.entries(c).map(([p, E]) => {
      const A = E.getObjectByName(p + "__" + d);
      if (!A) throw new Error("缺少车身活动部件 " + p + "__" + d);
      return r === "trunk" && A.attach(E.getObjectByName(p + "__TaillightsTrunk")), { node: A, closed: A.rotation[h] };
    });
    return { key: r, nodes: v, axis: h, radians: y * Math.PI / 180, frequency: g, position: 0, velocity: 0, target: 0 };
  });
  let f = null;
  return {
    setTargets(r) {
      for (const d of u) {
        let h = d.key === "chargePort" ? Number(r.chargePort) : r.doors[d.key];
        d.key === "trunk" && (h *= r.trunkHeight), h !== d.target && f === null && (f = performance.now()), d.target = h;
      }
    },
    advance(r) {
      if (f === null) return { changed: !1, moving: !1 };
      const d = Math.max(0, (r - f) / 1e3);
      let h = !1, y = !1;
      for (const g of u) {
        if (g.position === g.target && g.velocity === 0) continue;
        const v = To(g.position, g.velocity, g.target, d, g.frequency);
        Math.abs(v.position - g.target) < 6e-4 && Math.abs(v.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = v.position, g.velocity = v.velocity, h = !0);
        for (const { node: p, closed: E } of g.nodes) p.rotation[g.axis] = E + g.radians * g.position;
        y = !0;
      }
      return f = h ? r : null, { changed: y, moving: h };
    }
  };
}
let Ig = 1;
const ht = (c) => JSON.parse(JSON.stringify(c)), Hc = (c, u, f) => Math.max(u, Math.min(f, c)), Pg = () => ({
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
}), n0 = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function xo(c, u, f = "") {
  var r;
  for (const [d, h] of Object.entries(u || {})) {
    if (!Object.hasOwn(c, d)) continue;
    const y = f ? `${f}.${d}` : d;
    c[d] && typeof c[d] == "object" && !Array.isArray(c[d]) ? xo(c[d], h, y) : typeof c[d] == "number" && Number.isFinite(h) ? c[d] = Hc(h, 0, 1) : (typeof c[d] == "boolean" && typeof h == "boolean" || typeof c[d] == "string" && ((r = n0[y]) != null && r.includes(h))) && (c[d] = h);
  }
}
function Lh(c, u) {
  if (!(u != null && u.lights)) return;
  const f = c.lights;
  if (Object.hasOwn(u.lights, "mode") && n0["lights.mode"].includes(u.lights.mode)) {
    if (f.mode === "auto") return;
    f.lowBeam = f.mode === "lowBeam", f.position = f.mode === "position", f.highBeam = !1;
  } else f.mode !== "auto" && (Object.hasOwn(u.lights, "lowBeam") || Object.hasOwn(u.lights, "position")) && (f.mode = f.lowBeam ? "lowBeam" : f.position ? "position" : "off");
}
class Rh {
  constructor({ initialState: u, invalidate: f = null } = {}) {
    this.id = `hmi-vehicle-scene-${Ig++}`, this.state = Pg(), xo(this.state, u), Lh(this.state, u), this.environment = {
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
    var f, r, d, h, y, g, v, p, E, A;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return u === this.adapter ? () => {
    } : ((r = (f = this.adapter) == null ? void 0 : f.dispose) == null || r.call(f), this.adapter = u || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((h = (d = this.adapter).initialize) == null || h.call(d, this.getSnapshot()), (g = (y = this.adapter).setVehicleState) == null || g.call(y, ht(this.state)), (p = (v = this.adapter).setEnvironment) == null || p.call(v, ht(this.environment)), (A = (E = this.adapter).setPointer) == null || A.call(E, ht(this.pointerState)), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var _, R;
      this.adapter === u && ((R = (_ = this.adapter) == null ? void 0 : _.dispose) == null || R.call(_), this.adapter = null, this.notify());
    });
  }
  updateFrame(u) {
    var h, y, g, v, p, E, A;
    if (this.disposed) return;
    this.frame = ht(u);
    const f = (h = u.panes) == null ? void 0 : h.vehicle, r = f ? JSON.stringify(f) : null;
    f && r !== this.lastViewport && ((g = (y = this.adapter) == null ? void 0 : y.resize) == null || g.call(y, ht(f)), this.lastViewport = r);
    const d = u.camera ? JSON.stringify(u.camera) : null;
    u.camera && d !== this.lastCamera && ((p = (v = this.adapter) == null ? void 0 : v.setCamera) == null || p.call(v, ht(u.camera)), this.lastCamera = d), (A = (E = this.adapter) == null ? void 0 : E.render) == null || A.call(E, ht(u));
  }
  setState(u) {
    var f, r;
    if (!this.disposed)
      return xo(this.state, u), Lh(this.state, u), (r = (f = this.adapter) == null ? void 0 : f.setVehicleState) == null || r.call(f, ht(this.state)), this.notify(), this.requestRender(), ht(this.state);
  }
  setEnvironment(u = {}) {
    var r, d;
    if (this.disposed) return;
    const f = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const h of f)
      !Object.hasOwn(u, h) || u[h] === void 0 || (h === "shadows" && u.shadows && typeof u.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...ht(u.shadows) } : this.environment[h] = ht(u[h]));
    (d = (r = this.adapter) == null ? void 0 : r.setEnvironment) == null || d.call(r, ht(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: u, x: f = this.pointerState.x, y: r = this.pointerState.y } = {}) {
    var g, v;
    if (this.disposed) return;
    const d = this.pointerState, h = Hc(Number.isFinite(f) ? f : d.x, -1, 1), y = Hc(Number.isFinite(r) ? r : d.y, -1, 1);
    return d.deltaX = u === "move" && d.dragging ? h - d.x : 0, d.deltaY = u === "move" && d.dragging ? y - d.y : 0, u === "start" && (d.dragging = !0), (u === "end" || u === "cancel") && (d.dragging = !1), d.x = h, d.y = y, d.orbit.yaw += d.deltaX, d.orbit.pitch = Hc(d.orbit.pitch + d.deltaY, -1, 1), (v = (g = this.adapter) == null ? void 0 : g.setPointer) == null || v.call(g, ht(d)), this.requestRender(), ht(d);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(u) {
    this.invalidate = u;
  }
  requestRender() {
    var u, f;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((f = (u = this.adapter) == null ? void 0 : u.render) == null || f.call(u, ht(this.frame))));
  }
  getSnapshot() {
    return {
      id: this.id,
      status: this.disposed ? "disposed" : this.adapter ? "connected" : "awaiting-vehicle-assets",
      state: ht(this.state),
      environment: ht(this.environment),
      pointer: ht(this.pointerState),
      frame: this.frame ? ht(this.frame) : null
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
const Yc = "/hmi-assets/", Oh = {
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
function Gc({ name: c, className: u = "" }) {
  const f = `hmi-source-icon ${u}`;
  return c === "pause" ? /* @__PURE__ */ i.jsx("img", { draggable: "false", className: f, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ i.jsx(Qc, { symbolId: Oh[c], className: f }) : /* @__PURE__ */ i.jsx("img", { draggable: "false", className: f, "data-chrome-icon": c, src: `${Yc}icons/${Oh[c]}.svg`, alt: "" });
}
function La({ name: c, label: u, x: f, y: r, size: d, onClick: h, children: y, ...g }) {
  return /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: f, top: r, width: d, height: d }, "aria-label": u, onClick: h, ...g, children: y || /* @__PURE__ */ i.jsx(Gc, { name: c }) });
}
function e1({ playing: c = !1, onTogglePlay: u, muted: f = !1, onVolume: r, track: d, progress: h = 55, onNext: y, temperature: g = 23, onTemperatureChange: v, onHome: p, onMap: E, onMedia: A, onSurround: _, onWeather: R, onVehicle: Z, onSeat: K, onClimate: X, onApps: M }) {
  const Q = Number.isFinite(Number(g)) ? Number(g) : 23, V = ($) => v == null ? void 0 : v(Math.min(30, Math.max(16, Q + $))), te = [
    ["vehicle", "车辆控制", Z],
    ["map", "地图", E],
    ["surround", "全景影像", _],
    ["music", "QQ音乐", A],
    ["weather", "天气", R],
    ["apps", "更多应用", M]
  ];
  return /* @__PURE__ */ i.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ i.jsx(La, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: p }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-cover-button", onClick: A, "aria-label": "打开音乐", children: /* @__PURE__ */ i.jsx("img", { src: (d == null ? void 0 : d.image) || `${Yc}bitmaps/album-current.png`, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-track", onClick: A, children: d != null && d.id ? d.title : "The Clouds In …" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(h), children: [
        /* @__PURE__ */ i.jsx("span", { style: { width: `${h}%` } }),
        /* @__PURE__ */ i.jsx("i", { style: { left: `calc(${h}% - 4px)` } })
      ] }),
      /* @__PURE__ */ i.jsx(La, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: u, "aria-pressed": c, children: /* @__PURE__ */ i.jsx(Gc, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ i.jsx(La, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: y })
    ] }),
    te.map(([$, me, W], q) => /* @__PURE__ */ i.jsx(La, { name: $, label: me, x: 652 + q * 116, y: 22, size: 56, onClick: W }, $)),
    /* @__PURE__ */ i.jsx(La, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => V(-0.5), children: /* @__PURE__ */ i.jsx(Gc, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${Q.toFixed(1)}度，点击打开空调界面`, onClick: X, children: /* @__PURE__ */ i.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: Q.toFixed(1) }) }),
    /* @__PURE__ */ i.jsx(La, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => V(0.5) }),
    /* @__PURE__ */ i.jsx(La, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: K }),
    /* @__PURE__ */ i.jsx(La, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": f, onClick: r })
  ] });
}
function t1({ singleWeight: c = 1, wirelessEnabled: u = !0, darkArtwork: f = !1, onSwitch: r, onFeedback: d }) {
  const h = Math.max(0, Math.min(1, c)), y = h < 0.01, g = (v, p, E, A = 1) => /* @__PURE__ */ i.jsx("div", { className: "hmi-status-icon", style: { left: p, opacity: A }, role: "img", "aria-label": E, "aria-hidden": A < 0.01, children: /* @__PURE__ */ i.jsx(Gc, { name: v }) }, v);
  return /* @__PURE__ */ i.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": f, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-status-home", style: { opacity: h, pointerEvents: y ? "none" : "auto" }, inert: y, "aria-hidden": y, children: [
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => d == null ? void 0 : d("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ i.jsx("img", { src: `${Yc}icons/login-avatar.svg`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ i.jsx(La, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => d == null ? void 0 : d("暂无新消息") }),
      /* @__PURE__ */ i.jsx(La, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: r }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => d == null ? void 0 : d("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * h, u ? "无线充电" : "无线充电已关闭", u ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", h),
    g("wifi", 1393 + 80 * h, "无线网络已连接"),
    g("signal", 1481 + 80 * h, "5G信号"),
    g("battery", 1569 + 80 * h, "电量"),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * h, width: 51 }, children: "50%" }),
    /* @__PURE__ */ i.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * h, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - h, pointerEvents: h > 0.99 ? "none" : "auto" }, tabIndex: h > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": h > 0.99, onClick: () => d == null ? void 0 : d("账户服务待接入"), children: /* @__PURE__ */ i.jsx("img", { src: `${Yc}bitmaps/profile.png`, alt: "", draggable: "false" }) })
  ] });
}
const _h = (c, u = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${u}`, a1 = [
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
], l1 = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], la = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: _h("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...a1.map((c, u) => Object.freeze({ id: u + 1, kind: "playlist", title: c, artist: "", image: _h(`playlist-${String(u + 1).padStart(2, "0")}`, u < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(l1[u] || [0, 0, 180, 180]) }))
]), So = "/hmi-assets/apps-20261112/music/icons/", i0 = "/hmi-assets/", n1 = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, i1 = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function as({ name: c, className: u = "" }) {
  const f = `hmi-media-icon ${u}`;
  return c === "pause" ? /* @__PURE__ */ i.jsx("img", { className: f, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ i.jsx(Qc, { name: "media-qq-music", className: f }) : /* @__PURE__ */ i.jsx("img", { className: f, src: `${i0}icons/${n1[c]}.svg`, alt: "", draggable: "false" });
}
function s1({ playing: c = !1, onTogglePlay: u, onSelectTrack: f, trackIndex: r = 0, onExpand: d, onFeedback: h }) {
  const [y, g] = U.useState("推荐"), v = Math.max(0, Math.min(la.length - 1, r)), p = la[v], E = (R) => {
    f == null || f(R), h == null || h("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, A = (R) => {
    g(R), R !== "推荐" && (h == null || h(`已选择「${R}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, _ = () => {
    u == null || u();
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-source", onClick: d, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ i.jsx(as, { name: "qq" }),
        /* @__PURE__ */ i.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ i.jsx(as, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((R, Z) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: `hmi-media-tab${y === R ? " is-active" : ""}`,
          style: { left: [298, 394, 490][Z], width: Z === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": y === R,
          "aria-controls": "hmi-music-library",
          onClick: () => A(R),
          children: R
        },
        R
      )) })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${y}歌单`, tabIndex: 0, children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => E(1), children: [
        /* @__PURE__ */ i.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ i.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => E(2), children: [
        /* @__PURE__ */ i.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ i.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => E(3), children: [
        /* @__PURE__ */ i.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ i.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ i.jsx(as, { name: "play" }) })
      ] }),
      /* @__PURE__ */ i.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-media-albums", children: i1.map((R, Z) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => E(Z + 1),
          "aria-label": `选择歌单：${R.title.replace(`
`, " ")}`,
          "aria-pressed": v === Z + 1,
          children: [
            /* @__PURE__ */ i.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ i.jsx("img", { src: `${i0}bitmaps/${R.image}`, alt: "", draggable: "false", style: { left: R.rect[0], top: R.rect[1], width: R.rect[2], height: R.rect[3] } }) }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-media-album-title", children: R.title })
          ]
        },
        R.image
      )) })
    ] }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ i.jsx("img", { className: "hmi-media-current-cover", src: p.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ i.jsx("strong", { children: p.title.replace(`
`, " ") }),
        /* @__PURE__ */ i.jsx("span", { children: p.artist })
      ] }),
      /* @__PURE__ */ i.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: _, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ i.jsx(as, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ i.jsx("button", { className: "hmi-media-next", onClick: () => E((v + 1) % la.length), "aria-label": "下一首", children: /* @__PURE__ */ i.jsx(as, { name: "next" }) })
    ] })
  ] });
}
const Re = (c = 408, u = 128, f, r) => ({
  position: "absolute",
  left: c - 408,
  top: `calc(${u}px - var(--hmi-settings-origin-y, 128px))`,
  width: f,
  height: r
}), c1 = (c, u) => c != null && c.startsWith("/") ? c : `/hmi-assets/settings/${u ? "common/" : ""}icons/${c}.svg`, No = U.createContext(!1);
function ai(c, u) {
  return U.useContext(No) && u ? u : c;
}
function Ht({ name: c, common: u = !1, ...f }) {
  return /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: c1(c, u), alt: "", draggable: "false", ...f });
}
function s0({ src: c, lightSrc: u, x: f, y: r, width: d, height: h, style: y, ...g }) {
  const v = ai(c, u);
  return /* @__PURE__ */ i.jsx("img", { alt: "", draggable: "false", src: v, style: { ...Re(f, r, d, h), ...y }, ...g });
}
function ni({ x: c = 408, y: u, width: f = 1448, height: r, radius: d = 32, style: h, children: y, ...g }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-detail-card", style: { ...Re(c, u, f, r), borderRadius: d, ...h }, ...g, children: y });
}
function Lt({ x: c = 440, y: u, width: f, height: r, size: d = 24, lineHeight: h = 36, weight: y = 400, color: g, children: v, style: p, as: E = "p", ...A }) {
  return /* @__PURE__ */ i.jsx(E, { className: "hmi-detail-text", style: { ...Re(c, u, f, r), fontSize: d, lineHeight: `${h}px`, fontWeight: y, color: g, ...p }, ...A, children: v });
}
function Be({ x: c = 440, y: u, info: f = !0, children: r, style: d }) {
  return /* @__PURE__ */ i.jsxs("h3", { className: "hmi-setting-title", style: { ...Re(c, u), ...d }, children: [
    r,
    f && /* @__PURE__ */ i.jsx(Ht, { name: "info" })
  ] });
}
function zo({ name: c, src: u, label: f }) {
  const r = ai(`/hmi-assets/settings/cars/${c}.webp`, `/hmi-assets/settings/cars/${c}-light.webp`);
  return /* @__PURE__ */ i.jsx("img", { className: "hmi-settings-car-art", src: u ?? r, alt: f, draggable: "false" });
}
function gt({ title: c, y: u, height: f, children: r }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(Lt, { as: "h2", x: 408, y: u, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: c }),
    /* @__PURE__ */ i.jsx(ni, { y: u + 60, height: f, children: r })
  ] });
}
function Pe({ x: c = 440, y: u, width: f = 1384, style: r }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-divider", style: { ...Re(c, u - 0.5, f, 1), ...r } });
}
function Fe({ x: c = 440, y: u, width: f = 1384, value: r, onChange: d, children: h, label: y, description: g, icon: v, disabled: p = !1, style: E }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${g ? "has-description" : ""}`, style: { ...Re(c, u, f, 128), ...E }, children: [
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": y || h, "aria-checked": !!r, disabled: p, onClick: () => d(!r), children: /* @__PURE__ */ i.jsx("span", {}) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        v && /* @__PURE__ */ i.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ i.jsx(Ht, { name: typeof v == "string" ? v : "wiper-row" }) }),
        h
      ] }),
      g && /* @__PURE__ */ i.jsx("p", { children: g })
    ] })
  ] });
}
function At({ x: c = 440, y: u, width: f = 1384, height: r = 80, items: d, value: h, onChange: y, label: g, disabled: v = !1, style: p }) {
  const E = d.map((A, _) => typeof A == "string" ? { value: _, label: A } : A);
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": g, style: { ...Re(c, u, f, r), ...p }, children: E.map((A) => /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-label": A.ariaLabel || void 0, disabled: v || A.disabled, "aria-pressed": h === A.value, onClick: () => y(A.value), children: [
    A.icon && /* @__PURE__ */ i.jsx(Ht, { name: A.icon, common: A.common ?? !0 }),
    /* @__PURE__ */ i.jsx("span", { children: A.label })
  ] }, A.value)) });
}
function u1({ x: c = 440, y: u, width: f = 676, value: r, onChange: d, label: h, min: y = 0, max: g = 100, step: v = 1, minLabel: p = "小", maxLabel: E = "大", suffix: A = "", hideValue: _ = !1, disabled: R = !1, style: Z, thumbWidth: K = 145 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ...Re(c, u, f, 80), "--hmi-detail-thumb-width": `${K}px`, ...Z }, children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-min", children: p }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-max", children: E }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", style: { left: (f - K) / 2, width: K }, children: _ ? "" : `${r}${A}` }),
    /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": h, "aria-valuetext": _ ? void 0 : `${r}${A}`, min: y, max: g, step: v, disabled: R, value: r, onChange: (X) => d(Number(X.target.value)) })
  ] });
}
function Ul({ x: c = 440, y: u, width: f = 320, height: r = 80, children: d, label: h, icon: y, common: g = !1, corner: v = !1, onClick: p, disabled: E = !1, style: A }) {
  return /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": h || (typeof d == "string" ? d : void 0), disabled: E, style: { ...Re(c, u, f, r), ...A }, onClick: p, children: [
    y && /* @__PURE__ */ i.jsx(Ht, { name: y, common: g }),
    /* @__PURE__ */ i.jsx("span", { children: d }),
    v && /* @__PURE__ */ i.jsx(Ht, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const r1 = "/hmi-assets/settings/icons/info.svg", o1 = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function f1(c, u) {
  return c.enabledWhen ? (Array.isArray(c.enabledWhen) ? c.enabledWhen : [c.enabledWhen]).every((r) => u[r.key] === r.value) : !0;
}
function d1({ control: c, values: u, session: f, store: r, onFeedback: d }) {
  var X, M;
  const { type: h, key: y, label: g } = c, v = f1(c, u), p = c.sessionKey ? f[c.sessionKey] : u[y], E = ((X = c.descriptionLabels) == null ? void 0 : X[String(p)]) ?? c.description, A = c.icon || o1[y], _ = ((M = c.valueLabels) == null ? void 0 : M[String(p)]) ?? c.value ?? (typeof p == "boolean" ? p ? "已开启" : "已关闭" : p) ?? "—", R = (Q) => {
    c.sessionKey ? r.setSession(c.sessionKey, Q) : r.set(y, Q), c.feedback && d(c.feedback);
  }, Z = (c.options || []).map((Q) => typeof Q == "object" ? Q : { value: Q, label: String(Q) }), K = () => {
    c.command && r.command(c.command), d(c.feedback || `${g}：相关服务待接入。`);
  };
  return /* @__PURE__ */ i.jsx("div", { className: `hmi-framework-control hmi-framework-control--${h}`, "data-setting": y, children: h === "toggle" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: "hmi-setting-toggle",
        role: "switch",
        "aria-label": g,
        "aria-checked": !!p,
        disabled: !v,
        onClick: () => R(!p),
        children: /* @__PURE__ */ i.jsx("span", {})
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ i.jsx("span", { children: g }),
      E && /* @__PURE__ */ i.jsx("p", { children: E })
    ] })
  ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    (h !== "action" || c.buttonLabel && c.buttonLabel !== g) && /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-label", children: [
      A && /* @__PURE__ */ i.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${A}.svg`, alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: g }),
      c.info && /* @__PURE__ */ i.jsx("img", { src: r1, alt: "" })
    ] }),
    E && /* @__PURE__ */ i.jsx("p", { className: "hmi-framework-description", children: E }),
    h === "segments" && /* @__PURE__ */ i.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": g, children: Z.map((Q) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        disabled: !v,
        "aria-pressed": p === Q.value,
        onClick: () => R(Q.value),
        children: Q.label
      },
      String(Q.value)
    )) }),
    h === "range" && /* @__PURE__ */ i.jsxs("div", { className: `hmi-framework-range${c.key === "ambientHuePosition" ? " is-color" : ""}`, children: [
      /* @__PURE__ */ i.jsx("span", { children: c.minLabel ?? c.min ?? 0 }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "range",
          "aria-label": g,
          "aria-valuetext": `${p}${c.unit || ""}`,
          disabled: !v,
          min: c.min ?? 0,
          max: c.max ?? 100,
          step: c.step ?? 1,
          value: p,
          onChange: (Q) => R(Number(Q.target.value))
        }
      ),
      /* @__PURE__ */ i.jsx("span", { children: c.maxLabel ?? c.max ?? 100 }),
      !c.hideValue && /* @__PURE__ */ i.jsxs("output", { "aria-hidden": "true", children: [
        p,
        c.unit || ""
      ] })
    ] }),
    h === "action" && /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: "hmi-framework-action",
        disabled: !v,
        onClick: K,
        children: c.buttonLabel || g
      }
    ),
    h === "status" && /* @__PURE__ */ i.jsx("output", { className: "hmi-framework-value", children: _ })
  ] }) });
}
function m1({ page: c, snapshot: u, store: f, onFeedback: r }) {
  return c ? c.pending ? /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-framework", children: /* @__PURE__ */ i.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ i.jsx("h2", { children: c.title }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-card hmi-framework-empty", children: [
      /* @__PURE__ */ i.jsx("h3", { children: "暂无可用内容" }),
      /* @__PURE__ */ i.jsx("p", { children: "此页面将在后续完善。" })
    ] })
  ] }) }) : /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-framework", "data-framework-page": c.sourceId, children: c.sections.map((d, h) => /* @__PURE__ */ i.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ i.jsx("h2", { children: d.title }),
    d.description && /* @__PURE__ */ i.jsx("p", { className: "hmi-framework-description", children: d.description }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-framework-card", children: d.controls.map((y, g) => /* @__PURE__ */ i.jsx(
      d1,
      {
        control: y,
        values: u.values,
        session: u.session,
        store: f,
        onFeedback: r
      },
      `${y.key || y.label}-${y.type}-${g}`
    )) })
  ] }, `${d.title}-${h}`)) }) : null;
}
const un = [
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
], h1 = {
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
}, p1 = {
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
}, jo = "var(--hmi-text-secondary)", Ra = (c, u) => (f) => c.set(u, f), it = (c, u, f) => ({ value: c, label: u, ...f ? { icon: f } : {} }), g1 = /* @__PURE__ */ i.jsx(Ht, { name: "info", className: "hmi-le-row-info" });
function li({ y: c, title: u, field: f, snapshot: r, store: d, withInfo: h = !1, ...y }) {
  return /* @__PURE__ */ i.jsxs(Fe, { y: c - 8, value: r.values[f], onChange: Ra(d, f), label: u, ...y, children: [
    u,
    h && g1
  ] });
}
function os({ y: c, children: u, ...f }) {
  return /* @__PURE__ */ i.jsx(Lt, { y: c, size: 20, lineHeight: 30, color: jo, ...f, children: u });
}
function y1({ snapshot: c, store: u }) {
  const f = c.values;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(gt, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ i.jsx(Be, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ i.jsx(At, { y: 398, width: 1030, label: "车外灯光", value: f.exteriorLightMode, onChange: Ra(u, "exteriorLightMode"), items: [
      it("off", "关闭"),
      { ...it("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...it("position", "", "position-light"), ariaLabel: "位置灯" },
      it("auto", "自动")
    ] }),
    /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: Re(1502, 398, 322, 80), "aria-pressed": f.rearFogLight, onClick: () => u.set("rearFogLight", !f.rearFogLight), children: [
      /* @__PURE__ */ i.jsx(Ht, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ i.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ i.jsx(Pe, { y: 534 }),
    /* @__PURE__ */ i.jsx(Ht, { common: !0, name: "headlight-height", style: Re(440, 590, 48, 48) }),
    /* @__PURE__ */ i.jsx(Be, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ i.jsx(At, { y: 662, label: "前照明灯高度调节", value: f.headlightHeight, onChange: Ra(u, "headlightHeight"), items: [
      it("lowest", "最低"),
      it("low", "低"),
      it("middle", "中"),
      it("high", "高"),
      it("highest", "最高")
    ] }),
    /* @__PURE__ */ i.jsx(Pe, { y: 798 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 854, value: f.intelligentHighBeam, onChange: Ra(u, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1014, value: f.rearPositionWithDrl, onChange: Ra(u, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ i.jsx(gt, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ i.jsx(At, { y: 1388, label: "伴我回家", value: f.followMeHome, onChange: Ra(u, "followMeHome"), items: [it("off", "关闭"), it("15", "15s"), it("30", "30s"), it("60", "60s")] }),
    /* @__PURE__ */ i.jsx(os, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1570 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ i.jsx(At, { y: 1692, label: "迎送宾灯光", value: f.welcomeLighting, onChange: Ra(u, "welcomeLighting"), items: [it("off", "关闭"), it("cheerful", "欢快"), it("comfort", "舒适"), it("free", "自由")] }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1828 }),
    /* @__PURE__ */ i.jsx(li, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: c, store: u }),
    /* @__PURE__ */ i.jsx(li, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: c, store: u })
  ] });
}
function v1({ snapshot: c, store: u }) {
  const f = ai("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), r = c.values;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-mask-x", style: Re(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ i.jsx("img", { src: f, alt: "", draggable: "false" }) }) }) }) }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: Re(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": r.ambientEnabled, onClick: () => u.set("ambientEnabled", !r.ambientEnabled), children: /* @__PURE__ */ i.jsx(Ht, { common: !0, name: "close" }) }),
    /* @__PURE__ */ i.jsx(ni, { y: 702, height: 468 }),
    /* @__PURE__ */ i.jsx(Be, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ i.jsx(At, { y: 800, width: 676, label: "氛围灯模式", value: r.ambientMode, onChange: Ra(u, "ambientMode"), disabled: !r.ambientEnabled, items: [it("static", "静态"), it("music", "音乐律动")] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-brightness", style: Re(1148, 800, 676, 80), children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * r.ambientBrightness) } }),
      /* @__PURE__ */ i.jsx(Ht, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: r.ambientBrightness, disabled: !r.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (d) => u.set("ambientBrightness", Number(d.target.value)) })
    ] }),
    /* @__PURE__ */ i.jsx(Pe, { y: 936 }),
    /* @__PURE__ */ i.jsx(Be, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ i.jsx(At, { y: 1058, width: 676, label: "氛围灯颜色模式", value: r.ambientColorMode, onChange: Ra(u, "ambientColorMode"), disabled: !r.ambientEnabled, items: [it("single", "单色"), it("multiple", "多色")] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-hue", style: Re(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * r.ambientHuePosition } }),
      /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: r.ambientHuePosition, disabled: !r.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (d) => u.set("ambientHuePosition", Number(d.target.value)) })
    ] })
  ] });
}
function b1({ snapshot: c, store: u, discharge: f }) {
  const r = f ? "dischargeLimit" : "chargeLimit", d = c.values[r], h = f ? 93 + (d - 15) * 6.68 : 627 + (d - 92) * 6.68;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: `hmi-le-energy-bar ${f ? "is-discharge" : ""}`, style: Re(468, 900, 676, 80), children: /* @__PURE__ */ i.jsx("div", {}) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-ticks", style: Re(f ? 524 : 842, 988, f ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: f ? 71 : 51 }, (y, g) => /* @__PURE__ */ i.jsx("i", { style: { left: g * 6, height: g === 0 || g === (f ? 70 : 30) || g === 50 && !f ? 16 : 8 } }, g)) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-limit-marker", style: Re(468 + Math.min(674, Math.max(2, h)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsxs(Lt, { x: 468 + Math.min(674, Math.max(2, h)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      d,
      "%"
    ] }),
    /* @__PURE__ */ i.jsx("input", { className: "hmi-le-limit-input", style: Re(468, 876, 676, 128), "aria-label": f ? "放电电量限值" : "充电限值", "aria-valuetext": `${d}%`, type: "range", min: "0", max: "100", step: "1", value: d, onChange: (y) => u.set(r, Number(y.target.value)) }),
    !f && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(os, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ i.jsx(os, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function c0({ snapshot: c, store: u, onFeedback: f, discharge: r = !1 }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(ni, { y: 232, height: r ? 832 : 866, children: /* @__PURE__ */ i.jsx(zo, { name: r ? "discharge" : "charge", label: r ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cltc", style: Re(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 440, size: 28, lineHeight: 42, color: jo, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ i.jsxs(Ul, { x: 468, y: 522, width: 321, onClick: () => f == null ? void 0 : f(`当前仅为原型${r ? "放" : "充"}电会话状态；未连接车辆${r ? "放" : "充"}电设备。`), children: [
      "停止",
      r ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ i.jsx(Pe, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ i.jsx(Be, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 760, size: 28, lineHeight: 42, color: jo, children: r ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ i.jsx(b1, { snapshot: c, store: u, discharge: r })
  ] });
}
function x1({ snapshot: c, store: u, onFeedback: f }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(c0, { snapshot: c, store: u, onFeedback: f }),
    /* @__PURE__ */ i.jsx(ni, { y: 1154, height: 1024 }),
    /* @__PURE__ */ i.jsx(li, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: c, store: u }),
    /* @__PURE__ */ i.jsx(Ul, { y: 1314, width: 321, corner: !0, disabled: !c.values.scheduledCharging, onClick: () => f == null ? void 0 : f("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ i.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ i.jsx("span", { children: "每天" }),
      /* @__PURE__ */ i.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1450 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ i.jsx(Ul, { y: 1572, width: 321, onClick: () => f == null ? void 0 : f("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ i.jsx(os, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ i.jsx(li, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: c, store: u, withInfo: !0 }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1898 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ i.jsx(u1, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: c.values.chargeCurrentLimit, onChange: Ra(u, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ i.jsx(os, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function S1({ snapshot: c, store: u, onFeedback: f }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(c0, { snapshot: c, store: u, onFeedback: f, discharge: !0 }),
    /* @__PURE__ */ i.jsx(ni, { y: 1120, height: 320 }),
    /* @__PURE__ */ i.jsx(li, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: c, store: u, withInfo: !0 }),
    /* @__PURE__ */ i.jsx(li, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: c, store: u, withInfo: !0 })
  ] });
}
const j1 = {
  "lights/exterior": { Component: y1, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: v1, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: x1, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: S1, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, E1 = `// Coordinates are on the full driving-mode card, including its empty right side.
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
`, A1 = `// UVs are registered to the entire Sketch card, including its empty right side.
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
`, D1 = `precision highp float;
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
`, C1 = ["sport", "eco", "comfort", "performance", "snow"], w1 = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, T1 = D1.replace("#include FLOW", E1).replace("#include ATMOSPHERE", A1);
function N1(c) {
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
    const h = new Path2D(`M348 586 Q405 562 482 560 Q592 564 715 557
      Q821 552 928 550 Q1024 545 1098 550 L1118 564 Q1135 582 1163 588
      Q1165 606 1155 624 L1123 646 Q1105 652 1098 654
      Q1080 583 1014 586 Q938 586 927 659 L916 682
      Q755 689 537 692 L509 687 Q507 609 457 590
      Q401 567 354 602 Z`);
    h.addPath(new Path2D("M484 591 L526 588 L526 598 L500 611 L485 605 Z")), h.addPath(new Path2D("M708 571 L756 568 L756 578 L708 581 Z")), h.addPath(new Path2D("M917 565 L964 560 L964 571 L917 577 Z")), f.filter = "blur(1.4px)", f.globalCompositeOperation = "lighter", f.fillStyle = "#0f0", f.fill(h, "evenodd");
  }
  return u;
}
function z1(c) {
  const u = document.createElement("canvas");
  u.width = 128, u.height = 64;
  const f = u.getContext("2d");
  f.fillStyle = "#19181a", f.fillRect(0, 0, u.width, u.height), f.drawImage(c, 540, 767, 378, 88, 0, 0, u.width, u.height);
  const { data: r } = f.getImageData(0, 0, u.width, u.height), d = new Uint8Array(u.width * u.height);
  for (let h = 0; h < u.height; h++) {
    const y = h * u.width;
    let g = 0, v = 0;
    for (let A = 0; A < u.width; A++) {
      const _ = (y + A) * 4, R = Math.round(0.21 * r[_] + 0.72 * r[_ + 1] + 0.07 * r[_ + 2]);
      d[y + A] = R, g += R, v += R * R;
    }
    const p = g / u.width, E = Math.sqrt(Math.max(16, v / u.width - p * p));
    for (let A = 0; A < u.width; A++)
      d[y + A] = Math.min(255, Math.max(0, 128 + 47 * (d[y + A] - p) / E));
  }
  return { width: u.width, height: u.height, values: d };
}
function M1(c, u) {
  const f = u.createProgram(), r = [];
  for (const [Q, V] of [[u.VERTEX_SHADER, w1], [u.FRAGMENT_SHADER, T1]]) {
    const te = u.createShader(Q);
    u.shaderSource(te, V), u.compileShader(te), u.attachShader(f, te), r.push(te);
  }
  u.linkProgram(f);
  const d = u.getProgramParameter(f, u.LINK_STATUS), h = d ? "" : r.map((Q) => u.getShaderInfoLog(Q)).join(`
`) + u.getProgramInfoLog(f);
  if (r.forEach((Q) => u.deleteShader(Q)), !d)
    throw u.deleteProgram(f), new Error(h);
  u.useProgram(f);
  const y = u.createBuffer();
  u.bindBuffer(u.ARRAY_BUFFER, y), u.bufferData(u.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), u.STATIC_DRAW);
  const g = u.getAttribLocation(f, "point");
  u.enableVertexAttribArray(g), u.vertexAttribPointer(g, 2, u.FLOAT, !1, 0, 0);
  const v = ["uArt", "uMask", "uPrevious", "uRoad"].map((Q, V) => {
    const te = u.createTexture();
    return u.activeTexture(u.TEXTURE0 + V), u.bindTexture(u.TEXTURE_2D, te), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.LINEAR), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, u.LINEAR), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, 1, 1, 0, u.RGBA, u.UNSIGNED_BYTE, new Uint8Array(4)), u.uniform1i(u.getUniformLocation(f, Q), V), te;
  }), p = u.getUniformLocation(f, "uMode"), E = u.getUniformLocation(f, "uTime"), A = u.getUniformLocation(f, "uHandoff"), _ = u.getUniformLocation(f, "uWheelPace"), R = u.getUniformLocation(f, "uCard"), Z = u.getUniformLocation(f, "uLight");
  let K = null, X = !1, M = !1;
  return {
    use(Q, V, te, $, me) {
      if (Q === K) return;
      X = !!K, [v[0], v[2]] = [v[2], v[0]], u.activeTexture(u.TEXTURE2), u.bindTexture(u.TEXTURE_2D, v[2]), K = Q;
      const W = C1.indexOf(V);
      if ([Q, N1(W)].forEach((q, ee) => {
        u.activeTexture(u.TEXTURE0 + ee), u.bindTexture(u.TEXTURE_2D, v[ee]), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, u.RGBA, u.UNSIGNED_BYTE, q);
      }), W === 0 && (u.uniform2f(_, te, $), !M)) {
        const q = z1(Q);
        u.activeTexture(u.TEXTURE3), u.bindTexture(u.TEXTURE_2D, v[3]), u.texImage2D(u.TEXTURE_2D, 0, u.LUMINANCE, q.width, q.height, 0, u.LUMINANCE, u.UNSIGNED_BYTE, q.values), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.MIRRORED_REPEAT), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.MIRRORED_REPEAT), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.LINEAR_MIPMAP_LINEAR), u.generateMipmap(u.TEXTURE_2D), M = !0;
      }
      me ? u.uniform3f(R, 238 / 255, 242 / 255, 252 / 255) : u.uniform3f(R, 0.098, 0.094, 0.102), u.uniform1f(Z, Number(me)), u.uniform1i(p, W);
    },
    resize() {
      const Q = c.getBoundingClientRect(), V = Math.min(devicePixelRatio, 2), te = Math.max(1, Math.min(1564, Math.round(Q.width * V))), $ = Math.max(1, Math.min(1044, Math.round(Q.height * V)));
      (c.width !== te || c.height !== $) && (c.width = te, c.height = $), u.viewport(0, 0, te, $);
    },
    draw(Q) {
      const V = Math.min(1, Q / 0.32);
      u.uniform1f(A, X ? 1 - V * V * (3 - 2 * V) : 0), u.uniform1f(E, Q), u.drawArrays(u.TRIANGLES, 0, 3);
    },
    dispose() {
      v.forEach((Q) => u.deleteTexture(Q)), u.deleteBuffer(y), u.deleteProgram(f);
    }
  };
}
function B1({ image: c, mode: u, visible: f, wheelPeriod: r, wheelRise: d, light: h }) {
  const y = U.useRef(null), g = U.useRef(null), v = U.useRef(null);
  return U.useLayoutEffect(() => {
    var p;
    g.current = { image: c, mode: u, visible: f, wheelPeriod: r, wheelRise: d, light: h }, (p = v.current) == null || p.call(v);
  }, [c, u, f, r, d, h]), U.useLayoutEffect(() => {
    const p = y.current, E = matchMedia("(prefers-reduced-motion:reduce)");
    let A = null, _ = null, R = 0, Z = 0, K = 0, X = null, M = !1;
    function Q() {
      cancelAnimationFrame(R), R = 0, Z = 0;
    }
    function V(W) {
      Z && (K += Math.min(0.08, (W - Z) / 1e3)), Z = W, _.draw(K), R = requestAnimationFrame(V);
    }
    function te() {
      const { image: W, mode: q, visible: ee, wheelPeriod: O, wheelRise: w, light: F } = g.current;
      if (!W || !ee || E.matches || M) {
        Q();
        return;
      }
      if (!_) {
        if (A = p.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !A || A.isContextLost()) return;
        try {
          _ = M1(p, A);
        } catch (ae) {
          console.error("Driving light shader", ae), M = !0;
          return;
        }
      }
      X !== W && (_.use(W, q, O, w, F), X = W, K = 0, Z = 0), _.resize(), _.draw(K), R || (R = requestAnimationFrame(V));
    }
    const $ = (W) => {
      W.preventDefault(), Q(), _ = null, X = null;
    }, me = () => {
      M = !1, te();
    };
    return v.current = te, E.addEventListener("change", te), window.addEventListener("resize", te), p.addEventListener("webglcontextlost", $), p.addEventListener("webglcontextrestored", me), te(), () => {
      Q(), v.current = null, E.removeEventListener("change", te), window.removeEventListener("resize", te), p.removeEventListener("webglcontextlost", $), p.removeEventListener("webglcontextrestored", me), _ == null || _.dispose(), A && queueMicrotask(() => {
        var W;
        p.isConnected || (W = A.getExtension("WEBGL_lose_context")) == null || W.loseContext();
      });
    };
  }, []), /* @__PURE__ */ i.jsx("canvas", { ref: y, className: "hmi-mode-light", "aria-hidden": "true" });
}
const u0 = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, ro = "/hmi-assets/settings/cars";
let Oc;
function L1(c) {
  if (Oc) return Oc;
  const u = c.naturalWidth / 4, f = 2 * Math.PI / (80 * u0.sport.period);
  return Oc = [0, 1].map((r) => {
    const d = document.createElement("canvas");
    d.width = d.height = u;
    const h = d.getContext("2d");
    h.translate(u / 2, u / 2), h.beginPath(), h.arc(0, 0, u / 2, 0, 2 * Math.PI), h.clip(), h.globalCompositeOperation = "lighter";
    const y = 32;
    for (let g = 0; g < y; g++) {
      const v = (g + 0.5) / y;
      h.globalAlpha = (0.44 + 1.68 * (1 - v) ** 2) / y, h.save(), h.rotate(v * f), h.drawImage(c, u, r * u, u, u, -u / 2, -u / 2, u, u), h.restore();
    }
    return d;
  }), Oc;
}
function R1({ surface: c }) {
  const u = U.useRef(null);
  return U.useLayoutEffect(() => {
    u.current.getContext("2d").drawImage(c, 0, 0);
  }, [c]), /* @__PURE__ */ i.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ i.jsx("canvas", { ref: u, width: c.width, height: c.height }),
    /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function kh({ axle: c, rear: u, reflected: f, shutter: r }) {
  const [d, h, y, g, v] = c, p = {
    left: `${(d + 0.5 - y) / 2172 * 100}%`,
    top: `${((f ? v : h) + 0.5) / 1044 * 100}%`,
    width: `${2 * y / 2172 * 100}%`,
    "--wheel-projection": g / y * (f ? 0.82 : 1),
    "--axle-row": u ? "100%" : "0%"
  };
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (f ? " hmi-wheel-reflection" : ""), style: p, children: [
    (!f || !r) && /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-wheel-face", children: r ? /* @__PURE__ */ i.jsx(R1, { surface: r }) : /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !f && /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function O1({ mode: c }) {
  const u = U.useRef(null), f = U.useContext(No), r = `${ro}/${c.key}${f ? "-light" : ""}.webp`, [d, h] = U.useState(!1), [y, g] = U.useState(() => ({ mode: c, light: f, src: r, moving: !1 }));
  U.useEffect(() => {
    let Z = !0;
    const K = new Image(), X = new Image();
    return K.src = r, X.src = `${ro}/wheels/${c.key}.webp`, Promise.all([K.decode(), X.decode().then(() => !0, () => !1)]).then(([, M]) => {
      Z && g({
        mode: c,
        light: f,
        src: r,
        moving: M,
        image: K,
        shutters: M && c.key === "sport" ? L1(X) : null
      });
    }).catch(() => {
      Z && g({ mode: c, light: f, src: r, moving: !1 });
    }), () => {
      Z = !1;
    };
  }, [c, f, r]), U.useEffect(() => {
    let Z = !1;
    const K = () => h(Z && !document.hidden), X = new IntersectionObserver(([M]) => {
      Z = M.isIntersecting, K();
    });
    return X.observe(u.current), document.addEventListener("visibilitychange", K), () => {
      X.disconnect(), document.removeEventListener("visibilitychange", K);
    };
  }, []);
  const { key: v, title: p } = y.mode, { axles: E, period: A, rise: _, reflection: R } = u0[v];
  return /* @__PURE__ */ i.jsxs("div", { ref: u, className: "hmi-driving-art", "data-light": y.light, "data-running": d, style: {
    "--wheel-atlas": `url("${ro}/wheels/${v}.webp")`,
    "--wheel-period": `${A}s`,
    "--wheel-rise": `${_}s`,
    "--launch-end": `${-180 * _ / A}deg`,
    "--reflection-strength": R
  }, children: [
    /* @__PURE__ */ i.jsx(zo, { name: v, src: y.src, label: `${p}模式车模` }),
    /* @__PURE__ */ i.jsx(B1, { image: y.image, light: y.light, mode: v, visible: d, wheelPeriod: A, wheelRise: _ }),
    y.moving && /* @__PURE__ */ i.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: E.map((Z, K) => {
      var X, M;
      return /* @__PURE__ */ i.jsxs(rn.Fragment, { children: [
        /* @__PURE__ */ i.jsx(kh, { axle: Z, rear: K === 1, shutter: (X = y.shutters) == null ? void 0 : X[K] }),
        /* @__PURE__ */ i.jsx(kh, { axle: Z, rear: K === 1, shutter: (M = y.shutters) == null ? void 0 : M[K], reflected: !0 })
      ] }, K);
    }) }, v)
  ] });
}
const r0 = (c) => `/hmi-assets/settings/detail-driving/${c}.png`, o0 = (c) => `/hmi-assets/settings/detail-driving/${c}-light.webp`, kl = (c, u) => c.map((f, r) => ({ value: f, label: u[r] })), Uh = kl(["low", "middle", "high"], ["低", "中", "高"]), oo = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function cs({ y: c, children: u }) {
  return /* @__PURE__ */ i.jsx(Lt, { y: c, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: u });
}
function _c(c) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ i.jsx(Fe, { ...c, style: { height: 112 } }) });
}
function _1({ value: c, onChange: u }) {
  const f = oo.find((r) => r.key === c) || oo[0];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(gt, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ i.jsx(O1, { mode: f }) }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: f.title }),
    /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ...Re(552, 287, 8, 8), background: f.color } }),
    /* @__PURE__ */ i.jsx(s0, { src: r0(`word-${f.key}`), lightSrc: o0(`word-${f.key}`), x: 570, y: 268, width: f.wordWidth, height: 53 }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ...Re(468, 342, 130, 48), "--mode-color": f.color }, children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ i.jsx(Ht, { name: "check", common: !0, style: f.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: f.description }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: Re(1436, 264, 360, 576), children: oo.map((r) => /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-pressed": c === r.key, onClick: () => u(r.key), children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ i.jsx(Ht, { name: `mode-${r.key}`, common: !0 }) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-label", children: r.title }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-summary", children: r.summary })
    ] }, r.key)) })
  ] });
}
function k1({ snapshot: c, store: u }) {
  const f = c.values, r = (d) => (h) => u.set(d, h);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ i.jsx(_1, { value: f.drivingMode, onChange: r("drivingMode") }),
    /* @__PURE__ */ i.jsx(gt, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ i.jsx(At, { y: 1114, value: f.regenerationLevel, onChange: r("regenerationLevel"), label: "能量回收等级", items: [...Uh, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ i.jsx(cs, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1296 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ i.jsx(At, { y: 1418, width: 1030, value: f.powerMode, onChange: r("powerMode"), label: "动力模式", items: kl(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ i.jsx(cs, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ i.jsx(_c, { y: 1576, value: f.forceElectric, onChange: r("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ i.jsx(gt, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ i.jsx(At, { y: 1934, width: 1030, value: f.suspensionHeight, onChange: r("suspensionHeight"), label: "悬架高度", items: Uh, disabled: f.suspensionServiceMode }) }),
    /* @__PURE__ */ i.jsx(cs, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ i.jsx(_c, { y: 2092, value: f.speedAdaptiveSuspension, onChange: r("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2236, value: f.easyLoading, onChange: r("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ i.jsx(_c, { y: 2396, value: f.easyEntrySuspension, onChange: r("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2540, value: f.suspensionServiceMode, onChange: r("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ i.jsx(gt, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2848, value: f.electronicParking, onChange: r("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 3008, value: f.stabilityControl, onChange: r("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 3168, value: f.hillDescent, onChange: r("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ i.jsx(_c, { y: 3328, value: f.comfortStop, onChange: r("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 3472, value: f.crabMode, onChange: r("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ i.jsx(Pe, { y: 3656 }),
    /* @__PURE__ */ i.jsx(Be, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ i.jsx(At, { y: 3778, width: 676, value: f.autoHoldActivation, onChange: r("autoHoldActivation"), label: "自动驻车", items: kl(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ i.jsx(cs, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function sn({ name: c, y: u }) {
  return /* @__PURE__ */ i.jsx(s0, { src: r0(c), lightSrc: o0(c), x: 1348, y: u, width: 476, height: 180, className: "hmi-adas-figure" });
}
function U1({ snapshot: c, store: u }) {
  const f = c.values, r = (d) => (h) => u.set(d, h);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ i.jsx(gt, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 348, value: f.forwardCollisionWarning, onChange: r("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ i.jsx(sn, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ i.jsx(Be, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ i.jsx(At, { y: 574, width: 1030, value: f.forwardWarningSensitivity, onChange: r("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !f.forwardCollisionWarning, items: kl(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ i.jsx(Pe, { y: 710 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 766, value: f.automaticEmergencyBraking, onChange: r("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ i.jsx(sn, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ i.jsx(Pe, { y: 950 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1006, value: f.emergencySteering, onChange: r("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ i.jsx(sn, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ i.jsx(gt, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1314, value: f.rearCollisionWarning, onChange: r("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ i.jsx(sn, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1498 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1554, value: f.lowSpeedEmergencyBraking, onChange: r("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ i.jsx(sn, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ i.jsx(gt, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1862, value: f.laneDepartureAssist, onChange: r("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ i.jsx(sn, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ i.jsx(Be, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ i.jsx(At, { y: 2088, width: 676, value: f.laneAssistMode, onChange: r("laneAssistMode"), label: "车道偏离辅助模式", disabled: !f.laneDepartureAssist, items: kl(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ i.jsx(Be, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ i.jsx(At, { y: 2266, width: 676, value: f.laneWarningMode, onChange: r("laneWarningMode"), label: "车道偏离报警方式", disabled: !f.laneDepartureAssist, items: kl(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ i.jsx(Pe, { y: 2402 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2458, value: f.emergencyLaneKeeping, onChange: r("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ i.jsx(sn, { name: "lane-keeping", y: 2426 })
  ] });
}
function H1({ value: c, onChange: u }) {
  const f = c <= 50 ? 342 * c / 50 : 342 + 326 * (c - 50) / 50;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-center-brightness", style: Re(440, 330, 676, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-center-brightness-fill", style: { width: f } }),
    /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c, "aria-label": "中控屏亮度调节", onChange: (r) => u(Number(r.target.value)) })
  ] });
}
function q1({ snapshot: c, store: u, onFeedback: f }) {
  const r = c.values, d = (h) => (y) => u.set(h, y);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ i.jsx(ni, { y: 232, height: 1030 }),
    /* @__PURE__ */ i.jsx(Be, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ i.jsx(H1, { value: r.centerBrightness, onChange: d("centerBrightness") }),
    /* @__PURE__ */ i.jsx(Ul, { x: 1148, y: 330, width: 322, onClick: () => f == null ? void 0 : f("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ i.jsx(Pe, { y: 466 }),
    /* @__PURE__ */ i.jsx(Be, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ i.jsx(At, { y: 588, width: 1030, value: r.systemTheme, onChange: d("systemTheme"), label: "系统主题", items: kl(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ i.jsx(cs, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ i.jsx(Pe, { y: 770 }),
    /* @__PURE__ */ i.jsx(Be, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ i.jsx(At, { y: 892, width: 676, value: r.timeFormat, onChange: d("timeFormat"), label: "时间制式", items: kl(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1028 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ i.jsx(Ul, { y: 1150, onClick: () => f == null ? void 0 : f("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const Y1 = {
  "driving/main": { Component: k1, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: U1, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: q1, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, _l = (c) => `/hmi-assets/settings/detail-sound/${c}.png`, Eo = (c) => `/hmi-assets/settings/detail-sound/${c}-light.webp`, Mo = "var(--hmi-text-secondary)", Hh = (c, u) => c.map((f, r) => ({ value: f, label: u[r] }));
function f0() {
  const c = [
    ["interior", 0.04, 2, 0],
    ["fridge", -0.02, 1, 0],
    ["device", 0.02, 0.52, 0],
    ["lamp", -0.02, 0.52, 0],
    ["glow", 0, 2, 135],
    ["glow-soft", 0, 2, 138.6188214026187]
  ];
  return /* @__PURE__ */ i.jsx("svg", { width: "0", height: "0", "aria-hidden": "true", className: "hmi-sds-filter-definitions", children: /* @__PURE__ */ i.jsx("defs", { children: c.map(([u, f, r, d]) => /* @__PURE__ */ i.jsxs("filter", { id: `hmi-sds-${u}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB", children: [
    /* @__PURE__ */ i.jsx("feColorMatrix", { type: "hueRotate", values: d }),
    /* @__PURE__ */ i.jsx("feColorMatrix", { type: "saturate", values: r }),
    /* @__PURE__ */ i.jsxs("feComponentTransfer", { children: [
      /* @__PURE__ */ i.jsx("feFuncR", { type: "linear", slope: "1", intercept: f }),
      /* @__PURE__ */ i.jsx("feFuncG", { type: "linear", slope: "1", intercept: f }),
      /* @__PURE__ */ i.jsx("feFuncB", { type: "linear", slope: "1", intercept: f })
    ] }),
    u === "glow-soft" && /* @__PURE__ */ i.jsx("feGaussianBlur", { stdDeviation: "14.4814814814815" })
  ] }, u)) }) });
}
function G1({ x: c, y: u, label: f, field: r, icon: d, snapshot: h, store: y }) {
  const g = h.values[r], v = g <= 50 ? g / 50 * 342 : 342 + (g - 50) / 50 * 326;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-volume", style: Re(c, u, 676, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-volume-fill", style: { width: v } }),
    /* @__PURE__ */ i.jsx(Ht, { name: d, common: !0, className: "hmi-sds-volume-icon" }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: g }),
    /* @__PURE__ */ i.jsx(
      "input",
      {
        type: "range",
        min: "0",
        max: "100",
        step: "1",
        value: g,
        "aria-label": `${f}音量`,
        "aria-valuetext": `${g}${r === "mediaVolume" && h.session.muted ? "，已静音" : ""}`,
        onChange: (p) => y.set(r, Number(p.target.value))
      }
    )
  ] });
}
function Q1({ snapshot: c, store: u }) {
  const { values: f } = c, r = (d, h, y, g) => /* @__PURE__ */ i.jsx(Fe, { y: g ? y : y - 8, value: f[d], onChange: (v) => u.set(d, v), description: g, children: h }, d);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ i.jsx(gt, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([d, h, y, g, v]) => /* @__PURE__ */ i.jsxs(rn.Fragment, { children: [
      /* @__PURE__ */ i.jsx(Be, { x: d, y: h, info: !1, children: y }),
      /* @__PURE__ */ i.jsx(G1, { x: d, y: h + 66, label: y, field: g, icon: v, snapshot: c, store: u })
    ] }, g)),
    /* @__PURE__ */ i.jsx(gt, { title: "舱内声音", y: 760, height: 1136 }),
    r("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    r("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    r("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    r("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    r("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ i.jsx(Pe, { y: 1676 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ i.jsx(At, { y: 1798, width: 1030, label: "仪表提示音", items: Hh(["low", "middle", "high"], ["低", "中", "高"]), value: f.clusterPromptVolume, onChange: (d) => u.set("clusterPromptVolume", d) }),
    /* @__PURE__ */ i.jsx(Lt, { y: 1894, size: 20, lineHeight: 30, color: Mo, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ i.jsx(gt, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    r("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    r("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    r("duckMediaForDoor", "开门时压低媒体音量", 2392),
    r("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ i.jsx(gt, { title: "舱外声音", y: 2736, height: 192 }),
    r("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ i.jsx(gt, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ i.jsx(Be, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ i.jsx(At, { y: 3202, width: 1030, label: "驾驶辅助播报", items: Hh(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: f.assistAnnouncement, onChange: (d) => u.set("assistAnnouncement", d) }),
    r("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function fo({ y: c, label: u, field: f, items: r, values: d, store: h, disabled: y = !1, onFeedback: g }) {
  return /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u, children: r.map(([v, p, E], A) => /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: Re(440 + A % 3 * 236, c + Math.floor(A / 3) * 104, 204, 80),
      "aria-pressed": d[f] === v,
      disabled: y,
      onClick: () => {
        h.set(f, v), E && (g == null || g(`${p}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        p,
        E && /* @__PURE__ */ i.jsx(Ht, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    v
  )) });
}
function V1() {
  const c = ai(_l("sound-interior"), Eo("sound-interior"));
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-art-clip", style: Re(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ i.jsx("img", { src: c, alt: "", draggable: "false", className: "hmi-sds-interior" }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: `url(${_l("sound-wave")})`, WebkitMaskImage: `url(${_l("sound-wave")})` } }),
    /* @__PURE__ */ i.jsx("img", { src: _l("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ i.jsx("img", { src: _l("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function X1({ snapshot: c, store: u, onFeedback: f }) {
  const { values: r } = c;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ i.jsx(f0, {}),
    /* @__PURE__ */ i.jsx(gt, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ i.jsx(V1, {}),
    /* @__PURE__ */ i.jsx(Be, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ i.jsx(fo, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: r, store: u }),
    /* @__PURE__ */ i.jsx(Lt, { y: 614, size: 20, lineHeight: 30, color: Mo, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ i.jsx(Pe, { y: 700, width: 676 }),
    /* @__PURE__ */ i.jsx(Be, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 822, value: r.intelligentSoundFocus, onChange: (d) => u.set("intelligentSoundFocus", d), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ i.jsx(fo, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: r, store: u, disabled: r.intelligentSoundFocus, onFeedback: f }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1214, width: 676 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1336, value: r.aiMusicStyleAdaptation, onChange: (d) => u.set("aiMusicStyleAdaptation", d), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ i.jsx(fo, { y: 1488, label: "声场音色", field: "soundTone", items: [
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
const Z1 = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function K1({ snapshot: c, store: u, onFeedback: f }) {
  const r = ai(_l("devices-interior"), Eo("devices-interior")), d = ai(_l("devices-shadow"), Eo("devices-shadow"));
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ i.jsx(f0, {}),
    /* @__PURE__ */ i.jsx(gt, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-art-clip", style: Re(408, 204, 1448, 1322), children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ i.jsx("img", { src: d, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ i.jsx("img", { src: r, alt: "", draggable: "false", className: "hmi-sds-device-interior", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ i.jsx(Be, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ i.jsx(Be, { y: 710, info: !1, children: "智能家居" }),
    Z1.map(([h, y, g, v, p, E, A]) => /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-device", style: Re(440, g, 676, 132), children: [
      /* @__PURE__ */ i.jsx("img", { src: _l(v), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + E, top: 16 + E, width: p, height: p, filter: `url(#hmi-sds-${A})` } }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-device-name", children: y }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-device-state", children: c.values[h] ? "已开启" : "已关机" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": y, "aria-checked": c.values[h], onClick: () => {
        u.set(h, !c.values[h]), f("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ i.jsx(Ht, { name: "close", common: !0 }) })
    ] }, h)),
    /* @__PURE__ */ i.jsx(Pe, { y: 654, width: 676 }),
    /* @__PURE__ */ i.jsx(Pe, { y: 1292, width: 676 }),
    /* @__PURE__ */ i.jsx(Be, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ i.jsx(Ul, { y: 1414, width: 322, onClick: () => f("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ i.jsx(Ul, { x: 794, y: 1414, width: 322, onClick: () => f("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function $1({ snapshot: c, store: u, onFeedback: f }) {
  const { values: r } = c;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ i.jsx(gt, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ i.jsx(zo, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ i.jsx(Be, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ i.jsx(Lt, { x: 468, y: 412, color: Mo, children: "已是最新版本" }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-sds-version-link", style: Re(644, 412, 96, 36), onClick: () => f("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ i.jsx(Fe, { x: 468, y: 480, width: 1328, value: r.automaticUpdate, onChange: (d) => u.set("automaticUpdate", d), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ i.jsx(Fe, { x: 468, y: 632, width: 1328, value: r.downloadUpdateWhenLocked, onChange: (d) => u.set("downloadUpdateWhenLocked", d), children: "锁车下载更新包" }),
    /* @__PURE__ */ i.jsx(gt, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ i.jsx(Be, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((d, h) => /* @__PURE__ */ i.jsx(Fe, { x: 468, y: d, width: 1328, label: `信息隐藏${h ? "（第二处原稿入口）" : ""}`, value: r.hidePersonalInformation, onChange: (y) => u.set("hidePersonalInformation", y), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, d)),
    /* @__PURE__ */ i.jsx(gt, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ i.jsx(Be, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ i.jsx(Ul, { x: 468, y: 1556, width: 322, onClick: () => f("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const J1 = {
  "sound/volume": { Component: Q1, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: X1, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: K1, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: $1, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, F1 = (c) => `/hmi-assets/settings/icons/${c}.svg`, W1 = { quick: 2698, doors: 3560 }, I1 = { ...j1, ...Y1, ...J1 }, sl = (c, u, f, r) => ({ left: c - 408, top: u - 128, width: f, height: r });
function fs({ name: c, ...u }) {
  return /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: F1(c), draggable: "false", alt: "", ...u });
}
function ti({ title: c, y: u, height: f }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("h2", { className: "hmi-settings-section-title", style: sl(408, u, 1448, 36), children: c }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-card", style: sl(408, u + 60, 1448, f) })
  ] });
}
function Bt({ children: c, y: u, info: f = !0 }) {
  return /* @__PURE__ */ i.jsxs("h3", { className: "hmi-setting-title", style: sl(440, u), children: [
    c,
    f && /* @__PURE__ */ i.jsx(fs, { name: "info" })
  ] });
}
function ja({ y: c, full: u = !1 }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-divider", style: sl(440, c - 0.5, u ? 1416 : 1384, 1) });
}
function Ao({ children: c, y: u }) {
  return /* @__PURE__ */ i.jsx("p", { className: "hmi-setting-hint", style: sl(440, u, 1384, 30), children: c });
}
function il({ children: c, label: u, x: f = 440, y: r, width: d = 320, icon: h, corner: y, onClick: g }) {
  return /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action", style: sl(f, r, d, 80), "aria-label": u || c, onClick: g, children: [
    h && /* @__PURE__ */ i.jsx(fs, { name: h }),
    /* @__PURE__ */ i.jsx("span", { children: c }),
    y && /* @__PURE__ */ i.jsx(fs, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function d0({ children: c, label: u, y: f, value: r, onChange: d, description: h, icon: y = !1 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `hmi-setting-toggle-row ${h ? "has-description" : ""}`, style: sl(440, f, 1384, 128), children: [
    /* @__PURE__ */ i.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": r, "aria-label": u || c, onClick: () => d(!r), children: /* @__PURE__ */ i.jsx("span", {}) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        y && /* @__PURE__ */ i.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ i.jsx(fs, { name: "wiper-row" }) }),
        c
      ] }),
      h && /* @__PURE__ */ i.jsx("p", { children: h })
    ] })
  ] });
}
function m0({ label: c, items: u, value: f, onChange: r, y: d, width: h = 1384 }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-setting-segments", style: sl(440, d, h, 80), role: "group", "aria-label": c, children: u.map((y, g) => /* @__PURE__ */ i.jsx("button", { type: "button", "aria-pressed": f === g, onClick: () => r(g), children: y }, y)) });
}
function mo({ label: c, value: u, onChange: f, y: r, min: d = 0, max: h = 100, width: y = 676 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-slider", style: sl(440, r, y, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-min", children: d === 0 ? "关闭" : `${d}%` }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-max", children: d === 0 ? "开启" : `${h}%` }),
    /* @__PURE__ */ i.jsxs("output", { "aria-hidden": "true", style: { left: (y - 145) / 2 }, children: [
      u,
      "%"
    ] }),
    /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": c, "aria-valuetext": `${u}%`, min: d, max: h, step: 1, value: u, onChange: (g) => f(Number(g.target.value)) })
  ] });
}
function P1({ values: c, store: u, onFeedback: f }) {
  const r = (d, h, y, g = {}) => /* @__PURE__ */ i.jsx(d0, { y, value: c[d], onChange: (v) => u.set(d, v), ...g, children: h }, d);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(ti, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ i.jsx(il, { y: 302, corner: !0, onClick: () => f("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ i.jsx(ja, { y: 438, full: !0 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ i.jsx(il, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => f("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ i.jsx(Ao, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ i.jsx(ti, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ i.jsx(m0, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: c.wiperSensitivity, onChange: (d) => u.set("wiperSensitivity", d) }),
    /* @__PURE__ */ i.jsx(Ao, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ i.jsx(ja, { y: 1114 }),
    r("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ i.jsx(ti, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1478, children: "座椅迎宾" }),
    r("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ i.jsx(ja, { y: 1712 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1768, children: "无线充电" }),
    r("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ i.jsx(ja, { y: 2002 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2058, children: "哨兵模式" }),
    r("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ i.jsx(ja, { y: 2292 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2348, children: "洗车模式" }),
    r("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function ey({ values: c, vehicle: u, store: f, onFeedback: r }) {
  const d = (y, g, v, p) => /* @__PURE__ */ i.jsx(d0, { y: v, label: p, value: c[y], onChange: (E) => f.set(y, E), children: g }, y), h = (y, g) => {
    f.command(y), r(g);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(ti, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 236, children: "车窗" }),
    /* @__PURE__ */ i.jsx(il, { y: 302, width: 322, icon: "windows-open", onClick: () => h("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ i.jsx(il, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => h("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ i.jsx(il, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => h("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    d("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ i.jsx(ja, { y: 574 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 630, children: "天窗" }),
    /* @__PURE__ */ i.jsx(mo, { label: "天窗开度", y: 696, value: c.sunroof, onChange: (y) => f.set("sunroof", y) }),
    /* @__PURE__ */ i.jsx(il, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => h("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ i.jsx(ja, { y: 832 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ i.jsx(mo, { label: "遮阳帘开度", y: 954, value: c.sunshade, onChange: (y) => f.set("sunshade", y) }),
    /* @__PURE__ */ i.jsx(ja, { y: 1090 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ i.jsx(il, { y: 1212, width: 322, icon: "trunk-open", onClick: () => h("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ i.jsx(il, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => h("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ i.jsx(ja, { y: 1348 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ i.jsx(mo, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: c.trunkHeight, onChange: (y) => f.set("trunkHeight", y) }),
    /* @__PURE__ */ i.jsx(ti, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ i.jsx(il, { y: 1796, icon: "lock", label: "上锁", onClick: () => h("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ i.jsx(ja, { y: 1932 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ i.jsx(m0, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: c.unlockMode === "driver" ? 0 : 1, onChange: (y) => f.set("unlockMode", y === 0 ? "driver" : "all") }),
    /* @__PURE__ */ i.jsx(Ao, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    d("parkUnlock", "P挡解锁", 2204),
    d("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ i.jsx(ti, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2648, children: "远程钥匙" }),
    d("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    d("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ i.jsx(ja, { y: 3026 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 3082, children: "蓝牙钥匙" }),
    d("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    d("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function ty({ open: c, page: u, onPageChange: f, store: r, snapshot: d, onFeedback: h }) {
  const y = U.useRef(null), g = U.useRef(null), v = un.find((V) => V.key === u) || un[0], p = d.navigation.subpages[v.key] || v.tabs[0].key, E = v.tabs, A = U.useRef(null), _ = E.length > 1, R = u === "quick" || u === "doors", Z = h1[`${v.key}/${p}`], K = I1[`${v.key}/${p}`], X = K == null ? void 0 : K.Component, M = (K == null ? void 0 : K.originY) ?? (_ ? 220 : 128);
  U.useLayoutEffect(() => {
    if (!c) {
      A.current = null;
      return;
    }
    const V = y.current;
    V.scrollTop = r.getScroll(v.key, p);
    const te = E.findIndex(($) => $.key === p);
    if (A.current) {
      const $ = A.current.category === v.key ? Math.sign(te - A.current.index) : 0;
      V.style.setProperty("--settings-offset", $ * 16 + "px"), V.dataset.arrive = "true";
    } else
      delete V.dataset.arrive;
    A.current = { category: v.key, index: te };
  }, [v.key, p, c, r, E]), U.useLayoutEffect(() => {
    if (!c) return;
    const V = g.current, te = V == null ? void 0 : V.querySelector('[aria-current="page"]');
    te && (V.scrollTop = Math.max(0, te.offsetTop + te.offsetHeight - V.clientHeight));
  }, [v.key, c]);
  const Q = (V) => {
    var me;
    const te = E.findIndex((W) => W.key === p), $ = V.key === "Home" ? 0 : V.key === "End" ? E.length - 1 : V.key === "ArrowRight" ? (te + 1) % E.length : V.key === "ArrowLeft" ? (te + E.length - 1) % E.length : -1;
    $ < 0 || (V.preventDefault(), f(v.key, E[$].key), (me = V.currentTarget.querySelectorAll('[role="tab"]')[$]) == null || me.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ i.jsx(No.Provider, { value: d.values.systemTheme === "light", children: /* @__PURE__ */ i.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !c, hidden: !c, children: [
    /* @__PURE__ */ i.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ i.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: g, children: un.map(({ key: V, title: te }) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        "aria-current": u === V ? "page" : void 0,
        onClick: () => f(V),
        children: [
          /* @__PURE__ */ i.jsx(fs, { name: `nav-${V}` }),
          /* @__PURE__ */ i.jsx("span", { children: te })
        ]
      },
      V
    )) }),
    _ && /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${v.title}分类`, onKeyDown: Q, children: E.map((V) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${v.key}-${V.key}`,
        "aria-selected": p === V.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: p === V.key ? 0 : -1,
        onClick: () => f(v.key, V.key),
        children: V.title
      },
      V.key
    )) }),
    /* @__PURE__ */ i.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${_ ? " has-tabs" : ""}`,
        ref: y,
        style: K != null && K.originY ? { top: M, height: 980 - M } : void 0,
        role: _ ? "tabpanel" : "region",
        "aria-label": `${v.title}设置内容`,
        tabIndex: 0,
        onScroll: (V) => {
          c && r.setScroll(v.key, p, V.currentTarget.scrollTop);
        },
        children: R ? /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-long-content", style: { height: W1[u] - 228 }, children: u === "quick" ? /* @__PURE__ */ i.jsx(P1, { ...d, store: r, onFeedback: h }) : /* @__PURE__ */ i.jsx(ey, { ...d, store: r, onFeedback: h }) }) : X ? /* @__PURE__ */ i.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": K.sourceId,
            style: { height: K.height - M - 100, "--hmi-settings-origin-y": `${M}px` },
            children: /* @__PURE__ */ i.jsx(X, { snapshot: d, store: r, onFeedback: h })
          }
        ) : /* @__PURE__ */ i.jsx(m1, { page: Z, snapshot: d, store: r, onFeedback: h })
      },
      v.key + "/" + p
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
], ay = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], ho = /* @__PURE__ */ new WeakMap(), nl = (c, u, f, r) => ({ left: c, top: u - 88, width: f, height: r }), po = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function Do({ name: c, colored: u = !1, className: f = "", style: r }) {
  const d = `${So}${c}.svg`;
  return u ? /* @__PURE__ */ i.jsx("img", { src: d, alt: "", draggable: "false", className: `hmi-music-icon ${f}`, style: r }) : /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${f}`, style: { maskImage: `url(${d})`, WebkitMaskImage: `url(${d})`, ...r } });
}
function qh({ track: c, size: u = 180 }) {
  const f = u / c.artworkSize, [r, d, h, y] = c.artworkRect;
  return /* @__PURE__ */ i.jsx("img", { src: c.image, alt: "", draggable: "false", style: { left: r * f, top: d * f, width: h * f, height: y * f } });
}
function Rl({ name: c, label: u, x: f, y: r = 884, size: d = 48, iconSize: h = d, active: y, onClick: g, className: v = "", dialog: p, colored: E = !1 }) {
  return /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${v}`,
      style: nl(f, r, d, d),
      "aria-label": u,
      "aria-pressed": y,
      "aria-haspopup": p ? "dialog" : void 0,
      "aria-controls": p,
      onClick: g,
      children: /* @__PURE__ */ i.jsx(Do, { name: c, colored: E, style: { width: h, height: h } })
    }
  );
}
function ly({ snapshot: c, store: u, onClose: f, onFeedback: r, onOpenImmersive: d, splitLibrary: h = !1 }) {
  const y = rn.useId(), { session: g, values: v } = c, p = Math.max(0, Math.min(la.length - 1, g.trackIndex)), E = la[p], A = ll.some((w) => w.key === g.musicTab) ? g.musicTab : "recommend", _ = Math.max(0, Math.min(299, g.musicProgress ?? 103)), R = _ <= 103 ? _ / 103 * 180 : 180 + (_ - 103) / 196 * 340, Z = U.useRef(null), K = U.useRef(null), X = U.useRef(null), [M, Q] = U.useState(0), V = (w) => r == null ? void 0 : r(w);
  U.useLayoutEffect(() => {
    const w = Z.current;
    w.scrollTop = ho.get(u) || 0;
    const F = w.scrollHeight - w.clientHeight;
    return Q(F > 0 ? w.scrollTop / F : 0), () => ho.set(u, w.scrollTop);
  }, [u]);
  const te = (w) => {
    u.selectMusicTrack(w), V(w === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${la[w].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, $ = () => {
    u.setSession("playing", !g.playing), V("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, me = (w) => {
    u.setSession("musicTab", w), w !== "recommend" && V(`已选择「${ll.find((F) => F.key === w).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, W = (w) => {
    const F = ll.findIndex((fe) => fe.key === A), ae = w.key === "Home" ? 0 : w.key === "End" ? ll.length - 1 : w.key === "ArrowRight" ? (F + 1) % ll.length : w.key === "ArrowLeft" ? (F + ll.length - 1) % ll.length : -1;
    ae < 0 || (w.preventDefault(), me(ll[ae].key), K.current.querySelectorAll('[role="tab"]')[ae].focus({ preventScroll: !0 }));
  }, q = (w) => {
    w.target.closest("input") || (w.key === "ArrowUp" || w.key === "ArrowDown" ? (w.preventDefault(), u.set("mediaVolume", v.mediaVolume + (w.key === "ArrowUp" ? 1 : -1)), V(`媒体音量：${u.getSnapshot().values.mediaVolume}`)) : w.target === w.currentTarget && w.key === " " && (w.preventDefault(), $()));
  }, ee = (w) => {
    const F = w.currentTarget, ae = F.scrollHeight - F.clientHeight;
    ho.set(u, F.scrollTop), Q(ae > 0 ? F.scrollTop / ae : 0);
  }, O = (w) => {
    if (!X.current) return;
    const F = Z.current, ae = F.getBoundingClientRect().height / F.clientHeight, fe = F.clientHeight - 120, je = Math.max(0, Math.min(1, X.current.fraction + (w.clientY - X.current.y) / ae / fe));
    F.scrollTop = je * (F.scrollHeight - F.clientHeight);
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (w) => {
    w.key === "Escape" && f && (w.preventDefault(), w.stopPropagation(), f());
  }, children: [
    /* @__PURE__ */ i.jsxs("button", { hidden: h, type: "button", className: "hmi-music-source", style: nl(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => V("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ i.jsx(Qc, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ i.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ i.jsx(Do, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    d && !h && /* @__PURE__ */ i.jsx(
      Rl,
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
    /* @__PURE__ */ i.jsxs("div", { hidden: h, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${v.mediaVolume}${g.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: q, children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-music-current-cover", style: nl(140, 206, 360, 360), children: /* @__PURE__ */ i.jsx(qh, { track: E, size: 360 }) }),
      /* @__PURE__ */ i.jsxs("div", { className: `hmi-music-current-title${E.vip ? " has-vip" : ""}`, style: nl(E.vip ? 108 : 60, 606, E.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ i.jsx("h1", { title: E.title.replace(`
`, " "), children: E.title.replace(`
`, " ") }),
        E.vip && /* @__PURE__ */ i.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: "hmi-music-artist", style: nl(170, 662, 300, 36), children: E.artist || "已选择歌单" }),
      /* @__PURE__ */ i.jsx(Rl, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => V("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ i.jsx(Rl, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!g.musicAccompaniment, onClick: () => {
        u.setSession("musicAccompaniment", !g.musicAccompaniment), V("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-music-progress", style: nl(60, 798, 520, 8), children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-progress-fill", style: { width: R } }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, R - 8) } }),
        /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: _, "aria-label": "播放进度预览", "aria-valuetext": po(_), onChange: (w) => u.setSession("musicProgress", Number(w.target.value)), onPointerUp: () => V("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-music-time", style: nl(60, 814, 55, 30), children: po(_) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-music-time hmi-music-duration", style: nl(525, 814, 55, 30), children: E.durationSeconds === null ? "--:--" : po(E.durationSeconds) }),
      /* @__PURE__ */ i.jsx(
        Rl,
        {
          name: g.musicLiked ? "like-filled" : "like",
          label: g.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!g.musicLiked,
          onClick: () => {
            u.setSession("musicLiked", !g.musicLiked), V(g.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ i.jsx(Rl, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => te((p + la.length - 1) % la.length) }),
      /* @__PURE__ */ i.jsx(Rl, { name: g.playing ? "pause" : "play", label: g.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!g.playing, onClick: $ }),
      /* @__PURE__ */ i.jsx(Rl, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => te((p + 1) % la.length) }),
      /* @__PURE__ */ i.jsx(Rl, { name: "loop", label: "循环播放", x: 532, active: !!g.musicLoop, onClick: () => {
        u.setSession("musicLoop", !g.musicLoop), V(g.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: K, onKeyDown: W, children: ll.map((w) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        id: `${y}-tab-${w.key}`,
        role: "tab",
        "aria-selected": A === w.key,
        "aria-controls": y,
        tabIndex: A === w.key ? 0 : -1,
        style: nl(w.x, 115, w.width, 49),
        onClick: () => me(w.key),
        children: w.label
      },
      w.key
    )) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-scroll", id: y, role: "tabpanel", "aria-labelledby": `${y}-tab-${A}`, ref: Z, tabIndex: 0, onScroll: ee, children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-music-scroll-content", children: [
      ay.map((w) => /* @__PURE__ */ i.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${w.className}`, style: { left: w.x }, onClick: () => V(`「${w.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ i.jsx("strong", { children: w.name }),
        /* @__PURE__ */ i.jsx("span", { children: w.description }),
        w.play && /* @__PURE__ */ i.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ i.jsx(Do, { name: "card-play" }) })
      ] }, w.name)),
      /* @__PURE__ */ i.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-music-playlists", children: la.slice(1).map((w) => /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${w.title.replace(`
`, " ")}`, "aria-pressed": p === w.id, onClick: () => te(w.id), children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ i.jsx(qh, { track: w }) }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-playlist-title", children: w.title })
      ] }, w.id)) })
    ] }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + M * 652 }, onPointerDown: (w) => {
      X.current = { y: w.clientY, fraction: M }, w.currentTarget.setPointerCapture(w.pointerId), w.preventDefault();
    }, onPointerMove: O, onPointerUp: () => {
      X.current = null;
    }, onPointerCancel: () => {
      X.current = null;
    } })
  ] });
}
const ny = rn.memo(ly), cn = "/hmi-assets/apps-20261112/music/immersive/", rs = [0, 2.5, 6.5], iy = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], Yh = (c) => c >= rs[2] ? 2 : c >= rs[1] ? 1 : 0;
function ls({ src: c }) {
  return /* @__PURE__ */ i.jsx("img", { src: c, alt: "", draggable: "false" });
}
function sy({ liked: c, onToggleFavorite: u, onClose: f }) {
  const r = U.useRef(null), d = U.useRef(null), h = U.useRef(null), y = U.useRef(), [g, v] = U.useState(!0), [p, E] = U.useState(!0), [A, _] = U.useState(0);
  function R(M = p) {
    window.clearTimeout(y.current), v(!0), M && (y.current = window.setTimeout(() => v(!1), 2e3));
  }
  U.useLayoutEffect(() => {
    d.current.focus({ preventScroll: !0 });
  }, []), U.useEffect(() => {
    const M = r.current;
    return M.paused && M.play().catch(() => E(!1)), () => {
      window.clearTimeout(y.current), M.pause();
    };
  }, []);
  function Z() {
    const M = r.current;
    M.paused ? M.play().catch(() => E(!1)) : M.pause();
  }
  function K(M) {
    const Q = r.current;
    if (!Q.readyState) return;
    const V = (Yh(Q.currentTime) + M + rs.length) % rs.length;
    Q.currentTime = rs[V], _(V), R();
  }
  function X(M) {
    if (M.stopPropagation(), M.key === "Escape") {
      M.preventDefault(), f();
      return;
    }
    R(), M.key === "Tab" && (M.shiftKey && M.target === d.current ? (M.preventDefault(), h.current.focus()) : !M.shiftKey && M.target === h.current && (M.preventDefault(), d.current.focus()));
  }
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": g,
      onPointerMove: () => R(),
      onPointerDown: () => R(),
      onFocus: () => R(),
      onKeyDown: X,
      children: [
        /* @__PURE__ */ i.jsx(
          "video",
          {
            ref: r,
            className: "hmi-immersive-motion",
            src: cn + "lyric-motion.mp4?v=smooth-light",
            poster: cn + "lyric-poster.webp",
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (M) => _(Yh(M.currentTarget.currentTime)),
            onPlaying: () => {
              E(!0), R(!0);
            },
            onPause: () => {
              E(!1), R(!1);
            }
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-immersive-lyric-text", children: iy[A] }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ i.jsx("button", { ref: d, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: f, children: /* @__PURE__ */ i.jsx(ls, { src: cn + "close.svg" }) }),
          /* @__PURE__ */ i.jsx("img", { className: "hmi-immersive-cover", src: cn + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ i.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ i.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: u, children: /* @__PURE__ */ i.jsx(ls, { src: So + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": p ? "暂停" : "播放", onClick: Z, children: /* @__PURE__ */ i.jsx(ls, { src: p ? cn + "pause.svg" : So + "play.svg" }) }),
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => K(-1), children: /* @__PURE__ */ i.jsx(ls, { src: cn + "previous.svg" }) }),
            /* @__PURE__ */ i.jsx("button", { ref: h, type: "button", "aria-label": "下一句歌词", onClick: () => K(1), children: /* @__PURE__ */ i.jsx(ls, { src: cn + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const ds = "/hmi-assets/apps-20261112/weather/", pt = (c, u, f, r) => ({ position: "absolute", left: c, top: u, width: f, height: r }), cy = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], uy = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], ry = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function Gh() {
  return /* @__PURE__ */ i.jsx(
    "img",
    {
      className: "hmi-weather-background",
      src: ds + "background.png",
      srcSet: [2254, 4508, 8360].map((c) => ds + (c === 8360 ? "background.png" : `background-${c}.png`) + ` ${c}w`).join(", "),
      sizes: "117.4vw",
      decoding: "async",
      alt: "",
      draggable: "false"
    }
  );
}
function Ne({ x: c, y: u, width: f, size: r = 28, line: d = 42, weight: h = 400, dim: y = !1, center: g = !1, children: v, style: p }) {
  return /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-text", style: { ...pt(c, u, f, d), fontSize: r, lineHeight: `${d}px`, fontWeight: h, color: y ? "rgb(255 255 255 / .6)" : void 0, textAlign: g ? "center" : "left", ...p }, children: v });
}
function $t({ name: c, x: u, y: f, size: r = 48, dim: d = !1 }) {
  return /* @__PURE__ */ i.jsx("img", { className: "hmi-weather-image", src: `${ds}${c}.svg`, alt: "", draggable: "false", style: { ...pt(u, f, r, r), opacity: d ? 0.6 : 1 } });
}
function Qh({ name: c, x: u, y: f }) {
  return /* @__PURE__ */ i.jsx("img", { className: "hmi-weather-image", src: `${ds}${c}.png`, alt: "", draggable: "false", style: pt(u, f, 74, 74) });
}
function go({ y: c, height: u, icon: f, title: r, divider: d = !0 }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-panel", style: pt(40, c, 1840, u) }),
    /* @__PURE__ */ i.jsx($t, { name: f, x: 72, y: c + 16, dim: !0 }),
    /* @__PURE__ */ i.jsx(Ne, { x: 128, y: c + 19, width: 240, dim: !0, children: r }),
    d && /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-divider", style: pt(41, c + 79, 1838, 1) })
  ] });
}
function oy({ onClose: c, onFeedback: u }) {
  const [f, r] = U.useState(!1), d = (h) => u == null ? void 0 : u(h);
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-weather-app",
      "data-scrolled": f,
      "aria-label": "天气",
      "data-source-frame": "DC0C9F83-D316-4B60-9462-28CC89ABC1BE",
      onKeyDown: (h) => {
        h.key === "Escape" && (h.preventDefault(), h.stopPropagation(), c == null || c());
      },
      children: [
        /* @__PURE__ */ i.jsx(Gh, {}),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-scroll", onScroll: (h) => r(h.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ i.jsx(Gh, {}),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-location", style: pt(40, 103, 218, 66), onClick: () => d("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ i.jsx($t, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ i.jsx(Ne, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ i.jsx($t, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-button", style: pt(318, 112, 120, 48), onClick: () => d("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ i.jsx($t, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ i.jsx(Ne, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-button", style: pt(1641, 112, 239, 48), onClick: () => d("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ i.jsx($t, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ i.jsx(Ne, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ i.jsx(Ne, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ i.jsx("button", { className: "hmi-weather-alert", style: pt(369, 266, 140, 38), onClick: () => d("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ i.jsx(Ne, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ i.jsx(Ne, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ i.jsx(Ne, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ i.jsx($t, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: pt(875, 273, 123, 38), children: /* @__PURE__ */ i.jsx(Ne, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ i.jsx($t, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi", style: pt(938, 361, 60, 38), children: /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
          /* @__PURE__ */ i.jsx($t, { name: "uv", x: 1079, y: 268 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1135, y: 271, width: 140, children: "紫外线指数" }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1383, y: 271, width: 56, children: "中等" }),
          /* @__PURE__ */ i.jsx($t, { name: "visibility", x: 1079, y: 356 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1135, y: 359, width: 84, children: "能见度" }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1371, y: 359, width: 68, children: "10km" }),
          /* @__PURE__ */ i.jsx($t, { name: "uv", x: 1520, y: 268 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1576, y: 271, width: 56, children: "风" }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1740, y: 271, width: 140, children: "西南风13级" }),
          /* @__PURE__ */ i.jsx($t, { name: "visibility", x: 1520, y: 356 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1576, y: 359, width: 56, children: "气压" }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1754, y: 359, width: 126, children: "1,004 hPa" }),
          [1038, 1479].map((h) => /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-divider", style: pt(h, 268, 1, 136) }, h)),
          /* @__PURE__ */ i.jsx(go, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ i.jsx($t, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ i.jsx($t, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ i.jsx(Ne, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-chart", style: pt(40, 870, 1840, 160), children: /* @__PURE__ */ i.jsx("img", { src: `${ds}temperature-curve.svg`, alt: "", draggable: "false", style: pt(120, 8, 1733, 80) }) }),
          cy.map(([h, y, g, v, p, E]) => /* @__PURE__ */ i.jsxs(rn.Fragment, { children: [
            /* @__PURE__ */ i.jsx(Ne, { x: v, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: h }),
            /* @__PURE__ */ i.jsx(Qh, { name: y, x: v + 23, y: 692 }),
            /* @__PURE__ */ i.jsx(Ne, { x: v, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-chart-point", style: pt(v + 54, p, 12, 12) }),
            /* @__PURE__ */ i.jsxs(Ne, { x: v, y: E, width: 120, size: 32, line: 48, center: !0, children: [
              g,
              "°"
            ] })
          ] }, h)),
          /* @__PURE__ */ i.jsx(go, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          uy.map(([h, y, g, v], p) => /* @__PURE__ */ i.jsxs("div", { className: `hmi-weather-day${p === 0 ? " is-past" : ""}`, style: pt(100 + p * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: h }),
            /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: y }),
            /* @__PURE__ */ i.jsx(Qh, { name: g, x: 23, y: 160 }),
            /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: v }),
            /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-temperature-track", style: pt(54, 368, 12, 108), children: /* @__PURE__ */ i.jsx("span", {}) }),
            /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi", style: pt(30, 550, 60, 38), children: /* @__PURE__ */ i.jsx(Ne, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, y)),
          /* @__PURE__ */ i.jsx(go, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          ry.map(([h, y, g], v) => /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-index", style: pt(80 + v * 360, 1966, 320, 148), onClick: () => d(`${g}原稿示例：${y}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ i.jsx($t, { name: h, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ i.jsx(Ne, { x: 112, y: 33, width: 196, weight: 600, children: y }),
            /* @__PURE__ */ i.jsx(Ne, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: g })
          ] }, h))
        ] }) })
      ]
    }
  );
}
const us = "/hmi-assets/apps-20261112/surround/", Vh = /* @__PURE__ */ new WeakMap();
function Pn({ name: c, selected: u = !1, className: f = "" }) {
  return /* @__PURE__ */ i.jsx("img", { className: `hmi-surround-icon ${f}`, src: `${us}${c}${u ? "-selected" : ""}.svg`, alt: "", draggable: "false" });
}
function Xh({ value: c, onChange: u, kind: f, label: r }) {
  const d = f === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ i.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${f}`, role: "group", "aria-label": r, children: ["front", "rear"].map((h, y) => /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": d[y], "aria-pressed": c === h, onClick: () => u(h), children: /* @__PURE__ */ i.jsx(Pn, { name: `${f}-${h}`, selected: c === h }) }, h)) });
}
function fy({ scene: c, vehicleSnapshot: u, onClose: f, onOverhead: r, onFeedback: d }) {
  const [h, y] = U.useState(() => Vh.get(c) || { camera: "front", wheel: "rear" }), g = (p, E) => {
    y((A) => {
      const _ = { ...A, [p]: E };
      return c && typeof c == "object" && Vh.set(c, _), _;
    }), p === "camera" ? d == null || d(E === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : d == null || d(E === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, v = (p) => {
    p.key === "Escape" && f && (p.preventDefault(), p.stopPropagation(), f());
  };
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (c == null ? void 0 : c.id) || (u == null ? void 0 : u.id),
      onKeyDown: v,
      children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ i.jsx("img", { className: "hmi-surround-ground", src: `${us}ground.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ i.jsx("img", { className: "hmi-surround-front-image", src: `${us}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ i.jsx("img", { className: "hmi-surround-wheel-left-image", src: `${us}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsx("img", { className: "hmi-surround-wheel-right-image", src: `${us}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => d == null ? void 0 : d("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ i.jsx(Pn, { name: "mirror" }) }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => d == null ? void 0 : d("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ i.jsx(Pn, { name: "settings" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: r, children: [
            /* @__PURE__ */ i.jsx(Pn, { name: "top-view" }),
            /* @__PURE__ */ i.jsx(Pn, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => d == null ? void 0 : d("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ i.jsx(Pn, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ i.jsx(Xh, { kind: "camera", label: "摄像头方向", value: h.camera, onChange: (p) => g("camera", p) }),
        /* @__PURE__ */ i.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ i.jsx(Xh, { kind: "wheel", label: "近轮视角", value: h.wheel, onChange: (p) => g("wheel", p) })
      ]
    }
  );
}
const dy = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function my({ open: c, snapshot: u, store: f, onClose: r }) {
  const d = U.useRef(null);
  U.useEffect(() => {
    var g;
    if (!c) return;
    const y = document.activeElement;
    return (g = d.current.querySelector("input")) == null || g.focus({ preventScroll: !0 }), () => {
      const v = y != null && y.isConnected && y.matches('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') && !y.closest("[hidden],[inert]") ? y : document.querySelector('.hmi-dock button[aria-label="音量调节"]');
      v == null || v.focus({ preventScroll: !0 });
    };
  }, [c]);
  const h = (y) => {
    if (y.key === "Escape" && (y.preventDefault(), y.stopPropagation(), r()), y.key !== "Tab") return;
    const g = [...d.current.querySelectorAll("input")], v = g.indexOf(document.activeElement);
    y.shiftKey && v === 0 ? (y.preventDefault(), g.at(-1).focus()) : !y.shiftKey && v === g.length - 1 && (y.preventDefault(), g[0].focus());
  };
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (y) => {
    y.target === y.currentTarget && r();
  }, children: /* @__PURE__ */ i.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: d, onKeyDown: h, children: dy.map(([y, g, v], p) => {
    const E = y === "mediaVolume" && u.session.muted ? 0 : u.values[y];
    return /* @__PURE__ */ i.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + p * 112 }, children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * E / 100 } }),
      /* @__PURE__ */ i.jsx("img", { className: E < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${v}.svg`, alt: "" }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-volume-channel-label", style: { color: E < 20 ? "#fff" : "#000" }, children: g }),
      /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: E }),
      /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": `${g}音量`, min: "0", max: "100", step: "1", value: E, onChange: (A) => f.set(y, Number(A.target.value)) })
    ] }, y);
  }) }) });
}
const Zh = (c) => JSON.parse(JSON.stringify(c));
function ms(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(ms), Object.freeze(c)), c;
}
const Ol = ms({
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
  ...p1
}), ns = ms({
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
ms(Object.fromEntries(
  Object.entries(Ol).map(([c, u]) => [c, u.default])
));
const Co = ["frontLeft", "frontRight", "rearLeft", "rearRight"], yo = (c, u) => Math.abs(c - u) < 1e-4;
function Kh(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function hy(c, u) {
  return u.reduce((f, r) => f == null ? void 0 : f[r], c);
}
function py(c, u) {
  return c.reduceRight((f, r) => ({ [r]: f }), u);
}
function gy(c, u = 0.1) {
  const f = Co.map((r) => c[r]);
  return f.every((r) => yo(r, 0)) ? "closed" : f.every((r) => yo(r, 1)) ? "open" : f.every((r) => yo(r, u)) ? "vent" : "mixed";
}
function Wn(c, u, f = Ol) {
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
  const h = Math.max(r.min, Math.min(r.max, d));
  return r.min + Math.round((h - r.min) / r.step) * r.step;
}
function yy({ scene: c, initialValues: u = {}, initialSession: f = {}, initialNavigation: r = {}, ventPosition: d = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(d) || d <= 0 || d >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const h = Object.fromEntries(Object.entries(Ol).filter(([, q]) => !q.scene).map(([q, ee]) => [q, ee.default]));
  for (const [q, ee] of Object.entries(u)) {
    const O = Wn(q, ee);
    if (Ol[q].scene)
      throw new TypeError(`Initialize ${q} through VehicleScene.initialState`);
    h[q] = O;
  }
  const y = Object.fromEntries(Object.entries(ns).map(([q, ee]) => [q, ee.default]));
  for (const [q, ee] of Object.entries(f)) y[q] = Wn(q, ee, ns);
  const g = Ol.mediaVolume;
  let v = g ? h.mediaVolume > g.min ? h.mediaVolume : g.default : null;
  g && h.mediaVolume <= g.min && (y.muted = !0);
  const p = new Map(un.map((q) => [q.key, q])), E = {
    category: p.has(r.category) ? r.category : "quick",
    subpages: Object.fromEntries(un.map((q) => {
      var O;
      const ee = (O = r.subpages) == null ? void 0 : O[q.key];
      return [q.key, q.tabs.some((w) => w.key === ee) ? ee : q.tabs[0].key];
    }))
  }, A = /* @__PURE__ */ new Map();
  function _(q, ee) {
    const O = p.get(q);
    if (!O) throw new RangeError(`Unknown settings category: ${q}`);
    const w = ee ?? E.subpages[q];
    if (!O.tabs.some((F) => F.key === w)) throw new RangeError(`Unknown ${q} settings tab: ${w}`);
    return `${q}/${w}`;
  }
  const R = /* @__PURE__ */ new Set();
  let Z = !1, K = c.getSnapshot(), X, M;
  function Q() {
    if (Z) return;
    const q = JSON.stringify([h, y, E, K.id, K.state]);
    if (q === X) return;
    X = q;
    const ee = Zh(K.state), O = { ...h };
    for (const [w, F] of Object.entries(Ol)) {
      const ae = Kh(F);
      if (!ae) continue;
      const fe = hy(ee, ae.path);
      O[w] = Wn(w, F.type === "range" ? Number((fe * ae.scale).toFixed(6)) : fe);
    }
    M = ms({
      values: O,
      vehicle: ee,
      windowMode: gy(ee.windows, d),
      sceneId: K.id,
      session: { ...y },
      navigation: Zh(E)
    });
    for (const w of R) w(M);
  }
  Q();
  const V = c.subscribe((q) => {
    K = q, Q();
  });
  function te(q, ee) {
    if (Z) return M;
    const O = Wn(q, ee), w = Ol[q];
    if (w.scene) {
      const F = Kh(w), ae = py(F.path, w.type === "range" ? O / F.scale : O);
      q === "sunroof" && (ae.sunroofVent = !1), c.setState(ae);
    } else
      h[q] = O, q === "mediaVolume" && (O > g.min ? (v = O, y.muted = !1) : y.muted = !0), Q();
    return M;
  }
  function $(q, ee) {
    if (Z) return M;
    if (!Co.includes(q)) throw new RangeError(`Unknown vehicle window: ${q}`);
    if (!Number.isFinite(ee)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [q]: Math.max(0, Math.min(1, ee)) } }), M;
  }
  function me(q) {
    if (Z) return M;
    const ee = { "windows.open": 1, "windows.close": 0, "windows.vent": d };
    if (Object.hasOwn(ee, q))
      c.setState({ windows: Object.fromEntries(Co.map((O) => [O, ee[q]])) });
    else if (q === "lock" || q === "unlock")
      c.setState({ locked: q === "lock" });
    else if (q === "trunk.open" || q === "trunk.close")
      c.setState({ doors: { trunk: q === "trunk.open" ? 1 : 0 } });
    else if (q === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${q}`);
    return M;
  }
  function W(q, ee) {
    if (Z) return M;
    const O = Wn(q, ee, ns);
    return q === "muted" && g && (O && h.mediaVolume > g.min && (v = h.mediaVolume), !O && h.mediaVolume <= g.min && (h.mediaVolume = v)), y[q] = O, Q(), M;
  }
  return {
    getSnapshot: () => M,
    subscribe(q) {
      return Z ? () => {
      } : (R.add(q), q(M), () => R.delete(q));
    },
    set: te,
    setSession: W,
    selectMusicTrack(q) {
      return Z || (y.trackIndex = Wn("trackIndex", q, ns), y.musicProgress = y.trackIndex === 0 ? ns.musicProgress.default : 0, Q()), M;
    },
    toggleMute() {
      return W("muted", !y.muted);
    },
    navigate(q, ee) {
      if (Z) return M;
      const O = _(q, ee).slice(q.length + 1);
      return E.category = q, E.subpages[q] = O, Q(), M;
    },
    getScroll(q, ee) {
      return A.get(_(q, ee)) ?? 0;
    },
    setScroll(q, ee, O) {
      if (!Z) {
        if (!Number.isFinite(O)) throw new TypeError("Settings scroll position requires a finite number");
        A.set(_(q, ee), Math.max(0, O));
      }
    },
    toggle(q) {
      var ee;
      if (Z) return M;
      if (((ee = Ol[q]) == null ? void 0 : ee.type) !== "boolean") throw new TypeError(`${q} is not a toggle`);
      return te(q, !M.values[q]);
    },
    setWindow: $,
    command: me,
    dispose() {
      Z || (Z = !0, V(), R.clear());
    }
  };
}
const h0 = (c) => `/hmi-assets/bitmaps/${c}.png`, $h = "/hmi-assets/bitmaps/purple-vehicle-reference.webp";
function Jh(c) {
  c.currentTarget.src.endsWith(".webp") && (c.currentTarget.src = h0("purple-vehicle-reference"));
}
const qc = (c) => `/hmi-assets/icons/${c}.svg`, is = ["single", "dual", "triple", "map"], kc = ["music", "weather", "surround", "seat", "climate", "apps"], Fh = new Set(un.map((c) => c.key)), vy = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], by = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", Sa = rn.memo(function({ active: u, children: f }) {
  const r = U.useRef(!1);
  return u && (r.current = !0), r.current ? f : null;
}, (c, u) => !c.active && !u.active), xy = rn.memo(s1);
function Sy({ weights: c }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const jy = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function Ey({ scene: c, snapshot: u, opacity: f, active: r, onFeedback: d }) {
  const h = u.state, y = (g, v) => {
    const p = h.doors[g] ? 0 : 1;
    if (p && h.locked) {
      d("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [g]: p } }), d(`${v}状态：${p ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-vehicle-controls", inert: !r, style: { opacity: f }, children: [
    jy.map(([g, v, p, E]) => /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: p, top: E },
        "aria-pressed": !!h.doors[g],
        onClick: () => y(g, v),
        children: v
      },
      g
    )),
    /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": h.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": h.locked,
        onClick: () => {
          c.setState({ locked: !h.locked }), d(h.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: h.locked ? /* @__PURE__ */ i.jsx("img", { src: qc("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ i.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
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
        "aria-pressed": h.chargePort,
        onClick: () => {
          if (!h.chargePort && h.locked) {
            d("车辆已上锁，请先解锁。");
            return;
          }
          c.setState({ chargePort: !h.chargePort }), d(h.chargePort ? "充电口状态：关闭。" : "充电口状态：打开。");
        },
        children: /* @__PURE__ */ i.jsx("img", { src: qc("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ i.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!h.doors.trunk, onClick: () => y("trunk", "后备门"), children: /* @__PURE__ */ i.jsx("img", { src: qc("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function vo(c, u = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: u, visibility: u <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function Ay() {
  const c = new URLSearchParams(location.search), u = c.get("app") === "music" ? "music" : Object.hasOwn(Ut, c.get("mode")) ? c.get("mode") : "triple", f = c.has("capture"), [r, d] = U.useState(u), [h, y] = U.useState(() => ({ ...Ut[u], mode: u, settled: !0 })), [g, v] = U.useState(1), [p, E] = U.useState(() => window.devicePixelRatio || 1), [A, _] = U.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [R] = U.useState(() => new Rh({ initialState: { locked: !1 } })), [Z, K] = U.useState(() => R.getSnapshot()), [X] = U.useState(() => new Rh({ initialState: { locked: !1 } })), [M] = U.useState(() => yy({ scene: X, initialNavigation: {
    category: c.get("settings"),
    subpages: { [c.get("settings")]: c.get("tab") }
  } })), Q = U.useSyncExternalStore(M.subscribe, M.getSnapshot), { playing: V, temperature: te, trackIndex: $, muted: me } = Q.session, W = Q.navigation.category, q = Q.values.systemTheme === "light" ? "light" : "dark", [ee, O] = U.useState(Fh.has(c.get("settings")) && !kc.includes(c.get("app"))), [w, F] = U.useState(c.get("app") !== "music" && kc.includes(c.get("app")) ? c.get("app") : null), [ae, fe] = U.useState(c.get("volume") === "1"), [je, B] = U.useState(!1), I = U.useRef(null), ce = U.useCallback((b) => {
    I.current = b.currentTarget, B(!0);
  }, []), Se = U.useCallback(() => {
    B(!1), requestAnimationFrame(() => {
      var b;
      return (b = I.current) == null ? void 0 : b.focus({ preventScroll: !0 });
    });
  }, []), he = U.useRef(location.href), S = U.useRef(null), Y = U.useRef(null), J = U.useRef(null), le = U.useRef(null), de = U.useRef(null), ye = U.useRef(null), we = U.useRef(null), Ue = w || (ee ? "settings" : r === "music" ? "music" : "home"), Ze = U.useRef(Ue);
  U.useLayoutEffect(() => {
    const b = Ze.current;
    if (b === Ue) return;
    let D = "dock";
    b === "climate" && Ue === "seat" ? D = "next-tab" : b === "seat" && Ue === "climate" ? D = "previous-tab" : b !== "home" && Ue !== "home" && (D = "peer"), we.current.dataset.navigation = D, Ze.current = Ue;
  }, [Ue]);
  const Dt = U.useRef(null), cl = U.useRef(null), na = U.useRef(null), qt = U.useRef(null), yt = U.useRef(null), Oa = U.useRef(!1), [ot, Vc] = U.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), et = ot.progress > 1e-3 || ot.target === 1 || ot.dragging, on = et || Ue === "apps" || Ue === "weather", ii = Ue === "home" && r === "single", ma = U.useCallback((b) => {
    var P, ne;
    b && !((P = Dt.current) != null && P.getSnapshot().progress) && (na.current = document.activeElement), (ne = Dt.current) == null || ne.setOpen(b);
    const D = new URL(location.href);
    b ? D.searchParams.set("panel", "control") : D.searchParams.delete("panel"), history.replaceState(null, "", D);
  }, []), _a = U.useCallback(() => ma(!1), [ma]);
  U.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), D = _g({ initialOpen: c.get("panel") === "control", reducedMotion: b.matches, onFrame: Vc });
    Dt.current = D;
    const P = () => D.setReducedMotion(b.matches), ne = () => document.hidden ? D.pause() : D.resume();
    return b.addEventListener("change", P), document.addEventListener("visibilitychange", ne), () => {
      b.removeEventListener("change", P), document.removeEventListener("visibilitychange", ne), D.dispose();
    };
  }, []), U.useEffect(() => {
    var b, D, P;
    if (ot.settled) {
      if (ot.progress === 1)
        na.current || (na.current = document.querySelector(".hmi-control-center-trigger")), (b = cl.current) == null || b.focus({ preventScroll: !0 });
      else if (na.current || (D = cl.current) != null && D.contains(document.activeElement)) {
        const ne = na.current;
        na.current = null, (P = ne != null && ne.isConnected && ne.tabIndex >= 0 && !ne.closest("[hidden],[inert]") ? ne : document.querySelector(".hmi-control-center-trigger")) == null || P.focus({ preventScroll: !0 });
      }
    }
  }, [ot.settled, ot.progress]);
  const [hs, Rt] = U.useState(!1), [ps, fn] = U.useState(!1), [gs, Hl] = U.useState(!1), [ys, vs] = U.useState(0), [Xc, bs] = U.useState("正在加载 3D 车模…"), ka = f && c.has("preview") && window.parent !== window, [Ct, Ea] = U.useState(!ka), tt = gs && !ps && Z.status === "connected";
  U.useLayoutEffect(() => {
    if (!ka) return;
    const b = window.location.origin, D = ({ origin: P, source: ne, data: xe }) => {
      P === b && ne === window.parent && xe === "hmi:activate-vehicle" && Ea(!0);
    };
    return window.addEventListener("message", D), window.parent.postMessage("hmi:interface-ready", b), () => window.removeEventListener("message", D);
  }, [ka]), U.useEffect(() => {
    Ct && !ee && !w && h.panes.vehicle.opacity > 0.01 && Rt(!0);
  }, [Ct, ee, w, h.panes.vehicle.opacity]), U.useEffect(() => {
    if (!hs) return;
    const b = new AbortController();
    let D;
    const P = de.current;
    fn(!1), Hl(!1), bs("正在加载 3D 车模…");
    const ne = () => {
      b.signal.aborted || fn(!0);
    };
    P.addEventListener("webglcontextlost", ne);
    async function xe() {
      const pe = "/hmi-assets/vehicle/scene.js?v=vehicle-startup-1", { createVehicleRenderer: re } = await import(
        /* @vite-ignore */
        pe
      );
      if (b.signal.aborted) return;
      const Je = await re({
        createAccessMotion: Wg,
        canvas: P,
        signal: b.signal,
        onLoadStatus: (Qe) => {
          b.signal.aborted || bs(Qe);
        },
        onFirstFrame: () => {
          b.signal.aborted || Hl(!0);
        },
        invalidate: () => {
          var Qe;
          return (Qe = J.current) == null ? void 0 : Qe.invalidate();
        }
      });
      if (b.signal.aborted) {
        Je.dispose();
        return;
      }
      D = R.connect(Je);
    }
    return xe().catch((pe) => {
      b.signal.aborted || (console.error("HMI vehicle", pe), fn(!0));
    }), () => {
      b.abort(), P.removeEventListener("webglcontextlost", ne), D == null || D();
    };
  }, [hs, ys, R]), U.useLayoutEffect(() => {
    const b = h.panes.vehicle, D = b.opacity > 0 && b.x < 1920 && b.x + b.width > 0;
    R.updateFrame({ ...h, theme: q, present: D && !ee && !w && !document.hidden, display: { scale: g, pixelRatio: window.devicePixelRatio || 1 } });
  }, [h, g, R, ee, w, q]);
  const Ot = U.useCallback((b) => _(b), []), xs = U.useCallback(() => {
    O(!1);
    const b = new URL(location.href);
    b.searchParams.delete("settings"), b.searchParams.delete("tab"), history.replaceState(null, "", b);
  }, []), dn = U.useCallback(() => {
    const { category: b, subpages: D } = M.getSnapshot().navigation, P = new URL(location.href);
    P.searchParams.delete("app"), P.searchParams.delete("volume"), P.searchParams.set("settings", b), D[b] !== "main" ? P.searchParams.set("tab", D[b]) : P.searchParams.delete("tab"), history.replaceState(null, "", P);
  }, [M]), Aa = U.useCallback((b = M.getSnapshot().navigation.category, D) => {
    _a(), B(!1), Y.current = document.activeElement, M.navigate(Fh.has(b) ? b : "quick", D), O(!0), F(null), fe(!1), dn(), _("设置更改会在本次会话中保留。");
  }, [M, dn]), mn = U.useCallback((b, D) => {
    M.navigate(b, D), dn();
  }, [M, dn]), _t = U.useCallback((b) => {
    var P, ne, xe, pe;
    if (!Object.hasOwn(Ut, b)) return;
    _a(), B(!1), (ne = (P = document.activeElement) == null ? void 0 : P.closest) != null && ne.call(P, ".hmi-settings, .hmi-fullscreen-app") && ((xe = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || xe.focus({ preventScroll: !0 })), O(!1), F(null), fe(!1), d(b), (pe = J.current) == null || pe.setMode(b);
    const D = new URL(location.href);
    D.searchParams.set("mode", b), D.searchParams.delete("settings"), D.searchParams.delete("tab"), D.searchParams.delete("app"), D.searchParams.delete("volume"), history.replaceState(null, "", D);
  }, []), Jt = U.useCallback(() => {
    var xe, pe, re;
    const b = new URLSearchParams(location.search);
    B(!1), (xe = Dt.current) == null || xe.setOpen(b.get("panel") === "control");
    const D = kc.includes(b.get("app")) ? b.get("app") : null;
    F(D === "music" ? null : D), fe(b.get("volume") === "1");
    const P = un.find((Je) => Je.key === b.get("settings"));
    if (O(!!P && !D), P) {
      const Je = (pe = P.tabs.find((Qe) => Qe.key === b.get("tab"))) == null ? void 0 : pe.key;
      M.navigate(P.key, Je);
    }
    const ne = D === "music" ? "music" : Object.hasOwn(Ut, b.get("mode")) ? b.get("mode") : "triple";
    d(ne), (re = J.current) == null || re.setMode(ne);
  }, [M]), vt = U.useCallback((b) => {
    var ne, xe, pe;
    if (!kc.includes(b)) return;
    const D = (xe = (ne = document.activeElement) == null ? void 0 : ne.closest) == null ? void 0 : xe.call(ne, ".hmi-seat-tabs,.hmi-climate-tabs");
    _a(), B(!1);
    const P = new URL(location.href);
    P.searchParams.has("app") || (he.current = location.href, S.current = document.activeElement), P.searchParams.set("app", b), P.searchParams.delete("settings"), P.searchParams.delete("tab"), P.searchParams.delete("volume"), history.replaceState(null, "", P), b === "music" && (d("music"), (pe = J.current) == null || pe.setMode("music")), F(b === "music" ? null : b), O(!1), fe(!1), D && ["climate", "seat"].includes(b) && requestAnimationFrame(() => {
      var re;
      (re = document.getElementById(`hmi-${b}-tab`)) == null || re.focus({ preventScroll: !0 });
    }), _(b === "apps" ? "应用中心" : b === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : b === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : b === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : b === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, []), Da = U.useCallback(() => {
    const b = new URL(he.current);
    b.searchParams.delete("app"), b.searchParams.delete("volume"), history.replaceState(null, "", b), Jt(), requestAnimationFrame(() => {
      const D = S.current, P = D != null && D.isConnected && !D.closest("[hidden],[inert]") ? D : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      P == null || P.focus({ preventScroll: !0 });
    });
  }, [Jt]), si = U.useCallback(() => {
    fe(!1);
    const b = new URL(location.href);
    b.searchParams.delete("volume"), history.replaceState(null, "", b);
  }, []), ci = U.useCallback(() => {
    fe(!0);
    const b = new URL(location.href);
    b.searchParams.set("volume", "1"), history.replaceState(null, "", b);
  }, []);
  U.useEffect(() => (window.addEventListener("popstate", Jt), () => window.removeEventListener("popstate", Jt)), [Jt]), U.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), D = Rg({ initialMode: u, reducedMotion: b.matches, onFrame(re) {
      var Je;
      re.settled && ((Je = R.frame) != null && Je.settled) && re.mode === R.frame.mode ? R.updateFrame({ ...R.frame, time: re.time, delta: re.delta }) : y(re);
    } });
    J.current = D, R.setInvalidator(D.invalidate);
    const P = R.subscribe((re) => {
      var Je;
      K(re), (Je = D.invalidate) == null || Je.call(D);
    }), ne = () => D.setReducedMotion(b.matches), xe = () => document.hidden ? D.pause() : D.resume();
    b.addEventListener("change", ne), document.addEventListener("visibilitychange", xe);
    const pe = (re) => {
      var Qe;
      if (re.defaultPrevented) return;
      const Je = new URLSearchParams(location.search);
      if (Je.has("volume")) {
        re.key === "Escape" && (re.preventDefault(), si());
        return;
      }
      if (re.key === "Escape" && (((Qe = Dt.current) == null ? void 0 : Qe.getSnapshot().progress) > 0 || Je.has("panel"))) {
        re.preventDefault(), _a();
        return;
      }
      if (re.key === "Escape" && Je.has("app")) {
        re.preventDefault(), Da();
        return;
      }
      if (re.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        re.preventDefault(), xs();
        const Yt = Y.current, ga = Yt != null && Yt.isConnected && !Yt.closest(".hmi-settings, [hidden], [inert]") ? Yt : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        ga == null || ga.focus({ preventScroll: !0 });
        return;
      }
      re.target instanceof Element && re.target.closest("input,textarea,select") || re.metaKey || re.ctrlKey || re.altKey || ["1", "2", "3", "4"].includes(re.key) && (re.preventDefault(), _t(is[Number(re.key) - 1]));
    };
    return window.addEventListener("keydown", pe), window.hmi = {
      setMode: _t,
      openSettings: Aa,
      closeSettings: xs,
      openApp: vt,
      closeApp: Da,
      openVolume: ci,
      closeVolume: si,
      openControlCenter: () => ma(!0),
      closeControlCenter: _a,
      getSnapshot: () => ({ layout: D.getSnapshot(), vehicle: R.getSnapshot(), settings: M.getSnapshot() }),
      scene: R,
      settings: M,
      connectVehicleRenderer(re) {
        var Yt;
        const Je = typeof re == "function" ? re({ canvas: de.current, scene: R }) : re, Qe = R.connect(Je);
        return D.setContinuous(!!Je), (Yt = D.invalidate) == null || Yt.call(D), () => {
          Qe(), D.setContinuous(R.getSnapshot().status === "connected");
        };
      }
    }, () => {
      b.removeEventListener("change", ne), document.removeEventListener("visibilitychange", xe), window.removeEventListener("keydown", pe), P(), M.dispose(), X.dispose(), D.dispose(), R.dispose(), delete window.hmi;
    };
  }, []), U.useLayoutEffect(() => {
    const b = le.current, D = (ne, xe) => {
      var pe, re;
      v(Math.max(0.05, Math.min(ne / 1920, xe / 1080))), (re = (pe = J.current) == null ? void 0 : pe.invalidate) == null || re.call(pe);
    };
    D(b.clientWidth, b.clientHeight);
    const P = new ResizeObserver(([{ contentRect: ne }]) => {
      D(ne.width, ne.height);
    });
    return P.observe(b), () => P.disconnect();
  }, []), U.useEffect(() => {
    const b = window.matchMedia(`(resolution: ${p}dppx)`), D = () => E(window.devicePixelRatio || 1);
    return b.addEventListener("change", D), window.addEventListener("resize", D), () => {
      b.removeEventListener("change", D), window.removeEventListener("resize", D);
    };
  }, [p]);
  const { weights: $e, panes: Oe } = h, Zc = Ue === "home" && h.camera.topWeight < 0.5 && Oe.vehicle.opacity > 0.5 && Oe.vehicle.x + Oe.vehicle.width > 1440, wt = Ut[r], hn = Object.keys(wt.panes).filter((b) => wt.panes[b].opacity).sort((b, D) => wt.panes[b].x - wt.panes[D].x), ul = hn.length, pn = Oe[hn[0]], gn = ul === 1 ? h.split.position : pn.x + pn.width + 9, ui = ul === 3 ? Oe[hn[2]].x - 9 : 1920, ql = wt.camera.topWeight === 1, Tt = Math.max(0, Math.min(1, (Oe.media.width - 628) / 646)), ft = Oe.map.opacity > 0 || wt.panes.map.opacity > 0, Nt = Oe.media.opacity > 0 || wt.panes.media.opacity > 0, ha = Math.max(0, Math.min(1, (Oe.media.width - 1274) / 646)), ri = Math.max(0, Math.min(Oe.map.x + Oe.map.width, Oe.vehicle.x + Oe.vehicle.width) - Math.max(Oe.map.x, Oe.vehicle.x)), Kc = Oe.map.opacity * (1 - Math.min(1, ri / Math.min(Oe.map.width, Oe.vehicle.width)) * 0.88), dt = ee || !!w, Ss = U.useRef({ entered: !1, restore: null });
  U.useEffect(() => {
    const b = Ss.current, D = Z.state.lights.mode, P = h.camera.topWeight;
    if (b.restore !== null && D !== "lowBeam" && (b.restore = null), !b.entered && tt && !dt && ql && P >= 0.54)
      b.entered = !0, D === "off" || D === "auto" ? (b.restore = D, R.setState({ lights: { mode: "lowBeam" } })) : D === "position" && (b.restore = "position", R.setState({ lights: { mode: "lowBeam" } }));
    else if (b.entered && P < 0.42 && !ql) {
      b.entered = !1;
      const ne = b.restore;
      b.restore = null, ne !== null && R.setState({ lights: { mode: ne } });
    }
  }, [h.camera.topWeight, ql, R, dt, tt, Z.state.lights.mode]);
  const Yl = la[$] || la[0], oi = {
    left: -111.015625 + 94.015625 * $e.single,
    top: -67 * $e.single,
    width: 1496.03125 + (1954 - 1496.03125) * $e.single,
    height: 980 + 300 * $e.single,
    opacity: 1 - $e.triple
  }, pa = (b, D) => {
    var ne, xe, pe;
    if (b.target.closest("button") || (ne = qt.current) != null && ne.active) return;
    const P = ye.current.getBoundingClientRect();
    D === "start" && b.currentTarget.setPointerCapture(b.pointerId), R.pointer({ phase: D, x: (b.clientX - P.left) / P.width * 2 - 1, y: (b.clientY - P.top) / P.height * 2 - 1 }), (pe = (xe = J.current) == null ? void 0 : xe.invalidate) == null || pe.call(xe);
  }, Ca = (b) => {
    const D = we.current.getBoundingClientRect();
    return { x: (b.clientX - D.left) / g, y: (b.clientY - D.top) / g };
  }, wa = (b) => {
    d(b);
    const D = new URL(location.href);
    D.searchParams.set("mode", b), b !== "music" && D.searchParams.delete("app"), history.replaceState(null, "", D);
  }, rl = U.useCallback(() => M.setSession("playing", !M.getSnapshot().session.playing), [M]), at = M.selectMusicTrack, js = U.useCallback(() => vt("music"), [vt]), Gl = (b) => {
    const D = yt.current;
    !D || b && b.pointerId !== D.id || (yt.current = null, wa(J.current.endSplitDrag({ cancel: !0 })), D.owner.hasPointerCapture(D.id) && D.owner.releasePointerCapture(D.id));
  }, Ua = (b) => {
    var pe;
    if (b.button !== 0 || !b.isPrimary || dt || et) return;
    if (yt.current) {
      if (yt.current.id !== b.pointerId) return;
      Gl(b);
    }
    const D = b.currentTarget, P = Ca(b).x, ne = D.dataset.handle, xe = ne === "main" ? gn : ne === "second" ? ui : void 0;
    (pe = J.current) != null && pe.beginSplitDrag(P, b.timeStamp, ne, xe) && (yt.current = { id: b.pointerId, owner: D, x: P, clientX: b.clientX, scale: g, moved: !1 }, b.preventDefault(), D.setPointerCapture(b.pointerId));
  }, Ha = (b) => {
    var ne;
    const D = yt.current;
    if (!D || D.id !== b.pointerId) return;
    const P = D.x + (b.clientX - D.clientX) / D.scale;
    Math.abs(P - D.x) > 3 && (D.moved = !0), (ne = J.current) == null || ne.updateSplitDrag(P, b.timeStamp);
  }, $c = (b) => {
    const D = yt.current;
    !D || D.id !== b.pointerId || (Ha(b), yt.current = null, D.moved && (Oa.current = !0), wa(J.current.endSplitDrag({ cancel: !D.moved })), D.owner.hasPointerCapture(D.id) && D.owner.releasePointerCapture(D.id));
  }, Es = (b) => {
    const { frames: D, start: P } = e0(r, b.currentTarget.dataset.handle), ne = { ArrowLeft: D[Math.max(0, P - 1)].mode, ArrowRight: D[Math.min(3, P + 1)].mode, Home: "triple", Enter: r === "dual" ? "triple" : "dual", " ": "dual" };
    ne[b.key] && (b.preventDefault(), _t(ne[b.key]));
  }, As = (b) => {
    var P;
    if (!b.isPrimary || b.button !== 0 || je || (((P = qt.current) == null ? void 0 : P.id) === b.pointerId && Ta(b), qt.current || yt.current && yt.current.id !== b.pointerId) || (Oa.current = !1, ae || b.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const D = Ca(b);
    !et && Z.status === "connected" && b.target.closest(".hmi-vehicle-pane") && D.y > 88 && (r !== "single" || D.x > 64) || !et && (dt && D.y > 88 || b.target.closest("button") && D.y > 88) || et && b.target.closest("button") && !b.target.closest(".hmi-pull-dismiss") || (qt.current = { id: b.pointerId, x: D.x, y: D.y, time: b.timeStamp, active: !1, axis: null, open: et });
  }, Jc = (b) => {
    var pe;
    const D = qt.current;
    if (!D || D.id !== b.pointerId) return;
    if (!b.buttons) {
      Ta(b);
      return;
    }
    const P = Ca(b), ne = P.x - D.x, xe = P.y - D.y;
    if (!D.active) {
      if (Math.max(Math.abs(ne), Math.abs(xe)) < 9) return;
      if (!D.open && !dt && ["single", "map"].includes(r) && Math.abs(ne) > Math.abs(xe) * 1.2) {
        if (!((pe = J.current) != null && pe.beginSplitDrag(D.x, D.time))) {
          qt.current = null;
          return;
        }
        D.axis = "split";
      } else if (Math.abs(xe) > Math.abs(ne) * 1.2 && (D.open || xe > 0))
        D.axis = "pull", na.current = document.activeElement, Dt.current.begin(D.y, D.time);
      else {
        qt.current = null;
        return;
      }
      D.active = !0, b.currentTarget.setPointerCapture(b.pointerId), R.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    b.preventDefault(), b.stopPropagation(), D.axis === "pull" ? Dt.current.move(P.y, b.timeStamp) : J.current.updateSplitDrag(P.x, b.timeStamp);
  }, yn = (b) => {
    const D = qt.current;
    if (!(!D || D.id !== b.pointerId) && (qt.current = null, !!D.active)) {
      if (Oa.current = !0, b.preventDefault(), b.stopPropagation(), D.axis === "pull") {
        const P = Dt.current.release(b.timeStamp), ne = new URL(location.href);
        P ? ne.searchParams.set("panel", "control") : ne.searchParams.delete("panel"), history.replaceState(null, "", ne);
      } else wa(J.current.endSplitDrag());
      b.currentTarget.hasPointerCapture(b.pointerId) && b.currentTarget.releasePointerCapture(b.pointerId);
    }
  }, Ta = (b) => {
    const D = qt.current;
    !D || b && b.pointerId !== D.id || (qt.current = null, D != null && D.active && (D.axis === "pull" ? Dt.current.cancel() : wa(J.current.endSplitDrag({ cancel: !0 }))));
  };
  return U.useEffect(() => {
    const b = we.current;
    let D = 0, P = 0;
    const ne = (pe) => {
      if (je || ae || pe.target.closest("input,textarea,select")) return;
      const re = Dt.current.getSnapshot(), Je = b.getBoundingClientRect(), Qe = (pe.clientY - Je.top) / g <= 88, Yt = !dt && !pe.target.closest(".hmi-media-pane,.hmi-dock");
      if (re.target === 0 && (!Qe && !Yt || re.progress > 0) || re.dragging) return;
      const ga = pe.deltaY * (pe.deltaMode === 1 ? 20 : pe.deltaMode === 2 ? 600 : 1) / g;
      re.target === 0 && ga < 0 || re.target === 1 && ga > 0 || (pe.preventDefault(), pe.timeStamp - P > 220 && (D = 0), D += ga, P = pe.timeStamp, Math.abs(D) > 100 && (ma(ga > 0), D = 0));
    }, xe = () => {
      Ta(), Gl();
    };
    return b.addEventListener("wheel", ne, { passive: !1 }), window.addEventListener("blur", xe), window.addEventListener("resize", xe), () => {
      b.removeEventListener("wheel", ne), window.removeEventListener("blur", xe), window.removeEventListener("resize", xe);
    };
  }, [g, dt, ae, je, ma]), /* @__PURE__ */ i.jsx(l0.Provider, { value: { scale: g, pixelRatio: p }, children: /* @__PURE__ */ i.jsxs("main", { className: `hmi-workbench ${f ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-viewport", ref: le, children: /* @__PURE__ */ i.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * g, height: 1080 * g }, children: /* @__PURE__ */ i.jsxs("div", { ref: we, className: "hmi-stage", onClickCapture: (b) => {
      Oa.current && b.detail > 0 && (b.preventDefault(), b.stopPropagation(), Oa.current = !1);
    }, onPointerDownCapture: As, onPointerMoveCapture: Jc, onPointerUpCapture: yn, onPointerCancelCapture: Ta, onLostPointerCapture: (b) => {
      b.target === b.currentTarget && Ta(b);
    }, "data-control-center": et, "data-split-dragging": !!h.dragging, "data-mode": r, "data-view": Ue, "data-theme": q, "data-settled": h.settled, "data-scene-id": R.id, style: { transform: `scale(${g})` }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-base-layer", inert: ae || je, "aria-hidden": ae || je, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-content-layer", inert: et, "aria-hidden": et, children: [
          (r === "map" || $e.map > 0) && /* @__PURE__ */ i.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: $e.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ i.jsx("img", { src: h0("map"), alt: "" }),
            /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          (r === "single" || $e.single > 0) && /* @__PURE__ */ i.jsx("div", { className: "hmi-dock-underlay", style: { opacity: $e.single }, children: /* @__PURE__ */ i.jsx("img", { src: $h, onError: Jh, alt: "" }) }),
          /* @__PURE__ */ i.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": q === "light" && h.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: dt || !wt.panes.vehicle.opacity,
              "aria-hidden": dt || !wt.panes.vehicle.opacity,
              ref: ye,
              style: vo(Oe.vehicle),
              onPointerDown: (b) => pa(b, "start"),
              onPointerMove: (b) => pa(b, "move"),
              onPointerUp: (b) => pa(b, "end"),
              onPointerCancel: (b) => pa(b, "cancel"),
              children: [
                !tt && $e.triple > 0 && /* @__PURE__ */ i.jsx("img", { className: "hmi-top-loading", style: { opacity: $e.triple }, src: q === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1", alt: "车辆俯视预览", draggable: "false" }),
                !tt && $e.triple < 1 && /* @__PURE__ */ i.jsx(
                  "img",
                  {
                    className: "hmi-purple-reference",
                    style: oi,
                    src: $h,
                    fetchPriority: "high",
                    onError: Jh,
                    alt: "Sketch 紫色车辆静态视觉参考，非实时三维车辆",
                    "aria-hidden": $e.triple > 0.99,
                    draggable: "false"
                  }
                ),
                /* @__PURE__ */ i.jsx("canvas", { className: "hmi-vehicle-canvas", ref: de, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: tt ? "visible" : "hidden" } }, ys),
                !tt && /* @__PURE__ */ i.jsx("div", { className: "hmi-car-status", role: "status", children: ps ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                  "实时车模加载失败 ",
                  /* @__PURE__ */ i.jsx("button", { onClick: () => vs((b) => b + 1), children: "重新加载" })
                ] }) : Xc }),
                /* @__PURE__ */ i.jsx(Sy, { weights: $e }),
                /* @__PURE__ */ i.jsx(Ey, { scene: R, snapshot: Z, opacity: $e.triple, active: ql && tt, onFeedback: Ot })
              ]
            }
          ),
          /* @__PURE__ */ i.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: dt || !wt.panes.map.opacity, "aria-hidden": dt, style: vo(Oe.map, Kc), children: /* @__PURE__ */ i.jsx(Sa, { active: ft, children: /* @__PURE__ */ i.jsx(kg, { pane: Oe.map, weights: $e, onFeedback: Ot }) }) }),
          /* @__PURE__ */ i.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: dt || !wt.panes.media.opacity, "aria-hidden": dt, style: vo(Oe.media), children: [
            /* @__PURE__ */ i.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - Tt, visibility: Tt === 1 ? "hidden" : void 0 }, inert: Tt > 0.5, children: /* @__PURE__ */ i.jsx(Sa, { active: Nt, children: /* @__PURE__ */ i.jsx(
              xy,
              {
                playing: V,
                onTogglePlay: rl,
                trackIndex: $,
                onSelectTrack: at,
                onExpand: js,
                onFeedback: Ot
              }
            ) }) }),
            /* @__PURE__ */ i.jsx("div", { className: "hmi-wide-music", inert: Tt <= 0.5, style: { opacity: Tt, visibility: Tt === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - ha)}px,0,0)` }, children: /* @__PURE__ */ i.jsx(Sa, { active: Tt > 0 || r === "music", children: /* @__PURE__ */ i.jsx(
              ny,
              {
                snapshot: Q,
                store: M,
                onFeedback: Ot,
                splitLibrary: ha === 0,
                onOpenImmersive: ha === 1 ? ce : void 0
              }
            ) }) })
          ] }),
          /* @__PURE__ */ i.jsx(Sa, { active: ee, children: /* @__PURE__ */ i.jsx(ty, { open: ee, page: W, onPageChange: mn, store: M, snapshot: Q, onFeedback: Ot }) }),
          /* @__PURE__ */ i.jsx(Sa, { active: w === "weather", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: w !== "weather", hidden: w !== "weather", children: /* @__PURE__ */ i.jsx(oy, { onClose: Da, onFeedback: Ot }) }) }),
          /* @__PURE__ */ i.jsx(Sa, { active: w === "surround", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: w !== "surround", hidden: w !== "surround", children: /* @__PURE__ */ i.jsx(fy, { onOverhead: () => _t("triple"), scene: R, vehicleSnapshot: Z, onClose: Da, onFeedback: Ot }) }) }),
          /* @__PURE__ */ i.jsx(Sa, { active: w === "seat", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: w !== "seat", hidden: w !== "seat", children: /* @__PURE__ */ i.jsx(qg, { settings: M, onClimate: () => vt("climate"), onFeedback: Ot }) }) }),
          /* @__PURE__ */ i.jsx(Sa, { active: w === "climate", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: w !== "climate", hidden: w !== "climate", children: /* @__PURE__ */ i.jsx(Yg, { store: M, snapshot: Q, onSeat: () => vt("seat"), onFeedback: Ot }) }) }),
          /* @__PURE__ */ i.jsx(Sa, { active: w === "apps", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: w !== "apps", hidden: w !== "apps", children: /* @__PURE__ */ i.jsx(Zg, { onOpenApp: vt, onOpenSettings: Aa, onMap: () => _t("dual"), onFeedback: Ot }) }) })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: ot.progress, pointerEvents: et ? "auto" : "none" } }),
        /* @__PURE__ */ i.jsxs(
          "section",
          {
            ref: cl,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !et,
            "aria-hidden": !et,
            "data-progress": ot.progress.toFixed(4),
            style: { transform: `translate3d(0,${(ot.progress - 1) * 1080}px,0)`, visibility: et ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ i.jsx(Sa, { active: et, children: /* @__PURE__ */ i.jsx(Jg, { settings: M, scene: R, vehicle: Z.state, onFeedback: Ot, onOpenSettings: Aa, onOpenApp: vt, onClose: _a, progress: ot.progress }) }),
              /* @__PURE__ */ i.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: _a })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx(
          t1,
          {
            darkArtwork: on || Zc,
            singleWeight: dt ? 1 : ($e.single + ($e.map || 0) + ha * Oe.media.opacity) * (1 - ot.progress) + ot.progress,
            wirelessEnabled: Q.values.wirelessCharging,
            onSwitch: () => _t(is[(is.indexOf(r) + 1) % is.length]),
            onFeedback: Ot
          }
        ),
        /* @__PURE__ */ i.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": et, onClick: () => ma(!et), onKeyDown: (b) => {
          b.key === "ArrowDown" && (b.preventDefault(), ma(!0));
        } }),
        ["main", "second", "left", "right"].map((b) => {
          var re;
          const D = b === "left" || b === "right", P = ((re = h.grab) == null ? void 0 : re.handle) === b, ne = b === "main" || (b === "second" ? ul === 3 : ul < 3 && (ul !== 1 || (b === "left" ? wt.split.position !== 0 : wt.split.position !== 1920))), xe = P ? h.grab.position : D ? b === "left" ? 0 : 1920 : b === "second" ? ui : gn, pe = dt || et || !ne && !P;
          return /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "hmi-split-handle" + (D && !P ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": b,
              hidden: pe,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[b],
              style: { left: Math.max(14, Math.min(1896, xe - 5)) },
              onPointerDown: Ua,
              onPointerMove: Ha,
              onPointerUp: $c,
              onPointerCancel: Gl,
              onLostPointerCapture: Gl,
              onKeyDown: Es,
              onDoubleClick: () => _t("triple"),
              children: /* @__PURE__ */ i.jsx("img", { src: qc(by), alt: "" })
            },
            b
          );
        }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": on || ii, style: !dt && !et ? { "--hmi-dock-underlay-opacity": $e.triple } : void 0, children: /* @__PURE__ */ i.jsx(
          e1,
          {
            playing: V,
            onTogglePlay: () => M.setSession("playing", !V),
            temperature: te,
            track: Yl,
            progress: Q.session.musicProgress / 299 * 100,
            onNext: () => at(($ + 1) % la.length),
            muted: me,
            onVolume: ci,
            onClimate: () => vt("climate"),
            onApps: () => vt("apps"),
            onTemperatureChange: (b) => M.setSession("temperature", b),
            onHome: () => _t("triple"),
            onSeat: () => vt("seat"),
            onMap: () => _t("dual"),
            onMedia: () => vt("music"),
            onSurround: () => vt("surround"),
            onWeather: () => vt("weather"),
            onVehicle: () => Aa(W),
            onFeedback: Ot
          }
        ) })
      ] }),
      /* @__PURE__ */ i.jsx(Sa, { active: ae, children: /* @__PURE__ */ i.jsx(my, { open: ae, snapshot: Q, store: M, onClose: si }) }),
      je && /* @__PURE__ */ i.jsx(
        sy,
        {
          liked: Q.session.musicLiked,
          onClose: Se,
          onToggleFavorite: () => M.setSession("musicLiked", !M.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !f && /* @__PURE__ */ i.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ i.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        is.map((b, D) => /* @__PURE__ */ i.jsxs("button", { "aria-pressed": !dt && r === b, onClick: () => _t(b), children: [
          vy[D],
          /* @__PURE__ */ i.jsx("kbd", { children: D + 1 })
        ] }, b)),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": ee, onClick: () => Aa(W), children: "车辆设置" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-motion-status", role: "status", children: ot.dragging ? "拖动中" : ot.settled ? h.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ i.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: A })
    ] })
  ] }) });
}
zg.createRoot(document.getElementById("hmi-root")).render(/* @__PURE__ */ i.jsx(Ay, {}));

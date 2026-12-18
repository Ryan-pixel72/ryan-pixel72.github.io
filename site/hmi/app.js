function Vs(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var V5 = { exports: {} }, W0 = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var P9;
function Xs() {
  if (P9) return W0;
  P9 = 1;
  var c = Symbol.for("react.transitional.element"), f = Symbol.for("react.fragment");
  function m(u, p, y) {
    var b = null;
    if (y !== void 0 && (b = "" + y), p.key !== void 0 && (b = "" + p.key), "key" in p) {
      y = {};
      for (var A in p)
        A !== "key" && (y[A] = p[A]);
    } else y = p;
    return p = y.ref, {
      $$typeof: c,
      type: u,
      key: b,
      ref: p !== void 0 ? p : null,
      props: y
    };
  }
  return W0.Fragment = f, W0.jsx = m, W0.jsxs = m, W0;
}
var ei;
function Ks() {
  return ei || (ei = 1, V5.exports = Xs()), V5.exports;
}
var o = Ks(), X5 = { exports: {} }, C1 = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ti;
function Js() {
  if (ti) return C1;
  ti = 1;
  var c = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), m = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), b = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), C = Symbol.for("react.memo"), M = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), Y = Symbol.iterator;
  function U(h) {
    return h === null || typeof h != "object" ? null : (h = Y && h[Y] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var $ = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, n1 = Object.assign, X = {};
  function H(h, D, V) {
    this.props = h, this.context = D, this.refs = X, this.updater = V || $;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(h, D) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, D, "setState");
  }, H.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function K() {
  }
  K.prototype = H.prototype;
  function r1(h, D, V) {
    this.props = h, this.context = D, this.refs = X, this.updater = V || $;
  }
  var v1 = r1.prototype = new K();
  v1.constructor = r1, n1(v1, H.prototype), v1.isPureReactComponent = !0;
  var W = Array.isArray;
  function y1() {
  }
  var P = { H: null, A: null, T: null, S: null }, O = Object.prototype.hasOwnProperty;
  function s1(h, D, V) {
    var e1 = V.ref;
    return {
      $$typeof: c,
      type: h,
      key: D,
      ref: e1 !== void 0 ? e1 : null,
      props: V
    };
  }
  function F(h, D) {
    return s1(h.type, D, h.props);
  }
  function k(h) {
    return typeof h == "object" && h !== null && h.$$typeof === c;
  }
  function J(h) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(V) {
      return D[V];
    });
  }
  var l1 = /\/+/g;
  function f1(h, D) {
    return typeof h == "object" && h !== null && h.key != null ? J("" + h.key) : D.toString(36);
  }
  function A1(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(y1, y1) : (h.status = "pending", h.then(
          function(D) {
            h.status === "pending" && (h.status = "fulfilled", h.value = D);
          },
          function(D) {
            h.status === "pending" && (h.status = "rejected", h.reason = D);
          }
        )), h.status) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function z(h, D, V, e1, m1) {
    var g1 = typeof h;
    (g1 === "undefined" || g1 === "boolean") && (h = null);
    var B1 = !1;
    if (h === null) B1 = !0;
    else
      switch (g1) {
        case "bigint":
        case "string":
        case "number":
          B1 = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case c:
            case f:
              B1 = !0;
              break;
            case M:
              return B1 = h._init, z(
                B1(h._payload),
                D,
                V,
                e1,
                m1
              );
          }
      }
    if (B1)
      return m1 = m1(h), B1 = e1 === "" ? "." + f1(h, 0) : e1, W(m1) ? (V = "", B1 != null && (V = B1.replace(l1, "$&/") + "/"), z(m1, D, V, "", function(me) {
        return me;
      })) : m1 != null && (k(m1) && (m1 = F(
        m1,
        V + (m1.key == null || h && h.key === m1.key ? "" : ("" + m1.key).replace(
          l1,
          "$&/"
        ) + "/") + B1
      )), D.push(m1)), 1;
    B1 = 0;
    var q1 = e1 === "" ? "." : e1 + ":";
    if (W(h))
      for (var j1 = 0; j1 < h.length; j1++)
        e1 = h[j1], g1 = q1 + f1(e1, j1), B1 += z(
          e1,
          D,
          V,
          g1,
          m1
        );
    else if (j1 = U(h), typeof j1 == "function")
      for (h = j1.call(h), j1 = 0; !(e1 = h.next()).done; )
        e1 = e1.value, g1 = q1 + f1(e1, j1++), B1 += z(
          e1,
          D,
          V,
          g1,
          m1
        );
    else if (g1 === "object") {
      if (typeof h.then == "function")
        return z(
          A1(h),
          D,
          V,
          e1,
          m1
        );
      throw D = String(h), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return B1;
  }
  function j(h, D, V) {
    if (h == null) return h;
    var e1 = [], m1 = 0;
    return z(h, e1, "", "", function(g1) {
      return D.call(V, g1, m1++);
    }), e1;
  }
  function G(h) {
    if (h._status === -1) {
      var D = h._result;
      D = D(), D.then(
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = V);
        },
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = V);
        }
      ), h._status === -1 && (h._status = 0, h._result = D);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var t1 = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  }, a1 = {
    map: j,
    forEach: function(h, D, V) {
      j(
        h,
        function() {
          D.apply(this, arguments);
        },
        V
      );
    },
    count: function(h) {
      var D = 0;
      return j(h, function() {
        D++;
      }), D;
    },
    toArray: function(h) {
      return j(h, function(D) {
        return D;
      }) || [];
    },
    only: function(h) {
      if (!k(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return C1.Activity = T, C1.Children = a1, C1.Component = H, C1.Fragment = m, C1.Profiler = p, C1.PureComponent = r1, C1.StrictMode = u, C1.Suspense = g, C1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, C1.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return P.H.useMemoCache(h);
    }
  }, C1.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, C1.cacheSignal = function() {
    return null;
  }, C1.cloneElement = function(h, D, V) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var e1 = n1({}, h.props), m1 = h.key;
    if (D != null)
      for (g1 in D.key !== void 0 && (m1 = "" + D.key), D)
        !O.call(D, g1) || g1 === "key" || g1 === "__self" || g1 === "__source" || g1 === "ref" && D.ref === void 0 || (e1[g1] = D[g1]);
    var g1 = arguments.length - 2;
    if (g1 === 1) e1.children = V;
    else if (1 < g1) {
      for (var B1 = Array(g1), q1 = 0; q1 < g1; q1++)
        B1[q1] = arguments[q1 + 2];
      e1.children = B1;
    }
    return s1(h.type, m1, e1);
  }, C1.createContext = function(h) {
    return h = {
      $$typeof: b,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: y,
      _context: h
    }, h;
  }, C1.createElement = function(h, D, V) {
    var e1, m1 = {}, g1 = null;
    if (D != null)
      for (e1 in D.key !== void 0 && (g1 = "" + D.key), D)
        O.call(D, e1) && e1 !== "key" && e1 !== "__self" && e1 !== "__source" && (m1[e1] = D[e1]);
    var B1 = arguments.length - 2;
    if (B1 === 1) m1.children = V;
    else if (1 < B1) {
      for (var q1 = Array(B1), j1 = 0; j1 < B1; j1++)
        q1[j1] = arguments[j1 + 2];
      m1.children = q1;
    }
    if (h && h.defaultProps)
      for (e1 in B1 = h.defaultProps, B1)
        m1[e1] === void 0 && (m1[e1] = B1[e1]);
    return s1(h, g1, m1);
  }, C1.createRef = function() {
    return { current: null };
  }, C1.forwardRef = function(h) {
    return { $$typeof: A, render: h };
  }, C1.isValidElement = k, C1.lazy = function(h) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: h },
      _init: G
    };
  }, C1.memo = function(h, D) {
    return {
      $$typeof: C,
      type: h,
      compare: D === void 0 ? null : D
    };
  }, C1.startTransition = function(h) {
    var D = P.T, V = {};
    P.T = V;
    try {
      var e1 = h(), m1 = P.S;
      m1 !== null && m1(V, e1), typeof e1 == "object" && e1 !== null && typeof e1.then == "function" && e1.then(y1, t1);
    } catch (g1) {
      t1(g1);
    } finally {
      D !== null && V.types !== null && (D.types = V.types), P.T = D;
    }
  }, C1.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, C1.use = function(h) {
    return P.H.use(h);
  }, C1.useActionState = function(h, D, V) {
    return P.H.useActionState(h, D, V);
  }, C1.useCallback = function(h, D) {
    return P.H.useCallback(h, D);
  }, C1.useContext = function(h) {
    return P.H.useContext(h);
  }, C1.useDebugValue = function() {
  }, C1.useDeferredValue = function(h, D) {
    return P.H.useDeferredValue(h, D);
  }, C1.useEffect = function(h, D) {
    return P.H.useEffect(h, D);
  }, C1.useEffectEvent = function(h) {
    return P.H.useEffectEvent(h);
  }, C1.useId = function() {
    return P.H.useId();
  }, C1.useImperativeHandle = function(h, D, V) {
    return P.H.useImperativeHandle(h, D, V);
  }, C1.useInsertionEffect = function(h, D) {
    return P.H.useInsertionEffect(h, D);
  }, C1.useLayoutEffect = function(h, D) {
    return P.H.useLayoutEffect(h, D);
  }, C1.useMemo = function(h, D) {
    return P.H.useMemo(h, D);
  }, C1.useOptimistic = function(h, D) {
    return P.H.useOptimistic(h, D);
  }, C1.useReducer = function(h, D, V) {
    return P.H.useReducer(h, D, V);
  }, C1.useRef = function(h) {
    return P.H.useRef(h);
  }, C1.useState = function(h) {
    return P.H.useState(h);
  }, C1.useSyncExternalStore = function(h, D, V) {
    return P.H.useSyncExternalStore(
      h,
      D,
      V
    );
  }, C1.useTransition = function() {
    return P.H.useTransition();
  }, C1.version = "19.2.0", C1;
}
var ai;
function C8() {
  return ai || (ai = 1, X5.exports = Js()), X5.exports;
}
var Z = C8();
const R6 = /* @__PURE__ */ Vs(Z);
var K5 = { exports: {} }, I0 = {}, J5 = { exports: {} }, $5 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var li;
function $s() {
  return li || (li = 1, (function(c) {
    function f(z, j) {
      var G = z.length;
      z.push(j);
      e: for (; 0 < G; ) {
        var t1 = G - 1 >>> 1, a1 = z[t1];
        if (0 < p(a1, j))
          z[t1] = j, z[G] = a1, G = t1;
        else break e;
      }
    }
    function m(z) {
      return z.length === 0 ? null : z[0];
    }
    function u(z) {
      if (z.length === 0) return null;
      var j = z[0], G = z.pop();
      if (G !== j) {
        z[0] = G;
        e: for (var t1 = 0, a1 = z.length, h = a1 >>> 1; t1 < h; ) {
          var D = 2 * (t1 + 1) - 1, V = z[D], e1 = D + 1, m1 = z[e1];
          if (0 > p(V, G))
            e1 < a1 && 0 > p(m1, V) ? (z[t1] = m1, z[e1] = G, t1 = e1) : (z[t1] = V, z[D] = G, t1 = D);
          else if (e1 < a1 && 0 > p(m1, G))
            z[t1] = m1, z[e1] = G, t1 = e1;
          else break e;
        }
      }
      return j;
    }
    function p(z, j) {
      var G = z.sortIndex - j.sortIndex;
      return G !== 0 ? G : z.id - j.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var y = performance;
      c.unstable_now = function() {
        return y.now();
      };
    } else {
      var b = Date, A = b.now();
      c.unstable_now = function() {
        return b.now() - A;
      };
    }
    var g = [], C = [], M = 1, T = null, Y = 3, U = !1, $ = !1, n1 = !1, X = !1, H = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, r1 = typeof setImmediate < "u" ? setImmediate : null;
    function v1(z) {
      for (var j = m(C); j !== null; ) {
        if (j.callback === null) u(C);
        else if (j.startTime <= z)
          u(C), j.sortIndex = j.expirationTime, f(g, j);
        else break;
        j = m(C);
      }
    }
    function W(z) {
      if (n1 = !1, v1(z), !$)
        if (m(g) !== null)
          $ = !0, y1 || (y1 = !0, J());
        else {
          var j = m(C);
          j !== null && A1(W, j.startTime - z);
        }
    }
    var y1 = !1, P = -1, O = 5, s1 = -1;
    function F() {
      return X ? !0 : !(c.unstable_now() - s1 < O);
    }
    function k() {
      if (X = !1, y1) {
        var z = c.unstable_now();
        s1 = z;
        var j = !0;
        try {
          e: {
            $ = !1, n1 && (n1 = !1, K(P), P = -1), U = !0;
            var G = Y;
            try {
              t: {
                for (v1(z), T = m(g); T !== null && !(T.expirationTime > z && F()); ) {
                  var t1 = T.callback;
                  if (typeof t1 == "function") {
                    T.callback = null, Y = T.priorityLevel;
                    var a1 = t1(
                      T.expirationTime <= z
                    );
                    if (z = c.unstable_now(), typeof a1 == "function") {
                      T.callback = a1, v1(z), j = !0;
                      break t;
                    }
                    T === m(g) && u(g), v1(z);
                  } else u(g);
                  T = m(g);
                }
                if (T !== null) j = !0;
                else {
                  var h = m(C);
                  h !== null && A1(
                    W,
                    h.startTime - z
                  ), j = !1;
                }
              }
              break e;
            } finally {
              T = null, Y = G, U = !1;
            }
            j = void 0;
          }
        } finally {
          j ? J() : y1 = !1;
        }
      }
    }
    var J;
    if (typeof r1 == "function")
      J = function() {
        r1(k);
      };
    else if (typeof MessageChannel < "u") {
      var l1 = new MessageChannel(), f1 = l1.port2;
      l1.port1.onmessage = k, J = function() {
        f1.postMessage(null);
      };
    } else
      J = function() {
        H(k, 0);
      };
    function A1(z, j) {
      P = H(function() {
        z(c.unstable_now());
      }, j);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, c.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : O = 0 < z ? Math.floor(1e3 / z) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return Y;
    }, c.unstable_next = function(z) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
          var j = 3;
          break;
        default:
          j = Y;
      }
      var G = Y;
      Y = j;
      try {
        return z();
      } finally {
        Y = G;
      }
    }, c.unstable_requestPaint = function() {
      X = !0;
    }, c.unstable_runWithPriority = function(z, j) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var G = Y;
      Y = z;
      try {
        return j();
      } finally {
        Y = G;
      }
    }, c.unstable_scheduleCallback = function(z, j, G) {
      var t1 = c.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? t1 + G : t1) : G = t1, z) {
        case 1:
          var a1 = -1;
          break;
        case 2:
          a1 = 250;
          break;
        case 5:
          a1 = 1073741823;
          break;
        case 4:
          a1 = 1e4;
          break;
        default:
          a1 = 5e3;
      }
      return a1 = G + a1, z = {
        id: M++,
        callback: j,
        priorityLevel: z,
        startTime: G,
        expirationTime: a1,
        sortIndex: -1
      }, G > t1 ? (z.sortIndex = G, f(C, z), m(g) === null && z === m(C) && (n1 ? (K(P), P = -1) : n1 = !0, A1(W, G - t1))) : (z.sortIndex = a1, f(g, z), $ || U || ($ = !0, y1 || (y1 = !0, J()))), z;
    }, c.unstable_shouldYield = F, c.unstable_wrapCallback = function(z) {
      var j = Y;
      return function() {
        var G = Y;
        Y = j;
        try {
          return z.apply(this, arguments);
        } finally {
          Y = G;
        }
      };
    };
  })($5)), $5;
}
var ni;
function Ws() {
  return ni || (ni = 1, J5.exports = $s()), J5.exports;
}
var W5 = { exports: {} }, Le = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ii;
function Is() {
  if (ii) return Le;
  ii = 1;
  var c = C8();
  function f(g) {
    var C = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      C += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        C += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return "Minified React error #" + g + "; visit " + C + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m() {
  }
  var u = {
    d: {
      f: m,
      r: function() {
        throw Error(f(522));
      },
      D: m,
      C: m,
      L: m,
      m,
      X: m,
      S: m,
      M: m
    },
    p: 0,
    findDOMNode: null
  }, p = Symbol.for("react.portal");
  function y(g, C, M) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: T == null ? null : "" + T,
      children: g,
      containerInfo: C,
      implementation: M
    };
  }
  var b = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(g, C) {
    if (g === "font") return "";
    if (typeof C == "string")
      return C === "use-credentials" ? C : "";
  }
  return Le.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, Le.createPortal = function(g, C) {
    var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!C || C.nodeType !== 1 && C.nodeType !== 9 && C.nodeType !== 11)
      throw Error(f(299));
    return y(g, C, null, M);
  }, Le.flushSync = function(g) {
    var C = b.T, M = u.p;
    try {
      if (b.T = null, u.p = 2, g) return g();
    } finally {
      b.T = C, u.p = M, u.d.f();
    }
  }, Le.preconnect = function(g, C) {
    typeof g == "string" && (C ? (C = C.crossOrigin, C = typeof C == "string" ? C === "use-credentials" ? C : "" : void 0) : C = null, u.d.C(g, C));
  }, Le.prefetchDNS = function(g) {
    typeof g == "string" && u.d.D(g);
  }, Le.preinit = function(g, C) {
    if (typeof g == "string" && C && typeof C.as == "string") {
      var M = C.as, T = A(M, C.crossOrigin), Y = typeof C.integrity == "string" ? C.integrity : void 0, U = typeof C.fetchPriority == "string" ? C.fetchPriority : void 0;
      M === "style" ? u.d.S(
        g,
        typeof C.precedence == "string" ? C.precedence : void 0,
        {
          crossOrigin: T,
          integrity: Y,
          fetchPriority: U
        }
      ) : M === "script" && u.d.X(g, {
        crossOrigin: T,
        integrity: Y,
        fetchPriority: U,
        nonce: typeof C.nonce == "string" ? C.nonce : void 0
      });
    }
  }, Le.preinitModule = function(g, C) {
    if (typeof g == "string")
      if (typeof C == "object" && C !== null) {
        if (C.as == null || C.as === "script") {
          var M = A(
            C.as,
            C.crossOrigin
          );
          u.d.M(g, {
            crossOrigin: M,
            integrity: typeof C.integrity == "string" ? C.integrity : void 0,
            nonce: typeof C.nonce == "string" ? C.nonce : void 0
          });
        }
      } else C == null && u.d.M(g);
  }, Le.preload = function(g, C) {
    if (typeof g == "string" && typeof C == "object" && C !== null && typeof C.as == "string") {
      var M = C.as, T = A(M, C.crossOrigin);
      u.d.L(g, M, {
        crossOrigin: T,
        integrity: typeof C.integrity == "string" ? C.integrity : void 0,
        nonce: typeof C.nonce == "string" ? C.nonce : void 0,
        type: typeof C.type == "string" ? C.type : void 0,
        fetchPriority: typeof C.fetchPriority == "string" ? C.fetchPriority : void 0,
        referrerPolicy: typeof C.referrerPolicy == "string" ? C.referrerPolicy : void 0,
        imageSrcSet: typeof C.imageSrcSet == "string" ? C.imageSrcSet : void 0,
        imageSizes: typeof C.imageSizes == "string" ? C.imageSizes : void 0,
        media: typeof C.media == "string" ? C.media : void 0
      });
    }
  }, Le.preloadModule = function(g, C) {
    if (typeof g == "string")
      if (C) {
        var M = A(C.as, C.crossOrigin);
        u.d.m(g, {
          as: typeof C.as == "string" && C.as !== "script" ? C.as : void 0,
          crossOrigin: M,
          integrity: typeof C.integrity == "string" ? C.integrity : void 0
        });
      } else u.d.m(g);
  }, Le.requestFormReset = function(g) {
    u.d.r(g);
  }, Le.unstable_batchedUpdates = function(g, C) {
    return g(C);
  }, Le.useFormState = function(g, C, M) {
    return b.H.useFormState(g, C, M);
  }, Le.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, Le.version = "19.2.0", Le;
}
var si;
function Ps() {
  if (si) return W5.exports;
  si = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), W5.exports = Is(), W5.exports;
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
var ci;
function ec() {
  if (ci) return I0;
  ci = 1;
  var c = Ws(), f = C8(), m = Ps();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function y(e) {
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
  function b(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function A(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (y(e) !== e)
      throw Error(u(188));
  }
  function C(e) {
    var t = e.alternate;
    if (!t) {
      if (t = y(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var n = a.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === a) return g(n), e;
          if (i === l) return g(n), t;
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== l.return) a = n, l = i;
      else {
        for (var s = !1, r = n.child; r; ) {
          if (r === a) {
            s = !0, a = n, l = i;
            break;
          }
          if (r === l) {
            s = !0, l = n, a = i;
            break;
          }
          r = r.sibling;
        }
        if (!s) {
          for (r = i.child; r; ) {
            if (r === a) {
              s = !0, a = i, l = n;
              break;
            }
            if (r === l) {
              s = !0, l = i, a = n;
              break;
            }
            r = r.sibling;
          }
          if (!s) throw Error(u(189));
        }
      }
      if (a.alternate !== l) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : t;
  }
  function M(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = M(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var T = Object.assign, Y = Symbol.for("react.element"), U = Symbol.for("react.transitional.element"), $ = Symbol.for("react.portal"), n1 = Symbol.for("react.fragment"), X = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), K = Symbol.for("react.consumer"), r1 = Symbol.for("react.context"), v1 = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), y1 = Symbol.for("react.suspense_list"), P = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), s1 = Symbol.for("react.activity"), F = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var l1 = Symbol.for("react.client.reference");
  function f1(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === l1 ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case n1:
        return "Fragment";
      case H:
        return "Profiler";
      case X:
        return "StrictMode";
      case W:
        return "Suspense";
      case y1:
        return "SuspenseList";
      case s1:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case $:
          return "Portal";
        case r1:
          return e.displayName || "Context";
        case K:
          return (e._context.displayName || "Context") + ".Consumer";
        case v1:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case P:
          return t = e.displayName || null, t !== null ? t : f1(e.type) || "Memo";
        case O:
          t = e._payload, e = e._init;
          try {
            return f1(e(t));
          } catch {
          }
      }
    return null;
  }
  var A1 = Array.isArray, z = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, t1 = [], a1 = -1;
  function h(e) {
    return { current: e };
  }
  function D(e) {
    0 > a1 || (e.current = t1[a1], t1[a1] = null, a1--);
  }
  function V(e, t) {
    a1++, t1[a1] = e.current, e.current = t;
  }
  var e1 = h(null), m1 = h(null), g1 = h(null), B1 = h(null);
  function q1(e, t) {
    switch (V(g1, t), V(m1, e), V(e1, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? w9(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = w9(t), e = A9(t, e);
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
    D(e1), V(e1, e);
  }
  function j1() {
    D(e1), D(m1), D(g1);
  }
  function me(e) {
    e.memoizedState !== null && V(B1, e);
    var t = e1.current, a = A9(t, e.type);
    t !== a && (V(m1, e), V(e1, a));
  }
  function He(e) {
    m1.current === e && (D(e1), D(m1)), B1.current === e && (D(B1), X0._currentValue = G);
  }
  var ft, d4;
  function N2(e) {
    if (ft === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ft = t && t[1] || "", d4 = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ft + e + d4;
  }
  var dt = !1;
  function pt(e, t) {
    if (!e || dt) return "";
    dt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (_) {
                  var B = _;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (_) {
                  B = _;
                }
                e.call(q.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                B = _;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (_) {
            if (_ && B && typeof _.stack == "string")
              return [_.stack, B.stack];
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
      var i = l.DetermineComponentFrameRoot(), s = i[0], r = i[1];
      if (s && r) {
        var v = s.split(`
`), E = r.split(`
`);
        for (n = l = 0; l < v.length && !v[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < E.length && !E[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === v.length || n === E.length)
          for (l = v.length - 1, n = E.length - 1; 1 <= l && 0 <= n && v[l] !== E[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (v[l] !== E[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || v[l] !== E[n]) {
                  var N = `
` + v[l].replace(" at new ", " at ");
                  return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      dt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? N2(a) : "";
  }
  function p4(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return N2(e.type);
      case 16:
        return N2("Lazy");
      case 13:
        return e.child !== t && t !== null ? N2("Suspense Fallback") : N2("Suspense");
      case 19:
        return N2("SuspenseList");
      case 0:
      case 15:
        return pt(e.type, !1);
      case 11:
        return pt(e.type.render, !1);
      case 1:
        return pt(e.type, !0);
      case 31:
        return N2("Activity");
      default:
        return "";
    }
  }
  function de(e) {
    try {
      var t = "", a = null;
      do
        t += p4(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var mt = Object.prototype.hasOwnProperty, Z3 = c.unstable_scheduleCallback, q3 = c.unstable_cancelCallback, ht = c.unstable_shouldYield, Me = c.unstable_requestPaint, xe = c.unstable_now, We = c.unstable_getCurrentPriorityLevel, gt = c.unstable_ImmediatePriority, o2 = c.unstable_UserBlockingPriority, we = c.unstable_NormalPriority, Ie = c.unstable_LowPriority, c3 = c.unstable_IdlePriority, he = c.log, F6 = c.unstable_setDisableYieldValue, G1 = null, Ae = null;
  function w2(e) {
    if (typeof he == "function" && F6(e), Ae && typeof Ae.setStrictMode == "function")
      try {
        Ae.setStrictMode(G1, e);
      } catch {
      }
  }
  var I1 = Math.clz32 ? Math.clz32 : m4, O2 = Math.log, U2 = Math.LN2;
  function m4(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (O2(e) / U2 | 0) | 0;
  }
  var f2 = 256, u3 = 262144, r3 = 4194304;
  function A2(e) {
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
  function H3(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var r = l & 134217727;
    return r !== 0 ? (l = r & ~i, l !== 0 ? n = A2(l) : (s &= r, s !== 0 ? n = A2(s) : a || (a = r & ~e, a !== 0 && (n = A2(a))))) : (r = l & ~i, r !== 0 ? n = A2(r) : s !== 0 ? n = A2(s) : a || (a = l & ~e, a !== 0 && (n = A2(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, a = t & -t, i >= a || i === 32 && (a & 4194048) !== 0) ? t : n;
  }
  function R2(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Q6(e, t) {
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
  function e0() {
    var e = r3;
    return r3 <<= 1, (r3 & 62914560) === 0 && (r3 = 4194304), e;
  }
  function F3(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function d2(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function t0(e, t, a, l, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var r = e.entanglements, v = e.expirationTimes, E = e.hiddenUpdates;
    for (a = s & ~a; 0 < a; ) {
      var N = 31 - I1(a), q = 1 << N;
      r[N] = 0, v[N] = -1;
      var B = E[N];
      if (B !== null)
        for (E[N] = null, N = 0; N < B.length; N++) {
          var _ = B[N];
          _ !== null && (_.lane &= -536870913);
        }
      a &= ~q;
    }
    l !== 0 && o3(e, l, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function o3(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - I1(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function a0(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - I1(a), n = 1 << l;
      n & t | e[l] & t && (e[l] |= t), a &= ~n;
    }
  }
  function h4(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Pe(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Pe(e) {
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
  function l0(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ke() {
    var e = j.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : V9(e.type));
  }
  function S2(e, t) {
    var a = j.p;
    try {
      return j.p = e, t();
    } finally {
      j.p = a;
    }
  }
  var K1 = Math.random().toString(36).slice(2), le = "__reactFiber$" + K1, re = "__reactProps$" + K1, Fe = "__reactContainer$" + K1, L2 = "__reactEvents$" + K1, Y6 = "__reactListeners$" + K1, Q3 = "__reactHandles$" + K1, g4 = "__reactResources$" + K1, Se = "__reactMarker$" + K1;
  function Z2(e) {
    delete e[le], delete e[re], delete e[L2], delete e[Y6], delete e[Q3];
  }
  function ne(e) {
    var t = e[le];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Fe] || a[le]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = k9(e); e !== null; ) {
            if (a = e[le]) return a;
            e = k9(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function p2(e) {
    if (e = e[le] || e[Fe]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function q2(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function H2(e) {
    var t = e[g4];
    return t || (t = e[g4] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function w1(e) {
    e[Se] = !0;
  }
  var H1 = /* @__PURE__ */ new Set(), C4 = {};
  function P1(e, t) {
    E2(e, t), E2(e + "Capture", t);
  }
  function E2(e, t) {
    for (C4[e] = t, e = 0; e < t.length; e++)
      H1.add(t[e]);
  }
  var Y3 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), n0 = {}, i0 = {};
  function v4(e) {
    return mt.call(i0, e) ? !0 : mt.call(n0, e) ? !1 : Y3.test(e) ? i0[e] = !0 : (n0[e] = !0, !1);
  }
  function F2(e, t, a) {
    if (v4(t))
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
  function e2(e, t, a) {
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
  function m2(e, t, a, l) {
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
  function _e(e) {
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
  function G3(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function G6(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, i = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          a = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(s) {
          a = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function s0(e) {
    if (!e._valueTracker) {
      var t = G3(e) ? "checked" : "value";
      e._valueTracker = G6(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function ee(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = G3(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function f3(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var V6 = /[\n"\\]/g;
  function ze(e) {
    return e.replace(
      V6,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function c0(e, t, a, l, n, i, s, r) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + _e(t)) : e.value !== "" + _e(t) && (e.value = "" + _e(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? u0(e, s, _e(t)) : a != null ? u0(e, s, _e(a)) : l != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + _e(r) : e.removeAttribute("name");
  }
  function Ct(e, t, a, l, n, i, s, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || a != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        s0(e);
        return;
      }
      a = a != null ? "" + _e(a) : "", t = t != null ? "" + _e(t) : a, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = r ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), s0(e);
  }
  function u0(e, t, a) {
    t === "number" && f3(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function h2(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < a.length; n++)
        t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + _e(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function vt(e, t, a) {
    if (t != null && (t = "" + _e(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + _e(a) : "";
  }
  function V3(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(u(92));
        if (A1(l)) {
          if (1 < l.length) throw Error(u(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = _e(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), s0(e);
  }
  function d3(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var y4 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function b4(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || y4.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function X3(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var n in t)
        l = t[n], t.hasOwnProperty(n) && a[n] !== l && b4(e, n, l);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && b4(e, i, t[i]);
  }
  function r0(e) {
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
  var x4 = /* @__PURE__ */ new Map([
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
  ]), X6 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function yt(e) {
    return X6.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function g2() {
  }
  var o0 = null;
  function f0(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var t2 = null, d = null;
  function w(e) {
    var t = p2(e);
    if (t && (e = t.stateNode)) {
      var a = e[re] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (c0(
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
              'input[name="' + ze(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[re] || null;
                if (!n) throw Error(u(90));
                c0(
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
              l = a[t], l.form === e.form && ee(l);
          }
          break e;
        case "textarea":
          vt(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && h2(e, !!a.multiple, t, !1);
      }
    }
  }
  var Q = !1;
  function I(e, t, a) {
    if (Q) return e(t, a);
    Q = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Q = !1, (t2 !== null || d !== null) && (c6(), t2 && (t = t2, e = d, d = t2 = null, w(t), e)))
        for (t = 0; t < e.length; t++) w(e[t]);
    }
  }
  function h1(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[re] || null;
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
  var o1 = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), c1 = !1;
  if (o1)
    try {
      var k1 = {};
      Object.defineProperty(k1, "passive", {
        get: function() {
          c1 = !0;
        }
      }), window.addEventListener("test", k1, k1), window.removeEventListener("test", k1, k1);
    } catch {
      c1 = !1;
    }
  var J1 = null, V1 = null, Qe = null;
  function w8() {
    if (Qe) return Qe;
    var e, t = V1, a = t.length, l, n = "value" in J1 ? J1.value : J1.textContent, i = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++) ;
    var s = a - e;
    for (l = 1; l <= s && t[a - l] === n[i - l]; l++) ;
    return Qe = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function w4(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function A4() {
    return !0;
  }
  function A8() {
    return !1;
  }
  function Te(e) {
    function t(a, l, n, i, s) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (a = e[r], this[r] = a ? a(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? A4 : A8, this.isPropagationStopped = A8, this;
    }
    return T(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = A4);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = A4);
      },
      persist: function() {
      },
      isPersistent: A4
    }), t;
  }
  var K3 = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, S4 = Te(K3), d0 = T({}, K3, { view: 0, detail: 0 }), Yi = Te(d0), K6, J6, p0, L4 = T({}, d0, {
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
    getModifierState: W6,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== p0 && (p0 && e.type === "mousemove" ? (K6 = e.screenX - p0.screenX, J6 = e.screenY - p0.screenY) : J6 = K6 = 0, p0 = e), K6);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : J6;
    }
  }), S8 = Te(L4), Gi = T({}, L4, { dataTransfer: 0 }), Vi = Te(Gi), Xi = T({}, d0, { relatedTarget: 0 }), $6 = Te(Xi), Ki = T({}, K3, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ji = Te(Ki), $i = T({}, K3, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Wi = Te($i), Ii = T({}, K3, { data: 0 }), L8 = Te(Ii), Pi = {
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
  }, e7 = {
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
  }, t7 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function a7(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = t7[e]) ? !!t[e] : !1;
  }
  function W6() {
    return a7;
  }
  var l7 = T({}, d0, {
    key: function(e) {
      if (e.key) {
        var t = Pi[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = w4(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? e7[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: W6,
    charCode: function(e) {
      return e.type === "keypress" ? w4(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? w4(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), n7 = Te(l7), i7 = T({}, L4, {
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
  }), E8 = Te(i7), s7 = T({}, d0, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: W6
  }), c7 = Te(s7), u7 = T({}, K3, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), r7 = Te(u7), o7 = T({}, L4, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f7 = Te(o7), d7 = T({}, K3, {
    newState: 0,
    oldState: 0
  }), p7 = Te(d7), m7 = [9, 13, 27, 32], I6 = o1 && "CompositionEvent" in window, m0 = null;
  o1 && "documentMode" in document && (m0 = document.documentMode);
  var h7 = o1 && "TextEvent" in window && !m0, D8 = o1 && (!I6 || m0 && 8 < m0 && 11 >= m0), B8 = " ", M8 = !1;
  function k8(e, t) {
    switch (e) {
      case "keyup":
        return m7.indexOf(t.keyCode) !== -1;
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
  function _8(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var bt = !1;
  function g7(e, t) {
    switch (e) {
      case "compositionend":
        return _8(t);
      case "keypress":
        return t.which !== 32 ? null : (M8 = !0, B8);
      case "textInput":
        return e = t.data, e === B8 && M8 ? null : e;
      default:
        return null;
    }
  }
  function C7(e, t) {
    if (bt)
      return e === "compositionend" || !I6 && k8(e, t) ? (e = w8(), Qe = V1 = J1 = null, bt = !1, e) : null;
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
        return D8 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var v7 = {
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
  function z8(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!v7[e.type] : t === "textarea";
  }
  function T8(e, t, a, l) {
    t2 ? d ? d.push(l) : d = [l] : t2 = l, t = m6(t, "onChange"), 0 < t.length && (a = new S4(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var h0 = null, g0 = null;
  function y7(e) {
    g9(e, 0);
  }
  function E4(e) {
    var t = q2(e);
    if (ee(t)) return e;
  }
  function j8(e, t) {
    if (e === "change") return t;
  }
  var N8 = !1;
  if (o1) {
    var P6;
    if (o1) {
      var ea = "oninput" in document;
      if (!ea) {
        var O8 = document.createElement("div");
        O8.setAttribute("oninput", "return;"), ea = typeof O8.oninput == "function";
      }
      P6 = ea;
    } else P6 = !1;
    N8 = P6 && (!document.documentMode || 9 < document.documentMode);
  }
  function U8() {
    h0 && (h0.detachEvent("onpropertychange", R8), g0 = h0 = null);
  }
  function R8(e) {
    if (e.propertyName === "value" && E4(g0)) {
      var t = [];
      T8(
        t,
        g0,
        e,
        f0(e)
      ), I(y7, t);
    }
  }
  function b7(e, t, a) {
    e === "focusin" ? (U8(), h0 = t, g0 = a, h0.attachEvent("onpropertychange", R8)) : e === "focusout" && U8();
  }
  function x7(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return E4(g0);
  }
  function w7(e, t) {
    if (e === "click") return E4(t);
  }
  function A7(e, t) {
    if (e === "input" || e === "change")
      return E4(t);
  }
  function S7(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ye = typeof Object.is == "function" ? Object.is : S7;
  function C0(e, t) {
    if (Ye(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!mt.call(t, n) || !Ye(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Z8(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function q8(e, t) {
    var a = Z8(e);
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
      a = Z8(a);
    }
  }
  function H8(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? H8(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function F8(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = f3(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = f3(e.document);
    }
    return t;
  }
  function ta(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var L7 = o1 && "documentMode" in document && 11 >= document.documentMode, xt = null, aa = null, v0 = null, la = !1;
  function Q8(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    la || xt == null || xt !== f3(l) || (l = xt, "selectionStart" in l && ta(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), v0 && C0(v0, l) || (v0 = l, l = m6(aa, "onSelect"), 0 < l.length && (t = new S4(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = xt)));
  }
  function J3(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var wt = {
    animationend: J3("Animation", "AnimationEnd"),
    animationiteration: J3("Animation", "AnimationIteration"),
    animationstart: J3("Animation", "AnimationStart"),
    transitionrun: J3("Transition", "TransitionRun"),
    transitionstart: J3("Transition", "TransitionStart"),
    transitioncancel: J3("Transition", "TransitionCancel"),
    transitionend: J3("Transition", "TransitionEnd")
  }, na = {}, Y8 = {};
  o1 && (Y8 = document.createElement("div").style, "AnimationEvent" in window || (delete wt.animationend.animation, delete wt.animationiteration.animation, delete wt.animationstart.animation), "TransitionEvent" in window || delete wt.transitionend.transition);
  function $3(e) {
    if (na[e]) return na[e];
    if (!wt[e]) return e;
    var t = wt[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Y8)
        return na[e] = t[a];
    return e;
  }
  var G8 = $3("animationend"), V8 = $3("animationiteration"), X8 = $3("animationstart"), E7 = $3("transitionrun"), D7 = $3("transitionstart"), B7 = $3("transitioncancel"), K8 = $3("transitionend"), J8 = /* @__PURE__ */ new Map(), ia = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ia.push("scrollEnd");
  function C2(e, t) {
    J8.set(e, t), P1(t, [e]);
  }
  var D4 = typeof reportError == "function" ? reportError : function(e) {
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
  }, a2 = [], At = 0, sa = 0;
  function B4() {
    for (var e = At, t = sa = At = 0; t < e; ) {
      var a = a2[t];
      a2[t++] = null;
      var l = a2[t];
      a2[t++] = null;
      var n = a2[t];
      a2[t++] = null;
      var i = a2[t];
      if (a2[t++] = null, l !== null && n !== null) {
        var s = l.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), l.pending = n;
      }
      i !== 0 && $8(a, n, i);
    }
  }
  function M4(e, t, a, l) {
    a2[At++] = e, a2[At++] = t, a2[At++] = a, a2[At++] = l, sa |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function ca(e, t, a, l) {
    return M4(e, t, a, l), k4(e);
  }
  function W3(e, t) {
    return M4(e, null, null, t), k4(e);
  }
  function $8(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - I1(a), e = i.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), i) : null;
  }
  function k4(e) {
    if (50 < q0)
      throw q0 = 0, g5 = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var St = {};
  function M7(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ge(e, t, a, l) {
    return new M7(e, t, a, l);
  }
  function ua(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Q2(e, t) {
    var a = e.alternate;
    return a === null ? (a = Ge(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function W8(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function _4(e, t, a, l, n, i) {
    var s = 0;
    if (l = e, typeof e == "function") ua(e) && (s = 1);
    else if (typeof e == "string")
      s = js(
        e,
        a,
        e1.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case s1:
          return e = Ge(31, a, t, n), e.elementType = s1, e.lanes = i, e;
        case n1:
          return I3(a.children, n, i, t);
        case X:
          s = 8, n |= 24;
          break;
        case H:
          return e = Ge(12, a, t, n | 2), e.elementType = H, e.lanes = i, e;
        case W:
          return e = Ge(13, a, t, n), e.elementType = W, e.lanes = i, e;
        case y1:
          return e = Ge(19, a, t, n), e.elementType = y1, e.lanes = i, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case r1:
                s = 10;
                break e;
              case K:
                s = 9;
                break e;
              case v1:
                s = 11;
                break e;
              case P:
                s = 14;
                break e;
              case O:
                s = 16, l = null;
                break e;
            }
          s = 29, a = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Ge(s, a, t, n), t.elementType = e, t.type = l, t.lanes = i, t;
  }
  function I3(e, t, a, l) {
    return e = Ge(7, e, l, t), e.lanes = a, e;
  }
  function ra(e, t, a) {
    return e = Ge(6, e, null, t), e.lanes = a, e;
  }
  function I8(e) {
    var t = Ge(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function oa(e, t, a) {
    return t = Ge(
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
  var P8 = /* @__PURE__ */ new WeakMap();
  function l2(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = P8.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: de(t)
      }, P8.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: de(t)
    };
  }
  var Lt = [], Et = 0, z4 = null, y0 = 0, n2 = [], i2 = 0, p3 = null, D2 = 1, B2 = "";
  function Y2(e, t) {
    Lt[Et++] = y0, Lt[Et++] = z4, z4 = e, y0 = t;
  }
  function el(e, t, a) {
    n2[i2++] = D2, n2[i2++] = B2, n2[i2++] = p3, p3 = e;
    var l = D2;
    e = B2;
    var n = 32 - I1(l) - 1;
    l &= ~(1 << n), a += 1;
    var i = 32 - I1(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (l & (1 << s) - 1).toString(32), l >>= s, n -= s, D2 = 1 << 32 - I1(t) + n | a << n | l, B2 = i + e;
    } else
      D2 = 1 << i | a << n | l, B2 = e;
  }
  function fa(e) {
    e.return !== null && (Y2(e, 1), el(e, 1, 0));
  }
  function da(e) {
    for (; e === z4; )
      z4 = Lt[--Et], Lt[Et] = null, y0 = Lt[--Et], Lt[Et] = null;
    for (; e === p3; )
      p3 = n2[--i2], n2[i2] = null, B2 = n2[--i2], n2[i2] = null, D2 = n2[--i2], n2[i2] = null;
  }
  function tl(e, t) {
    n2[i2++] = D2, n2[i2++] = B2, n2[i2++] = p3, D2 = t.id, B2 = t.overflow, p3 = e;
  }
  var ge = null, Q1 = null, M1 = !1, m3 = null, s2 = !1, pa = Error(u(519));
  function h3(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw b0(l2(t, e)), pa;
  }
  function al(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[le] = e, t[re] = l, a) {
      case "dialog":
        L1("cancel", t), L1("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        L1("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < F0.length; a++)
          L1(F0[a], t);
        break;
      case "source":
        L1("error", t);
        break;
      case "img":
      case "image":
      case "link":
        L1("error", t), L1("load", t);
        break;
      case "details":
        L1("toggle", t);
        break;
      case "input":
        L1("invalid", t), Ct(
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
        L1("invalid", t);
        break;
      case "textarea":
        L1("invalid", t), V3(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || b9(t.textContent, a) ? (l.popover != null && (L1("beforetoggle", t), L1("toggle", t)), l.onScroll != null && L1("scroll", t), l.onScrollEnd != null && L1("scrollend", t), l.onClick != null && (t.onclick = g2), t = !0) : t = !1, t || h3(e, !0);
  }
  function ll(e) {
    for (ge = e.return; ge; )
      switch (ge.tag) {
        case 5:
        case 31:
        case 13:
          s2 = !1;
          return;
        case 27:
        case 3:
          s2 = !0;
          return;
        default:
          ge = ge.return;
      }
  }
  function Dt(e) {
    if (e !== ge) return !1;
    if (!M1) return ll(e), M1 = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || _5(e.type, e.memoizedProps)), a = !a), a && Q1 && h3(e), ll(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Q1 = M9(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Q1 = M9(e);
    } else
      t === 27 ? (t = Q1, M3(e.type) ? (e = O5, O5 = null, Q1 = e) : Q1 = t) : Q1 = ge ? u2(e.stateNode.nextSibling) : null;
    return !0;
  }
  function P3() {
    Q1 = ge = null, M1 = !1;
  }
  function ma() {
    var e = m3;
    return e !== null && (Ue === null ? Ue = e : Ue.push.apply(
      Ue,
      e
    ), m3 = null), e;
  }
  function b0(e) {
    m3 === null ? m3 = [e] : m3.push(e);
  }
  var ha = h(null), et = null, G2 = null;
  function g3(e, t, a) {
    V(ha, t._currentValue), t._currentValue = a;
  }
  function V2(e) {
    e._currentValue = ha.current, D(ha);
  }
  function ga(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Ca(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var v = 0; v < t.length; v++)
            if (r.context === t[v]) {
              i.lanes |= a, r = i.alternate, r !== null && (r.lanes |= a), ga(
                i.return,
                a,
                e
              ), l || (s = null);
              break e;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(u(341));
        s.lanes |= a, i = s.alternate, i !== null && (i.lanes |= a), ga(s, a, e), s = null;
      } else s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function Bt(e, t, a, l) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(u(387));
        if (s = s.memoizedProps, s !== null) {
          var r = n.type;
          Ye(n.pendingProps.value, s.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === B1.current) {
        if (s = n.alternate, s === null) throw Error(u(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(X0) : e = [X0]);
      }
      n = n.return;
    }
    e !== null && Ca(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function T4(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ye(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function tt(e) {
    et = e, G2 = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ce(e) {
    return nl(et, e);
  }
  function j4(e, t) {
    return et === null && tt(e), nl(e, t);
  }
  function nl(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, G2 === null) {
      if (e === null) throw Error(u(308));
      G2 = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else G2 = G2.next = t;
    return a;
  }
  var k7 = typeof AbortController < "u" ? AbortController : function() {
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
  }, _7 = c.unstable_scheduleCallback, z7 = c.unstable_NormalPriority, ie = {
    $$typeof: r1,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function va() {
    return {
      controller: new k7(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function x0(e) {
    e.refCount--, e.refCount === 0 && _7(z7, function() {
      e.controller.abort();
    });
  }
  var w0 = null, ya = 0, Mt = 0, kt = null;
  function T7(e, t) {
    if (w0 === null) {
      var a = w0 = [];
      ya = 0, Mt = w5(), kt = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return ya++, t.then(il, il), t;
  }
  function il() {
    if (--ya === 0 && w0 !== null) {
      kt !== null && (kt.status = "fulfilled");
      var e = w0;
      w0 = null, Mt = 0, kt = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function j7(e, t) {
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
  var sl = z.S;
  z.S = function(e, t) {
    Yn = xe(), typeof t == "object" && t !== null && typeof t.then == "function" && T7(e, t), sl !== null && sl(e, t);
  };
  var at = h(null);
  function ba() {
    var e = at.current;
    return e !== null ? e : F1.pooledCache;
  }
  function N4(e, t) {
    t === null ? V(at, at.current) : V(at, t.pool);
  }
  function cl() {
    var e = ba();
    return e === null ? null : { parent: ie._currentValue, pool: e };
  }
  var _t = Error(u(460)), xa = Error(u(474)), O4 = Error(u(542)), U4 = { then: function() {
  } };
  function ul(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function rl(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(g2, g2), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, fl(e), e;
      default:
        if (typeof t.status == "string") t.then(g2, g2);
        else {
          if (e = F1, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, fl(e), e;
        }
        throw nt = t, _t;
    }
  }
  function lt(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (nt = a, _t) : a;
    }
  }
  var nt = null;
  function ol() {
    if (nt === null) throw Error(u(459));
    var e = nt;
    return nt = null, e;
  }
  function fl(e) {
    if (e === _t || e === O4)
      throw Error(u(483));
  }
  var zt = null, A0 = 0;
  function R4(e) {
    var t = A0;
    return A0 += 1, zt === null && (zt = []), rl(zt, e, t);
  }
  function S0(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Z4(e, t) {
    throw t.$$typeof === Y ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function dl(e) {
    function t(S, x) {
      if (e) {
        var L = S.deletions;
        L === null ? (S.deletions = [x], S.flags |= 16) : L.push(x);
      }
    }
    function a(S, x) {
      if (!e) return null;
      for (; x !== null; )
        t(S, x), x = x.sibling;
      return null;
    }
    function l(S) {
      for (var x = /* @__PURE__ */ new Map(); S !== null; )
        S.key !== null ? x.set(S.key, S) : x.set(S.index, S), S = S.sibling;
      return x;
    }
    function n(S, x) {
      return S = Q2(S, x), S.index = 0, S.sibling = null, S;
    }
    function i(S, x, L) {
      return S.index = L, e ? (L = S.alternate, L !== null ? (L = L.index, L < x ? (S.flags |= 67108866, x) : L) : (S.flags |= 67108866, x)) : (S.flags |= 1048576, x);
    }
    function s(S) {
      return e && S.alternate === null && (S.flags |= 67108866), S;
    }
    function r(S, x, L, R) {
      return x === null || x.tag !== 6 ? (x = ra(L, S.mode, R), x.return = S, x) : (x = n(x, L), x.return = S, x);
    }
    function v(S, x, L, R) {
      var d1 = L.type;
      return d1 === n1 ? N(
        S,
        x,
        L.props.children,
        R,
        L.key
      ) : x !== null && (x.elementType === d1 || typeof d1 == "object" && d1 !== null && d1.$$typeof === O && lt(d1) === x.type) ? (x = n(x, L.props), S0(x, L), x.return = S, x) : (x = _4(
        L.type,
        L.key,
        L.props,
        null,
        S.mode,
        R
      ), S0(x, L), x.return = S, x);
    }
    function E(S, x, L, R) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== L.containerInfo || x.stateNode.implementation !== L.implementation ? (x = oa(L, S.mode, R), x.return = S, x) : (x = n(x, L.children || []), x.return = S, x);
    }
    function N(S, x, L, R, d1) {
      return x === null || x.tag !== 7 ? (x = I3(
        L,
        S.mode,
        R,
        d1
      ), x.return = S, x) : (x = n(x, L), x.return = S, x);
    }
    function q(S, x, L) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = ra(
          "" + x,
          S.mode,
          L
        ), x.return = S, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case U:
            return L = _4(
              x.type,
              x.key,
              x.props,
              null,
              S.mode,
              L
            ), S0(L, x), L.return = S, L;
          case $:
            return x = oa(
              x,
              S.mode,
              L
            ), x.return = S, x;
          case O:
            return x = lt(x), q(S, x, L);
        }
        if (A1(x) || J(x))
          return x = I3(
            x,
            S.mode,
            L,
            null
          ), x.return = S, x;
        if (typeof x.then == "function")
          return q(S, R4(x), L);
        if (x.$$typeof === r1)
          return q(
            S,
            j4(S, x),
            L
          );
        Z4(S, x);
      }
      return null;
    }
    function B(S, x, L, R) {
      var d1 = x !== null ? x.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return d1 !== null ? null : r(S, x, "" + L, R);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case U:
            return L.key === d1 ? v(S, x, L, R) : null;
          case $:
            return L.key === d1 ? E(S, x, L, R) : null;
          case O:
            return L = lt(L), B(S, x, L, R);
        }
        if (A1(L) || J(L))
          return d1 !== null ? null : N(S, x, L, R, null);
        if (typeof L.then == "function")
          return B(
            S,
            x,
            R4(L),
            R
          );
        if (L.$$typeof === r1)
          return B(
            S,
            x,
            j4(S, L),
            R
          );
        Z4(S, L);
      }
      return null;
    }
    function _(S, x, L, R, d1) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return S = S.get(L) || null, r(x, S, "" + R, d1);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case U:
            return S = S.get(
              R.key === null ? L : R.key
            ) || null, v(x, S, R, d1);
          case $:
            return S = S.get(
              R.key === null ? L : R.key
            ) || null, E(x, S, R, d1);
          case O:
            return R = lt(R), _(
              S,
              x,
              L,
              R,
              d1
            );
        }
        if (A1(R) || J(R))
          return S = S.get(L) || null, N(x, S, R, d1, null);
        if (typeof R.then == "function")
          return _(
            S,
            x,
            L,
            R4(R),
            d1
          );
        if (R.$$typeof === r1)
          return _(
            S,
            x,
            L,
            j4(x, R),
            d1
          );
        Z4(x, R);
      }
      return null;
    }
    function i1(S, x, L, R) {
      for (var d1 = null, _1 = null, u1 = x, x1 = x = 0, D1 = null; u1 !== null && x1 < L.length; x1++) {
        u1.index > x1 ? (D1 = u1, u1 = null) : D1 = u1.sibling;
        var z1 = B(
          S,
          u1,
          L[x1],
          R
        );
        if (z1 === null) {
          u1 === null && (u1 = D1);
          break;
        }
        e && u1 && z1.alternate === null && t(S, u1), x = i(z1, x, x1), _1 === null ? d1 = z1 : _1.sibling = z1, _1 = z1, u1 = D1;
      }
      if (x1 === L.length)
        return a(S, u1), M1 && Y2(S, x1), d1;
      if (u1 === null) {
        for (; x1 < L.length; x1++)
          u1 = q(S, L[x1], R), u1 !== null && (x = i(
            u1,
            x,
            x1
          ), _1 === null ? d1 = u1 : _1.sibling = u1, _1 = u1);
        return M1 && Y2(S, x1), d1;
      }
      for (u1 = l(u1); x1 < L.length; x1++)
        D1 = _(
          u1,
          S,
          x1,
          L[x1],
          R
        ), D1 !== null && (e && D1.alternate !== null && u1.delete(
          D1.key === null ? x1 : D1.key
        ), x = i(
          D1,
          x,
          x1
        ), _1 === null ? d1 = D1 : _1.sibling = D1, _1 = D1);
      return e && u1.forEach(function(j3) {
        return t(S, j3);
      }), M1 && Y2(S, x1), d1;
    }
    function p1(S, x, L, R) {
      if (L == null) throw Error(u(151));
      for (var d1 = null, _1 = null, u1 = x, x1 = x = 0, D1 = null, z1 = L.next(); u1 !== null && !z1.done; x1++, z1 = L.next()) {
        u1.index > x1 ? (D1 = u1, u1 = null) : D1 = u1.sibling;
        var j3 = B(S, u1, z1.value, R);
        if (j3 === null) {
          u1 === null && (u1 = D1);
          break;
        }
        e && u1 && j3.alternate === null && t(S, u1), x = i(j3, x, x1), _1 === null ? d1 = j3 : _1.sibling = j3, _1 = j3, u1 = D1;
      }
      if (z1.done)
        return a(S, u1), M1 && Y2(S, x1), d1;
      if (u1 === null) {
        for (; !z1.done; x1++, z1 = L.next())
          z1 = q(S, z1.value, R), z1 !== null && (x = i(z1, x, x1), _1 === null ? d1 = z1 : _1.sibling = z1, _1 = z1);
        return M1 && Y2(S, x1), d1;
      }
      for (u1 = l(u1); !z1.done; x1++, z1 = L.next())
        z1 = _(u1, S, x1, z1.value, R), z1 !== null && (e && z1.alternate !== null && u1.delete(z1.key === null ? x1 : z1.key), x = i(z1, x, x1), _1 === null ? d1 = z1 : _1.sibling = z1, _1 = z1);
      return e && u1.forEach(function(Gs) {
        return t(S, Gs);
      }), M1 && Y2(S, x1), d1;
    }
    function Z1(S, x, L, R) {
      if (typeof L == "object" && L !== null && L.type === n1 && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case U:
            e: {
              for (var d1 = L.key; x !== null; ) {
                if (x.key === d1) {
                  if (d1 = L.type, d1 === n1) {
                    if (x.tag === 7) {
                      a(
                        S,
                        x.sibling
                      ), R = n(
                        x,
                        L.props.children
                      ), R.return = S, S = R;
                      break e;
                    }
                  } else if (x.elementType === d1 || typeof d1 == "object" && d1 !== null && d1.$$typeof === O && lt(d1) === x.type) {
                    a(
                      S,
                      x.sibling
                    ), R = n(x, L.props), S0(R, L), R.return = S, S = R;
                    break e;
                  }
                  a(S, x);
                  break;
                } else t(S, x);
                x = x.sibling;
              }
              L.type === n1 ? (R = I3(
                L.props.children,
                S.mode,
                R,
                L.key
              ), R.return = S, S = R) : (R = _4(
                L.type,
                L.key,
                L.props,
                null,
                S.mode,
                R
              ), S0(R, L), R.return = S, S = R);
            }
            return s(S);
          case $:
            e: {
              for (d1 = L.key; x !== null; ) {
                if (x.key === d1)
                  if (x.tag === 4 && x.stateNode.containerInfo === L.containerInfo && x.stateNode.implementation === L.implementation) {
                    a(
                      S,
                      x.sibling
                    ), R = n(x, L.children || []), R.return = S, S = R;
                    break e;
                  } else {
                    a(S, x);
                    break;
                  }
                else t(S, x);
                x = x.sibling;
              }
              R = oa(L, S.mode, R), R.return = S, S = R;
            }
            return s(S);
          case O:
            return L = lt(L), Z1(
              S,
              x,
              L,
              R
            );
        }
        if (A1(L))
          return i1(
            S,
            x,
            L,
            R
          );
        if (J(L)) {
          if (d1 = J(L), typeof d1 != "function") throw Error(u(150));
          return L = d1.call(L), p1(
            S,
            x,
            L,
            R
          );
        }
        if (typeof L.then == "function")
          return Z1(
            S,
            x,
            R4(L),
            R
          );
        if (L.$$typeof === r1)
          return Z1(
            S,
            x,
            j4(S, L),
            R
          );
        Z4(S, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, x !== null && x.tag === 6 ? (a(S, x.sibling), R = n(x, L), R.return = S, S = R) : (a(S, x), R = ra(L, S.mode, R), R.return = S, S = R), s(S)) : a(S, x);
    }
    return function(S, x, L, R) {
      try {
        A0 = 0;
        var d1 = Z1(
          S,
          x,
          L,
          R
        );
        return zt = null, d1;
      } catch (u1) {
        if (u1 === _t || u1 === O4) throw u1;
        var _1 = Ge(29, u1, null, S.mode);
        return _1.lanes = R, _1.return = S, _1;
      } finally {
      }
    };
  }
  var it = dl(!0), pl = dl(!1), C3 = !1;
  function wa(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Aa(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function v3(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function y3(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (T1 & 2) !== 0) {
      var n = l.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = k4(e), $8(e, null, a), t;
    }
    return M4(e, l, t, a), k4(e);
  }
  function L0(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, a0(e, a);
    }
  }
  function Sa(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, i = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var s = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, a = a.next;
        } while (a !== null);
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var La = !1;
  function E0() {
    if (La) {
      var e = kt;
      if (e !== null) throw e;
    }
  }
  function D0(e, t, a, l) {
    La = !1;
    var n = e.updateQueue;
    C3 = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var v = r, E = v.next;
      v.next = null, s === null ? i = E : s.next = E, s = v;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, r = N.lastBaseUpdate, r !== s && (r === null ? N.firstBaseUpdate = E : r.next = E, N.lastBaseUpdate = v));
    }
    if (i !== null) {
      var q = n.baseState;
      s = 0, N = E = v = null, r = i;
      do {
        var B = r.lane & -536870913, _ = B !== r.lane;
        if (_ ? (E1 & B) === B : (l & B) === B) {
          B !== 0 && B === Mt && (La = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var i1 = e, p1 = r;
            B = t;
            var Z1 = a;
            switch (p1.tag) {
              case 1:
                if (i1 = p1.payload, typeof i1 == "function") {
                  q = i1.call(Z1, q, B);
                  break e;
                }
                q = i1;
                break e;
              case 3:
                i1.flags = i1.flags & -65537 | 128;
              case 0:
                if (i1 = p1.payload, B = typeof i1 == "function" ? i1.call(Z1, q, B) : i1, B == null) break e;
                q = T({}, q, B);
                break e;
              case 2:
                C3 = !0;
            }
          }
          B = r.callback, B !== null && (e.flags |= 64, _ && (e.flags |= 8192), _ = n.callbacks, _ === null ? n.callbacks = [B] : _.push(B));
        } else
          _ = {
            lane: B,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, N === null ? (E = N = _, v = q) : N = N.next = _, s |= B;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          _ = r, r = _.next, _.next = null, n.lastBaseUpdate = _, n.shared.pending = null;
        }
      } while (!0);
      N === null && (v = q), n.baseState = v, n.firstBaseUpdate = E, n.lastBaseUpdate = N, i === null && (n.shared.lanes = 0), S3 |= s, e.lanes = s, e.memoizedState = q;
    }
  }
  function ml(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function hl(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        ml(a[e], t);
  }
  var Tt = h(null), q4 = h(0);
  function gl(e, t) {
    e = t3, V(q4, e), V(Tt, t), t3 = e | t.baseLanes;
  }
  function Ea() {
    V(q4, t3), V(Tt, Tt.current);
  }
  function Da() {
    t3 = q4.current, D(Tt), D(q4);
  }
  var Ve = h(null), c2 = null;
  function b3(e) {
    var t = e.alternate;
    V(te, te.current & 1), V(Ve, e), c2 === null && (t === null || Tt.current !== null || t.memoizedState !== null) && (c2 = e);
  }
  function Ba(e) {
    V(te, te.current), V(Ve, e), c2 === null && (c2 = e);
  }
  function Cl(e) {
    e.tag === 22 ? (V(te, te.current), V(Ve, e), c2 === null && (c2 = e)) : x3();
  }
  function x3() {
    V(te, te.current), V(Ve, Ve.current);
  }
  function Xe(e) {
    D(Ve), c2 === e && (c2 = null), D(te);
  }
  var te = h(0);
  function H4(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || j5(a) || N5(a)))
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
  var X2 = 0, b1 = null, U1 = null, se = null, F4 = !1, jt = !1, st = !1, Q4 = 0, B0 = 0, Nt = null, N7 = 0;
  function $1() {
    throw Error(u(321));
  }
  function Ma(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Ye(e[a], t[a])) return !1;
    return !0;
  }
  function ka(e, t, a, l, n, i) {
    return X2 = i, b1 = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? en : Ga, st = !1, i = a(l, n), st = !1, jt && (i = yl(
      t,
      a,
      l,
      n
    )), vl(e), i;
  }
  function vl(e) {
    z.H = _0;
    var t = U1 !== null && U1.next !== null;
    if (X2 = 0, se = U1 = b1 = null, F4 = !1, B0 = 0, Nt = null, t) throw Error(u(300));
    e === null || ce || (e = e.dependencies, e !== null && T4(e) && (ce = !0));
  }
  function yl(e, t, a, l) {
    b1 = e;
    var n = 0;
    do {
      if (jt && (Nt = null), B0 = 0, jt = !1, 25 <= n) throw Error(u(301));
      if (n += 1, se = U1 = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      z.H = tn, i = t(a, l);
    } while (jt);
    return i;
  }
  function O7() {
    var e = z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? M0(t) : t, e = e.useState()[0], (U1 !== null ? U1.memoizedState : null) !== e && (b1.flags |= 1024), t;
  }
  function _a() {
    var e = Q4 !== 0;
    return Q4 = 0, e;
  }
  function za(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Ta(e) {
    if (F4) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      F4 = !1;
    }
    X2 = 0, se = U1 = b1 = null, jt = !1, B0 = Q4 = 0, Nt = null;
  }
  function Be() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return se === null ? b1.memoizedState = se = e : se = se.next = e, se;
  }
  function ae() {
    if (U1 === null) {
      var e = b1.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = U1.next;
    var t = se === null ? b1.memoizedState : se.next;
    if (t !== null)
      se = t, U1 = e;
    else {
      if (e === null)
        throw b1.alternate === null ? Error(u(467)) : Error(u(310));
      U1 = e, e = {
        memoizedState: U1.memoizedState,
        baseState: U1.baseState,
        baseQueue: U1.baseQueue,
        queue: U1.queue,
        next: null
      }, se === null ? b1.memoizedState = se = e : se = se.next = e;
    }
    return se;
  }
  function Y4() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function M0(e) {
    var t = B0;
    return B0 += 1, Nt === null && (Nt = []), e = rl(Nt, e, t), t = b1, (se === null ? t.memoizedState : se.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? en : Ga), e;
  }
  function G4(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return M0(e);
      if (e.$$typeof === r1) return Ce(e);
    }
    throw Error(u(438, String(e)));
  }
  function ja(e) {
    var t = null, a = b1.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = b1.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Y4(), b1.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = F;
    return t.index++, a;
  }
  function K2(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function V4(e) {
    var t = ae();
    return Na(t, U1, e);
  }
  function Na(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue, i = l.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, l.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var r = s = null, v = null, E = t, N = !1;
      do {
        var q = E.lane & -536870913;
        if (q !== E.lane ? (E1 & q) === q : (X2 & q) === q) {
          var B = E.revertLane;
          if (B === 0)
            v !== null && (v = v.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }), q === Mt && (N = !0);
          else if ((X2 & B) === B) {
            E = E.next, B === Mt && (N = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: E.revertLane,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }, v === null ? (r = v = q, s = i) : v = v.next = q, b1.lanes |= B, S3 |= B;
          q = E.action, st && a(i, q), i = E.hasEagerState ? E.eagerState : a(i, q);
        } else
          B = {
            lane: q,
            revertLane: E.revertLane,
            gesture: E.gesture,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          }, v === null ? (r = v = B, s = i) : v = v.next = B, b1.lanes |= q, S3 |= q;
        E = E.next;
      } while (E !== null && E !== t);
      if (v === null ? s = i : v.next = r, !Ye(i, e.memoizedState) && (ce = !0, N && (a = kt, a !== null)))
        throw a;
      e.memoizedState = i, e.baseState = s, e.baseQueue = v, l.lastRenderedState = i;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Oa(e) {
    var t = ae(), a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, n = a.pending, i = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Ye(i, t.memoizedState) || (ce = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), a.lastRenderedState = i;
    }
    return [i, l];
  }
  function bl(e, t, a) {
    var l = b1, n = ae(), i = M1;
    if (i) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var s = !Ye(
      (U1 || n).memoizedState,
      a
    );
    if (s && (n.memoizedState = a, ce = !0), n = n.queue, Za(Al.bind(null, l, n, e), [
      e
    ]), n.getSnapshot !== t || s || se !== null && se.memoizedState.tag & 1) {
      if (l.flags |= 2048, Ot(
        9,
        { destroy: void 0 },
        wl.bind(
          null,
          l,
          n,
          a,
          t
        ),
        null
      ), F1 === null) throw Error(u(349));
      i || (X2 & 127) !== 0 || xl(l, t, a);
    }
    return a;
  }
  function xl(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = b1.updateQueue, t === null ? (t = Y4(), b1.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function wl(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Sl(t) && Ll(e);
  }
  function Al(e, t, a) {
    return a(function() {
      Sl(t) && Ll(e);
    });
  }
  function Sl(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Ye(e, a);
    } catch {
      return !0;
    }
  }
  function Ll(e) {
    var t = W3(e, 2);
    t !== null && Re(t, e, 2);
  }
  function Ua(e) {
    var t = Be();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), st) {
        w2(!0);
        try {
          a();
        } finally {
          w2(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: K2,
      lastRenderedState: e
    }, t;
  }
  function El(e, t, a, l) {
    return e.baseState = a, Na(
      e,
      U1,
      typeof l == "function" ? l : K2
    );
  }
  function U7(e, t, a, l, n) {
    if (J4(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      z.T !== null ? a(!0) : i.isTransition = !1, l(i), a = t.pending, a === null ? (i.next = t.pending = i, Dl(t, i)) : (i.next = a.next, t.pending = a.next = i);
    }
  }
  function Dl(e, t) {
    var a = t.action, l = t.payload, n = e.state;
    if (t.isTransition) {
      var i = z.T, s = {};
      z.T = s;
      try {
        var r = a(n, l), v = z.S;
        v !== null && v(s, r), Bl(e, t, r);
      } catch (E) {
        Ra(e, t, E);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), z.T = i;
      }
    } else
      try {
        i = a(n, l), Bl(e, t, i);
      } catch (E) {
        Ra(e, t, E);
      }
  }
  function Bl(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Ml(e, t, l);
      },
      function(l) {
        return Ra(e, t, l);
      }
    ) : Ml(e, t, a);
  }
  function Ml(e, t, a) {
    t.status = "fulfilled", t.value = a, kl(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Dl(e, a)));
  }
  function Ra(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, kl(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function kl(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function _l(e, t) {
    return t;
  }
  function zl(e, t) {
    if (M1) {
      var a = F1.formState;
      if (a !== null) {
        e: {
          var l = b1;
          if (M1) {
            if (Q1) {
              t: {
                for (var n = Q1, i = s2; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = u2(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Q1 = u2(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            h3(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = Be(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _l,
      lastRenderedState: t
    }, a.queue = l, a = Wl.bind(
      null,
      b1,
      l
    ), l.dispatch = a, l = Ua(!1), i = Ya.bind(
      null,
      b1,
      !1,
      l.queue
    ), l = Be(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, a = U7.bind(
      null,
      b1,
      n,
      i,
      a
    ), n.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function Tl(e) {
    var t = ae();
    return jl(t, U1, e);
  }
  function jl(e, t, a) {
    if (t = Na(
      e,
      t,
      _l
    )[0], e = V4(K2)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = M0(t);
      } catch (s) {
        throw s === _t ? O4 : s;
      }
    else l = t;
    t = ae();
    var n = t.queue, i = n.dispatch;
    return a !== t.memoizedState && (b1.flags |= 2048, Ot(
      9,
      { destroy: void 0 },
      R7.bind(null, n, a),
      null
    )), [l, i, e];
  }
  function R7(e, t) {
    e.action = t;
  }
  function Nl(e) {
    var t = ae(), a = U1;
    if (a !== null)
      return jl(t, a, e);
    ae(), t = t.memoizedState, a = ae();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Ot(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = b1.updateQueue, t === null && (t = Y4(), b1.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Ol() {
    return ae().memoizedState;
  }
  function X4(e, t, a, l) {
    var n = Be();
    b1.flags |= e, n.memoizedState = Ot(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function K4(e, t, a, l) {
    var n = ae();
    l = l === void 0 ? null : l;
    var i = n.memoizedState.inst;
    U1 !== null && l !== null && Ma(l, U1.memoizedState.deps) ? n.memoizedState = Ot(t, i, a, l) : (b1.flags |= e, n.memoizedState = Ot(
      1 | t,
      i,
      a,
      l
    ));
  }
  function Ul(e, t) {
    X4(8390656, 8, e, t);
  }
  function Za(e, t) {
    K4(2048, 8, e, t);
  }
  function Z7(e) {
    b1.flags |= 4;
    var t = b1.updateQueue;
    if (t === null)
      t = Y4(), b1.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Rl(e) {
    var t = ae().memoizedState;
    return Z7({ ref: t, nextImpl: e }), function() {
      if ((T1 & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Zl(e, t) {
    return K4(4, 2, e, t);
  }
  function ql(e, t) {
    return K4(4, 4, e, t);
  }
  function Hl(e, t) {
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
  function Fl(e, t, a) {
    a = a != null ? a.concat([e]) : null, K4(4, 4, Hl.bind(null, t, e), a);
  }
  function qa() {
  }
  function Ql(e, t) {
    var a = ae();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Ma(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Yl(e, t) {
    var a = ae();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Ma(t, l[1]))
      return l[0];
    if (l = e(), st) {
      w2(!0);
      try {
        e();
      } finally {
        w2(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function Ha(e, t, a) {
    return a === void 0 || (X2 & 1073741824) !== 0 && (E1 & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Vn(), b1.lanes |= e, S3 |= e, a);
  }
  function Gl(e, t, a, l) {
    return Ye(a, t) ? a : Tt.current !== null ? (e = Ha(e, a, l), Ye(e, t) || (ce = !0), e) : (X2 & 42) === 0 || (X2 & 1073741824) !== 0 && (E1 & 261930) === 0 ? (ce = !0, e.memoizedState = a) : (e = Vn(), b1.lanes |= e, S3 |= e, t);
  }
  function Vl(e, t, a, l, n) {
    var i = j.p;
    j.p = i !== 0 && 8 > i ? i : 8;
    var s = z.T, r = {};
    z.T = r, Ya(e, !1, t, a);
    try {
      var v = n(), E = z.S;
      if (E !== null && E(r, v), v !== null && typeof v == "object" && typeof v.then == "function") {
        var N = j7(
          v,
          l
        );
        k0(
          e,
          t,
          N,
          $e(e)
        );
      } else
        k0(
          e,
          t,
          l,
          $e(e)
        );
    } catch (q) {
      k0(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        $e()
      );
    } finally {
      j.p = i, s !== null && r.types !== null && (s.types = r.types), z.T = s;
    }
  }
  function q7() {
  }
  function Fa(e, t, a, l) {
    if (e.tag !== 5) throw Error(u(476));
    var n = Xl(e).queue;
    Vl(
      e,
      n,
      t,
      G,
      a === null ? q7 : function() {
        return Kl(e), a(l);
      }
    );
  }
  function Xl(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: G,
      baseState: G,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: K2,
        lastRenderedState: G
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
        lastRenderedReducer: K2,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Kl(e) {
    var t = Xl(e);
    t.next === null && (t = e.alternate.memoizedState), k0(
      e,
      t.next.queue,
      {},
      $e()
    );
  }
  function Qa() {
    return Ce(X0);
  }
  function Jl() {
    return ae().memoizedState;
  }
  function $l() {
    return ae().memoizedState;
  }
  function H7(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = $e();
          e = v3(a);
          var l = y3(t, e, a);
          l !== null && (Re(l, t, a), L0(l, t, a)), t = { cache: va() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function F7(e, t, a) {
    var l = $e();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, J4(e) ? Il(t, a) : (a = ca(e, t, a, l), a !== null && (Re(a, e, l), Pl(a, t, l)));
  }
  function Wl(e, t, a) {
    var l = $e();
    k0(e, t, a, l);
  }
  function k0(e, t, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (J4(e)) Il(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, r = i(s, a);
          if (n.hasEagerState = !0, n.eagerState = r, Ye(r, s))
            return M4(e, t, n, 0), F1 === null && B4(), !1;
        } catch {
        } finally {
        }
      if (a = ca(e, t, n, l), a !== null)
        return Re(a, e, l), Pl(a, t, l), !0;
    }
    return !1;
  }
  function Ya(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: w5(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, J4(e)) {
      if (t) throw Error(u(479));
    } else
      t = ca(
        e,
        a,
        l,
        2
      ), t !== null && Re(t, e, 2);
  }
  function J4(e) {
    var t = e.alternate;
    return e === b1 || t !== null && t === b1;
  }
  function Il(e, t) {
    jt = F4 = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Pl(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, a0(e, a);
    }
  }
  var _0 = {
    readContext: Ce,
    use: G4,
    useCallback: $1,
    useContext: $1,
    useEffect: $1,
    useImperativeHandle: $1,
    useLayoutEffect: $1,
    useInsertionEffect: $1,
    useMemo: $1,
    useReducer: $1,
    useRef: $1,
    useState: $1,
    useDebugValue: $1,
    useDeferredValue: $1,
    useTransition: $1,
    useSyncExternalStore: $1,
    useId: $1,
    useHostTransitionStatus: $1,
    useFormState: $1,
    useActionState: $1,
    useOptimistic: $1,
    useMemoCache: $1,
    useCacheRefresh: $1
  };
  _0.useEffectEvent = $1;
  var en = {
    readContext: Ce,
    use: G4,
    useCallback: function(e, t) {
      return Be().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ce,
    useEffect: Ul,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, X4(
        4194308,
        4,
        Hl.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return X4(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      X4(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Be();
      t = t === void 0 ? null : t;
      var l = e();
      if (st) {
        w2(!0);
        try {
          e();
        } finally {
          w2(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Be();
      if (a !== void 0) {
        var n = a(t);
        if (st) {
          w2(!0);
          try {
            a(t);
          } finally {
            w2(!1);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = F7.bind(
        null,
        b1,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Be();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ua(e);
      var t = e.queue, a = Wl.bind(null, b1, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: qa,
    useDeferredValue: function(e, t) {
      var a = Be();
      return Ha(a, e, t);
    },
    useTransition: function() {
      var e = Ua(!1);
      return e = Vl.bind(
        null,
        b1,
        e.queue,
        !0,
        !1
      ), Be().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = b1, n = Be();
      if (M1) {
        if (a === void 0)
          throw Error(u(407));
        a = a();
      } else {
        if (a = t(), F1 === null)
          throw Error(u(349));
        (E1 & 127) !== 0 || xl(l, t, a);
      }
      n.memoizedState = a;
      var i = { value: a, getSnapshot: t };
      return n.queue = i, Ul(Al.bind(null, l, i, e), [
        e
      ]), l.flags |= 2048, Ot(
        9,
        { destroy: void 0 },
        wl.bind(
          null,
          l,
          i,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Be(), t = F1.identifierPrefix;
      if (M1) {
        var a = B2, l = D2;
        a = (l & ~(1 << 32 - I1(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Q4++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = N7++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Qa,
    useFormState: zl,
    useActionState: zl,
    useOptimistic: function(e) {
      var t = Be();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Ya.bind(
        null,
        b1,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: ja,
    useCacheRefresh: function() {
      return Be().memoizedState = H7.bind(
        null,
        b1
      );
    },
    useEffectEvent: function(e) {
      var t = Be(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((T1 & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Ga = {
    readContext: Ce,
    use: G4,
    useCallback: Ql,
    useContext: Ce,
    useEffect: Za,
    useImperativeHandle: Fl,
    useInsertionEffect: Zl,
    useLayoutEffect: ql,
    useMemo: Yl,
    useReducer: V4,
    useRef: Ol,
    useState: function() {
      return V4(K2);
    },
    useDebugValue: qa,
    useDeferredValue: function(e, t) {
      var a = ae();
      return Gl(
        a,
        U1.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = V4(K2)[0], t = ae().memoizedState;
      return [
        typeof e == "boolean" ? e : M0(e),
        t
      ];
    },
    useSyncExternalStore: bl,
    useId: Jl,
    useHostTransitionStatus: Qa,
    useFormState: Tl,
    useActionState: Tl,
    useOptimistic: function(e, t) {
      var a = ae();
      return El(a, U1, e, t);
    },
    useMemoCache: ja,
    useCacheRefresh: $l
  };
  Ga.useEffectEvent = Rl;
  var tn = {
    readContext: Ce,
    use: G4,
    useCallback: Ql,
    useContext: Ce,
    useEffect: Za,
    useImperativeHandle: Fl,
    useInsertionEffect: Zl,
    useLayoutEffect: ql,
    useMemo: Yl,
    useReducer: Oa,
    useRef: Ol,
    useState: function() {
      return Oa(K2);
    },
    useDebugValue: qa,
    useDeferredValue: function(e, t) {
      var a = ae();
      return U1 === null ? Ha(a, e, t) : Gl(
        a,
        U1.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Oa(K2)[0], t = ae().memoizedState;
      return [
        typeof e == "boolean" ? e : M0(e),
        t
      ];
    },
    useSyncExternalStore: bl,
    useId: Jl,
    useHostTransitionStatus: Qa,
    useFormState: Nl,
    useActionState: Nl,
    useOptimistic: function(e, t) {
      var a = ae();
      return U1 !== null ? El(a, U1, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: ja,
    useCacheRefresh: $l
  };
  tn.useEffectEvent = Rl;
  function Va(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : T({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Xa = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = $e(), n = v3(l);
      n.payload = t, a != null && (n.callback = a), t = y3(e, n, l), t !== null && (Re(t, e, l), L0(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = $e(), n = v3(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = y3(e, n, l), t !== null && (Re(t, e, l), L0(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = $e(), l = v3(a);
      l.tag = 2, t != null && (l.callback = t), t = y3(e, l, a), t !== null && (Re(t, e, a), L0(t, e, a));
    }
  };
  function an(e, t, a, l, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, i, s) : t.prototype && t.prototype.isPureReactComponent ? !C0(a, l) || !C0(n, i) : !0;
  }
  function ln(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && Xa.enqueueReplaceState(t, t.state, null);
  }
  function ct(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = T({}, a));
      for (var n in e)
        a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function nn(e) {
    D4(e);
  }
  function sn(e) {
    console.error(e);
  }
  function cn(e) {
    D4(e);
  }
  function $4(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function un(e, t, a) {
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
  function Ka(e, t, a) {
    return a = v3(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      $4(e, t);
    }, a;
  }
  function rn(e) {
    return e = v3(e), e.tag = 3, e;
  }
  function on(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = l.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        un(t, a, l);
      };
    }
    var s = a.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      un(t, a, l), typeof n != "function" && (L3 === null ? L3 = /* @__PURE__ */ new Set([this]) : L3.add(this));
      var r = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function Q7(e, t, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Bt(
        t,
        a,
        n,
        !0
      ), a = Ve.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return c2 === null ? u6() : a.alternate === null && W1 === 0 && (W1 = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === U4 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), y5(e, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === U4 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), y5(e, l, n)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return y5(e, l, n), u6(), !1;
    }
    if (M1)
      return t = Ve.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== pa && (e = Error(u(422), { cause: l }), b0(l2(e, a)))) : (l !== pa && (t = Error(u(423), {
        cause: l
      }), b0(
        l2(t, a)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = l2(l, a), n = Ka(
        e.stateNode,
        l,
        n
      ), Sa(e, n), W1 !== 4 && (W1 = 2)), !1;
    var i = Error(u(520), { cause: l });
    if (i = l2(i, a), Z0 === null ? Z0 = [i] : Z0.push(i), W1 !== 4 && (W1 = 2), t === null) return !0;
    l = l2(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = n & -n, a.lanes |= e, e = Ka(a.stateNode, l, e), Sa(a, e), !1;
        case 1:
          if (t = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (L3 === null || !L3.has(i))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = rn(n), on(
              n,
              e,
              a,
              l
            ), Sa(a, n), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Ja = Error(u(461)), ce = !1;
  function ve(e, t, a, l) {
    t.child = e === null ? pl(t, null, a, l) : it(
      t,
      e.child,
      a,
      l
    );
  }
  function fn(e, t, a, l, n) {
    a = a.render;
    var i = t.ref;
    if ("ref" in l) {
      var s = {};
      for (var r in l)
        r !== "ref" && (s[r] = l[r]);
    } else s = l;
    return tt(t), l = ka(
      e,
      t,
      a,
      s,
      i,
      n
    ), r = _a(), e !== null && !ce ? (za(e, t, n), J2(e, t, n)) : (M1 && r && fa(t), t.flags |= 1, ve(e, t, l, n), t.child);
  }
  function dn(e, t, a, l, n) {
    if (e === null) {
      var i = a.type;
      return typeof i == "function" && !ua(i) && i.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = i, pn(
        e,
        t,
        i,
        l,
        n
      )) : (e = _4(
        a.type,
        null,
        l,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !l5(e, n)) {
      var s = i.memoizedProps;
      if (a = a.compare, a = a !== null ? a : C0, a(s, l) && e.ref === t.ref)
        return J2(e, t, n);
    }
    return t.flags |= 1, e = Q2(i, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function pn(e, t, a, l, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (C0(i, l) && e.ref === t.ref)
        if (ce = !1, t.pendingProps = l = i, l5(e, n))
          (e.flags & 131072) !== 0 && (ce = !0);
        else
          return t.lanes = e.lanes, J2(e, t, n);
    }
    return $a(
      e,
      t,
      a,
      l,
      n
    );
  }
  function mn(e, t, a, l) {
    var n = l.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~i;
        } else l = 0, t.child = null;
        return hn(
          e,
          t,
          i,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && N4(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? gl(t, i) : Ea(), Cl(t);
      else
        return l = t.lanes = 536870912, hn(
          e,
          t,
          i !== null ? i.baseLanes | a : a,
          a,
          l
        );
    } else
      i !== null ? (N4(t, i.cachePool), gl(t, i), x3(), t.memoizedState = null) : (e !== null && N4(t, null), Ea(), x3());
    return ve(e, t, n, a), t.child;
  }
  function z0(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function hn(e, t, a, l, n) {
    var i = ba();
    return i = i === null ? null : { parent: ie._currentValue, pool: i }, t.memoizedState = {
      baseLanes: a,
      cachePool: i
    }, e !== null && N4(t, null), Ea(), Cl(t), e !== null && Bt(e, t, l, !0), t.childLanes = n, null;
  }
  function W4(e, t) {
    return t = P4(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function gn(e, t, a) {
    return it(t, e.child, null, a), e = W4(t, t.pendingProps), e.flags |= 2, Xe(t), t.memoizedState = null, e;
  }
  function Y7(e, t, a) {
    var l = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (M1) {
        if (l.mode === "hidden")
          return e = W4(t, l), t.lanes = 536870912, z0(null, e);
        if (Ba(t), (e = Q1) ? (e = B9(
          e,
          s2
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: p3 !== null ? { id: D2, overflow: B2 } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = I8(e), a.return = t, t.child = a, ge = t, Q1 = null)) : e = null, e === null) throw h3(t);
        return t.lanes = 536870912, null;
      }
      return W4(t, l);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (Ba(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = gn(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (ce || Bt(e, t, a, !1), n = (a & e.childLanes) !== 0, ce || n) {
        if (l = F1, l !== null && (s = h4(l, a), s !== 0 && s !== i.retryLane))
          throw i.retryLane = s, W3(e, s), Re(l, e, s), Ja;
        u6(), t = gn(
          e,
          t,
          a
        );
      } else
        e = i.treeContext, Q1 = u2(s.nextSibling), ge = t, M1 = !0, m3 = null, s2 = !1, e !== null && tl(t, e), t = W4(t, l), t.flags |= 4096;
      return t;
    }
    return e = Q2(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function I4(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function $a(e, t, a, l, n) {
    return tt(t), a = ka(
      e,
      t,
      a,
      l,
      void 0,
      n
    ), l = _a(), e !== null && !ce ? (za(e, t, n), J2(e, t, n)) : (M1 && l && fa(t), t.flags |= 1, ve(e, t, a, n), t.child);
  }
  function Cn(e, t, a, l, n, i) {
    return tt(t), t.updateQueue = null, a = yl(
      t,
      l,
      a,
      n
    ), vl(e), l = _a(), e !== null && !ce ? (za(e, t, i), J2(e, t, i)) : (M1 && l && fa(t), t.flags |= 1, ve(e, t, a, i), t.child);
  }
  function vn(e, t, a, l, n) {
    if (tt(t), t.stateNode === null) {
      var i = St, s = a.contextType;
      typeof s == "object" && s !== null && (i = Ce(s)), i = new a(l, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Xa, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = l, i.state = t.memoizedState, i.refs = {}, wa(t), s = a.contextType, i.context = typeof s == "object" && s !== null ? Ce(s) : St, i.state = t.memoizedState, s = a.getDerivedStateFromProps, typeof s == "function" && (Va(
        t,
        a,
        s,
        l
      ), i.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Xa.enqueueReplaceState(i, i.state, null), D0(t, l, i, n), E0(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      i = t.stateNode;
      var r = t.memoizedProps, v = ct(a, r);
      i.props = v;
      var E = i.context, N = a.contextType;
      s = St, typeof N == "object" && N !== null && (s = Ce(N));
      var q = a.getDerivedStateFromProps;
      N = typeof q == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, N || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || E !== s) && ln(
        t,
        i,
        l,
        s
      ), C3 = !1;
      var B = t.memoizedState;
      i.state = B, D0(t, l, i, n), E0(), E = t.memoizedState, r || B !== E || C3 ? (typeof q == "function" && (Va(
        t,
        a,
        q,
        l
      ), E = t.memoizedState), (v = C3 || an(
        t,
        a,
        v,
        l,
        B,
        E,
        s
      )) ? (N || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = E), i.props = l, i.state = E, i.context = s, l = v) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      i = t.stateNode, Aa(e, t), s = t.memoizedProps, N = ct(a, s), i.props = N, q = t.pendingProps, B = i.context, E = a.contextType, v = St, typeof E == "object" && E !== null && (v = Ce(E)), r = a.getDerivedStateFromProps, (E = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== q || B !== v) && ln(
        t,
        i,
        l,
        v
      ), C3 = !1, B = t.memoizedState, i.state = B, D0(t, l, i, n), E0();
      var _ = t.memoizedState;
      s !== q || B !== _ || C3 || e !== null && e.dependencies !== null && T4(e.dependencies) ? (typeof r == "function" && (Va(
        t,
        a,
        r,
        l
      ), _ = t.memoizedState), (N = C3 || an(
        t,
        a,
        N,
        l,
        B,
        _,
        v
      ) || e !== null && e.dependencies !== null && T4(e.dependencies)) ? (E || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, _, v), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        l,
        _,
        v
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = _), i.props = l, i.state = _, i.context = v, l = N) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return i = l, I4(e, t), l = (t.flags & 128) !== 0, i || l ? (i = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && l ? (t.child = it(
      t,
      e.child,
      null,
      n
    ), t.child = it(
      t,
      null,
      a,
      n
    )) : ve(e, t, a, n), t.memoizedState = i.state, e = t.child) : e = J2(
      e,
      t,
      n
    ), e;
  }
  function yn(e, t, a, l) {
    return P3(), t.flags |= 256, ve(e, t, a, l), t.child;
  }
  var Wa = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ia(e) {
    return { baseLanes: e, cachePool: cl() };
  }
  function Pa(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Je), e;
  }
  function bn(e, t, a) {
    var l = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (te.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (M1) {
        if (n ? b3(t) : x3(), (e = Q1) ? (e = B9(
          e,
          s2
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: p3 !== null ? { id: D2, overflow: B2 } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = I8(e), a.return = t, t.child = a, ge = t, Q1 = null)) : e = null, e === null) throw h3(t);
        return N5(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var r = l.children;
      return l = l.fallback, n ? (x3(), n = t.mode, r = P4(
        { mode: "hidden", children: r },
        n
      ), l = I3(
        l,
        n,
        a,
        null
      ), r.return = t, l.return = t, r.sibling = l, t.child = r, l = t.child, l.memoizedState = Ia(a), l.childLanes = Pa(
        e,
        s,
        a
      ), t.memoizedState = Wa, z0(null, l)) : (b3(t), e5(t, r));
    }
    var v = e.memoizedState;
    if (v !== null && (r = v.dehydrated, r !== null)) {
      if (i)
        t.flags & 256 ? (b3(t), t.flags &= -257, t = t5(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (x3(), t.child = e.child, t.flags |= 128, t = null) : (x3(), r = l.fallback, n = t.mode, l = P4(
          { mode: "visible", children: l.children },
          n
        ), r = I3(
          r,
          n,
          a,
          null
        ), r.flags |= 2, l.return = t, r.return = t, l.sibling = r, t.child = l, it(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = Ia(a), l.childLanes = Pa(
          e,
          s,
          a
        ), t.memoizedState = Wa, t = z0(null, l));
      else if (b3(t), N5(r)) {
        if (s = r.nextSibling && r.nextSibling.dataset, s) var E = s.dgst;
        s = E, l = Error(u(419)), l.stack = "", l.digest = s, b0({ value: l, source: null, stack: null }), t = t5(
          e,
          t,
          a
        );
      } else if (ce || Bt(e, t, a, !1), s = (a & e.childLanes) !== 0, ce || s) {
        if (s = F1, s !== null && (l = h4(s, a), l !== 0 && l !== v.retryLane))
          throw v.retryLane = l, W3(e, l), Re(s, e, l), Ja;
        j5(r) || u6(), t = t5(
          e,
          t,
          a
        );
      } else
        j5(r) ? (t.flags |= 192, t.child = e.child, t = null) : (e = v.treeContext, Q1 = u2(
          r.nextSibling
        ), ge = t, M1 = !0, m3 = null, s2 = !1, e !== null && tl(t, e), t = e5(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (x3(), r = l.fallback, n = t.mode, v = e.child, E = v.sibling, l = Q2(v, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = v.subtreeFlags & 65011712, E !== null ? r = Q2(
      E,
      r
    ) : (r = I3(
      r,
      n,
      a,
      null
    ), r.flags |= 2), r.return = t, l.return = t, l.sibling = r, t.child = l, z0(null, l), l = t.child, r = e.child.memoizedState, r === null ? r = Ia(a) : (n = r.cachePool, n !== null ? (v = ie._currentValue, n = n.parent !== v ? { parent: v, pool: v } : n) : n = cl(), r = {
      baseLanes: r.baseLanes | a,
      cachePool: n
    }), l.memoizedState = r, l.childLanes = Pa(
      e,
      s,
      a
    ), t.memoizedState = Wa, z0(e.child, l)) : (b3(t), a = e.child, e = a.sibling, a = Q2(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function e5(e, t) {
    return t = P4(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function P4(e, t) {
    return e = Ge(22, e, null, t), e.lanes = 0, e;
  }
  function t5(e, t, a) {
    return it(t, e.child, null, a), e = e5(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function xn(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), ga(e.return, t, a);
  }
  function a5(e, t, a, l, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = l, s.tail = a, s.tailMode = n, s.treeForkCount = i);
  }
  function wn(e, t, a) {
    var l = t.pendingProps, n = l.revealOrder, i = l.tail;
    l = l.children;
    var s = te.current, r = (s & 2) !== 0;
    if (r ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, V(te, s), ve(e, t, l, a), l = M1 ? y0 : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && xn(e, a, t);
        else if (e.tag === 19)
          xn(e, a, t);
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
          e = a.alternate, e !== null && H4(e) === null && (n = a), a = a.sibling;
        a = n, a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), a5(
          t,
          !1,
          n,
          a,
          i,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && H4(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = a, a = n, n = e;
        }
        a5(
          t,
          !0,
          a,
          null,
          i,
          l
        );
        break;
      case "together":
        a5(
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
  function J2(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), S3 |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Bt(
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
      for (e = t.child, a = Q2(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Q2(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function l5(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && T4(e)));
  }
  function G7(e, t, a) {
    switch (t.tag) {
      case 3:
        q1(t, t.stateNode.containerInfo), g3(t, ie, e.memoizedState.cache), P3();
        break;
      case 27:
      case 5:
        me(t);
        break;
      case 4:
        q1(t, t.stateNode.containerInfo);
        break;
      case 10:
        g3(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ba(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (b3(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? bn(e, t, a) : (b3(t), e = J2(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        b3(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (Bt(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), n) {
          if (l)
            return wn(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), V(te, te.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, mn(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        g3(t, ie, e.memoizedState.cache);
    }
    return J2(e, t, a);
  }
  function An(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ce = !0;
      else {
        if (!l5(e, a) && (t.flags & 128) === 0)
          return ce = !1, G7(
            e,
            t,
            a
          );
        ce = (e.flags & 131072) !== 0;
      }
    else
      ce = !1, M1 && (t.flags & 1048576) !== 0 && el(t, y0, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = lt(t.elementType), t.type = e, typeof e == "function")
            ua(e) ? (l = ct(e, l), t.tag = 1, t = vn(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = $a(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === v1) {
                t.tag = 11, t = fn(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === P) {
                t.tag = 14, t = dn(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = f1(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return $a(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, n = ct(
          l,
          t.pendingProps
        ), vn(
          e,
          t,
          l,
          n,
          a
        );
      case 3:
        e: {
          if (q1(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          l = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, Aa(e, t), D0(t, l, null, a);
          var s = t.memoizedState;
          if (l = s.cache, g3(t, ie, l), l !== i.cache && Ca(
            t,
            [ie],
            a,
            !0
          ), E0(), l = s.element, i.isDehydrated)
            if (i = {
              element: l,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = yn(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== n) {
              n = l2(
                Error(u(424)),
                t
              ), b0(n), t = yn(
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
              for (Q1 = u2(e.firstChild), ge = t, M1 = !0, m3 = null, s2 = !0, a = pl(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (P3(), l === n) {
              t = J2(
                e,
                t,
                a
              );
              break e;
            }
            ve(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return I4(e, t), e === null ? (a = j9(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : M1 || (a = t.type, e = t.pendingProps, l = h6(
          g1.current
        ).createElement(a), l[le] = t, l[re] = e, ye(l, a, e), w1(l), t.stateNode = l) : t.memoizedState = j9(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return me(t), e === null && M1 && (l = t.stateNode = _9(
          t.type,
          t.pendingProps,
          g1.current
        ), ge = t, s2 = !0, n = Q1, M3(t.type) ? (O5 = n, Q1 = u2(l.firstChild)) : Q1 = n), ve(
          e,
          t,
          t.pendingProps.children,
          a
        ), I4(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && M1 && ((n = l = Q1) && (l = xs(
          l,
          t.type,
          t.pendingProps,
          s2
        ), l !== null ? (t.stateNode = l, ge = t, Q1 = u2(l.firstChild), s2 = !1, n = !0) : n = !1), n || h3(t)), me(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, l = i.children, _5(n, i) ? l = null : s !== null && _5(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = ka(
          e,
          t,
          O7,
          null,
          null,
          a
        ), X0._currentValue = n), I4(e, t), ve(e, t, l, a), t.child;
      case 6:
        return e === null && M1 && ((e = a = Q1) && (a = ws(
          a,
          t.pendingProps,
          s2
        ), a !== null ? (t.stateNode = a, ge = t, Q1 = null, e = !0) : e = !1), e || h3(t)), null;
      case 13:
        return bn(e, t, a);
      case 4:
        return q1(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = it(
          t,
          null,
          l,
          a
        ) : ve(e, t, l, a), t.child;
      case 11:
        return fn(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return ve(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return ve(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return ve(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, g3(t, t.type, l.value), ve(e, t, l.children, a), t.child;
      case 9:
        return n = t.type._context, l = t.pendingProps.children, tt(t), n = Ce(n), l = l(n), t.flags |= 1, ve(e, t, l, a), t.child;
      case 14:
        return dn(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return pn(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return wn(e, t, a);
      case 31:
        return Y7(e, t, a);
      case 22:
        return mn(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return tt(t), l = Ce(ie), e === null ? (n = ba(), n === null && (n = F1, i = va(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= a), n = i), t.memoizedState = { parent: l, cache: n }, wa(t), g3(t, ie, n)) : ((e.lanes & a) !== 0 && (Aa(e, t), D0(t, null, null, a), E0()), n = e.memoizedState, i = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), g3(t, ie, l)) : (l = i.cache, g3(t, ie, l), l !== n.cache && Ca(
          t,
          [ie],
          a,
          !0
        ))), ve(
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
  function $2(e) {
    e.flags |= 4;
  }
  function n5(e, t, a, l, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if ($n()) e.flags |= 8192;
        else
          throw nt = U4, xa;
    } else e.flags &= -16777217;
  }
  function Sn(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Z9(t))
      if ($n()) e.flags |= 8192;
      else
        throw nt = U4, xa;
  }
  function e6(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? e0() : 536870912, e.lanes |= t, qt |= t);
  }
  function T0(e, t) {
    if (!M1)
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
  function Y1(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 65011712, l |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function V7(e, t, a) {
    var l = t.pendingProps;
    switch (da(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Y1(t), null;
      case 1:
        return Y1(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), V2(ie), j1(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Dt(t) ? $2(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ma())), Y1(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? ($2(t), i !== null ? (Y1(t), Sn(t, i)) : (Y1(t), n5(
          t,
          n,
          null,
          l,
          a
        ))) : i ? i !== e.memoizedState ? ($2(t), Y1(t), Sn(t, i)) : (Y1(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && $2(t), Y1(t), n5(
          t,
          n,
          e,
          l,
          a
        )), null;
      case 27:
        if (He(t), a = g1.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && $2(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Y1(t), null;
          }
          e = e1.current, Dt(t) ? al(t) : (e = _9(n, l, a), t.stateNode = e, $2(t));
        }
        return Y1(t), null;
      case 5:
        if (He(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && $2(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Y1(t), null;
          }
          if (i = e1.current, Dt(t))
            al(t);
          else {
            var s = h6(
              g1.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof l.is == "string" ? s.createElement("select", {
                      is: l.is
                    }) : s.createElement("select"), l.multiple ? i.multiple = !0 : l.size && (i.size = l.size);
                    break;
                  default:
                    i = typeof l.is == "string" ? s.createElement(n, { is: l.is }) : s.createElement(n);
                }
            }
            i[le] = t, i[re] = l;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (ye(i, n, l), n) {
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
            l && $2(t);
          }
        }
        return Y1(t), n5(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && $2(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = g1.current, Dt(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, n = ge, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[le] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || b9(e.nodeValue, a)), e || h3(t, !0);
          } else
            e = h6(e).createTextNode(
              l
            ), e[le] = t, t.stateNode = e;
        }
        return Y1(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Dt(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[le] = t;
            } else
              P3(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Y1(t), e = !1;
          } else
            a = ma(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Xe(t), t) : (Xe(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Y1(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Dt(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(u(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(u(317));
              n[le] = t;
            } else
              P3(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Y1(t), n = !1;
          } else
            n = ma(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Xe(t), t) : (Xe(t), null);
        }
        return Xe(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), e6(t, t.updateQueue), Y1(t), null);
      case 4:
        return j1(), e === null && E5(t.stateNode.containerInfo), Y1(t), null;
      case 10:
        return V2(t.type), Y1(t), null;
      case 19:
        if (D(te), l = t.memoizedState, l === null) return Y1(t), null;
        if (n = (t.flags & 128) !== 0, i = l.rendering, i === null)
          if (n) T0(l, !1);
          else {
            if (W1 !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = H4(e), i !== null) {
                  for (t.flags |= 128, T0(l, !1), e = i.updateQueue, t.updateQueue = e, e6(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    W8(a, e), a = a.sibling;
                  return V(
                    te,
                    te.current & 1 | 2
                  ), M1 && Y2(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && xe() > i6 && (t.flags |= 128, n = !0, T0(l, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = H4(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, e6(t, e), T0(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !M1)
                return Y1(t), null;
            } else
              2 * xe() - l.renderingStartTime > i6 && a !== 536870912 && (t.flags |= 128, n = !0, T0(l, !1), t.lanes = 4194304);
          l.isBackwards ? (i.sibling = t.child, t.child = i) : (e = l.last, e !== null ? e.sibling = i : t.child = i, l.last = i);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = xe(), e.sibling = null, a = te.current, V(
          te,
          n ? a & 1 | 2 : a & 1
        ), M1 && Y2(t, l.treeForkCount), e) : (Y1(t), null);
      case 22:
      case 23:
        return Xe(t), Da(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Y1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Y1(t), a = t.updateQueue, a !== null && e6(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && D(at), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), V2(ie), Y1(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function X7(e, t) {
    switch (da(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return V2(ie), j1(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return He(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Xe(t), t.alternate === null)
            throw Error(u(340));
          P3();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Xe(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          P3();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return D(te), null;
      case 4:
        return j1(), null;
      case 10:
        return V2(t.type), null;
      case 22:
      case 23:
        return Xe(t), Da(), e !== null && D(at), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return V2(ie), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ln(e, t) {
    switch (da(t), t.tag) {
      case 3:
        V2(ie), j1();
        break;
      case 26:
      case 27:
      case 5:
        He(t);
        break;
      case 4:
        j1();
        break;
      case 31:
        t.memoizedState !== null && Xe(t);
        break;
      case 13:
        Xe(t);
        break;
      case 19:
        D(te);
        break;
      case 10:
        V2(t.type);
        break;
      case 22:
      case 23:
        Xe(t), Da(), e !== null && D(at);
        break;
      case 24:
        V2(ie);
    }
  }
  function j0(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var i = a.create, s = a.inst;
            l = i(), s.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (r) {
      O1(t, t.return, r);
    }
  }
  function w3(e, t, a) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            var s = l.inst, r = s.destroy;
            if (r !== void 0) {
              s.destroy = void 0, n = t;
              var v = a, E = r;
              try {
                E();
              } catch (N) {
                O1(
                  n,
                  v,
                  N
                );
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (N) {
      O1(t, t.return, N);
    }
  }
  function En(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        hl(t, a);
      } catch (l) {
        O1(e, e.return, l);
      }
    }
  }
  function Dn(e, t, a) {
    a.props = ct(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      O1(e, t, l);
    }
  }
  function N0(e, t) {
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
      O1(e, t, n);
    }
  }
  function M2(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          O1(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          O1(e, t, n);
        }
      else a.current = null;
  }
  function Bn(e) {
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
      O1(e, e.return, n);
    }
  }
  function i5(e, t, a) {
    try {
      var l = e.stateNode;
      hs(l, e.type, a, t), l[re] = t;
    } catch (n) {
      O1(e, e.return, n);
    }
  }
  function Mn(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && M3(e.type) || e.tag === 4;
  }
  function s5(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Mn(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && M3(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function c5(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = g2));
    else if (l !== 4 && (l === 27 && M3(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (c5(e, t, a), e = e.sibling; e !== null; )
        c5(e, t, a), e = e.sibling;
  }
  function t6(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && M3(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (t6(e, t, a), e = e.sibling; e !== null; )
        t6(e, t, a), e = e.sibling;
  }
  function kn(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ye(t, l, a), t[le] = e, t[re] = a;
    } catch (i) {
      O1(e, e.return, i);
    }
  }
  var W2 = !1, ue = !1, u5 = !1, _n = typeof WeakSet == "function" ? WeakSet : Set, pe = null;
  function K7(e, t) {
    if (e = e.containerInfo, M5 = w6, e = F8(e), ta(e)) {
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
            var n = l.anchorOffset, i = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break e;
            }
            var s = 0, r = -1, v = -1, E = 0, N = 0, q = e, B = null;
            t: for (; ; ) {
              for (var _; q !== a || n !== 0 && q.nodeType !== 3 || (r = s + n), q !== i || l !== 0 && q.nodeType !== 3 || (v = s + l), q.nodeType === 3 && (s += q.nodeValue.length), (_ = q.firstChild) !== null; )
                B = q, q = _;
              for (; ; ) {
                if (q === e) break t;
                if (B === a && ++E === n && (r = s), B === i && ++N === l && (v = s), (_ = q.nextSibling) !== null) break;
                q = B, B = q.parentNode;
              }
              q = _;
            }
            a = r === -1 || v === -1 ? null : { start: r, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (k5 = { focusedElem: e, selectionRange: a }, w6 = !1, pe = t; pe !== null; )
      if (t = pe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, pe = e;
      else
        for (; pe !== null; ) {
          switch (t = pe, i = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  n = e[a], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                e = void 0, a = t, n = i.memoizedProps, i = i.memoizedState, l = a.stateNode;
                try {
                  var i1 = ct(
                    a.type,
                    n
                  );
                  e = l.getSnapshotBeforeUpdate(
                    i1,
                    i
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (p1) {
                  O1(
                    a,
                    a.return,
                    p1
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  T5(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      T5(e);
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
            e.return = t.return, pe = e;
            break;
          }
          pe = t.return;
        }
  }
  function zn(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        P2(e, a), l & 4 && j0(5, a);
        break;
      case 1:
        if (P2(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              O1(a, a.return, s);
            }
          else {
            var n = ct(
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
            } catch (s) {
              O1(
                a,
                a.return,
                s
              );
            }
          }
        l & 64 && En(a), l & 512 && N0(a, a.return);
        break;
      case 3:
        if (P2(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            hl(e, t);
          } catch (s) {
            O1(a, a.return, s);
          }
        }
        break;
      case 27:
        t === null && l & 4 && kn(a);
      case 26:
      case 5:
        P2(e, a), t === null && l & 4 && Bn(a), l & 512 && N0(a, a.return);
        break;
      case 12:
        P2(e, a);
        break;
      case 31:
        P2(e, a), l & 4 && Nn(e, a);
        break;
      case 13:
        P2(e, a), l & 4 && On(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = ls.bind(
          null,
          a
        ), As(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || W2, !l) {
          t = t !== null && t.memoizedState !== null || ue, n = W2;
          var i = ue;
          W2 = l, (ue = t) && !i ? e3(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : P2(e, a), W2 = n, ue = i;
        }
        break;
      case 30:
        break;
      default:
        P2(e, a);
    }
  }
  function Tn(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Tn(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Z2(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var X1 = null, je = !1;
  function I2(e, t, a) {
    for (a = a.child; a !== null; )
      jn(e, t, a), a = a.sibling;
  }
  function jn(e, t, a) {
    if (Ae && typeof Ae.onCommitFiberUnmount == "function")
      try {
        Ae.onCommitFiberUnmount(G1, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        ue || M2(a, t), I2(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ue || M2(a, t);
        var l = X1, n = je;
        M3(a.type) && (X1 = a.stateNode, je = !1), I2(
          e,
          t,
          a
        ), Y0(a.stateNode), X1 = l, je = n;
        break;
      case 5:
        ue || M2(a, t);
      case 6:
        if (l = X1, n = je, X1 = null, I2(
          e,
          t,
          a
        ), X1 = l, je = n, X1 !== null)
          if (je)
            try {
              (X1.nodeType === 9 ? X1.body : X1.nodeName === "HTML" ? X1.ownerDocument.body : X1).removeChild(a.stateNode);
            } catch (i) {
              O1(
                a,
                t,
                i
              );
            }
          else
            try {
              X1.removeChild(a.stateNode);
            } catch (i) {
              O1(
                a,
                t,
                i
              );
            }
        break;
      case 18:
        X1 !== null && (je ? (e = X1, E9(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Kt(e)) : E9(X1, a.stateNode));
        break;
      case 4:
        l = X1, n = je, X1 = a.stateNode.containerInfo, je = !0, I2(
          e,
          t,
          a
        ), X1 = l, je = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        w3(2, a, t), ue || w3(4, a, t), I2(
          e,
          t,
          a
        );
        break;
      case 1:
        ue || (M2(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Dn(
          a,
          t,
          l
        )), I2(
          e,
          t,
          a
        );
        break;
      case 21:
        I2(
          e,
          t,
          a
        );
        break;
      case 22:
        ue = (l = ue) || a.memoizedState !== null, I2(
          e,
          t,
          a
        ), ue = l;
        break;
      default:
        I2(
          e,
          t,
          a
        );
    }
  }
  function Nn(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Kt(e);
      } catch (a) {
        O1(t, t.return, a);
      }
    }
  }
  function On(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Kt(e);
      } catch (a) {
        O1(t, t.return, a);
      }
  }
  function J7(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new _n()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new _n()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function a6(e, t) {
    var a = J7(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = ns.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function Ne(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l], i = e, s = t, r = s;
        e: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (M3(r.type)) {
                X1 = r.stateNode, je = !1;
                break e;
              }
              break;
            case 5:
              X1 = r.stateNode, je = !1;
              break e;
            case 3:
            case 4:
              X1 = r.stateNode.containerInfo, je = !0;
              break e;
          }
          r = r.return;
        }
        if (X1 === null) throw Error(u(160));
        jn(i, s, n), X1 = null, je = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Un(t, e), t = t.sibling;
  }
  var v2 = null;
  function Un(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Ne(t, e), Oe(e), l & 4 && (w3(3, e, e.return), j0(3, e), w3(5, e, e.return));
        break;
      case 1:
        Ne(t, e), Oe(e), l & 512 && (ue || a === null || M2(a, a.return)), l & 64 && W2 && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var n = v2;
        if (Ne(t, e), Oe(e), l & 512 && (ue || a === null || M2(a, a.return)), l & 4) {
          var i = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (l) {
                    case "title":
                      i = n.getElementsByTagName("title")[0], (!i || i[Se] || i[le] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = n.createElement(l), n.head.insertBefore(
                        i,
                        n.querySelector("head > title")
                      )), ye(i, l, a), i[le] = e, w1(i), l = i;
                      break e;
                    case "link":
                      var s = U9(
                        "link",
                        "href",
                        n
                      ).get(l + (a.href || ""));
                      if (s) {
                        for (var r = 0; r < s.length; r++)
                          if (i = s[r], i.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && i.getAttribute("rel") === (a.rel == null ? null : a.rel) && i.getAttribute("title") === (a.title == null ? null : a.title) && i.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            s.splice(r, 1);
                            break t;
                          }
                      }
                      i = n.createElement(l), ye(i, l, a), n.head.appendChild(i);
                      break;
                    case "meta":
                      if (s = U9(
                        "meta",
                        "content",
                        n
                      ).get(l + (a.content || ""))) {
                        for (r = 0; r < s.length; r++)
                          if (i = s[r], i.getAttribute("content") === (a.content == null ? null : "" + a.content) && i.getAttribute("name") === (a.name == null ? null : a.name) && i.getAttribute("property") === (a.property == null ? null : a.property) && i.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && i.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            s.splice(r, 1);
                            break t;
                          }
                      }
                      i = n.createElement(l), ye(i, l, a), n.head.appendChild(i);
                      break;
                    default:
                      throw Error(u(468, l));
                  }
                  i[le] = e, w1(i), l = i;
                }
                e.stateNode = l;
              } else
                R9(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = O9(
                n,
                l,
                e.memoizedProps
              );
          else
            i !== l ? (i === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : i.count--, l === null ? R9(
              n,
              e.type,
              e.stateNode
            ) : O9(
              n,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && i5(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Ne(t, e), Oe(e), l & 512 && (ue || a === null || M2(a, a.return)), a !== null && l & 4 && i5(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Ne(t, e), Oe(e), l & 512 && (ue || a === null || M2(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            d3(n, "");
          } catch (i1) {
            O1(e, e.return, i1);
          }
        }
        l & 4 && e.stateNode != null && (n = e.memoizedProps, i5(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), l & 1024 && (u5 = !0);
        break;
      case 6:
        if (Ne(t, e), Oe(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (i1) {
            O1(e, e.return, i1);
          }
        }
        break;
      case 3:
        if (v6 = null, n = v2, v2 = g6(t.containerInfo), Ne(t, e), v2 = n, Oe(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Kt(t.containerInfo);
          } catch (i1) {
            O1(e, e.return, i1);
          }
        u5 && (u5 = !1, Rn(e));
        break;
      case 4:
        l = v2, v2 = g6(
          e.stateNode.containerInfo
        ), Ne(t, e), Oe(e), v2 = l;
        break;
      case 12:
        Ne(t, e), Oe(e);
        break;
      case 31:
        Ne(t, e), Oe(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, a6(e, l)));
        break;
      case 13:
        Ne(t, e), Oe(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (n6 = xe()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, a6(e, l)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var v = a !== null && a.memoizedState !== null, E = W2, N = ue;
        if (W2 = E || n, ue = N || v, Ne(t, e), ue = N, W2 = E, Oe(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (a === null || v || W2 || ue || ut(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                v = a = t;
                try {
                  if (i = v.stateNode, n)
                    s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                  else {
                    r = v.stateNode;
                    var q = v.memoizedProps.style, B = q != null && q.hasOwnProperty("display") ? q.display : null;
                    r.style.display = B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (i1) {
                  O1(v, v.return, i1);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = n ? "" : v.memoizedProps;
                } catch (i1) {
                  O1(v, v.return, i1);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                v = t;
                try {
                  var _ = v.stateNode;
                  n ? D9(_, !0) : D9(v.stateNode, !1);
                } catch (i1) {
                  O1(v, v.return, i1);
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
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, a6(e, a))));
        break;
      case 19:
        Ne(t, e), Oe(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, a6(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Ne(t, e), Oe(e);
    }
  }
  function Oe(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Mn(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var n = a.stateNode, i = s5(e);
            t6(e, i, n);
            break;
          case 5:
            var s = a.stateNode;
            a.flags & 32 && (d3(s, ""), a.flags &= -33);
            var r = s5(e);
            t6(e, r, s);
            break;
          case 3:
          case 4:
            var v = a.stateNode.containerInfo, E = s5(e);
            c5(
              e,
              E,
              v
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (N) {
        O1(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Rn(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Rn(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function P2(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        zn(e, t.alternate, t), t = t.sibling;
  }
  function ut(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          w3(4, t, t.return), ut(t);
          break;
        case 1:
          M2(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Dn(
            t,
            t.return,
            a
          ), ut(t);
          break;
        case 27:
          Y0(t.stateNode);
        case 26:
        case 5:
          M2(t, t.return), ut(t);
          break;
        case 22:
          t.memoizedState === null && ut(t);
          break;
        case 30:
          ut(t);
          break;
        default:
          ut(t);
      }
      e = e.sibling;
    }
  }
  function e3(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, n = e, i = t, s = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          e3(
            n,
            i,
            a
          ), j0(4, i);
          break;
        case 1:
          if (e3(
            n,
            i,
            a
          ), l = i, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (E) {
              O1(l, l.return, E);
            }
          if (l = i, n = l.updateQueue, n !== null) {
            var r = l.stateNode;
            try {
              var v = n.shared.hiddenCallbacks;
              if (v !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < v.length; n++)
                  ml(v[n], r);
            } catch (E) {
              O1(l, l.return, E);
            }
          }
          a && s & 64 && En(i), N0(i, i.return);
          break;
        case 27:
          kn(i);
        case 26:
        case 5:
          e3(
            n,
            i,
            a
          ), a && l === null && s & 4 && Bn(i), N0(i, i.return);
          break;
        case 12:
          e3(
            n,
            i,
            a
          );
          break;
        case 31:
          e3(
            n,
            i,
            a
          ), a && s & 4 && Nn(n, i);
          break;
        case 13:
          e3(
            n,
            i,
            a
          ), a && s & 4 && On(n, i);
          break;
        case 22:
          i.memoizedState === null && e3(
            n,
            i,
            a
          ), N0(i, i.return);
          break;
        case 30:
          break;
        default:
          e3(
            n,
            i,
            a
          );
      }
      t = t.sibling;
    }
  }
  function r5(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && x0(a));
  }
  function o5(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && x0(e));
  }
  function y2(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Zn(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function Zn(e, t, a, l) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        y2(
          e,
          t,
          a,
          l
        ), n & 2048 && j0(9, t);
        break;
      case 1:
        y2(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        y2(
          e,
          t,
          a,
          l
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && x0(e)));
        break;
      case 12:
        if (n & 2048) {
          y2(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var i = t.memoizedProps, s = i.id, r = i.onPostCommit;
            typeof r == "function" && r(
              s,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (v) {
            O1(t, t.return, v);
          }
        } else
          y2(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        y2(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        y2(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, s = t.alternate, t.memoizedState !== null ? i._visibility & 2 ? y2(
          e,
          t,
          a,
          l
        ) : O0(e, t) : i._visibility & 2 ? y2(
          e,
          t,
          a,
          l
        ) : (i._visibility |= 2, Ut(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && r5(s, t);
        break;
      case 24:
        y2(
          e,
          t,
          a,
          l
        ), n & 2048 && o5(t.alternate, t);
        break;
      default:
        y2(
          e,
          t,
          a,
          l
        );
    }
  }
  function Ut(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, r = a, v = l, E = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Ut(
            i,
            s,
            r,
            v,
            n
          ), j0(8, s);
          break;
        case 23:
          break;
        case 22:
          var N = s.stateNode;
          s.memoizedState !== null ? N._visibility & 2 ? Ut(
            i,
            s,
            r,
            v,
            n
          ) : O0(
            i,
            s
          ) : (N._visibility |= 2, Ut(
            i,
            s,
            r,
            v,
            n
          )), n && E & 2048 && r5(
            s.alternate,
            s
          );
          break;
        case 24:
          Ut(
            i,
            s,
            r,
            v,
            n
          ), n && E & 2048 && o5(s.alternate, s);
          break;
        default:
          Ut(
            i,
            s,
            r,
            v,
            n
          );
      }
      t = t.sibling;
    }
  }
  function O0(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            O0(a, l), n & 2048 && r5(
              l.alternate,
              l
            );
            break;
          case 24:
            O0(a, l), n & 2048 && o5(l.alternate, l);
            break;
          default:
            O0(a, l);
        }
        t = t.sibling;
      }
  }
  var U0 = 8192;
  function Rt(e, t, a) {
    if (e.subtreeFlags & U0)
      for (e = e.child; e !== null; )
        qn(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function qn(e, t, a) {
    switch (e.tag) {
      case 26:
        Rt(
          e,
          t,
          a
        ), e.flags & U0 && e.memoizedState !== null && Ns(
          a,
          v2,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Rt(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = v2;
        v2 = g6(e.stateNode.containerInfo), Rt(
          e,
          t,
          a
        ), v2 = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = U0, U0 = 16777216, Rt(
          e,
          t,
          a
        ), U0 = l) : Rt(
          e,
          t,
          a
        ));
        break;
      default:
        Rt(
          e,
          t,
          a
        );
    }
  }
  function Hn(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function R0(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          pe = l, Qn(
            l,
            e
          );
        }
      Hn(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Fn(e), e = e.sibling;
  }
  function Fn(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        R0(e), e.flags & 2048 && w3(9, e, e.return);
        break;
      case 3:
        R0(e);
        break;
      case 12:
        R0(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, l6(e)) : R0(e);
        break;
      default:
        R0(e);
    }
  }
  function l6(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          pe = l, Qn(
            l,
            e
          );
        }
      Hn(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          w3(8, t, t.return), l6(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, l6(t));
          break;
        default:
          l6(t);
      }
      e = e.sibling;
    }
  }
  function Qn(e, t) {
    for (; pe !== null; ) {
      var a = pe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          w3(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          x0(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, pe = l;
      else
        e: for (a = e; pe !== null; ) {
          l = pe;
          var n = l.sibling, i = l.return;
          if (Tn(l), l === a) {
            pe = null;
            break e;
          }
          if (n !== null) {
            n.return = i, pe = n;
            break e;
          }
          pe = i;
        }
    }
  }
  var $7 = {
    getCacheForType: function(e) {
      var t = Ce(ie), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Ce(ie).controller.signal;
    }
  }, W7 = typeof WeakMap == "function" ? WeakMap : Map, T1 = 0, F1 = null, S1 = null, E1 = 0, N1 = 0, Ke = null, A3 = !1, Zt = !1, f5 = !1, t3 = 0, W1 = 0, S3 = 0, rt = 0, d5 = 0, Je = 0, qt = 0, Z0 = null, Ue = null, p5 = !1, n6 = 0, Yn = 0, i6 = 1 / 0, s6 = null, L3 = null, oe = 0, E3 = null, Ht = null, a3 = 0, m5 = 0, h5 = null, Gn = null, q0 = 0, g5 = null;
  function $e() {
    return (T1 & 2) !== 0 && E1 !== 0 ? E1 & -E1 : z.T !== null ? w5() : ke();
  }
  function Vn() {
    if (Je === 0)
      if ((E1 & 536870912) === 0 || M1) {
        var e = u3;
        u3 <<= 1, (u3 & 3932160) === 0 && (u3 = 262144), Je = e;
      } else Je = 536870912;
    return e = Ve.current, e !== null && (e.flags |= 32), Je;
  }
  function Re(e, t, a) {
    (e === F1 && (N1 === 2 || N1 === 9) || e.cancelPendingCommit !== null) && (Ft(e, 0), D3(
      e,
      E1,
      Je,
      !1
    )), d2(e, a), ((T1 & 2) === 0 || e !== F1) && (e === F1 && ((T1 & 2) === 0 && (rt |= a), W1 === 4 && D3(
      e,
      E1,
      Je,
      !1
    )), k2(e));
  }
  function Xn(e, t, a) {
    if ((T1 & 6) !== 0) throw Error(u(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || R2(e, t), n = l ? es(e, t) : v5(e, t, !0), i = l;
    do {
      if (n === 0) {
        Zt && !l && D3(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, i && !I7(a)) {
          n = v5(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var r = e;
              n = Z0;
              var v = r.current.memoizedState.isDehydrated;
              if (v && (Ft(r, s).flags |= 256), s = v5(
                r,
                s,
                !1
              ), s !== 2) {
                if (f5 && !v) {
                  r.errorRecoveryDisabledLanes |= i, rt |= i, n = 4;
                  break e;
                }
                i = Ue, Ue = n, i !== null && (Ue === null ? Ue = i : Ue.push.apply(
                  Ue,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ft(e, 0), D3(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, i = n, i) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              D3(
                l,
                t,
                Je,
                !A3
              );
              break e;
            case 2:
              Ue = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (n = n6 + 300 - xe(), 10 < n)) {
            if (D3(
              l,
              t,
              Je,
              !A3
            ), H3(l, 0, !0) !== 0) break e;
            a3 = t, l.timeoutHandle = S9(
              Kn.bind(
                null,
                l,
                a,
                Ue,
                s6,
                p5,
                t,
                Je,
                rt,
                qt,
                A3,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Kn(
            l,
            a,
            Ue,
            s6,
            p5,
            t,
            Je,
            rt,
            qt,
            A3,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    k2(e);
  }
  function Kn(e, t, a, l, n, i, s, r, v, E, N, q, B, _) {
    if (e.timeoutHandle = -1, q = t.subtreeFlags, q & 8192 || (q & 16785408) === 16785408) {
      q = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: g2
      }, qn(
        t,
        i,
        q
      );
      var i1 = (i & 62914560) === i ? n6 - xe() : (i & 4194048) === i ? Yn - xe() : 0;
      if (i1 = Os(
        q,
        i1
      ), i1 !== null) {
        a3 = i, e.cancelPendingCommit = i1(
          a9.bind(
            null,
            e,
            t,
            i,
            a,
            l,
            n,
            s,
            r,
            v,
            N,
            q,
            null,
            B,
            _
          )
        ), D3(e, i, s, !E);
        return;
      }
    }
    a9(
      e,
      t,
      i,
      a,
      l,
      n,
      s,
      r,
      v
    );
  }
  function I7(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Ye(i(), n)) return !1;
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
  function D3(e, t, a, l) {
    t &= ~d5, t &= ~rt, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - I1(n), s = 1 << i;
      l[i] = -1, n &= ~s;
    }
    a !== 0 && o3(e, a, t);
  }
  function c6() {
    return (T1 & 6) === 0 ? (H0(0), !1) : !0;
  }
  function C5() {
    if (S1 !== null) {
      if (N1 === 0)
        var e = S1.return;
      else
        e = S1, G2 = et = null, Ta(e), zt = null, A0 = 0, e = S1;
      for (; e !== null; )
        Ln(e.alternate, e), e = e.return;
      S1 = null;
    }
  }
  function Ft(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, vs(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), a3 = 0, C5(), F1 = e, S1 = a = Q2(e.current, null), E1 = t, N1 = 0, Ke = null, A3 = !1, Zt = R2(e, t), f5 = !1, qt = Je = d5 = rt = S3 = W1 = 0, Ue = Z0 = null, p5 = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var n = 31 - I1(l), i = 1 << n;
        t |= e[n], l &= ~i;
      }
    return t3 = t, B4(), a;
  }
  function Jn(e, t) {
    b1 = null, z.H = _0, t === _t || t === O4 ? (t = ol(), N1 = 3) : t === xa ? (t = ol(), N1 = 4) : N1 = t === Ja ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ke = t, S1 === null && (W1 = 1, $4(
      e,
      l2(t, e.current)
    ));
  }
  function $n() {
    var e = Ve.current;
    return e === null ? !0 : (E1 & 4194048) === E1 ? c2 === null : (E1 & 62914560) === E1 || (E1 & 536870912) !== 0 ? e === c2 : !1;
  }
  function Wn() {
    var e = z.H;
    return z.H = _0, e === null ? _0 : e;
  }
  function In() {
    var e = z.A;
    return z.A = $7, e;
  }
  function u6() {
    W1 = 4, A3 || (E1 & 4194048) !== E1 && Ve.current !== null || (Zt = !0), (S3 & 134217727) === 0 && (rt & 134217727) === 0 || F1 === null || D3(
      F1,
      E1,
      Je,
      !1
    );
  }
  function v5(e, t, a) {
    var l = T1;
    T1 |= 2;
    var n = Wn(), i = In();
    (F1 !== e || E1 !== t) && (s6 = null, Ft(e, t)), t = !1;
    var s = W1;
    e: do
      try {
        if (N1 !== 0 && S1 !== null) {
          var r = S1, v = Ke;
          switch (N1) {
            case 8:
              C5(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ve.current === null && (t = !0);
              var E = N1;
              if (N1 = 0, Ke = null, Qt(e, r, v, E), a && Zt) {
                s = 0;
                break e;
              }
              break;
            default:
              E = N1, N1 = 0, Ke = null, Qt(e, r, v, E);
          }
        }
        P7(), s = W1;
        break;
      } catch (N) {
        Jn(e, N);
      }
    while (!0);
    return t && e.shellSuspendCounter++, G2 = et = null, T1 = l, z.H = n, z.A = i, S1 === null && (F1 = null, E1 = 0, B4()), s;
  }
  function P7() {
    for (; S1 !== null; ) Pn(S1);
  }
  function es(e, t) {
    var a = T1;
    T1 |= 2;
    var l = Wn(), n = In();
    F1 !== e || E1 !== t ? (s6 = null, i6 = xe() + 500, Ft(e, t)) : Zt = R2(
      e,
      t
    );
    e: do
      try {
        if (N1 !== 0 && S1 !== null) {
          t = S1;
          var i = Ke;
          t: switch (N1) {
            case 1:
              N1 = 0, Ke = null, Qt(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (ul(i)) {
                N1 = 0, Ke = null, e9(t);
                break;
              }
              t = function() {
                N1 !== 2 && N1 !== 9 || F1 !== e || (N1 = 7), k2(e);
              }, i.then(t, t);
              break e;
            case 3:
              N1 = 7;
              break e;
            case 4:
              N1 = 5;
              break e;
            case 7:
              ul(i) ? (N1 = 0, Ke = null, e9(t)) : (N1 = 0, Ke = null, Qt(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (S1.tag) {
                case 26:
                  s = S1.memoizedState;
                case 5:
                case 27:
                  var r = S1;
                  if (s ? Z9(s) : r.stateNode.complete) {
                    N1 = 0, Ke = null;
                    var v = r.sibling;
                    if (v !== null) S1 = v;
                    else {
                      var E = r.return;
                      E !== null ? (S1 = E, r6(E)) : S1 = null;
                    }
                    break t;
                  }
              }
              N1 = 0, Ke = null, Qt(e, t, i, 5);
              break;
            case 6:
              N1 = 0, Ke = null, Qt(e, t, i, 6);
              break;
            case 8:
              C5(), W1 = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        ts();
        break;
      } catch (N) {
        Jn(e, N);
      }
    while (!0);
    return G2 = et = null, z.H = l, z.A = n, T1 = a, S1 !== null ? 0 : (F1 = null, E1 = 0, B4(), W1);
  }
  function ts() {
    for (; S1 !== null && !ht(); )
      Pn(S1);
  }
  function Pn(e) {
    var t = An(e.alternate, e, t3);
    e.memoizedProps = e.pendingProps, t === null ? r6(e) : S1 = t;
  }
  function e9(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Cn(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          E1
        );
        break;
      case 11:
        t = Cn(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          E1
        );
        break;
      case 5:
        Ta(t);
      default:
        Ln(a, t), t = S1 = W8(t, t3), t = An(a, t, t3);
    }
    e.memoizedProps = e.pendingProps, t === null ? r6(e) : S1 = t;
  }
  function Qt(e, t, a, l) {
    G2 = et = null, Ta(t), zt = null, A0 = 0;
    var n = t.return;
    try {
      if (Q7(
        e,
        n,
        t,
        a,
        E1
      )) {
        W1 = 1, $4(
          e,
          l2(a, e.current)
        ), S1 = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw S1 = n, i;
      W1 = 1, $4(
        e,
        l2(a, e.current)
      ), S1 = null;
      return;
    }
    t.flags & 32768 ? (M1 || l === 1 ? e = !0 : Zt || (E1 & 536870912) !== 0 ? e = !1 : (A3 = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Ve.current, l !== null && l.tag === 13 && (l.flags |= 16384))), t9(t, e)) : r6(t);
  }
  function r6(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        t9(
          t,
          A3
        );
        return;
      }
      e = t.return;
      var a = V7(
        t.alternate,
        t,
        t3
      );
      if (a !== null) {
        S1 = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        S1 = t;
        return;
      }
      S1 = t = e;
    } while (t !== null);
    W1 === 0 && (W1 = 5);
  }
  function t9(e, t) {
    do {
      var a = X7(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, S1 = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        S1 = e;
        return;
      }
      S1 = e = a;
    } while (e !== null);
    W1 = 6, S1 = null;
  }
  function a9(e, t, a, l, n, i, s, r, v) {
    e.cancelPendingCommit = null;
    do
      o6();
    while (oe !== 0);
    if ((T1 & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (i = t.lanes | t.childLanes, i |= sa, t0(
        e,
        a,
        i,
        s,
        r,
        v
      ), e === F1 && (S1 = F1 = null, E1 = 0), Ht = t, E3 = e, a3 = a, m5 = i, h5 = n, Gn = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, is(we, function() {
        return c9(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null, n = j.p, j.p = 2, s = T1, T1 |= 4;
        try {
          K7(e, t, a);
        } finally {
          T1 = s, j.p = n, z.T = l;
        }
      }
      oe = 1, l9(), n9(), i9();
    }
  }
  function l9() {
    if (oe === 1) {
      oe = 0;
      var e = E3, t = Ht, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null;
        var l = j.p;
        j.p = 2;
        var n = T1;
        T1 |= 4;
        try {
          Un(t, e);
          var i = k5, s = F8(e.containerInfo), r = i.focusedElem, v = i.selectionRange;
          if (s !== r && r && r.ownerDocument && H8(
            r.ownerDocument.documentElement,
            r
          )) {
            if (v !== null && ta(r)) {
              var E = v.start, N = v.end;
              if (N === void 0 && (N = E), "selectionStart" in r)
                r.selectionStart = E, r.selectionEnd = Math.min(
                  N,
                  r.value.length
                );
              else {
                var q = r.ownerDocument || document, B = q && q.defaultView || window;
                if (B.getSelection) {
                  var _ = B.getSelection(), i1 = r.textContent.length, p1 = Math.min(v.start, i1), Z1 = v.end === void 0 ? p1 : Math.min(v.end, i1);
                  !_.extend && p1 > Z1 && (s = Z1, Z1 = p1, p1 = s);
                  var S = q8(
                    r,
                    p1
                  ), x = q8(
                    r,
                    Z1
                  );
                  if (S && x && (_.rangeCount !== 1 || _.anchorNode !== S.node || _.anchorOffset !== S.offset || _.focusNode !== x.node || _.focusOffset !== x.offset)) {
                    var L = q.createRange();
                    L.setStart(S.node, S.offset), _.removeAllRanges(), p1 > Z1 ? (_.addRange(L), _.extend(x.node, x.offset)) : (L.setEnd(x.node, x.offset), _.addRange(L));
                  }
                }
              }
            }
            for (q = [], _ = r; _ = _.parentNode; )
              _.nodeType === 1 && q.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < q.length; r++) {
              var R = q[r];
              R.element.scrollLeft = R.left, R.element.scrollTop = R.top;
            }
          }
          w6 = !!M5, k5 = M5 = null;
        } finally {
          T1 = n, j.p = l, z.T = a;
        }
      }
      e.current = t, oe = 2;
    }
  }
  function n9() {
    if (oe === 2) {
      oe = 0;
      var e = E3, t = Ht, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = z.T, z.T = null;
        var l = j.p;
        j.p = 2;
        var n = T1;
        T1 |= 4;
        try {
          zn(e, t.alternate, t);
        } finally {
          T1 = n, j.p = l, z.T = a;
        }
      }
      oe = 3;
    }
  }
  function i9() {
    if (oe === 4 || oe === 3) {
      oe = 0, Me();
      var e = E3, t = Ht, a = a3, l = Gn;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? oe = 5 : (oe = 0, Ht = E3 = null, s9(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (L3 = null), l0(a), t = t.stateNode, Ae && typeof Ae.onCommitFiberRoot == "function")
        try {
          Ae.onCommitFiberRoot(
            G1,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = z.T, n = j.p, j.p = 2, z.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < l.length; s++) {
            var r = l[s];
            i(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          z.T = t, j.p = n;
        }
      }
      (a3 & 3) !== 0 && o6(), k2(e), n = e.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? e === g5 ? q0++ : (q0 = 0, g5 = e) : q0 = 0, H0(0);
    }
  }
  function s9(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, x0(t)));
  }
  function o6() {
    return l9(), n9(), i9(), c9();
  }
  function c9() {
    if (oe !== 5) return !1;
    var e = E3, t = m5;
    m5 = 0;
    var a = l0(a3), l = z.T, n = j.p;
    try {
      j.p = 32 > a ? 32 : a, z.T = null, a = h5, h5 = null;
      var i = E3, s = a3;
      if (oe = 0, Ht = E3 = null, a3 = 0, (T1 & 6) !== 0) throw Error(u(331));
      var r = T1;
      if (T1 |= 4, Fn(i.current), Zn(
        i,
        i.current,
        s,
        a
      ), T1 = r, H0(0, !1), Ae && typeof Ae.onPostCommitFiberRoot == "function")
        try {
          Ae.onPostCommitFiberRoot(G1, i);
        } catch {
        }
      return !0;
    } finally {
      j.p = n, z.T = l, s9(e, t);
    }
  }
  function u9(e, t, a) {
    t = l2(a, t), t = Ka(e.stateNode, t, 2), e = y3(e, t, 2), e !== null && (d2(e, 2), k2(e));
  }
  function O1(e, t, a) {
    if (e.tag === 3)
      u9(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          u9(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (L3 === null || !L3.has(l))) {
            e = l2(a, e), a = rn(2), l = y3(t, a, 2), l !== null && (on(
              a,
              l,
              t,
              e
            ), d2(l, 2), k2(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function y5(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new W7();
      var n = /* @__PURE__ */ new Set();
      l.set(t, n);
    } else
      n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
    n.has(a) || (f5 = !0, n.add(a), e = as.bind(null, e, t, a), t.then(e, e));
  }
  function as(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, F1 === e && (E1 & a) === a && (W1 === 4 || W1 === 3 && (E1 & 62914560) === E1 && 300 > xe() - n6 ? (T1 & 2) === 0 && Ft(e, 0) : d5 |= a, qt === E1 && (qt = 0)), k2(e);
  }
  function r9(e, t) {
    t === 0 && (t = e0()), e = W3(e, t), e !== null && (d2(e, t), k2(e));
  }
  function ls(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), r9(e, a);
  }
  function ns(e, t) {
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
    l !== null && l.delete(t), r9(e, a);
  }
  function is(e, t) {
    return Z3(e, t);
  }
  var f6 = null, Yt = null, b5 = !1, d6 = !1, x5 = !1, B3 = 0;
  function k2(e) {
    e !== Yt && e.next === null && (Yt === null ? f6 = Yt = e : Yt = Yt.next = e), d6 = !0, b5 || (b5 = !0, cs());
  }
  function H0(e, t) {
    if (!x5 && d6) {
      x5 = !0;
      do
        for (var a = !1, l = f6; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = l.suspendedLanes, r = l.pingedLanes;
              i = (1 << 31 - I1(42 | e) + 1) - 1, i &= n & ~(s & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (a = !0, p9(l, i));
          } else
            i = E1, i = H3(
              l,
              l === F1 ? i : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (i & 3) === 0 || R2(l, i) || (a = !0, p9(l, i));
          l = l.next;
        }
      while (a);
      x5 = !1;
    }
  }
  function ss() {
    o9();
  }
  function o9() {
    d6 = b5 = !1;
    var e = 0;
    B3 !== 0 && Cs() && (e = B3);
    for (var t = xe(), a = null, l = f6; l !== null; ) {
      var n = l.next, i = f9(l, t);
      i === 0 ? (l.next = null, a === null ? f6 = n : a.next = n, n === null && (Yt = a)) : (a = l, (e !== 0 || (i & 3) !== 0) && (d6 = !0)), l = n;
    }
    oe !== 0 && oe !== 5 || H0(e), B3 !== 0 && (B3 = 0);
  }
  function f9(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - I1(i), r = 1 << s, v = n[s];
      v === -1 ? ((r & a) === 0 || (r & l) !== 0) && (n[s] = Q6(r, t)) : v <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = F1, a = E1, a = H3(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (N1 === 2 || N1 === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && q3(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || R2(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && q3(l), l0(a)) {
        case 2:
        case 8:
          a = o2;
          break;
        case 32:
          a = we;
          break;
        case 268435456:
          a = c3;
          break;
        default:
          a = we;
      }
      return l = d9.bind(null, e), a = Z3(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && q3(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function d9(e, t) {
    if (oe !== 0 && oe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (o6() && e.callbackNode !== a)
      return null;
    var l = E1;
    return l = H3(
      e,
      e === F1 ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Xn(e, l, t), f9(e, xe()), e.callbackNode != null && e.callbackNode === a ? d9.bind(null, e) : null);
  }
  function p9(e, t) {
    if (o6()) return null;
    Xn(e, t, !0);
  }
  function cs() {
    ys(function() {
      (T1 & 6) !== 0 ? Z3(
        gt,
        ss
      ) : o9();
    });
  }
  function w5() {
    if (B3 === 0) {
      var e = Mt;
      e === 0 && (e = f2, f2 <<= 1, (f2 & 261888) === 0 && (f2 = 256)), B3 = e;
    }
    return B3;
  }
  function m9(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : yt("" + e);
  }
  function h9(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function us(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var i = m9(
        (n[re] || null).action
      ), s = l.submitter;
      s && (t = (t = s[re] || null) ? m9(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var r = new S4(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (B3 !== 0) {
                  var v = s ? h9(n, s) : new FormData(n);
                  Fa(
                    a,
                    {
                      pending: !0,
                      data: v,
                      method: n.method,
                      action: i
                    },
                    null,
                    v
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), v = s ? h9(n, s) : new FormData(n), Fa(
                  a,
                  {
                    pending: !0,
                    data: v,
                    method: n.method,
                    action: i
                  },
                  i,
                  v
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var A5 = 0; A5 < ia.length; A5++) {
    var S5 = ia[A5], rs = S5.toLowerCase(), os = S5[0].toUpperCase() + S5.slice(1);
    C2(
      rs,
      "on" + os
    );
  }
  C2(G8, "onAnimationEnd"), C2(V8, "onAnimationIteration"), C2(X8, "onAnimationStart"), C2("dblclick", "onDoubleClick"), C2("focusin", "onFocus"), C2("focusout", "onBlur"), C2(E7, "onTransitionRun"), C2(D7, "onTransitionStart"), C2(B7, "onTransitionCancel"), C2(K8, "onTransitionEnd"), E2("onMouseEnter", ["mouseout", "mouseover"]), E2("onMouseLeave", ["mouseout", "mouseover"]), E2("onPointerEnter", ["pointerout", "pointerover"]), E2("onPointerLeave", ["pointerout", "pointerover"]), P1(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), P1(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), P1("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), P1(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), P1(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), P1(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var F0 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fs = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(F0)
  );
  function g9(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], n = l.event;
      l = l.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = l.length - 1; 0 <= s; s--) {
            var r = l[s], v = r.instance, E = r.currentTarget;
            if (r = r.listener, v !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = E;
            try {
              i(n);
            } catch (N) {
              D4(N);
            }
            n.currentTarget = null, i = v;
          }
        else
          for (s = 0; s < l.length; s++) {
            if (r = l[s], v = r.instance, E = r.currentTarget, r = r.listener, v !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = E;
            try {
              i(n);
            } catch (N) {
              D4(N);
            }
            n.currentTarget = null, i = v;
          }
      }
    }
  }
  function L1(e, t) {
    var a = t[L2];
    a === void 0 && (a = t[L2] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (C9(t, e, 2, !1), a.add(l));
  }
  function L5(e, t, a) {
    var l = 0;
    t && (l |= 4), C9(
      a,
      e,
      l,
      t
    );
  }
  var p6 = "_reactListening" + Math.random().toString(36).slice(2);
  function E5(e) {
    if (!e[p6]) {
      e[p6] = !0, H1.forEach(function(a) {
        a !== "selectionchange" && (fs.has(a) || L5(a, !1, e), L5(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[p6] || (t[p6] = !0, L5("selectionchange", !1, t));
    }
  }
  function C9(e, t, a, l) {
    switch (V9(t)) {
      case 2:
        var n = Zs;
        break;
      case 8:
        n = qs;
        break;
      default:
        n = H5;
    }
    a = n.bind(
      null,
      t,
      a,
      e
    ), n = void 0, !c1 || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, a, !0) : n !== void 0 ? e.addEventListener(t, a, {
      passive: n
    }) : e.addEventListener(t, a, !1);
  }
  function D5(e, t, a, l, n) {
    var i = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var s = l.tag;
        if (s === 3 || s === 4) {
          var r = l.stateNode.containerInfo;
          if (r === n) break;
          if (s === 4)
            for (s = l.return; s !== null; ) {
              var v = s.tag;
              if ((v === 3 || v === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; r !== null; ) {
            if (s = ne(r), s === null) return;
            if (v = s.tag, v === 5 || v === 6 || v === 26 || v === 27) {
              l = i = s;
              continue e;
            }
            r = r.parentNode;
          }
        }
        l = l.return;
      }
    I(function() {
      var E = i, N = f0(a), q = [];
      e: {
        var B = J8.get(e);
        if (B !== void 0) {
          var _ = S4, i1 = e;
          switch (e) {
            case "keypress":
              if (w4(a) === 0) break e;
            case "keydown":
            case "keyup":
              _ = n7;
              break;
            case "focusin":
              i1 = "focus", _ = $6;
              break;
            case "focusout":
              i1 = "blur", _ = $6;
              break;
            case "beforeblur":
            case "afterblur":
              _ = $6;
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
              _ = S8;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = Vi;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = c7;
              break;
            case G8:
            case V8:
            case X8:
              _ = Ji;
              break;
            case K8:
              _ = r7;
              break;
            case "scroll":
            case "scrollend":
              _ = Yi;
              break;
            case "wheel":
              _ = f7;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = Wi;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = E8;
              break;
            case "toggle":
            case "beforetoggle":
              _ = p7;
          }
          var p1 = (t & 4) !== 0, Z1 = !p1 && (e === "scroll" || e === "scrollend"), S = p1 ? B !== null ? B + "Capture" : null : B;
          p1 = [];
          for (var x = E, L; x !== null; ) {
            var R = x;
            if (L = R.stateNode, R = R.tag, R !== 5 && R !== 26 && R !== 27 || L === null || S === null || (R = h1(x, S), R != null && p1.push(
              Q0(x, R, L)
            )), Z1) break;
            x = x.return;
          }
          0 < p1.length && (B = new _(
            B,
            i1,
            null,
            a,
            N
          ), q.push({ event: B, listeners: p1 }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", _ = e === "mouseout" || e === "pointerout", B && a !== o0 && (i1 = a.relatedTarget || a.fromElement) && (ne(i1) || i1[Fe]))
            break e;
          if ((_ || B) && (B = N.window === N ? N : (B = N.ownerDocument) ? B.defaultView || B.parentWindow : window, _ ? (i1 = a.relatedTarget || a.toElement, _ = E, i1 = i1 ? ne(i1) : null, i1 !== null && (Z1 = y(i1), p1 = i1.tag, i1 !== Z1 || p1 !== 5 && p1 !== 27 && p1 !== 6) && (i1 = null)) : (_ = null, i1 = E), _ !== i1)) {
            if (p1 = S8, R = "onMouseLeave", S = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (p1 = E8, R = "onPointerLeave", S = "onPointerEnter", x = "pointer"), Z1 = _ == null ? B : q2(_), L = i1 == null ? B : q2(i1), B = new p1(
              R,
              x + "leave",
              _,
              a,
              N
            ), B.target = Z1, B.relatedTarget = L, R = null, ne(N) === E && (p1 = new p1(
              S,
              x + "enter",
              i1,
              a,
              N
            ), p1.target = L, p1.relatedTarget = Z1, R = p1), Z1 = R, _ && i1)
              t: {
                for (p1 = ds, S = _, x = i1, L = 0, R = S; R; R = p1(R))
                  L++;
                R = 0;
                for (var d1 = x; d1; d1 = p1(d1))
                  R++;
                for (; 0 < L - R; )
                  S = p1(S), L--;
                for (; 0 < R - L; )
                  x = p1(x), R--;
                for (; L--; ) {
                  if (S === x || x !== null && S === x.alternate) {
                    p1 = S;
                    break t;
                  }
                  S = p1(S), x = p1(x);
                }
                p1 = null;
              }
            else p1 = null;
            _ !== null && v9(
              q,
              B,
              _,
              p1,
              !1
            ), i1 !== null && Z1 !== null && v9(
              q,
              Z1,
              i1,
              p1,
              !0
            );
          }
        }
        e: {
          if (B = E ? q2(E) : window, _ = B.nodeName && B.nodeName.toLowerCase(), _ === "select" || _ === "input" && B.type === "file")
            var _1 = j8;
          else if (z8(B))
            if (N8)
              _1 = A7;
            else {
              _1 = x7;
              var u1 = b7;
            }
          else
            _ = B.nodeName, !_ || _.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? E && r0(E.elementType) && (_1 = j8) : _1 = w7;
          if (_1 && (_1 = _1(e, E))) {
            T8(
              q,
              _1,
              a,
              N
            );
            break e;
          }
          u1 && u1(e, B, E), e === "focusout" && E && B.type === "number" && E.memoizedProps.value != null && u0(B, "number", B.value);
        }
        switch (u1 = E ? q2(E) : window, e) {
          case "focusin":
            (z8(u1) || u1.contentEditable === "true") && (xt = u1, aa = E, v0 = null);
            break;
          case "focusout":
            v0 = aa = xt = null;
            break;
          case "mousedown":
            la = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            la = !1, Q8(q, a, N);
            break;
          case "selectionchange":
            if (L7) break;
          case "keydown":
          case "keyup":
            Q8(q, a, N);
        }
        var x1;
        if (I6)
          e: {
            switch (e) {
              case "compositionstart":
                var D1 = "onCompositionStart";
                break e;
              case "compositionend":
                D1 = "onCompositionEnd";
                break e;
              case "compositionupdate":
                D1 = "onCompositionUpdate";
                break e;
            }
            D1 = void 0;
          }
        else
          bt ? k8(e, a) && (D1 = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (D1 = "onCompositionStart");
        D1 && (D8 && a.locale !== "ko" && (bt || D1 !== "onCompositionStart" ? D1 === "onCompositionEnd" && bt && (x1 = w8()) : (J1 = N, V1 = "value" in J1 ? J1.value : J1.textContent, bt = !0)), u1 = m6(E, D1), 0 < u1.length && (D1 = new L8(
          D1,
          e,
          null,
          a,
          N
        ), q.push({ event: D1, listeners: u1 }), x1 ? D1.data = x1 : (x1 = _8(a), x1 !== null && (D1.data = x1)))), (x1 = h7 ? g7(e, a) : C7(e, a)) && (D1 = m6(E, "onBeforeInput"), 0 < D1.length && (u1 = new L8(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          N
        ), q.push({
          event: u1,
          listeners: D1
        }), u1.data = x1)), us(
          q,
          e,
          E,
          a,
          N
        );
      }
      g9(q, t);
    });
  }
  function Q0(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function m6(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = h1(e, a), n != null && l.unshift(
        Q0(e, n, i)
      ), n = h1(e, t), n != null && l.push(
        Q0(e, n, i)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function ds(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function v9(e, t, a, l, n) {
    for (var i = t._reactName, s = []; a !== null && a !== l; ) {
      var r = a, v = r.alternate, E = r.stateNode;
      if (r = r.tag, v !== null && v === l) break;
      r !== 5 && r !== 26 && r !== 27 || E === null || (v = E, n ? (E = h1(a, i), E != null && s.unshift(
        Q0(a, E, v)
      )) : n || (E = h1(a, i), E != null && s.push(
        Q0(a, E, v)
      ))), a = a.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var ps = /\r\n?/g, ms = /\u0000|\uFFFD/g;
  function y9(e) {
    return (typeof e == "string" ? e : "" + e).replace(ps, `
`).replace(ms, "");
  }
  function b9(e, t) {
    return t = y9(t), y9(e) === t;
  }
  function R1(e, t, a, l, n, i) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || d3(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && d3(e, "" + l);
        break;
      case "className":
        e2(e, "class", l);
        break;
      case "tabIndex":
        e2(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        e2(e, a, l);
        break;
      case "style":
        X3(e, l, i);
        break;
      case "data":
        if (t !== "object") {
          e2(e, "data", l);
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
        l = yt("" + l), e.setAttribute(a, l);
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
          typeof i == "function" && (a === "formAction" ? (t !== "input" && R1(e, t, "name", n.name, n, null), R1(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), R1(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), R1(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (R1(e, t, "encType", n.encType, n, null), R1(e, t, "method", n.method, n, null), R1(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = yt("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = g2);
        break;
      case "onScroll":
        l != null && L1("scroll", e);
        break;
      case "onScrollEnd":
        l != null && L1("scrollend", e);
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
        a = yt("" + l), e.setAttributeNS(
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
        L1("beforetoggle", e), L1("toggle", e), F2(e, "popover", l);
        break;
      case "xlinkActuate":
        m2(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        m2(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        m2(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        m2(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        m2(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        m2(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        m2(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        m2(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        m2(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        F2(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = x4.get(a) || a, F2(e, a, l));
    }
  }
  function B5(e, t, a, l, n, i) {
    switch (a) {
      case "style":
        X3(e, l, i);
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
        typeof l == "string" ? d3(e, l) : (typeof l == "number" || typeof l == "bigint") && d3(e, "" + l);
        break;
      case "onScroll":
        l != null && L1("scroll", e);
        break;
      case "onScrollEnd":
        l != null && L1("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = g2);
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
        if (!C4.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), t = a.slice(2, n ? a.length - 7 : void 0), i = e[re] || null, i = i != null ? i[a] : null, typeof i == "function" && e.removeEventListener(t, i, n), typeof l == "function")) {
              typeof i != "function" && i !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, n);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : F2(e, a, l);
          }
    }
  }
  function ye(e, t, a) {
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
        L1("error", e), L1("load", e);
        var l = !1, n = !1, i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var s = a[i];
            if (s != null)
              switch (i) {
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
                  R1(e, t, i, s, a, null);
              }
          }
        n && R1(e, t, "srcSet", a.srcSet, a, null), l && R1(e, t, "src", a.src, a, null);
        return;
      case "input":
        L1("invalid", e);
        var r = i = s = n = null, v = null, E = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var N = a[l];
            if (N != null)
              switch (l) {
                case "name":
                  n = N;
                  break;
                case "type":
                  s = N;
                  break;
                case "checked":
                  v = N;
                  break;
                case "defaultChecked":
                  E = N;
                  break;
                case "value":
                  i = N;
                  break;
                case "defaultValue":
                  r = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(u(137, t));
                  break;
                default:
                  R1(e, t, l, N, a, null);
              }
          }
        Ct(
          e,
          i,
          r,
          v,
          E,
          s,
          n,
          !1
        );
        return;
      case "select":
        L1("invalid", e), l = s = i = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (r = a[n], r != null))
            switch (n) {
              case "value":
                i = r;
                break;
              case "defaultValue":
                s = r;
                break;
              case "multiple":
                l = r;
              default:
                R1(e, t, n, r, a, null);
            }
        t = i, a = s, e.multiple = !!l, t != null ? h2(e, !!l, t, !1) : a != null && h2(e, !!l, a, !0);
        return;
      case "textarea":
        L1("invalid", e), i = n = l = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (r = a[s], r != null))
            switch (s) {
              case "value":
                l = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                i = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(u(91));
                break;
              default:
                R1(e, t, s, r, a, null);
            }
        V3(e, l, n, i);
        return;
      case "option":
        for (v in a)
          if (a.hasOwnProperty(v) && (l = a[v], l != null))
            switch (v) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                R1(e, t, v, l, a, null);
            }
        return;
      case "dialog":
        L1("beforetoggle", e), L1("toggle", e), L1("cancel", e), L1("close", e);
        break;
      case "iframe":
      case "object":
        L1("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < F0.length; l++)
          L1(F0[l], e);
        break;
      case "image":
        L1("error", e), L1("load", e);
        break;
      case "details":
        L1("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        L1("error", e), L1("load", e);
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
        for (E in a)
          if (a.hasOwnProperty(E) && (l = a[E], l != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                R1(e, t, E, l, a, null);
            }
        return;
      default:
        if (r0(t)) {
          for (N in a)
            a.hasOwnProperty(N) && (l = a[N], l !== void 0 && B5(
              e,
              t,
              N,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (r in a)
      a.hasOwnProperty(r) && (l = a[r], l != null && R1(e, t, r, l, a, null));
  }
  function hs(e, t, a, l) {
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
        var n = null, i = null, s = null, r = null, v = null, E = null, N = null;
        for (_ in a) {
          var q = a[_];
          if (a.hasOwnProperty(_) && q != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = q;
              default:
                l.hasOwnProperty(_) || R1(e, t, _, null, l, q);
            }
        }
        for (var B in l) {
          var _ = l[B];
          if (q = a[B], l.hasOwnProperty(B) && (_ != null || q != null))
            switch (B) {
              case "type":
                i = _;
                break;
              case "name":
                n = _;
                break;
              case "checked":
                E = _;
                break;
              case "defaultChecked":
                N = _;
                break;
              case "value":
                s = _;
                break;
              case "defaultValue":
                r = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(u(137, t));
                break;
              default:
                _ !== q && R1(
                  e,
                  t,
                  B,
                  _,
                  l,
                  q
                );
            }
        }
        c0(
          e,
          s,
          r,
          v,
          E,
          N,
          i,
          n
        );
        return;
      case "select":
        _ = s = r = B = null;
        for (i in a)
          if (v = a[i], a.hasOwnProperty(i) && v != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                _ = v;
              default:
                l.hasOwnProperty(i) || R1(
                  e,
                  t,
                  i,
                  null,
                  l,
                  v
                );
            }
        for (n in l)
          if (i = l[n], v = a[n], l.hasOwnProperty(n) && (i != null || v != null))
            switch (n) {
              case "value":
                B = i;
                break;
              case "defaultValue":
                r = i;
                break;
              case "multiple":
                s = i;
              default:
                i !== v && R1(
                  e,
                  t,
                  n,
                  i,
                  l,
                  v
                );
            }
        t = r, a = s, l = _, B != null ? h2(e, !!a, B, !1) : !!l != !!a && (t != null ? h2(e, !!a, t, !0) : h2(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        _ = B = null;
        for (r in a)
          if (n = a[r], a.hasOwnProperty(r) && n != null && !l.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                R1(e, t, r, null, l, n);
            }
        for (s in l)
          if (n = l[s], i = a[s], l.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                B = n;
                break;
              case "defaultValue":
                _ = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(u(91));
                break;
              default:
                n !== i && R1(e, t, s, n, l, i);
            }
        vt(e, B, _);
        return;
      case "option":
        for (var i1 in a)
          if (B = a[i1], a.hasOwnProperty(i1) && B != null && !l.hasOwnProperty(i1))
            switch (i1) {
              case "selected":
                e.selected = !1;
                break;
              default:
                R1(
                  e,
                  t,
                  i1,
                  null,
                  l,
                  B
                );
            }
        for (v in l)
          if (B = l[v], _ = a[v], l.hasOwnProperty(v) && B !== _ && (B != null || _ != null))
            switch (v) {
              case "selected":
                e.selected = B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                R1(
                  e,
                  t,
                  v,
                  B,
                  l,
                  _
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
        for (var p1 in a)
          B = a[p1], a.hasOwnProperty(p1) && B != null && !l.hasOwnProperty(p1) && R1(e, t, p1, null, l, B);
        for (E in l)
          if (B = l[E], _ = a[E], l.hasOwnProperty(E) && B !== _ && (B != null || _ != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(u(137, t));
                break;
              default:
                R1(
                  e,
                  t,
                  E,
                  B,
                  l,
                  _
                );
            }
        return;
      default:
        if (r0(t)) {
          for (var Z1 in a)
            B = a[Z1], a.hasOwnProperty(Z1) && B !== void 0 && !l.hasOwnProperty(Z1) && B5(
              e,
              t,
              Z1,
              void 0,
              l,
              B
            );
          for (N in l)
            B = l[N], _ = a[N], !l.hasOwnProperty(N) || B === _ || B === void 0 && _ === void 0 || B5(
              e,
              t,
              N,
              B,
              l,
              _
            );
          return;
        }
    }
    for (var S in a)
      B = a[S], a.hasOwnProperty(S) && B != null && !l.hasOwnProperty(S) && R1(e, t, S, null, l, B);
    for (q in l)
      B = l[q], _ = a[q], !l.hasOwnProperty(q) || B === _ || B == null && _ == null || R1(e, t, q, B, l, _);
  }
  function x9(e) {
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
  function gs() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], i = n.transferSize, s = n.initiatorType, r = n.duration;
        if (i && r && x9(s)) {
          for (s = 0, r = n.responseEnd, l += 1; l < a.length; l++) {
            var v = a[l], E = v.startTime;
            if (E > r) break;
            var N = v.transferSize, q = v.initiatorType;
            N && x9(q) && (v = v.responseEnd, s += N * (v < r ? 1 : (r - E) / (v - E)));
          }
          if (--l, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var M5 = null, k5 = null;
  function h6(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function w9(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function A9(e, t) {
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
  function _5(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var z5 = null;
  function Cs() {
    var e = window.event;
    return e && e.type === "popstate" ? e === z5 ? !1 : (z5 = e, !0) : (z5 = null, !1);
  }
  var S9 = typeof setTimeout == "function" ? setTimeout : void 0, vs = typeof clearTimeout == "function" ? clearTimeout : void 0, L9 = typeof Promise == "function" ? Promise : void 0, ys = typeof queueMicrotask == "function" ? queueMicrotask : typeof L9 < "u" ? function(e) {
    return L9.resolve(null).then(e).catch(bs);
  } : S9;
  function bs(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function M3(e) {
    return e === "head";
  }
  function E9(e, t) {
    var a = t, l = 0;
    do {
      var n = a.nextSibling;
      if (e.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), Kt(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          Y0(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, Y0(a);
          for (var i = a.firstChild; i; ) {
            var s = i.nextSibling, r = i.nodeName;
            i[Se] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = s;
          }
        } else
          a === "body" && Y0(e.ownerDocument.body);
      a = n;
    } while (a);
    Kt(t);
  }
  function D9(e, t) {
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
  function T5(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          T5(a), Z2(a);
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
  function xs(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Se])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = u2(e.nextSibling), e === null) break;
    }
    return null;
  }
  function ws(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = u2(e.nextSibling), e === null)) return null;
    return e;
  }
  function B9(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = u2(e.nextSibling), e === null)) return null;
    return e;
  }
  function j5(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function N5(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function As(e, t) {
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
  function u2(e) {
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
  var O5 = null;
  function M9(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return u2(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function k9(e) {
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
  function _9(e, t, a) {
    switch (t = h6(a), e) {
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
  function Y0(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Z2(e);
  }
  var r2 = /* @__PURE__ */ new Map(), z9 = /* @__PURE__ */ new Set();
  function g6(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var l3 = j.d;
  j.d = {
    f: Ss,
    r: Ls,
    D: Es,
    C: Ds,
    L: Bs,
    m: Ms,
    X: _s,
    S: ks,
    M: zs
  };
  function Ss() {
    var e = l3.f(), t = c6();
    return e || t;
  }
  function Ls(e) {
    var t = p2(e);
    t !== null && t.tag === 5 && t.type === "form" ? Kl(t) : l3.r(e);
  }
  var Gt = typeof document > "u" ? null : document;
  function T9(e, t, a) {
    var l = Gt;
    if (l && typeof t == "string" && t) {
      var n = ze(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), z9.has(n) || (z9.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), ye(t, "link", e), w1(t), l.head.appendChild(t)));
    }
  }
  function Es(e) {
    l3.D(e), T9("dns-prefetch", e, null);
  }
  function Ds(e, t) {
    l3.C(e, t), T9("preconnect", e, t);
  }
  function Bs(e, t, a) {
    l3.L(e, t, a);
    var l = Gt;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + ze(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + ze(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + ze(
        a.imageSizes
      ) + '"]')) : n += '[href="' + ze(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = Vt(e);
          break;
        case "script":
          i = Xt(e);
      }
      r2.has(i) || (e = T(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), r2.set(i, e), l.querySelector(n) !== null || t === "style" && l.querySelector(G0(i)) || t === "script" && l.querySelector(V0(i)) || (t = l.createElement("link"), ye(t, "link", e), w1(t), l.head.appendChild(t)));
    }
  }
  function Ms(e, t) {
    l3.m(e, t);
    var a = Gt;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + ze(l) + '"][href="' + ze(e) + '"]', i = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Xt(e);
      }
      if (!r2.has(i) && (e = T({ rel: "modulepreload", href: e }, t), r2.set(i, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(V0(i)))
              return;
        }
        l = a.createElement("link"), ye(l, "link", e), w1(l), a.head.appendChild(l);
      }
    }
  }
  function ks(e, t, a) {
    l3.S(e, t, a);
    var l = Gt;
    if (l && e) {
      var n = H2(l).hoistableStyles, i = Vt(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var r = { loading: 0, preload: null };
        if (s = l.querySelector(
          G0(i)
        ))
          r.loading = 5;
        else {
          e = T(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = r2.get(i)) && U5(e, a);
          var v = s = l.createElement("link");
          w1(v), ye(v, "link", e), v._p = new Promise(function(E, N) {
            v.onload = E, v.onerror = N;
          }), v.addEventListener("load", function() {
            r.loading |= 1;
          }), v.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, C6(s, t, l);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: r
        }, n.set(i, s);
      }
    }
  }
  function _s(e, t) {
    l3.X(e, t);
    var a = Gt;
    if (a && e) {
      var l = H2(a).hoistableScripts, n = Xt(e), i = l.get(n);
      i || (i = a.querySelector(V0(n)), i || (e = T({ src: e, async: !0 }, t), (t = r2.get(n)) && R5(e, t), i = a.createElement("script"), w1(i), ye(i, "link", e), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function zs(e, t) {
    l3.M(e, t);
    var a = Gt;
    if (a && e) {
      var l = H2(a).hoistableScripts, n = Xt(e), i = l.get(n);
      i || (i = a.querySelector(V0(n)), i || (e = T({ src: e, async: !0, type: "module" }, t), (t = r2.get(n)) && R5(e, t), i = a.createElement("script"), w1(i), ye(i, "link", e), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function j9(e, t, a, l) {
    var n = (n = g1.current) ? g6(n) : null;
    if (!n) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Vt(a.href), a = H2(
          n
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Vt(a.href);
          var i = H2(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            G0(e)
          )) && !i._p && (s.instance = i, s.state.loading = 5), r2.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, r2.set(e, a), i || Ts(
            n,
            e,
            a,
            s.state
          ))), t && l === null)
            throw Error(u(528, ""));
          return s;
        }
        if (t && l !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Xt(a), a = H2(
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
  function Vt(e) {
    return 'href="' + ze(e) + '"';
  }
  function G0(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function N9(e) {
    return T({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ts(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), ye(t, "link", a), w1(t), e.head.appendChild(t));
  }
  function Xt(e) {
    return '[src="' + ze(e) + '"]';
  }
  function V0(e) {
    return "script[async]" + e;
  }
  function O9(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + ze(a.href) + '"]'
          );
          if (l)
            return t.instance = l, w1(l), l;
          var n = T({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), w1(l), ye(l, "style", n), C6(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = Vt(a.href);
          var i = e.querySelector(
            G0(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, w1(i), i;
          l = N9(a), (n = r2.get(n)) && U5(l, n), i = (e.ownerDocument || e).createElement("link"), w1(i);
          var s = i;
          return s._p = new Promise(function(r, v) {
            s.onload = r, s.onerror = v;
          }), ye(i, "link", l), t.state.loading |= 4, C6(i, a.precedence, e), t.instance = i;
        case "script":
          return i = Xt(a.src), (n = e.querySelector(
            V0(i)
          )) ? (t.instance = n, w1(n), n) : (l = a, (n = r2.get(i)) && (l = T({}, a), R5(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), w1(n), ye(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, C6(l, a.precedence, e));
    return t.instance;
  }
  function C6(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, i = n, s = 0; s < l.length; s++) {
      var r = l[s];
      if (r.dataset.precedence === t) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function U5(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function R5(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var v6 = null;
  function U9(e, t, a) {
    if (v6 === null) {
      var l = /* @__PURE__ */ new Map(), n = v6 = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = v6, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var i = a[n];
      if (!(i[Se] || i[le] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var r = l.get(s);
        r ? r.push(i) : l.set(s, [i]);
      }
    }
    return l;
  }
  function R9(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function js(e, t, a) {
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
  function Z9(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ns(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = Vt(l.href), i = t.querySelector(
          G0(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = y6.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = i, w1(i);
          return;
        }
        i = t.ownerDocument || t, l = N9(l), (n = r2.get(n)) && U5(l, n), i = i.createElement("link"), w1(i);
        var s = i;
        s._p = new Promise(function(r, v) {
          s.onload = r, s.onerror = v;
        }), ye(i, "link", l), a.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = y6.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Z5 = 0;
  function Os(e, t) {
    return e.stylesheets && e.count === 0 && x6(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && x6(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Z5 === 0 && (Z5 = 62500 * gs());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && x6(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Z5 ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function y6() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) x6(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var b6 = null;
  function x6(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, b6 = /* @__PURE__ */ new Map(), t.forEach(Us, e), b6 = null, y6.call(e));
  }
  function Us(e, t) {
    if (!(t.state.loading & 4)) {
      var a = b6.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), b6.set(e, a);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (a.set(s.dataset.precedence, s), l = s);
        }
        l && a.set(null, l);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = a.get(s) || l, i === l && a.set(null, n), a.set(s, n), this.count++, l = y6.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var X0 = {
    $$typeof: r1,
    Provider: null,
    Consumer: null,
    _currentValue: G,
    _currentValue2: G,
    _threadCount: 0
  };
  function Rs(e, t, a, l, n, i, s, r, v) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = F3(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = F3(0), this.hiddenUpdates = F3(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function q9(e, t, a, l, n, i, s, r, v, E, N, q) {
    return e = new Rs(
      e,
      t,
      a,
      s,
      v,
      E,
      N,
      q,
      r
    ), t = 1, i === !0 && (t |= 24), i = Ge(3, null, null, t), e.current = i, i.stateNode = e, t = va(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, wa(i), e;
  }
  function H9(e) {
    return e ? (e = St, e) : St;
  }
  function F9(e, t, a, l, n, i) {
    n = H9(n), l.context === null ? l.context = n : l.pendingContext = n, l = v3(t), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = y3(e, l, t), a !== null && (Re(a, e, t), L0(a, e, t));
  }
  function Q9(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function q5(e, t) {
    Q9(e, t), (e = e.alternate) && Q9(e, t);
  }
  function Y9(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = W3(e, 67108864);
      t !== null && Re(t, e, 67108864), q5(e, 67108864);
    }
  }
  function G9(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = $e();
      t = Pe(t);
      var a = W3(e, t);
      a !== null && Re(a, e, t), q5(e, t);
    }
  }
  var w6 = !0;
  function Zs(e, t, a, l) {
    var n = z.T;
    z.T = null;
    var i = j.p;
    try {
      j.p = 2, H5(e, t, a, l);
    } finally {
      j.p = i, z.T = n;
    }
  }
  function qs(e, t, a, l) {
    var n = z.T;
    z.T = null;
    var i = j.p;
    try {
      j.p = 8, H5(e, t, a, l);
    } finally {
      j.p = i, z.T = n;
    }
  }
  function H5(e, t, a, l) {
    if (w6) {
      var n = F5(l);
      if (n === null)
        D5(
          e,
          t,
          l,
          A6,
          a
        ), X9(e, l);
      else if (Fs(
        n,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (X9(e, l), t & 4 && -1 < Hs.indexOf(e)) {
        for (; n !== null; ) {
          var i = p2(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = A2(i.pendingLanes);
                  if (s !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var v = 1 << 31 - I1(s);
                      r.entanglements[1] |= v, s &= ~v;
                    }
                    k2(i), (T1 & 6) === 0 && (i6 = xe() + 500, H0(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = W3(i, 2), r !== null && Re(r, i, 2), c6(), q5(i, 2);
            }
          if (i = F5(l), i === null && D5(
            e,
            t,
            l,
            A6,
            a
          ), i === n) break;
          n = i;
        }
        n !== null && l.stopPropagation();
      } else
        D5(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function F5(e) {
    return e = f0(e), Q5(e);
  }
  var A6 = null;
  function Q5(e) {
    if (A6 = null, e = ne(e), e !== null) {
      var t = y(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = b(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = A(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return A6 = e, null;
  }
  function V9(e) {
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
        switch (We()) {
          case gt:
            return 2;
          case o2:
            return 8;
          case we:
          case Ie:
            return 32;
          case c3:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Y5 = !1, k3 = null, _3 = null, z3 = null, K0 = /* @__PURE__ */ new Map(), J0 = /* @__PURE__ */ new Map(), T3 = [], Hs = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function X9(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        k3 = null;
        break;
      case "dragenter":
      case "dragleave":
        _3 = null;
        break;
      case "mouseover":
      case "mouseout":
        z3 = null;
        break;
      case "pointerover":
      case "pointerout":
        K0.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        J0.delete(t.pointerId);
    }
  }
  function $0(e, t, a, l, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = p2(t), t !== null && Y9(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Fs(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return k3 = $0(
          k3,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return _3 = $0(
          _3,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return z3 = $0(
          z3,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return K0.set(
          i,
          $0(
            K0.get(i) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, J0.set(
          i,
          $0(
            J0.get(i) || null,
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
  function K9(e) {
    var t = ne(e.target);
    if (t !== null) {
      var a = y(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = b(a), t !== null) {
            e.blockedOn = t, S2(e.priority, function() {
              G9(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = A(a), t !== null) {
            e.blockedOn = t, S2(e.priority, function() {
              G9(a);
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
  function S6(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = F5(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        o0 = l, a.target.dispatchEvent(l), o0 = null;
      } else
        return t = p2(a), t !== null && Y9(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function J9(e, t, a) {
    S6(e) && a.delete(t);
  }
  function Qs() {
    Y5 = !1, k3 !== null && S6(k3) && (k3 = null), _3 !== null && S6(_3) && (_3 = null), z3 !== null && S6(z3) && (z3 = null), K0.forEach(J9), J0.forEach(J9);
  }
  function L6(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Y5 || (Y5 = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Qs
    )));
  }
  var E6 = null;
  function $9(e) {
    E6 !== e && (E6 = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        E6 === e && (E6 = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (Q5(l || a) === null)
              continue;
            break;
          }
          var i = p2(a);
          i !== null && (e.splice(t, 3), t -= 3, Fa(
            i,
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
  function Kt(e) {
    function t(v) {
      return L6(v, e);
    }
    k3 !== null && L6(k3, e), _3 !== null && L6(_3, e), z3 !== null && L6(z3, e), K0.forEach(t), J0.forEach(t);
    for (var a = 0; a < T3.length; a++) {
      var l = T3[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < T3.length && (a = T3[0], a.blockedOn === null); )
      K9(a), a.blockedOn === null && T3.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], i = a[l + 1], s = n[re] || null;
        if (typeof i == "function")
          s || $9(a);
        else if (s) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[re] || null)
              r = s.formAction;
            else if (Q5(n) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? a[l + 1] = r : (a.splice(l, 3), l -= 3), $9(a);
        }
      }
  }
  function W9() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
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
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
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
  function G5(e) {
    this._internalRoot = e;
  }
  D6.prototype.render = G5.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var a = t.current, l = $e();
    F9(a, l, e, t, null, null);
  }, D6.prototype.unmount = G5.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      F9(e.current, 2, null, e, null, null), c6(), t[Fe] = null;
    }
  };
  function D6(e) {
    this._internalRoot = e;
  }
  D6.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ke();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < T3.length && t !== 0 && t < T3[a].priority; a++) ;
      T3.splice(a, 0, e), a === 0 && K9(e);
    }
  };
  var I9 = f.version;
  if (I9 !== "19.2.0")
    throw Error(
      u(
        527,
        I9,
        "19.2.0"
      )
    );
  j.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = C(t), e = e !== null ? M(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ys = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var B6 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!B6.isDisabled && B6.supportsFiber)
      try {
        G1 = B6.inject(
          Ys
        ), Ae = B6;
      } catch {
      }
  }
  return I0.createRoot = function(e, t) {
    if (!p(e)) throw Error(u(299));
    var a = !1, l = "", n = nn, i = sn, s = cn;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = q9(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      i,
      s,
      W9
    ), e[Fe] = t.current, E5(e), new G5(t);
  }, I0.hydrateRoot = function(e, t, a) {
    if (!p(e)) throw Error(u(299));
    var l = !1, n = "", i = nn, s = sn, r = cn, v = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (s = a.onCaughtError), a.onRecoverableError !== void 0 && (r = a.onRecoverableError), a.formState !== void 0 && (v = a.formState)), t = q9(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      n,
      v,
      i,
      s,
      r,
      W9
    ), t.context = H9(null), a = t.current, l = $e(), l = Pe(l), n = v3(l), n.callback = null, y3(a, n, l), a = l, t.current.lanes = a, d2(t, a), k2(t), e[Fe] = t.current, E5(e), new D6(t);
  }, I0.version = "19.2.0", I0;
}
var ui;
function tc() {
  if (ui) return K5.exports;
  ui = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), K5.exports = ec(), K5.exports;
}
var ac = tc();
const Wt = { v: "vehicle", m: "map", s: "media" }, lc = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, Ei = {}, Di = {}, o8 = [0, 637, 1283, 1920], nc = [0, 628, 1274, 1920], Bi = (c) => lc[c] ?? c, ri = (c, f, m, u) => ({ x: c, y: 0, width: f, height: 980, opacity: m, radius: u });
for (const c of Object.keys(Wt)) for (const f of Object.keys(Wt)) for (const m of Object.keys(Wt)) {
  if (c === m && c !== f) continue;
  const u = c + f + m, p = Bi(u), y = c === m, b = {};
  for (const [Y, U] of Object.entries(Wt)) {
    const $ = u.indexOf(Y), n1 = u.split(Y).length - 1;
    b[U] = $ < 0 ? ri(Y === "m" ? -646 : 1938, 628, 0, y ? 0 : 24) : ri($ * 646, nc[n1], 1, y ? 0 : 24);
  }
  const A = b.vehicle, g = +(A.opacity === 1 && A.width === 628), C = +(p === "single"), M = +(p === "map");
  let T = o8[1];
  y ? T = p === "map" ? 1920 : 0 : c === f && (T = o8[2]), Ei[p] = u, Di[p] = {
    panes: b,
    split: { position: T, second: f !== m && c !== f ? 1283 : 1920 },
    weights: { single: C, dual: 1 - g - C - M, triple: g, map: M },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: A.width }
  };
}
const De = Object.freeze(Di);
function Mi(c, f = "main") {
  const m = Ei[c], u = [...new Set(m)], [p, y, b] = u;
  let A, g, C;
  if (b)
    A = u, f === "second" ? (C = 2, g = [b + b + b, y + b + b, m, p + y + y]) : (C = 1, g = [y + y + b, m, p + p + y, p + p + p]);
  else if (f === "left" || f === "right" || !y) {
    const T = f === "left" || f === "main" && De[c].split.position === 0, Y = y ? Object.keys(Wt).find((U) => !u.includes(U)) : p === "m" ? T ? "s" : "v" : "m";
    C = T ? 0 : 3, A = T ? [Y, ...u] : [...u, Y], T ? g = [m, Y + p + (y ?? p), Y + Y + p, Y.repeat(3)] : g = [Y.repeat(3), (y ?? p) + Y + Y, p + (y ?? p) + Y, m];
  } else
    C = m[0] === m[1] ? 2 : 1, A = u, g = [y + y + y, p + y + y, p + p + y, p + p + p];
  return { frames: g.map((T, Y) => {
    const U = Bi(T), $ = De[U], n1 = { ...$.panes };
    for (const X of A) {
      if (T.includes(X)) continue;
      const H = Wt[X], K = A.indexOf(X) < A.indexOf(T[0]);
      n1[H] = { ...n1[H], x: K ? -646 : 1938 };
    }
    return { mode: U, position: o8[Y], layout: { ...$, panes: n1 } };
  }), start: C, fromThreePanes: u.length === 3 };
}
function ic(c, f, m = 0, u = c.frames[c.start].position) {
  const p = (A) => c.frames.reduce((g, C) => Math.abs(A - C.position) < Math.abs(A - g.position) ? C : g), y = p(f), b = Math.abs(f - y.position) < 96 ? y : p(f + Math.max(-240, Math.min(240, m * 0.16)));
  return c.fromThreePanes && b === c.frames[c.start] && u - f >= 64 ? c.frames[c.start - 1] : b;
}
const N3 = (c) => JSON.parse(JSON.stringify(c)), $t = (c) => Math.max(0, Math.min(1, c));
function ki(c, f, m = []) {
  for (const [u, p] of Object.entries(c))
    typeof p == "number" ? f([...m, u], p) : ki(p, f, [...m, u]);
}
function Ee(c, f) {
  return f.reduce((m, u) => m[u], c);
}
function b2(c, f, m) {
  const u = f.slice(0, -1).reduce((p, y) => p[y], c);
  u[f[f.length - 1]] = m;
}
function oi(c, f) {
  const m = f <= 637 ? 0 : f <= 1283 ? 1 : 2, u = c.frames[m], p = c.frames[m + 1];
  return { from: u.layout, to: p.layout, t: $t((f - u.position) / (p.position - u.position)) };
}
function v8(c, f, m, u, p = 13) {
  const y = c - m, b = f + p * y, A = Math.exp(-p * u);
  return {
    position: m + (y + b * u) * A,
    velocity: (f - p * b * u) * A
  };
}
function sc({
  onFrame: c = () => {
  },
  initialMode: f = "single",
  reducedMotion: m = !1,
  continuous: u = !1,
  frequency: p = 12,
  requestFrame: y = (g) => requestAnimationFrame(g),
  cancelFrame: b = (g) => cancelAnimationFrame(g),
  now: A = () => performance.now()
} = {}) {
  if (!De[f]) throw new RangeError(`Unknown HMI layout: ${f}`);
  let g = f, C = De[g], M = N3(De[g]);
  const T = N3(M), Y = [];
  ki(T, (F) => {
    Y.push(F), b2(T, F, 0);
  });
  let U = null, $ = null, n1 = !1, X = !1, H = !0, K = !1, r1 = A(), v1 = 0, W = null;
  function y1() {
    const F = N3(M);
    for (const l1 of Object.values(F.panes))
      l1.opacity = $t(l1.opacity), l1.width = Math.max(1, l1.width), l1.radius = Math.max(0, l1.radius);
    F.split.position = Math.max(0, Math.min(1920, F.split.position));
    for (const l1 of Object.keys(F.weights)) F.weights[l1] = $t(F.weights[l1]);
    const k = Object.values(F.weights).reduce((l1, f1) => l1 + f1, 0) || 1;
    for (const l1 of Object.keys(F.weights)) F.weights[l1] /= k;
    F.camera.topWeight = $t(F.camera.topWeight);
    const J = $t((F.camera.topWeight - 0.28) / 0.72);
    return F.camera.topWeight = J * J * (3 - 2 * J), F.camera.homeWeight = 1 - F.camera.topWeight, { ...F, mode: g, settled: H, time: r1, delta: v1, dragging: !!W, grab: W && { handle: W.handle, position: W.previous } };
  }
  function P() {
    !n1 && !X && U === null && (!H && !W || u || K) && (U = y(O));
  }
  function O(F) {
    if (U = null, n1 || X) return;
    if (K = !1, r1 = F, v1 = $ === null ? 0 : Math.max(0, Math.min(64, F - $)), $ = F, W) {
      c(y1()), P();
      return;
    }
    const k = C;
    let J = 0, l1 = 0;
    for (const f1 of Y) {
      const A1 = m ? { position: Ee(k, f1), velocity: 0 } : v8(Ee(M, f1), Ee(T, f1), Ee(k, f1), v1 / 1e3, p);
      b2(M, f1, A1.position), b2(T, f1, A1.velocity), J = Math.max(J, Math.abs(A1.position - Ee(k, f1))), l1 = Math.max(l1, Math.abs(A1.velocity));
    }
    H = J < 0.18 && l1 < 2, H && (C = De[g], M = N3(C), Y.forEach((f1) => b2(T, f1, 0))), c(y1()), P();
  }
  const s1 = {
    setMode(F, k = De[F]) {
      if (!n1) {
        if (!De[F]) throw new RangeError(`Unknown HMI layout: ${F}`);
        F === g && !W && H || (W = null, g = F, C = k, H = !1, U === null && ($ = A()), m && (C = De[g], M = N3(C), Y.forEach((J) => b2(T, J, 0)), H = !0), c(y1()), P());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(F, k = A(), J = "main", l1) {
      if (n1 || W || !Number.isFinite(F)) return !1;
      const f1 = Mi(g, J);
      let A1 = f1.frames[f1.start].position;
      J === "main" && (A1 = M.split.position), J === "second" && (A1 = M.split.second), A1 = Math.max(0, Math.min(1920, l1 ?? A1));
      const { from: z, to: j, t: G } = oi(f1, A1), t1 = N3(z);
      for (const a1 of Y) b2(t1, a1, Ee(z, a1) + (Ee(j, a1) - Ee(z, a1)) * G);
      W = { pointerX: F, base: A1, previous: A1, timestamp: k, velocity: 0, handle: J, track: f1, startMode: g, start: N3(M), pathStart: t1 };
      for (const a1 of Object.keys(M.panes))
        M.panes[a1].opacity === 0 && t1.panes[a1].opacity === 0 && (W.start.panes[a1] = { ...t1.panes[a1] });
      return Y.forEach((a1) => b2(T, a1, 0)), H = !1, U !== null && b(U), U = null, $ = k, c(y1()), P(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(F, k = A()) {
      if (!W || n1 || !Number.isFinite(F)) return;
      const J = Math.max(0, Math.min(1920, W.base + F - W.pointerX));
      if (J === W.previous) return;
      const l1 = Math.max(1, k - W.timestamp), f1 = (J - W.previous) / l1 * 1e3, A1 = 1 - Math.exp(-l1 / 40);
      W.velocity += (f1 - W.velocity) * A1, W.velocity = Math.max(-4500, Math.min(4500, W.velocity));
      const { from: z, to: j, t: G } = oi(W.track, J), t1 = J >= W.base ? 1920 - W.base : W.base, a1 = 1 - $t(Math.abs(J - W.base) / Math.max(1, t1));
      for (const h of Y) {
        const D = Ee(z, h), V = D + (Ee(j, h) - D) * G + (Ee(W.start, h) - Ee(W.pathStart, h)) * a1, e1 = Ee(M, h);
        b2(M, h, V);
        const m1 = J - W.previous, g1 = Math.abs(m1) > 1e-3 ? (V - e1) / m1 : 0;
        b2(T, h, g1 * W.velocity);
      }
      if (W.handle === "main" || W.handle === "second") {
        const h = W.handle === "main" ? "position" : "second";
        M.split[h] = J, T.split[h] = W.velocity;
      }
      W.previous = J, W.timestamp = k, r1 = k, v1 = l1, m ? c(y1()) : (K = !0, P());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: F = !1 } = {}) {
      if (!W || n1) return g;
      const k = Math.max(0, A() - W.timestamp), J = W.velocity * Math.exp(-k / 80), l1 = F ? W.track.frames[W.track.start] : ic(W.track, W.previous, J, W.base), f1 = l1.mode, A1 = Math.exp(-k / 80);
      for (const z of Y) {
        const j = Ee(l1.layout, z) - Ee(M, z), G = Math.sign(j), t1 = Ee(T, z) * A1 * G, a1 = Math.min(Math.max(0, t1), p * Math.abs(j));
        b2(T, z, G * a1);
      }
      return $ = A(), W = null, s1.setMode(f1, l1.layout), f1;
    },
    getSnapshot: y1,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      n1 || (K = !0, P());
    },
    setReducedMotion(F) {
      n1 || (m = !!F, m && !H && !W && (C = De[g], M = N3(C), Y.forEach((k) => b2(T, k, 0)), H = !0, c(y1())), P());
    },
    setContinuous(F) {
      u = !!F, P();
    },
    pause() {
      X = !0, U !== null && b(U), U = null, $ = null;
    },
    resume() {
      n1 || (X = !1, $ = A(), P());
    },
    dispose() {
      n1 = !0, W = null, U !== null && b(U), U = null;
    }
  };
  return c(y1()), P(), s1;
}
const cc = 1080, I5 = (c) => Math.max(0, Math.min(1, c));
function uc({
  onFrame: c = () => {
  },
  reducedMotion: f = !1,
  requestFrame: m = (b) => requestAnimationFrame(b),
  cancelFrame: u = (b) => cancelAnimationFrame(b),
  now: p = () => performance.now(),
  initialOpen: y = !1
} = {}) {
  let b = y ? 1 : 0, A = b, g = 0, C = !1, M = !0, T = !1, Y = !1, U = null, $ = p(), n1 = 0, X = b, H = A, K = 0, r1 = 0;
  const v1 = () => ({ progress: I5(b), target: A, dragging: C, settled: M }), W = () => c(v1()), y1 = () => {
    U !== null && u(U), U = null;
  }, P = () => {
    !T && !Y && !C && !M && U === null && (U = m(O));
  };
  function O(F) {
    if (U = null, T || Y || C) return;
    const k = v8(b, g, A, Math.min(64, Math.max(0, F - $)) / 1e3, 17);
    $ = F, b = I5(k.position), g = k.velocity, (b === 0 && g < 0 || b === 1 && g > 0) && (g = 0), M = Math.abs(b - A) < 15e-5 && Math.abs(g) < 2e-3, M && (b = A, g = 0), W(), P();
  }
  function s1(F, k = !1) {
    A = F, C = !1, k || (g = 0), M = f || Math.abs(b - A) < 15e-5 && Math.abs(g) < 2e-3, M && (b = A, g = 0), $ = p(), W(), P();
  }
  return {
    getSnapshot: v1,
    setOpen(F) {
      T || s1(F ? 1 : 0, !0);
    },
    begin(F, k = p()) {
      T || (y1(), C = !0, M = !1, n1 = K = F, r1 = k, X = b, H = A, g = 0, W());
    },
    move(F, k = p()) {
      if (!C || T) return;
      const J = I5(X + (F - n1) / cc);
      if (J === b) return;
      const l1 = Math.max(1, k - r1), f1 = (J - b) / (l1 / 1e3);
      g += (f1 - g) * (1 - Math.exp(-l1 / 40)), b = J, K = F, r1 = k, W();
    },
    release(F = p()) {
      if (!C || T) return A === 1;
      g *= Math.exp(-Math.max(0, F - r1) / 80), g = Math.max(-3, Math.min(3, g));
      const k = Math.abs(K - n1), J = b + g * 0.18, l1 = k <= 24 ? H : Math.abs(g) > 0.65 ? +(g > 0) : +(J > (H ? 0.65 : 0.35));
      return s1(l1, !0), l1 === 1;
    },
    cancel() {
      C && !T && s1(H);
    },
    setReducedMotion(F) {
      f = !!F, f && !C && s1(A);
    },
    pause() {
      Y = !0, y1();
    },
    resume() {
      Y = !1, $ = p(), P();
    },
    dispose() {
      T = !0, y1();
    }
  };
}
const rc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, oc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, fc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, dc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>23457955-75C9-55AB-AE4B-7803681FC95B</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, pc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>F016533D-638E-5FE8-8E3B-969778BE20B9</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, mc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, hc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, gc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Cc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, vc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, yc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, bc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, xc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, wc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4F5FD3D2-75E1-52E9-B901-FE4E880AAEDC</title>
    <g id="weather-asset-air" stroke="none" fill="none" fill-rule="nonzero">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M23.9620911,11.9389764 C23.1504002,11.9389764 22.4923977,11.2810642 22.4923977,10.4694883 C22.4923977,9.65791223 23.1504002,9 23.9620911,9 C24.773782,9 25.4317845,9.65791223 25.4317845,10.4694883 C25.4317845,11.2810642 24.773782,11.9389764 23.9620911,11.9389764 Z M23.9620911,18.5516735 C22.9474788,18.5516735 22.1249735,17.7292827 22.1249735,16.7148129 C22.1249735,15.7003436 22.9474788,14.8779529 23.9620911,14.8779529 C24.9767034,14.8779529 25.7992087,15.7003436 25.7992087,16.7148129 C25.7992087,17.7292827 24.9767034,18.5516735 23.9620911,18.5516735 Z M23.9620911,25.8991148 C22.7445575,25.8991148 21.7575505,24.9122458 21.7575505,23.6948825 C21.7575505,22.4775181 22.7445575,21.4906502 23.9620911,21.4906502 C25.1796247,21.4906502 26.1666318,22.4775181 26.1666318,23.6948825 C26.1666318,24.9122458 25.1796247,25.8991148 23.9620911,25.8991148 Z M23.9620911,32.5118116 C22.9474788,32.5118116 22.1249735,31.6894224 22.1249735,30.6749521 C22.1249735,29.6604817 22.9474788,28.8380904 23.9620911,28.8380904 C24.9767034,28.8380904 25.7992087,29.6604817 25.7992087,30.6749521 C25.7992087,31.6894224 24.9767034,32.5118116 23.9620911,32.5118116 Z M23.9620911,38.389765 C23.1504002,38.389765 22.4923977,37.7318524 22.4923977,36.9202761 C22.4923977,36.1086998 23.1504002,35.4507872 23.9620911,35.4507872 C24.773782,35.4507872 25.4317845,36.1086998 25.4317845,36.9202761 C25.4317845,37.7318524 24.773782,38.389765 23.9620911,38.389765 Z M17.3484692,14.143209 C16.5367798,14.143209 15.8787752,13.4852965 15.8787752,12.6737206 C15.8787752,11.8621448 16.5367798,11.2042323 17.3484692,11.2042323 C18.1601586,11.2042323 18.8181626,11.8621448 18.8181626,12.6737206 C18.8181626,13.4852965 18.1601586,14.143209 17.3484692,14.143209 Z M17.3484692,21.4906502 C16.3338575,21.4906502 15.5113516,20.6682589 15.5113516,19.6537896 C15.5113516,18.6393203 16.3338575,17.8169291 17.3484692,17.8169291 C18.3630804,17.8169291 19.1855868,18.6393203 19.1855868,19.6537896 C19.1855868,20.6682589 18.3630804,21.4906502 17.3484692,21.4906502 Z M17.3484692,28.8380904 C16.3338575,28.8380904 15.5113516,28.0157012 15.5113516,27.0012309 C15.5113516,25.9867606 16.3338575,25.1643703 17.3484692,25.1643703 C18.3630804,25.1643703 19.1855868,25.9867606 19.1855868,27.0012309 C19.1855868,28.0157012 18.3630804,28.8380904 17.3484692,28.8380904 Z M17.3484692,36.1855327 C16.5367798,36.1855327 15.8787752,35.5276201 15.8787752,34.7160438 C15.8787752,33.9044675 16.5367798,33.2465549 17.3484692,33.2465549 C18.1601586,33.2465549 18.8181626,33.9044675 18.8181626,34.7160438 C18.8181626,35.5276201 18.1601586,36.1855327 17.3484692,36.1855327 Z M30.5757141,14.143209 C29.7640221,14.143209 29.1060197,13.4852965 29.1060197,12.6737206 C29.1060197,11.8621448 29.7640221,11.2042323 30.5757141,11.2042323 C31.387404,11.2042323 32.0454064,11.8621448 32.0454064,12.6737206 C32.0454064,13.4852965 31.387404,14.143209 30.5757141,14.143209 Z M30.5757141,21.4906502 C29.5611019,21.4906502 28.7385955,20.6682589 28.7385955,19.6537896 C28.7385955,18.6393203 29.5611019,17.8169291 30.5757141,17.8169291 C31.5903264,17.8169291 32.4128306,18.6393203 32.4128306,19.6537896 C32.4128306,20.6682589 31.5903264,21.4906502 30.5757141,21.4906502 Z M30.5757141,28.8380904 C29.5611019,28.8380904 28.7385955,28.0157012 28.7385955,27.0012309 C28.7385955,25.9867606 29.5611019,25.1643703 30.5757141,25.1643703 C31.5903264,25.1643703 32.4128306,25.9867606 32.4128306,27.0012309 C32.4128306,28.0157012 31.5903264,28.8380904 30.5757141,28.8380904 Z M30.5757141,36.1855327 C29.7640221,36.1855327 29.1060197,35.5276201 29.1060197,34.7160438 C29.1060197,33.9044675 29.7640221,33.2465549 30.5757141,33.2465549 C31.387404,33.2465549 32.0454064,33.9044675 32.0454064,34.7160438 C32.0454064,35.5276201 31.387404,36.1855327 30.5757141,36.1855327 Z M36.4544877,17.0821852 C35.6428001,17.0821852 34.9847954,16.4242726 34.9847954,15.6126968 C34.9847954,14.801121 35.6428001,14.143209 36.4544877,14.143209 C37.2661775,14.143209 37.9241822,14.801121 37.9241822,15.6126968 C37.9241822,16.4242726 37.2661775,17.0821852 36.4544877,17.0821852 Z M36.4544877,25.1643703 C35.6428001,25.1643703 34.9847954,24.5064588 34.9847954,23.6948825 C34.9847954,22.8833051 35.6428001,22.2253936 36.4544877,22.2253936 C37.2661775,22.2253936 37.9241822,22.8833051 37.9241822,23.6948825 C37.9241822,24.5064588 37.2661775,25.1643703 36.4544877,25.1643703 Z M36.4544877,33.2465549 C35.6428001,33.2465549 34.9847954,32.5886423 34.9847954,31.7770682 C34.9847954,30.9654897 35.6428001,30.3075793 36.4544877,30.3075793 C37.2661775,30.3075793 37.9241822,30.9654897 37.9241822,31.7770682 C37.9241822,32.5886423 37.2661775,33.2465549 36.4544877,33.2465549 Z M11.4696938,17.0821852 C10.6580043,17.0821852 10,16.4242726 10,15.6126968 C10,14.801121 10.6580043,14.143209 11.4696938,14.143209 C12.2813833,14.143209 12.9393876,14.801121 12.9393876,15.6126968 C12.9393876,16.4242726 12.2813833,17.0821852 11.4696938,17.0821852 Z M11.4696938,25.1643703 C10.6580043,25.1643703 10,24.5064588 10,23.6948825 C10,22.8833051 10.6580043,22.2253936 11.4696938,22.2253936 C12.2813833,22.2253936 12.9393876,22.8833051 12.9393876,23.6948825 C12.9393876,24.5064588 12.2813833,25.1643703 11.4696938,25.1643703 Z M11.4696938,33.2465549 C10.6580043,33.2465549 10,32.5886423 10,31.7770682 C10,30.9654897 10.6580043,30.3075793 11.4696938,30.3075793 C12.2813833,30.3075793 12.9393876,30.9654897 12.9393876,31.7770682 C12.9393876,32.5886423 12.2813833,33.2465549 11.4696938,33.2465549 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Ac = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532FBFD7-17EE-5F41-B419-E6DCC39D9748</title>
    <g id="weather-asset-car-wash" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/洗车指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M18.5448251,11.5694012 C18.5448251,10.8936673 17.9329773,10.0372002 16.7092815,9 C15.4855862,10.0372002 14.8737385,10.8936673 14.8737385,11.5694012 C14.8737385,12.5830019 15.6955396,13.4046875 16.7092815,13.4046875 C17.7230245,13.4046875 18.5448251,12.5830019 18.5448251,11.5694012 Z M25.519889,11.5694012 C25.519889,10.8936673 24.9080415,10.0372002 23.6843465,9 C22.4606508,10.0372002 21.8488029,10.8936673 21.8488029,11.5694012 C21.8488029,12.5830019 22.6706035,13.4046875 23.6843465,13.4046875 C24.6980895,13.4046875 25.519889,12.5830019 25.519889,11.5694012 Z M32.494954,11.5694012 C32.494954,10.8936673 31.8831065,10.0372002 30.6594115,9 C29.435715,10.0372002 28.8238668,10.8936673 28.8238668,11.5694012 C28.8238668,12.5830019 29.6456685,13.4046875 30.6594115,13.4046875 C31.6731545,13.4046875 32.494954,12.5830019 32.494954,11.5694012 Z M25.9154511,34.6940134 L27.9705435,37.262516 C28.5583957,37.9972285 29.3228317,38.3645848 30.2638515,38.3645848 L33.9633893,38.3645848 C35.9213016,38.3645848 36.9002577,37.3857649 36.9002577,35.428125 L36.9002577,26.6996542 C37.0592557,26.6471786 37.2180824,26.5937317 37.3767375,26.5393137 C37.9701479,26.3357775 38.368693,25.7777905 38.368693,25.1505267 C38.368693,24.3396458 37.7112515,23.6822974 36.9002577,23.6822974 C36.7381343,23.6822974 36.5771309,23.7091406 36.4237778,23.7617403 C36.2918706,23.8069838 36.1598387,23.8515045 36.0276821,23.8953025 L33.7073161,17.3218488 C33.1310172,15.6892275 31.9770843,14.8729169 30.2455172,14.8729169 L17.1231752,14.8729169 C15.39161,14.8729169 14.2376772,15.6892275 13.6613768,17.3218488 L11.3410111,23.8952992 C11.208888,23.8515119 11.0768563,23.8069908 10.9449162,23.7617359 C10.7915641,23.7091368 10.6305589,23.6822924 10.4684346,23.6822924 C9.65744054,23.6822924 9,24.3396397 9,25.1505212 C9,25.7777856 9.3985458,26.3357698 9.99195309,26.5393065 C10.1506211,26.5937294 10.3094482,26.6471766 10.4684346,26.6996481 L10.4684346,35.428125 C10.4684346,37.3857649 11.447391,38.3645848 13.4053037,38.3645848 L17.1048426,38.3645848 C18.0458632,38.3645848 18.8102992,37.9972285 19.3981506,37.262516 L21.4532441,34.6940134 L25.9154511,34.6940134 Z M30.9378768,18.2991608 L33.2031627,24.7165774 C30.096403,25.4952832 26.9234646,25.8846362 23.6843476,25.8846362 C20.4452247,25.8846362 17.2722853,25.4952825 14.1655296,24.7165752 L16.4308157,18.2991608 C16.546076,17.9726369 16.7768626,17.809375 17.1231752,17.809375 L30.2455172,17.809375 C30.5918314,17.809375 30.8226179,17.9726369 30.9378768,18.2991608 Z M23.6843476,28.8210938 C20.186267,28.8210938 16.759919,28.3985565 13.4053037,27.5534819 L13.4053037,35.428125 L17.1048426,35.428125 L19.1599349,32.8596201 C19.7477864,32.1249105 20.5122227,31.7575558 21.4532441,31.7575558 L25.91545,31.7575558 C26.8564692,31.7575558 27.6209055,32.1249105 28.2087592,32.8596201 L30.2638515,35.428125 L33.9633893,35.428125 L33.9633893,27.5534819 C30.608767,28.3985572 27.1824198,28.8210938 23.6843476,28.8210938 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Sc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EDC8F7DA-9A03-5A5C-9200-A4DAF7482098</title>
    <g id="weather-asset-clothing" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/穿衣指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M24.2216245,13.0470871 C25.4350342,13.0470871 26.5003618,12.6500529 27.4176073,11.8559845 C28.5142673,10.906597 29.6548748,10.7537485 30.8394298,11.397439 L37.9735003,15.2741122 C39.1260254,15.9003978 39.6007233,16.8614055 39.3975941,18.1571353 L38.7606191,22.2203907 C38.5218395,23.743586 37.6318127,24.529026 36.0905386,24.5767108 L34.8561119,24.6149027 L34.8568008,32.6742173 C34.8569014,33.8302987 34.4480459,34.8169676 33.6302343,35.634224 C32.8124253,36.4514789 31.8253984,36.8597472 30.6691538,36.8590298 L17.768876,36.8509886 C16.6136493,36.8502703 15.6277464,36.4413886 14.8111672,35.6243437 C13.9945876,34.8072988 13.5863469,33.8212447 13.5864453,32.6661815 L13.5871327,24.6033751 L12.3527114,24.5651843 C10.8114411,24.5175006 9.92141401,23.7320609 9.68263024,22.2088653 L9.04565345,18.1456083 C8.84252784,16.849876 9.31722637,15.8888682 10.469749,15.2625848 L17.5957272,11.3903084 C18.7819859,10.7456922 19.923702,10.8995408 21.0208756,11.8518541 C21.9389001,12.6486761 23.0058164,13.0470871 24.2216245,13.0470871 Z M24.2216245,15.8367224 C22.3111048,15.8367224 20.6345248,15.2106351 19.1918843,13.9584605 C19.0688332,13.8516575 18.9808727,13.8126207 18.9280028,13.8413501 L11.8020243,17.7136268 L12.4390017,21.7768833 L16.3773898,21.8987307 L16.3764707,32.6664188 C16.3763918,33.5957972 16.8411062,34.0607764 17.7706139,34.0613563 L30.6708933,34.0693941 C31.0563082,34.0696349 31.3853174,33.9335455 31.6579209,33.6611255 C31.9305244,33.3887073 32.0668092,33.059817 32.0667755,32.6744546 L32.0658553,21.9102594 L36.0042453,21.7884109 L36.6412208,17.7251539 L29.5071541,13.8484804 C29.4544245,13.8198277 29.3666637,13.8586523 29.2438717,13.9649541 C27.8024607,15.2127997 26.1283783,15.8367224 24.2216245,15.8367224 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Lc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532D06BC-44A2-5FE8-A1D7-D175E2347CE7</title>
    <g id="weather-asset-cold" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/感冒指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M14,29.5552072 L14,19.2776036 C14,13.6014395 18.6020827,9 24.2790404,9 C29.9559983,9 34.5580808,13.6014395 34.5580808,19.2776036 L34.5580808,29.5552072 C34.5580808,35.231371 29.9559983,39.8328098 24.2790404,39.8328098 C18.6020827,39.8328098 14,35.231371 14,29.5552072 Z M31.6212124,19.2776036 L31.6212124,22.9481827 L16.9368689,22.9481827 L16.9368689,19.2776036 C16.9368689,17.250402 17.653693,15.5200775 19.087341,14.0866299 C20.5209891,12.6531822 22.2515556,11.9364581 24.2790404,11.9364581 C26.3065249,11.9364581 28.0370913,12.653182 29.4707398,14.0866299 C30.9043882,15.5200782 31.6212124,17.2504028 31.6212124,19.2776036 Z M25.0118247,15.3000266 C25.0118247,15.8415202 24.6209222,16.291726 24.1058773,16.3839233 L24.1061504,16.3855701 C22.8460375,16.5943192 21.8209949,17.5100312 21.4701246,18.7343801 C21.36697,19.2355708 20.9232117,19.6124342 20.3914188,19.6124342 C19.7831725,19.6124342 19.2900926,19.1194236 19.2900926,18.5112623 C19.2900926,18.4141258 19.3026711,18.3199266 19.3262894,18.2302053 L19.3245091,18.2297318 C19.3328743,18.1982785 19.3415146,18.1669121 19.350428,18.1356394 C19.6241361,17.1749732 20.1468094,16.3278995 20.8422527,15.6636325 C20.8743392,15.6329858 20.9068003,15.6027184 20.9396308,15.5728414 L20.9431495,15.5696425 L20.9464133,15.5666792 C21.6941971,14.8884323 22.6282498,14.4154227 23.6604163,14.2277351 C23.7402459,14.2088448 23.8239142,14.1988547 23.9104987,14.1988547 C24.5187445,14.1988547 25.0118247,14.6918654 25.0118247,15.3000266 Z M16.9368689,29.5552072 C16.9368689,31.5824081 17.653693,33.3127325 19.087341,34.7461804 C20.5209898,36.1796283 22.2515563,36.8963522 24.2790404,36.8963522 C26.3065249,36.8963522 28.0370913,36.1796283 29.4707398,34.7461804 C30.9043882,33.3127325 31.6212124,31.5824081 31.6212124,29.5552072 L31.6212124,25.8846408 L16.9368689,25.8846408 L16.9368689,29.5552072 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Ec = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14E2F1AA-77B0-5C1D-ACDC-1BD8E97F7674</title>
    <g id="weather-asset-daily" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/15天天气" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M16.3694521,15.8947369 L16.3694521,17.3684212 C16.3694521,18.1823144 17.029335,18.842105 17.8433421,18.842105 C18.6573492,18.842105 19.3172332,18.1823144 19.3172332,17.3684212 L19.3172332,15.8947369 L28.1605752,15.8947369 L28.1605752,17.3684212 C28.1605752,18.1823144 28.8204566,18.842105 29.6344663,18.842105 C30.4484716,18.842105 31.1083552,18.1823144 31.1083552,17.3684212 L31.1083552,15.8947369 L34.0561373,15.8947369 C35.0387299,15.8947369 35.5300262,16.385965 35.5300262,17.3684212 L35.5300262,20.3157899 L11.9477807,20.3157899 L11.9477807,17.3684212 C11.9477807,16.385965 12.4390775,15.8947369 13.421671,15.8947369 L16.3694521,15.8947369 Z M16.3694521,12.9473684 L13.421671,12.9473684 C12.2006603,12.9473684 11.1584625,13.3790005 10.2950775,14.2422648 C9.4316925,15.1055292 9,16.1475813 9,17.3684212 L9,33.5789475 C9,34.7997865 9.4316925,35.8418374 10.2950775,36.7051002 C11.1584634,37.5683667 12.2006612,38 13.421671,38 L34.0561373,38 C35.2771442,38 36.3193409,37.5683667 37.1827275,36.7051002 C38.0461147,35.8418389 38.4778084,34.799788 38.4778084,33.5789475 L38.4778084,17.3684212 C38.4778084,16.1475817 38.0461147,15.1055296 37.1827275,14.2422648 C36.3193409,13.3790005 35.2771442,12.9473684 34.0561373,12.9473684 L31.1083552,12.9473684 L31.1083552,11.4736842 C31.1083552,10.6597908 30.4484716,10 29.6344663,10 C28.8204566,10 28.1605752,10.6597908 28.1605752,11.4736842 L28.1605752,12.9473684 L19.3172332,12.9473684 L19.3172332,11.4736842 C19.3172332,10.6597908 18.6573492,10 17.8433421,10 C17.029335,10 16.3694521,10.6597908 16.3694521,11.4736842 L16.3694521,12.9473684 Z M11.9477807,23.2631575 L11.9477807,33.5789475 C11.9477807,34.5614041 12.4390775,35.0526324 13.421671,35.0526324 L34.0561373,35.0526324 C35.0387299,35.0526324 35.5300262,34.5614041 35.5300262,33.5789475 L35.5300262,23.2631575 L11.9477807,23.2631575 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Dc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Bc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E870B9A-AA6F-5494-9A64-8EF947164A0E</title>
    <g id="weather-asset-exercise" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/运动指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M35.1249141,14.4437492 C34.7999981,14.0412047 34.4523866,13.6541769 34.0829749,13.2848183 C31.2122902,10.4145333 27.2811871,8.8605917 23.2344541,9.00984184 C23.1176569,9.01369866 23.0016652,9.00437053 22.8847788,9.01109755 C19.2678273,9.20340063 15.8618645,10.7202987 13.2969863,13.2848183 C10.7321082,15.8493385 9.21499779,19.2548243 9.02410311,22.8640935 C8.99414126,23.3846758 8.99225743,23.9040022 9.01764427,24.4200086 C9.17005501,27.516859 10.3051965,30.4934329 12.2550491,32.908974 C12.579965,33.3115167 12.9275765,33.6985445 13.2969863,34.0679045 C16.054194,36.8247263 19.7931465,38.3645852 23.6598385,38.3645852 L23.6626199,38.3645852 L23.6641469,38.3645852 C23.6884559,38.3645852 23.7129461,38.3625227 23.7372568,38.3624346 C23.989869,38.3612685 24.2425716,38.3559757 24.4951838,38.3416247 C28.1121347,38.1493215 31.5180997,36.6324231 34.0829749,34.0679045 C36.6478562,31.5033837 38.164963,28.0978957 38.355858,24.4886243 C38.3858212,23.968042 38.3877078,23.4487161 38.3623173,22.9327103 C38.2099053,19.8358593 37.0746756,16.8592871 35.1249141,14.4437492 Z M24.673429,11.9746644 C24.8304153,11.9876698 24.9866841,12.0059671 25.1426841,12.0251616 C25.3531327,12.051083 25.5625977,12.0816686 25.7708061,12.1188915 C25.9288673,12.1472345 26.0862121,12.1787169 26.2427496,12.2134281 C26.4461139,12.2584548 26.6476824,12.3097592 26.8480874,12.3655487 C27.0034569,12.4087809 27.1583793,12.4531795 27.3116883,12.5026901 C27.5096687,12.5666416 27.7046899,12.6384864 27.8989037,12.7128427 C28.0486229,12.7701565 28.1985228,12.8266634 28.3458196,12.890077 C28.539496,12.973492 28.7289549,13.0664145 28.9180559,13.1602339 C29.0588934,13.2301052 29.2009898,13.2971963 29.339046,13.3727184 C29.5320043,13.4783771 29.7188619,13.5950687 29.9059887,13.7115807 C30.0319375,13.789973 30.1604864,13.8637908 30.2835635,13.9470264 C30.4864762,14.0843468 30.6810518,14.234674 30.8756231,14.3849108 C30.9746587,14.4613299 31.0778199,14.5315595 31.1746138,14.6113873 C31.4614921,14.8479983 31.7393154,15.0975261 32.0046644,15.3628396 C32.2818571,15.640172 32.5406566,15.9321246 32.7866345,16.2329576 C32.8636006,16.3271359 32.9325871,16.4267848 33.0064129,16.5230261 C33.1691409,16.7350617 33.3280083,16.9494296 33.4753073,17.1712419 C33.5538892,17.2896377 33.6263751,17.4114416 33.7005604,17.5323487 C33.8291055,17.7421417 33.9525438,17.9544466 34.0674578,18.1714149 C34.1360847,18.3009319 34.2018377,18.4318844 34.2655285,18.5638246 C34.3723698,18.785278 34.4709561,19.0102292 34.5637125,19.2377809 C34.6166373,19.3676586 34.6704635,19.4969962 34.718723,19.6286661 C34.8102234,19.8786431 34.889526,20.1327446 34.9638898,20.3885512 C34.9967225,20.501565 35.0345795,20.6129645 35.0640933,20.7270542 C35.1583773,21.0920183 35.2382108,21.4612864 35.2970618,21.8350396 C35.2979588,21.8407805 35.2995717,21.8464306 35.3004665,21.8521716 C35.3560868,22.2093306 35.3886486,22.5707969 35.4110743,22.9335163 C32.5780643,22.7566411 29.8784495,21.5518776 27.8466051,19.5203168 C25.8161962,17.490193 24.6118015,14.7932855 24.4335547,11.9628244 C24.5133931,11.9677578 24.5937695,11.9681162 24.673429,11.9746644 Z M22.0330193,35.3055843 C21.8328842,35.2773309 21.6354423,35.2378682 21.4373716,35.19939 C21.2192942,35.1570543 21.0006805,35.1168709 20.7858338,35.0623381 C20.6014884,35.0154255 20.4208202,34.9562298 20.239075,34.9005298 C20.0567924,34.8446486 19.87442,34.7894898 19.6951863,34.7248213 C19.5154163,34.6600619 19.3389647,34.5871412 19.1626016,34.5135923 C18.9837281,34.4388756 18.8061988,34.3613822 18.6310929,34.2778732 C18.464867,34.1987667 18.3004363,34.1158881 18.1379781,34.0289748 C17.9542599,33.9304931 17.7741303,33.8253703 17.5956147,33.7170255 C17.4501119,33.6288557 17.3042496,33.5414932 17.1624247,33.4468673 C16.9604052,33.3118757 16.7651153,33.166124 16.5710809,33.0183099 C16.4608316,32.934356 16.3473537,32.8554262 16.2398858,32.7674376 C15.9412541,32.522662 15.650965,32.2655097 15.3752981,31.9898809 C15.0978372,31.7123674 14.8389452,31.4201461 14.5928815,31.1191369 C14.5165414,31.0257652 14.4483648,30.9271905 14.3750745,30.8317586 C14.2118989,30.6190953 14.052402,30.4038294 13.9046559,30.1813905 C13.8261629,30.063172 13.7536802,29.9415492 13.679673,29.8207325 C13.550855,29.6104885 13.4270602,29.3976441 13.3119671,29.1802276 C13.2437906,29.0513376 13.1783051,28.9212815 13.1149727,28.7901523 C13.0078632,28.5681588 12.9090073,28.3425788 12.8160718,28.1144881 C12.7632346,27.9848819 12.7094111,27.8556324 12.6612388,27.7242323 C12.5694696,27.4733595 12.4899002,27.2182697 12.4153542,26.9615689 C12.3828806,26.8497185 12.3452936,26.7394851 12.3161391,26.6266519 C12.2216788,26.2612385 12.1417505,25.8916108 12.0829034,25.5174987 C12.0820064,25.511848 12.0803916,25.5062871 12.0794944,25.5005473 C12.0238767,25.1433877 11.9914031,24.7819209 11.9689767,24.419202 C14.8019864,24.5960783 17.5015125,25.8008423 19.5333575,27.8324026 C21.5659184,29.8646814 22.7711219,32.5650004 22.9473935,35.3988678 C22.640508,35.3802107 22.3357782,35.3481011 22.0330193,35.3055843 Z M32.0046644,31.9898809 C30.3219562,33.6711881 28.1841714,34.7785452 25.8714546,35.2110492 C25.6500617,31.6689581 24.1515194,28.2938762 21.6116686,25.7543801 C19.0714603,23.2145266 15.7016485,21.7015759 12.1549376,21.4890013 C12.5871413,19.1814548 13.6942948,17.0447745 15.3752981,15.3628396 C17.0580058,13.681533 19.1958837,12.5741762 21.5085068,12.1416736 C21.7299031,15.6837635 23.2284431,19.0588432 25.7682934,21.5983377 C28.308771,24.138461 31.6848631,25.6288096 35.2277162,25.8499937 C34.7974855,28.1628334 33.688986,30.3046271 32.0046644,31.9898809 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Mc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>5C4308C0-431E-51E5-824A-67A140953705</title>
    <g id="weather-asset-hourly" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/24小时" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M38.3967371,23.6963125 C38.3967371,31.8128628 31.8160544,38.392625 23.6983686,38.392625 C15.5806836,38.392625 9,31.8128628 9,23.6963125 C9,15.579763 15.5806836,9 23.6983686,9 C31.8160544,9 38.3967371,15.579763 38.3967371,23.6963125 Z M35.4570621,23.6963125 C35.4570621,17.2030727 30.1925157,11.9392624 23.6983686,11.9392624 C17.2042203,11.9392624 11.9396736,17.2030727 11.9396736,23.6963125 C11.9396736,30.1895512 17.2042203,35.4533612 23.6983686,35.4533612 C30.1925157,35.4533612 35.4570621,30.1895512 35.4570621,23.6963125 Z M22.228531,16.3481563 L22.228531,23.676208 C22.2233267,24.0589925 22.3667824,24.4434216 22.6588993,24.7354975 L27.8555579,29.9314304 C28.4295648,30.5053559 29.3602151,30.5053559 29.934222,29.9314304 C30.5082278,29.3575037 30.5082278,28.4269836 29.934222,27.8530548 L25.168205,23.0877077 L25.168205,16.3481563 C25.168205,15.5365014 24.5101363,14.8785249 23.6983686,14.8785249 C22.8865987,14.8785249 22.228531,15.5365014 22.228531,16.3481563 Z" id="形状"></path>
        </g>
    </g>
</svg>`, kc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C0FCF94A-447F-52F4-BA8C-00CEA6F9744F</title>
    <g id="weather-asset-lifestyle" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/生活指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.8558474,19.5604939 C38.5225483,20.0272199 38.684592,20.9459781 38.2177742,21.6125694 C37.7738045,22.2465346 36.9209277,22.4240848 36.265009,22.0384002 L36.265009,25.4771785 C36.265009,26.2907322 35.605402,26.9502448 34.7917378,26.9502448 C33.9780713,26.9502448 33.3184643,26.2907322 33.3184643,25.4771785 L33.3184643,19.9812041 L23.7429725,13.2773125 L14.1659198,19.9828341 L14.1659198,35.0538675 L19.3230938,35.0538675 C20.13676,35.0538675 20.7963659,35.7133822 20.7963659,36.5269326 C20.7963659,37.3404852 20.13676,38 19.3230938,38 L14.1659198,38 C12.5385877,38 11.2193742,36.6576725 11.2193742,35.0305695 L11.2193742,22.0401811 C10.5634534,22.425827 9.71059508,22.2482724 9.26662914,21.6143095 C8.79982871,20.9477419 8.96182921,20.0290195 9.62847161,19.5622597 L22.7607033,10.3675273 C23.0700861,10.0946162 23.4771436,9.96823335 23.8773858,10.0067893 C24.1805024,10.033537 24.4738601,10.1535257 24.7113193,10.3586212 L37.8558474,19.5604939 Z M35.7970475,32.4486983 C36.0959808,32.1700733 36.2657294,31.7798149 36.2657294,31.371198 C36.2657294,30.5576465 35.6061224,29.8981328 34.792456,29.8981328 C34.4195979,29.8981328 34.0606026,30.0394886 33.7874048,30.2941296 L30.8451683,33.0365094 L28.6691184,30.9930647 C28.1062159,30.4644665 27.2306178,30.4601567 26.6625386,30.98319 L24.2182035,33.2337084 C23.9152692,33.5126251 23.7429117,33.9055826 23.7429117,34.3173327 C23.7429117,35.1308853 24.4025187,35.7904001 25.2161841,35.7904001 C25.5859339,35.7904001 25.9421668,35.6513831 26.2141646,35.4009548 L27.6506177,34.0784009 L29.8328079,36.1276148 C30.3982407,36.6585883 31.2785934,36.6602279 31.8459975,36.1313656 L35.7970475,32.4486983 Z" id="形状"></path>
        </g>
    </g>
</svg>`, _c = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, zc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC5445E3-3AB3-50A2-BFEE-C7D4BFD101FA</title>
    <g id="weather-asset-pm" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M15.529436,12.8368603 C15.529436,13.8513304 14.7069307,14.6737206 13.6923185,14.6737206 C12.6777062,14.6737206 11.8552014,13.8513304 11.8552014,12.8368603 C11.8552014,11.8223906 12.6777062,11 13.6923185,11 C14.7069307,11 15.529436,11.8223906 15.529436,12.8368603 Z M29.4915272,13.2042323 C29.4915272,14.4215966 28.5045212,15.4084645 27.2869865,15.4084645 C26.0694518,15.4084645 25.0824459,14.4215966 25.0824459,13.2042323 C25.0824459,11.9868681 26.0694518,11 27.2869865,11 C28.5045212,11 29.4915272,11.9868681 29.4915272,13.2042323 Z M36.1051491,20.9190452 C36.1051491,22.3393037 34.9536426,23.4906502 33.5331843,23.4906502 C32.1127282,23.4906502 30.9612216,22.3393037 30.9612216,20.9190452 C30.9612216,19.4987875 32.1127282,18.3474413 33.5331843,18.3474413 C34.9536426,18.3474413 36.1051491,19.4987875 36.1051491,20.9190452 Z M24.3475986,20.9190452 C24.3475986,21.9335155 23.5250922,22.7559058 22.510481,22.7559058 C21.495871,22.7559058 20.6733646,21.9335155 20.6733646,20.9190452 C20.6733646,19.9045748 21.495871,19.0821852 22.510481,19.0821852 C23.5250922,19.0821852 24.3475986,19.9045748 24.3475986,20.9190452 Z M16.2642827,22.7559058 C16.2642827,23.9732691 15.2772767,24.960138 14.0597421,24.960138 C12.8422075,24.960138 11.8552014,23.9732691 11.8552014,22.7559058 C11.8552014,21.5385419 12.8422075,20.5516735 14.0597421,20.5516735 C15.2772767,20.5516735 16.2642827,21.5385419 16.2642827,22.7559058 Z M30.2263733,27.1643703 C30.2263733,28.3817336 29.2393674,29.3686037 28.0218327,29.3686037 C26.8043001,29.3686037 25.817292,28.3817336 25.817292,27.1643703 C25.817292,25.947007 26.8043001,24.960138 28.0218327,24.960138 C29.2393674,24.960138 30.2263733,25.947007 30.2263733,27.1643703 Z M24.6232555,32.6739635 C19.4550946,30.0564237 14.480735,30.2163125 9.70017672,33.1536298 C9.26508216,33.4209756 9,33.8950012 9,34.4056183 C9,35.2171923 9.65800367,35.875105 10.4696938,35.875105 C10.7413692,35.875105 11.0077492,35.7998304 11.239211,35.6576079 C15.085904,33.2939868 19.1045084,33.1733826 23.2950241,35.2957953 C29.7575035,38.5688722 34.9022088,38.1478955 38.72914,34.032865 L38.7309796,34.0308911 C38.9842869,33.7589186 39.1250898,33.4010493 39.1250898,33.029407 C39.1250898,32.217834 38.4670851,31.5599202 37.6553953,31.5599202 C37.2469138,31.5599202 36.8568897,31.7299062 36.5788255,32.02909 C33.7561412,35.0661657 29.7709512,35.2811235 24.6232555,32.6739635 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Tc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, jc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>75168435-CE4E-5820-AB53-6D22A93FAC14</title>
    <g id="weather-asset-search" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, Nc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC4202AB-B0B1-5668-8206-239865F17FD5</title>
    <g id="weather-asset-sunrise" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日出" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.9634498,16.0167364 L21.3138288,17.6649161 C21.0382124,17.9402927 20.6645174,18.0949802 20.2748787,18.0949802 C19.4631106,18.0949802 18.8050426,17.4370036 18.8050426,16.6253488 C18.8050426,16.2353919 18.9600486,15.861422 19.235929,15.5857815 L23.3620067,11.4633075 C23.6398158,11.1676732 24.0274845,11 24.4331969,11 C24.8230484,11 25.1969318,11.1548574 25.4725847,11.4305011 L29.6294664,15.5872505 C29.9050818,15.8628553 30.0599162,16.2366375 30.0599162,16.6263805 C30.0599162,17.4380354 29.4018475,18.0960119 28.5900787,18.0960119 C28.2002284,18.0960119 27.8263449,17.9411546 27.550691,17.6655105 L25.9031237,16.0179957 L25.9031237,19.8219139 C25.9031237,20.6335687 25.245055,21.2915447 24.4332862,21.2915447 C23.6215185,21.2915447 22.9634498,20.6335687 22.9634498,19.8219139 L22.9634498,16.0167364 Z M12.3701793,22.1346463 L14.448842,24.2130185 C15.0228489,24.7869451 15.9534978,24.7869451 16.5275052,24.2130185 C17.1015121,23.639093 17.1015121,22.7085729 16.5275052,22.1346463 L14.448842,20.0562737 C13.8748351,19.4823475 12.944186,19.4823475 12.3701793,20.0562737 C11.796172,20.6302009 11.796172,21.560719 12.3701793,22.1346463 Z M33.6828118,24.2130185 L35.7614771,22.1346463 C36.335484,21.560719 36.335484,20.6302009 35.7614771,20.0562737 C35.187469,19.4823475 34.2568198,19.4823475 33.6828118,20.0562737 L31.6041488,22.1346463 C31.0301419,22.7085729 31.0301419,23.639093 31.6041488,24.2130185 C32.1781568,24.7869451 33.1088049,24.7869451 33.6828118,24.2130185 Z M31.4439623,32.8525133 C31.6683204,32.1391984 31.7824716,31.3958225 31.7824716,30.6480665 C31.7824716,26.5897902 28.4921303,23.2999091 24.4332862,23.2999091 C20.3744444,23.2999091 17.0841025,26.5897902 17.0841025,30.6480665 C17.0841025,31.3958225 17.1982536,32.1391984 17.4226115,32.8525133 L20.6145389,32.8525133 C20.2275239,32.1822755 20.0237759,31.4219882 20.0237759,30.6480665 C20.0237759,28.2130996 21.9979809,26.2391719 24.4332862,26.2391719 C26.8685938,26.2391719 28.8427966,28.2130996 28.8427966,30.6480665 C28.8427966,31.4219882 28.6390507,32.1822755 28.2520346,32.8525133 L31.4439623,32.8525133 Z M13.4095103,28.4436186 L10.4698369,28.4436186 C9.65806843,28.4436186 9,29.1015964 9,29.9132494 C9,30.7249058 9.65806843,31.3828813 10.4698369,31.3828813 L13.4095103,31.3828813 C14.2212787,31.3828813 14.8793473,30.7249058 14.8793473,29.9132494 C14.8793473,29.1015964 14.2212787,28.4436186 13.4095103,28.4436186 Z M38.3967371,28.4436186 L35.4570621,28.4436186 C34.6452955,28.4436186 33.9872268,29.1015964 33.9872268,29.9132494 C33.9872268,30.7249058 34.6452955,31.3828813 35.4570621,31.3828813 L38.3967371,31.3828813 C39.2085037,31.3828813 39.8665724,30.7249058 39.8665724,29.9132494 C39.8665724,29.1015964 39.2085037,28.4436186 38.3967371,28.4436186 Z M39.8665724,35.7917749 C39.8665724,34.9801196 39.2085037,34.322143 38.3967371,34.322143 L10.4698369,34.322143 C9.65806843,34.322143 9,34.9801196 9,35.7917749 C9,36.603429 9.65806843,37.2614068 10.4698369,37.2614068 L38.3967371,37.2614068 C39.2085037,37.2614068 39.8665724,36.603429 39.8665724,35.7917749 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Oc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4DC70388-4A3B-5838-9246-6D2002F5C17E</title>
    <g id="weather-asset-sunset" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日落" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M25.9031237,16.9842355 L27.5493461,15.3380662 C27.8249989,15.0624226 28.1988824,14.9075649 28.5887327,14.9075649 C29.4005015,14.9075649 30.0585702,15.5655414 30.0585702,16.3771962 C30.0585702,16.7669393 29.9037358,17.140722 29.6281204,17.4163262 L25.5388155,21.5055025 C25.259753,21.8230133 24.8574712,22.0050116 24.4347226,22.0050116 C24.2059958,22.0050116 23.980424,21.9516398 23.7759561,21.84914 C23.6176558,21.7702177 23.4749034,21.6633713 23.3545657,21.533742 L19.2386182,17.4179271 C18.9628388,17.1421563 18.808003,16.7683741 18.808003,16.3786316 C18.808003,15.5669767 19.466071,14.9090003 20.2778397,14.9090003 C20.6676923,14.9090003 21.0415757,15.0638575 21.3172264,15.3395011 L22.9634498,16.9856714 L22.9634498,12.4696313 C22.9634498,11.6579764 23.6215185,11 24.4332862,11 C25.245055,11 25.9031237,11.6579764 25.9031237,12.4696313 L25.9031237,16.9842355 Z M12.4962691,22.8653366 L14.5749318,24.9437078 C15.1489387,25.5176344 16.0795876,25.5176344 16.6535951,24.9437078 C17.227602,24.3697812 17.227602,23.4392621 16.6535951,22.8653366 L14.5749318,20.7869627 C14.0009249,20.2130367 13.0702757,20.2130367 12.4962691,20.7869627 C11.9222619,21.3608899 11.9222619,22.2914089 12.4962691,22.8653366 Z M36.3703048,22.8653366 L34.2916395,24.9437078 C33.7176337,25.5176344 32.7869845,25.5176344 32.2129787,24.9437078 C31.6389718,24.3697812 31.6389718,23.4392621 32.2129787,22.8653366 L34.2916395,20.7869627 C34.8656498,20.2130367 35.7962968,20.2130367 36.3703048,20.7869627 C36.9443117,21.3608899 36.9443117,22.2914089 36.3703048,22.8653366 Z M31.4439623,33.5832014 C31.6683204,32.8698865 31.7824716,32.1265129 31.7824716,31.3787546 C31.7824716,27.3204794 28.4921303,24.0305995 24.4332862,24.0305995 C20.3744444,24.0305995 17.0841025,27.3204794 17.0841025,31.3787546 C17.0841025,32.1265129 17.1982536,32.8698865 17.4226115,33.5832014 L20.6145389,33.5832014 C20.2275239,32.9129647 20.0237759,32.1526786 20.0237759,31.3787546 C20.0237759,28.94379 21.9979809,26.9698611 24.4332862,26.9698611 C26.8685938,26.9698611 28.8427966,28.94379 28.8427966,31.3787546 C28.8427966,32.1526786 28.6390507,32.9129647 28.2520346,33.5832014 L31.4439623,33.5832014 Z M10.4698369,29.1743078 L13.4095103,29.1743078 C14.2212787,29.1743078 14.8793473,29.8322845 14.8793473,30.6439398 C14.8793473,31.4555939 14.2212787,32.1135706 13.4095103,32.1135706 L10.4698369,32.1135706 C9.65806843,32.1135706 9,31.4555939 9,30.6439398 C9,29.8322845 9.65806843,29.1743078 10.4698369,29.1743078 Z M35.4570621,29.1743078 L38.3967371,29.1743078 C39.2085037,29.1743078 39.8665724,29.8322845 39.8665724,30.6439398 C39.8665724,31.4555939 39.2085037,32.1135706 38.3967371,32.1135706 L35.4570621,32.1135706 C34.6452955,32.1135706 33.9872268,31.4555939 33.9872268,30.6439398 C33.9872268,29.8322845 34.6452955,29.1743078 35.4570621,29.1743078 Z M38.3967371,35.0528333 C39.2085037,35.0528333 39.8665724,35.7108099 39.8665724,36.5224641 C39.8665724,37.3341172 39.2085037,37.9920949 38.3967371,37.9920949 L10.4698369,37.9920949 C9.65806843,37.9920949 9,37.3341172 9,36.5224641 C9,35.7108099 9.65806843,35.0528333 10.4698369,35.0528333 L38.3967371,35.0528333 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Uc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1733px" height="80px" viewBox="0 0 1733 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>76E8495A-9CFD-5B86-B2A4-BC511EE2832E</title>
    <g id="weather-asset-temperature-curve" stroke="none" fill="none" fill-opacity="0.159999996" fill-rule="evenodd">
        <path d="M1702.05444,67.2629555 C1717.87443,71.4467145 1727.46807,73.8408221 1730.83537,74.4452784 C1730.94387,74.4645092 1731.05322,74.4741246 1731.16343,74.4741246 C1731.22368,74.4741246 1731.28371,74.4712098 1731.34353,74.4653802 C1731.40335,74.4595506 1731.46271,74.4508313 1731.52162,74.4392223 C1731.5807,74.4276181 1731.63902,74.4131821 1731.69658,74.3959143 C1731.75413,74.3786513 1731.81061,74.3586375 1731.86602,74.3358731 C1731.92174,74.3131171 1731.97614,74.287719 1732.02923,74.259679 C1732.08219,74.2316383 1732.13362,74.2010942 1732.18352,74.1680468 C1732.23355,74.1350079 1732.28185,74.0996202 1732.32845,74.0618839 C1732.37492,74.0241518 1732.4194,73.9842554 1732.4619,73.9421947 C1732.50451,73.9001388 1732.54489,73.8561197 1732.58304,73.8101373 C1732.62112,73.7641597 1732.65688,73.7164428 1732.69031,73.6669867 C1732.72374,73.6175348 1732.75466,73.5665792 1732.78307,73.5141199 C1732.81136,73.4616702 1732.83698,73.4079663 1732.85994,73.3530082 C1732.88302,73.2980597 1732.90329,73.242127 1732.92074,73.1852101 C1732.93819,73.1282932 1732.95279,73.0706651 1732.96455,73.0123259 C1732.97637,72.9539952 1733,72.8952328 1733,72.8360386 L1733,72.6580266 L1733,72.5003035 C1733,72.4478351 1732.98139,72.3956624 1732.97226,72.3437856 C1732.96302,72.2919087 1732.95151,72.240526 1732.93773,72.1896373 C1732.92402,72.1387492 1732.90807,72.0885447 1732.88988,72.0390238 C1732.8717,71.9895029 1732.8514,71.9408572 1732.82899,71.8930868 C1732.80658,71.8453169 1732.78215,71.7986 1732.7557,71.7529361 C1732.72906,71.7072727 1732.70059,71.6628355 1732.67029,71.6196244 C1732.63973,71.5764139 1732.60744,71.5345914 1732.57339,71.494157 C1732.53917,71.4537227 1732.50329,71.4148311 1732.46575,71.3774823 C1732.42816,71.3401335 1732.38903,71.3044664 1732.34838,71.270481 C1732.30766,71.2364951 1732.26551,71.2043226 1732.22191,71.1739635 C1732.17832,71.1436044 1732.13356,71.1151714 1732.08764,71.0886644 C1732.0416,71.0621581 1731.99448,71.037677 1731.94629,71.0152214 C1731.89811,70.9927663 1731.84906,70.9724244 1731.79916,70.9541956 C1731.74914,70.9359675 1731.69841,70.9199148 1731.64698,70.9060377 C1731.59567,70.8921696 1731.54381,70.8805307 1731.4914,70.8711208 C1728.22292,70.2841679 1718.727,67.9115826 1703.00362,63.7533649 C1676.05525,56.6265766 1654.09019,51.1114513 1637.10846,47.2079889 C1607.05747,40.3004006 1580.27698,35.2767099 1556.76698,32.136917 C1521.1533,27.704899 1479.9456,28.393408 1433.1439,34.2024439 C1405.48343,37.6356718 1364.90131,44.7927253 1311.39751,55.6736043 C1273.25982,63.4295321 1245.52809,68.6103894 1228.20232,71.2161762 C1199.75593,75.494497 1176.11552,77.1078619 1157.28109,76.056271 C1157.26731,76.0554996 1157.25357,76.0545735 1157.23985,76.0534927 C1131.94978,74.0687319 1107.00322,69.9729208 1082.40018,63.7660592 C1067.67311,60.0507232 1047.15769,53.7845249 1020.85392,44.9674644 C989.822917,34.5658186 965.628822,27.5044931 948.27164,23.7834878 C919.463494,17.6076296 889.363167,14.8605075 857.970658,15.5421215 C845.505299,15.4707758 830.12376,16.2174593 811.82604,17.7821719 C800.621453,18.7403217 782.389337,20.599838 757.12969,23.3607207 C710.350556,28.4736879 673.310797,31.8859118 646.010411,33.5973924 C599.262223,36.5280704 554.501761,36.9691038 511.729026,34.9204927 C498.064631,34.4188873 482.578799,33.0661331 465.27153,30.8622299 C454.602505,29.5036399 437.575528,27.0033067 414.1906,23.3612302 C375.435223,17.3252908 343.789747,12.9017011 319.254171,10.0904612 C277.188902,5.27070142 233.502846,2.00213999 188.196004,0.284776931 C142.008339,-1.31090217 79.7960603,3.79917205 1.55916604,15.6149996 L1.55922144,15.6153584 C1.50550836,15.6234695 1.45226422,15.6339177 1.399489,15.6467032 C1.34671379,15.6594886 1.29461499,15.674561 1.2431926,15.6919203 C1.19177024,15.7092784 1.14122646,15.7288552 1.09156126,15.7506509 C1.04189605,15.7724454 0.993304692,15.7963733 0.945787172,15.8224347 C0.898269738,15.8484954 0.852012914,15.8765857 0.807016699,15.9067056 C0.762020546,15.9368267 0.718461906,15.9688594 0.676340779,16.0028035 C0.634219774,16.0367471 0.593701904,16.0724693 0.554787169,16.1099701 C0.515872496,16.1474709 0.478713905,16.1866025 0.443311397,16.2273651 C0.407909011,16.2681264 0.374401941,16.3103591 0.342790186,16.354063 C0.311178493,16.3977664 0.281586407,16.4427689 0.254013931,16.4890704 C0.226441515,16.5353701 0.200997051,16.582787 0.177680539,16.6313209 C0.154364149,16.6798543 0.13326743,16.7293146 0.114390382,16.779702 C0.0955134573,16.8300863 0.0789303812,16.8811996 0.0646411541,16.933042 C0.0503519882,16.9848843 0.0384128482,17.0372504 0.0288237339,17.0901402 C0.0192347421,17.14303 0,17.1962356 0,17.249757 L0,17.410638 L0,17.5886473 C0,17.6478403 0.0235533121,17.7066042 0.0352874911,17.7649392 C0.0470215477,17.8232766 0.0616184153,17.880904 0.079078094,17.9378215 C0.0965377726,17.9947396 0.116776227,18.0506742 0.139793456,18.1056251 C0.162810625,18.160579 0.188495746,18.2142835 0.216848819,18.2667386 C0.24520177,18.3191943 0.276086166,18.3701496 0.309502006,18.4196045 C0.342917724,18.46906 0.378703949,18.5167771 0.41686068,18.562756 C0.455017472,18.6087348 0.495360995,18.6527527 0.537891248,18.6948098 C0.580421502,18.7368693 0.624933677,18.7767657 0.671427776,18.814499 C0.717921874,18.8522322 0.766174076,18.8876211 0.816184381,18.9206655 C0.866194563,18.9537105 0.917722069,18.9842522 0.9707669,19.0122904 C1.02381167,19.0403287 1.07811828,19.0657285 1.13368673,19.0884899 C1.18925511,19.111252 1.24581775,19.1312657 1.30337466,19.1485312 C1.36093161,19.1657966 1.41920565,19.1802314 1.47819678,19.1918355 C1.53718788,19.2034397 1.59661203,19.2121569 1.65646925,19.2179871 C1.71632646,19.2238179 1.77632848,19.2267333 1.83647531,19.2267333 C1.92942596,19.2267333 2.02184392,19.2197948 2.11372919,19.2059176 L2.11378459,19.2062764 C80.1242926,7.4246392 142.104798,2.3275565 188.055301,3.91502827 C233.267822,5.62881521 276.859838,8.89021812 318.831348,13.699237 C343.317201,16.504781 374.913101,20.9216736 413.619048,26.9499149 C437.038007,30.59729 454.099106,33.102451 464.802345,34.4653981 C482.22015,36.6833758 497.803142,38.0446284 511.551321,38.5491558 C554.460839,40.6043171 599.358005,40.1622764 646.242818,37.2230338 C673.600384,35.5079687 710.697208,32.0908401 757.53329,26.9716479 C782.764019,24.2139265 800.967098,22.3572375 812.142528,21.4015811 C830.34036,19.8454131 845.617766,19.1032608 857.974745,19.1751241 C857.991827,19.1752234 858.008889,19.1750866 858.025928,19.1747136 C889.138044,18.4973598 918.960524,21.2171009 947.493369,27.333937 C964.714503,31.0257904 988.774876,38.0505098 1019.67449,48.4080949 C1046.06753,57.2550738 1066.67338,63.5477878 1081.49205,67.2862371 C1106.31146,73.5476832 1131.47768,77.6783649 1156.99069,79.6782822 C1157.00446,79.6793582 1157.01824,79.6802843 1157.03201,79.6810605 C1176.12771,80.751591 1200.03522,79.1271693 1228.75456,74.8077954 C1246.14322,72.1925527 1273.93752,67.0006386 1312.13748,59.2320531 C1365.54772,48.3701924 1406.03568,41.2285331 1433.60136,37.8070753 C1480.0976,32.0359452 1520.9889,31.3459697 1556.27526,35.7371489 C1579.67113,38.8617024 1606.33831,43.8648434 1636.27683,50.746572 C1653.21852,54.6408183 1675.14439,60.1462795 1702.05444,67.2629555 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)"></path>
    </g>
</svg>`, Rc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9A0B8A72-6C93-5474-BA13-05861FCF6C7B</title>
    <g id="weather-asset-traffic" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/交通指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.2159112,22.7458337 C22.2159112,21.9349533 22.8733516,21.2776049 23.6843465,21.2776049 C24.4953392,21.2776049 25.1527807,21.9349533 25.1527807,22.7458337 L25.1527807,26.4164063 C25.1527807,27.2272866 24.4953392,27.8846362 23.6843465,27.8846362 C22.8733516,27.8846362 22.2159112,27.2272866 22.2159112,26.4164063 L22.2159112,22.7458337 Z M22.2159112,32.2893237 C22.2159112,31.4784433 22.8733516,30.8210938 23.6843465,30.8210938 C24.4953392,30.8210938 25.1527807,31.4784433 25.1527807,32.2893237 L25.1527807,35.9598973 C25.1527807,36.7707755 24.4953392,37.428125 23.6843465,37.428125 C22.8733516,37.428125 22.2159112,36.7707755 22.2159112,35.9598973 L22.2159112,32.2893237 Z M22.2159112,13.2023438 C22.2159112,12.3914632 22.8733516,11.7341146 23.6843465,11.7341146 C24.4953392,11.7341146 25.1527807,12.3914632 25.1527807,13.2023438 L25.1527807,16.8729169 C25.1527807,17.6837972 24.4953392,18.3411462 23.6843465,18.3411462 C22.8733516,18.3411462 22.2159112,17.6837972 22.2159112,16.8729169 L22.2159112,13.2023438 Z M32.494954,12.4682292 C32.494954,12.5286631 32.4986847,12.5890389 32.5061291,12.6490127 L35.4171852,36.1078816 C35.5084339,36.8432155 36.1333725,37.3953266 36.8744454,37.3953266 C37.6854392,37.3953266 38.3428807,36.7379771 38.3428807,35.9270989 C38.3428807,35.8666638 38.3391499,35.8062882 38.3317055,35.7463135 L35.4206472,12.2874457 C35.3294007,11.5521122 34.7044643,11 33.9633893,11 C33.1523954,11 32.494954,11.6573487 32.494954,12.4682292 Z M14.8737385,12.4682292 C14.8737385,12.5291091 14.8699516,12.5899308 14.8623992,12.6503409 L11.9255302,36.1420075 C11.8336737,36.8767534 11.2089999,37.428125 10.4684346,37.428125 C9.65743993,37.428125 9,36.7707755 9,35.9598973 C9,35.8990152 9.0037867,35.8381963 9.01133911,35.7777849 L11.9481761,12.286378 C12.0400647,11.5513736 12.6647386,11 13.4053037,11 C14.2162977,11 14.8737385,11.6573487 14.8737385,12.4682292 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Zc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E945746-FA85-5A15-AC38-4F0C8D056D6B</title>
    <g id="weather-asset-uv" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.3619786,29.1039913 C38.0499122,27.3665574 38.3938767,25.5635215 38.3938767,23.6948836 C38.3938767,21.8262457 38.0499107,20.0232096 37.3619786,18.2857753 C36.6150274,16.3992862 35.5241141,14.738705 34.0892389,13.304032 C32.654357,11.8693523 30.9935446,10.7785926 29.1068017,10.0317528 C27.3691218,9.3439176 25.565834,9 23.6969384,9 C21.8280398,9 20.0247511,9.34391755 18.2870723,10.0317527 C16.4003234,10.7785953 14.7395104,11.8693548 13.3046331,13.3040312 C11.8697564,14.7387076 10.7788444,16.3992889 10.031897,18.2857753 C9.34396567,20.0232118 9,21.8262483 9,23.6948847 C9,25.5635189 9.34396567,27.3665545 10.031897,29.1039913 C10.7788435,30.9904769 11.8697555,32.6510584 13.3046331,34.0857359 C14.7395097,35.5204126 16.4003228,36.6111726 18.2870723,37.3580157 C20.0247452,38.04585 21.8280339,38.3897672 23.6969384,38.3897672 C25.5658414,38.3897672 27.3691292,38.04585 29.1068017,37.3580157 C30.993552,36.6111726 32.6543643,35.5204126 34.0892389,34.0857359 C35.5241192,32.6510562 36.6150325,30.9904747 37.3619786,29.1039913 Z M34.6289688,19.3675976 C35.1793148,20.7575468 35.4544877,22.1999755 35.4544877,23.6948836 C35.4544877,25.189791 35.1793148,26.6322204 34.6289688,28.0221718 C34.0314112,29.5313604 33.1586817,30.8598251 32.0107803,32.0075659 C30.862876,33.1553089 29.5342262,34.027917 28.0248308,34.6253904 C26.6346894,35.1756578 25.1920586,35.4507916 23.6969384,35.4507916 C22.2018167,35.4507916 20.7591859,35.1756578 19.369046,34.6253904 C17.8596467,34.0279126 16.530996,33.1553045 15.3830939,32.0075659 C14.2351917,30.8598236 13.3624622,29.5313589 12.7649054,28.0221718 C12.2145602,26.6322218 11.9393876,25.1897928 11.9393876,23.6948847 C11.9393876,22.1999751 12.2145602,20.7575454 12.7649054,19.3675955 C13.3624632,17.8584067 14.2351927,16.5299419 15.3830939,15.382201 C16.530995,14.2344608 17.8596457,13.3618534 19.369046,12.7643787 C20.7591896,12.2141105 22.2018204,11.9389764 23.6969384,11.9389764 C25.1920549,11.9389764 26.6346857,12.2141105 28.0248308,12.7643787 C29.5342291,13.3618516 30.8628789,14.2344592 32.0107803,15.3822014 C33.1586787,16.5299417 34.0314082,17.8584071 34.6289688,19.3675976 Z M31.8959634,26.9403467 C32.3087218,25.8978859 32.5151009,24.8160645 32.5151009,23.6948825 C32.5151009,22.5736998 32.3087218,21.4918784 31.8959634,20.4494183 C31.4477957,19.3175288 30.7932485,18.3211799 29.9323217,17.4603717 C29.0713942,16.5995649 28.0749059,15.9451092 26.9428566,15.4970046 C25.9002492,15.0843035 24.8182765,14.8779529 23.6969384,14.8779529 C22.5756002,14.8779529 21.4936275,15.0843035 20.4510201,15.4970046 C19.3189701,15.9451099 18.3224819,16.5995656 17.4615553,17.4603717 C16.6006288,18.3211778 15.9460816,19.3175267 15.4979135,20.4494183 C15.0851547,21.4918798 14.8787752,22.5737012 14.8787752,23.6948825 C14.8787752,24.8160638 15.0851547,25.8978852 15.4979135,26.9403467 C15.9460816,28.0722376 16.6006288,29.0685866 17.4615553,29.9293937 C18.3224846,30.7902015 19.3189729,31.4446571 20.4510201,31.8927606 C21.493626,32.3054613 22.5755988,32.5118116 23.6969384,32.5118116 C24.8182772,32.5118116 25.90025,32.3054613 26.9428566,31.8927606 C28.0749029,31.4446571 29.0713913,30.7902015 29.9323217,29.9293937 C30.79325,29.0685836 31.4477972,28.0722347 31.8959634,26.9403467 Z M29.1629558,21.531239 C29.438128,22.2262136 29.5757141,22.9474281 29.5757141,23.6948825 C29.5757141,24.4423362 29.438128,25.1635503 29.1629558,25.8585249 C28.8641773,26.6131203 28.427812,27.2773529 27.8538599,27.8512225 C27.2799099,28.4250944 26.6155845,28.8613987 25.8608835,29.1601353 C25.1658131,29.4352691 24.4444981,29.5728359 23.6969384,29.5728359 C22.9493794,29.5728359 22.228064,29.4352691 21.5329921,29.1601353 C20.7782934,28.8613987 20.1139681,28.4250944 19.5400163,27.8512225 C18.9660658,27.2773529 18.5297007,26.6131203 18.230921,25.8585249 C17.9557487,25.1635503 17.8181626,24.4423362 17.8181626,23.6948825 C17.8181626,22.9474281 17.9557487,22.2262136 18.230921,21.531239 C18.5297,20.776645 18.9660651,20.1124127 19.5400163,19.5385419 C20.1139673,18.9646717 20.7782926,18.5283676 21.5329921,18.2296298 C22.228064,17.954496 22.9493794,17.8169291 23.6969384,17.8169291 C24.4444966,17.8169291 25.1658117,17.954496 25.8608835,18.2296298 C26.6155845,18.5283676 27.2799099,18.9646717 27.8538599,19.5385419 C28.427812,20.1124134 28.8641773,20.7766458 29.1629558,21.531239 Z" id="形状"></path>
        </g>
    </g>
</svg>`, qc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>D6C9BE68-AB6B-5EBB-872D-44C0429DEAB5</title>
    <g id="weather-asset-visibility" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M39.4481537,22.9619404 C34.891643,15.6539801 29.7297151,12 23.9623701,12 C18.1950272,12 13.0330989,15.6539801 8.47658509,22.9619404 C7.84113775,23.9811001 7.8411383,25.0002592 8.47658674,26.0194176 C13.0331037,33.3273395 18.1950315,36.9813005 23.9623701,36.9813005 C29.7297034,36.9813005 34.8916313,33.3273391 39.4481537,26.0194165 C40.0836,25.0002625 40.0836,23.9811038 39.4481537,22.9619404 Z M10.9872262,24.4906767 C14.963916,18.1228765 19.2889643,14.9389764 23.9623712,14.9389764 C28.6357791,14.9389764 32.9608258,18.1228761 36.9375115,24.4906756 C32.9608325,30.8584447 28.6357853,34.0423249 23.9623701,34.0423249 C19.2889611,34.0423249 14.9639132,30.8584421 10.9872262,24.4906767 Z M18.81854,24.4906502 C18.81854,27.3311661 21.1215549,29.6338581 23.9624671,29.6338581 C26.8033814,29.6338581 29.1063967,27.3311661 29.1063967,24.4906502 C29.1063967,21.6501336 26.8033814,19.3474413 23.9624671,19.3474413 C21.1215549,19.3474413 18.81854,21.6501336 18.81854,24.4906502 Z M21.7579264,24.4906502 C21.7579264,23.2732858 22.7449334,22.286418 23.9624671,22.286418 C25.1800029,22.286418 26.1670077,23.2732858 26.1670077,24.4906502 C26.1670077,25.7080136 25.1800029,26.6948825 23.9624671,26.6948825 C22.7449334,26.6948825 21.7579264,25.7080136 21.7579264,24.4906502 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Hc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>808D0C83-013B-5071-9FF2-0EC88D2D3280</title>
    <g id="functional-svg-0DC665B8-3664-494B-A5E6-EE61FF44C7BF" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="2.5" cx="15" cy="15" r="13.75"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="2.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, Fc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Qc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Yc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Gc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>44154751-6296-5F7C-AE8B-4EF8E4A973FA</title>
    <g id="functional-svg-56EDA33C-1AED-4C50-B5A0-018B852EEAA1" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/首页/车模桌面/后尾门控制" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M10.032636,18.5483721 L10.1333743,18.6581758 C10.3871925,18.9242109 10.5712995,19.0843881 11.4759396,19.8252803 L18.6290165,25.0725938 L18.6414581,25.0817206 L18.6534158,25.091463 C20.4752668,26.5757935 21.1397165,27.6394657 21.1397165,29.2447524 C21.1397165,31.3412185 19.4260587,32.5 16.764395,32.5 L7.29066067,32.5 C6.48580101,32.5 5.83333333,31.8528262 5.83333333,31.0544968 C5.83333333,30.2561675 6.48580101,29.6089936 7.29066067,29.6089936 L16.764395,29.6089936 C17.3913035,29.6089936 17.8218161,29.5379174 18.0557734,29.4201666 C18.176483,29.3594134 18.1978436,29.3265895 18.1978436,29.2447524 C18.1978436,28.6454292 17.945435,28.271019 16.8208226,27.3524658 L9.66757598,22.1049467 L9.6547718,22.0955537 L9.6424806,22.0855091 C8.57824734,21.2158023 8.35595182,21.02202 7.98724338,20.6355647 C7.04648262,19.649523 6.63516166,18.6125741 6.63516166,17.2030304 C6.63516166,14.7043378 8.91473466,13.0201751 11.8819855,13.0201751 L14.8244306,13.0200781 C15.5065536,9.83863963 18.3941004,7.5 21.791693,7.5 L28.5896245,7.5 C29.4057635,7.5 30.0671171,8.15614172 30.0669255,8.9656589 L30.0665823,10.4153141 L32.7094603,10.4158351 C33.5143,10.4159938 34.1666667,11.063196 34.1666667,11.8615056 C34.1666667,12.6598548 33.514098,13.3070001 32.7092184,13.3068414 L30.0664395,13.3063204 L30.0664395,15.6241607 L32.7093544,15.6242259 C33.5142116,15.6242457 34.1666667,16.2714231 34.1666667,17.06975 C34.1666667,17.8680818 33.5141864,18.5152521 32.7093242,18.5152322 L30.0665823,18.5151671 L30.0669256,19.9656978 C30.0671171,20.7752149 29.4057634,21.4313567 28.5896245,21.4313567 L21.791693,21.4313567 C18.3940986,21.4313567 15.5065507,19.0927147 14.8244306,15.9112786 L11.8820057,15.9111815 C10.4706633,15.9111815 9.57703456,16.4964052 9.57703456,17.2030304 C9.57703456,17.8242163 9.68534713,18.1528329 10.032636,18.5483721 Z M21.791693,10.3910064 C19.5409397,10.3910064 17.6984151,12.1250109 17.6113927,14.3039916 L17.6081681,14.4673081 C17.608999,16.7146511 19.4797045,18.5403503 21.7916756,18.5403503 L27.1249116,18.5401991 L27.1249116,10.3910064 L21.791693,10.3910064 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Vc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Xc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Kc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Jc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, $c = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Wc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Ic = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, Pc = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, eu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, tu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, au = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, lu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, nu = `<?xml version='1.0' encoding='UTF-8'?>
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
</svg>`, iu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, su = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, cu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, uu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, ru = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, ou = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>6A36D63C-F965-5568-990C-D904A13C5BD7</title>
    <g id="navigation-search" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, fu = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, du = `<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`, pu = /* @__PURE__ */ Object.assign({
  "../../public/hmi-assets/apps-20261112/surround/auto-park.svg": rc,
  "../../public/hmi-assets/apps-20261112/surround/camera-front-selected.svg": oc,
  "../../public/hmi-assets/apps-20261112/surround/camera-front.svg": fc,
  "../../public/hmi-assets/apps-20261112/surround/camera-rear-selected.svg": dc,
  "../../public/hmi-assets/apps-20261112/surround/camera-rear.svg": pc,
  "../../public/hmi-assets/apps-20261112/surround/corner.svg": mc,
  "../../public/hmi-assets/apps-20261112/surround/mirror.svg": hc,
  "../../public/hmi-assets/apps-20261112/surround/settings.svg": gc,
  "../../public/hmi-assets/apps-20261112/surround/top-view.svg": Cc,
  "../../public/hmi-assets/apps-20261112/surround/wheel-front-selected.svg": vc,
  "../../public/hmi-assets/apps-20261112/surround/wheel-front.svg": yc,
  "../../public/hmi-assets/apps-20261112/surround/wheel-rear-selected.svg": bc,
  "../../public/hmi-assets/apps-20261112/surround/wheel-rear.svg": xc,
  "../../public/hmi-assets/apps-20261112/weather/air.svg": wc,
  "../../public/hmi-assets/apps-20261112/weather/car-wash.svg": Ac,
  "../../public/hmi-assets/apps-20261112/weather/clothing.svg": Sc,
  "../../public/hmi-assets/apps-20261112/weather/cold.svg": Lc,
  "../../public/hmi-assets/apps-20261112/weather/daily.svg": Ec,
  "../../public/hmi-assets/apps-20261112/weather/dropdown.svg": Dc,
  "../../public/hmi-assets/apps-20261112/weather/exercise.svg": Bc,
  "../../public/hmi-assets/apps-20261112/weather/hourly.svg": Mc,
  "../../public/hmi-assets/apps-20261112/weather/lifestyle.svg": kc,
  "../../public/hmi-assets/apps-20261112/weather/location.svg": _c,
  "../../public/hmi-assets/apps-20261112/weather/pm.svg": zc,
  "../../public/hmi-assets/apps-20261112/weather/refresh.svg": Tc,
  "../../public/hmi-assets/apps-20261112/weather/search.svg": jc,
  "../../public/hmi-assets/apps-20261112/weather/sunrise.svg": Nc,
  "../../public/hmi-assets/apps-20261112/weather/sunset.svg": Oc,
  "../../public/hmi-assets/apps-20261112/weather/temperature-curve.svg": Uc,
  "../../public/hmi-assets/apps-20261112/weather/traffic.svg": Rc,
  "../../public/hmi-assets/apps-20261112/weather/uv.svg": Zc,
  "../../public/hmi-assets/apps-20261112/weather/visibility.svg": qc,
  "../../public/hmi-assets/icons/0DC665B8-3664-494B-A5E6-EE61FF44C7BF.svg": Hc,
  "../../public/hmi-assets/icons/35ABACF6-B1E5-4057-9ED4-CC166C8D75DB.svg": Fc,
  "../../public/hmi-assets/icons/3A02D405-99C2-42DF-9CCA-B56804B457F3.svg": Qc,
  "../../public/hmi-assets/icons/509A478C-6CDC-491D-AE25-4DC4E4B0E0D3.svg": Yc,
  "../../public/hmi-assets/icons/56EDA33C-1AED-4C50-B5A0-018B852EEAA1.svg": Gc,
  "../../public/hmi-assets/icons/5E89F55E-C012-4530-B245-E48B005016EA.svg": Vc,
  "../../public/hmi-assets/icons/5E948316-B439-45E2-AAF3-511882F33ED0.svg": Xc,
  "../../public/hmi-assets/icons/7E594BFB-2DD2-42D3-BE0B-4C42557FE070.svg": Kc,
  "../../public/hmi-assets/icons/947DCB8D-5B50-4AA1-827A-FC04446DBB4B.svg": Jc,
  "../../public/hmi-assets/icons/AAF01DB1-486D-491A-B65D-CC16EAFA9DD1.svg": $c,
  "../../public/hmi-assets/icons/AE4351BB-7D2C-468F-8586-58626D7348D2.svg": Wc,
  "../../public/hmi-assets/icons/AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A.svg": Ic,
  "../../public/hmi-assets/icons/C11B68B1-4C37-4B2A-8415-673BFE18A4A5.svg": Pc,
  "../../public/hmi-assets/icons/C626371D-5590-4361-A7E6-47CA6EA72606.svg": eu,
  "../../public/hmi-assets/icons/D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25.svg": tu,
  "../../public/hmi-assets/icons/DCA6F526-E052-4D5F-A177-8CEB7AAC38AC.svg": au,
  "../../public/hmi-assets/icons/E9F2086B-1BFB-4DA4-8461-E200A0360D10.svg": lu,
  "../../public/hmi-assets/icons/ED812415-BFAD-4A52-B2BE-2ED601289075.svg": nu,
  "../../public/hmi-assets/icons/FA7BB3B0-A69A-4682-810F-68C9180218FD.svg": iu,
  "../../public/hmi-assets/icons/battery-light.svg": su,
  "../../public/hmi-assets/icons/login-avatar.svg": cu,
  "../../public/hmi-assets/navigation-20261112/charge.svg": uu,
  "../../public/hmi-assets/navigation-20261112/north.svg": ru,
  "../../public/hmi-assets/navigation-20261112/search.svg": ou,
  "../../public/hmi-assets/navigation-20261112/settings.svg": fu,
  "../../public/hmi-assets/navigation-20261112/traffic.svg": du
}), P5 = /* @__PURE__ */ new Map();
function Z6(c, f = pu) {
  const m = f["../../public" + c];
  return m ? (P5.has(c) || P5.set(c, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(m)), P5.get(c)) : c;
}
const _i = {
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
function y8(c, f) {
  var m;
  return ((m = c[f]) == null ? void 0 : m[0]) ?? f;
}
const mu = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAGgAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAIm1kYXQSAAoFGAA2BCAyDxQAAwwwxAAAeUzf04wubQ==";
function hu(c) {
  return new Promise((f) => {
    const m = new Image(), u = (y) => {
      clearTimeout(p), m.onload = m.onerror = null, f(y);
    }, p = setTimeout(() => u(!1), 120);
    m.onload = () => u(m.naturalWidth > 0), m.onerror = () => u(!1), m.src = c;
  });
}
function gu(c) {
  return Object.fromEntries(Object.entries(c).filter(([, [f]]) => !f.endsWith(".avif")));
}
function zi(c, f) {
  return f == null ? void 0 : f.map(([m, u]) => {
    var p;
    return `${y8(c, m)} ${((p = c[m]) == null ? void 0 : p[1]) ?? u}w`;
  }).join(", ");
}
function Cu(c, { src: f, candidates: m, designWidth: u, sizes: p }) {
  const y = `${f}?size=screen`, b = u && c[y] && c[f] ? [[y, c[y][1]], [f, c[f][1]]] : m;
  return {
    src: y8(c, f),
    srcset: zi(c, b),
    sizes: p ?? (b && u ? `min(${u / 19.2}vw, ${u / 10.8}vh)` : void 0)
  };
}
const Ti = Z.createContext(!1);
let q6 = _i;
async function vu() {
  await (window.hmiAvifSupport ?? hu(mu)) || (q6 = gu(_i));
}
function yu(c, f) {
  return Z.useContext(Ti) && f ? f : c;
}
function ji(c) {
  return y8(q6, c);
}
function Ni(c) {
  return Cu(q6, c);
}
function bu(c) {
  return zi(q6, c);
}
const M6 = /* @__PURE__ */ new Map();
function Oi() {
  const c = navigator.connection;
  return (c == null ? void 0 : c.saveData) || ["slow-2g", "2g"].includes(c == null ? void 0 : c.effectiveType);
}
function N6(c, f = "low", m) {
  if (f === "low" && Oi() || m != null && m.aborted) return Promise.resolve();
  const u = f === "low" ? c.slice(0, 1) : c;
  return Promise.all(u.map((p) => {
    const { src: y, srcset: b, sizes: A } = Ni(p), g = JSON.stringify([y, b, A]), C = f === "high" ? p.priority ?? "high" : f, M = M6.get(g);
    if (M)
      return (M.image.fetchPriority === "low" || C === "high") && (M.image.fetchPriority = C), f !== "low" && (M.keep = !0), M.ready;
    const T = new Image();
    T.fetchPriority = C;
    let Y;
    const U = new Promise((X) => {
      Y = X;
    }), $ = () => {
      T.onload = T.onerror = null, m == null || m.removeEventListener("abort", n1), M6.delete(g), Y();
    }, n1 = () => {
      var X;
      (X = M6.get(g)) != null && X.keep || ($(), T.removeAttribute("srcset"), T.removeAttribute("src"));
    };
    return T.onload = T.onerror = $, M6.set(g, { image: T, ready: U, keep: f !== "low" }), m == null || m.addEventListener("abort", n1, { once: !0 }), A && (T.sizes = A), b && (T.srcset = b), T.src = y, U;
  }));
}
function P0(c, f, m = 150) {
  var b;
  if (!f.length || document.hidden || navigator.onLine === !1 || Oi() || ((b = navigator.connection) == null ? void 0 : b.effectiveType) === "3g") return;
  const u = new AbortController(), p = () => u.signal.aborted || document.hidden || navigator.onLine === !1;
  let y;
  return N6(c, "auto", u.signal).then(() => {
    p() || (y = setTimeout(async () => {
      for (let A = 0; A < f.length && !p(); A += 2)
        await Promise.all(f.slice(A, A + 2).map((g) => N6([g], "low", u.signal)));
    }, m));
  }), () => {
    clearTimeout(y), u.abort();
  };
}
function j2({ src: c, srcSet: f, sizes: m, candidates: u, designWidth: p, ...y }) {
  const b = Ni({ src: c, sizes: m, candidates: u, designWidth: p }), A = Z.useRef(null);
  Z.useEffect(() => {
    const C = A.current, M = () => {
      !C || C.naturalWidth || !C.complete || ((f ?? b.srcset) && (C.srcset = f ?? b.srcset), C.src = b.src);
    };
    return window.addEventListener("online", M), () => window.removeEventListener("online", M);
  }, [b.src, b.srcset, f]);
  function g({ currentTarget: C }) {
    C.getAttribute("src") === c && !C.srcset || (C.removeAttribute("srcset"), C.src = c);
  }
  return /* @__PURE__ */ o.jsx(
    "img",
    {
      ref: A,
      decoding: "async",
      onError: g,
      src: b.src,
      srcSet: f ?? b.srcset,
      sizes: b.sizes,
      ...y
    }
  );
}
const fi = (c) => `/hmi-assets/bitmaps/${c}.png`, e4 = (c) => Z6(`/hmi-assets/navigation-20261112/${c}.svg`), di = (c) => Math.max(0, Math.min(1, c || 0)), xu = Z.memo(function({ pane: f, onFeedback: m }) {
  const [u, p] = Z.useState(""), [y, b] = Z.useState(!0), A = yu(fi("map"), "/hmi-assets/bitmaps/map-light.webp"), g = di((f.width - 628) / 646), C = di((f.width - 1274) / 646), M = C > 0.98, T = g > 0.98;
  return /* @__PURE__ */ o.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": M, children: [
    /* @__PURE__ */ o.jsx(
      j2,
      {
        className: "hmi-navigation-image",
        src: A,
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * C, top: -50 * (g - C), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * C } }),
    /* @__PURE__ */ o.jsx(
      j2,
      {
        className: "hmi-navigation-position",
        src: fi("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * C, top: 589 - 31 * g + 50 * C, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ o.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (Y) => {
      Y.preventDefault(), m(u.trim() ? `已输入目的地「${u.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ o.jsx("img", { src: e4("search"), alt: "" }),
      /* @__PURE__ */ o.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: u, onChange: (Y) => p(Y.target.value) })
    ] }),
    /* @__PURE__ */ o.jsxs(
      "nav",
      {
        className: "hmi-navigation-tools",
        "aria-label": "地图工具",
        "aria-hidden": !T,
        inert: !T,
        style: { opacity: g, transform: `translateY(${20 * (1 - g)}px)` },
        children: [
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => m("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ o.jsx("img", { src: e4("north"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "路况显示", "aria-pressed": y, onClick: () => {
            b(!y), m(y ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ o.jsx("img", { src: e4("traffic"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "查找充电站", onClick: () => m("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ o.jsx("img", { src: e4("charge"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "地图设置", onClick: () => m("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ o.jsx("img", { src: e4("settings"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), t4 = (c) => `/hmi-assets/control-center/${c}.svg`, pi = /* @__PURE__ */ new WeakMap(), wu = [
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
], Au = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function Su({ settings: c, scene: f, vehicle: m, onFeedback: u, onOpenSettings: p, onOpenApp: y, progress: b = 1 }) {
  const { values: A } = Z.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, C] = Z.useState(() => pi.get(c) || {
    "rear-screen": !1
  }), M = (X) => u == null ? void 0 : u(X), T = (X, H) => {
    const K = { ...g, [X]: !g[X] };
    pi.set(c, K), C(K), M(`${H}：${K[X] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, Y = (X, H) => {
    if (X === "lock")
      f.setState({ locked: !m.locked }), M(`车辆状态：${m.locked ? "已解锁" : "已锁定"}。`);
    else if (X === "charge")
      f.setState({ chargePort: !m.chargePort }), M(`充电口状态：${m.chargePort ? "关闭" : "打开"}。`);
    else if (X === "windows" || X === "child-lock" || X === "trunk")
      p == null || p("doors");
    else if (X === "seat")
      y == null || y("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes(X)) {
      const K = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[X];
      c.toggle(K), M(`${H}：${A[K] ? "关闭" : "开启"}。`);
    } else X === "hud" ? p == null || p("display", "hud") : Object.prototype.hasOwnProperty.call(g, X) ? T(X, H) : M(`${H}：原稿未提供展开界面，待后续接入。`);
  }, U = (X) => X === "lock" ? m.locked : X === "charge" ? m.chargePort : X === "wireless" ? A.wirelessCharging : X === "fragrance" ? A.fragrancePower : X === "front-defog" ? A.climateFrontDefog : X === "rear-defog" ? A.climateRearDefog : Object.prototype.hasOwnProperty.call(g, X) ? g[X] : void 0, $ = A.centerBrightness, n1 = 48 + 254 * $ / 100;
  return /* @__PURE__ */ o.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": b, children: [
    /* @__PURE__ */ o.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ o.jsx(j2, { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-center-content", children: [
      wu.map(([X, H, K, r1, v1]) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: K, top: r1 },
          "aria-label": H,
          "aria-pressed": U(X),
          onClick: () => Y(X, H),
          children: [
            /* @__PURE__ */ o.jsx("span", { children: H }),
            /* @__PURE__ */ o.jsx("img", { className: "hmi-control-tile-icon", src: t4(X), alt: "", draggable: "false" }),
            v1 && /* @__PURE__ */ o.jsx("img", { className: "hmi-control-tile-corner", src: t4("corner"), alt: "", draggable: "false" })
          ]
        },
        X
      )),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-phone",
          "aria-label": "手机互联",
          onClick: () => M("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ o.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ o.jsx(j2, { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ o.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ o.jsx("div", { className: "hmi-control-light-options", children: Au.map(([X, H, K, r1], v1) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * v1 },
            "aria-label": H,
            "aria-pressed": m.lights.mode === X,
            onClick: () => f.setState({ lights: { mode: X } }),
            children: r1 ? /* @__PURE__ */ o.jsx("img", { src: t4(r1), alt: "", draggable: "false" }) : K
          },
          X
        )) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ o.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ o.jsx("img", { src: t4("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ o.jsx("div", { style: { width: n1 }, children: /* @__PURE__ */ o.jsx("i", {}) }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${$}%`,
              min: "0",
              max: "100",
              step: "1",
              value: $,
              onChange: (X) => c.set("centerBrightness", Number(X.target.value))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-custom",
          "aria-label": "自定义快捷控制",
          onClick: () => M("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ o.jsx("img", { src: t4("custom"), alt: "", draggable: "false" }),
            /* @__PURE__ */ o.jsx("span", { children: "自定义" })
          ]
        }
      ),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-pagination", "aria-label": "快捷控制第1页，共2页", children: [
        /* @__PURE__ */ o.jsx("i", {}),
        /* @__PURE__ */ o.jsx("i", {})
      ] })
    ] })
  ] });
}
const Lu = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function Eu(c) {
  const f = Lu.map(([p, y, b, A, g]) => ({
    key: p,
    name: y,
    axis: b,
    radians: A * Math.PI / 180,
    frequency: g,
    position: 0,
    velocity: 0,
    target: 0,
    nodes: []
  }));
  function m(p) {
    const y = f.map((b) => Object.entries(p).map(([A, g]) => {
      const C = g.getObjectByName(A + "__" + b.name);
      if (!C) throw new Error("缺少车身活动部件 " + A + "__" + b.name);
      return b.key === "trunk" && C.attach(g.getObjectByName(A + "__TaillightsTrunk")), { node: C, closed: C.rotation[b.axis] };
    }));
    f.forEach((b, A) => {
      b.nodes = y[A];
      for (const { node: g, closed: C } of b.nodes) g.rotation[b.axis] = C + b.radians * b.position;
    });
  }
  m(c);
  let u = null;
  return {
    setGroups: m,
    setTargets(p) {
      for (const y of f) {
        let b = y.key === "chargePort" ? Number(p.chargePort) : p.doors[y.key];
        y.key === "trunk" && (b *= p.trunkHeight), b !== y.target && u === null && (u = performance.now()), y.target = b;
      }
    },
    advance(p) {
      if (u === null) return { changed: !1, moving: !1 };
      const y = Math.max(0, (p - u) / 1e3);
      let b = !1, A = !1;
      for (const g of f) {
        if (g.position === g.target && g.velocity === 0) continue;
        const C = v8(g.position, g.velocity, g.target, y, g.frequency);
        Math.abs(C.position - g.target) < 6e-4 && Math.abs(C.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = C.position, g.velocity = C.velocity, b = !0);
        for (const { node: M, closed: T } of g.nodes) M.rotation[g.axis] = T + g.radians * g.position;
        A = !0;
      }
      return u = b ? p : null, { changed: A, moving: b };
    }
  };
}
const R3 = 120, Pt = (c) => (c % R3 + R3) % R3, k6 = (c) => Pt(Math.round(c * R3 / (2 * Math.PI))), u4 = (c, f) => Math.min(Pt(c - f), Pt(f - c)), c4 = [1, 119], H6 = [3, 117, 16, 104, 40, 80, 56, 64, 9, 111, 24, 96, 32, 88, 48, 72], f8 = [6, 114, 28, 92, 60, 44, 76, 12, 108, 20, 100, 36, 84, 52, 68], e8 = [...c4, ...H6], t8 = { arcA: H6, arcB: f8 };
function a8(c, f, m = 0) {
  let u = m;
  for (const p of f)
    u4(p, c) < u4(u, c) && (u = p);
  return u;
}
async function Du(c, f, m = H6) {
  var y, b;
  if (!c.ok) throw Error("Missing orbit strip");
  const u = (b = (y = c.body) == null ? void 0 : y.getReader) == null ? void 0 : b.call(y);
  let p = u ? new Uint8Array() : new Uint8Array(await c.arrayBuffer());
  for (const A of m) {
    let g;
    for (; ; ) {
      if (p.length >= 4) {
        if (g = 4 + new DataView(p.buffer, p.byteOffset).getUint32(0, !0), g < 16 || g > 512e3) throw Error("Invalid orbit frame");
        if (p.length >= g) break;
      }
      const C = await (u == null ? void 0 : u.read());
      if (!C || C.done) throw Error("Incomplete orbit strip");
      const M = new Uint8Array(p.length + C.value.length);
      M.set(p), M.set(C.value, p.length), p = M;
    }
    f(A, new Blob([p.subarray(4, g)], { type: "image/webp" })), p = p.subarray(g);
  }
}
function Bu(c, f) {
  if (!(!c || c.hidden || f.aborted || !matchMedia("(pointer: coarse)").matches))
    return new Promise((m) => {
      const u = c.parentElement;
      let p = setTimeout(A, 1400);
      function y() {
        clearTimeout(p), p = setTimeout(A, 4e3);
      }
      function b() {
        clearTimeout(p), p = setTimeout(A, 350);
      }
      function A() {
        clearTimeout(p), u.removeEventListener("pointerdown", y), u.removeEventListener("pointermove", g), u.removeEventListener("lostpointercapture", b), f.removeEventListener("abort", A), m();
      }
      function g(C) {
        C.buttons && y();
      }
      u.addEventListener("pointerdown", y), u.addEventListener("pointermove", g), u.addEventListener("lostpointercapture", b), f.addEventListener("abort", A, { once: !0 });
    });
}
function Mu(c, f) {
  var f1, A1, z;
  const m = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set();
  let b = 0, A = 1, g = 0, C = !1, M = !1;
  const T = /* @__PURE__ */ new Set();
  let Y = 0, U = 1, $ = !1, n1 = !1, X = !1, H = !0;
  const K = ((f1 = navigator.connection) == null ? void 0 : f1.saveData) || ((z = (A1 = navigator.connection) == null ? void 0 : A1.effectiveType) == null ? void 0 : z.endsWith("2g")), r1 = innerWidth * Math.min(devicePixelRatio || 1, 1.5) > 1440 ? 2880 : 1440;
  let v1;
  function W() {
    if (X || !$ || !n1) return;
    const j = k6(b), G = a8(j, [0, ...u.keys()], g);
    if (G === g || v1) return;
    let t1 = G;
    const a1 = Pt(j - g) <= R3 / 2 ? 1 : -1;
    if (u4(g, G) > 8) {
      let h;
      for (let D = 8; D > 0; D--) {
        const V = Pt(g + D * a1);
        if (!V || m.has(V)) {
          h = V;
          break;
        }
      }
      if (h !== void 0) {
        if (h && !u.has(h)) {
          P(h);
          return;
        }
        t1 = h, v1 = requestAnimationFrame(() => {
          v1 = 0, W();
        });
      } else if (p.has("arcA") || p.has("arcB")) return;
    }
    g = t1, c.replaceChildren(...t1 ? [u.get(t1)] : []), c.dataset.frame = String(t1), H && (H = !1, performance.mark("hmi-orbit-first-turn"));
  }
  const y1 = /* @__PURE__ */ new Set();
  function P(j) {
    if (!j || !m.has(j) || u.has(j) || y1.has(j)) return;
    y1.add(j);
    const G = new Image();
    G.draggable = !1, G.alt = "", G.onload = () => {
      if (y1.delete(j), !X && (u.set(j, G), W(), !C && [1, 3, 6].some((t1) => u.has(t1) && u.has(R3 - t1)) && (C = !0, performance.mark("hmi-orbit-ready"), f()), u.size > 6)) {
        const t1 = k6(b), a1 = [...u.keys()].filter((h) => h !== g && (C || h !== 1 && h !== 119));
        a1.sort((h, D) => u4(D, t1) - u4(h, t1)), u.delete(a1[0]);
      }
    }, G.onerror = () => {
      X || (y1.delete(j), URL.revokeObjectURL(m.get(j)), m.delete(j), y.add(j));
    }, G.src = m.get(j);
  }
  function O() {
    if (X || !$ || document.hidden) return;
    const j = k6(b), G = (D) => Pt(j + A * D), t1 = M ? [j, G(U), G(2 * U), G(1), G(-1), G(2)] : [];
    if (n1 && !K)
      for (const D of Object.keys(t8))
        T.has(D) || (T.add(D), s1(D, !0));
    const a1 = p.has("arcA") || p.has("arcB"), h = M ? [...t1, ...e8, ...f8] : n1 ? e8 : c4;
    if (C || (P(1), P(119)), M) {
      const D = a8(j, m.keys(), g);
      P(D);
      for (const V of t1.slice(0, 3))
        y1.size < 3 && P(a8(V, m.keys(), g));
    } else n1 && (P(3), P(117), C || (P(6), P(114)));
    W();
    for (const D of h) {
      if (p.size >= (a1 ? 3 : M ? 4 : 2)) break;
      if (!D || m.has(D) || p.has(D) || y.has(D) || p.has("arcA") && H6.includes(D) || p.has("arcB") && f8.includes(D) || K && (!n1 || !c4.includes(D) && !t1.includes(D)) || a1 && !c4.includes(D) && !t1.includes(D)) continue;
      const V = c4.includes(D) || !a1 && (t1.includes(D) || e8.includes(D));
      if (!V && p.size >= 2) break;
      s1(D, V);
    }
  }
  async function s1(j, G) {
    var g1, B1;
    const t1 = t8[j], a1 = j + (t1 ? ".bin" : ".webp"), h = "/hmi-assets/orbit-v1/" + r1 + "/" + a1, D = (g1 = window.hmiOrbitHead) == null ? void 0 : g1.get(h);
    (B1 = window.hmiOrbitHead) == null || B1.delete(h);
    const V = (D == null ? void 0 : D.controller) ?? new AbortController();
    p.set(j, V);
    let e1;
    function m1() {
      clearTimeout(e1), e1 = setTimeout(() => V.abort(), t1 ? 16e3 : 1e4);
    }
    m1();
    try {
      const q1 = await ((D == null ? void 0 : D.request) ?? fetch(h, {
        priority: G ? "high" : "low",
        signal: V.signal
      }));
      if (t1) {
        await Du(q1, (me, He) => {
          p.get(j) === V && (m1(), m.has(me) || m.set(me, URL.createObjectURL(He)), O());
        }, t1);
        return;
      }
      if (!q1.ok) throw Error("Missing orbit frame");
      const j1 = await q1.blob();
      !X && p.get(j) === V && m.set(j, URL.createObjectURL(j1));
    } catch {
      !t1 && p.get(j) === V && y.add(j);
    } finally {
      clearTimeout(e1), p.get(j) === V && (p.delete(j), O());
    }
  }
  function F() {
    var j;
    if (window.hmiOrbitHead) {
      for (const { controller: G } of window.hmiOrbitHead.values()) G.abort();
      ((j = window.frameElement) == null ? void 0 : j.hmiOrbitHead) === window.hmiOrbitHead && delete window.frameElement.hmiOrbitHead, delete window.hmiOrbitHead;
    }
  }
  function k() {
    for (const [j, G] of p)
      t8[j] && T.delete(j), G.abort();
    p.clear();
  }
  function J() {
    y.clear(), O();
  }
  function l1() {
    document.hidden ? k() : J();
  }
  return window.addEventListener("online", J), document.addEventListener("visibilitychange", l1), {
    update(j, G) {
      $ = j, n1 = G, $ ? J() : k(), n1 && $ && !document.hidden && F();
    },
    turn(j, G) {
      if (!$ || !n1 || !j) return;
      y.delete(k6(b - Math.PI * j * G));
      const t1 = performance.now(), a1 = t1 - Y, h = Math.abs(j * G) * R3 / 2;
      U = a1 > 0 && a1 < 140 ? Math.min(6, Math.max(1, Math.round(h * 90 / a1))) : 1, Y = t1, A = -Math.sign(j), b -= Math.PI * j * G, M = !0, O();
    },
    get yaw() {
      return 2 * Math.PI * g / R3;
    },
    dispose() {
      X = !0, cancelAnimationFrame(v1), F(), k(), document.removeEventListener("visibilitychange", l1), window.removeEventListener("online", J), c.replaceChildren();
      for (const j of m.values()) URL.revokeObjectURL(j);
      m.clear(), u.clear();
    }
  };
}
let ku = 1;
const fe = (c) => JSON.parse(JSON.stringify(c)), T6 = (c, f, m) => Math.max(f, Math.min(m, c)), _u = () => ({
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
}), Ui = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function d8(c, f, m = "") {
  var u;
  for (const [p, y] of Object.entries(f || {})) {
    if (!Object.prototype.hasOwnProperty.call(c, p)) continue;
    const b = m ? `${m}.${p}` : p;
    c[p] && typeof c[p] == "object" && !Array.isArray(c[p]) ? d8(c[p], y, b) : typeof c[p] == "number" && Number.isFinite(y) ? c[p] = T6(y, 0, 1) : (typeof c[p] == "boolean" && typeof y == "boolean" || typeof c[p] == "string" && ((u = Ui[b]) != null && u.includes(y))) && (c[p] = y);
  }
}
function mi(c, f) {
  if (!(f != null && f.lights)) return;
  const m = c.lights;
  if (Object.prototype.hasOwnProperty.call(f.lights, "mode") && Ui["lights.mode"].includes(f.lights.mode)) {
    if (m.mode === "auto") return;
    m.lowBeam = m.mode === "lowBeam", m.position = m.mode === "position", m.highBeam = !1;
  } else m.mode !== "auto" && (Object.prototype.hasOwnProperty.call(f.lights, "lowBeam") || Object.prototype.hasOwnProperty.call(f.lights, "position")) && (m.mode = m.lowBeam ? "lowBeam" : m.position ? "position" : "off");
}
class hi {
  constructor({ initialState: f, invalidate: m = null } = {}) {
    this.id = `hmi-vehicle-scene-${ku++}`, this.state = _u(), d8(this.state, f), mi(this.state, f), this.environment = {
      sky: null,
      ground: null,
      reflections: null,
      exposure: 1,
      shadows: { enabled: !0, dynamic: !0 }
    }, this.pointerState = { dragging: !1, x: 0, y: 0, deltaX: 0, deltaY: 0, orbit: { yaw: 0, pitch: 0 } }, this.adapter = null, this.frame = null, this.listeners = /* @__PURE__ */ new Set(), this.disposed = !1, this.invalidate = m, this.lastViewport = null, this.lastCamera = null;
  }
  /**
   * Optional real-renderer hooks:
   * initialize(snapshot), setVehicleState(state), setEnvironment(environment),
   * resize(viewport), setCamera(composition), setPointer(pointer), render(frame),
   * dispose(). Adapter owns a persistent model, not one model per layout.
   */
  connect(f) {
    var m, u, p, y, b, A, g, C, M, T;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return f === this.adapter ? () => {
    } : ((u = (m = this.adapter) == null ? void 0 : m.dispose) == null || u.call(m), this.adapter = f || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((y = (p = this.adapter).initialize) == null || y.call(p, this.getSnapshot()), (A = (b = this.adapter).setVehicleState) == null || A.call(b, fe(this.state)), (C = (g = this.adapter).setEnvironment) == null || C.call(g, fe(this.environment)), (T = (M = this.adapter).setPointer) == null || T.call(M, { ...fe(this.pointerState), deltaX: 0, deltaY: 0 }), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var Y, U;
      this.adapter === f && ((U = (Y = this.adapter) == null ? void 0 : Y.dispose) == null || U.call(Y), this.adapter = null, this.notify());
    });
  }
  updateFrame(f) {
    var y, b, A, g, C, M, T;
    if (this.disposed) return;
    this.frame = fe(f);
    const m = (y = f.panes) == null ? void 0 : y.vehicle, u = m ? JSON.stringify(m) : null;
    m && u !== this.lastViewport && ((A = (b = this.adapter) == null ? void 0 : b.resize) == null || A.call(b, fe(m)), this.lastViewport = u);
    const p = f.camera ? JSON.stringify(f.camera) : null;
    f.camera && p !== this.lastCamera && ((C = (g = this.adapter) == null ? void 0 : g.setCamera) == null || C.call(g, fe(f.camera)), this.lastCamera = p), (T = (M = this.adapter) == null ? void 0 : M.render) == null || T.call(M, fe(f));
  }
  setState(f) {
    var m, u;
    if (!this.disposed)
      return d8(this.state, f), mi(this.state, f), (u = (m = this.adapter) == null ? void 0 : m.setVehicleState) == null || u.call(m, fe(this.state)), this.notify(), this.requestRender(), fe(this.state);
  }
  setEnvironment(f = {}) {
    var u, p;
    if (this.disposed) return;
    const m = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const y of m)
      !Object.prototype.hasOwnProperty.call(f, y) || f[y] === void 0 || (y === "shadows" && f.shadows && typeof f.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...fe(f.shadows) } : this.environment[y] = fe(f[y]));
    (p = (u = this.adapter) == null ? void 0 : u.setEnvironment) == null || p.call(u, fe(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: f, x: m = this.pointerState.x, y: u = this.pointerState.y } = {}) {
    var A, g;
    if (this.disposed) return;
    const p = this.pointerState, y = T6(Number.isFinite(m) ? m : p.x, -1, 1), b = T6(Number.isFinite(u) ? u : p.y, -1, 1);
    return p.deltaX = f === "move" && p.dragging ? y - p.x : 0, p.deltaY = f === "move" && p.dragging ? b - p.y : 0, f === "start" && (p.dragging = !0), (f === "end" || f === "cancel") && (p.dragging = !1), p.x = y, p.y = b, p.orbit.yaw += p.deltaX, p.orbit.pitch = T6(p.orbit.pitch + p.deltaY, -1, 1), (g = (A = this.adapter) == null ? void 0 : A.setPointer) == null || g.call(A, fe(p)), this.requestRender(), fe(p);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(f) {
    this.invalidate = f;
  }
  requestRender() {
    var f, m;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((m = (f = this.adapter) == null ? void 0 : f.render) == null || m.call(f, fe(this.frame))));
  }
  getSnapshot() {
    return {
      id: this.id,
      status: this.disposed ? "disposed" : this.adapter ? "connected" : "awaiting-vehicle-assets",
      state: fe(this.state),
      environment: fe(this.environment),
      pointer: fe(this.pointerState),
      frame: this.frame ? fe(this.frame) : null
    };
  }
  subscribe(f) {
    return this.listeners.add(f), f(this.getSnapshot()), () => this.listeners.delete(f);
  }
  notify() {
    for (const f of this.listeners) f(this.getSnapshot());
  }
  dispose() {
    var f, m;
    this.disposed || (this.disposed = !0, (m = (f = this.adapter) == null ? void 0 : f.dispose) == null || m.call(f), this.adapter = null, this.notify(), this.listeners.clear(), this.invalidate = null);
  }
}
const zu = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), Tu = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, gi = {
  icons: zu,
  symbolMap: Tu
};
function ju(c, f) {
  const m = Number.isFinite(c) && c > 0 ? c : 1, u = Number.isFinite(f) && f > 0 ? f : 1;
  return m * u > 4 ? 8 : 4;
}
const Ri = Z.createContext({ scale: 1, pixelRatio: 1 });
function b8({ name: c, symbolId: f, className: m = "", ...u }) {
  var M;
  const { scale: p, pixelRatio: y } = Z.useContext(Ri), b = c || ((M = gi.symbolMap[f]) == null ? void 0 : M.name), A = gi.icons[b];
  if (!A) throw new Error(`Missing source App icon: ${c || f}`);
  const g = ju(p, y), C = A.variants[g];
  return /* @__PURE__ */ o.jsx(
    j2,
    {
      alt: "",
      draggable: "false",
      ...u,
      className: m,
      "data-hmi-app-icon": b,
      "data-icon-design-width": A.nativeSize[0],
      "data-icon-asset-scale": g,
      width: A.nativeSize[0],
      height: A.nativeSize[1],
      src: C.url,
      srcSet: bu([[C.url, C.size[0]]]),
      sizes: `${A.nativeSize[0] * p}px`
    }
  );
}
const It = "/hmi-assets/", Ci = {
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
function O6({ name: c, className: f = "" }) {
  const m = `hmi-source-icon ${f}`;
  return c === "pause" ? /* @__PURE__ */ o.jsx("img", { draggable: "false", className: m, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ o.jsx(b8, { symbolId: Ci[c], className: m }) : /* @__PURE__ */ o.jsx("img", { draggable: "false", className: m, "data-chrome-icon": c, src: Z6(`${It}icons/${Ci[c]}.svg`), alt: "" });
}
function z2({ name: c, label: f, x: m, y: u, size: p, onClick: y, children: b, ...A }) {
  return /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: m, top: u, width: p, height: p }, "aria-label": f, onClick: y, ...A, children: b || /* @__PURE__ */ o.jsx(O6, { name: c }) });
}
function Nu({ playing: c = !1, onTogglePlay: f, muted: m = !1, onVolume: u, track: p, progress: y = 55, onNext: b, temperature: A = 23, onTemperatureChange: g, onHome: C, onMap: M, onMedia: T, onSurround: Y, onWeather: U, onVehicle: $, onSeat: n1, onClimate: X, onApps: H, onArtworkIntent: K }) {
  const r1 = Number.isFinite(Number(A)) ? Number(A) : 23, v1 = (p == null ? void 0 : p.id) === 0 ? `${p.image}?size=dock` : (p == null ? void 0 : p.image) || `${It}bitmaps/album-current.png`, W = (F) => g == null ? void 0 : g(Math.min(30, Math.max(16, r1 + F))), y1 = Z.useRef(), P = () => clearTimeout(y1.current);
  Z.useEffect(() => P, []);
  const O = (F) => ({
    onPointerEnter: (k) => {
      k.pointerType === "mouse" && (P(), y1.current = setTimeout(() => K == null ? void 0 : K(F, "low"), 100));
    },
    onPointerLeave: P,
    onPointerDown: () => {
      P(), K == null || K(F, "high");
    }
  }), s1 = [
    ["vehicle", "车辆控制", $],
    ["map", "地图", M],
    ["surround", "全景影像", Y],
    ["music", "QQ音乐", T],
    ["weather", "天气", U],
    ["apps", "更多应用", H]
  ];
  return /* @__PURE__ */ o.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ o.jsx(z2, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: C }),
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-dock-cover-button", ...O("music"), onClick: T, "aria-label": "打开音乐", children: /* @__PURE__ */ o.jsx(j2, { src: v1, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-dock-track", ...O("music"), onClick: T, children: p != null && p.id ? p.title : "The Clouds In …" }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(y), children: [
        /* @__PURE__ */ o.jsx("span", { style: { width: `${y}%` } }),
        /* @__PURE__ */ o.jsx("i", { style: { left: `calc(${y}% - 4px)` } })
      ] }),
      /* @__PURE__ */ o.jsx(z2, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: f, "aria-pressed": c, children: /* @__PURE__ */ o.jsx(O6, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ o.jsx(z2, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: b })
    ] }),
    s1.map(([F, k, J], l1) => /* @__PURE__ */ o.jsx(
      z2,
      {
        name: F,
        label: k,
        x: 652 + l1 * 116,
        y: 22,
        size: 56,
        onClick: J,
        ...O(F)
      },
      F
    )),
    /* @__PURE__ */ o.jsx(z2, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => W(-0.5), children: /* @__PURE__ */ o.jsx(O6, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${r1.toFixed(1)}度，点击打开空调界面`, onClick: X, ...O("climate"), children: /* @__PURE__ */ o.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: r1.toFixed(1) }) }),
    /* @__PURE__ */ o.jsx(z2, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => W(0.5) }),
    /* @__PURE__ */ o.jsx(z2, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: n1, ...O("seat") }),
    /* @__PURE__ */ o.jsx(z2, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": m, onClick: u })
  ] });
}
function Ou({ singleWeight: c = 1, wirelessEnabled: f = !0, darkArtwork: m = !1, onSwitch: u, onFeedback: p }) {
  const y = Math.max(0, Math.min(1, c)), b = y < 0.01, A = y < 0.99, g = (C, M, T, Y = 1) => /* @__PURE__ */ o.jsx("div", { className: "hmi-status-icon", style: { left: M, opacity: Y }, role: "img", "aria-label": T, "aria-hidden": Y < 0.01, children: /* @__PURE__ */ o.jsx(O6, { name: C }) }, C);
  return /* @__PURE__ */ o.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": m, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-status-home", style: { opacity: y, pointerEvents: b ? "none" : "auto" }, inert: b, "aria-hidden": b, children: [
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => p == null ? void 0 : p("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ o.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ o.jsx("img", { src: Z6(`${It}icons/login-avatar.svg`), alt: "", draggable: "false" }) }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ o.jsx(z2, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => p == null ? void 0 : p("暂无新消息") }),
      /* @__PURE__ */ o.jsx(z2, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: u }),
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => p == null ? void 0 : p("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * y, f ? "无线充电" : "无线充电已关闭", f ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", y),
    g("wifi", 1393 + 80 * y, "无线网络已连接"),
    g("signal", 1481 + 80 * y, "5G信号"),
    g("battery", 1569 + 80 * y, "电量"),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * y, width: 51 }, children: "50%" }),
    /* @__PURE__ */ o.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * y, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - y, pointerEvents: y > 0.99 ? "none" : "auto" }, tabIndex: y > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": y > 0.99, onClick: () => p == null ? void 0 : p("账户服务待接入"), children: A && /* @__PURE__ */ o.jsx(
      "img",
      {
        src: `${It}bitmaps/profile-160.webp`,
        srcSet: `${It}bitmaps/profile-160.webp 160w, ${It}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const vi = (c, f = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${f}`, Uu = [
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
], Ru = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], Ze = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: vi("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...Uu.map((c, f) => Object.freeze({ id: f + 1, kind: "playlist", title: c, artist: "", image: vi(`playlist-${String(f + 1).padStart(2, "0")}`, f < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(Ru[f] || [0, 0, 180, 180]) }))
]), p8 = "/hmi-assets/apps-20261112/music/icons/", Zi = "/hmi-assets/", Zu = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, qu = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function a4({ name: c, className: f = "" }) {
  const m = `hmi-media-icon ${f}`;
  return c === "pause" ? /* @__PURE__ */ o.jsx("img", { className: m, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ o.jsx(b8, { name: "media-qq-music", className: m }) : /* @__PURE__ */ o.jsx("img", { className: m, src: `${Zi}icons/${Zu[c]}.svg`, alt: "", draggable: "false" });
}
function Hu({ playing: c = !1, onTogglePlay: f, onSelectTrack: m, trackIndex: u = 0, onExpand: p, onFeedback: y }) {
  const [b, A] = Z.useState("推荐"), g = Math.max(0, Math.min(Ze.length - 1, u)), C = Ze[g], M = (U) => {
    m == null || m(U), y == null || y("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, T = (U) => {
    A(U), U !== "推荐" && (y == null || y(`已选择「${U}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, Y = () => {
    f == null || f();
  };
  return /* @__PURE__ */ o.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-source", onClick: p, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ o.jsx(a4, { name: "qq" }),
        /* @__PURE__ */ o.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ o.jsx(a4, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((U, $) => /* @__PURE__ */ o.jsx(
        "button",
        {
          className: `hmi-media-tab${b === U ? " is-active" : ""}`,
          style: { left: [298, 394, 490][$], width: $ === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": b === U,
          "aria-controls": "hmi-music-library",
          onClick: () => T(U),
          children: U
        },
        U
      )) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${b}歌单`, tabIndex: 0, children: /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => M(1), children: [
        /* @__PURE__ */ o.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ o.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => M(2), children: [
        /* @__PURE__ */ o.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ o.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => M(3), children: [
        /* @__PURE__ */ o.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ o.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ o.jsx(a4, { name: "play" }) })
      ] }),
      /* @__PURE__ */ o.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ o.jsx("div", { className: "hmi-media-albums", children: qu.map((U, $) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => M($ + 1),
          "aria-label": `选择歌单：${U.title.replace(`
`, " ")}`,
          "aria-pressed": g === $ + 1,
          children: [
            /* @__PURE__ */ o.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ o.jsx(j2, { src: `${Zi}bitmaps/${U.image}`, alt: "", draggable: "false", style: { left: U.rect[0], top: U.rect[1], width: U.rect[2], height: U.rect[3] } }) }),
            /* @__PURE__ */ o.jsx("span", { className: "hmi-media-album-title", children: U.title })
          ]
        },
        U.image
      )) })
    ] }) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ o.jsx(j2, { className: "hmi-media-current-cover", src: C.id === 0 ? `${C.image}?size=dock` : C.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ o.jsx("strong", { children: C.title.replace(`
`, " ") }),
        /* @__PURE__ */ o.jsx("span", { children: C.artist })
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: Y, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ o.jsx(a4, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ o.jsx("button", { className: "hmi-media-next", onClick: () => M((g + 1) % Ze.length), "aria-label": "下一首", children: /* @__PURE__ */ o.jsx(a4, { name: "next" }) })
    ] })
  ] });
}
const n3 = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], Fu = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], l8 = /* @__PURE__ */ new WeakMap(), i3 = (c, f, m, u) => ({ left: c, top: f - 88, width: m, height: u }), n8 = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function m8({ name: c, colored: f = !1, className: m = "", style: u }) {
  const p = `${p8}${c}.svg`;
  return f ? /* @__PURE__ */ o.jsx("img", { src: p, alt: "", draggable: "false", className: `hmi-music-icon ${m}`, style: u }) : /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${m}`, style: { maskImage: `url(${p})`, WebkitMaskImage: `url(${p})`, ...u } });
}
function yi({ track: c, size: f = 180 }) {
  const m = f / c.artworkSize, [u, p, y, b] = c.artworkRect;
  return /* @__PURE__ */ o.jsx(j2, { src: c.image, designWidth: f, alt: "", draggable: "false", style: { left: u * m, top: p * m, width: y * m, height: b * m } });
}
function O3({ name: c, label: f, x: m, y: u = 884, size: p = 48, iconSize: y = p, active: b, onClick: A, className: g = "", dialog: C, colored: M = !1 }) {
  return /* @__PURE__ */ o.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: i3(m, u, p, p),
      "aria-label": f,
      "aria-pressed": b,
      "aria-haspopup": C ? "dialog" : void 0,
      "aria-controls": C,
      onClick: A,
      children: /* @__PURE__ */ o.jsx(m8, { name: c, colored: M, style: { width: y, height: y } })
    }
  );
}
function Qu({ snapshot: c, store: f, onClose: m, onFeedback: u, onOpenImmersive: p, splitLibrary: y = !1 }) {
  const b = R6.useId(), { session: A, values: g } = c, C = Math.max(0, Math.min(Ze.length - 1, A.trackIndex)), M = Ze[C], T = n3.some((k) => k.key === A.musicTab) ? A.musicTab : "recommend", Y = Math.max(0, Math.min(299, A.musicProgress ?? 103)), U = Y <= 103 ? Y / 103 * 180 : 180 + (Y - 103) / 196 * 340, $ = Z.useRef(null), n1 = Z.useRef(null), X = Z.useRef(null), [H, K] = Z.useState(0), r1 = (k) => u == null ? void 0 : u(k);
  Z.useLayoutEffect(() => {
    const k = $.current;
    k.scrollTop = l8.get(f) || 0;
    const J = k.scrollHeight - k.clientHeight;
    return K(J > 0 ? k.scrollTop / J : 0), () => l8.set(f, k.scrollTop);
  }, [f]);
  const v1 = (k) => {
    f.selectMusicTrack(k), r1(k === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${Ze[k].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, W = () => {
    f.setSession("playing", !A.playing), r1("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, y1 = (k) => {
    f.setSession("musicTab", k), k !== "recommend" && r1(`已选择「${n3.find((J) => J.key === k).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, P = (k) => {
    const J = n3.findIndex((f1) => f1.key === T), l1 = k.key === "Home" ? 0 : k.key === "End" ? n3.length - 1 : k.key === "ArrowRight" ? (J + 1) % n3.length : k.key === "ArrowLeft" ? (J + n3.length - 1) % n3.length : -1;
    l1 < 0 || (k.preventDefault(), y1(n3[l1].key), n1.current.querySelectorAll('[role="tab"]')[l1].focus({ preventScroll: !0 }));
  }, O = (k) => {
    k.target.closest("input") || (k.key === "ArrowUp" || k.key === "ArrowDown" ? (k.preventDefault(), f.set("mediaVolume", g.mediaVolume + (k.key === "ArrowUp" ? 1 : -1)), r1(`媒体音量：${f.getSnapshot().values.mediaVolume}`)) : k.target === k.currentTarget && k.key === " " && (k.preventDefault(), W()));
  }, s1 = (k) => {
    const J = k.currentTarget, l1 = J.scrollHeight - J.clientHeight;
    l8.set(f, J.scrollTop), K(l1 > 0 ? J.scrollTop / l1 : 0);
  }, F = (k) => {
    if (!X.current) return;
    const J = $.current, l1 = J.getBoundingClientRect().height / J.clientHeight, f1 = J.clientHeight - 120, A1 = Math.max(0, Math.min(1, X.current.fraction + (k.clientY - X.current.y) / l1 / f1));
    J.scrollTop = A1 * (J.scrollHeight - J.clientHeight);
  };
  return /* @__PURE__ */ o.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (k) => {
    k.key === "Escape" && m && (k.preventDefault(), k.stopPropagation(), m());
  }, children: [
    /* @__PURE__ */ o.jsxs("button", { hidden: y, type: "button", className: "hmi-music-source", style: i3(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => r1("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ o.jsx(b8, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ o.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ o.jsx(m8, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    p && !y && /* @__PURE__ */ o.jsx(
      O3,
      {
        name: "fullscreen",
        label: "全屏播放器",
        x: 532,
        y: 112,
        className: "hmi-music-fullscreen",
        dialog: "hmi-immersive-player",
        colored: !0,
        onClick: p
      }
    ),
    /* @__PURE__ */ o.jsxs("div", { hidden: y, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${A.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: O, children: [
      /* @__PURE__ */ o.jsx("div", { className: "hmi-music-current-cover", style: i3(140, 206, 360, 360), children: /* @__PURE__ */ o.jsx(yi, { track: M, size: 360 }) }),
      /* @__PURE__ */ o.jsxs("div", { className: `hmi-music-current-title${M.vip ? " has-vip" : ""}`, style: i3(M.vip ? 108 : 60, 606, M.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ o.jsx("h1", { title: M.title.replace(`
`, " "), children: M.title.replace(`
`, " ") }),
        M.vip && /* @__PURE__ */ o.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "hmi-music-artist", style: i3(170, 662, 300, 36), children: M.artist || "已选择歌单" }),
      /* @__PURE__ */ o.jsx(O3, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => r1("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ o.jsx(O3, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!A.musicAccompaniment, onClick: () => {
        f.setSession("musicAccompaniment", !A.musicAccompaniment), r1("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-music-progress", style: i3(60, 798, 520, 8), children: [
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-progress-fill", style: { width: U } }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, U - 8) } }),
        /* @__PURE__ */ o.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: Y, "aria-label": "播放进度预览", "aria-valuetext": n8(Y), onChange: (k) => f.setSession("musicProgress", Number(k.target.value)), onPointerUp: () => r1("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ o.jsx("span", { className: "hmi-music-time", style: i3(60, 814, 55, 30), children: n8(Y) }),
      /* @__PURE__ */ o.jsx("span", { className: "hmi-music-time hmi-music-duration", style: i3(525, 814, 55, 30), children: M.durationSeconds === null ? "--:--" : n8(M.durationSeconds) }),
      /* @__PURE__ */ o.jsx(
        O3,
        {
          name: A.musicLiked ? "like-filled" : "like",
          label: A.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!A.musicLiked,
          onClick: () => {
            f.setSession("musicLiked", !A.musicLiked), r1(A.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ o.jsx(O3, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => v1((C + Ze.length - 1) % Ze.length) }),
      /* @__PURE__ */ o.jsx(O3, { name: A.playing ? "pause" : "play", label: A.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!A.playing, onClick: W }),
      /* @__PURE__ */ o.jsx(O3, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => v1((C + 1) % Ze.length) }),
      /* @__PURE__ */ o.jsx(O3, { name: "loop", label: "循环播放", x: 532, active: !!A.musicLoop, onClick: () => {
        f.setSession("musicLoop", !A.musicLoop), r1(A.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: n1, onKeyDown: P, children: n3.map((k) => /* @__PURE__ */ o.jsx(
      "button",
      {
        type: "button",
        id: `${b}-tab-${k.key}`,
        role: "tab",
        "aria-selected": T === k.key,
        "aria-controls": b,
        tabIndex: T === k.key ? 0 : -1,
        style: i3(k.x, 115, k.width, 49),
        onClick: () => y1(k.key),
        children: k.label
      },
      k.key
    )) }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-music-scroll", id: b, role: "tabpanel", "aria-labelledby": `${b}-tab-${T}`, ref: $, tabIndex: 0, onScroll: s1, children: /* @__PURE__ */ o.jsxs("div", { className: "hmi-music-scroll-content", children: [
      Fu.map((k) => /* @__PURE__ */ o.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${k.className}`, style: { left: k.x }, onClick: () => r1(`「${k.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ o.jsx("strong", { children: k.name }),
        /* @__PURE__ */ o.jsx("span", { children: k.description }),
        k.play && /* @__PURE__ */ o.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ o.jsx(m8, { name: "card-play" }) })
      ] }, k.name)),
      /* @__PURE__ */ o.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ o.jsx("div", { className: "hmi-music-playlists", children: Ze.slice(1).map((k) => /* @__PURE__ */ o.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${k.title.replace(`
`, " ")}`, "aria-pressed": C === k.id, onClick: () => v1(k.id), children: [
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ o.jsx(yi, { track: k }) }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-playlist-title", children: k.title })
      ] }, k.id)) })
    ] }) }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + H * 652 }, onPointerDown: (k) => {
      X.current = { y: k.clientY, fraction: H }, k.currentTarget.setPointerCapture(k.pointerId), k.preventDefault();
    }, onPointerMove: F, onPointerUp: () => {
      X.current = null;
    }, onPointerCancel: () => {
      X.current = null;
    } })
  ] });
}
const Yu = R6.memo(Qu), ot = "/hmi-assets/apps-20261112/music/immersive/", r4 = [0, 2.5, 6.5], Gu = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], bi = (c) => c >= r4[2] ? 2 : c >= r4[1] ? 1 : 0;
function l4({ src: c }) {
  return /* @__PURE__ */ o.jsx("img", { src: c, alt: "", draggable: "false" });
}
function Vu({ liked: c, onToggleFavorite: f, onClose: m }) {
  const u = Z.useRef(null), p = Z.useRef(null), y = Z.useRef(null), b = Z.useRef(), [A, g] = Z.useState(!0), [C, M] = Z.useState(!0), [T, Y] = Z.useState(0);
  function U(K = C) {
    window.clearTimeout(b.current), g(!0), K && (b.current = window.setTimeout(() => g(!1), 2e3));
  }
  Z.useLayoutEffect(() => {
    p.current.focus({ preventScroll: !0 });
  }, []), Z.useEffect(() => {
    const K = u.current;
    return K.paused && K.play().catch(() => M(!1)), () => {
      window.clearTimeout(b.current), K.pause();
    };
  }, []);
  function $() {
    const K = u.current;
    K.paused ? K.play().catch(() => M(!1)) : K.pause();
  }
  function n1(K) {
    const r1 = u.current;
    if (!r1.readyState) return;
    const v1 = (bi(r1.currentTime) + K + r4.length) % r4.length;
    r1.currentTime = r4[v1], Y(v1), U();
  }
  function X(K) {
    if (K.stopPropagation(), K.key === "Escape") {
      K.preventDefault(), m();
      return;
    }
    U(), K.key === "Tab" && (K.shiftKey && K.target === p.current ? (K.preventDefault(), y.current.focus()) : !K.shiftKey && K.target === y.current && (K.preventDefault(), p.current.focus()));
  }
  const H = ji(ot + "lyric-poster.webp");
  return /* @__PURE__ */ o.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${H}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": A,
      onPointerMove: () => U(),
      onPointerDown: () => U(),
      onFocus: () => U(),
      onKeyDown: X,
      children: [
        /* @__PURE__ */ o.jsx(
          "video",
          {
            ref: u,
            className: "hmi-immersive-motion",
            src: ot + "lyric-motion.mp4?v=smooth-light",
            poster: H,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (K) => Y(bi(K.currentTarget.currentTime)),
            onPlaying: () => {
              M(!0), U(!0);
            },
            onPause: () => {
              M(!1), U(!1);
            }
          }
        ),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-immersive-lyric-text", children: Gu[T] }),
        /* @__PURE__ */ o.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ o.jsx("button", { ref: p, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: m, children: /* @__PURE__ */ o.jsx(l4, { src: ot + "close.svg" }) }),
          /* @__PURE__ */ o.jsx(j2, { className: "hmi-immersive-cover", src: ot + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ o.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ o.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ o.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: f, children: /* @__PURE__ */ o.jsx(l4, { src: p8 + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-label": C ? "暂停" : "播放", onClick: $, children: /* @__PURE__ */ o.jsx(l4, { src: C ? ot + "pause.svg" : p8 + "play.svg" }) }),
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => n1(-1), children: /* @__PURE__ */ o.jsx(l4, { src: ot + "previous.svg" }) }),
            /* @__PURE__ */ o.jsx("button", { ref: y, type: "button", "aria-label": "下一句歌词", onClick: () => n1(1), children: /* @__PURE__ */ o.jsx(l4, { src: ot + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const Xu = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function Ku({ open: c, snapshot: f, store: m, onClose: u }) {
  const p = Z.useRef(null);
  Z.useEffect(() => {
    var A;
    if (!c) return;
    const b = document.activeElement;
    return (A = p.current.querySelector("input")) == null || A.focus({ preventScroll: !0 }), () => {
      const g = b != null && b.isConnected && b.matches('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') && !b.closest("[hidden],[inert]") ? b : document.querySelector('.hmi-dock button[aria-label="音量调节"]');
      g == null || g.focus({ preventScroll: !0 });
    };
  }, [c]);
  const y = (b) => {
    if (b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), u()), b.key !== "Tab") return;
    const A = [...p.current.querySelectorAll("input")], g = A.indexOf(document.activeElement);
    b.shiftKey && g === 0 ? (b.preventDefault(), A[A.length - 1].focus()) : !b.shiftKey && g === A.length - 1 && (b.preventDefault(), A[0].focus());
  };
  return /* @__PURE__ */ o.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (b) => {
    b.target === b.currentTarget && u();
  }, children: /* @__PURE__ */ o.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: p, onKeyDown: y, children: Xu.map(([b, A, g], C) => {
    const M = b === "mediaVolume" && f.session.muted ? 0 : f.values[b];
    return /* @__PURE__ */ o.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + C * 112 }, children: [
      /* @__PURE__ */ o.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * M / 100 } }),
      /* @__PURE__ */ o.jsx("img", { className: M < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ o.jsx("span", { className: "hmi-volume-channel-label", style: { color: M < 20 ? "#fff" : "#000" }, children: A }),
      /* @__PURE__ */ o.jsx("output", { "aria-hidden": "true", children: M }),
      /* @__PURE__ */ o.jsx("input", { type: "range", "aria-label": `${A}音量`, min: "0", max: "100", step: "1", value: M, onChange: (T) => m.set(b, Number(T.target.value)) })
    ] }, b);
  }) }) });
}
const qe = "/hmi-assets/settings/", T2 = "/hmi-assets/apps-20261112/", be = (c, f) => ({ src: c, ...f }), n4 = (c, f) => be(c, { priority: "auto", ...f }), x8 = {
  sport: qe + "cars/sport-r6",
  eco: qe + "cars/eco-047-v16",
  comfort: qe + "cars/comfort-047-v9",
  performance: qe + "cars/performance-047-v16",
  snow: qe + "cars/snow-047-v10"
}, qi = {
  sport: qe + "cars/sport-047-day-v3",
  eco: qe + "cars/eco-047-day-v3",
  comfort: qe + "cars/comfort-047-day-v4",
  performance: qe + "cars/performance-047-day-v4",
  snow: qe + "cars/snow-047-day-v4"
};
function fr(c) {
  const f = Object.values(qi), m = f.includes(c) ? f : Object.values(x8), u = m.indexOf(c);
  return u < 0 ? [] : [...m.slice(u + 1), ...m.slice(0, u)].map((p) => be(p + ".webp"));
}
const Ju = ["music", "weather", "surround", "seat", "climate", "apps"], $u = "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw", xi = [1724, 3840].map((c) => [`${T2}seat/seats-${c}.png`, c]), Wu = "min(117.4vw, 208.7vh)", wi = [2254, 4508, 8360].map((c) => [
  `${T2}weather/${c === 8360 ? "background.png" : `background-${c}.png`}`,
  c
]);
function s3(c, f, m, u) {
  const p = (b, A) => be(`${qe}cars/${b}${m ? "-light" : ""}.webp`, { designWidth: A }), y = (b, A) => be(`${qe}${b}/${A}${m ? "-light.webp" : ".png"}`);
  switch (`${c}/${f}`) {
    case "driving/main": {
      const b = m ? qi : x8;
      return [be((Object.hasOwn(b, u) ? b[u] : b.sport) + ".webp")];
    }
    case "energy/charge":
      return [p("charge", 1448)];
    case "energy/discharge":
      return [p("discharge", 1448)];
    case "system/main":
      return [p("system", 1448)];
    case "lights/ambient":
      return [y("detail-light-energy", "cabin")];
    case "sound/effects":
      return [y("detail-sound", "sound-interior"), be(`${qe}detail-sound/sound-wave.png`), be(`${qe}detail-sound/sound-glow.png`)];
    case "devices/main":
      return ["devices-interior", "devices-shadow"].map((b) => y("detail-sound", b));
    case "assist/active":
      return ["forward-collision", "emergency-braking", "emergency-steering"].map((b) => y("detail-driving", b));
    default:
      return [];
  }
}
function dr(c, f, m, u) {
  switch (c) {
    case "quick":
      return [
        ...s3("energy", "charge", m, u),
        ...s3("driving", "main", m, u)
      ];
    case "lights":
      return f === "exterior" ? s3("lights", "ambient", m, u) : [];
    case "energy":
      return [
        ...s3("energy", f === "charge" ? "discharge" : "charge", m, u),
        ...s3("driving", "main", m, u)
      ];
    // DrivingArtwork schedules stills after the current film has buffered.
    // Assist illustrations wait for explicit navigation intent.
    case "driving":
      return [];
    case "devices":
      return s3("system", "main", m, u);
    case "sound":
      return f === "volume" ? s3("sound", "effects", m, u) : [];
    default:
      return [];
  }
}
function _2(c, f) {
  switch (c) {
    case "map":
      return [
        be(f ? "/hmi-assets/bitmaps/map-light.webp" : "/hmi-assets/bitmaps/map.png"),
        n4("/hmi-assets/bitmaps/map-position.png")
      ];
    case "music":
      return Ze.map(({ image: m, artworkSize: u }, p) => (p ? n4 : be)(m, { designWidth: u }));
    case "immersive":
      return ["lyric-poster", "stupid-love"].map((m) => be(`${T2}music/immersive/${m}.webp`));
    case "seat":
      return [f ? be(`${T2}seat/seats-light.webp`) : be(xi[0][0], {
        candidates: xi,
        sizes: $u
      }), be(`${T2}seat/background${f ? "-light.webp" : ".png"}`)];
    case "climate":
      return [
        be(`${T2}climate/background${f ? "-light.webp" : ".png"}`, { designWidth: 1920 }),
        n4(`${T2}climate/overlay${f ? "-light.webp" : ".svg"}`),
        ...["foot", "face", "windshield"].map((m) => n4(`${T2}climate/${m}.png`, { designWidth: 1920 }))
      ];
    case "surround":
      return [
        be(`${T2}surround/ground.png`, { designWidth: 610 }),
        ...["camera-front", "wheel-left-ground", "wheel-right-ground"].map((m) => n4(`${T2}surround/${m}.png`))
      ];
    case "weather":
      return [be(wi[0][0], { candidates: wi, sizes: Wu })];
    case "apps":
      return [be("/hmi-assets/app-center/background@2x.png")];
    default:
      return [];
  }
}
const U6 = [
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
], pr = {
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
}, Iu = {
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
}, Ai = (c) => JSON.parse(JSON.stringify(c));
function f4(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(f4), Object.freeze(c)), c;
}
const U3 = f4({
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
  ...Iu
}), i4 = f4({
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
f4(Object.fromEntries(
  Object.entries(U3).map(([c, f]) => [c, f.default])
));
const h8 = ["frontLeft", "frontRight", "rearLeft", "rearRight"], i8 = (c, f) => Math.abs(c - f) < 1e-4;
function Si(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function Pu(c, f) {
  return f.reduce((m, u) => m == null ? void 0 : m[u], c);
}
function er(c, f) {
  return c.reduceRight((m, u) => ({ [u]: m }), f);
}
function tr(c, f = 0.1) {
  const m = h8.map((u) => c[u]);
  return m.every((u) => i8(u, 0)) ? "closed" : m.every((u) => i8(u, 1)) ? "open" : m.every((u) => i8(u, f)) ? "vent" : "mixed";
}
function Jt(c, f, m = U3) {
  const u = Object.prototype.hasOwnProperty.call(m, c) ? m[c] : null;
  if (!u) throw new RangeError(`Unknown HMI setting: ${c}`);
  if (u.type === "boolean") {
    if (typeof f != "boolean") throw new TypeError(`${c} requires a boolean`);
    return f;
  }
  if (u.type === "choice") {
    if (!u.choices.includes(f)) throw new RangeError(`Unknown ${c} option: ${f}`);
    return f;
  }
  const p = typeof f == "string" && f.trim() ? Number(f) : f;
  if (typeof p != "number" || !Number.isFinite(p)) throw new TypeError(`${c} requires a finite number`);
  const y = Math.max(u.min, Math.min(u.max, p));
  return u.min + Math.round((y - u.min) / u.step) * u.step;
}
function ar({ scene: c, initialValues: f = {}, initialSession: m = {}, initialNavigation: u = {}, ventPosition: p = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(p) || p <= 0 || p >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const y = Object.fromEntries(Object.entries(U3).filter(([, O]) => !O.scene).map(([O, s1]) => [O, s1.default]));
  for (const [O, s1] of Object.entries(f)) {
    const F = Jt(O, s1);
    if (U3[O].scene)
      throw new TypeError(`Initialize ${O} through VehicleScene.initialState`);
    y[O] = F;
  }
  const b = Object.fromEntries(Object.entries(i4).map(([O, s1]) => [O, s1.default]));
  for (const [O, s1] of Object.entries(m)) b[O] = Jt(O, s1, i4);
  const A = U3.mediaVolume;
  let g = A ? y.mediaVolume > A.min ? y.mediaVolume : A.default : null;
  A && y.mediaVolume <= A.min && (b.muted = !0);
  const C = new Map(U6.map((O) => [O.key, O])), M = {
    category: C.has(u.category) ? u.category : "quick",
    subpages: Object.fromEntries(U6.map((O) => {
      var F;
      const s1 = (F = u.subpages) == null ? void 0 : F[O.key];
      return [O.key, O.tabs.some((k) => k.key === s1) ? s1 : O.tabs[0].key];
    }))
  }, T = /* @__PURE__ */ new Map();
  function Y(O, s1) {
    const F = C.get(O);
    if (!F) throw new RangeError(`Unknown settings category: ${O}`);
    const k = s1 ?? M.subpages[O];
    if (!F.tabs.some((J) => J.key === k)) throw new RangeError(`Unknown ${O} settings tab: ${k}`);
    return `${O}/${k}`;
  }
  const U = /* @__PURE__ */ new Set();
  let $ = !1, n1 = c.getSnapshot(), X, H;
  function K() {
    if ($) return;
    const O = JSON.stringify([y, b, M, n1.id, n1.state]);
    if (O === X) return;
    X = O;
    const s1 = Ai(n1.state), F = { ...y };
    for (const [k, J] of Object.entries(U3)) {
      const l1 = Si(J);
      if (!l1) continue;
      const f1 = Pu(s1, l1.path);
      F[k] = Jt(k, J.type === "range" ? Number((f1 * l1.scale).toFixed(6)) : f1);
    }
    H = f4({
      values: F,
      vehicle: s1,
      windowMode: tr(s1.windows, p),
      sceneId: n1.id,
      session: { ...b },
      navigation: Ai(M)
    });
    for (const k of U) k(H);
  }
  K();
  const r1 = c.subscribe((O) => {
    n1 = O, K();
  });
  function v1(O, s1) {
    if ($) return H;
    const F = Jt(O, s1), k = U3[O];
    if (k.scene) {
      const J = Si(k), l1 = er(J.path, k.type === "range" ? F / J.scale : F);
      O === "sunroof" && (l1.sunroofVent = !1), c.setState(l1);
    } else
      y[O] = F, O === "mediaVolume" && (F > A.min ? (g = F, b.muted = !1) : b.muted = !0), K();
    return H;
  }
  function W(O, s1) {
    if ($) return H;
    if (!h8.includes(O)) throw new RangeError(`Unknown vehicle window: ${O}`);
    if (!Number.isFinite(s1)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [O]: Math.max(0, Math.min(1, s1)) } }), H;
  }
  function y1(O) {
    if ($) return H;
    const s1 = { "windows.open": 1, "windows.close": 0, "windows.vent": p };
    if (Object.prototype.hasOwnProperty.call(s1, O))
      c.setState({ windows: Object.fromEntries(h8.map((F) => [F, s1[O]])) });
    else if (O === "lock" || O === "unlock")
      c.setState({ locked: O === "lock" });
    else if (O === "trunk.open" || O === "trunk.close")
      c.setState({ doors: { trunk: O === "trunk.open" ? 1 : 0 } });
    else if (O === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${O}`);
    return H;
  }
  function P(O, s1) {
    if ($) return H;
    const F = Jt(O, s1, i4);
    return O === "muted" && A && (F && y.mediaVolume > A.min && (g = y.mediaVolume), !F && y.mediaVolume <= A.min && (y.mediaVolume = g)), b[O] = F, K(), H;
  }
  return {
    getSnapshot: () => H,
    subscribe(O) {
      return $ ? () => {
      } : (U.add(O), O(H), () => U.delete(O));
    },
    set: v1,
    setSession: P,
    selectMusicTrack(O) {
      return $ || (b.trackIndex = Jt("trackIndex", O, i4), b.musicProgress = b.trackIndex === 0 ? i4.musicProgress.default : 0, K()), H;
    },
    toggleMute() {
      return P("muted", !b.muted);
    },
    navigate(O, s1) {
      if ($) return H;
      const F = Y(O, s1).slice(O.length + 1);
      return M.category = O, M.subpages[O] = F, K(), H;
    },
    getScroll(O, s1) {
      return T.get(Y(O, s1)) ?? 0;
    },
    setScroll(O, s1, F) {
      if (!$) {
        if (!Number.isFinite(F)) throw new TypeError("Settings scroll position requires a finite number");
        T.set(Y(O, s1), Math.max(0, F));
      }
    },
    toggle(O) {
      var s1;
      if ($) return H;
      if (((s1 = U3[O]) == null ? void 0 : s1.type) !== "boolean") throw new TypeError(`${O} is not a toggle`);
      return v1(O, !H.values[O]);
    },
    setWindow: W,
    command: y1,
    dispose() {
      $ || ($ = !0, r1(), U.clear());
    }
  };
}
let g8, _6, s8 = 0;
function c8() {
  var c;
  if (!_6) {
    const f = (c = document.querySelector('meta[name="hmi-screens"]')) == null ? void 0 : c.content;
    _6 = (s8 && f ? import(
      /* @vite-ignore */
      f + "?retry=" + s8
    ) : import("./secondary-screens-Qgr705Mt.js")).then((u) => g8 = u).catch((u) => {
      throw s8++, _6 = null, u;
    });
  }
  return _6;
}
const Hi = (c) => `/hmi-assets/bitmaps/${c}.png`, Fi = "/hmi-assets/bitmaps/purple-vehicle-preview", lr = "/hmi-assets/bitmaps/approved-vehicle-home";
function u8({ source: c = Fi, fallbackSource: f = Hi("purple-vehicle-reference"), fetchPriority: m = "low", ...u }) {
  const [p, y] = Z.useState(0);
  return /* @__PURE__ */ o.jsxs("picture", { children: [
    p === 0 && /* @__PURE__ */ o.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ o.jsx(
      "img",
      {
        ...u,
        src: p < 2 ? `${c}.webp` : f,
        decoding: "async",
        fetchPriority: m,
        onError: () => y((b) => Math.min(b + 1, 2))
      }
    )
  ] });
}
const j6 = (c) => Z6(`/hmi-assets/icons/${c}.svg`), s4 = ["single", "dual", "triple", "map"], z6 = Ju, Li = new Set(U6.map((c) => c.key)), nr = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], ir = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", x2 = R6.memo(function({ active: f, children: m }) {
  const u = Z.useRef(!1);
  return f && (u.current = !0), u.current ? m : null;
}, (c, f) => !c.active && !f.active), sr = R6.memo(Hu);
function cr({ weights: c }) {
  return /* @__PURE__ */ o.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const ur = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function rr({ scene: c, snapshot: f, opacity: m, active: u, onFeedback: p }) {
  const y = f.state, b = (A, g) => {
    const C = y.doors[A] ? 0 : 1;
    if (C && y.locked) {
      p("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [A]: C } }), p(`${g}状态：${C ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ o.jsxs("div", { className: "hmi-vehicle-controls", inert: !u, style: { opacity: m }, children: [
    ur.map(([A, g, C, M]) => /* @__PURE__ */ o.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: C, top: M },
        "aria-pressed": !!y.doors[A],
        onClick: () => b(A, g),
        children: g
      },
      A
    )),
    /* @__PURE__ */ o.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": y.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": y.locked,
        onClick: () => {
          c.setState({ locked: !y.locked }), p(y.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: y.locked ? /* @__PURE__ */ o.jsx("img", { src: j6("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ o.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
          /* @__PURE__ */ o.jsx("rect", { x: "12", y: "21", width: "24", height: "18", rx: "3" }),
          /* @__PURE__ */ o.jsx("path", { d: "M16 21v-5a8 8 0 0 1 15.5-3" }),
          /* @__PURE__ */ o.jsx("circle", { cx: "24", cy: "30", r: "1" })
        ] })
      }
    ),
    /* @__PURE__ */ o.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-charge",
        "aria-label": "充电口",
        "aria-pressed": y.chargePort,
        onClick: () => {
          if (!y.chargePort && y.locked) {
            p("车辆已上锁，请先解锁。");
            return;
          }
          c.setState({ chargePort: !y.chargePort }), p(y.chargePort ? "充电口状态：关闭。" : "充电口状态：打开。");
        },
        children: /* @__PURE__ */ o.jsx("img", { src: j6("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ o.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!y.doors.trunk, onClick: () => b("trunk", "后备门"), children: /* @__PURE__ */ o.jsx("img", { src: j6("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function r8(c, f = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: f, visibility: f <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function or() {
  const c = new URLSearchParams(location.search), f = c.get("app") === "music" ? "music" : Object.prototype.hasOwnProperty.call(De, c.get("mode")) ? c.get("mode") : "triple", m = c.has("capture"), [u, p] = Z.useState(f), [y, b] = Z.useState(() => ({ ...De[f], mode: f, settled: !0 })), [A, g] = Z.useState(1), [C, M] = Z.useState(() => window.devicePixelRatio || 1), [T, Y] = Z.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [U] = Z.useState(() => new hi({ initialState: { locked: !1 } })), [$, n1] = Z.useState(() => U.getSnapshot()), [X] = Z.useState(() => new hi({ initialState: { locked: !1 } })), [H] = Z.useState(() => {
    const d = c.get("settings"), w = c.get("drive");
    return ar({
      scene: X,
      initialNavigation: { category: d, subpages: { [d]: c.get("tab") } },
      initialValues: d === "driving" ? {
        ...Object.hasOwn(x8, w) ? { drivingMode: w } : {},
        ...c.get("theme") === "light" ? { systemTheme: "light" } : {}
      } : {}
    });
  }), K = Z.useSyncExternalStore(H.subscribe, H.getSnapshot), { playing: r1, temperature: v1, trackIndex: W, muted: y1 } = K.session, P = K.navigation.category, O = K.values.systemTheme === "light" ? "light" : "dark", s1 = O === "light" ? "/hmi-assets/bitmaps/map-light.webp" : Hi("map"), [F, k] = Z.useState(Li.has(c.get("settings")) && !z6.includes(c.get("app"))), [J, l1] = Z.useState(c.get("app") !== "music" && z6.includes(c.get("app")) ? c.get("app") : null), [f1, A1] = Z.useState(() => g8), [z, j] = Z.useState(!1), G = !!(F || J), t1 = Z.useCallback(() => {
    j(!1), c8().then(A1, () => j(!0));
  }, []);
  Z.useEffect(() => {
    G && !f1 && t1();
  }, [G, f1, t1]);
  const a1 = !!(f1 && F), h = f1 ? J : null, { Settings: D, WeatherApp: V, SurroundApp: e1, SeatApp: m1, ClimateApp: g1, AppCenterApp: B1 } = f1 || {}, [q1, j1] = Z.useState(c.get("volume") === "1"), [me, He] = Z.useState(!1), ft = Z.useRef(null), d4 = Z.useCallback((d) => {
    ft.current = d.currentTarget, He(!0);
  }, []), N2 = Z.useCallback(() => {
    He(!1), requestAnimationFrame(() => {
      var d;
      return (d = ft.current) == null ? void 0 : d.focus({ preventScroll: !0 });
    });
  }, []), dt = Z.useRef(location.href), pt = Z.useRef(null), p4 = Z.useRef(null), de = Z.useRef(null), mt = Z.useRef(null), Z3 = Z.useRef(null), q3 = Z.useRef(null), ht = Z.useRef(null), Me = h || (a1 ? "settings" : u === "music" ? "music" : "home"), xe = Z.useRef(Me);
  Z.useLayoutEffect(() => {
    const d = xe.current;
    if (d === Me) return;
    let w = "dock";
    d === "climate" && Me === "seat" ? w = "next-tab" : d === "seat" && Me === "climate" ? w = "previous-tab" : d !== "home" && Me !== "home" && (w = "peer"), ht.current.dataset.navigation = w, xe.current = Me;
  }, [Me]);
  const We = Z.useRef(null), gt = Z.useRef(null), o2 = Z.useRef(null), we = Z.useRef(null), Ie = Z.useRef(null), c3 = Z.useRef(!1), [he, F6] = Z.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), G1 = he.progress > 1e-3 || he.target === 1 || he.dragging, Ae = G1 || Me === "apps" || Me === "weather", w2 = Me === "home" && u === "single", I1 = Z.useCallback((d) => {
    var Q, I;
    d && !((Q = We.current) != null && Q.getSnapshot().progress) && (o2.current = document.activeElement), (I = We.current) == null || I.setOpen(d);
    const w = new URL(location.href);
    d ? w.searchParams.set("panel", "control") : w.searchParams.delete("panel"), history.replaceState(null, "", w);
  }, []), O2 = Z.useCallback(() => I1(!1), [I1]);
  Z.useEffect(() => {
    const d = matchMedia("(prefers-reduced-motion: reduce)"), w = uc({ initialOpen: c.get("panel") === "control", reducedMotion: d.matches, onFrame: F6 });
    We.current = w;
    const Q = () => w.setReducedMotion(d.matches), I = () => document.hidden ? w.pause() : w.resume();
    return d.addEventListener("change", Q), document.addEventListener("visibilitychange", I), () => {
      d.removeEventListener("change", Q), document.removeEventListener("visibilitychange", I), w.dispose();
    };
  }, []), Z.useEffect(() => {
    var d, w, Q;
    if (he.settled) {
      if (he.progress === 1)
        o2.current || (o2.current = document.querySelector(".hmi-control-center-trigger")), (d = gt.current) == null || d.focus({ preventScroll: !0 });
      else if (o2.current || (w = gt.current) != null && w.contains(document.activeElement)) {
        const I = o2.current;
        o2.current = null, (Q = I != null && I.isConnected && I.tabIndex >= 0 && !I.closest("[hidden],[inert]") ? I : document.querySelector(".hmi-control-center-trigger")) == null || Q.focus({ preventScroll: !0 });
      }
    }
  }, [he.settled, he.progress]);
  const [U2, m4] = Z.useState(!1), [f2, u3] = Z.useState(null), [r3, A2] = Z.useState(!1), [H3, R2] = Z.useState(0), [Q6, e0] = Z.useState("正在加载 3D 车模…"), F3 = m && c.has("preview") && window.parent !== window, d2 = Z.useRef(null), t0 = Z.useRef(null), o3 = Z.useRef(null), [a0, h4] = Z.useState(!1), [Pe, l0] = Z.useState(!F3);
  Z.useEffect(() => {
    var w, Q, I;
    if (!Pe || f1 || G || (w = navigator.connection) != null && w.saveData || (I = (Q = navigator.connection) == null ? void 0 : Q.effectiveType) != null && I.endsWith("2g")) return;
    const d = setTimeout(() => {
      document.hidden || c8().then(A1, () => {
      });
    }, 450);
    return () => clearTimeout(d);
  }, [Pe, f1, G]);
  const ke = r3 && !f2 && $.status === "connected", S2 = !ke && u === "single" && y.weights.single > 0.999 && !G;
  Z.useLayoutEffect(() => {
    if (ke) return;
    const d = Mu(t0.current, () => h4(!0));
    return o3.current = d, () => {
      d.dispose(), o3.current = null;
    };
  }, [ke]), Z.useLayoutEffect(() => {
    var d;
    (d = o3.current) == null || d.update(S2, Pe);
  }, [S2, Pe]), Z.useEffect(() => {
    if (f2 !== "load" || !U2) return;
    const d = () => R2((w) => w + 1);
    return window.addEventListener("online", d, { once: !0 }), () => window.removeEventListener("online", d);
  }, [f2, U2]), Z.useLayoutEffect(() => {
    var c1;
    if (!F3) return;
    const d = window.location.origin, w = ({ origin: k1, source: J1, data: V1 }) => {
      k1 !== d || J1 !== window.parent || V1 === "hmi:activate-vehicle" && l0(!0);
    };
    window.addEventListener("message", w), window.parent.postMessage("hmi:runtime-ready", d);
    const Q = (c1 = q3.current) == null ? void 0 : c1.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let I = !1;
    const h1 = () => {
      I || (I = !0, window.parent.postMessage("hmi:interface-ready", d));
    };
    d2.current = h1;
    const o1 = window.setTimeout(h1, 1200);
    return !Q || Q.complete && Q.naturalWidth ? h1() : Q.addEventListener("load", h1, { once: !0 }), () => {
      window.clearTimeout(o1), Q == null || Q.removeEventListener("load", h1), window.removeEventListener("message", w), d2.current = null;
    };
  }, [F3]), Z.useEffect(() => {
    Pe && !G && De[u].panes.vehicle.opacity > 0 && y.panes.vehicle.opacity > 0.01 ? m4(!0) : U2 && !r3 && (window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), m4(!1), R2((w) => w + 1));
  }, [Pe, G, u, y.panes.vehicle.opacity, U2, r3]), Z.useEffect(() => {
    if (!U2) return;
    const d = new AbortController();
    let w;
    const Q = Z3.current;
    u3(null), A2(!1), e0("正在加载 3D 车模…");
    const I = () => {
      d.signal.aborted || u3((o1) => o1 || "context");
    };
    Q.addEventListener("webglcontextlost", I);
    async function h1() {
      var J1;
      const o1 = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, [{ createVehicleRenderer: c1 }] = await Promise.all([
        import(
          /* @vite-ignore */
          o1
        ),
        Bu(t0.current, d.signal)
      ]);
      if (d.signal.aborted) return;
      const k1 = await c1({
        createAccessMotion: Eu,
        canvas: Q,
        signal: d.signal,
        onLoadStatus: (V1) => {
          d.signal.aborted || e0(V1);
        },
        onFirstFrame: () => {
          var V1;
          d.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), A2(!0), (V1 = d2.current) == null || V1.call(d2));
        },
        invalidate: () => {
          var V1;
          return (V1 = de.current) == null ? void 0 : V1.invalidate();
        }
      });
      if (d.signal.aborted) {
        k1.dispose();
        return;
      }
      k1.setOrbitYaw(((J1 = o3.current) == null ? void 0 : J1.yaw) ?? 0), w = U.connect(k1);
    }
    return h1().catch((o1) => {
      d.signal.aborted || (console.error("HMI vehicle", o1), window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), u3(o1.code === "vehicle-gpu-unavailable" ? "unavailable" : "load"));
    }), () => {
      d.abort(), Q.removeEventListener("webglcontextlost", I), w == null || w();
    };
  }, [U2, H3, U]), Z.useLayoutEffect(() => {
    const d = y.panes.vehicle, w = d.opacity > 0 && d.x < 1920 && d.x + d.width > 0, Q = () => U.updateFrame({ ...y, theme: O, present: w && !a1 && !h && !document.hidden, display: { scale: A, pixelRatio: window.devicePixelRatio || 1 } });
    return Q(), document.addEventListener("visibilitychange", Q), () => document.removeEventListener("visibilitychange", Q);
  }, [y, A, U, a1, h, O]);
  const K1 = Z.useCallback((d) => Y(d), []), le = Z.useCallback(() => {
    k(!1);
    const d = new URL(location.href);
    d.searchParams.delete("settings"), d.searchParams.delete("tab"), history.replaceState(null, "", d);
  }, []), re = Z.useCallback(() => {
    const { category: d, subpages: w } = H.getSnapshot().navigation, Q = new URL(location.href);
    Q.searchParams.delete("app"), Q.searchParams.delete("volume"), Q.searchParams.set("settings", d), w[d] !== "main" ? Q.searchParams.set("tab", w[d]) : Q.searchParams.delete("tab"), history.replaceState(null, "", Q);
  }, [H]), Fe = Z.useCallback((d, w, Q) => {
    const { navigation: I, values: h1 } = H.getSnapshot();
    N6(s3(d, w ?? I.subpages[d], h1.systemTheme === "light", h1.drivingMode), Q);
  }, [H]), L2 = Z.useCallback((d, w) => {
    N6(_2(d, H.getSnapshot().values.systemTheme === "light"), w);
  }, [H]);
  Z.useEffect(() => {
    if (h !== "seat" && h !== "climate") return;
    const d = O === "light", w = h === "seat" ? "climate" : "seat";
    return P0(_2(h, d), _2(w, d));
  }, [h, O]), Z.useEffect(() => {
    if (a1 || me || G && !f1) return;
    const d = O === "light";
    if (h === "apps")
      return P0(_2("apps", d), [
        ..._2("map", d),
        ..._2("music", d)
      ], 350);
    if (!h) {
      if (u === "music")
        return P0([], _2("immersive", d), 480);
      if (u === "dual" || u === "map")
        return P0([], _2("music", d), 250);
      if (u === "single" && Pe)
        return P0([], [
          ..._2("map", d),
          _2("music", d)[0],
          ...s3("energy", "charge", d)
        ], 600);
    }
  }, [a1, h, me, u, O, Pe, G, f1]);
  const Y6 = Z.useCallback((d, w) => {
    d !== "map" && d !== "music" && !g8 && c8().then(A1, () => {
    }), d === "vehicle" ? Fe(H.getSnapshot().navigation.category, void 0, w) : L2(d, w);
  }, [H, Fe, L2]), Q3 = Z.useCallback((d = H.getSnapshot().navigation.category, w) => {
    O2(), He(!1), p4.current = document.activeElement, H.navigate(Li.has(d) ? d : "quick", w), Fe(d, w, "high"), k(!0), l1(null), j1(!1), re(), Y("设置更改会在本次会话中保留。");
  }, [H, re, Fe]), g4 = Z.useCallback((d, w) => {
    Fe(d, w, "high"), H.navigate(d, w), re();
  }, [H, re, Fe]), Se = Z.useCallback((d) => {
    var Q, I, h1, o1;
    if (!Object.prototype.hasOwnProperty.call(De, d)) return;
    d !== "single" && L2("map", "high"), O2(), He(!1), (I = (Q = document.activeElement) == null ? void 0 : Q.closest) != null && I.call(Q, ".hmi-settings, .hmi-fullscreen-app") && ((h1 = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || h1.focus({ preventScroll: !0 })), k(!1), l1(null), j1(!1), p(d), (o1 = de.current) == null || o1.setMode(d);
    const w = new URL(location.href);
    w.searchParams.set("mode", d), w.searchParams.delete("settings"), w.searchParams.delete("tab"), w.searchParams.delete("app"), w.searchParams.delete("volume"), history.replaceState(null, "", w);
  }, [L2]), Z2 = Z.useCallback(() => {
    var h1, o1, c1;
    const d = new URLSearchParams(location.search);
    He(!1), (h1 = We.current) == null || h1.setOpen(d.get("panel") === "control");
    const w = z6.includes(d.get("app")) ? d.get("app") : null;
    l1(w === "music" ? null : w), j1(d.get("volume") === "1");
    const Q = U6.find((k1) => k1.key === d.get("settings"));
    if (k(!!Q && !w), Q) {
      const k1 = (o1 = Q.tabs.find((J1) => J1.key === d.get("tab"))) == null ? void 0 : o1.key;
      H.navigate(Q.key, k1);
    }
    const I = w === "music" ? "music" : Object.prototype.hasOwnProperty.call(De, d.get("mode")) ? d.get("mode") : "triple";
    p(I), (c1 = de.current) == null || c1.setMode(I);
  }, [H]), ne = Z.useCallback((d) => {
    var I, h1, o1;
    if (!z6.includes(d)) return;
    L2(d, "high");
    const w = (h1 = (I = document.activeElement) == null ? void 0 : I.closest) == null ? void 0 : h1.call(I, ".hmi-seat-tabs,.hmi-climate-tabs");
    O2(), He(!1);
    const Q = new URL(location.href);
    Q.searchParams.has("app") || (dt.current = location.href, pt.current = document.activeElement), Q.searchParams.set("app", d), Q.searchParams.delete("settings"), Q.searchParams.delete("tab"), Q.searchParams.delete("volume"), history.replaceState(null, "", Q), d === "music" && (p("music"), (o1 = de.current) == null || o1.setMode("music")), l1(d === "music" ? null : d), k(!1), j1(!1), w && ["climate", "seat"].includes(d) && requestAnimationFrame(() => {
      var c1;
      (c1 = document.getElementById(`hmi-${d}-tab`)) == null || c1.focus({ preventScroll: !0 });
    }), Y(d === "apps" ? "应用中心" : d === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : d === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : d === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : d === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, [L2]), p2 = Z.useCallback(() => {
    const d = new URL(dt.current);
    d.searchParams.delete("app"), d.searchParams.delete("volume"), history.replaceState(null, "", d), Z2(), requestAnimationFrame(() => {
      const w = pt.current, Q = w != null && w.isConnected && !w.closest("[hidden],[inert]") ? w : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      Q == null || Q.focus({ preventScroll: !0 });
    });
  }, [Z2]), q2 = Z.useCallback(() => {
    j1(!1);
    const d = new URL(location.href);
    d.searchParams.delete("volume"), history.replaceState(null, "", d);
  }, []), H2 = Z.useCallback(() => {
    j1(!0);
    const d = new URL(location.href);
    d.searchParams.set("volume", "1"), history.replaceState(null, "", d);
  }, []);
  Z.useEffect(() => (window.addEventListener("popstate", Z2), () => window.removeEventListener("popstate", Z2)), [Z2]), Z.useEffect(() => {
    const d = matchMedia("(prefers-reduced-motion: reduce)"), w = sc({ initialMode: f, reducedMotion: d.matches, onFrame(c1) {
      var k1;
      c1.settled && ((k1 = U.frame) != null && k1.settled) && c1.mode === U.frame.mode ? U.updateFrame({ ...U.frame, time: c1.time, delta: c1.delta }) : b(c1);
    } });
    de.current = w, U.setInvalidator(w.invalidate);
    const Q = U.subscribe((c1) => {
      var k1;
      n1(c1), (k1 = w.invalidate) == null || k1.call(w);
    }), I = () => w.setReducedMotion(d.matches), h1 = () => document.hidden ? w.pause() : w.resume();
    d.addEventListener("change", I), document.addEventListener("visibilitychange", h1);
    const o1 = (c1) => {
      var J1;
      if (c1.defaultPrevented) return;
      const k1 = new URLSearchParams(location.search);
      if (k1.has("volume")) {
        c1.key === "Escape" && (c1.preventDefault(), q2());
        return;
      }
      if (c1.key === "Escape" && (((J1 = We.current) == null ? void 0 : J1.getSnapshot().progress) > 0 || k1.has("panel"))) {
        c1.preventDefault(), O2();
        return;
      }
      if (c1.key === "Escape" && k1.has("app")) {
        c1.preventDefault(), p2();
        return;
      }
      if (c1.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        c1.preventDefault(), le();
        const V1 = p4.current, Qe = V1 != null && V1.isConnected && !V1.closest(".hmi-settings, [hidden], [inert]") ? V1 : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        Qe == null || Qe.focus({ preventScroll: !0 });
        return;
      }
      c1.target instanceof Element && c1.target.closest("input,textarea,select") || c1.metaKey || c1.ctrlKey || c1.altKey || ["1", "2", "3", "4"].includes(c1.key) && (c1.preventDefault(), Se(s4[Number(c1.key) - 1]));
    };
    return window.addEventListener("keydown", o1), window.hmi = {
      setMode: Se,
      openSettings: Q3,
      closeSettings: le,
      openApp: ne,
      closeApp: p2,
      openVolume: H2,
      closeVolume: q2,
      openControlCenter: () => I1(!0),
      closeControlCenter: O2,
      getSnapshot: () => ({ layout: w.getSnapshot(), vehicle: U.getSnapshot(), settings: H.getSnapshot() }),
      scene: U,
      settings: H,
      connectVehicleRenderer(c1) {
        var V1;
        const k1 = typeof c1 == "function" ? c1({ canvas: Z3.current, scene: U }) : c1, J1 = U.connect(k1);
        return w.setContinuous(!!k1), (V1 = w.invalidate) == null || V1.call(w), () => {
          J1(), w.setContinuous(U.getSnapshot().status === "connected");
        };
      }
    }, () => {
      d.removeEventListener("change", I), document.removeEventListener("visibilitychange", h1), window.removeEventListener("keydown", o1), Q(), H.dispose(), X.dispose(), w.dispose(), U.dispose(), delete window.hmi;
    };
  }, []), Z.useLayoutEffect(() => {
    const d = mt.current, w = (I, h1) => {
      var o1, c1;
      g(Math.max(0.05, Math.min(I / 1920, h1 / 1080))), (c1 = (o1 = de.current) == null ? void 0 : o1.invalidate) == null || c1.call(o1);
    };
    w(d.clientWidth, d.clientHeight);
    const Q = new ResizeObserver(([{ contentRect: I }]) => {
      w(I.width, I.height);
    });
    return Q.observe(d), () => Q.disconnect();
  }, []), Z.useEffect(() => {
    const d = window.matchMedia(`(resolution: ${C}dppx)`), w = () => M(window.devicePixelRatio || 1);
    return d.addEventListener("change", w), window.addEventListener("resize", w), () => {
      d.removeEventListener("change", w), window.removeEventListener("resize", w);
    };
  }, [C]);
  const { weights: w1, panes: H1 } = y, C4 = Me === "home" && y.camera.topWeight < 0.5 && H1.vehicle.opacity > 0.5 && H1.vehicle.x + H1.vehicle.width > 1440, P1 = De[u], E2 = Object.keys(P1.panes).filter((d) => P1.panes[d].opacity).sort((d, w) => P1.panes[d].x - P1.panes[w].x), Y3 = E2.length, n0 = H1[E2[0]], i0 = Y3 === 1 ? y.split.position : n0.x + n0.width + 9, v4 = Y3 === 3 ? H1[E2[2]].x - 9 : 1920, F2 = P1.camera.topWeight === 1, e2 = Math.max(0, Math.min(1, (H1.media.width - 628) / 646)), m2 = H1.map.opacity > 0 || P1.panes.map.opacity > 0, _e = H1.media.opacity > 0 || P1.panes.media.opacity > 0, G3 = Math.max(0, Math.min(1, (H1.media.width - 1274) / 646)), G6 = Math.max(0, Math.min(H1.map.x + H1.map.width, H1.vehicle.x + H1.vehicle.width) - Math.max(H1.map.x, H1.vehicle.x)), s0 = H1.map.opacity * (1 - Math.min(1, G6 / Math.min(H1.map.width, H1.vehicle.width)) * 0.88), ee = a1 || !!h, f3 = U2 || !ee && (!G || z) && H1.vehicle.opacity > 0.01, V6 = Z.useRef({ entered: !1, restore: null });
  Z.useEffect(() => {
    const d = V6.current, w = $.state.lights.mode, Q = y.camera.topWeight;
    if (d.restore !== null && w !== "lowBeam" && (d.restore = null), !d.entered && ke && !ee && F2 && Q >= 0.54)
      d.entered = !0, w === "off" || w === "auto" ? (d.restore = w, U.setState({ lights: { mode: "lowBeam" } })) : w === "position" && (d.restore = "position", U.setState({ lights: { mode: "lowBeam" } }));
    else if (d.entered && Q < 0.42 && !F2) {
      d.entered = !1;
      const I = d.restore;
      d.restore = null, I !== null && U.setState({ lights: { mode: I } });
    }
  }, [y.camera.topWeight, F2, U, ee, ke, $.state.lights.mode]);
  const ze = Ze[W] || Ze[0], c0 = `/hmi-assets/bitmaps/approved-vehicle-top-${O}`, Ct = w1.single > 0.999, u0 = {
    left: -111.015625 + 94.015625 * w1.single,
    top: -67 * w1.single,
    width: 1496.03125 + (1954 - 1496.03125) * w1.single,
    height: 980 + 300 * w1.single,
    opacity: 1 - w1.triple
  }, h2 = (d, w) => {
    var h1, o1, c1, k1;
    if (d.target.closest("button") || (h1 = we.current) != null && h1.active) return;
    const Q = q3.current.getBoundingClientRect();
    w === "start" && d.currentTarget.setPointerCapture(d.pointerId);
    const I = U.pointer({ phase: w, x: (d.clientX - Q.left) / Q.width * 2 - 1, y: (d.clientY - Q.top) / Q.height * 2 - 1 });
    S2 && (I != null && I.dragging) && ((o1 = o3.current) == null || o1.turn(I.deltaX, Q.width / Q.height)), (k1 = (c1 = de.current) == null ? void 0 : c1.invalidate) == null || k1.call(c1);
  }, vt = (d) => {
    const w = ht.current.getBoundingClientRect();
    return { x: (d.clientX - w.left) / A, y: (d.clientY - w.top) / A };
  }, V3 = (d) => {
    p(d);
    const w = new URL(location.href);
    w.searchParams.set("mode", d), d !== "music" && w.searchParams.delete("app"), history.replaceState(null, "", w);
  }, d3 = Z.useCallback(() => H.setSession("playing", !H.getSnapshot().session.playing), [H]), y4 = H.selectMusicTrack, b4 = Z.useCallback(() => ne("music"), [ne]), X3 = (d) => {
    const w = Ie.current;
    !w || d && d.pointerId !== w.id || (Ie.current = null, V3(de.current.endSplitDrag({ cancel: !0 })), w.owner.hasPointerCapture(w.id) && w.owner.releasePointerCapture(w.id));
  }, r0 = (d) => {
    var o1;
    if (d.button !== 0 || !d.isPrimary || ee || G1) return;
    if (Ie.current) {
      if (Ie.current.id !== d.pointerId) return;
      X3(d);
    }
    const w = d.currentTarget, Q = vt(d).x, I = w.dataset.handle, h1 = I === "main" ? i0 : I === "second" ? v4 : void 0;
    (o1 = de.current) != null && o1.beginSplitDrag(Q, d.timeStamp, I, h1) && (Ie.current = { id: d.pointerId, owner: w, x: Q, clientX: d.clientX, scale: A, moved: !1 }, d.preventDefault(), w.setPointerCapture(d.pointerId));
  }, x4 = (d) => {
    var I;
    const w = Ie.current;
    if (!w || w.id !== d.pointerId) return;
    const Q = w.x + (d.clientX - w.clientX) / w.scale;
    Math.abs(Q - w.x) > 3 && (w.moved = !0), (I = de.current) == null || I.updateSplitDrag(Q, d.timeStamp);
  }, X6 = (d) => {
    const w = Ie.current;
    !w || w.id !== d.pointerId || (x4(d), Ie.current = null, w.moved && (c3.current = !0), V3(de.current.endSplitDrag({ cancel: !w.moved })), w.owner.hasPointerCapture(w.id) && w.owner.releasePointerCapture(w.id));
  }, yt = (d) => {
    const { frames: w, start: Q } = Mi(u, d.currentTarget.dataset.handle), I = { ArrowLeft: w[Math.max(0, Q - 1)].mode, ArrowRight: w[Math.min(3, Q + 1)].mode, Home: "triple", Enter: u === "dual" ? "triple" : "dual", " ": "dual" };
    I[d.key] && (d.preventDefault(), Se(I[d.key]));
  }, g2 = (d) => {
    var Q;
    if (!d.isPrimary || d.button !== 0 || me || (((Q = we.current) == null ? void 0 : Q.id) === d.pointerId && t2(d), we.current || Ie.current && Ie.current.id !== d.pointerId) || (c3.current = !1, q1 || d.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const w = vt(d);
    !G1 && ($.status === "connected" || S2) && d.target.closest(".hmi-vehicle-pane") && w.y > 88 && (u !== "single" || w.x > 64) || !G1 && (ee && w.y > 88 || d.target.closest("button") && w.y > 88) || G1 && d.target.closest("button") && !d.target.closest(".hmi-pull-dismiss") || (we.current = { id: d.pointerId, x: w.x, y: w.y, time: d.timeStamp, active: !1, axis: null, open: G1 });
  }, o0 = (d) => {
    var o1;
    const w = we.current;
    if (!w || w.id !== d.pointerId) return;
    if (!d.buttons) {
      t2(d);
      return;
    }
    const Q = vt(d), I = Q.x - w.x, h1 = Q.y - w.y;
    if (!w.active) {
      if (Math.max(Math.abs(I), Math.abs(h1)) < 9) return;
      if (!w.open && !ee && ["single", "map"].includes(u) && Math.abs(I) > Math.abs(h1) * 1.2) {
        if (!((o1 = de.current) != null && o1.beginSplitDrag(w.x, w.time))) {
          we.current = null;
          return;
        }
        w.axis = "split";
      } else if (Math.abs(h1) > Math.abs(I) * 1.2 && (w.open || h1 > 0))
        w.axis = "pull", o2.current = document.activeElement, We.current.begin(w.y, w.time);
      else {
        we.current = null;
        return;
      }
      w.active = !0, d.currentTarget.setPointerCapture(d.pointerId), U.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    d.preventDefault(), d.stopPropagation(), w.axis === "pull" ? We.current.move(Q.y, d.timeStamp) : de.current.updateSplitDrag(Q.x, d.timeStamp);
  }, f0 = (d) => {
    const w = we.current;
    if (!(!w || w.id !== d.pointerId) && (we.current = null, !!w.active)) {
      if (c3.current = !0, d.preventDefault(), d.stopPropagation(), w.axis === "pull") {
        const Q = We.current.release(d.timeStamp), I = new URL(location.href);
        Q ? I.searchParams.set("panel", "control") : I.searchParams.delete("panel"), history.replaceState(null, "", I);
      } else V3(de.current.endSplitDrag());
      d.currentTarget.hasPointerCapture(d.pointerId) && d.currentTarget.releasePointerCapture(d.pointerId);
    }
  }, t2 = (d) => {
    const w = we.current;
    !w || d && d.pointerId !== w.id || (we.current = null, w != null && w.active && (w.axis === "pull" ? We.current.cancel() : V3(de.current.endSplitDrag({ cancel: !0 }))));
  };
  return Z.useEffect(() => {
    const d = ht.current;
    let w = 0, Q = 0;
    const I = (o1) => {
      if (me || q1 || o1.target.closest("input,textarea,select")) return;
      const c1 = We.current.getSnapshot(), k1 = d.getBoundingClientRect(), J1 = (o1.clientY - k1.top) / A <= 88, V1 = !ee && !o1.target.closest(".hmi-media-pane,.hmi-dock");
      if (c1.target === 0 && (!J1 && !V1 || c1.progress > 0) || c1.dragging) return;
      const Qe = o1.deltaY * (o1.deltaMode === 1 ? 20 : o1.deltaMode === 2 ? 600 : 1) / A;
      c1.target === 0 && Qe < 0 || c1.target === 1 && Qe > 0 || (o1.preventDefault(), o1.timeStamp - Q > 220 && (w = 0), w += Qe, Q = o1.timeStamp, Math.abs(w) > 100 && (I1(Qe > 0), w = 0));
    }, h1 = () => {
      t2(), X3();
    };
    return d.addEventListener("wheel", I, { passive: !1 }), window.addEventListener("blur", h1), window.addEventListener("resize", h1), () => {
      d.removeEventListener("wheel", I), window.removeEventListener("blur", h1), window.removeEventListener("resize", h1);
    };
  }, [A, ee, q1, me, I1]), /* @__PURE__ */ o.jsx(Ti.Provider, { value: O === "light", children: /* @__PURE__ */ o.jsx(Ri.Provider, { value: { scale: A, pixelRatio: C }, children: /* @__PURE__ */ o.jsxs("main", { className: `hmi-workbench ${m ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ o.jsx("div", { className: "hmi-viewport", ref: mt, children: /* @__PURE__ */ o.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * A, height: 1080 * A }, children: /* @__PURE__ */ o.jsxs("div", { ref: ht, className: "hmi-stage", onClickCapture: (d) => {
      c3.current && d.detail > 0 && (d.preventDefault(), d.stopPropagation(), c3.current = !1);
    }, onPointerDownCapture: g2, onPointerMoveCapture: o0, onPointerUpCapture: f0, onPointerCancelCapture: t2, onLostPointerCapture: (d) => {
      d.target === d.currentTarget && t2(d);
    }, "data-control-center": G1, "data-split-dragging": !!y.dragging, "data-mode": u, "data-view": Me, "data-theme": O, "data-settled": y.settled, "data-scene-id": U.id, style: { transform: `scale(${A})` }, children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-base-layer", inert: q1 || me, "aria-hidden": q1 || me, children: [
        /* @__PURE__ */ o.jsxs("div", { className: "hmi-content-layer", inert: G1, "aria-hidden": G1, children: [
          (u === "map" || w1.map > 0) && /* @__PURE__ */ o.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: w1.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ o.jsx("img", { src: ji(s1), decoding: "async", alt: "" }),
            /* @__PURE__ */ o.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          f3 && (u === "single" || w1.single > 0) && /* @__PURE__ */ o.jsx("div", { className: "hmi-dock-underlay", style: { opacity: w1.single }, children: /* @__PURE__ */ o.jsx(u8, { alt: "" }) }),
          /* @__PURE__ */ o.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": O === "light" && y.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: ee || !P1.panes.vehicle.opacity,
              "aria-hidden": ee || !P1.panes.vehicle.opacity,
              ref: q3,
              style: r8(H1.vehicle),
              onPointerDown: (d) => h2(d, "start"),
              onPointerMove: (d) => h2(d, "move"),
              onPointerUp: (d) => h2(d, "end"),
              onPointerCancel: (d) => h2(d, "cancel"),
              children: [
                f3 && !ke && w1.triple > 0 && /* @__PURE__ */ o.jsx(
                  u8,
                  {
                    className: "hmi-top-loading",
                    source: c0,
                    fallbackSource: O === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: w1.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  O
                ),
                f3 && !ke && w1.triple < 1 && /* @__PURE__ */ o.jsx(
                  u8,
                  {
                    className: "hmi-purple-reference",
                    source: Ct ? lr : Fi,
                    style: Ct ? { inset: 0, width: "100%", height: "100%" } : u0,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": w1.triple > 0.99,
                    draggable: "false"
                  },
                  Ct
                ),
                !ke && /* @__PURE__ */ o.jsx("div", { ref: t0, hidden: !S2, className: "hmi-vehicle-orbit", "aria-hidden": "true" }),
                /* @__PURE__ */ o.jsx("canvas", { className: "hmi-vehicle-canvas", ref: Z3, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: ke ? "visible" : "hidden" } }, H3),
                !ke && (f2 || !S2 || !a0) && /* @__PURE__ */ o.jsx("div", { className: "hmi-car-status", role: "status", children: f2 === "unavailable" ? S2 && a0 ? "当前设备可横向拖动查看车模" : "当前设备显示车模图片，座舱功能仍可使用" : f2 ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                  "实时车模暂未就绪 ",
                  /* @__PURE__ */ o.jsx("button", { onClick: () => R2((d) => d + 1), children: "继续加载" })
                ] }) : Q6 }),
                /* @__PURE__ */ o.jsx(cr, { weights: w1 }),
                /* @__PURE__ */ o.jsx(rr, { scene: U, snapshot: $, opacity: w1.triple, active: F2 && ke, onFeedback: K1 })
              ]
            }
          ),
          /* @__PURE__ */ o.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: ee || !P1.panes.map.opacity, "aria-hidden": ee, style: r8(H1.map, s0), children: /* @__PURE__ */ o.jsx(x2, { active: m2, children: /* @__PURE__ */ o.jsx(xu, { pane: H1.map, weights: w1, onFeedback: K1 }) }) }),
          /* @__PURE__ */ o.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: ee || !P1.panes.media.opacity, "aria-hidden": ee, style: r8(H1.media), children: [
            /* @__PURE__ */ o.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - e2, visibility: e2 === 1 ? "hidden" : void 0 }, inert: e2 > 0.5, children: /* @__PURE__ */ o.jsx(x2, { active: _e, children: /* @__PURE__ */ o.jsx(
              sr,
              {
                playing: r1,
                onTogglePlay: d3,
                trackIndex: W,
                onSelectTrack: y4,
                onExpand: b4,
                onFeedback: K1
              }
            ) }) }),
            /* @__PURE__ */ o.jsx("div", { className: "hmi-wide-music", inert: e2 <= 0.5, style: { opacity: e2, visibility: e2 === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - G3)}px,0,0)` }, children: /* @__PURE__ */ o.jsx(x2, { active: e2 > 0 || u === "music", children: /* @__PURE__ */ o.jsx(
              Yu,
              {
                snapshot: K,
                store: H,
                onFeedback: K1,
                splitLibrary: G3 === 0,
                onOpenImmersive: G3 === 1 ? d4 : void 0
              }
            ) }) })
          ] }),
          G && !f1 && z && /* @__PURE__ */ o.jsxs("div", { className: "hmi-car-status", style: { bottom: 180, zIndex: 4 }, role: "status", children: [
            "功能暂未加载 ",
            /* @__PURE__ */ o.jsx("button", { onClick: t1, children: "重试" })
          ] }),
          f1 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(x2, { active: a1, children: /* @__PURE__ */ o.jsx(D, { open: a1, page: P, onPageChange: g4, store: H, snapshot: K, onFeedback: K1 }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "weather", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: h !== "weather", hidden: h !== "weather", children: /* @__PURE__ */ o.jsx(V, { onClose: p2, onFeedback: K1 }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "surround", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "surround", hidden: h !== "surround", children: /* @__PURE__ */ o.jsx(e1, { onOverhead: () => Se("triple"), scene: U, vehicleSnapshot: $, onClose: p2, onFeedback: K1 }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "seat", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "seat", hidden: h !== "seat", children: /* @__PURE__ */ o.jsx(m1, { settings: H, onClimate: () => ne("climate"), onFeedback: K1 }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "climate", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "climate", hidden: h !== "climate", children: /* @__PURE__ */ o.jsx(g1, { store: H, snapshot: K, onSeat: () => ne("seat"), onFeedback: K1 }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "apps", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "apps", hidden: h !== "apps", children: /* @__PURE__ */ o.jsx(B1, { onOpenApp: ne, onOpenSettings: Q3, onMap: () => Se("dual"), onFeedback: K1 }) }) })
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: he.progress, pointerEvents: G1 ? "auto" : "none" } }),
        /* @__PURE__ */ o.jsxs(
          "section",
          {
            ref: gt,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !G1,
            "aria-hidden": !G1,
            "data-progress": he.progress.toFixed(4),
            style: { transform: `translate3d(0,${(he.progress - 1) * 1080}px,0)`, visibility: G1 ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ o.jsx(x2, { active: G1, children: /* @__PURE__ */ o.jsx(Su, { settings: H, scene: U, vehicle: $.state, onFeedback: K1, onOpenSettings: Q3, onOpenApp: ne, onClose: O2, progress: he.progress }) }),
              /* @__PURE__ */ o.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: O2 })
            ]
          }
        ),
        /* @__PURE__ */ o.jsx(
          Ou,
          {
            darkArtwork: Ae || C4,
            singleWeight: ee ? 1 : (w1.single + (w1.map || 0) + G3 * H1.media.opacity) * (1 - he.progress) + he.progress,
            wirelessEnabled: K.values.wirelessCharging,
            onSwitch: () => Se(s4[(s4.indexOf(u) + 1) % s4.length]),
            onFeedback: K1
          }
        ),
        /* @__PURE__ */ o.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": G1, onClick: () => I1(!G1), onKeyDown: (d) => {
          d.key === "ArrowDown" && (d.preventDefault(), I1(!0));
        } }),
        ["main", "second", "left", "right"].map((d) => {
          var c1;
          const w = d === "left" || d === "right", Q = ((c1 = y.grab) == null ? void 0 : c1.handle) === d, I = d === "main" || (d === "second" ? Y3 === 3 : Y3 < 3 && (Y3 !== 1 || (d === "left" ? P1.split.position !== 0 : P1.split.position !== 1920))), h1 = Q ? y.grab.position : w ? d === "left" ? 0 : 1920 : d === "second" ? v4 : i0, o1 = ee || G1 || !I && !Q;
          return /* @__PURE__ */ o.jsx(
            "button",
            {
              className: "hmi-split-handle" + (w && !Q ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": d,
              hidden: o1,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[d],
              style: { left: Math.max(14, Math.min(1896, h1 - 5)) },
              onPointerDown: r0,
              onPointerMove: x4,
              onPointerUp: X6,
              onPointerCancel: X3,
              onLostPointerCapture: X3,
              onKeyDown: yt,
              onDoubleClick: () => Se("triple"),
              children: /* @__PURE__ */ o.jsx("img", { src: j6(ir), alt: "" })
            },
            d
          );
        }),
        /* @__PURE__ */ o.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": Ae || w2, style: !ee && !G1 ? { "--hmi-dock-underlay-opacity": w1.triple } : void 0, children: /* @__PURE__ */ o.jsx(
          Nu,
          {
            playing: r1,
            onTogglePlay: () => H.setSession("playing", !r1),
            temperature: v1,
            track: ze,
            progress: K.session.musicProgress / 299 * 100,
            onNext: () => y4((W + 1) % Ze.length),
            muted: y1,
            onVolume: H2,
            onClimate: () => ne("climate"),
            onApps: () => ne("apps"),
            onArtworkIntent: Y6,
            onTemperatureChange: (d) => H.setSession("temperature", d),
            onHome: () => Se("triple"),
            onSeat: () => ne("seat"),
            onMap: () => Se("dual"),
            onMedia: () => ne("music"),
            onSurround: () => ne("surround"),
            onWeather: () => ne("weather"),
            onVehicle: () => Q3(P),
            onFeedback: K1
          }
        ) })
      ] }),
      /* @__PURE__ */ o.jsx(x2, { active: q1, children: /* @__PURE__ */ o.jsx(Ku, { open: q1, snapshot: K, store: H, onClose: q2 }) }),
      me && /* @__PURE__ */ o.jsx(
        Vu,
        {
          liked: K.session.musicLiked,
          onClose: N2,
          onToggleFavorite: () => H.setSession("musicLiked", !H.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !m && /* @__PURE__ */ o.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ o.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        s4.map((d, w) => /* @__PURE__ */ o.jsxs("button", { "aria-pressed": !ee && u === d, onClick: () => Se(d), children: [
          nr[w],
          /* @__PURE__ */ o.jsx("kbd", { children: w + 1 })
        ] }, d)),
        /* @__PURE__ */ o.jsx("button", { "aria-pressed": a1, onClick: () => Q3(P), children: "车辆设置" }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-motion-status", role: "status", children: he.dragging ? "拖动中" : he.settled ? y.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ o.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: T })
    ] })
  ] }) }) });
}
let o4, Qi = !1;
window.parent !== window && window.addEventListener("message", ({ origin: c, source: f, data: m }) => {
  c !== location.origin || f !== window.parent || m !== "hmi:dispose" || (Qi = !0, window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), o4 == null || o4.unmount());
});
vu().then(() => {
  Qi || (o4 = ac.createRoot(document.getElementById("hmi-root")), o4.render(/* @__PURE__ */ o.jsx(or, {})));
});
export {
  b8 as A,
  j2 as H,
  R6 as R,
  U6 as S,
  xi as a,
  x8 as b,
  Z6 as c,
  qi as d,
  N6 as e,
  pr as f,
  dr as g,
  ji as h,
  s3 as i,
  o as j,
  Wu as k,
  wi as l,
  fr as n,
  Z as r,
  $u as s,
  yu as u,
  P0 as w
};

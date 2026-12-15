function Zg(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var xo = { exports: {} }, pn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kh;
function $g() {
  if (kh) return pn;
  kh = 1;
  var c = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function o(u, d, m) {
    var p = null;
    if (m !== void 0 && (p = "" + m), d.key !== void 0 && (p = "" + d.key), "key" in d) {
      m = {};
      for (var v in d)
        v !== "key" && (m[v] = d[v]);
    } else m = d;
    return d = m.ref, {
      $$typeof: c,
      type: u,
      key: p,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return pn.Fragment = r, pn.jsx = o, pn.jsxs = o, pn;
}
var Lh;
function Kg() {
  return Lh || (Lh = 1, xo.exports = $g()), xo.exports;
}
var s = Kg(), So = { exports: {} }, ye = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rh;
function Jg() {
  if (Rh) return ye;
  Rh = 1;
  var c = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), p = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), k = Symbol.iterator;
  function z(A) {
    return A === null || typeof A != "object" ? null : (A = k && A[k] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var X = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, K = Object.assign, Z = {};
  function H(A, Q, ae) {
    this.props = A, this.context = Q, this.refs = Z, this.updater = ae || X;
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
  function L() {
  }
  L.prototype = H.prototype;
  function ee(A, Q, ae) {
    this.props = A, this.context = Q, this.refs = Z, this.updater = ae || X;
  }
  var le = ee.prototype = new L();
  le.constructor = ee, K(le, H.prototype), le.isPureReactComponent = !0;
  var J = Array.isArray;
  function he() {
  }
  var P = { H: null, A: null, T: null, S: null }, C = Object.prototype.hasOwnProperty;
  function W(A, Q, ae) {
    var te = ae.ref;
    return {
      $$typeof: c,
      type: A,
      key: Q,
      ref: te !== void 0 ? te : null,
      props: ae
    };
  }
  function q(A, Q) {
    return W(A.type, Q, A.props);
  }
  function M(A) {
    return typeof A == "object" && A !== null && A.$$typeof === c;
  }
  function U(A) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(ae) {
      return Q[ae];
    });
  }
  var F = /\/+/g;
  function oe(A, Q) {
    return typeof A == "object" && A !== null && A.key != null ? U("" + A.key) : Q.toString(36);
  }
  function Se(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(he, he) : (A.status = "pending", A.then(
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
  function R(A, Q, ae, te, pe) {
    var ve = typeof A;
    (ve === "undefined" || ve === "boolean") && (A = null);
    var Te = !1;
    if (A === null) Te = !0;
    else
      switch (ve) {
        case "bigint":
        case "string":
        case "number":
          Te = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case c:
            case r:
              Te = !0;
              break;
            case j:
              return Te = A._init, R(
                Te(A._payload),
                Q,
                ae,
                te,
                pe
              );
          }
      }
    if (Te)
      return pe = pe(A), Te = te === "" ? "." + oe(A, 0) : te, J(pe) ? (ae = "", Te != null && (ae = Te.replace(F, "$&/") + "/"), R(pe, Q, ae, "", function(hl) {
        return hl;
      })) : pe != null && (M(pe) && (pe = q(
        pe,
        ae + (pe.key == null || A && A.key === pe.key ? "" : ("" + pe.key).replace(
          F,
          "$&/"
        ) + "/") + Te
      )), Q.push(pe)), 1;
    Te = 0;
    var st = te === "" ? "." : te + ":";
    if (J(A))
      for (var Ne = 0; Ne < A.length; Ne++)
        te = A[Ne], ve = st + oe(te, Ne), Te += R(
          te,
          Q,
          ae,
          ve,
          pe
        );
    else if (Ne = z(A), typeof Ne == "function")
      for (A = Ne.call(A), Ne = 0; !(te = A.next()).done; )
        te = te.value, ve = st + oe(te, Ne++), Te += R(
          te,
          Q,
          ae,
          ve,
          pe
        );
    else if (ve === "object") {
      if (typeof A.then == "function")
        return R(
          Se(A),
          Q,
          ae,
          te,
          pe
        );
      throw Q = String(A), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Te;
  }
  function I(A, Q, ae) {
    if (A == null) return A;
    var te = [], pe = 0;
    return R(A, te, "", "", function(ve) {
      return Q.call(ae, ve, pe++);
    }), te;
  }
  function ce(A) {
    if (A._status === -1) {
      var Q = A._result;
      Q = Q(), Q.then(
        function(ae) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = ae);
        },
        function(ae) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = ae);
        }
      ), A._status === -1 && (A._status = 0, A._result = Q);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var Ae = typeof reportError == "function" ? reportError : function(A) {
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
  }, ge = {
    map: I,
    forEach: function(A, Q, ae) {
      I(
        A,
        function() {
          Q.apply(this, arguments);
        },
        ae
      );
    },
    count: function(A) {
      var Q = 0;
      return I(A, function() {
        Q++;
      }), Q;
    },
    toArray: function(A) {
      return I(A, function(Q) {
        return Q;
      }) || [];
    },
    only: function(A) {
      if (!M(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return ye.Activity = x, ye.Children = ge, ye.Component = H, ye.Fragment = o, ye.Profiler = d, ye.PureComponent = ee, ye.StrictMode = u, ye.Suspense = g, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return P.H.useMemoCache(A);
    }
  }, ye.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(A, Q, ae) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var te = K({}, A.props), pe = A.key;
    if (Q != null)
      for (ve in Q.key !== void 0 && (pe = "" + Q.key), Q)
        !C.call(Q, ve) || ve === "key" || ve === "__self" || ve === "__source" || ve === "ref" && Q.ref === void 0 || (te[ve] = Q[ve]);
    var ve = arguments.length - 2;
    if (ve === 1) te.children = ae;
    else if (1 < ve) {
      for (var Te = Array(ve), st = 0; st < ve; st++)
        Te[st] = arguments[st + 2];
      te.children = Te;
    }
    return W(A.type, pe, te);
  }, ye.createContext = function(A) {
    return A = {
      $$typeof: p,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: m,
      _context: A
    }, A;
  }, ye.createElement = function(A, Q, ae) {
    var te, pe = {}, ve = null;
    if (Q != null)
      for (te in Q.key !== void 0 && (ve = "" + Q.key), Q)
        C.call(Q, te) && te !== "key" && te !== "__self" && te !== "__source" && (pe[te] = Q[te]);
    var Te = arguments.length - 2;
    if (Te === 1) pe.children = ae;
    else if (1 < Te) {
      for (var st = Array(Te), Ne = 0; Ne < Te; Ne++)
        st[Ne] = arguments[Ne + 2];
      pe.children = st;
    }
    if (A && A.defaultProps)
      for (te in Te = A.defaultProps, Te)
        pe[te] === void 0 && (pe[te] = Te[te]);
    return W(A, ve, pe);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(A) {
    return { $$typeof: v, render: A };
  }, ye.isValidElement = M, ye.lazy = function(A) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: A },
      _init: ce
    };
  }, ye.memo = function(A, Q) {
    return {
      $$typeof: y,
      type: A,
      compare: Q === void 0 ? null : Q
    };
  }, ye.startTransition = function(A) {
    var Q = P.T, ae = {};
    P.T = ae;
    try {
      var te = A(), pe = P.S;
      pe !== null && pe(ae, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(he, Ae);
    } catch (ve) {
      Ae(ve);
    } finally {
      Q !== null && ae.types !== null && (Q.types = ae.types), P.T = Q;
    }
  }, ye.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, ye.use = function(A) {
    return P.H.use(A);
  }, ye.useActionState = function(A, Q, ae) {
    return P.H.useActionState(A, Q, ae);
  }, ye.useCallback = function(A, Q) {
    return P.H.useCallback(A, Q);
  }, ye.useContext = function(A) {
    return P.H.useContext(A);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(A, Q) {
    return P.H.useDeferredValue(A, Q);
  }, ye.useEffect = function(A, Q) {
    return P.H.useEffect(A, Q);
  }, ye.useEffectEvent = function(A) {
    return P.H.useEffectEvent(A);
  }, ye.useId = function() {
    return P.H.useId();
  }, ye.useImperativeHandle = function(A, Q, ae) {
    return P.H.useImperativeHandle(A, Q, ae);
  }, ye.useInsertionEffect = function(A, Q) {
    return P.H.useInsertionEffect(A, Q);
  }, ye.useLayoutEffect = function(A, Q) {
    return P.H.useLayoutEffect(A, Q);
  }, ye.useMemo = function(A, Q) {
    return P.H.useMemo(A, Q);
  }, ye.useOptimistic = function(A, Q) {
    return P.H.useOptimistic(A, Q);
  }, ye.useReducer = function(A, Q, ae) {
    return P.H.useReducer(A, Q, ae);
  }, ye.useRef = function(A) {
    return P.H.useRef(A);
  }, ye.useState = function(A) {
    return P.H.useState(A);
  }, ye.useSyncExternalStore = function(A, Q, ae) {
    return P.H.useSyncExternalStore(
      A,
      Q,
      ae
    );
  }, ye.useTransition = function() {
    return P.H.useTransition();
  }, ye.version = "19.2.0", ye;
}
var Oh;
function $o() {
  return Oh || (Oh = 1, So.exports = Jg()), So.exports;
}
var _ = $o();
const xi = /* @__PURE__ */ Zg(_);
var Ao = { exports: {} }, gn = {}, jo = { exports: {} }, wo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _h;
function Fg() {
  return _h || (_h = 1, (function(c) {
    function r(R, I) {
      var ce = R.length;
      R.push(I);
      e: for (; 0 < ce; ) {
        var Ae = ce - 1 >>> 1, ge = R[Ae];
        if (0 < d(ge, I))
          R[Ae] = I, R[ce] = ge, ce = Ae;
        else break e;
      }
    }
    function o(R) {
      return R.length === 0 ? null : R[0];
    }
    function u(R) {
      if (R.length === 0) return null;
      var I = R[0], ce = R.pop();
      if (ce !== I) {
        R[0] = ce;
        e: for (var Ae = 0, ge = R.length, A = ge >>> 1; Ae < A; ) {
          var Q = 2 * (Ae + 1) - 1, ae = R[Q], te = Q + 1, pe = R[te];
          if (0 > d(ae, ce))
            te < ge && 0 > d(pe, ae) ? (R[Ae] = pe, R[te] = ce, Ae = te) : (R[Ae] = ae, R[Q] = ce, Ae = Q);
          else if (te < ge && 0 > d(pe, ce))
            R[Ae] = pe, R[te] = ce, Ae = te;
          else break e;
        }
      }
      return I;
    }
    function d(R, I) {
      var ce = R.sortIndex - I.sortIndex;
      return ce !== 0 ? ce : R.id - I.id;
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
    var g = [], y = [], j = 1, x = null, k = 3, z = !1, X = !1, K = !1, Z = !1, H = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, ee = typeof setImmediate < "u" ? setImmediate : null;
    function le(R) {
      for (var I = o(y); I !== null; ) {
        if (I.callback === null) u(y);
        else if (I.startTime <= R)
          u(y), I.sortIndex = I.expirationTime, r(g, I);
        else break;
        I = o(y);
      }
    }
    function J(R) {
      if (K = !1, le(R), !X)
        if (o(g) !== null)
          X = !0, he || (he = !0, U());
        else {
          var I = o(y);
          I !== null && Se(J, I.startTime - R);
        }
    }
    var he = !1, P = -1, C = 5, W = -1;
    function q() {
      return Z ? !0 : !(c.unstable_now() - W < C);
    }
    function M() {
      if (Z = !1, he) {
        var R = c.unstable_now();
        W = R;
        var I = !0;
        try {
          e: {
            X = !1, K && (K = !1, L(P), P = -1), z = !0;
            var ce = k;
            try {
              t: {
                for (le(R), x = o(g); x !== null && !(x.expirationTime > R && q()); ) {
                  var Ae = x.callback;
                  if (typeof Ae == "function") {
                    x.callback = null, k = x.priorityLevel;
                    var ge = Ae(
                      x.expirationTime <= R
                    );
                    if (R = c.unstable_now(), typeof ge == "function") {
                      x.callback = ge, le(R), I = !0;
                      break t;
                    }
                    x === o(g) && u(g), le(R);
                  } else u(g);
                  x = o(g);
                }
                if (x !== null) I = !0;
                else {
                  var A = o(y);
                  A !== null && Se(
                    J,
                    A.startTime - R
                  ), I = !1;
                }
              }
              break e;
            } finally {
              x = null, k = ce, z = !1;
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
        ee(M);
      };
    else if (typeof MessageChannel < "u") {
      var F = new MessageChannel(), oe = F.port2;
      F.port1.onmessage = M, U = function() {
        oe.postMessage(null);
      };
    } else
      U = function() {
        H(M, 0);
      };
    function Se(R, I) {
      P = H(function() {
        R(c.unstable_now());
      }, I);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, c.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : C = 0 < R ? Math.floor(1e3 / R) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, c.unstable_next = function(R) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = k;
      }
      var ce = k;
      k = I;
      try {
        return R();
      } finally {
        k = ce;
      }
    }, c.unstable_requestPaint = function() {
      Z = !0;
    }, c.unstable_runWithPriority = function(R, I) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var ce = k;
      k = R;
      try {
        return I();
      } finally {
        k = ce;
      }
    }, c.unstable_scheduleCallback = function(R, I, ce) {
      var Ae = c.unstable_now();
      switch (typeof ce == "object" && ce !== null ? (ce = ce.delay, ce = typeof ce == "number" && 0 < ce ? Ae + ce : Ae) : ce = Ae, R) {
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
      return ge = ce + ge, R = {
        id: j++,
        callback: I,
        priorityLevel: R,
        startTime: ce,
        expirationTime: ge,
        sortIndex: -1
      }, ce > Ae ? (R.sortIndex = ce, r(y, R), o(g) === null && R === o(y) && (K ? (L(P), P = -1) : K = !0, Se(J, ce - Ae))) : (R.sortIndex = ge, r(g, R), X || z || (X = !0, he || (he = !0, U()))), R;
    }, c.unstable_shouldYield = q, c.unstable_wrapCallback = function(R) {
      var I = k;
      return function() {
        var ce = k;
        k = I;
        try {
          return R.apply(this, arguments);
        } finally {
          k = ce;
        }
      };
    };
  })(wo)), wo;
}
var Uh;
function Wg() {
  return Uh || (Uh = 1, jo.exports = Fg()), jo.exports;
}
var Eo = { exports: {} }, zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qh;
function Ig() {
  if (qh) return zt;
  qh = 1;
  var c = $o();
  function r(g) {
    var y = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        y += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + g + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function m(g, y, j) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: x == null ? null : "" + x,
      children: g,
      containerInfo: y,
      implementation: j
    };
  }
  var p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(g, y) {
    if (g === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, zt.createPortal = function(g, y) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(r(299));
    return m(g, y, null, j);
  }, zt.flushSync = function(g) {
    var y = p.T, j = u.p;
    try {
      if (p.T = null, u.p = 2, g) return g();
    } finally {
      p.T = y, u.p = j, u.d.f();
    }
  }, zt.preconnect = function(g, y) {
    typeof g == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, u.d.C(g, y));
  }, zt.prefetchDNS = function(g) {
    typeof g == "string" && u.d.D(g);
  }, zt.preinit = function(g, y) {
    if (typeof g == "string" && y && typeof y.as == "string") {
      var j = y.as, x = v(j, y.crossOrigin), k = typeof y.integrity == "string" ? y.integrity : void 0, z = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      j === "style" ? u.d.S(
        g,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: x,
          integrity: k,
          fetchPriority: z
        }
      ) : j === "script" && u.d.X(g, {
        crossOrigin: x,
        integrity: k,
        fetchPriority: z,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, zt.preinitModule = function(g, y) {
    if (typeof g == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var j = v(
            y.as,
            y.crossOrigin
          );
          u.d.M(g, {
            crossOrigin: j,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0
          });
        }
      } else y == null && u.d.M(g);
  }, zt.preload = function(g, y) {
    if (typeof g == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var j = y.as, x = v(j, y.crossOrigin);
      u.d.L(g, j, {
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
  }, zt.preloadModule = function(g, y) {
    if (typeof g == "string")
      if (y) {
        var j = v(y.as, y.crossOrigin);
        u.d.m(g, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: j,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else u.d.m(g);
  }, zt.requestFormReset = function(g) {
    u.d.r(g);
  }, zt.unstable_batchedUpdates = function(g, y) {
    return g(y);
  }, zt.useFormState = function(g, y, j) {
    return p.H.useFormState(g, y, j);
  }, zt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, zt.version = "19.2.0", zt;
}
var Hh;
function Pg() {
  if (Hh) return Eo.exports;
  Hh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return c(), Eo.exports = Ig(), Eo.exports;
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
var Gh;
function e1() {
  if (Gh) return gn;
  Gh = 1;
  var c = Wg(), r = $o(), o = Pg();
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
  function v(e) {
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
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(u(188));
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
        throw Error(u(188));
      }
      if (a.return !== l.return) a = i, l = n;
      else {
        for (var f = !1, h = i.child; h; ) {
          if (h === a) {
            f = !0, a = i, l = n;
            break;
          }
          if (h === l) {
            f = !0, l = i, a = n;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = n.child; h; ) {
            if (h === a) {
              f = !0, a = n, l = i;
              break;
            }
            if (h === l) {
              f = !0, l = n, a = i;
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
  function j(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = j(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var x = Object.assign, k = Symbol.for("react.element"), z = Symbol.for("react.transitional.element"), X = Symbol.for("react.portal"), K = Symbol.for("react.fragment"), Z = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), L = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), he = Symbol.for("react.suspense_list"), P = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), W = Symbol.for("react.activity"), q = Symbol.for("react.memo_cache_sentinel"), M = Symbol.iterator;
  function U(e) {
    return e === null || typeof e != "object" ? null : (e = M && e[M] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var F = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === F ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case K:
        return "Fragment";
      case H:
        return "Profiler";
      case Z:
        return "StrictMode";
      case J:
        return "Suspense";
      case he:
        return "SuspenseList";
      case W:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case X:
          return "Portal";
        case ee:
          return e.displayName || "Context";
        case L:
          return (e._context.displayName || "Context") + ".Consumer";
        case le:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case P:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case C:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var Se = Array.isArray, R = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ae = [], ge = -1;
  function A(e) {
    return { current: e };
  }
  function Q(e) {
    0 > ge || (e.current = Ae[ge], Ae[ge] = null, ge--);
  }
  function ae(e, t) {
    ge++, Ae[ge] = e.current, e.current = t;
  }
  var te = A(null), pe = A(null), ve = A(null), Te = A(null);
  function st(e, t) {
    switch (ae(ve, t), ae(pe, e), ae(te, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ah(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ah(t), e = lh(t, e);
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
    Q(te), ae(te, e);
  }
  function Ne() {
    Q(te), Q(pe), Q(ve);
  }
  function hl(e) {
    e.memoizedState !== null && ae(Te, e);
    var t = te.current, a = lh(t, e.type);
    t !== a && (ae(pe, e), ae(te, a));
  }
  function Lt(e) {
    pe.current === e && (Q(te), Q(pe)), Te.current === e && (Q(Te), fn._currentValue = ce);
  }
  var Jl, ga;
  function mt(e) {
    if (Jl === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Jl = t && t[1] || "", ga = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Jl + e + ga;
  }
  var Gt = !1;
  function Ra(e, t) {
    if (!e || Gt) return "";
    Gt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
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
                } catch (O) {
                  var B = O;
                }
                Reflect.construct(e, [], V);
              } else {
                try {
                  V.call();
                } catch (O) {
                  B = O;
                }
                e.call(V.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                B = O;
              }
              (V = e()) && typeof V.catch == "function" && V.catch(function() {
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
      var i = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = l.DetermineComponentFrameRoot(), f = n[0], h = n[1];
      if (f && h) {
        var S = f.split(`
`), N = h.split(`
`);
        for (i = l = 0; l < S.length && !S[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; i < N.length && !N[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (l === S.length || i === N.length)
          for (l = S.length - 1, i = N.length - 1; 1 <= l && 0 <= i && S[l] !== N[i]; )
            i--;
        for (; 1 <= l && 0 <= i; l--, i--)
          if (S[l] !== N[i]) {
            if (l !== 1 || i !== 1)
              do
                if (l--, i--, 0 > i || S[l] !== N[i]) {
                  var G = `
` + S[l].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= l && 0 <= i);
            break;
          }
      }
    } finally {
      Gt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? mt(a) : "";
  }
  function xt(e, t) {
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
  function kn(e) {
    try {
      var t = "", a = null;
      do
        t += xt(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var We = Object.prototype.hasOwnProperty, Si = c.unstable_scheduleCallback, bs = c.unstable_cancelCallback, Oa = c.unstable_shouldYield, _a = c.unstable_requestPaint, tt = c.unstable_now, Ln = c.unstable_getCurrentPriorityLevel, pl = c.unstable_ImmediatePriority, Ai = c.unstable_UserBlockingPriority, gl = c.unstable_NormalPriority, Rn = c.unstable_LowPriority, xs = c.unstable_IdlePriority, Ss = c.log, or = c.unstable_setDisableYieldValue, yl = null, St = null;
  function Yt(e) {
    if (typeof Ss == "function" && or(e), St && typeof St.setStrictMode == "function")
      try {
        St.setStrictMode(yl, e);
      } catch {
      }
  }
  var Tt = Math.clz32 ? Math.clz32 : Rt, fr = Math.log, Ua = Math.LN2;
  function Rt(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (fr(e) / Ua | 0) | 0;
  }
  var Fl = 256, qa = 262144, ya = 4194304;
  function na(e) {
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
    var i = 0, n = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = l & 134217727;
    return h !== 0 ? (l = h & ~n, l !== 0 ? i = na(l) : (f &= h, f !== 0 ? i = na(f) : a || (a = h & ~e, a !== 0 && (i = na(a))))) : (h = l & ~n, h !== 0 ? i = na(h) : f !== 0 ? i = na(f) : a || (a = l & ~e, a !== 0 && (i = na(a)))), i === 0 ? 0 : t !== 0 && t !== i && (t & n) === 0 && (n = i & -i, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : i;
  }
  function va(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function dr(e, t) {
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
  function Wt() {
    var e = ya;
    return ya <<= 1, (ya & 62914560) === 0 && (ya = 4194304), e;
  }
  function Ha(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function ht(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function wi(e, t, a, l, i, n) {
    var f = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var h = e.entanglements, S = e.expirationTimes, N = e.hiddenUpdates;
    for (a = f & ~a; 0 < a; ) {
      var G = 31 - Tt(a), V = 1 << G;
      h[G] = 0, S[G] = -1;
      var B = N[G];
      if (B !== null)
        for (N[G] = null, G = 0; G < B.length; G++) {
          var O = B[G];
          O !== null && (O.lane &= -536870913);
        }
      a &= ~V;
    }
    l !== 0 && Ei(e, l, 0), n !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= n & ~(f & ~t));
  }
  function Ei(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Tt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function As(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Tt(a), i = 1 << l;
      i & t | e[l] & t && (e[l] |= t), a &= ~i;
    }
  }
  function Je(e, t) {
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
  function js(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Nt() {
    var e = I.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Dh(e.type));
  }
  function Di(e, t) {
    var a = I.p;
    try {
      return I.p = e, t();
    } finally {
      I.p = a;
    }
  }
  var Qt = Math.random().toString(36).slice(2), nt = "__reactFiber$" + Qt, At = "__reactProps$" + Qt, Ga = "__reactContainer$" + Qt, vl = "__reactEvents$" + Qt, Ya = "__reactListeners$" + Qt, mr = "__reactHandles$" + Qt, On = "__reactResources$" + Qt, Ta = "__reactMarker$" + Qt;
  function ws(e) {
    delete e[nt], delete e[At], delete e[vl], delete e[Ya], delete e[mr];
  }
  function bl(e) {
    var t = e[nt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Ga] || a[nt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = oh(e); e !== null; ) {
            if (a = e[nt]) return a;
            e = oh(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Xe(e) {
    if (e = e[nt] || e[Ga]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Qa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function xl(e) {
    var t = e[On];
    return t || (t = e[On] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ct(e) {
    e[Ta] = !0;
  }
  var _n = /* @__PURE__ */ new Set(), Ci = {};
  function Va(e, t) {
    ba(e, t), ba(e + "Capture", t);
  }
  function ba(e, t) {
    for (Ci[e] = t, e = 0; e < t.length; e++)
      _n.add(t[e]);
  }
  var Es = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Wl = {}, Un = {};
  function qn(e) {
    return We.call(Un, e) ? !0 : We.call(Wl, e) ? !1 : Es.test(e) ? Un[e] = !0 : (Wl[e] = !0, !1);
  }
  function Ti(e, t, a) {
    if (qn(t))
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
  function Xa(e, t, a) {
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
  function Hn(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function hr(e, t, a) {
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
        set: function(f) {
          a = "" + f, n.call(this, f);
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
  function Ds(e) {
    if (!e._valueTracker) {
      var t = Hn(e) ? "checked" : "value";
      e._valueTracker = hr(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Gn(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Hn(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Ni(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Il = /[\n"\\]/g;
  function b(e) {
    return e.replace(
      Il,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function E(e, t, a, l, i, n, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? ie(e, f, Ot(t)) : a != null ? ie(e, f, Ot(a)) : l != null && e.removeAttribute("value"), i == null && n != null && (e.defaultChecked = !!n), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Ot(h) : e.removeAttribute("name");
  }
  function $(e, t, a, l, i, n, f, h) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ds(e);
        return;
      }
      a = a != null ? "" + Ot(a) : "", t = t != null ? "" + Ot(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = h ? e.checked : !!l, e.defaultChecked = !!l, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Ds(e);
  }
  function ie(e, t, a) {
    t === "number" && Ni(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function de(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < a.length; i++)
        t["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++)
        i = t.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Ot(a), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, l && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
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
        if (Se(l)) {
          if (1 < l.length) throw Error(u(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = Ot(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Ds(e);
  }
  function Re(e, t) {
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
  function _t(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || rt.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Sa(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var i in t)
        l = t[i], t.hasOwnProperty(i) && a[i] !== l && _t(e, i, l);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && _t(e, n, t[n]);
  }
  function pr(e) {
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
  var Y0 = /* @__PURE__ */ new Map([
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
  ]), Q0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Yn(e) {
    return Q0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Za() {
  }
  var gr = null;
  function yr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var zi = null, Mi = null;
  function ef(e) {
    var t = Xe(e);
    if (t && (e = t.stateNode)) {
      var a = e[At] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (E(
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
                var i = l[At] || null;
                if (!i) throw Error(u(90));
                E(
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
              l = a[t], l.form === e.form && Gn(l);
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
  var vr = !1;
  function tf(e, t, a) {
    if (vr) return e(t, a);
    vr = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (vr = !1, (zi !== null || Mi !== null) && (Nc(), zi && (t = zi, e = Mi, Mi = zi = null, ef(t), e)))
        for (t = 0; t < e.length; t++) ef(e[t]);
    }
  }
  function Cs(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[At] || null;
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
  var $a = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), br = !1;
  if ($a)
    try {
      var Ts = {};
      Object.defineProperty(Ts, "passive", {
        get: function() {
          br = !0;
        }
      }), window.addEventListener("test", Ts, Ts), window.removeEventListener("test", Ts, Ts);
    } catch {
      br = !1;
    }
  var Sl = null, xr = null, Qn = null;
  function af() {
    if (Qn) return Qn;
    var e, t = xr, a = t.length, l, i = "value" in Sl ? Sl.value : Sl.textContent, n = i.length;
    for (e = 0; e < a && t[e] === i[e]; e++) ;
    var f = a - e;
    for (l = 1; l <= f && t[a - l] === i[n - l]; l++) ;
    return Qn = i.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Vn(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Xn() {
    return !0;
  }
  function lf() {
    return !1;
  }
  function Vt(e) {
    function t(a, l, i, n, f) {
      this._reactName = a, this._targetInst = i, this.type = l, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(n) : n[h]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Xn : lf, this.isPropagationStopped = lf, this;
    }
    return x(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Xn);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Xn);
      },
      persist: function() {
      },
      isPersistent: Xn
    }), t;
  }
  var Pl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Zn = Vt(Pl), Ns = x({}, Pl, { view: 0, detail: 0 }), V0 = Vt(Ns), Sr, Ar, zs, $n = x({}, Ns, {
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
    getModifierState: wr,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== zs && (zs && e.type === "mousemove" ? (Sr = e.screenX - zs.screenX, Ar = e.screenY - zs.screenY) : Ar = Sr = 0, zs = e), Sr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ar;
    }
  }), sf = Vt($n), X0 = x({}, $n, { dataTransfer: 0 }), Z0 = Vt(X0), $0 = x({}, Ns, { relatedTarget: 0 }), jr = Vt($0), K0 = x({}, Pl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), J0 = Vt(K0), F0 = x({}, Pl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), W0 = Vt(F0), I0 = x({}, Pl, { data: 0 }), nf = Vt(I0), P0 = {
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
  }, ep = {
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
  }, tp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ap(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = tp[e]) ? !!t[e] : !1;
  }
  function wr() {
    return ap;
  }
  var lp = x({}, Ns, {
    key: function(e) {
      if (e.key) {
        var t = P0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Vn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ep[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wr,
    charCode: function(e) {
      return e.type === "keypress" ? Vn(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Vn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), ip = Vt(lp), sp = x({}, $n, {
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
  }), cf = Vt(sp), np = x({}, Ns, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wr
  }), cp = Vt(np), rp = x({}, Pl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), up = Vt(rp), op = x({}, $n, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fp = Vt(op), dp = x({}, Pl, {
    newState: 0,
    oldState: 0
  }), mp = Vt(dp), hp = [9, 13, 27, 32], Er = $a && "CompositionEvent" in window, Ms = null;
  $a && "documentMode" in document && (Ms = document.documentMode);
  var pp = $a && "TextEvent" in window && !Ms, rf = $a && (!Er || Ms && 8 < Ms && 11 >= Ms), uf = " ", of = !1;
  function ff(e, t) {
    switch (e) {
      case "keyup":
        return hp.indexOf(t.keyCode) !== -1;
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
  function df(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Bi = !1;
  function gp(e, t) {
    switch (e) {
      case "compositionend":
        return df(t);
      case "keypress":
        return t.which !== 32 ? null : (of = !0, uf);
      case "textInput":
        return e = t.data, e === uf && of ? null : e;
      default:
        return null;
    }
  }
  function yp(e, t) {
    if (Bi)
      return e === "compositionend" || !Er && ff(e, t) ? (e = af(), Qn = xr = Sl = null, Bi = !1, e) : null;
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
        return rf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vp = {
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
  function mf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!vp[e.type] : t === "textarea";
  }
  function hf(e, t, a, l) {
    zi ? Mi ? Mi.push(l) : Mi = [l] : zi = l, t = Oc(t, "onChange"), 0 < t.length && (a = new Zn(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var Bs = null, ks = null;
  function bp(e) {
    Fm(e, 0);
  }
  function Kn(e) {
    var t = Qa(e);
    if (Gn(t)) return e;
  }
  function pf(e, t) {
    if (e === "change") return t;
  }
  var gf = !1;
  if ($a) {
    var Dr;
    if ($a) {
      var Cr = "oninput" in document;
      if (!Cr) {
        var yf = document.createElement("div");
        yf.setAttribute("oninput", "return;"), Cr = typeof yf.oninput == "function";
      }
      Dr = Cr;
    } else Dr = !1;
    gf = Dr && (!document.documentMode || 9 < document.documentMode);
  }
  function vf() {
    Bs && (Bs.detachEvent("onpropertychange", bf), ks = Bs = null);
  }
  function bf(e) {
    if (e.propertyName === "value" && Kn(ks)) {
      var t = [];
      hf(
        t,
        ks,
        e,
        yr(e)
      ), tf(bp, t);
    }
  }
  function xp(e, t, a) {
    e === "focusin" ? (vf(), Bs = t, ks = a, Bs.attachEvent("onpropertychange", bf)) : e === "focusout" && vf();
  }
  function Sp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Kn(ks);
  }
  function Ap(e, t) {
    if (e === "click") return Kn(t);
  }
  function jp(e, t) {
    if (e === "input" || e === "change")
      return Kn(t);
  }
  function wp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var It = typeof Object.is == "function" ? Object.is : wp;
  function Ls(e, t) {
    if (It(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var i = a[l];
      if (!We.call(t, i) || !It(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function xf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Sf(e, t) {
    var a = xf(e);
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
      a = xf(a);
    }
  }
  function Af(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Af(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function jf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ni(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ni(e.document);
    }
    return t;
  }
  function Tr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ep = $a && "documentMode" in document && 11 >= document.documentMode, ki = null, Nr = null, Rs = null, zr = !1;
  function wf(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    zr || ki == null || ki !== Ni(l) || (l = ki, "selectionStart" in l && Tr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Rs && Ls(Rs, l) || (Rs = l, l = Oc(Nr, "onSelect"), 0 < l.length && (t = new Zn(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = ki)));
  }
  function ei(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Li = {
    animationend: ei("Animation", "AnimationEnd"),
    animationiteration: ei("Animation", "AnimationIteration"),
    animationstart: ei("Animation", "AnimationStart"),
    transitionrun: ei("Transition", "TransitionRun"),
    transitionstart: ei("Transition", "TransitionStart"),
    transitioncancel: ei("Transition", "TransitionCancel"),
    transitionend: ei("Transition", "TransitionEnd")
  }, Mr = {}, Ef = {};
  $a && (Ef = document.createElement("div").style, "AnimationEvent" in window || (delete Li.animationend.animation, delete Li.animationiteration.animation, delete Li.animationstart.animation), "TransitionEvent" in window || delete Li.transitionend.transition);
  function ti(e) {
    if (Mr[e]) return Mr[e];
    if (!Li[e]) return e;
    var t = Li[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Ef)
        return Mr[e] = t[a];
    return e;
  }
  var Df = ti("animationend"), Cf = ti("animationiteration"), Tf = ti("animationstart"), Dp = ti("transitionrun"), Cp = ti("transitionstart"), Tp = ti("transitioncancel"), Nf = ti("transitionend"), zf = /* @__PURE__ */ new Map(), Br = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Br.push("scrollEnd");
  function Aa(e, t) {
    zf.set(e, t), Va(t, [e]);
  }
  var Jn = typeof reportError == "function" ? reportError : function(e) {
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
  }, ca = [], Ri = 0, kr = 0;
  function Fn() {
    for (var e = Ri, t = kr = Ri = 0; t < e; ) {
      var a = ca[t];
      ca[t++] = null;
      var l = ca[t];
      ca[t++] = null;
      var i = ca[t];
      ca[t++] = null;
      var n = ca[t];
      if (ca[t++] = null, l !== null && i !== null) {
        var f = l.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), l.pending = i;
      }
      n !== 0 && Mf(a, i, n);
    }
  }
  function Wn(e, t, a, l) {
    ca[Ri++] = e, ca[Ri++] = t, ca[Ri++] = a, ca[Ri++] = l, kr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Lr(e, t, a, l) {
    return Wn(e, t, a, l), In(e);
  }
  function ai(e, t) {
    return Wn(e, null, null, t), In(e);
  }
  function Mf(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var i = !1, n = e.return; n !== null; )
      n.childLanes |= a, l = n.alternate, l !== null && (l.childLanes |= a), n.tag === 22 && (e = n.stateNode, e === null || e._visibility & 1 || (i = !0)), e = n, n = n.return;
    return e.tag === 3 ? (n = e.stateNode, i && t !== null && (i = 31 - Tt(a), e = n.hiddenUpdates, l = e[i], l === null ? e[i] = [t] : l.push(t), t.lane = a | 536870912), n) : null;
  }
  function In(e) {
    if (50 < ln)
      throw ln = 0, Qu = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Oi = {};
  function Np(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pt(e, t, a, l) {
    return new Np(e, t, a, l);
  }
  function Rr(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ka(e, t) {
    var a = e.alternate;
    return a === null ? (a = Pt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Bf(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Pn(e, t, a, l, i, n) {
    var f = 0;
    if (l = e, typeof e == "function") Rr(e) && (f = 1);
    else if (typeof e == "string")
      f = Lg(
        e,
        a,
        te.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case W:
          return e = Pt(31, a, t, i), e.elementType = W, e.lanes = n, e;
        case K:
          return li(a.children, i, n, t);
        case Z:
          f = 8, i |= 24;
          break;
        case H:
          return e = Pt(12, a, t, i | 2), e.elementType = H, e.lanes = n, e;
        case J:
          return e = Pt(13, a, t, i), e.elementType = J, e.lanes = n, e;
        case he:
          return e = Pt(19, a, t, i), e.elementType = he, e.lanes = n, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ee:
                f = 10;
                break e;
              case L:
                f = 9;
                break e;
              case le:
                f = 11;
                break e;
              case P:
                f = 14;
                break e;
              case C:
                f = 16, l = null;
                break e;
            }
          f = 29, a = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Pt(f, a, t, i), t.elementType = e, t.type = l, t.lanes = n, t;
  }
  function li(e, t, a, l) {
    return e = Pt(7, e, l, t), e.lanes = a, e;
  }
  function Or(e, t, a) {
    return e = Pt(6, e, null, t), e.lanes = a, e;
  }
  function kf(e) {
    var t = Pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function _r(e, t, a) {
    return t = Pt(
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
  var Lf = /* @__PURE__ */ new WeakMap();
  function ra(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Lf.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: kn(t)
      }, Lf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: kn(t)
    };
  }
  var _i = [], Ui = 0, ec = null, Os = 0, ua = [], oa = 0, Al = null, Na = 1, za = "";
  function Ja(e, t) {
    _i[Ui++] = Os, _i[Ui++] = ec, ec = e, Os = t;
  }
  function Rf(e, t, a) {
    ua[oa++] = Na, ua[oa++] = za, ua[oa++] = Al, Al = e;
    var l = Na;
    e = za;
    var i = 32 - Tt(l) - 1;
    l &= ~(1 << i), a += 1;
    var n = 32 - Tt(t) + i;
    if (30 < n) {
      var f = i - i % 5;
      n = (l & (1 << f) - 1).toString(32), l >>= f, i -= f, Na = 1 << 32 - Tt(t) + i | a << i | l, za = n + e;
    } else
      Na = 1 << n | a << i | l, za = e;
  }
  function Ur(e) {
    e.return !== null && (Ja(e, 1), Rf(e, 1, 0));
  }
  function qr(e) {
    for (; e === ec; )
      ec = _i[--Ui], _i[Ui] = null, Os = _i[--Ui], _i[Ui] = null;
    for (; e === Al; )
      Al = ua[--oa], ua[oa] = null, za = ua[--oa], ua[oa] = null, Na = ua[--oa], ua[oa] = null;
  }
  function Of(e, t) {
    ua[oa++] = Na, ua[oa++] = za, ua[oa++] = Al, Na = t.id, za = t.overflow, Al = e;
  }
  var jt = null, Ze = null, Ce = !1, jl = null, fa = !1, Hr = Error(u(519));
  function wl(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw _s(ra(t, e)), Hr;
  }
  function _f(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[nt] = e, t[At] = l, a) {
      case "dialog":
        we("cancel", t), we("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        we("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < nn.length; a++)
          we(nn[a], t);
        break;
      case "source":
        we("error", t);
        break;
      case "img":
      case "image":
      case "link":
        we("error", t), we("load", t);
        break;
      case "details":
        we("toggle", t);
        break;
      case "input":
        we("invalid", t), $(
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
        we("invalid", t);
        break;
      case "textarea":
        we("invalid", t), re(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || eh(t.textContent, a) ? (l.popover != null && (we("beforetoggle", t), we("toggle", t)), l.onScroll != null && we("scroll", t), l.onScrollEnd != null && we("scrollend", t), l.onClick != null && (t.onclick = Za), t = !0) : t = !1, t || wl(e, !0);
  }
  function Uf(e) {
    for (jt = e.return; jt; )
      switch (jt.tag) {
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
          jt = jt.return;
      }
  }
  function qi(e) {
    if (e !== jt) return !1;
    if (!Ce) return Uf(e), Ce = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || io(e.type, e.memoizedProps)), a = !a), a && Ze && wl(e), Uf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Ze = uh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Ze = uh(e);
    } else
      t === 27 ? (t = Ze, Ul(e.type) ? (e = uo, uo = null, Ze = e) : Ze = t) : Ze = jt ? ma(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ii() {
    Ze = jt = null, Ce = !1;
  }
  function Gr() {
    var e = jl;
    return e !== null && (Kt === null ? Kt = e : Kt.push.apply(
      Kt,
      e
    ), jl = null), e;
  }
  function _s(e) {
    jl === null ? jl = [e] : jl.push(e);
  }
  var Yr = A(null), si = null, Fa = null;
  function El(e, t, a) {
    ae(Yr, t._currentValue), t._currentValue = a;
  }
  function Wa(e) {
    e._currentValue = Yr.current, Q(Yr);
  }
  function Qr(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Vr(e, t, a, l) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var n = i.dependencies;
      if (n !== null) {
        var f = i.child;
        n = n.firstContext;
        e: for (; n !== null; ) {
          var h = n;
          n = i;
          for (var S = 0; S < t.length; S++)
            if (h.context === t[S]) {
              n.lanes |= a, h = n.alternate, h !== null && (h.lanes |= a), Qr(
                n.return,
                a,
                e
              ), l || (f = null);
              break e;
            }
          n = h.next;
        }
      } else if (i.tag === 18) {
        if (f = i.return, f === null) throw Error(u(341));
        f.lanes |= a, n = f.alternate, n !== null && (n.lanes |= a), Qr(f, a, e), f = null;
      } else f = i.child;
      if (f !== null) f.return = i;
      else
        for (f = i; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (i = f.sibling, i !== null) {
            i.return = f.return, f = i;
            break;
          }
          f = f.return;
        }
      i = f;
    }
  }
  function Hi(e, t, a, l) {
    e = null;
    for (var i = t, n = !1; i !== null; ) {
      if (!n) {
        if ((i.flags & 524288) !== 0) n = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var f = i.alternate;
        if (f === null) throw Error(u(387));
        if (f = f.memoizedProps, f !== null) {
          var h = i.type;
          It(i.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (i === Te.current) {
        if (f = i.alternate, f === null) throw Error(u(387));
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(fn) : e = [fn]);
      }
      i = i.return;
    }
    e !== null && Vr(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function tc(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!It(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ni(e) {
    si = e, Fa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function wt(e) {
    return qf(si, e);
  }
  function ac(e, t) {
    return si === null && ni(e), qf(e, t);
  }
  function qf(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Fa === null) {
      if (e === null) throw Error(u(308));
      Fa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Fa = Fa.next = t;
    return a;
  }
  var zp = typeof AbortController < "u" ? AbortController : function() {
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
  }, Mp = c.unstable_scheduleCallback, Bp = c.unstable_NormalPriority, ut = {
    $$typeof: ee,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Xr() {
    return {
      controller: new zp(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Us(e) {
    e.refCount--, e.refCount === 0 && Mp(Bp, function() {
      e.controller.abort();
    });
  }
  var qs = null, Zr = 0, Gi = 0, Yi = null;
  function kp(e, t) {
    if (qs === null) {
      var a = qs = [];
      Zr = 0, Gi = Ju(), Yi = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Zr++, t.then(Hf, Hf), t;
  }
  function Hf() {
    if (--Zr === 0 && qs !== null) {
      Yi !== null && (Yi.status = "fulfilled");
      var e = qs;
      qs = null, Gi = 0, Yi = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Lp(e, t) {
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
  var Gf = R.S;
  R.S = function(e, t) {
    wm = tt(), typeof t == "object" && t !== null && typeof t.then == "function" && kp(e, t), Gf !== null && Gf(e, t);
  };
  var ci = A(null);
  function $r() {
    var e = ci.current;
    return e !== null ? e : Ve.pooledCache;
  }
  function lc(e, t) {
    t === null ? ae(ci, ci.current) : ae(ci, t.pool);
  }
  function Yf() {
    var e = $r();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var Qi = Error(u(460)), Kr = Error(u(474)), ic = Error(u(542)), sc = { then: function() {
  } };
  function Qf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Vf(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Za, Za), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Zf(e), e;
      default:
        if (typeof t.status == "string") t.then(Za, Za);
        else {
          if (e = Ve, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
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
            throw e = t.reason, Zf(e), e;
        }
        throw ui = t, Qi;
    }
  }
  function ri(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (ui = a, Qi) : a;
    }
  }
  var ui = null;
  function Xf() {
    if (ui === null) throw Error(u(459));
    var e = ui;
    return ui = null, e;
  }
  function Zf(e) {
    if (e === Qi || e === ic)
      throw Error(u(483));
  }
  var Vi = null, Hs = 0;
  function nc(e) {
    var t = Hs;
    return Hs += 1, Vi === null && (Vi = []), Vf(Vi, e, t);
  }
  function Gs(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function cc(e, t) {
    throw t.$$typeof === k ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function $f(e) {
    function t(D, w) {
      if (e) {
        var T = D.deletions;
        T === null ? (D.deletions = [w], D.flags |= 16) : T.push(w);
      }
    }
    function a(D, w) {
      if (!e) return null;
      for (; w !== null; )
        t(D, w), w = w.sibling;
      return null;
    }
    function l(D) {
      for (var w = /* @__PURE__ */ new Map(); D !== null; )
        D.key !== null ? w.set(D.key, D) : w.set(D.index, D), D = D.sibling;
      return w;
    }
    function i(D, w) {
      return D = Ka(D, w), D.index = 0, D.sibling = null, D;
    }
    function n(D, w, T) {
      return D.index = T, e ? (T = D.alternate, T !== null ? (T = T.index, T < w ? (D.flags |= 67108866, w) : T) : (D.flags |= 67108866, w)) : (D.flags |= 1048576, w);
    }
    function f(D) {
      return e && D.alternate === null && (D.flags |= 67108866), D;
    }
    function h(D, w, T, Y) {
      return w === null || w.tag !== 6 ? (w = Or(T, D.mode, Y), w.return = D, w) : (w = i(w, T), w.return = D, w);
    }
    function S(D, w, T, Y) {
      var ue = T.type;
      return ue === K ? G(
        D,
        w,
        T.props.children,
        Y,
        T.key
      ) : w !== null && (w.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === C && ri(ue) === w.type) ? (w = i(w, T.props), Gs(w, T), w.return = D, w) : (w = Pn(
        T.type,
        T.key,
        T.props,
        null,
        D.mode,
        Y
      ), Gs(w, T), w.return = D, w);
    }
    function N(D, w, T, Y) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== T.containerInfo || w.stateNode.implementation !== T.implementation ? (w = _r(T, D.mode, Y), w.return = D, w) : (w = i(w, T.children || []), w.return = D, w);
    }
    function G(D, w, T, Y, ue) {
      return w === null || w.tag !== 7 ? (w = li(
        T,
        D.mode,
        Y,
        ue
      ), w.return = D, w) : (w = i(w, T), w.return = D, w);
    }
    function V(D, w, T) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = Or(
          "" + w,
          D.mode,
          T
        ), w.return = D, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case z:
            return T = Pn(
              w.type,
              w.key,
              w.props,
              null,
              D.mode,
              T
            ), Gs(T, w), T.return = D, T;
          case X:
            return w = _r(
              w,
              D.mode,
              T
            ), w.return = D, w;
          case C:
            return w = ri(w), V(D, w, T);
        }
        if (Se(w) || U(w))
          return w = li(
            w,
            D.mode,
            T,
            null
          ), w.return = D, w;
        if (typeof w.then == "function")
          return V(D, nc(w), T);
        if (w.$$typeof === ee)
          return V(
            D,
            ac(D, w),
            T
          );
        cc(D, w);
      }
      return null;
    }
    function B(D, w, T, Y) {
      var ue = w !== null ? w.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return ue !== null ? null : h(D, w, "" + T, Y);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case z:
            return T.key === ue ? S(D, w, T, Y) : null;
          case X:
            return T.key === ue ? N(D, w, T, Y) : null;
          case C:
            return T = ri(T), B(D, w, T, Y);
        }
        if (Se(T) || U(T))
          return ue !== null ? null : G(D, w, T, Y, null);
        if (typeof T.then == "function")
          return B(
            D,
            w,
            nc(T),
            Y
          );
        if (T.$$typeof === ee)
          return B(
            D,
            w,
            ac(D, T),
            Y
          );
        cc(D, T);
      }
      return null;
    }
    function O(D, w, T, Y, ue) {
      if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint")
        return D = D.get(T) || null, h(w, D, "" + Y, ue);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case z:
            return D = D.get(
              Y.key === null ? T : Y.key
            ) || null, S(w, D, Y, ue);
          case X:
            return D = D.get(
              Y.key === null ? T : Y.key
            ) || null, N(w, D, Y, ue);
          case C:
            return Y = ri(Y), O(
              D,
              w,
              T,
              Y,
              ue
            );
        }
        if (Se(Y) || U(Y))
          return D = D.get(T) || null, G(w, D, Y, ue, null);
        if (typeof Y.then == "function")
          return O(
            D,
            w,
            T,
            nc(Y),
            ue
          );
        if (Y.$$typeof === ee)
          return O(
            D,
            w,
            T,
            ac(w, Y),
            ue
          );
        cc(w, Y);
      }
      return null;
    }
    function se(D, w, T, Y) {
      for (var ue = null, Me = null, ne = w, xe = w = 0, De = null; ne !== null && xe < T.length; xe++) {
        ne.index > xe ? (De = ne, ne = null) : De = ne.sibling;
        var Be = B(
          D,
          ne,
          T[xe],
          Y
        );
        if (Be === null) {
          ne === null && (ne = De);
          break;
        }
        e && ne && Be.alternate === null && t(D, ne), w = n(Be, w, xe), Me === null ? ue = Be : Me.sibling = Be, Me = Be, ne = De;
      }
      if (xe === T.length)
        return a(D, ne), Ce && Ja(D, xe), ue;
      if (ne === null) {
        for (; xe < T.length; xe++)
          ne = V(D, T[xe], Y), ne !== null && (w = n(
            ne,
            w,
            xe
          ), Me === null ? ue = ne : Me.sibling = ne, Me = ne);
        return Ce && Ja(D, xe), ue;
      }
      for (ne = l(ne); xe < T.length; xe++)
        De = O(
          ne,
          D,
          xe,
          T[xe],
          Y
        ), De !== null && (e && De.alternate !== null && ne.delete(
          De.key === null ? xe : De.key
        ), w = n(
          De,
          w,
          xe
        ), Me === null ? ue = De : Me.sibling = De, Me = De);
      return e && ne.forEach(function(Ql) {
        return t(D, Ql);
      }), Ce && Ja(D, xe), ue;
    }
    function fe(D, w, T, Y) {
      if (T == null) throw Error(u(151));
      for (var ue = null, Me = null, ne = w, xe = w = 0, De = null, Be = T.next(); ne !== null && !Be.done; xe++, Be = T.next()) {
        ne.index > xe ? (De = ne, ne = null) : De = ne.sibling;
        var Ql = B(D, ne, Be.value, Y);
        if (Ql === null) {
          ne === null && (ne = De);
          break;
        }
        e && ne && Ql.alternate === null && t(D, ne), w = n(Ql, w, xe), Me === null ? ue = Ql : Me.sibling = Ql, Me = Ql, ne = De;
      }
      if (Be.done)
        return a(D, ne), Ce && Ja(D, xe), ue;
      if (ne === null) {
        for (; !Be.done; xe++, Be = T.next())
          Be = V(D, Be.value, Y), Be !== null && (w = n(Be, w, xe), Me === null ? ue = Be : Me.sibling = Be, Me = Be);
        return Ce && Ja(D, xe), ue;
      }
      for (ne = l(ne); !Be.done; xe++, Be = T.next())
        Be = O(ne, D, xe, Be.value, Y), Be !== null && (e && Be.alternate !== null && ne.delete(Be.key === null ? xe : Be.key), w = n(Be, w, xe), Me === null ? ue = Be : Me.sibling = Be, Me = Be);
      return e && ne.forEach(function(Xg) {
        return t(D, Xg);
      }), Ce && Ja(D, xe), ue;
    }
    function Qe(D, w, T, Y) {
      if (typeof T == "object" && T !== null && T.type === K && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case z:
            e: {
              for (var ue = T.key; w !== null; ) {
                if (w.key === ue) {
                  if (ue = T.type, ue === K) {
                    if (w.tag === 7) {
                      a(
                        D,
                        w.sibling
                      ), Y = i(
                        w,
                        T.props.children
                      ), Y.return = D, D = Y;
                      break e;
                    }
                  } else if (w.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === C && ri(ue) === w.type) {
                    a(
                      D,
                      w.sibling
                    ), Y = i(w, T.props), Gs(Y, T), Y.return = D, D = Y;
                    break e;
                  }
                  a(D, w);
                  break;
                } else t(D, w);
                w = w.sibling;
              }
              T.type === K ? (Y = li(
                T.props.children,
                D.mode,
                Y,
                T.key
              ), Y.return = D, D = Y) : (Y = Pn(
                T.type,
                T.key,
                T.props,
                null,
                D.mode,
                Y
              ), Gs(Y, T), Y.return = D, D = Y);
            }
            return f(D);
          case X:
            e: {
              for (ue = T.key; w !== null; ) {
                if (w.key === ue)
                  if (w.tag === 4 && w.stateNode.containerInfo === T.containerInfo && w.stateNode.implementation === T.implementation) {
                    a(
                      D,
                      w.sibling
                    ), Y = i(w, T.children || []), Y.return = D, D = Y;
                    break e;
                  } else {
                    a(D, w);
                    break;
                  }
                else t(D, w);
                w = w.sibling;
              }
              Y = _r(T, D.mode, Y), Y.return = D, D = Y;
            }
            return f(D);
          case C:
            return T = ri(T), Qe(
              D,
              w,
              T,
              Y
            );
        }
        if (Se(T))
          return se(
            D,
            w,
            T,
            Y
          );
        if (U(T)) {
          if (ue = U(T), typeof ue != "function") throw Error(u(150));
          return T = ue.call(T), fe(
            D,
            w,
            T,
            Y
          );
        }
        if (typeof T.then == "function")
          return Qe(
            D,
            w,
            nc(T),
            Y
          );
        if (T.$$typeof === ee)
          return Qe(
            D,
            w,
            ac(D, T),
            Y
          );
        cc(D, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, w !== null && w.tag === 6 ? (a(D, w.sibling), Y = i(w, T), Y.return = D, D = Y) : (a(D, w), Y = Or(T, D.mode, Y), Y.return = D, D = Y), f(D)) : a(D, w);
    }
    return function(D, w, T, Y) {
      try {
        Hs = 0;
        var ue = Qe(
          D,
          w,
          T,
          Y
        );
        return Vi = null, ue;
      } catch (ne) {
        if (ne === Qi || ne === ic) throw ne;
        var Me = Pt(29, ne, null, D.mode);
        return Me.lanes = Y, Me.return = D, Me;
      } finally {
      }
    };
  }
  var oi = $f(!0), Kf = $f(!1), Dl = !1;
  function Jr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Fr(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Cl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Tl(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Le & 2) !== 0) {
      var i = l.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), l.pending = t, t = In(e), Mf(e, null, a), t;
    }
    return Wn(e, l, t, a), In(e);
  }
  function Ys(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, As(e, a);
    }
  }
  function Wr(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var i = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var f = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? i = n = f : n = n.next = f, a = a.next;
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
  var Ir = !1;
  function Qs() {
    if (Ir) {
      var e = Yi;
      if (e !== null) throw e;
    }
  }
  function Vs(e, t, a, l) {
    Ir = !1;
    var i = e.updateQueue;
    Dl = !1;
    var n = i.firstBaseUpdate, f = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var S = h, N = S.next;
      S.next = null, f === null ? n = N : f.next = N, f = S;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, h = G.lastBaseUpdate, h !== f && (h === null ? G.firstBaseUpdate = N : h.next = N, G.lastBaseUpdate = S));
    }
    if (n !== null) {
      var V = i.baseState;
      f = 0, G = N = S = null, h = n;
      do {
        var B = h.lane & -536870913, O = B !== h.lane;
        if (O ? (Ee & B) === B : (l & B) === B) {
          B !== 0 && B === Gi && (Ir = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var se = e, fe = h;
            B = t;
            var Qe = a;
            switch (fe.tag) {
              case 1:
                if (se = fe.payload, typeof se == "function") {
                  V = se.call(Qe, V, B);
                  break e;
                }
                V = se;
                break e;
              case 3:
                se.flags = se.flags & -65537 | 128;
              case 0:
                if (se = fe.payload, B = typeof se == "function" ? se.call(Qe, V, B) : se, B == null) break e;
                V = x({}, V, B);
                break e;
              case 2:
                Dl = !0;
            }
          }
          B = h.callback, B !== null && (e.flags |= 64, O && (e.flags |= 8192), O = i.callbacks, O === null ? i.callbacks = [B] : O.push(B));
        } else
          O = {
            lane: B,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, G === null ? (N = G = O, S = V) : G = G.next = O, f |= B;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null)
            break;
          O = h, h = O.next, O.next = null, i.lastBaseUpdate = O, i.shared.pending = null;
        }
      } while (!0);
      G === null && (S = V), i.baseState = S, i.firstBaseUpdate = N, i.lastBaseUpdate = G, n === null && (i.shared.lanes = 0), kl |= f, e.lanes = f, e.memoizedState = V;
    }
  }
  function Jf(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Ff(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Jf(a[e], t);
  }
  var Xi = A(null), rc = A(0);
  function Wf(e, t) {
    e = nl, ae(rc, e), ae(Xi, t), nl = e | t.baseLanes;
  }
  function Pr() {
    ae(rc, nl), ae(Xi, Xi.current);
  }
  function eu() {
    nl = rc.current, Q(Xi), Q(rc);
  }
  var ea = A(null), da = null;
  function Nl(e) {
    var t = e.alternate;
    ae(at, at.current & 1), ae(ea, e), da === null && (t === null || Xi.current !== null || t.memoizedState !== null) && (da = e);
  }
  function tu(e) {
    ae(at, at.current), ae(ea, e), da === null && (da = e);
  }
  function If(e) {
    e.tag === 22 ? (ae(at, at.current), ae(ea, e), da === null && (da = e)) : zl();
  }
  function zl() {
    ae(at, at.current), ae(ea, ea.current);
  }
  function ta(e) {
    Q(ea), da === e && (da = null), Q(at);
  }
  var at = A(0);
  function uc(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || co(a) || ro(a)))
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
  var Ia = 0, be = null, Ge = null, ot = null, oc = !1, Zi = !1, fi = !1, fc = 0, Xs = 0, $i = null, Rp = 0;
  function Ie() {
    throw Error(u(321));
  }
  function au(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!It(e[a], t[a])) return !1;
    return !0;
  }
  function lu(e, t, a, l, i, n) {
    return Ia = n, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = e === null || e.memoizedState === null ? Rd : vu, fi = !1, n = a(l, i), fi = !1, Zi && (n = ed(
      t,
      a,
      l,
      i
    )), Pf(e), n;
  }
  function Pf(e) {
    R.H = Ks;
    var t = Ge !== null && Ge.next !== null;
    if (Ia = 0, ot = Ge = be = null, oc = !1, Xs = 0, $i = null, t) throw Error(u(300));
    e === null || ft || (e = e.dependencies, e !== null && tc(e) && (ft = !0));
  }
  function ed(e, t, a, l) {
    be = e;
    var i = 0;
    do {
      if (Zi && ($i = null), Xs = 0, Zi = !1, 25 <= i) throw Error(u(301));
      if (i += 1, ot = Ge = null, e.updateQueue != null) {
        var n = e.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      R.H = Od, n = t(a, l);
    } while (Zi);
    return n;
  }
  function Op() {
    var e = R.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Zs(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function iu() {
    var e = fc !== 0;
    return fc = 0, e;
  }
  function su(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function nu(e) {
    if (oc) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      oc = !1;
    }
    Ia = 0, ot = Ge = be = null, Zi = !1, Xs = fc = 0, $i = null;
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
  function lt() {
    if (Ge === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = ot === null ? be.memoizedState : ot.next;
    if (t !== null)
      ot = t, Ge = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(u(467)) : Error(u(310));
      Ge = e, e = {
        memoizedState: Ge.memoizedState,
        baseState: Ge.baseState,
        baseQueue: Ge.baseQueue,
        queue: Ge.queue,
        next: null
      }, ot === null ? be.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function dc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Zs(e) {
    var t = Xs;
    return Xs += 1, $i === null && ($i = []), e = Vf($i, e, t), t = be, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? Rd : vu), e;
  }
  function mc(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Zs(e);
      if (e.$$typeof === ee) return wt(e);
    }
    throw Error(u(438, String(e)));
  }
  function cu(e) {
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
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = dc(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = q;
    return t.index++, a;
  }
  function Pa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function hc(e) {
    var t = lt();
    return ru(t, Ge, e);
  }
  function ru(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = a;
    var i = e.baseQueue, n = l.pending;
    if (n !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = n.next, n.next = f;
      }
      t.baseQueue = i = n, l.pending = null;
    }
    if (n = e.baseState, i === null) e.memoizedState = n;
    else {
      t = i.next;
      var h = f = null, S = null, N = t, G = !1;
      do {
        var V = N.lane & -536870913;
        if (V !== N.lane ? (Ee & V) === V : (Ia & V) === V) {
          var B = N.revertLane;
          if (B === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), V === Gi && (G = !0);
          else if ((Ia & B) === B) {
            N = N.next, B === Gi && (G = !0);
            continue;
          } else
            V = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, S === null ? (h = S = V, f = n) : S = S.next = V, be.lanes |= B, kl |= B;
          V = N.action, fi && a(n, V), n = N.hasEagerState ? N.eagerState : a(n, V);
        } else
          B = {
            lane: V,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, S === null ? (h = S = B, f = n) : S = S.next = B, be.lanes |= V, kl |= V;
        N = N.next;
      } while (N !== null && N !== t);
      if (S === null ? f = n : S.next = h, !It(n, e.memoizedState) && (ft = !0, G && (a = Yi, a !== null)))
        throw a;
      e.memoizedState = n, e.baseState = f, e.baseQueue = S, l.lastRenderedState = n;
    }
    return i === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function uu(e) {
    var t = lt(), a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, i = a.pending, n = t.memoizedState;
    if (i !== null) {
      a.pending = null;
      var f = i = i.next;
      do
        n = e(n, f.action), f = f.next;
      while (f !== i);
      It(n, t.memoizedState) || (ft = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, l];
  }
  function td(e, t, a) {
    var l = be, i = lt(), n = Ce;
    if (n) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var f = !It(
      (Ge || i).memoizedState,
      a
    );
    if (f && (i.memoizedState = a, ft = !0), i = i.queue, du(id.bind(null, l, i, e), [
      e
    ]), i.getSnapshot !== t || f || ot !== null && ot.memoizedState.tag & 1) {
      if (l.flags |= 2048, Ki(
        9,
        { destroy: void 0 },
        ld.bind(
          null,
          l,
          i,
          a,
          t
        ),
        null
      ), Ve === null) throw Error(u(349));
      n || (Ia & 127) !== 0 || ad(l, t, a);
    }
    return a;
  }
  function ad(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = dc(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function ld(e, t, a, l) {
    t.value = a, t.getSnapshot = l, sd(t) && nd(e);
  }
  function id(e, t, a) {
    return a(function() {
      sd(t) && nd(e);
    });
  }
  function sd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !It(e, a);
    } catch {
      return !0;
    }
  }
  function nd(e) {
    var t = ai(e, 2);
    t !== null && Jt(t, e, 2);
  }
  function ou(e) {
    var t = Ut();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), fi) {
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
      lastRenderedReducer: Pa,
      lastRenderedState: e
    }, t;
  }
  function cd(e, t, a, l) {
    return e.baseState = a, ru(
      e,
      Ge,
      typeof l == "function" ? l : Pa
    );
  }
  function _p(e, t, a, l, i) {
    if (yc(e)) throw Error(u(485));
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
        then: function(f) {
          n.listeners.push(f);
        }
      };
      R.T !== null ? a(!0) : n.isTransition = !1, l(n), a = t.pending, a === null ? (n.next = t.pending = n, rd(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function rd(e, t) {
    var a = t.action, l = t.payload, i = e.state;
    if (t.isTransition) {
      var n = R.T, f = {};
      R.T = f;
      try {
        var h = a(i, l), S = R.S;
        S !== null && S(f, h), ud(e, t, h);
      } catch (N) {
        fu(e, t, N);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), R.T = n;
      }
    } else
      try {
        n = a(i, l), ud(e, t, n);
      } catch (N) {
        fu(e, t, N);
      }
  }
  function ud(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        od(e, t, l);
      },
      function(l) {
        return fu(e, t, l);
      }
    ) : od(e, t, a);
  }
  function od(e, t, a) {
    t.status = "fulfilled", t.value = a, fd(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, rd(e, a)));
  }
  function fu(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, fd(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function fd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function dd(e, t) {
    return t;
  }
  function md(e, t) {
    if (Ce) {
      var a = Ve.formState;
      if (a !== null) {
        e: {
          var l = be;
          if (Ce) {
            if (Ze) {
              t: {
                for (var i = Ze, n = fa; i.nodeType !== 8; ) {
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
                Ze = ma(
                  i.nextSibling
                ), l = i.data === "F!";
                break e;
              }
            }
            wl(l);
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
      lastRenderedReducer: dd,
      lastRenderedState: t
    }, a.queue = l, a = Bd.bind(
      null,
      be,
      l
    ), l.dispatch = a, l = ou(!1), n = yu.bind(
      null,
      be,
      !1,
      l.queue
    ), l = Ut(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = i, a = _p.bind(
      null,
      be,
      i,
      n,
      a
    ), i.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function hd(e) {
    var t = lt();
    return pd(t, Ge, e);
  }
  function pd(e, t, a) {
    if (t = ru(
      e,
      t,
      dd
    )[0], e = hc(Pa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Zs(t);
      } catch (f) {
        throw f === Qi ? ic : f;
      }
    else l = t;
    t = lt();
    var i = t.queue, n = i.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, Ki(
      9,
      { destroy: void 0 },
      Up.bind(null, i, a),
      null
    )), [l, n, e];
  }
  function Up(e, t) {
    e.action = t;
  }
  function gd(e) {
    var t = lt(), a = Ge;
    if (a !== null)
      return pd(t, a, e);
    lt(), t = t.memoizedState, a = lt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Ki(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = be.updateQueue, t === null && (t = dc(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function yd() {
    return lt().memoizedState;
  }
  function pc(e, t, a, l) {
    var i = Ut();
    be.flags |= e, i.memoizedState = Ki(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function gc(e, t, a, l) {
    var i = lt();
    l = l === void 0 ? null : l;
    var n = i.memoizedState.inst;
    Ge !== null && l !== null && au(l, Ge.memoizedState.deps) ? i.memoizedState = Ki(t, n, a, l) : (be.flags |= e, i.memoizedState = Ki(
      1 | t,
      n,
      a,
      l
    ));
  }
  function vd(e, t) {
    pc(8390656, 8, e, t);
  }
  function du(e, t) {
    gc(2048, 8, e, t);
  }
  function qp(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = dc(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function bd(e) {
    var t = lt().memoizedState;
    return qp({ ref: t, nextImpl: e }), function() {
      if ((Le & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function xd(e, t) {
    return gc(4, 2, e, t);
  }
  function Sd(e, t) {
    return gc(4, 4, e, t);
  }
  function Ad(e, t) {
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
  function jd(e, t, a) {
    a = a != null ? a.concat([e]) : null, gc(4, 4, Ad.bind(null, t, e), a);
  }
  function mu() {
  }
  function wd(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && au(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Ed(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && au(t, l[1]))
      return l[0];
    if (l = e(), fi) {
      Yt(!0);
      try {
        e();
      } finally {
        Yt(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function hu(e, t, a) {
    return a === void 0 || (Ia & 1073741824) !== 0 && (Ee & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Dm(), be.lanes |= e, kl |= e, a);
  }
  function Dd(e, t, a, l) {
    return It(a, t) ? a : Xi.current !== null ? (e = hu(e, a, l), It(e, t) || (ft = !0), e) : (Ia & 42) === 0 || (Ia & 1073741824) !== 0 && (Ee & 261930) === 0 ? (ft = !0, e.memoizedState = a) : (e = Dm(), be.lanes |= e, kl |= e, t);
  }
  function Cd(e, t, a, l, i) {
    var n = I.p;
    I.p = n !== 0 && 8 > n ? n : 8;
    var f = R.T, h = {};
    R.T = h, yu(e, !1, t, a);
    try {
      var S = i(), N = R.S;
      if (N !== null && N(h, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var G = Lp(
          S,
          l
        );
        $s(
          e,
          t,
          G,
          ia(e)
        );
      } else
        $s(
          e,
          t,
          l,
          ia(e)
        );
    } catch (V) {
      $s(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: V },
        ia()
      );
    } finally {
      I.p = n, f !== null && h.types !== null && (f.types = h.types), R.T = f;
    }
  }
  function Hp() {
  }
  function pu(e, t, a, l) {
    if (e.tag !== 5) throw Error(u(476));
    var i = Td(e).queue;
    Cd(
      e,
      i,
      t,
      ce,
      a === null ? Hp : function() {
        return Nd(e), a(l);
      }
    );
  }
  function Td(e) {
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
        lastRenderedReducer: Pa,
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
        lastRenderedReducer: Pa,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Nd(e) {
    var t = Td(e);
    t.next === null && (t = e.alternate.memoizedState), $s(
      e,
      t.next.queue,
      {},
      ia()
    );
  }
  function gu() {
    return wt(fn);
  }
  function zd() {
    return lt().memoizedState;
  }
  function Md() {
    return lt().memoizedState;
  }
  function Gp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = ia();
          e = Cl(a);
          var l = Tl(t, e, a);
          l !== null && (Jt(l, t, a), Ys(l, t, a)), t = { cache: Xr() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Yp(e, t, a) {
    var l = ia();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yc(e) ? kd(t, a) : (a = Lr(e, t, a, l), a !== null && (Jt(a, e, l), Ld(a, t, l)));
  }
  function Bd(e, t, a) {
    var l = ia();
    $s(e, t, a, l);
  }
  function $s(e, t, a, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (yc(e)) kd(t, i);
    else {
      var n = e.alternate;
      if (e.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, h = n(f, a);
          if (i.hasEagerState = !0, i.eagerState = h, It(h, f))
            return Wn(e, t, i, 0), Ve === null && Fn(), !1;
        } catch {
        } finally {
        }
      if (a = Lr(e, t, i, l), a !== null)
        return Jt(a, e, l), Ld(a, t, l), !0;
    }
    return !1;
  }
  function yu(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Ju(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yc(e)) {
      if (t) throw Error(u(479));
    } else
      t = Lr(
        e,
        a,
        l,
        2
      ), t !== null && Jt(t, e, 2);
  }
  function yc(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function kd(e, t) {
    Zi = oc = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Ld(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, As(e, a);
    }
  }
  var Ks = {
    readContext: wt,
    use: mc,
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
  Ks.useEffectEvent = Ie;
  var Rd = {
    readContext: wt,
    use: mc,
    useCallback: function(e, t) {
      return Ut().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: wt,
    useEffect: vd,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, pc(
        4194308,
        4,
        Ad.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return pc(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      pc(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ut();
      t = t === void 0 ? null : t;
      var l = e();
      if (fi) {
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
      var l = Ut();
      if (a !== void 0) {
        var i = a(t);
        if (fi) {
          Yt(!0);
          try {
            a(t);
          } finally {
            Yt(!1);
          }
        }
      } else i = t;
      return l.memoizedState = l.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, l.queue = e, e = e.dispatch = Yp.bind(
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
      e = ou(e);
      var t = e.queue, a = Bd.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: mu,
    useDeferredValue: function(e, t) {
      var a = Ut();
      return hu(a, e, t);
    },
    useTransition: function() {
      var e = ou(!1);
      return e = Cd.bind(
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
          throw Error(u(407));
        a = a();
      } else {
        if (a = t(), Ve === null)
          throw Error(u(349));
        (Ee & 127) !== 0 || ad(l, t, a);
      }
      i.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return i.queue = n, vd(id.bind(null, l, n, e), [
        e
      ]), l.flags |= 2048, Ki(
        9,
        { destroy: void 0 },
        ld.bind(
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
      var e = Ut(), t = Ve.identifierPrefix;
      if (Ce) {
        var a = za, l = Na;
        a = (l & ~(1 << 32 - Tt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = fc++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Rp++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: gu,
    useFormState: md,
    useActionState: md,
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
      return t.queue = a, t = yu.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: cu,
    useCacheRefresh: function() {
      return Ut().memoizedState = Gp.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = Ut(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Le & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, vu = {
    readContext: wt,
    use: mc,
    useCallback: wd,
    useContext: wt,
    useEffect: du,
    useImperativeHandle: jd,
    useInsertionEffect: xd,
    useLayoutEffect: Sd,
    useMemo: Ed,
    useReducer: hc,
    useRef: yd,
    useState: function() {
      return hc(Pa);
    },
    useDebugValue: mu,
    useDeferredValue: function(e, t) {
      var a = lt();
      return Dd(
        a,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = hc(Pa)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Zs(e),
        t
      ];
    },
    useSyncExternalStore: td,
    useId: zd,
    useHostTransitionStatus: gu,
    useFormState: hd,
    useActionState: hd,
    useOptimistic: function(e, t) {
      var a = lt();
      return cd(a, Ge, e, t);
    },
    useMemoCache: cu,
    useCacheRefresh: Md
  };
  vu.useEffectEvent = bd;
  var Od = {
    readContext: wt,
    use: mc,
    useCallback: wd,
    useContext: wt,
    useEffect: du,
    useImperativeHandle: jd,
    useInsertionEffect: xd,
    useLayoutEffect: Sd,
    useMemo: Ed,
    useReducer: uu,
    useRef: yd,
    useState: function() {
      return uu(Pa);
    },
    useDebugValue: mu,
    useDeferredValue: function(e, t) {
      var a = lt();
      return Ge === null ? hu(a, e, t) : Dd(
        a,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = uu(Pa)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Zs(e),
        t
      ];
    },
    useSyncExternalStore: td,
    useId: zd,
    useHostTransitionStatus: gu,
    useFormState: gd,
    useActionState: gd,
    useOptimistic: function(e, t) {
      var a = lt();
      return Ge !== null ? cd(a, Ge, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: cu,
    useCacheRefresh: Md
  };
  Od.useEffectEvent = bd;
  function bu(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : x({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var xu = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = ia(), i = Cl(l);
      i.payload = t, a != null && (i.callback = a), t = Tl(e, i, l), t !== null && (Jt(t, e, l), Ys(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = ia(), i = Cl(l);
      i.tag = 1, i.payload = t, a != null && (i.callback = a), t = Tl(e, i, l), t !== null && (Jt(t, e, l), Ys(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = ia(), l = Cl(a);
      l.tag = 2, t != null && (l.callback = t), t = Tl(e, l, a), t !== null && (Jt(t, e, a), Ys(t, e, a));
    }
  };
  function _d(e, t, a, l, i, n, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, n, f) : t.prototype && t.prototype.isPureReactComponent ? !Ls(a, l) || !Ls(i, n) : !0;
  }
  function Ud(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && xu.enqueueReplaceState(t, t.state, null);
  }
  function di(e, t) {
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
  function qd(e) {
    Jn(e);
  }
  function Hd(e) {
    console.error(e);
  }
  function Gd(e) {
    Jn(e);
  }
  function vc(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Yd(e, t, a) {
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
  function Su(e, t, a) {
    return a = Cl(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      vc(e, t);
    }, a;
  }
  function Qd(e) {
    return e = Cl(e), e.tag = 3, e;
  }
  function Vd(e, t, a, l) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var n = l.value;
      e.payload = function() {
        return i(n);
      }, e.callback = function() {
        Yd(t, a, l);
      };
    }
    var f = a.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      Yd(t, a, l), typeof i != "function" && (Ll === null ? Ll = /* @__PURE__ */ new Set([this]) : Ll.add(this));
      var h = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Qp(e, t, a, l, i) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Hi(
        t,
        a,
        i,
        !0
      ), a = ea.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return da === null ? zc() : a.alternate === null && Pe === 0 && (Pe = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, l === sc ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Zu(e, l, i)), !1;
          case 22:
            return a.flags |= 65536, l === sc ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Zu(e, l, i)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return Zu(e, l, i), zc(), !1;
    }
    if (Ce)
      return t = ea.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, l !== Hr && (e = Error(u(422), { cause: l }), _s(ra(e, a)))) : (l !== Hr && (t = Error(u(423), {
        cause: l
      }), _s(
        ra(t, a)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, l = ra(l, a), i = Su(
        e.stateNode,
        l,
        i
      ), Wr(e, i), Pe !== 4 && (Pe = 2)), !1;
    var n = Error(u(520), { cause: l });
    if (n = ra(n, a), an === null ? an = [n] : an.push(n), Pe !== 4 && (Pe = 2), t === null) return !0;
    l = ra(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = i & -i, a.lanes |= e, e = Su(a.stateNode, l, e), Wr(a, e), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ll === null || !Ll.has(n))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = Qd(i), Vd(
              i,
              e,
              a,
              l
            ), Wr(a, i), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Au = Error(u(461)), ft = !1;
  function Et(e, t, a, l) {
    t.child = e === null ? Kf(t, null, a, l) : oi(
      t,
      e.child,
      a,
      l
    );
  }
  function Xd(e, t, a, l, i) {
    a = a.render;
    var n = t.ref;
    if ("ref" in l) {
      var f = {};
      for (var h in l)
        h !== "ref" && (f[h] = l[h]);
    } else f = l;
    return ni(t), l = lu(
      e,
      t,
      a,
      f,
      n,
      i
    ), h = iu(), e !== null && !ft ? (su(e, t, i), el(e, t, i)) : (Ce && h && Ur(t), t.flags |= 1, Et(e, t, l, i), t.child);
  }
  function Zd(e, t, a, l, i) {
    if (e === null) {
      var n = a.type;
      return typeof n == "function" && !Rr(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, $d(
        e,
        t,
        n,
        l,
        i
      )) : (e = Pn(
        a.type,
        null,
        l,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (n = e.child, !zu(e, i)) {
      var f = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ls, a(f, l) && e.ref === t.ref)
        return el(e, t, i);
    }
    return t.flags |= 1, e = Ka(n, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function $d(e, t, a, l, i) {
    if (e !== null) {
      var n = e.memoizedProps;
      if (Ls(n, l) && e.ref === t.ref)
        if (ft = !1, t.pendingProps = l = n, zu(e, i))
          (e.flags & 131072) !== 0 && (ft = !0);
        else
          return t.lanes = e.lanes, el(e, t, i);
    }
    return ju(
      e,
      t,
      a,
      l,
      i
    );
  }
  function Kd(e, t, a, l) {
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
        return Jd(
          e,
          t,
          n,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && lc(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Wf(t, n) : Pr(), If(t);
      else
        return l = t.lanes = 536870912, Jd(
          e,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          l
        );
    } else
      n !== null ? (lc(t, n.cachePool), Wf(t, n), zl(), t.memoizedState = null) : (e !== null && lc(t, null), Pr(), zl());
    return Et(e, t, i, a), t.child;
  }
  function Js(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Jd(e, t, a, l, i) {
    var n = $r();
    return n = n === null ? null : { parent: ut._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, e !== null && lc(t, null), Pr(), If(t), e !== null && Hi(e, t, l, !0), t.childLanes = i, null;
  }
  function bc(e, t) {
    return t = Sc(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Fd(e, t, a) {
    return oi(t, e.child, null, a), e = bc(t, t.pendingProps), e.flags |= 2, ta(t), t.memoizedState = null, e;
  }
  function Vp(e, t, a) {
    var l = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ce) {
        if (l.mode === "hidden")
          return e = bc(t, l), t.lanes = 536870912, Js(null, e);
        if (tu(t), (e = Ze) ? (e = rh(
          e,
          fa
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Al !== null ? { id: Na, overflow: za } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = kf(e), a.return = t, t.child = a, jt = t, Ze = null)) : e = null, e === null) throw wl(t);
        return t.lanes = 536870912, null;
      }
      return bc(t, l);
    }
    var n = e.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (tu(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Fd(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (ft || Hi(e, t, a, !1), i = (a & e.childLanes) !== 0, ft || i) {
        if (l = Ve, l !== null && (f = Je(l, a), f !== 0 && f !== n.retryLane))
          throw n.retryLane = f, ai(e, f), Jt(l, e, f), Au;
        zc(), t = Fd(
          e,
          t,
          a
        );
      } else
        e = n.treeContext, Ze = ma(f.nextSibling), jt = t, Ce = !0, jl = null, fa = !1, e !== null && Of(t, e), t = bc(t, l), t.flags |= 4096;
      return t;
    }
    return e = Ka(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function xc(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function ju(e, t, a, l, i) {
    return ni(t), a = lu(
      e,
      t,
      a,
      l,
      void 0,
      i
    ), l = iu(), e !== null && !ft ? (su(e, t, i), el(e, t, i)) : (Ce && l && Ur(t), t.flags |= 1, Et(e, t, a, i), t.child);
  }
  function Wd(e, t, a, l, i, n) {
    return ni(t), t.updateQueue = null, a = ed(
      t,
      l,
      a,
      i
    ), Pf(e), l = iu(), e !== null && !ft ? (su(e, t, n), el(e, t, n)) : (Ce && l && Ur(t), t.flags |= 1, Et(e, t, a, n), t.child);
  }
  function Id(e, t, a, l, i) {
    if (ni(t), t.stateNode === null) {
      var n = Oi, f = a.contextType;
      typeof f == "object" && f !== null && (n = wt(f)), n = new a(l, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = xu, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = l, n.state = t.memoizedState, n.refs = {}, Jr(t), f = a.contextType, n.context = typeof f == "object" && f !== null ? wt(f) : Oi, n.state = t.memoizedState, f = a.getDerivedStateFromProps, typeof f == "function" && (bu(
        t,
        a,
        f,
        l
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && xu.enqueueReplaceState(n, n.state, null), Vs(t, l, n, i), Qs(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      n = t.stateNode;
      var h = t.memoizedProps, S = di(a, h);
      n.props = S;
      var N = n.context, G = a.contextType;
      f = Oi, typeof G == "object" && G !== null && (f = wt(G));
      var V = a.getDerivedStateFromProps;
      G = typeof V == "function" || typeof n.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, G || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (h || N !== f) && Ud(
        t,
        n,
        l,
        f
      ), Dl = !1;
      var B = t.memoizedState;
      n.state = B, Vs(t, l, n, i), Qs(), N = t.memoizedState, h || B !== N || Dl ? (typeof V == "function" && (bu(
        t,
        a,
        V,
        l
      ), N = t.memoizedState), (S = Dl || _d(
        t,
        a,
        S,
        l,
        B,
        N,
        f
      )) ? (G || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = N), n.props = l, n.state = N, n.context = f, l = S) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      n = t.stateNode, Fr(e, t), f = t.memoizedProps, G = di(a, f), n.props = G, V = t.pendingProps, B = n.context, N = a.contextType, S = Oi, typeof N == "object" && N !== null && (S = wt(N)), h = a.getDerivedStateFromProps, (N = typeof h == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== V || B !== S) && Ud(
        t,
        n,
        l,
        S
      ), Dl = !1, B = t.memoizedState, n.state = B, Vs(t, l, n, i), Qs();
      var O = t.memoizedState;
      f !== V || B !== O || Dl || e !== null && e.dependencies !== null && tc(e.dependencies) ? (typeof h == "function" && (bu(
        t,
        a,
        h,
        l
      ), O = t.memoizedState), (G = Dl || _d(
        t,
        a,
        G,
        l,
        B,
        O,
        S
      ) || e !== null && e.dependencies !== null && tc(e.dependencies)) ? (N || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(l, O, S), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        l,
        O,
        S
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = O), n.props = l, n.state = O, n.context = S, l = G) : (typeof n.componentDidUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return n = l, xc(e, t), l = (t.flags & 128) !== 0, n || l ? (n = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, e !== null && l ? (t.child = oi(
      t,
      e.child,
      null,
      i
    ), t.child = oi(
      t,
      null,
      a,
      i
    )) : Et(e, t, a, i), t.memoizedState = n.state, e = t.child) : e = el(
      e,
      t,
      i
    ), e;
  }
  function Pd(e, t, a, l) {
    return ii(), t.flags |= 256, Et(e, t, a, l), t.child;
  }
  var wu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Eu(e) {
    return { baseLanes: e, cachePool: Yf() };
  }
  function Du(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= la), e;
  }
  function em(e, t, a) {
    var l = t.pendingProps, i = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = e !== null && e.memoizedState === null ? !1 : (at.current & 2) !== 0), f && (i = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ce) {
        if (i ? Nl(t) : zl(), (e = Ze) ? (e = rh(
          e,
          fa
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Al !== null ? { id: Na, overflow: za } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = kf(e), a.return = t, t.child = a, jt = t, Ze = null)) : e = null, e === null) throw wl(t);
        return ro(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var h = l.children;
      return l = l.fallback, i ? (zl(), i = t.mode, h = Sc(
        { mode: "hidden", children: h },
        i
      ), l = li(
        l,
        i,
        a,
        null
      ), h.return = t, l.return = t, h.sibling = l, t.child = h, l = t.child, l.memoizedState = Eu(a), l.childLanes = Du(
        e,
        f,
        a
      ), t.memoizedState = wu, Js(null, l)) : (Nl(t), Cu(t, h));
    }
    var S = e.memoizedState;
    if (S !== null && (h = S.dehydrated, h !== null)) {
      if (n)
        t.flags & 256 ? (Nl(t), t.flags &= -257, t = Tu(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (zl(), t.child = e.child, t.flags |= 128, t = null) : (zl(), h = l.fallback, i = t.mode, l = Sc(
          { mode: "visible", children: l.children },
          i
        ), h = li(
          h,
          i,
          a,
          null
        ), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, oi(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = Eu(a), l.childLanes = Du(
          e,
          f,
          a
        ), t.memoizedState = wu, t = Js(null, l));
      else if (Nl(t), ro(h)) {
        if (f = h.nextSibling && h.nextSibling.dataset, f) var N = f.dgst;
        f = N, l = Error(u(419)), l.stack = "", l.digest = f, _s({ value: l, source: null, stack: null }), t = Tu(
          e,
          t,
          a
        );
      } else if (ft || Hi(e, t, a, !1), f = (a & e.childLanes) !== 0, ft || f) {
        if (f = Ve, f !== null && (l = Je(f, a), l !== 0 && l !== S.retryLane))
          throw S.retryLane = l, ai(e, l), Jt(f, e, l), Au;
        co(h) || zc(), t = Tu(
          e,
          t,
          a
        );
      } else
        co(h) ? (t.flags |= 192, t.child = e.child, t = null) : (e = S.treeContext, Ze = ma(
          h.nextSibling
        ), jt = t, Ce = !0, jl = null, fa = !1, e !== null && Of(t, e), t = Cu(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (zl(), h = l.fallback, i = t.mode, S = e.child, N = S.sibling, l = Ka(S, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = S.subtreeFlags & 65011712, N !== null ? h = Ka(
      N,
      h
    ) : (h = li(
      h,
      i,
      a,
      null
    ), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, Js(null, l), l = t.child, h = e.child.memoizedState, h === null ? h = Eu(a) : (i = h.cachePool, i !== null ? (S = ut._currentValue, i = i.parent !== S ? { parent: S, pool: S } : i) : i = Yf(), h = {
      baseLanes: h.baseLanes | a,
      cachePool: i
    }), l.memoizedState = h, l.childLanes = Du(
      e,
      f,
      a
    ), t.memoizedState = wu, Js(e.child, l)) : (Nl(t), a = e.child, e = a.sibling, a = Ka(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Cu(e, t) {
    return t = Sc(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Sc(e, t) {
    return e = Pt(22, e, null, t), e.lanes = 0, e;
  }
  function Tu(e, t, a) {
    return oi(t, e.child, null, a), e = Cu(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function tm(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Qr(e.return, t, a);
  }
  function Nu(e, t, a, l, i, n) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: i,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = l, f.tail = a, f.tailMode = i, f.treeForkCount = n);
  }
  function am(e, t, a) {
    var l = t.pendingProps, i = l.revealOrder, n = l.tail;
    l = l.children;
    var f = at.current, h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, ae(at, f), Et(e, t, l, a), l = Ce ? Os : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && tm(e, a, t);
        else if (e.tag === 19)
          tm(e, a, t);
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
          e = a.alternate, e !== null && uc(e) === null && (i = a), a = a.sibling;
        a = i, a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null), Nu(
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
          if (e = i.alternate, e !== null && uc(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        Nu(
          t,
          !0,
          a,
          null,
          n,
          l
        );
        break;
      case "together":
        Nu(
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
  function el(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), kl |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Hi(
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
      for (e = t.child, a = Ka(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Ka(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function zu(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && tc(e)));
  }
  function Xp(e, t, a) {
    switch (t.tag) {
      case 3:
        st(t, t.stateNode.containerInfo), El(t, ut, e.memoizedState.cache), ii();
        break;
      case 27:
      case 5:
        hl(t);
        break;
      case 4:
        st(t, t.stateNode.containerInfo);
        break;
      case 10:
        El(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, tu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (Nl(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? em(e, t, a) : (Nl(t), e = el(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        Nl(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (Hi(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), i) {
          if (l)
            return am(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ae(at, at.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Kd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        El(t, ut, e.memoizedState.cache);
    }
    return el(e, t, a);
  }
  function lm(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ft = !0;
      else {
        if (!zu(e, a) && (t.flags & 128) === 0)
          return ft = !1, Xp(
            e,
            t,
            a
          );
        ft = (e.flags & 131072) !== 0;
      }
    else
      ft = !1, Ce && (t.flags & 1048576) !== 0 && Rf(t, Os, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = ri(t.elementType), t.type = e, typeof e == "function")
            Rr(e) ? (l = di(e, l), t.tag = 1, t = Id(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = ju(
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
                t.tag = 11, t = Xd(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (i === P) {
                t.tag = 14, t = Zd(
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
        return ju(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, i = di(
          l,
          t.pendingProps
        ), Id(
          e,
          t,
          l,
          i,
          a
        );
      case 3:
        e: {
          if (st(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          l = t.pendingProps;
          var n = t.memoizedState;
          i = n.element, Fr(e, t), Vs(t, l, null, a);
          var f = t.memoizedState;
          if (l = f.cache, El(t, ut, l), l !== n.cache && Vr(
            t,
            [ut],
            a,
            !0
          ), Qs(), l = f.element, n.isDehydrated)
            if (n = {
              element: l,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Pd(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== i) {
              i = ra(
                Error(u(424)),
                t
              ), _s(i), t = Pd(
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
              for (Ze = ma(e.firstChild), jt = t, Ce = !0, jl = null, fa = !0, a = Kf(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (ii(), l === i) {
              t = el(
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
        return xc(e, t), e === null ? (a = hh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Ce || (a = t.type, e = t.pendingProps, l = _c(
          ve.current
        ).createElement(a), l[nt] = t, l[At] = e, Dt(l, a, e), ct(l), t.stateNode = l) : t.memoizedState = hh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return hl(t), e === null && Ce && (l = t.stateNode = fh(
          t.type,
          t.pendingProps,
          ve.current
        ), jt = t, fa = !0, i = Ze, Ul(t.type) ? (uo = i, Ze = ma(l.firstChild)) : Ze = i), Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), xc(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ce && ((i = l = Ze) && (l = Sg(
          l,
          t.type,
          t.pendingProps,
          fa
        ), l !== null ? (t.stateNode = l, jt = t, Ze = ma(l.firstChild), fa = !1, i = !0) : i = !1), i || wl(t)), hl(t), i = t.type, n = t.pendingProps, f = e !== null ? e.memoizedProps : null, l = n.children, io(i, n) ? l = null : f !== null && io(i, f) && (t.flags |= 32), t.memoizedState !== null && (i = lu(
          e,
          t,
          Op,
          null,
          null,
          a
        ), fn._currentValue = i), xc(e, t), Et(e, t, l, a), t.child;
      case 6:
        return e === null && Ce && ((e = a = Ze) && (a = Ag(
          a,
          t.pendingProps,
          fa
        ), a !== null ? (t.stateNode = a, jt = t, Ze = null, e = !0) : e = !1), e || wl(t)), null;
      case 13:
        return em(e, t, a);
      case 4:
        return st(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = oi(
          t,
          null,
          l,
          a
        ) : Et(e, t, l, a), t.child;
      case 11:
        return Xd(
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
        return l = t.pendingProps, El(t, t.type, l.value), Et(e, t, l.children, a), t.child;
      case 9:
        return i = t.type._context, l = t.pendingProps.children, ni(t), i = wt(i), l = l(i), t.flags |= 1, Et(e, t, l, a), t.child;
      case 14:
        return Zd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return $d(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return am(e, t, a);
      case 31:
        return Vp(e, t, a);
      case 22:
        return Kd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return ni(t), l = wt(ut), e === null ? (i = $r(), i === null && (i = Ve, n = Xr(), i.pooledCache = n, n.refCount++, n !== null && (i.pooledCacheLanes |= a), i = n), t.memoizedState = { parent: l, cache: i }, Jr(t), El(t, ut, i)) : ((e.lanes & a) !== 0 && (Fr(e, t), Vs(t, null, null, a), Qs()), i = e.memoizedState, n = t.memoizedState, i.parent !== l ? (i = { parent: l, cache: l }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), El(t, ut, l)) : (l = n.cache, El(t, ut, l), l !== i.cache && Vr(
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
  function tl(e) {
    e.flags |= 4;
  }
  function Mu(e, t, a, l, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (zm()) e.flags |= 8192;
        else
          throw ui = sc, Kr;
    } else e.flags &= -16777217;
  }
  function im(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !bh(t))
      if (zm()) e.flags |= 8192;
      else
        throw ui = sc, Kr;
  }
  function Ac(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Wt() : 536870912, e.lanes |= t, Ii |= t);
  }
  function Fs(e, t) {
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
  function $e(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags & 65011712, l |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function Zp(e, t, a) {
    var l = t.pendingProps;
    switch (qr(t), t.tag) {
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
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Wa(ut), Ne(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (qi(t) ? tl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Gr())), $e(t), null;
      case 26:
        var i = t.type, n = t.memoizedState;
        return e === null ? (tl(t), n !== null ? ($e(t), im(t, n)) : ($e(t), Mu(
          t,
          i,
          null,
          l,
          a
        ))) : n ? n !== e.memoizedState ? (tl(t), $e(t), im(t, n)) : ($e(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && tl(t), $e(t), Mu(
          t,
          i,
          e,
          l,
          a
        )), null;
      case 27:
        if (Lt(t), a = ve.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && tl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), null;
          }
          e = te.current, qi(t) ? _f(t) : (e = fh(i, l, a), t.stateNode = e, tl(t));
        }
        return $e(t), null;
      case 5:
        if (Lt(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && tl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), null;
          }
          if (n = te.current, qi(t))
            _f(t);
          else {
            var f = _c(
              ve.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof l.is == "string" ? f.createElement("select", {
                      is: l.is
                    }) : f.createElement("select"), l.multiple ? n.multiple = !0 : l.size && (n.size = l.size);
                    break;
                  default:
                    n = typeof l.is == "string" ? f.createElement(i, { is: l.is }) : f.createElement(i);
                }
            }
            n[nt] = t, n[At] = l;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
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
            t.stateNode = n;
            e: switch (Dt(n, i, l), i) {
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
            l && tl(t);
          }
        }
        return $e(t), Mu(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && tl(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = ve.current, qi(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, i = jt, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps;
              }
            e[nt] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || eh(e.nodeValue, a)), e || wl(t, !0);
          } else
            e = _c(e).createTextNode(
              l
            ), e[nt] = t, t.stateNode = e;
        }
        return $e(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = qi(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[nt] = t;
            } else
              ii(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), e = !1;
          } else
            a = Gr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (ta(t), t) : (ta(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return $e(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = qi(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[nt] = t;
            } else
              ii(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), i = !1;
          } else
            i = Gr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (ta(t), t) : (ta(t), null);
        }
        return ta(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), n = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (n = l.memoizedState.cachePool.pool), n !== i && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Ac(t, t.updateQueue), $e(t), null);
      case 4:
        return Ne(), e === null && Pu(t.stateNode.containerInfo), $e(t), null;
      case 10:
        return Wa(t.type), $e(t), null;
      case 19:
        if (Q(at), l = t.memoizedState, l === null) return $e(t), null;
        if (i = (t.flags & 128) !== 0, n = l.rendering, n === null)
          if (i) Fs(l, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (n = uc(e), n !== null) {
                  for (t.flags |= 128, Fs(l, !1), e = n.updateQueue, t.updateQueue = e, Ac(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Bf(a, e), a = a.sibling;
                  return ae(
                    at,
                    at.current & 1 | 2
                  ), Ce && Ja(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && tt() > Cc && (t.flags |= 128, i = !0, Fs(l, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = uc(n), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Ac(t, e), Fs(l, !0), l.tail === null && l.tailMode === "hidden" && !n.alternate && !Ce)
                return $e(t), null;
            } else
              2 * tt() - l.renderingStartTime > Cc && a !== 536870912 && (t.flags |= 128, i = !0, Fs(l, !1), t.lanes = 4194304);
          l.isBackwards ? (n.sibling = t.child, t.child = n) : (e = l.last, e !== null ? e.sibling = n : t.child = n, l.last = n);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = tt(), e.sibling = null, a = at.current, ae(
          at,
          i ? a & 1 | 2 : a & 1
        ), Ce && Ja(t, l.treeForkCount), e) : ($e(t), null);
      case 22:
      case 23:
        return ta(t), eu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), a = t.updateQueue, a !== null && Ac(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Q(ci), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Wa(ut), $e(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function $p(e, t) {
    switch (qr(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Wa(ut), Ne(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Lt(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (ta(t), t.alternate === null)
            throw Error(u(340));
          ii();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (ta(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          ii();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Q(at), null;
      case 4:
        return Ne(), null;
      case 10:
        return Wa(t.type), null;
      case 22:
      case 23:
        return ta(t), eu(), e !== null && Q(ci), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Wa(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function sm(e, t) {
    switch (qr(t), t.tag) {
      case 3:
        Wa(ut), Ne();
        break;
      case 26:
      case 27:
      case 5:
        Lt(t);
        break;
      case 4:
        Ne();
        break;
      case 31:
        t.memoizedState !== null && ta(t);
        break;
      case 13:
        ta(t);
        break;
      case 19:
        Q(at);
        break;
      case 10:
        Wa(t.type);
        break;
      case 22:
      case 23:
        ta(t), eu(), e !== null && Q(ci);
        break;
      case 24:
        Wa(ut);
    }
  }
  function Ws(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var n = a.create, f = a.inst;
            l = n(), f.destroy = l;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (h) {
      qe(t, t.return, h);
    }
  }
  function Ml(e, t, a) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            var f = l.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, i = t;
              var S = a, N = h;
              try {
                N();
              } catch (G) {
                qe(
                  i,
                  S,
                  G
                );
              }
            }
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (G) {
      qe(t, t.return, G);
    }
  }
  function nm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Ff(t, a);
      } catch (l) {
        qe(e, e.return, l);
      }
    }
  }
  function cm(e, t, a) {
    a.props = di(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      qe(e, t, l);
    }
  }
  function Is(e, t) {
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
      qe(e, t, i);
    }
  }
  function Ma(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (i) {
          qe(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          qe(e, t, i);
        }
      else a.current = null;
  }
  function rm(e) {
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
      qe(e, e.return, i);
    }
  }
  function Bu(e, t, a) {
    try {
      var l = e.stateNode;
      pg(l, e.type, a, t), l[At] = t;
    } catch (i) {
      qe(e, e.return, i);
    }
  }
  function um(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ul(e.type) || e.tag === 4;
  }
  function ku(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || um(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ul(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Lu(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Za));
    else if (l !== 4 && (l === 27 && Ul(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Lu(e, t, a), e = e.sibling; e !== null; )
        Lu(e, t, a), e = e.sibling;
  }
  function jc(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && Ul(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (jc(e, t, a), e = e.sibling; e !== null; )
        jc(e, t, a), e = e.sibling;
  }
  function om(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      Dt(t, l, a), t[nt] = e, t[At] = a;
    } catch (n) {
      qe(e, e.return, n);
    }
  }
  var al = !1, dt = !1, Ru = !1, fm = typeof WeakSet == "function" ? WeakSet : Set, bt = null;
  function Kp(e, t) {
    if (e = e.containerInfo, ao = Vc, e = jf(e), Tr(e)) {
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
            var f = 0, h = -1, S = -1, N = 0, G = 0, V = e, B = null;
            t: for (; ; ) {
              for (var O; V !== a || i !== 0 && V.nodeType !== 3 || (h = f + i), V !== n || l !== 0 && V.nodeType !== 3 || (S = f + l), V.nodeType === 3 && (f += V.nodeValue.length), (O = V.firstChild) !== null; )
                B = V, V = O;
              for (; ; ) {
                if (V === e) break t;
                if (B === a && ++N === i && (h = f), B === n && ++G === l && (S = f), (O = V.nextSibling) !== null) break;
                V = B, B = V.parentNode;
              }
              V = O;
            }
            a = h === -1 || S === -1 ? null : { start: h, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lo = { focusedElem: e, selectionRange: a }, Vc = !1, bt = t; bt !== null; )
      if (t = bt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, bt = e;
      else
        for (; bt !== null; ) {
          switch (t = bt, n = t.alternate, e = t.flags, t.tag) {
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
                  var se = di(
                    a.type,
                    i
                  );
                  e = l.getSnapshotBeforeUpdate(
                    se,
                    n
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
                  no(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      no(e);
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
            e.return = t.return, bt = e;
            break;
          }
          bt = t.return;
        }
  }
  function dm(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        il(e, a), l & 4 && Ws(5, a);
        break;
      case 1:
        if (il(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              qe(a, a.return, f);
            }
          else {
            var i = di(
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
            } catch (f) {
              qe(
                a,
                a.return,
                f
              );
            }
          }
        l & 64 && nm(a), l & 512 && Is(a, a.return);
        break;
      case 3:
        if (il(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            Ff(e, t);
          } catch (f) {
            qe(a, a.return, f);
          }
        }
        break;
      case 27:
        t === null && l & 4 && om(a);
      case 26:
      case 5:
        il(e, a), t === null && l & 4 && rm(a), l & 512 && Is(a, a.return);
        break;
      case 12:
        il(e, a);
        break;
      case 31:
        il(e, a), l & 4 && pm(e, a);
        break;
      case 13:
        il(e, a), l & 4 && gm(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = lg.bind(
          null,
          a
        ), jg(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || al, !l) {
          t = t !== null && t.memoizedState !== null || dt, i = al;
          var n = dt;
          al = l, (dt = t) && !n ? sl(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : il(e, a), al = i, dt = n;
        }
        break;
      case 30:
        break;
      default:
        il(e, a);
    }
  }
  function mm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, mm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ws(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Xt = !1;
  function ll(e, t, a) {
    for (a = a.child; a !== null; )
      hm(e, t, a), a = a.sibling;
  }
  function hm(e, t, a) {
    if (St && typeof St.onCommitFiberUnmount == "function")
      try {
        St.onCommitFiberUnmount(yl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        dt || Ma(a, t), ll(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        dt || Ma(a, t);
        var l = Ke, i = Xt;
        Ul(a.type) && (Ke = a.stateNode, Xt = !1), ll(
          e,
          t,
          a
        ), rn(a.stateNode), Ke = l, Xt = i;
        break;
      case 5:
        dt || Ma(a, t);
      case 6:
        if (l = Ke, i = Xt, Ke = null, ll(
          e,
          t,
          a
        ), Ke = l, Xt = i, Ke !== null)
          if (Xt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(a.stateNode);
            } catch (n) {
              qe(
                a,
                t,
                n
              );
            }
          else
            try {
              Ke.removeChild(a.stateNode);
            } catch (n) {
              qe(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        Ke !== null && (Xt ? (e = Ke, nh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), ns(e)) : nh(Ke, a.stateNode));
        break;
      case 4:
        l = Ke, i = Xt, Ke = a.stateNode.containerInfo, Xt = !0, ll(
          e,
          t,
          a
        ), Ke = l, Xt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ml(2, a, t), dt || Ml(4, a, t), ll(
          e,
          t,
          a
        );
        break;
      case 1:
        dt || (Ma(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && cm(
          a,
          t,
          l
        )), ll(
          e,
          t,
          a
        );
        break;
      case 21:
        ll(
          e,
          t,
          a
        );
        break;
      case 22:
        dt = (l = dt) || a.memoizedState !== null, ll(
          e,
          t,
          a
        ), dt = l;
        break;
      default:
        ll(
          e,
          t,
          a
        );
    }
  }
  function pm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ns(e);
      } catch (a) {
        qe(t, t.return, a);
      }
    }
  }
  function gm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ns(e);
      } catch (a) {
        qe(t, t.return, a);
      }
  }
  function Jp(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new fm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new fm()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function wc(e, t) {
    var a = Jp(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var i = ig.bind(null, e, l);
        l.then(i, i);
      }
    });
  }
  function Zt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l], n = e, f = t, h = f;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (Ul(h.type)) {
                Ke = h.stateNode, Xt = !1;
                break e;
              }
              break;
            case 5:
              Ke = h.stateNode, Xt = !1;
              break e;
            case 3:
            case 4:
              Ke = h.stateNode.containerInfo, Xt = !0;
              break e;
          }
          h = h.return;
        }
        if (Ke === null) throw Error(u(160));
        hm(n, f, i), Ke = null, Xt = !1, n = i.alternate, n !== null && (n.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ym(t, e), t = t.sibling;
  }
  var ja = null;
  function ym(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Zt(t, e), $t(e), l & 4 && (Ml(3, e, e.return), Ws(3, e), Ml(5, e, e.return));
        break;
      case 1:
        Zt(t, e), $t(e), l & 512 && (dt || a === null || Ma(a, a.return)), l & 64 && al && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var i = ja;
        if (Zt(t, e), $t(e), l & 512 && (dt || a === null || Ma(a, a.return)), l & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (l) {
                    case "title":
                      n = i.getElementsByTagName("title")[0], (!n || n[Ta] || n[nt] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = i.createElement(l), i.head.insertBefore(
                        n,
                        i.querySelector("head > title")
                      )), Dt(n, l, a), n[nt] = e, ct(n), l = n;
                      break e;
                    case "link":
                      var f = yh(
                        "link",
                        "href",
                        i
                      ).get(l + (a.href || ""));
                      if (f) {
                        for (var h = 0; h < f.length; h++)
                          if (n = f[h], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            f.splice(h, 1);
                            break t;
                          }
                      }
                      n = i.createElement(l), Dt(n, l, a), i.head.appendChild(n);
                      break;
                    case "meta":
                      if (f = yh(
                        "meta",
                        "content",
                        i
                      ).get(l + (a.content || ""))) {
                        for (h = 0; h < f.length; h++)
                          if (n = f[h], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            f.splice(h, 1);
                            break t;
                          }
                      }
                      n = i.createElement(l), Dt(n, l, a), i.head.appendChild(n);
                      break;
                    default:
                      throw Error(u(468, l));
                  }
                  n[nt] = e, ct(n), l = n;
                }
                e.stateNode = l;
              } else
                vh(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = gh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, l === null ? vh(
              i,
              e.type,
              e.stateNode
            ) : gh(
              i,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Bu(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Zt(t, e), $t(e), l & 512 && (dt || a === null || Ma(a, a.return)), a !== null && l & 4 && Bu(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Zt(t, e), $t(e), l & 512 && (dt || a === null || Ma(a, a.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            Re(i, "");
          } catch (se) {
            qe(e, e.return, se);
          }
        }
        l & 4 && e.stateNode != null && (i = e.memoizedProps, Bu(
          e,
          i,
          a !== null ? a.memoizedProps : i
        )), l & 1024 && (Ru = !0);
        break;
      case 6:
        if (Zt(t, e), $t(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (se) {
            qe(e, e.return, se);
          }
        }
        break;
      case 3:
        if (Hc = null, i = ja, ja = Uc(t.containerInfo), Zt(t, e), ja = i, $t(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ns(t.containerInfo);
          } catch (se) {
            qe(e, e.return, se);
          }
        Ru && (Ru = !1, vm(e));
        break;
      case 4:
        l = ja, ja = Uc(
          e.stateNode.containerInfo
        ), Zt(t, e), $t(e), ja = l;
        break;
      case 12:
        Zt(t, e), $t(e);
        break;
      case 31:
        Zt(t, e), $t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, wc(e, l)));
        break;
      case 13:
        Zt(t, e), $t(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Dc = tt()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, wc(e, l)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var S = a !== null && a.memoizedState !== null, N = al, G = dt;
        if (al = N || i, dt = G || S, Zt(t, e), dt = G, al = N, $t(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (a === null || S || al || dt || mi(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                S = a = t;
                try {
                  if (n = S.stateNode, i)
                    f = n.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    h = S.stateNode;
                    var V = S.memoizedProps.style, B = V != null && V.hasOwnProperty("display") ? V.display : null;
                    h.style.display = B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (se) {
                  qe(S, S.return, se);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                S = t;
                try {
                  S.stateNode.nodeValue = i ? "" : S.memoizedProps;
                } catch (se) {
                  qe(S, S.return, se);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                S = t;
                try {
                  var O = S.stateNode;
                  i ? ch(O, !0) : ch(S.stateNode, !1);
                } catch (se) {
                  qe(S, S.return, se);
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
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, wc(e, a))));
        break;
      case 19:
        Zt(t, e), $t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, wc(e, l)));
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
          if (um(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var i = a.stateNode, n = ku(e);
            jc(e, n, i);
            break;
          case 5:
            var f = a.stateNode;
            a.flags & 32 && (Re(f, ""), a.flags &= -33);
            var h = ku(e);
            jc(e, h, f);
            break;
          case 3:
          case 4:
            var S = a.stateNode.containerInfo, N = ku(e);
            Lu(
              e,
              N,
              S
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (G) {
        qe(e, e.return, G);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function vm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        vm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function il(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        dm(e, t.alternate, t), t = t.sibling;
  }
  function mi(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ml(4, t, t.return), mi(t);
          break;
        case 1:
          Ma(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && cm(
            t,
            t.return,
            a
          ), mi(t);
          break;
        case 27:
          rn(t.stateNode);
        case 26:
        case 5:
          Ma(t, t.return), mi(t);
          break;
        case 22:
          t.memoizedState === null && mi(t);
          break;
        case 30:
          mi(t);
          break;
        default:
          mi(t);
      }
      e = e.sibling;
    }
  }
  function sl(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, i = e, n = t, f = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          sl(
            i,
            n,
            a
          ), Ws(4, n);
          break;
        case 1:
          if (sl(
            i,
            n,
            a
          ), l = n, i = l.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (N) {
              qe(l, l.return, N);
            }
          if (l = n, i = l.updateQueue, i !== null) {
            var h = l.stateNode;
            try {
              var S = i.shared.hiddenCallbacks;
              if (S !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < S.length; i++)
                  Jf(S[i], h);
            } catch (N) {
              qe(l, l.return, N);
            }
          }
          a && f & 64 && nm(n), Is(n, n.return);
          break;
        case 27:
          om(n);
        case 26:
        case 5:
          sl(
            i,
            n,
            a
          ), a && l === null && f & 4 && rm(n), Is(n, n.return);
          break;
        case 12:
          sl(
            i,
            n,
            a
          );
          break;
        case 31:
          sl(
            i,
            n,
            a
          ), a && f & 4 && pm(i, n);
          break;
        case 13:
          sl(
            i,
            n,
            a
          ), a && f & 4 && gm(i, n);
          break;
        case 22:
          n.memoizedState === null && sl(
            i,
            n,
            a
          ), Is(n, n.return);
          break;
        case 30:
          break;
        default:
          sl(
            i,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ou(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Us(a));
  }
  function _u(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Us(e));
  }
  function wa(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        bm(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function bm(e, t, a, l) {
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
        ), i & 2048 && Ws(9, t);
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
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Us(e)));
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
            var n = t.memoizedProps, f = n.id, h = n.onPostCommit;
            typeof h == "function" && h(
              f,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (S) {
            qe(t, t.return, S);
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
        n = t.stateNode, f = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? wa(
          e,
          t,
          a,
          l
        ) : Ps(e, t) : n._visibility & 2 ? wa(
          e,
          t,
          a,
          l
        ) : (n._visibility |= 2, Ji(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && Ou(f, t);
        break;
      case 24:
        wa(
          e,
          t,
          a,
          l
        ), i & 2048 && _u(t.alternate, t);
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
  function Ji(e, t, a, l, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = e, f = t, h = a, S = l, N = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ji(
            n,
            f,
            h,
            S,
            i
          ), Ws(8, f);
          break;
        case 23:
          break;
        case 22:
          var G = f.stateNode;
          f.memoizedState !== null ? G._visibility & 2 ? Ji(
            n,
            f,
            h,
            S,
            i
          ) : Ps(
            n,
            f
          ) : (G._visibility |= 2, Ji(
            n,
            f,
            h,
            S,
            i
          )), i && N & 2048 && Ou(
            f.alternate,
            f
          );
          break;
        case 24:
          Ji(
            n,
            f,
            h,
            S,
            i
          ), i && N & 2048 && _u(f.alternate, f);
          break;
        default:
          Ji(
            n,
            f,
            h,
            S,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Ps(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, i = l.flags;
        switch (l.tag) {
          case 22:
            Ps(a, l), i & 2048 && Ou(
              l.alternate,
              l
            );
            break;
          case 24:
            Ps(a, l), i & 2048 && _u(l.alternate, l);
            break;
          default:
            Ps(a, l);
        }
        t = t.sibling;
      }
  }
  var en = 8192;
  function Fi(e, t, a) {
    if (e.subtreeFlags & en)
      for (e = e.child; e !== null; )
        xm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function xm(e, t, a) {
    switch (e.tag) {
      case 26:
        Fi(
          e,
          t,
          a
        ), e.flags & en && e.memoizedState !== null && Rg(
          a,
          ja,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Fi(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = ja;
        ja = Uc(e.stateNode.containerInfo), Fi(
          e,
          t,
          a
        ), ja = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = en, en = 16777216, Fi(
          e,
          t,
          a
        ), en = l) : Fi(
          e,
          t,
          a
        ));
        break;
      default:
        Fi(
          e,
          t,
          a
        );
    }
  }
  function Sm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function tn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, jm(
            l,
            e
          );
        }
      Sm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Am(e), e = e.sibling;
  }
  function Am(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        tn(e), e.flags & 2048 && Ml(9, e, e.return);
        break;
      case 3:
        tn(e);
        break;
      case 12:
        tn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ec(e)) : tn(e);
        break;
      default:
        tn(e);
    }
  }
  function Ec(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, jm(
            l,
            e
          );
        }
      Sm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ml(8, t, t.return), Ec(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Ec(t));
          break;
        default:
          Ec(t);
      }
      e = e.sibling;
    }
  }
  function jm(e, t) {
    for (; bt !== null; ) {
      var a = bt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ml(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Us(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, bt = l;
      else
        e: for (a = e; bt !== null; ) {
          l = bt;
          var i = l.sibling, n = l.return;
          if (mm(l), l === a) {
            bt = null;
            break e;
          }
          if (i !== null) {
            i.return = n, bt = i;
            break e;
          }
          bt = n;
        }
    }
  }
  var Fp = {
    getCacheForType: function(e) {
      var t = wt(ut), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return wt(ut).controller.signal;
    }
  }, Wp = typeof WeakMap == "function" ? WeakMap : Map, Le = 0, Ve = null, je = null, Ee = 0, Ue = 0, aa = null, Bl = !1, Wi = !1, Uu = !1, nl = 0, Pe = 0, kl = 0, hi = 0, qu = 0, la = 0, Ii = 0, an = null, Kt = null, Hu = !1, Dc = 0, wm = 0, Cc = 1 / 0, Tc = null, Ll = null, pt = 0, Rl = null, Pi = null, cl = 0, Gu = 0, Yu = null, Em = null, ln = 0, Qu = null;
  function ia() {
    return (Le & 2) !== 0 && Ee !== 0 ? Ee & -Ee : R.T !== null ? Ju() : Nt();
  }
  function Dm() {
    if (la === 0)
      if ((Ee & 536870912) === 0 || Ce) {
        var e = qa;
        qa <<= 1, (qa & 3932160) === 0 && (qa = 262144), la = e;
      } else la = 536870912;
    return e = ea.current, e !== null && (e.flags |= 32), la;
  }
  function Jt(e, t, a) {
    (e === Ve && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (es(e, 0), Ol(
      e,
      Ee,
      la,
      !1
    )), ht(e, a), ((Le & 2) === 0 || e !== Ve) && (e === Ve && ((Le & 2) === 0 && (hi |= a), Pe === 4 && Ol(
      e,
      Ee,
      la,
      !1
    )), Ba(e));
  }
  function Cm(e, t, a) {
    if ((Le & 6) !== 0) throw Error(u(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || va(e, t), i = l ? eg(e, t) : Xu(e, t, !0), n = l;
    do {
      if (i === 0) {
        Wi && !l && Ol(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, n && !Ip(a)) {
          i = Xu(e, t, !1), n = !1;
          continue;
        }
        if (i === 2) {
          if (n = t, e.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              i = an;
              var S = h.current.memoizedState.isDehydrated;
              if (S && (es(h, f).flags |= 256), f = Xu(
                h,
                f,
                !1
              ), f !== 2) {
                if (Uu && !S) {
                  h.errorRecoveryDisabledLanes |= n, hi |= n, i = 4;
                  break e;
                }
                n = Kt, Kt = i, n !== null && (Kt === null ? Kt = n : Kt.push.apply(
                  Kt,
                  n
                ));
              }
              i = f;
            }
            if (n = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          es(e, 0), Ol(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, n = i, n) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ol(
                l,
                t,
                la,
                !Bl
              );
              break e;
            case 2:
              Kt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (i = Dc + 300 - tt(), 10 < i)) {
            if (Ol(
              l,
              t,
              la,
              !Bl
            ), ji(l, 0, !0) !== 0) break e;
            cl = t, l.timeoutHandle = ih(
              Tm.bind(
                null,
                l,
                a,
                Kt,
                Tc,
                Hu,
                t,
                la,
                hi,
                Ii,
                Bl,
                n,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Tm(
            l,
            a,
            Kt,
            Tc,
            Hu,
            t,
            la,
            hi,
            Ii,
            Bl,
            n,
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
  function Tm(e, t, a, l, i, n, f, h, S, N, G, V, B, O) {
    if (e.timeoutHandle = -1, V = t.subtreeFlags, V & 8192 || (V & 16785408) === 16785408) {
      V = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Za
      }, xm(
        t,
        n,
        V
      );
      var se = (n & 62914560) === n ? Dc - tt() : (n & 4194048) === n ? wm - tt() : 0;
      if (se = Og(
        V,
        se
      ), se !== null) {
        cl = n, e.cancelPendingCommit = se(
          Om.bind(
            null,
            e,
            t,
            n,
            a,
            l,
            i,
            f,
            h,
            S,
            G,
            V,
            null,
            B,
            O
          )
        ), Ol(e, n, f, !N);
        return;
      }
    }
    Om(
      e,
      t,
      n,
      a,
      l,
      i,
      f,
      h,
      S
    );
  }
  function Ip(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var i = a[l], n = i.getSnapshot;
          i = i.value;
          try {
            if (!It(n(), i)) return !1;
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
  function Ol(e, t, a, l) {
    t &= ~qu, t &= ~hi, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var n = 31 - Tt(i), f = 1 << n;
      l[n] = -1, i &= ~f;
    }
    a !== 0 && Ei(e, a, t);
  }
  function Nc() {
    return (Le & 6) === 0 ? (sn(0), !1) : !0;
  }
  function Vu() {
    if (je !== null) {
      if (Ue === 0)
        var e = je.return;
      else
        e = je, Fa = si = null, nu(e), Vi = null, Hs = 0, e = je;
      for (; e !== null; )
        sm(e.alternate, e), e = e.return;
      je = null;
    }
  }
  function es(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, vg(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), cl = 0, Vu(), Ve = e, je = a = Ka(e.current, null), Ee = t, Ue = 0, aa = null, Bl = !1, Wi = va(e, t), Uu = !1, Ii = la = qu = hi = kl = Pe = 0, Kt = an = null, Hu = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - Tt(l), n = 1 << i;
        t |= e[i], l &= ~n;
      }
    return nl = t, Fn(), a;
  }
  function Nm(e, t) {
    be = null, R.H = Ks, t === Qi || t === ic ? (t = Xf(), Ue = 3) : t === Kr ? (t = Xf(), Ue = 4) : Ue = t === Au ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, aa = t, je === null && (Pe = 1, vc(
      e,
      ra(t, e.current)
    ));
  }
  function zm() {
    var e = ea.current;
    return e === null ? !0 : (Ee & 4194048) === Ee ? da === null : (Ee & 62914560) === Ee || (Ee & 536870912) !== 0 ? e === da : !1;
  }
  function Mm() {
    var e = R.H;
    return R.H = Ks, e === null ? Ks : e;
  }
  function Bm() {
    var e = R.A;
    return R.A = Fp, e;
  }
  function zc() {
    Pe = 4, Bl || (Ee & 4194048) !== Ee && ea.current !== null || (Wi = !0), (kl & 134217727) === 0 && (hi & 134217727) === 0 || Ve === null || Ol(
      Ve,
      Ee,
      la,
      !1
    );
  }
  function Xu(e, t, a) {
    var l = Le;
    Le |= 2;
    var i = Mm(), n = Bm();
    (Ve !== e || Ee !== t) && (Tc = null, es(e, t)), t = !1;
    var f = Pe;
    e: do
      try {
        if (Ue !== 0 && je !== null) {
          var h = je, S = aa;
          switch (Ue) {
            case 8:
              Vu(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ea.current === null && (t = !0);
              var N = Ue;
              if (Ue = 0, aa = null, ts(e, h, S, N), a && Wi) {
                f = 0;
                break e;
              }
              break;
            default:
              N = Ue, Ue = 0, aa = null, ts(e, h, S, N);
          }
        }
        Pp(), f = Pe;
        break;
      } catch (G) {
        Nm(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Fa = si = null, Le = l, R.H = i, R.A = n, je === null && (Ve = null, Ee = 0, Fn()), f;
  }
  function Pp() {
    for (; je !== null; ) km(je);
  }
  function eg(e, t) {
    var a = Le;
    Le |= 2;
    var l = Mm(), i = Bm();
    Ve !== e || Ee !== t ? (Tc = null, Cc = tt() + 500, es(e, t)) : Wi = va(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && je !== null) {
          t = je;
          var n = aa;
          t: switch (Ue) {
            case 1:
              Ue = 0, aa = null, ts(e, t, n, 1);
              break;
            case 2:
            case 9:
              if (Qf(n)) {
                Ue = 0, aa = null, Lm(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || Ve !== e || (Ue = 7), Ba(e);
              }, n.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Qf(n) ? (Ue = 0, aa = null, Lm(t)) : (Ue = 0, aa = null, ts(e, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (je.tag) {
                case 26:
                  f = je.memoizedState;
                case 5:
                case 27:
                  var h = je;
                  if (f ? bh(f) : h.stateNode.complete) {
                    Ue = 0, aa = null;
                    var S = h.sibling;
                    if (S !== null) je = S;
                    else {
                      var N = h.return;
                      N !== null ? (je = N, Mc(N)) : je = null;
                    }
                    break t;
                  }
              }
              Ue = 0, aa = null, ts(e, t, n, 5);
              break;
            case 6:
              Ue = 0, aa = null, ts(e, t, n, 6);
              break;
            case 8:
              Vu(), Pe = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        tg();
        break;
      } catch (G) {
        Nm(e, G);
      }
    while (!0);
    return Fa = si = null, R.H = l, R.A = i, Le = a, je !== null ? 0 : (Ve = null, Ee = 0, Fn(), Pe);
  }
  function tg() {
    for (; je !== null && !Oa(); )
      km(je);
  }
  function km(e) {
    var t = lm(e.alternate, e, nl);
    e.memoizedProps = e.pendingProps, t === null ? Mc(e) : je = t;
  }
  function Lm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Wd(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ee
        );
        break;
      case 11:
        t = Wd(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ee
        );
        break;
      case 5:
        nu(t);
      default:
        sm(a, t), t = je = Bf(t, nl), t = lm(a, t, nl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Mc(e) : je = t;
  }
  function ts(e, t, a, l) {
    Fa = si = null, nu(t), Vi = null, Hs = 0;
    var i = t.return;
    try {
      if (Qp(
        e,
        i,
        t,
        a,
        Ee
      )) {
        Pe = 1, vc(
          e,
          ra(a, e.current)
        ), je = null;
        return;
      }
    } catch (n) {
      if (i !== null) throw je = i, n;
      Pe = 1, vc(
        e,
        ra(a, e.current)
      ), je = null;
      return;
    }
    t.flags & 32768 ? (Ce || l === 1 ? e = !0 : Wi || (Ee & 536870912) !== 0 ? e = !1 : (Bl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ea.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Rm(t, e)) : Mc(t);
  }
  function Mc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Rm(
          t,
          Bl
        );
        return;
      }
      e = t.return;
      var a = Zp(
        t.alternate,
        t,
        nl
      );
      if (a !== null) {
        je = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        je = t;
        return;
      }
      je = t = e;
    } while (t !== null);
    Pe === 0 && (Pe = 5);
  }
  function Rm(e, t) {
    do {
      var a = $p(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, je = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        je = e;
        return;
      }
      je = e = a;
    } while (e !== null);
    Pe = 6, je = null;
  }
  function Om(e, t, a, l, i, n, f, h, S) {
    e.cancelPendingCommit = null;
    do
      Bc();
    while (pt !== 0);
    if ((Le & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (n = t.lanes | t.childLanes, n |= kr, wi(
        e,
        a,
        n,
        f,
        h,
        S
      ), e === Ve && (je = Ve = null, Ee = 0), Pi = t, Rl = e, cl = a, Gu = n, Yu = i, Em = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, sg(gl, function() {
        return Gm(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = R.T, R.T = null, i = I.p, I.p = 2, f = Le, Le |= 4;
        try {
          Kp(e, t, a);
        } finally {
          Le = f, I.p = i, R.T = l;
        }
      }
      pt = 1, _m(), Um(), qm();
    }
  }
  function _m() {
    if (pt === 1) {
      pt = 0;
      var e = Rl, t = Pi, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = R.T, R.T = null;
        var l = I.p;
        I.p = 2;
        var i = Le;
        Le |= 4;
        try {
          ym(t, e);
          var n = lo, f = jf(e.containerInfo), h = n.focusedElem, S = n.selectionRange;
          if (f !== h && h && h.ownerDocument && Af(
            h.ownerDocument.documentElement,
            h
          )) {
            if (S !== null && Tr(h)) {
              var N = S.start, G = S.end;
              if (G === void 0 && (G = N), "selectionStart" in h)
                h.selectionStart = N, h.selectionEnd = Math.min(
                  G,
                  h.value.length
                );
              else {
                var V = h.ownerDocument || document, B = V && V.defaultView || window;
                if (B.getSelection) {
                  var O = B.getSelection(), se = h.textContent.length, fe = Math.min(S.start, se), Qe = S.end === void 0 ? fe : Math.min(S.end, se);
                  !O.extend && fe > Qe && (f = Qe, Qe = fe, fe = f);
                  var D = Sf(
                    h,
                    fe
                  ), w = Sf(
                    h,
                    Qe
                  );
                  if (D && w && (O.rangeCount !== 1 || O.anchorNode !== D.node || O.anchorOffset !== D.offset || O.focusNode !== w.node || O.focusOffset !== w.offset)) {
                    var T = V.createRange();
                    T.setStart(D.node, D.offset), O.removeAllRanges(), fe > Qe ? (O.addRange(T), O.extend(w.node, w.offset)) : (T.setEnd(w.node, w.offset), O.addRange(T));
                  }
                }
              }
            }
            for (V = [], O = h; O = O.parentNode; )
              O.nodeType === 1 && V.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < V.length; h++) {
              var Y = V[h];
              Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
            }
          }
          Vc = !!ao, lo = ao = null;
        } finally {
          Le = i, I.p = l, R.T = a;
        }
      }
      e.current = t, pt = 2;
    }
  }
  function Um() {
    if (pt === 2) {
      pt = 0;
      var e = Rl, t = Pi, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = R.T, R.T = null;
        var l = I.p;
        I.p = 2;
        var i = Le;
        Le |= 4;
        try {
          dm(e, t.alternate, t);
        } finally {
          Le = i, I.p = l, R.T = a;
        }
      }
      pt = 3;
    }
  }
  function qm() {
    if (pt === 4 || pt === 3) {
      pt = 0, _a();
      var e = Rl, t = Pi, a = cl, l = Em;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? pt = 5 : (pt = 0, Pi = Rl = null, Hm(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (Ll = null), js(a), t = t.stateNode, St && typeof St.onCommitFiberRoot == "function")
        try {
          St.onCommitFiberRoot(
            yl,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = R.T, i = I.p, I.p = 2, R.T = null;
        try {
          for (var n = e.onRecoverableError, f = 0; f < l.length; f++) {
            var h = l[f];
            n(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          R.T = t, I.p = i;
        }
      }
      (cl & 3) !== 0 && Bc(), Ba(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === Qu ? ln++ : (ln = 0, Qu = e) : ln = 0, sn(0);
    }
  }
  function Hm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Us(t)));
  }
  function Bc() {
    return _m(), Um(), qm(), Gm();
  }
  function Gm() {
    if (pt !== 5) return !1;
    var e = Rl, t = Gu;
    Gu = 0;
    var a = js(cl), l = R.T, i = I.p;
    try {
      I.p = 32 > a ? 32 : a, R.T = null, a = Yu, Yu = null;
      var n = Rl, f = cl;
      if (pt = 0, Pi = Rl = null, cl = 0, (Le & 6) !== 0) throw Error(u(331));
      var h = Le;
      if (Le |= 4, Am(n.current), bm(
        n,
        n.current,
        f,
        a
      ), Le = h, sn(0, !1), St && typeof St.onPostCommitFiberRoot == "function")
        try {
          St.onPostCommitFiberRoot(yl, n);
        } catch {
        }
      return !0;
    } finally {
      I.p = i, R.T = l, Hm(e, t);
    }
  }
  function Ym(e, t, a) {
    t = ra(a, t), t = Su(e.stateNode, t, 2), e = Tl(e, t, 2), e !== null && (ht(e, 2), Ba(e));
  }
  function qe(e, t, a) {
    if (e.tag === 3)
      Ym(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ym(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ll === null || !Ll.has(l))) {
            e = ra(a, e), a = Qd(2), l = Tl(t, a, 2), l !== null && (Vd(
              a,
              l,
              t,
              e
            ), ht(l, 2), Ba(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zu(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Wp();
      var i = /* @__PURE__ */ new Set();
      l.set(t, i);
    } else
      i = l.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(t, i));
    i.has(a) || (Uu = !0, i.add(a), e = ag.bind(null, e, t, a), t.then(e, e));
  }
  function ag(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ve === e && (Ee & a) === a && (Pe === 4 || Pe === 3 && (Ee & 62914560) === Ee && 300 > tt() - Dc ? (Le & 2) === 0 && es(e, 0) : qu |= a, Ii === Ee && (Ii = 0)), Ba(e);
  }
  function Qm(e, t) {
    t === 0 && (t = Wt()), e = ai(e, t), e !== null && (ht(e, t), Ba(e));
  }
  function lg(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Qm(e, a);
  }
  function ig(e, t) {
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
        throw Error(u(314));
    }
    l !== null && l.delete(t), Qm(e, a);
  }
  function sg(e, t) {
    return Si(e, t);
  }
  var kc = null, as = null, $u = !1, Lc = !1, Ku = !1, _l = 0;
  function Ba(e) {
    e !== as && e.next === null && (as === null ? kc = as = e : as = as.next = e), Lc = !0, $u || ($u = !0, cg());
  }
  function sn(e, t) {
    if (!Ku && Lc) {
      Ku = !0;
      do
        for (var a = !1, l = kc; l !== null; ) {
          if (e !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var n = 0;
            else {
              var f = l.suspendedLanes, h = l.pingedLanes;
              n = (1 << 31 - Tt(42 | e) + 1) - 1, n &= i & ~(f & ~h), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, $m(l, n));
          } else
            n = Ee, n = ji(
              l,
              l === Ve ? n : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (n & 3) === 0 || va(l, n) || (a = !0, $m(l, n));
          l = l.next;
        }
      while (a);
      Ku = !1;
    }
  }
  function ng() {
    Vm();
  }
  function Vm() {
    Lc = $u = !1;
    var e = 0;
    _l !== 0 && yg() && (e = _l);
    for (var t = tt(), a = null, l = kc; l !== null; ) {
      var i = l.next, n = Xm(l, t);
      n === 0 ? (l.next = null, a === null ? kc = i : a.next = i, i === null && (as = a)) : (a = l, (e !== 0 || (n & 3) !== 0) && (Lc = !0)), l = i;
    }
    pt !== 0 && pt !== 5 || sn(e), _l !== 0 && (_l = 0);
  }
  function Xm(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, n = e.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - Tt(n), h = 1 << f, S = i[f];
      S === -1 ? ((h & a) === 0 || (h & l) !== 0) && (i[f] = dr(h, t)) : S <= t && (e.expiredLanes |= h), n &= ~h;
    }
    if (t = Ve, a = Ee, a = ji(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && bs(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || va(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && bs(l), js(a)) {
        case 2:
        case 8:
          a = Ai;
          break;
        case 32:
          a = gl;
          break;
        case 268435456:
          a = xs;
          break;
        default:
          a = gl;
      }
      return l = Zm.bind(null, e), a = Si(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && bs(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Zm(e, t) {
    if (pt !== 0 && pt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (Bc() && e.callbackNode !== a)
      return null;
    var l = Ee;
    return l = ji(
      e,
      e === Ve ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Cm(e, l, t), Xm(e, tt()), e.callbackNode != null && e.callbackNode === a ? Zm.bind(null, e) : null);
  }
  function $m(e, t) {
    if (Bc()) return null;
    Cm(e, t, !0);
  }
  function cg() {
    bg(function() {
      (Le & 6) !== 0 ? Si(
        pl,
        ng
      ) : Vm();
    });
  }
  function Ju() {
    if (_l === 0) {
      var e = Gi;
      e === 0 && (e = Fl, Fl <<= 1, (Fl & 261888) === 0 && (Fl = 256)), _l = e;
    }
    return _l;
  }
  function Km(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Yn("" + e);
  }
  function Jm(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function rg(e, t, a, l, i) {
    if (t === "submit" && a && a.stateNode === i) {
      var n = Km(
        (i[At] || null).action
      ), f = l.submitter;
      f && (t = (t = f[At] || null) ? Km(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var h = new Zn(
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
                if (_l !== 0) {
                  var S = f ? Jm(i, f) : new FormData(i);
                  pu(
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
                typeof n == "function" && (h.preventDefault(), S = f ? Jm(i, f) : new FormData(i), pu(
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
  for (var Fu = 0; Fu < Br.length; Fu++) {
    var Wu = Br[Fu], ug = Wu.toLowerCase(), og = Wu[0].toUpperCase() + Wu.slice(1);
    Aa(
      ug,
      "on" + og
    );
  }
  Aa(Df, "onAnimationEnd"), Aa(Cf, "onAnimationIteration"), Aa(Tf, "onAnimationStart"), Aa("dblclick", "onDoubleClick"), Aa("focusin", "onFocus"), Aa("focusout", "onBlur"), Aa(Dp, "onTransitionRun"), Aa(Cp, "onTransitionStart"), Aa(Tp, "onTransitionCancel"), Aa(Nf, "onTransitionEnd"), ba("onMouseEnter", ["mouseout", "mouseover"]), ba("onMouseLeave", ["mouseout", "mouseover"]), ba("onPointerEnter", ["pointerout", "pointerover"]), ba("onPointerLeave", ["pointerout", "pointerover"]), Va(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Va(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Va("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Va(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Va(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Va(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var nn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nn)
  );
  function Fm(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], i = l.event;
      l = l.listeners;
      e: {
        var n = void 0;
        if (t)
          for (var f = l.length - 1; 0 <= f; f--) {
            var h = l[f], S = h.instance, N = h.currentTarget;
            if (h = h.listener, S !== n && i.isPropagationStopped())
              break e;
            n = h, i.currentTarget = N;
            try {
              n(i);
            } catch (G) {
              Jn(G);
            }
            i.currentTarget = null, n = S;
          }
        else
          for (f = 0; f < l.length; f++) {
            if (h = l[f], S = h.instance, N = h.currentTarget, h = h.listener, S !== n && i.isPropagationStopped())
              break e;
            n = h, i.currentTarget = N;
            try {
              n(i);
            } catch (G) {
              Jn(G);
            }
            i.currentTarget = null, n = S;
          }
      }
    }
  }
  function we(e, t) {
    var a = t[vl];
    a === void 0 && (a = t[vl] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (Wm(t, e, 2, !1), a.add(l));
  }
  function Iu(e, t, a) {
    var l = 0;
    t && (l |= 4), Wm(
      a,
      e,
      l,
      t
    );
  }
  var Rc = "_reactListening" + Math.random().toString(36).slice(2);
  function Pu(e) {
    if (!e[Rc]) {
      e[Rc] = !0, _n.forEach(function(a) {
        a !== "selectionchange" && (fg.has(a) || Iu(a, !1, e), Iu(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Rc] || (t[Rc] = !0, Iu("selectionchange", !1, t));
    }
  }
  function Wm(e, t, a, l) {
    switch (Dh(t)) {
      case 2:
        var i = qg;
        break;
      case 8:
        i = Hg;
        break;
      default:
        i = po;
    }
    a = i.bind(
      null,
      t,
      a,
      e
    ), i = void 0, !br || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), l ? i !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, a, !0) : i !== void 0 ? e.addEventListener(t, a, {
      passive: i
    }) : e.addEventListener(t, a, !1);
  }
  function eo(e, t, a, l, i) {
    var n = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var f = l.tag;
        if (f === 3 || f === 4) {
          var h = l.stateNode.containerInfo;
          if (h === i) break;
          if (f === 4)
            for (f = l.return; f !== null; ) {
              var S = f.tag;
              if ((S === 3 || S === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = bl(h), f === null) return;
            if (S = f.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              l = n = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    tf(function() {
      var N = n, G = yr(a), V = [];
      e: {
        var B = zf.get(e);
        if (B !== void 0) {
          var O = Zn, se = e;
          switch (e) {
            case "keypress":
              if (Vn(a) === 0) break e;
            case "keydown":
            case "keyup":
              O = ip;
              break;
            case "focusin":
              se = "focus", O = jr;
              break;
            case "focusout":
              se = "blur", O = jr;
              break;
            case "beforeblur":
            case "afterblur":
              O = jr;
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
              O = sf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Z0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = cp;
              break;
            case Df:
            case Cf:
            case Tf:
              O = J0;
              break;
            case Nf:
              O = up;
              break;
            case "scroll":
            case "scrollend":
              O = V0;
              break;
            case "wheel":
              O = fp;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = W0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = cf;
              break;
            case "toggle":
            case "beforetoggle":
              O = mp;
          }
          var fe = (t & 4) !== 0, Qe = !fe && (e === "scroll" || e === "scrollend"), D = fe ? B !== null ? B + "Capture" : null : B;
          fe = [];
          for (var w = N, T; w !== null; ) {
            var Y = w;
            if (T = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || T === null || D === null || (Y = Cs(w, D), Y != null && fe.push(
              cn(w, Y, T)
            )), Qe) break;
            w = w.return;
          }
          0 < fe.length && (B = new O(
            B,
            se,
            null,
            a,
            G
          ), V.push({ event: B, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", B && a !== gr && (se = a.relatedTarget || a.fromElement) && (bl(se) || se[Ga]))
            break e;
          if ((O || B) && (B = G.window === G ? G : (B = G.ownerDocument) ? B.defaultView || B.parentWindow : window, O ? (se = a.relatedTarget || a.toElement, O = N, se = se ? bl(se) : null, se !== null && (Qe = m(se), fe = se.tag, se !== Qe || fe !== 5 && fe !== 27 && fe !== 6) && (se = null)) : (O = null, se = N), O !== se)) {
            if (fe = sf, Y = "onMouseLeave", D = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (fe = cf, Y = "onPointerLeave", D = "onPointerEnter", w = "pointer"), Qe = O == null ? B : Qa(O), T = se == null ? B : Qa(se), B = new fe(
              Y,
              w + "leave",
              O,
              a,
              G
            ), B.target = Qe, B.relatedTarget = T, Y = null, bl(G) === N && (fe = new fe(
              D,
              w + "enter",
              se,
              a,
              G
            ), fe.target = T, fe.relatedTarget = Qe, Y = fe), Qe = Y, O && se)
              t: {
                for (fe = dg, D = O, w = se, T = 0, Y = D; Y; Y = fe(Y))
                  T++;
                Y = 0;
                for (var ue = w; ue; ue = fe(ue))
                  Y++;
                for (; 0 < T - Y; )
                  D = fe(D), T--;
                for (; 0 < Y - T; )
                  w = fe(w), Y--;
                for (; T--; ) {
                  if (D === w || w !== null && D === w.alternate) {
                    fe = D;
                    break t;
                  }
                  D = fe(D), w = fe(w);
                }
                fe = null;
              }
            else fe = null;
            O !== null && Im(
              V,
              B,
              O,
              fe,
              !1
            ), se !== null && Qe !== null && Im(
              V,
              Qe,
              se,
              fe,
              !0
            );
          }
        }
        e: {
          if (B = N ? Qa(N) : window, O = B.nodeName && B.nodeName.toLowerCase(), O === "select" || O === "input" && B.type === "file")
            var Me = pf;
          else if (mf(B))
            if (gf)
              Me = jp;
            else {
              Me = Sp;
              var ne = xp;
            }
          else
            O = B.nodeName, !O || O.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? N && pr(N.elementType) && (Me = pf) : Me = Ap;
          if (Me && (Me = Me(e, N))) {
            hf(
              V,
              Me,
              a,
              G
            );
            break e;
          }
          ne && ne(e, B, N), e === "focusout" && N && B.type === "number" && N.memoizedProps.value != null && ie(B, "number", B.value);
        }
        switch (ne = N ? Qa(N) : window, e) {
          case "focusin":
            (mf(ne) || ne.contentEditable === "true") && (ki = ne, Nr = N, Rs = null);
            break;
          case "focusout":
            Rs = Nr = ki = null;
            break;
          case "mousedown":
            zr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            zr = !1, wf(V, a, G);
            break;
          case "selectionchange":
            if (Ep) break;
          case "keydown":
          case "keyup":
            wf(V, a, G);
        }
        var xe;
        if (Er)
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
          Bi ? ff(e, a) && (De = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (De = "onCompositionStart");
        De && (rf && a.locale !== "ko" && (Bi || De !== "onCompositionStart" ? De === "onCompositionEnd" && Bi && (xe = af()) : (Sl = G, xr = "value" in Sl ? Sl.value : Sl.textContent, Bi = !0)), ne = Oc(N, De), 0 < ne.length && (De = new nf(
          De,
          e,
          null,
          a,
          G
        ), V.push({ event: De, listeners: ne }), xe ? De.data = xe : (xe = df(a), xe !== null && (De.data = xe)))), (xe = pp ? gp(e, a) : yp(e, a)) && (De = Oc(N, "onBeforeInput"), 0 < De.length && (ne = new nf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          G
        ), V.push({
          event: ne,
          listeners: De
        }), ne.data = xe)), rg(
          V,
          e,
          N,
          a,
          G
        );
      }
      Fm(V, t);
    });
  }
  function cn(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Oc(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var i = e, n = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || n === null || (i = Cs(e, a), i != null && l.unshift(
        cn(e, i, n)
      ), i = Cs(e, t), i != null && l.push(
        cn(e, i, n)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function dg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Im(e, t, a, l, i) {
    for (var n = t._reactName, f = []; a !== null && a !== l; ) {
      var h = a, S = h.alternate, N = h.stateNode;
      if (h = h.tag, S !== null && S === l) break;
      h !== 5 && h !== 26 && h !== 27 || N === null || (S = N, i ? (N = Cs(a, n), N != null && f.unshift(
        cn(a, N, S)
      )) : i || (N = Cs(a, n), N != null && f.push(
        cn(a, N, S)
      ))), a = a.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var mg = /\r\n?/g, hg = /\u0000|\uFFFD/g;
  function Pm(e) {
    return (typeof e == "string" ? e : "" + e).replace(mg, `
`).replace(hg, "");
  }
  function eh(e, t) {
    return t = Pm(t), Pm(e) === t;
  }
  function Ye(e, t, a, l, i, n) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || Re(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Re(e, "" + l);
        break;
      case "className":
        Xa(e, "class", l);
        break;
      case "tabIndex":
        Xa(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Xa(e, a, l);
        break;
      case "style":
        Sa(e, l, n);
        break;
      case "data":
        if (t !== "object") {
          Xa(e, "data", l);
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
        l = Yn("" + l), e.setAttribute(a, l);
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
          typeof n == "function" && (a === "formAction" ? (t !== "input" && Ye(e, t, "name", i.name, i, null), Ye(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Ye(e, t, "encType", i.encType, i, null), Ye(e, t, "method", i.method, i, null), Ye(e, t, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Yn("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Za);
        break;
      case "onScroll":
        l != null && we("scroll", e);
        break;
      case "onScrollEnd":
        l != null && we("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(u(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(u(60));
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
        a = Yn("" + l), e.setAttributeNS(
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
        we("beforetoggle", e), we("toggle", e), Ti(e, "popover", l);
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
        Ti(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Y0.get(a) || a, Ti(e, a, l));
    }
  }
  function to(e, t, a, l, i, n) {
    switch (a) {
      case "style":
        Sa(e, l, n);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(u(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Re(e, l) : (typeof l == "number" || typeof l == "bigint") && Re(e, "" + l);
        break;
      case "onScroll":
        l != null && we("scroll", e);
        break;
      case "onScrollEnd":
        l != null && we("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = Za);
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
        if (!Ci.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), t = a.slice(2, i ? a.length - 7 : void 0), n = e[At] || null, n = n != null ? n[a] : null, typeof n == "function" && e.removeEventListener(t, n, i), typeof l == "function")) {
              typeof n != "function" && n !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, i);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Ti(e, a, l);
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
        we("error", e), we("load", e);
        var l = !1, i = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var f = a[n];
            if (f != null)
              switch (n) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Ye(e, t, n, f, a, null);
              }
          }
        i && Ye(e, t, "srcSet", a.srcSet, a, null), l && Ye(e, t, "src", a.src, a, null);
        return;
      case "input":
        we("invalid", e);
        var h = n = f = i = null, S = null, N = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var G = a[l];
            if (G != null)
              switch (l) {
                case "name":
                  i = G;
                  break;
                case "type":
                  f = G;
                  break;
                case "checked":
                  S = G;
                  break;
                case "defaultChecked":
                  N = G;
                  break;
                case "value":
                  n = G;
                  break;
                case "defaultValue":
                  h = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Ye(e, t, l, G, a, null);
              }
          }
        $(
          e,
          n,
          h,
          S,
          N,
          f,
          i,
          !1
        );
        return;
      case "select":
        we("invalid", e), l = f = n = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (h = a[i], h != null))
            switch (i) {
              case "value":
                n = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                l = h;
              default:
                Ye(e, t, i, h, a, null);
            }
        t = n, a = f, e.multiple = !!l, t != null ? de(e, !!l, t, !1) : a != null && de(e, !!l, a, !0);
        return;
      case "textarea":
        we("invalid", e), n = i = l = null;
        for (f in a)
          if (a.hasOwnProperty(f) && (h = a[f], h != null))
            switch (f) {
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
                if (h != null) throw Error(u(91));
                break;
              default:
                Ye(e, t, f, h, a, null);
            }
        re(e, l, i, n);
        return;
      case "option":
        for (S in a)
          if (a.hasOwnProperty(S) && (l = a[S], l != null))
            switch (S) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ye(e, t, S, l, a, null);
            }
        return;
      case "dialog":
        we("beforetoggle", e), we("toggle", e), we("cancel", e), we("close", e);
        break;
      case "iframe":
      case "object":
        we("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < nn.length; l++)
          we(nn[l], e);
        break;
      case "image":
        we("error", e), we("load", e);
        break;
      case "details":
        we("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        we("error", e), we("load", e);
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
                throw Error(u(137, t));
              default:
                Ye(e, t, N, l, a, null);
            }
        return;
      default:
        if (pr(t)) {
          for (G in a)
            a.hasOwnProperty(G) && (l = a[G], l !== void 0 && to(
              e,
              t,
              G,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (h in a)
      a.hasOwnProperty(h) && (l = a[h], l != null && Ye(e, t, h, l, a, null));
  }
  function pg(e, t, a, l) {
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
        var i = null, n = null, f = null, h = null, S = null, N = null, G = null;
        for (O in a) {
          var V = a[O];
          if (a.hasOwnProperty(O) && V != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = V;
              default:
                l.hasOwnProperty(O) || Ye(e, t, O, null, l, V);
            }
        }
        for (var B in l) {
          var O = l[B];
          if (V = a[B], l.hasOwnProperty(B) && (O != null || V != null))
            switch (B) {
              case "type":
                n = O;
                break;
              case "name":
                i = O;
                break;
              case "checked":
                N = O;
                break;
              case "defaultChecked":
                G = O;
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
                O !== V && Ye(
                  e,
                  t,
                  B,
                  O,
                  l,
                  V
                );
            }
        }
        E(
          e,
          f,
          h,
          S,
          N,
          G,
          n,
          i
        );
        return;
      case "select":
        O = f = h = B = null;
        for (n in a)
          if (S = a[n], a.hasOwnProperty(n) && S != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                O = S;
              default:
                l.hasOwnProperty(n) || Ye(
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
                B = n;
                break;
              case "defaultValue":
                h = n;
                break;
              case "multiple":
                f = n;
              default:
                n !== S && Ye(
                  e,
                  t,
                  i,
                  n,
                  l,
                  S
                );
            }
        t = h, a = f, l = O, B != null ? de(e, !!a, B, !1) : !!l != !!a && (t != null ? de(e, !!a, t, !0) : de(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        O = B = null;
        for (h in a)
          if (i = a[h], a.hasOwnProperty(h) && i != null && !l.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, h, null, l, i);
            }
        for (f in l)
          if (i = l[f], n = a[f], l.hasOwnProperty(f) && (i != null || n != null))
            switch (f) {
              case "value":
                B = i;
                break;
              case "defaultValue":
                O = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(u(91));
                break;
              default:
                i !== n && Ye(e, t, f, i, l, n);
            }
        me(e, B, O);
        return;
      case "option":
        for (var se in a)
          if (B = a[se], a.hasOwnProperty(se) && B != null && !l.hasOwnProperty(se))
            switch (se) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  se,
                  null,
                  l,
                  B
                );
            }
        for (S in l)
          if (B = l[S], O = a[S], l.hasOwnProperty(S) && B !== O && (B != null || O != null))
            switch (S) {
              case "selected":
                e.selected = B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  S,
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
          B = a[fe], a.hasOwnProperty(fe) && B != null && !l.hasOwnProperty(fe) && Ye(e, t, fe, null, l, B);
        for (N in l)
          if (B = l[N], O = a[N], l.hasOwnProperty(N) && B !== O && (B != null || O != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(u(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  N,
                  B,
                  l,
                  O
                );
            }
        return;
      default:
        if (pr(t)) {
          for (var Qe in a)
            B = a[Qe], a.hasOwnProperty(Qe) && B !== void 0 && !l.hasOwnProperty(Qe) && to(
              e,
              t,
              Qe,
              void 0,
              l,
              B
            );
          for (G in l)
            B = l[G], O = a[G], !l.hasOwnProperty(G) || B === O || B === void 0 && O === void 0 || to(
              e,
              t,
              G,
              B,
              l,
              O
            );
          return;
        }
    }
    for (var D in a)
      B = a[D], a.hasOwnProperty(D) && B != null && !l.hasOwnProperty(D) && Ye(e, t, D, null, l, B);
    for (V in l)
      B = l[V], O = a[V], !l.hasOwnProperty(V) || B === O || B == null && O == null || Ye(e, t, V, B, l, O);
  }
  function th(e) {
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
  function gg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var i = a[l], n = i.transferSize, f = i.initiatorType, h = i.duration;
        if (n && h && th(f)) {
          for (f = 0, h = i.responseEnd, l += 1; l < a.length; l++) {
            var S = a[l], N = S.startTime;
            if (N > h) break;
            var G = S.transferSize, V = S.initiatorType;
            G && th(V) && (S = S.responseEnd, f += G * (S < h ? 1 : (h - N) / (S - N)));
          }
          if (--l, t += 8 * (n + f) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ao = null, lo = null;
  function _c(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ah(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function lh(e, t) {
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
  function io(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var so = null;
  function yg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === so ? !1 : (so = e, !0) : (so = null, !1);
  }
  var ih = typeof setTimeout == "function" ? setTimeout : void 0, vg = typeof clearTimeout == "function" ? clearTimeout : void 0, sh = typeof Promise == "function" ? Promise : void 0, bg = typeof queueMicrotask == "function" ? queueMicrotask : typeof sh < "u" ? function(e) {
    return sh.resolve(null).then(e).catch(xg);
  } : ih;
  function xg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ul(e) {
    return e === "head";
  }
  function nh(e, t) {
    var a = t, l = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(i), ns(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          rn(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, rn(a);
          for (var n = a.firstChild; n; ) {
            var f = n.nextSibling, h = n.nodeName;
            n[Ta] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = f;
          }
        } else
          a === "body" && rn(e.ownerDocument.body);
      a = i;
    } while (a);
    ns(t);
  }
  function ch(e, t) {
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
  function no(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          no(a), ws(a);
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
  function Sg(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var i = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ta])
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
  function Ag(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ma(e.nextSibling), e === null)) return null;
    return e;
  }
  function rh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ma(e.nextSibling), e === null)) return null;
    return e;
  }
  function co(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ro(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function jg(e, t) {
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
  var uo = null;
  function uh(e) {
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
  function oh(e) {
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
  function fh(e, t, a) {
    switch (t = _c(a), e) {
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
  function rn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ws(e);
  }
  var ha = /* @__PURE__ */ new Map(), dh = /* @__PURE__ */ new Set();
  function Uc(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var rl = I.d;
  I.d = {
    f: wg,
    r: Eg,
    D: Dg,
    C: Cg,
    L: Tg,
    m: Ng,
    X: Mg,
    S: zg,
    M: Bg
  };
  function wg() {
    var e = rl.f(), t = Nc();
    return e || t;
  }
  function Eg(e) {
    var t = Xe(e);
    t !== null && t.tag === 5 && t.type === "form" ? Nd(t) : rl.r(e);
  }
  var ls = typeof document > "u" ? null : document;
  function mh(e, t, a) {
    var l = ls;
    if (l && typeof t == "string" && t) {
      var i = b(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), dh.has(i) || (dh.add(i), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(i) === null && (t = l.createElement("link"), Dt(t, "link", e), ct(t), l.head.appendChild(t)));
    }
  }
  function Dg(e) {
    rl.D(e), mh("dns-prefetch", e, null);
  }
  function Cg(e, t) {
    rl.C(e, t), mh("preconnect", e, t);
  }
  function Tg(e, t, a) {
    rl.L(e, t, a);
    var l = ls;
    if (l && e && t) {
      var i = 'link[rel="preload"][as="' + b(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + b(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + b(
        a.imageSizes
      ) + '"]')) : i += '[href="' + b(e) + '"]';
      var n = i;
      switch (t) {
        case "style":
          n = is(e);
          break;
        case "script":
          n = ss(e);
      }
      ha.has(n) || (e = x(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), ha.set(n, e), l.querySelector(i) !== null || t === "style" && l.querySelector(un(n)) || t === "script" && l.querySelector(on(n)) || (t = l.createElement("link"), Dt(t, "link", e), ct(t), l.head.appendChild(t)));
    }
  }
  function Ng(e, t) {
    rl.m(e, t);
    var a = ls;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + b(l) + '"][href="' + b(e) + '"]', n = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ss(e);
      }
      if (!ha.has(n) && (e = x({ rel: "modulepreload", href: e }, t), ha.set(n, e), a.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(on(n)))
              return;
        }
        l = a.createElement("link"), Dt(l, "link", e), ct(l), a.head.appendChild(l);
      }
    }
  }
  function zg(e, t, a) {
    rl.S(e, t, a);
    var l = ls;
    if (l && e) {
      var i = xl(l).hoistableStyles, n = is(e);
      t = t || "default";
      var f = i.get(n);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = l.querySelector(
          un(n)
        ))
          h.loading = 5;
        else {
          e = x(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = ha.get(n)) && oo(e, a);
          var S = f = l.createElement("link");
          ct(S), Dt(S, "link", e), S._p = new Promise(function(N, G) {
            S.onload = N, S.onerror = G;
          }), S.addEventListener("load", function() {
            h.loading |= 1;
          }), S.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, qc(f, t, l);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, i.set(n, f);
      }
    }
  }
  function Mg(e, t) {
    rl.X(e, t);
    var a = ls;
    if (a && e) {
      var l = xl(a).hoistableScripts, i = ss(e), n = l.get(i);
      n || (n = a.querySelector(on(i)), n || (e = x({ src: e, async: !0 }, t), (t = ha.get(i)) && fo(e, t), n = a.createElement("script"), ct(n), Dt(n, "link", e), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(i, n));
    }
  }
  function Bg(e, t) {
    rl.M(e, t);
    var a = ls;
    if (a && e) {
      var l = xl(a).hoistableScripts, i = ss(e), n = l.get(i);
      n || (n = a.querySelector(on(i)), n || (e = x({ src: e, async: !0, type: "module" }, t), (t = ha.get(i)) && fo(e, t), n = a.createElement("script"), ct(n), Dt(n, "link", e), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(i, n));
    }
  }
  function hh(e, t, a, l) {
    var i = (i = ve.current) ? Uc(i) : null;
    if (!i) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = is(a.href), a = xl(
          i
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = is(a.href);
          var n = xl(
            i
          ).hoistableStyles, f = n.get(e);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(e, f), (n = i.querySelector(
            un(e)
          )) && !n._p && (f.instance = n, f.state.loading = 5), ha.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, ha.set(e, a), n || kg(
            i,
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
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = ss(a), a = xl(
          i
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
  function is(e) {
    return 'href="' + b(e) + '"';
  }
  function un(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ph(e) {
    return x({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function kg(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), Dt(t, "link", a), ct(t), e.head.appendChild(t));
  }
  function ss(e) {
    return '[src="' + b(e) + '"]';
  }
  function on(e) {
    return "script[async]" + e;
  }
  function gh(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + b(a.href) + '"]'
          );
          if (l)
            return t.instance = l, ct(l), l;
          var i = x({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ct(l), Dt(l, "style", i), qc(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          i = is(a.href);
          var n = e.querySelector(
            un(i)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ct(n), n;
          l = ph(a), (i = ha.get(i)) && oo(l, i), n = (e.ownerDocument || e).createElement("link"), ct(n);
          var f = n;
          return f._p = new Promise(function(h, S) {
            f.onload = h, f.onerror = S;
          }), Dt(n, "link", l), t.state.loading |= 4, qc(n, a.precedence, e), t.instance = n;
        case "script":
          return n = ss(a.src), (i = e.querySelector(
            on(n)
          )) ? (t.instance = i, ct(i), i) : (l = a, (i = ha.get(n)) && (l = x({}, a), fo(l, i)), e = e.ownerDocument || e, i = e.createElement("script"), ct(i), Dt(i, "link", l), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, qc(l, a.precedence, e));
    return t.instance;
  }
  function qc(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = l.length ? l[l.length - 1] : null, n = i, f = 0; f < l.length; f++) {
      var h = l[f];
      if (h.dataset.precedence === t) n = h;
      else if (n !== i) break;
    }
    n ? n.parentNode.insertBefore(e, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function oo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function fo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Hc = null;
  function yh(e, t, a) {
    if (Hc === null) {
      var l = /* @__PURE__ */ new Map(), i = Hc = /* @__PURE__ */ new Map();
      i.set(a, l);
    } else
      i = Hc, l = i.get(a), l || (l = /* @__PURE__ */ new Map(), i.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), i = 0; i < a.length; i++) {
      var n = a[i];
      if (!(n[Ta] || n[nt] || e === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = e + f;
        var h = l.get(f);
        h ? h.push(n) : l.set(f, [n]);
      }
    }
    return l;
  }
  function vh(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Lg(e, t, a) {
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
  function bh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Rg(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = is(l.href), n = t.querySelector(
          un(i)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Gc.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = n, ct(n);
          return;
        }
        n = t.ownerDocument || t, l = ph(l), (i = ha.get(i)) && oo(l, i), n = n.createElement("link"), ct(n);
        var f = n;
        f._p = new Promise(function(h, S) {
          f.onload = h, f.onerror = S;
        }), Dt(n, "link", l), a.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Gc.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var mo = 0;
  function Og(e, t) {
    return e.stylesheets && e.count === 0 && Qc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Qc(e, e.stylesheets), e.unsuspend) {
          var n = e.unsuspend;
          e.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < e.imgBytes && mo === 0 && (mo = 62500 * gg());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Qc(e, e.stylesheets), e.unsuspend)) {
            var n = e.unsuspend;
            e.unsuspend = null, n();
          }
        },
        (e.imgBytes > mo ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function Gc() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Qc(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Yc = null;
  function Qc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Yc = /* @__PURE__ */ new Map(), t.forEach(_g, e), Yc = null, Gc.call(e));
  }
  function _g(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Yc.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Yc.set(e, a);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < i.length; n++) {
          var f = i[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (a.set(f.dataset.precedence, f), l = f);
        }
        l && a.set(null, l);
      }
      i = t.instance, f = i.getAttribute("data-precedence"), n = a.get(f) || l, n === l && a.set(null, i), a.set(f, i), this.count++, l = Gc.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), n ? n.parentNode.insertBefore(i, n.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var fn = {
    $$typeof: ee,
    Provider: null,
    Consumer: null,
    _currentValue: ce,
    _currentValue2: ce,
    _threadCount: 0
  };
  function Ug(e, t, a, l, i, n, f, h, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ha(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ha(0), this.hiddenUpdates = Ha(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function xh(e, t, a, l, i, n, f, h, S, N, G, V) {
    return e = new Ug(
      e,
      t,
      a,
      f,
      S,
      N,
      G,
      V,
      h
    ), t = 1, n === !0 && (t |= 24), n = Pt(3, null, null, t), e.current = n, n.stateNode = e, t = Xr(), t.refCount++, e.pooledCache = t, t.refCount++, n.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Jr(n), e;
  }
  function Sh(e) {
    return e ? (e = Oi, e) : Oi;
  }
  function Ah(e, t, a, l, i, n) {
    i = Sh(i), l.context === null ? l.context = i : l.pendingContext = i, l = Cl(t), l.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (l.callback = n), a = Tl(e, l, t), a !== null && (Jt(a, e, t), Ys(a, e, t));
  }
  function jh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function ho(e, t) {
    jh(e, t), (e = e.alternate) && jh(e, t);
  }
  function wh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ai(e, 67108864);
      t !== null && Jt(t, e, 67108864), ho(e, 67108864);
    }
  }
  function Eh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ia();
      t = He(t);
      var a = ai(e, t);
      a !== null && Jt(a, e, t), ho(e, t);
    }
  }
  var Vc = !0;
  function qg(e, t, a, l) {
    var i = R.T;
    R.T = null;
    var n = I.p;
    try {
      I.p = 2, po(e, t, a, l);
    } finally {
      I.p = n, R.T = i;
    }
  }
  function Hg(e, t, a, l) {
    var i = R.T;
    R.T = null;
    var n = I.p;
    try {
      I.p = 8, po(e, t, a, l);
    } finally {
      I.p = n, R.T = i;
    }
  }
  function po(e, t, a, l) {
    if (Vc) {
      var i = go(l);
      if (i === null)
        eo(
          e,
          t,
          l,
          Xc,
          a
        ), Ch(e, l);
      else if (Yg(
        i,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (Ch(e, l), t & 4 && -1 < Gg.indexOf(e)) {
        for (; i !== null; ) {
          var n = Xe(i);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = na(n.pendingLanes);
                  if (f !== 0) {
                    var h = n;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var S = 1 << 31 - Tt(f);
                      h.entanglements[1] |= S, f &= ~S;
                    }
                    Ba(n), (Le & 6) === 0 && (Cc = tt() + 500, sn(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ai(n, 2), h !== null && Jt(h, n, 2), Nc(), ho(n, 2);
            }
          if (n = go(l), n === null && eo(
            e,
            t,
            l,
            Xc,
            a
          ), n === i) break;
          i = n;
        }
        i !== null && l.stopPropagation();
      } else
        eo(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function go(e) {
    return e = yr(e), yo(e);
  }
  var Xc = null;
  function yo(e) {
    if (Xc = null, e = bl(e), e !== null) {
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
    return Xc = e, null;
  }
  function Dh(e) {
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
        switch (Ln()) {
          case pl:
            return 2;
          case Ai:
            return 8;
          case gl:
          case Rn:
            return 32;
          case xs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var vo = !1, ql = null, Hl = null, Gl = null, dn = /* @__PURE__ */ new Map(), mn = /* @__PURE__ */ new Map(), Yl = [], Gg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ch(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ql = null;
        break;
      case "dragenter":
      case "dragleave":
        Hl = null;
        break;
      case "mouseover":
      case "mouseout":
        Gl = null;
        break;
      case "pointerover":
      case "pointerout":
        dn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mn.delete(t.pointerId);
    }
  }
  function hn(e, t, a, l, i, n) {
    return e === null || e.nativeEvent !== n ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: n,
      targetContainers: [i]
    }, t !== null && (t = Xe(t), t !== null && wh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Yg(e, t, a, l, i) {
    switch (t) {
      case "focusin":
        return ql = hn(
          ql,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "dragenter":
        return Hl = hn(
          Hl,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "mouseover":
        return Gl = hn(
          Gl,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "pointerover":
        var n = i.pointerId;
        return dn.set(
          n,
          hn(
            dn.get(n) || null,
            e,
            t,
            a,
            l,
            i
          )
        ), !0;
      case "gotpointercapture":
        return n = i.pointerId, mn.set(
          n,
          hn(
            mn.get(n) || null,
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
  function Th(e) {
    var t = bl(e.target);
    if (t !== null) {
      var a = m(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, Di(e.priority, function() {
              Eh(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(a), t !== null) {
            e.blockedOn = t, Di(e.priority, function() {
              Eh(a);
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
  function Zc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = go(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        gr = l, a.target.dispatchEvent(l), gr = null;
      } else
        return t = Xe(a), t !== null && wh(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Nh(e, t, a) {
    Zc(e) && a.delete(t);
  }
  function Qg() {
    vo = !1, ql !== null && Zc(ql) && (ql = null), Hl !== null && Zc(Hl) && (Hl = null), Gl !== null && Zc(Gl) && (Gl = null), dn.forEach(Nh), mn.forEach(Nh);
  }
  function $c(e, t) {
    e.blockedOn === t && (e.blockedOn = null, vo || (vo = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Qg
    )));
  }
  var Kc = null;
  function zh(e) {
    Kc !== e && (Kc = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Kc === e && (Kc = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], i = e[t + 2];
          if (typeof l != "function") {
            if (yo(l || a) === null)
              continue;
            break;
          }
          var n = Xe(a);
          n !== null && (e.splice(t, 3), t -= 3, pu(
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
  function ns(e) {
    function t(S) {
      return $c(S, e);
    }
    ql !== null && $c(ql, e), Hl !== null && $c(Hl, e), Gl !== null && $c(Gl, e), dn.forEach(t), mn.forEach(t);
    for (var a = 0; a < Yl.length; a++) {
      var l = Yl[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Yl.length && (a = Yl[0], a.blockedOn === null); )
      Th(a), a.blockedOn === null && Yl.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var i = a[l], n = a[l + 1], f = i[At] || null;
        if (typeof n == "function")
          f || zh(a);
        else if (f) {
          var h = null;
          if (n && n.hasAttribute("formAction")) {
            if (i = n, f = n[At] || null)
              h = f.formAction;
            else if (yo(i) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? a[l + 1] = h : (a.splice(l, 3), l -= 3), zh(a);
        }
      }
  }
  function Mh() {
    function e(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return i = f;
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
  function bo(e) {
    this._internalRoot = e;
  }
  Jc.prototype.render = bo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var a = t.current, l = ia();
    Ah(a, l, e, t, null, null);
  }, Jc.prototype.unmount = bo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ah(e.current, 2, null, e, null, null), Nc(), t[Ga] = null;
    }
  };
  function Jc(e) {
    this._internalRoot = e;
  }
  Jc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Nt();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Yl.length && t !== 0 && t < Yl[a].priority; a++) ;
      Yl.splice(a, 0, e), a === 0 && Th(e);
    }
  };
  var Bh = r.version;
  if (Bh !== "19.2.0")
    throw Error(
      u(
        527,
        Bh,
        "19.2.0"
      )
    );
  I.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = y(t), e = e !== null ? j(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vg = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fc.isDisabled && Fc.supportsFiber)
      try {
        yl = Fc.inject(
          Vg
        ), St = Fc;
      } catch {
      }
  }
  return gn.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var a = !1, l = "", i = qd, n = Hd, f = Gd;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = xh(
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
      f,
      Mh
    ), e[Ga] = t.current, Pu(e), new bo(t);
  }, gn.hydrateRoot = function(e, t, a) {
    if (!d(e)) throw Error(u(299));
    var l = !1, i = "", n = qd, f = Hd, h = Gd, S = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (f = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (S = a.formState)), t = xh(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      i,
      S,
      n,
      f,
      h,
      Mh
    ), t.context = Sh(null), a = t.current, l = ia(), l = He(l), i = Cl(l), i.callback = null, Tl(a, i, l), a = l, t.current.lanes = a, ht(t, a), Ba(t), e[Ga] = t.current, Pu(e), new Jc(t);
  }, gn.version = "19.2.0", gn;
}
var Yh;
function t1() {
  if (Yh) return Ao.exports;
  Yh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return c(), Ao.exports = e1(), Ao.exports;
}
var a1 = t1();
const fs = { v: "vehicle", m: "map", s: "media" }, l1 = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, h0 = {}, p0 = {}, qo = [0, 637, 1283, 1920], i1 = [0, 628, 1274, 1920], g0 = (c) => l1[c] ?? c, Qh = (c, r, o, u) => ({ x: c, y: 0, width: r, height: 980, opacity: o, radius: u });
for (const c of Object.keys(fs)) for (const r of Object.keys(fs)) for (const o of Object.keys(fs)) {
  if (c === o && c !== r) continue;
  const u = c + r + o, d = g0(u), m = c === o, p = {};
  for (const [k, z] of Object.entries(fs)) {
    const X = u.indexOf(k), K = u.split(k).length - 1;
    p[z] = X < 0 ? Qh(k === "m" ? -646 : 1938, 628, 0, m ? 0 : 24) : Qh(X * 646, i1[K], 1, m ? 0 : 24);
  }
  const v = p.vehicle, g = +(v.opacity === 1 && v.width === 628), y = +(d === "single"), j = +(d === "map");
  let x = qo[1];
  m ? x = d === "map" ? 1920 : 0 : c === r && (x = qo[2]), h0[d] = u, p0[d] = {
    panes: p,
    split: { position: x, second: r !== o && c !== r ? 1283 : 1920 },
    weights: { single: y, dual: 1 - g - y - j, triple: g, map: j },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: v.width }
  };
}
const qt = Object.freeze(p0);
function y0(c, r = "main") {
  const o = h0[c], u = [...new Set(o)], [d, m, p] = u;
  let v, g, y;
  if (p)
    v = u, r === "second" ? (y = 2, g = [p + p + p, m + p + p, o, d + m + m]) : (y = 1, g = [m + m + p, o, d + d + m, d + d + d]);
  else if (r === "left" || r === "right" || !m) {
    const x = r === "left" || r === "main" && qt[c].split.position === 0, k = m ? Object.keys(fs).find((z) => !u.includes(z)) : d === "m" ? x ? "s" : "v" : "m";
    y = x ? 0 : 3, v = x ? [k, ...u] : [...u, k], x ? g = [o, k + d + (m ?? d), k + k + d, k.repeat(3)] : g = [k.repeat(3), (m ?? d) + k + k, d + (m ?? d) + k, o];
  } else
    y = o[0] === o[1] ? 2 : 1, v = u, g = [m + m + m, d + m + m, d + d + m, d + d + d];
  return { frames: g.map((x, k) => {
    const z = g0(x), X = qt[z], K = { ...X.panes };
    for (const Z of v) {
      if (x.includes(Z)) continue;
      const H = fs[Z], L = v.indexOf(Z) < v.indexOf(x[0]);
      K[H] = { ...K[H], x: L ? -646 : 1938 };
    }
    return { mode: z, position: qo[k], layout: { ...X, panes: K } };
  }), start: y, fromThreePanes: u.length === 3 };
}
function s1(c, r, o = 0, u = c.frames[c.start].position) {
  const d = (v) => c.frames.reduce((g, y) => Math.abs(v - y.position) < Math.abs(v - g.position) ? y : g), m = d(r), p = Math.abs(r - m.position) < 96 ? m : d(r + Math.max(-240, Math.min(240, o * 0.16)));
  return c.fromThreePanes && p === c.frames[c.start] && u - r >= 64 ? c.frames[c.start - 1] : p;
}
const Vl = (c) => JSON.parse(JSON.stringify(c)), rs = (c) => Math.max(0, Math.min(1, c));
function v0(c, r, o = []) {
  for (const [u, d] of Object.entries(c))
    typeof d == "number" ? r([...o, u], d) : v0(d, r, [...o, u]);
}
function Mt(c, r) {
  return r.reduce((o, u) => o[u], c);
}
function Ea(c, r, o) {
  const u = r.slice(0, -1).reduce((d, m) => d[m], c);
  u[r[r.length - 1]] = o;
}
function Vh(c, r) {
  const o = r <= 637 ? 0 : r <= 1283 ? 1 : 2, u = c.frames[o], d = c.frames[o + 1];
  return { from: u.layout, to: d.layout, t: rs((r - u.position) / (d.position - u.position)) };
}
function Ko(c, r, o, u, d = 13) {
  const m = c - o, p = r + d * m, v = Math.exp(-d * u);
  return {
    position: o + (m + p * u) * v,
    velocity: (r - d * p * u) * v
  };
}
function n1({
  onFrame: c = () => {
  },
  initialMode: r = "single",
  reducedMotion: o = !1,
  continuous: u = !1,
  frequency: d = 12,
  requestFrame: m = (g) => requestAnimationFrame(g),
  cancelFrame: p = (g) => cancelAnimationFrame(g),
  now: v = () => performance.now()
} = {}) {
  if (!qt[r]) throw new RangeError(`Unknown HMI layout: ${r}`);
  let g = r, y = qt[g], j = Vl(qt[g]);
  const x = Vl(j), k = [];
  v0(x, (q) => {
    k.push(q), Ea(x, q, 0);
  });
  let z = null, X = null, K = !1, Z = !1, H = !0, L = !1, ee = v(), le = 0, J = null;
  function he() {
    const q = Vl(j);
    for (const F of Object.values(q.panes))
      F.opacity = rs(F.opacity), F.width = Math.max(1, F.width), F.radius = Math.max(0, F.radius);
    q.split.position = Math.max(0, Math.min(1920, q.split.position));
    for (const F of Object.keys(q.weights)) q.weights[F] = rs(q.weights[F]);
    const M = Object.values(q.weights).reduce((F, oe) => F + oe, 0) || 1;
    for (const F of Object.keys(q.weights)) q.weights[F] /= M;
    q.camera.topWeight = rs(q.camera.topWeight);
    const U = rs((q.camera.topWeight - 0.28) / 0.72);
    return q.camera.topWeight = U * U * (3 - 2 * U), q.camera.homeWeight = 1 - q.camera.topWeight, { ...q, mode: g, settled: H, time: ee, delta: le, dragging: !!J, grab: J && { handle: J.handle, position: J.previous } };
  }
  function P() {
    !K && !Z && z === null && (!H && !J || u || L) && (z = m(C));
  }
  function C(q) {
    if (z = null, K || Z) return;
    if (L = !1, ee = q, le = X === null ? 0 : Math.max(0, Math.min(64, q - X)), X = q, J) {
      c(he()), P();
      return;
    }
    const M = y;
    let U = 0, F = 0;
    for (const oe of k) {
      const Se = o ? { position: Mt(M, oe), velocity: 0 } : Ko(Mt(j, oe), Mt(x, oe), Mt(M, oe), le / 1e3, d);
      Ea(j, oe, Se.position), Ea(x, oe, Se.velocity), U = Math.max(U, Math.abs(Se.position - Mt(M, oe))), F = Math.max(F, Math.abs(Se.velocity));
    }
    H = U < 0.18 && F < 2, H && (y = qt[g], j = Vl(y), k.forEach((oe) => Ea(x, oe, 0))), c(he()), P();
  }
  const W = {
    setMode(q, M = qt[q]) {
      if (!K) {
        if (!qt[q]) throw new RangeError(`Unknown HMI layout: ${q}`);
        q === g && !J && H || (J = null, g = q, y = M, H = !1, z === null && (X = v()), o && (y = qt[g], j = Vl(y), k.forEach((U) => Ea(x, U, 0)), H = !0), c(he()), P());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(q, M = v(), U = "main", F) {
      if (K || J || !Number.isFinite(q)) return !1;
      const oe = y0(g, U);
      let Se = oe.frames[oe.start].position;
      U === "main" && (Se = j.split.position), U === "second" && (Se = j.split.second), Se = Math.max(0, Math.min(1920, F ?? Se));
      const { from: R, to: I, t: ce } = Vh(oe, Se), Ae = Vl(R);
      for (const ge of k) Ea(Ae, ge, Mt(R, ge) + (Mt(I, ge) - Mt(R, ge)) * ce);
      J = { pointerX: q, base: Se, previous: Se, timestamp: M, velocity: 0, handle: U, track: oe, startMode: g, start: Vl(j), pathStart: Ae };
      for (const ge of Object.keys(j.panes))
        j.panes[ge].opacity === 0 && Ae.panes[ge].opacity === 0 && (J.start.panes[ge] = { ...Ae.panes[ge] });
      return k.forEach((ge) => Ea(x, ge, 0)), H = !1, z !== null && p(z), z = null, X = M, c(he()), P(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(q, M = v()) {
      if (!J || K || !Number.isFinite(q)) return;
      const U = Math.max(0, Math.min(1920, J.base + q - J.pointerX));
      if (U === J.previous) return;
      const F = Math.max(1, M - J.timestamp), oe = (U - J.previous) / F * 1e3, Se = 1 - Math.exp(-F / 40);
      J.velocity += (oe - J.velocity) * Se, J.velocity = Math.max(-4500, Math.min(4500, J.velocity));
      const { from: R, to: I, t: ce } = Vh(J.track, U), Ae = U >= J.base ? 1920 - J.base : J.base, ge = 1 - rs(Math.abs(U - J.base) / Math.max(1, Ae));
      for (const A of k) {
        const Q = Mt(R, A), ae = Q + (Mt(I, A) - Q) * ce + (Mt(J.start, A) - Mt(J.pathStart, A)) * ge, te = Mt(j, A);
        Ea(j, A, ae);
        const pe = U - J.previous, ve = Math.abs(pe) > 1e-3 ? (ae - te) / pe : 0;
        Ea(x, A, ve * J.velocity);
      }
      if (J.handle === "main" || J.handle === "second") {
        const A = J.handle === "main" ? "position" : "second";
        j.split[A] = U, x.split[A] = J.velocity;
      }
      J.previous = U, J.timestamp = M, ee = M, le = F, o ? c(he()) : (L = !0, P());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: q = !1 } = {}) {
      if (!J || K) return g;
      const M = Math.max(0, v() - J.timestamp), U = J.velocity * Math.exp(-M / 80), F = q ? J.track.frames[J.track.start] : s1(J.track, J.previous, U, J.base), oe = F.mode, Se = Math.exp(-M / 80);
      for (const R of k) {
        const I = Mt(F.layout, R) - Mt(j, R), ce = Math.sign(I), Ae = Mt(x, R) * Se * ce, ge = Math.min(Math.max(0, Ae), d * Math.abs(I));
        Ea(x, R, ce * ge);
      }
      return X = v(), J = null, W.setMode(oe, F.layout), oe;
    },
    getSnapshot: he,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      K || (L = !0, P());
    },
    setReducedMotion(q) {
      K || (o = !!q, o && !H && !J && (y = qt[g], j = Vl(y), k.forEach((M) => Ea(x, M, 0)), H = !0, c(he())), P());
    },
    setContinuous(q) {
      u = !!q, P();
    },
    pause() {
      Z = !0, z !== null && p(z), z = null, X = null;
    },
    resume() {
      K || (Z = !1, X = v(), P());
    },
    dispose() {
      K = !0, J = null, z !== null && p(z), z = null;
    }
  };
  return c(he()), P(), W;
}
const c1 = 1080, Do = (c) => Math.max(0, Math.min(1, c));
function r1({
  onFrame: c = () => {
  },
  reducedMotion: r = !1,
  requestFrame: o = (p) => requestAnimationFrame(p),
  cancelFrame: u = (p) => cancelAnimationFrame(p),
  now: d = () => performance.now(),
  initialOpen: m = !1
} = {}) {
  let p = m ? 1 : 0, v = p, g = 0, y = !1, j = !0, x = !1, k = !1, z = null, X = d(), K = 0, Z = p, H = v, L = 0, ee = 0;
  const le = () => ({ progress: Do(p), target: v, dragging: y, settled: j }), J = () => c(le()), he = () => {
    z !== null && u(z), z = null;
  }, P = () => {
    !x && !k && !y && !j && z === null && (z = o(C));
  };
  function C(q) {
    if (z = null, x || k || y) return;
    const M = Ko(p, g, v, Math.min(64, Math.max(0, q - X)) / 1e3, 17);
    X = q, p = Do(M.position), g = M.velocity, (p === 0 && g < 0 || p === 1 && g > 0) && (g = 0), j = Math.abs(p - v) < 15e-5 && Math.abs(g) < 2e-3, j && (p = v, g = 0), J(), P();
  }
  function W(q, M = !1) {
    v = q, y = !1, M || (g = 0), j = r || Math.abs(p - v) < 15e-5 && Math.abs(g) < 2e-3, j && (p = v, g = 0), X = d(), J(), P();
  }
  return {
    getSnapshot: le,
    setOpen(q) {
      x || W(q ? 1 : 0, !0);
    },
    begin(q, M = d()) {
      x || (he(), y = !0, j = !1, K = L = q, ee = M, Z = p, H = v, g = 0, J());
    },
    move(q, M = d()) {
      if (!y || x) return;
      const U = Do(Z + (q - K) / c1);
      if (U === p) return;
      const F = Math.max(1, M - ee), oe = (U - p) / (F / 1e3);
      g += (oe - g) * (1 - Math.exp(-F / 40)), p = U, L = q, ee = M, J();
    },
    release(q = d()) {
      if (!y || x) return v === 1;
      g *= Math.exp(-Math.max(0, q - ee) / 80), g = Math.max(-3, Math.min(3, g));
      const M = Math.abs(L - K), U = p + g * 0.18, F = M <= 24 ? H : Math.abs(g) > 0.65 ? +(g > 0) : +(U > (H ? 0.65 : 0.35));
      return W(F, !0), F === 1;
    },
    cancel() {
      y && !x && W(H);
    },
    setReducedMotion(q) {
      r = !!q, r && !y && W(v);
    },
    pause() {
      k = !0, he();
    },
    resume() {
      k = !1, X = d(), P();
    },
    dispose() {
      x = !0, he();
    }
  };
}
const b0 = {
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
function Jo(c, r) {
  var o;
  return ((o = c[r]) == null ? void 0 : o[0]) ?? r;
}
const u1 = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAGgAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAIm1kYXQSAAoFGAA2BCAyDxQAAwwwxAAAeUzf04wubQ==";
function o1(c) {
  return new Promise((r) => {
    const o = new Image(), u = (m) => {
      clearTimeout(d), o.onload = o.onerror = null, r(m);
    }, d = setTimeout(() => u(!1), 120);
    o.onload = () => u(o.naturalWidth > 0), o.onerror = () => u(!1), o.src = c;
  });
}
function f1(c) {
  return Object.fromEntries(Object.entries(c).filter(([, [r]]) => !r.endsWith(".avif")));
}
function x0(c, r) {
  return r == null ? void 0 : r.map(([o, u]) => {
    var d;
    return `${Jo(c, o)} ${((d = c[o]) == null ? void 0 : d[1]) ?? u}w`;
  }).join(", ");
}
function d1(c, { src: r, candidates: o, designWidth: u, sizes: d }) {
  const m = `${r}?size=screen`, p = u && c[m] && c[r] ? [[m, c[m][1]], [r, c[r][1]]] : o;
  return {
    src: Jo(c, r),
    srcset: x0(c, p),
    sizes: d ?? (p && u ? `min(${u / 19.2}vw, ${u / 10.8}vh)` : void 0)
  };
}
const S0 = _.createContext(!1);
let rr = b0;
async function m1() {
  await (window.hmiAvifSupport ?? o1(u1)) || (rr = f1(b0));
}
function Nn(c, r) {
  return _.useContext(S0) && r ? r : c;
}
function hs(c) {
  return Jo(rr, c);
}
function A0(c) {
  return d1(rr, c);
}
function h1(c) {
  return x0(rr, c);
}
function Xh(c, r = "high") {
  const o = new Image(), u = () => typeof o.decode == "function" ? o.decode() : o.complete ? o.naturalWidth ? Promise.resolve() : Promise.reject(new Error("图片不可用")) : new Promise((d, m) => {
    o.onload = d, o.onerror = m;
  });
  return o.fetchPriority = r, o.src = hs(c), u().catch((d) => {
    if (hs(c) === c) throw d;
    return o.src = c, u();
  }).then(() => o);
}
const Wc = /* @__PURE__ */ new Map();
function j0() {
  const c = navigator.connection;
  return (c == null ? void 0 : c.saveData) || ["slow-2g", "2g"].includes(c == null ? void 0 : c.effectiveType);
}
function ps(c, r = "low", o) {
  if (r === "low" && j0() || o != null && o.aborted) return Promise.resolve();
  const u = r === "low" ? c.slice(0, 1) : c;
  return Promise.all(u.map((d) => {
    const { src: m, srcset: p, sizes: v } = A0(d), g = JSON.stringify([m, p, v]), y = r === "high" ? d.priority ?? "high" : r, j = Wc.get(g);
    if (j)
      return (j.image.fetchPriority === "low" || y === "high") && (j.image.fetchPriority = y), r !== "low" && (j.keep = !0), j.ready;
    const x = new Image();
    x.fetchPriority = y;
    let k;
    const z = new Promise((Z) => {
      k = Z;
    }), X = () => {
      x.onload = x.onerror = null, o == null || o.removeEventListener("abort", K), Wc.delete(g), k();
    }, K = () => {
      var Z;
      (Z = Wc.get(g)) != null && Z.keep || (X(), x.removeAttribute("srcset"), x.removeAttribute("src"));
    };
    return x.onload = x.onerror = X, Wc.set(g, { image: x, ready: z, keep: r !== "low" }), o == null || o.addEventListener("abort", K, { once: !0 }), v && (x.sizes = v), p && (x.srcset = p), x.src = m, z;
  }));
}
function w0(c, r) {
  if (!r.length || document.hidden || j0()) return;
  const o = new AbortController();
  let u;
  return ps(c, "auto", o.signal).then(() => {
    o.signal.aborted || document.hidden || (u = setTimeout(() => {
      document.hidden || ps(r, "low", o.signal);
    }, 150));
  }), () => {
    clearTimeout(u), o.abort();
  };
}
function Oe({ src: c, srcSet: r, sizes: o, candidates: u, designWidth: d, ...m }) {
  const p = A0({ src: c, sizes: o, candidates: u, designWidth: d }), v = _.useRef(null);
  _.useEffect(() => {
    const y = v.current, j = () => {
      !y || y.naturalWidth || !y.complete || ((r ?? p.srcset) && (y.srcset = r ?? p.srcset), y.src = p.src);
    };
    return window.addEventListener("online", j), () => window.removeEventListener("online", j);
  }, [p.src, p.srcset, r]);
  function g({ currentTarget: y }) {
    y.getAttribute("src") === c && !y.srcset || (y.removeAttribute("srcset"), y.src = c);
  }
  return /* @__PURE__ */ s.jsx(
    "img",
    {
      ref: v,
      decoding: "async",
      onError: g,
      src: p.src,
      srcSet: r ?? p.srcset,
      sizes: p.sizes,
      ...m
    }
  );
}
const Zh = (c) => `/hmi-assets/bitmaps/${c}.png`, yn = (c) => `/hmi-assets/navigation-20261112/${c}.svg`, $h = (c) => Math.max(0, Math.min(1, c || 0)), p1 = _.memo(function({ pane: r, onFeedback: o }) {
  const [u, d] = _.useState(""), [m, p] = _.useState(!0), v = Nn(Zh("map"), "/hmi-assets/bitmaps/map-light.webp"), g = $h((r.width - 628) / 646), y = $h((r.width - 1274) / 646), j = y > 0.98, x = g > 0.98;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": j, children: [
    /* @__PURE__ */ s.jsx(
      Oe,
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
      Oe,
      {
        className: "hmi-navigation-position",
        src: Zh("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * y, top: 589 - 31 * g + 50 * y, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ s.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (k) => {
      k.preventDefault(), o(u.trim() ? `已输入目的地「${u.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ s.jsx("img", { src: yn("search"), alt: "" }),
      /* @__PURE__ */ s.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: u, onChange: (k) => d(k.target.value) })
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
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => o("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ s.jsx("img", { src: yn("north"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "路况显示", "aria-pressed": m, onClick: () => {
            p(!m), o(m ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ s.jsx("img", { src: yn("traffic"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "查找充电站", onClick: () => o("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ s.jsx("img", { src: yn("charge"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "地图设置", onClick: () => o("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ s.jsx("img", { src: yn("settings"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), vn = "/hmi-assets/settings/", fl = "/hmi-assets/apps-20261112/", pa = (c, r) => ({ src: c, ...r }), ar = (c, r) => pa(c, { priority: "auto", ...r }), g1 = ["music", "weather", "surround", "seat", "climate", "apps"], E0 = "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw", sr = [1724, 3840].map((c) => [`${fl}seat/seats-${c}.png`, c]), D0 = "min(117.4vw, 208.7vh)", nr = [2254, 4508, 8360].map((c) => [
  `${fl}weather/${c === 8360 ? "background.png" : `background-${c}.png`}`,
  c
]);
function yi(c, r, o, u) {
  const d = (p, v) => pa(`${vn}cars/${p}${o ? "-light" : ""}.webp`, { designWidth: v }), m = (p, v) => pa(`${vn}${p}/${v}${o ? "-light.webp" : ".png"}`);
  switch (`${c}/${r}`) {
    case "driving/main":
      return [d(u), ar(`${vn}cars/wheels/${u}.webp`)];
    case "energy/charge":
      return [d("charge", 1448)];
    case "energy/discharge":
      return [d("discharge", 1448)];
    case "system/main":
      return [d("system", 1448)];
    case "lights/ambient":
      return [m("detail-light-energy", "cabin")];
    case "sound/effects":
      return [m("detail-sound", "sound-interior"), pa(`${vn}detail-sound/sound-wave.png`), pa(`${vn}detail-sound/sound-glow.png`)];
    case "devices/main":
      return ["devices-interior", "devices-shadow"].map((p) => m("detail-sound", p));
    case "assist/active":
      return ["forward-collision", "emergency-braking", "emergency-steering"].map((p) => m("detail-driving", p));
    default:
      return [];
  }
}
function y1(c, r, o, u) {
  switch (c) {
    case "quick":
      return yi("energy", "charge", o, u);
    case "lights":
      return r === "exterior" ? yi("lights", "ambient", o, u) : [];
    case "energy":
      return yi("energy", r === "charge" ? "discharge" : "charge", o, u);
    case "sound":
      return r === "volume" ? yi("sound", "effects", o, u) : [];
    default:
      return [];
  }
}
function Co(c, r) {
  switch (c) {
    case "seat":
      return [r ? pa(`${fl}seat/seats-light.webp`) : pa(sr[0][0], {
        candidates: sr,
        sizes: E0
      }), pa(`${fl}seat/background${r ? "-light.webp" : ".png"}`)];
    case "climate":
      return [
        pa(`${fl}climate/background${r ? "-light.webp" : ".png"}`, { designWidth: 1920 }),
        ar(`${fl}climate/overlay${r ? "-light.webp" : ".svg"}`),
        ...["foot", "face", "windshield"].map((o) => ar(`${fl}climate/${o}.png`, { designWidth: 1920 }))
      ];
    case "surround":
      return [
        pa(`${fl}surround/ground.png`, { designWidth: 610 }),
        ...["camera-front", "wheel-left-ground", "wheel-right-ground"].map((o) => ar(`${fl}surround/${o}.png`))
      ];
    case "weather":
      return [pa(nr[0][0], { candidates: nr, sizes: D0 })];
    case "apps":
      return [pa("/hmi-assets/app-center/background@2x.png")];
    default:
      return [];
  }
}
const wn = "/hmi-assets/apps-20261112/seat/", Kh = /* @__PURE__ */ new WeakMap(), v1 = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], C0 = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], b1 = () => Object.fromEntries(C0.map((c) => [c.key, { automatic: !1, level: 0 }]));
function To({ name: c }) {
  return /* @__PURE__ */ s.jsx("img", { src: `${wn}${c}.svg`, alt: "", draggable: "false" });
}
function x1({ settings: c, onClimate: r, onFeedback: o }) {
  const u = Nn(`${wn}background.png`, `${wn}background-light.webp`), d = Nn(`${wn}seats-1724.png`, `${wn}seats-light.webp`), [m, p] = _.useState(() => Kh.get(c) || b1()), v = (x, k) => {
    p((z) => {
      const X = { ...z, [x.key]: { ...z[x.key], ...k } };
      return c && typeof c == "object" && Kh.set(c, X), X;
    });
  }, g = (x) => {
    const k = !m[x.key].automatic;
    v(x, { automatic: k }), o == null || o(`${x.name}座椅自动通风${k ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, y = (x) => {
    const k = (m[x.key].level + 1) % 4;
    v(x, { level: k, automatic: !1 }), o == null || o(`${x.name}座椅通风：${k ? `${k}档` : "关闭"}。`);
  }, j = (x) => o == null ? void 0 : o(`已选择${x}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ s.jsx(Oe, { className: "hmi-seat-background", src: u, alt: "", draggable: "false" }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ s.jsx(
      Oe,
      {
        src: d,
        candidates: d === sr[0][0] ? sr : void 0,
        sizes: E0,
        alt: "",
        draggable: "false",
        fetchPriority: "high"
      }
    ) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: r, children: "空调" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => o == null ? void 0 : o("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => j("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: v1.map(([x, k], z) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + z * 112 },
        "aria-pressed": x === "ventilation",
        onClick: () => x === "ventilation" ? o == null ? void 0 : o("可独立调节四个座椅的通风或自动通风。") : j(k),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ s.jsx(To, { name: x }) }),
          /* @__PURE__ */ s.jsx("span", { className: "hmi-seat-menu-label", children: k })
        ]
      },
      x
    )) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: C0.map((x) => /* @__PURE__ */ s.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${x.name}座椅通风`, style: { left: x.x, top: x.y }, children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${x.name}座椅自动通风`, "aria-pressed": m[x.key].automatic, onClick: () => g(x), children: /* @__PURE__ */ s.jsx(To, { name: "auto" }) }),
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
          children: /* @__PURE__ */ s.jsx(To, { name: `fan-${m[x.key].automatic ? 0 : m[x.key].level}` })
        }
      )
    ] }, x.key)) })
  ] });
}
const us = "/hmi-assets/apps-20261112/climate/", Jh = [18, 109.5, 201, 292.25, 384], Ic = ({ name: c, className: r = "" }) => /* @__PURE__ */ s.jsx("img", { className: r, src: `${us}${c}.svg`, alt: "", draggable: "false" });
function S1({ store: c, snapshot: r, onSeat: o, onFeedback: u }) {
  const d = Nn(`${us}background.png`, `${us}background-light.webp`), m = Nn(`${us}overlay.svg`, `${us}overlay-light.webp`), [p, v] = _.useState(!0), [g, y] = _.useState(3), [j, x] = _.useState({ left: !1, right: !1 }), [k, z] = _.useState(!1), [X, K] = _.useState(!1), [Z, H] = _.useState(null), { values: L, session: ee } = r;
  _.useEffect(() => {
    Z && ee.temperature !== (Z === "cool" ? 16 : 30) && H(null);
  }, [ee.temperature, Z]);
  const le = (U) => u == null ? void 0 : u(U), J = () => {
    v((U) => !U), le(`空调${p ? "已关闭" : "已开启"}；温度保持 ${ee.temperature.toFixed(1)}°。`);
  }, he = (U) => {
    const F = Math.max(1, Math.min(5, Number(U)));
    y(F), v(!0), x({ left: !1, right: !1 }), H(null), le(`空调风量已调至 ${F} 档。`);
  }, P = (U) => {
    const F = !j[U];
    x((oe) => k ? { left: F, right: F } : { ...oe, [U]: F }), F && v(!0), H(null), le(`${U === "left" ? "主驾" : "副驾"}自动空调${F ? "已开启" : "已关闭"}。`);
  }, C = () => {
    const U = !k;
    z(U), U && x({ left: j.left, right: j.left }), le(`空调同步${U ? "已开启" : "已关闭"}。`);
  }, W = (U, F) => {
    c.toggle(U), le(`${F}${L[U] ? "已关闭" : "已开启"}。`);
  }, q = (U) => {
    const F = Z === U ? null : U;
    H(F), F && (v(!0), y(5), x({ left: !1, right: !1 }), c.setSession("temperature", F === "cool" ? 16 : 30)), le(F ? `最大制${F === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, M = (U, F, oe, Se, R) => /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: R },
      "aria-label": F,
      "aria-pressed": !!oe,
      onClick: Se,
      children: /* @__PURE__ */ s.jsx(Ic, { name: U })
    }
  );
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ s.jsx(Oe, { className: "hmi-climate-background", src: d, designWidth: 1920, alt: "", draggable: "false", fetchPriority: "high" }),
      ["foot", "face", "windshield"].map((U) => /* @__PURE__ */ s.jsx(Oe, { className: "hmi-climate-airflow", style: { opacity: p ? 0.8 : 0 }, src: `${us}${U}.png`, designWidth: 1920, alt: "", draggable: "false" }, U)),
      /* @__PURE__ */ s.jsx(Oe, { className: "hmi-climate-overlay", src: m, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => le("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: o, children: "座椅" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => le("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => le("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ s.jsx(Ic, { name: "vehicle" }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ s.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ s.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ s.jsx(Ic, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ s.jsx("div", { className: "hmi-climate-fan-fill", style: { width: p ? Jh[g - 1] + 12 : 0 } }),
        Jh.map((U, F) => /* @__PURE__ */ s.jsx("i", { className: p && F === g - 1 ? "is-current" : "", style: { left: U, visibility: p && F < g - 1 ? "hidden" : "visible" } }, F)),
        /* @__PURE__ */ s.jsx("input", { "aria-label": "空调风量", "aria-valuetext": p ? `${g}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: g, onChange: (U) => he(U.target.value) })
      ] }),
      /* @__PURE__ */ s.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: p ? g : 0 }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": k, onClick: C, children: "同步" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": j.left, onClick: () => P("left"), children: "自动" }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          M("rear-defog", "后挡风除雾", L.climateRearDefog, () => W("climateRearDefog", "后挡风除雾"), 40),
          M("front-defog", "前挡风除雾", L.climateFrontDefog, () => W("climateFrontDefog", "前挡风除雾"), 138),
          M("recirc", "内循环", X, () => {
            K(!X), le(`内循环${X ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": p, "data-off": !p, onClick: J, children: /* @__PURE__ */ s.jsx(Ic, { name: "power" }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          M("maxcool", "最大制冷", Z === "cool", () => q("cool"), 40),
          M("maxheat", "最大制热", Z === "heat", () => q("heat"), 138),
          M("fragrance", "香氛开关", L.fragrancePower, () => W("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": j.right, onClick: () => P("right"), children: "自动" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": k, onClick: C, children: "同步" })
      ] })
    ] })
  ] });
}
const A1 = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), j1 = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, Fh = {
  icons: A1,
  symbolMap: j1
};
function w1(c, r) {
  const o = Number.isFinite(c) && c > 0 ? c : 1, u = Number.isFinite(r) && r > 0 ? r : 1;
  return o * u > 4 ? 8 : 4;
}
const T0 = _.createContext({ scale: 1, pixelRatio: 1 });
function ur({ name: c, symbolId: r, className: o = "", ...u }) {
  var j;
  const { scale: d, pixelRatio: m } = _.useContext(T0), p = c || ((j = Fh.symbolMap[r]) == null ? void 0 : j.name), v = Fh.icons[p];
  if (!v) throw new Error(`Missing source App icon: ${c || r}`);
  const g = w1(d, m), y = v.variants[g];
  return /* @__PURE__ */ s.jsx(
    Oe,
    {
      alt: "",
      draggable: "false",
      ...u,
      className: o,
      "data-hmi-app-icon": p,
      "data-icon-design-width": v.nativeSize[0],
      "data-icon-asset-scale": g,
      width: v.nativeSize[0],
      height: v.nativeSize[1],
      src: y.url,
      srcSet: h1([[y.url, y.size[0]]]),
      sizes: `${v.nativeSize[0] * d}px`
    }
  );
}
const E1 = [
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
function D1({ onOpenApp: c, onOpenSettings: r, onMap: o, onFeedback: u }) {
  const d = ([, m, p, v]) => {
    p === "app" ? c(v) : p === "settings" ? r(v) : p === "map" ? o() : u(`${m}服务待接入`);
  };
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      className: "hmi-app-center",
      "aria-label": "应用中心",
      style: { backgroundImage: `url('${hs("/hmi-assets/app-center/background@2x.png")}')` },
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "hmi-app-center-grid", children: E1.map((m) => /* @__PURE__ */ s.jsxs(
          "button",
          {
            type: "button",
            className: "hmi-app-center-item",
            onClick: () => d(m),
            children: [
              /* @__PURE__ */ s.jsx(ur, { name: `center-${m[0]}` }),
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
const bn = (c) => `/hmi-assets/control-center/${c}.svg`, Wh = /* @__PURE__ */ new WeakMap(), C1 = [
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
], T1 = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function N1({ settings: c, scene: r, vehicle: o, onFeedback: u, onOpenSettings: d, onOpenApp: m, progress: p = 1 }) {
  const { values: v } = _.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, y] = _.useState(() => Wh.get(c) || {
    "rear-screen": !1
  }), j = (Z) => u == null ? void 0 : u(Z), x = (Z, H) => {
    const L = { ...g, [Z]: !g[Z] };
    Wh.set(c, L), y(L), j(`${H}：${L[Z] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, k = (Z, H) => {
    if (Z === "lock")
      r.setState({ locked: !o.locked }), j(`车辆状态：${o.locked ? "已解锁" : "已锁定"}。`);
    else if (Z === "charge")
      r.setState({ chargePort: !o.chargePort }), j(`充电口状态：${o.chargePort ? "关闭" : "打开"}。`);
    else if (Z === "windows" || Z === "child-lock" || Z === "trunk")
      d == null || d("doors");
    else if (Z === "seat")
      m == null || m("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes(Z)) {
      const L = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[Z];
      c.toggle(L), j(`${H}：${v[L] ? "关闭" : "开启"}。`);
    } else Z === "hud" ? d == null || d("display", "hud") : Object.prototype.hasOwnProperty.call(g, Z) ? x(Z, H) : j(`${H}：原稿未提供展开界面，待后续接入。`);
  }, z = (Z) => Z === "lock" ? o.locked : Z === "charge" ? o.chargePort : Z === "wireless" ? v.wirelessCharging : Z === "fragrance" ? v.fragrancePower : Z === "front-defog" ? v.climateFrontDefog : Z === "rear-defog" ? v.climateRearDefog : Object.prototype.hasOwnProperty.call(g, Z) ? g[Z] : void 0, X = v.centerBrightness, K = 48 + 254 * X / 100;
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": p, children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx(Oe, { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-center-content", children: [
      C1.map(([Z, H, L, ee, le]) => /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: L, top: ee },
          "aria-label": H,
          "aria-pressed": z(Z),
          onClick: () => k(Z, H),
          children: [
            /* @__PURE__ */ s.jsx("span", { children: H }),
            /* @__PURE__ */ s.jsx("img", { className: "hmi-control-tile-icon", src: bn(Z), alt: "", draggable: "false" }),
            le && /* @__PURE__ */ s.jsx("img", { className: "hmi-control-tile-corner", src: bn("corner"), alt: "", draggable: "false" })
          ]
        },
        Z
      )),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-phone",
          "aria-label": "手机互联",
          onClick: () => j("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ s.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ s.jsx(Oe, { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ s.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-control-light-options", children: T1.map(([Z, H, L, ee], le) => /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * le },
            "aria-label": H,
            "aria-pressed": o.lights.mode === Z,
            onClick: () => r.setState({ lights: { mode: Z } }),
            children: ee ? /* @__PURE__ */ s.jsx("img", { src: bn(ee), alt: "", draggable: "false" }) : L
          },
          Z
        )) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ s.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ s.jsx("img", { src: bn("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ s.jsx("div", { style: { width: K }, children: /* @__PURE__ */ s.jsx("i", {}) }),
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${X}%`,
              min: "0",
              max: "100",
              step: "1",
              value: X,
              onChange: (Z) => c.set("centerBrightness", Number(Z.target.value))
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
          onClick: () => j("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ s.jsx("img", { src: bn("custom"), alt: "", draggable: "false" }),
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
const z1 = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function M1(c) {
  const r = z1.map(([d, m, p, v, g]) => ({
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
  function o(d) {
    const m = r.map((p) => Object.entries(d).map(([v, g]) => {
      const y = g.getObjectByName(v + "__" + p.name);
      if (!y) throw new Error("缺少车身活动部件 " + v + "__" + p.name);
      return p.key === "trunk" && y.attach(g.getObjectByName(v + "__TaillightsTrunk")), { node: y, closed: y.rotation[p.axis] };
    }));
    r.forEach((p, v) => {
      p.nodes = m[v];
      for (const { node: g, closed: y } of p.nodes) g.rotation[p.axis] = y + p.radians * p.position;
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
      let p = !1, v = !1;
      for (const g of r) {
        if (g.position === g.target && g.velocity === 0) continue;
        const y = Ko(g.position, g.velocity, g.target, m, g.frequency);
        Math.abs(y.position - g.target) < 6e-4 && Math.abs(y.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = y.position, g.velocity = y.velocity, p = !0);
        for (const { node: j, closed: x } of g.nodes) j.rotation[g.axis] = x + g.radians * g.position;
        v = !0;
      }
      return u = p ? d : null, { changed: v, moving: p };
    }
  };
}
let B1 = 1;
const gt = (c) => JSON.parse(JSON.stringify(c)), lr = (c, r, o) => Math.max(r, Math.min(o, c)), k1 = () => ({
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
}), N0 = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function Ho(c, r, o = "") {
  var u;
  for (const [d, m] of Object.entries(r || {})) {
    if (!Object.prototype.hasOwnProperty.call(c, d)) continue;
    const p = o ? `${o}.${d}` : d;
    c[d] && typeof c[d] == "object" && !Array.isArray(c[d]) ? Ho(c[d], m, p) : typeof c[d] == "number" && Number.isFinite(m) ? c[d] = lr(m, 0, 1) : (typeof c[d] == "boolean" && typeof m == "boolean" || typeof c[d] == "string" && ((u = N0[p]) != null && u.includes(m))) && (c[d] = m);
  }
}
function Ih(c, r) {
  if (!(r != null && r.lights)) return;
  const o = c.lights;
  if (Object.prototype.hasOwnProperty.call(r.lights, "mode") && N0["lights.mode"].includes(r.lights.mode)) {
    if (o.mode === "auto") return;
    o.lowBeam = o.mode === "lowBeam", o.position = o.mode === "position", o.highBeam = !1;
  } else o.mode !== "auto" && (Object.prototype.hasOwnProperty.call(r.lights, "lowBeam") || Object.prototype.hasOwnProperty.call(r.lights, "position")) && (o.mode = o.lowBeam ? "lowBeam" : o.position ? "position" : "off");
}
class Ph {
  constructor({ initialState: r, invalidate: o = null } = {}) {
    this.id = `hmi-vehicle-scene-${B1++}`, this.state = k1(), Ho(this.state, r), Ih(this.state, r), this.environment = {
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
    var o, u, d, m, p, v, g, y, j, x;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return r === this.adapter ? () => {
    } : ((u = (o = this.adapter) == null ? void 0 : o.dispose) == null || u.call(o), this.adapter = r || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((m = (d = this.adapter).initialize) == null || m.call(d, this.getSnapshot()), (v = (p = this.adapter).setVehicleState) == null || v.call(p, gt(this.state)), (y = (g = this.adapter).setEnvironment) == null || y.call(g, gt(this.environment)), (x = (j = this.adapter).setPointer) == null || x.call(j, gt(this.pointerState)), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var k, z;
      this.adapter === r && ((z = (k = this.adapter) == null ? void 0 : k.dispose) == null || z.call(k), this.adapter = null, this.notify());
    });
  }
  updateFrame(r) {
    var m, p, v, g, y, j, x;
    if (this.disposed) return;
    this.frame = gt(r);
    const o = (m = r.panes) == null ? void 0 : m.vehicle, u = o ? JSON.stringify(o) : null;
    o && u !== this.lastViewport && ((v = (p = this.adapter) == null ? void 0 : p.resize) == null || v.call(p, gt(o)), this.lastViewport = u);
    const d = r.camera ? JSON.stringify(r.camera) : null;
    r.camera && d !== this.lastCamera && ((y = (g = this.adapter) == null ? void 0 : g.setCamera) == null || y.call(g, gt(r.camera)), this.lastCamera = d), (x = (j = this.adapter) == null ? void 0 : j.render) == null || x.call(j, gt(r));
  }
  setState(r) {
    var o, u;
    if (!this.disposed)
      return Ho(this.state, r), Ih(this.state, r), (u = (o = this.adapter) == null ? void 0 : o.setVehicleState) == null || u.call(o, gt(this.state)), this.notify(), this.requestRender(), gt(this.state);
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
    var v, g;
    if (this.disposed) return;
    const d = this.pointerState, m = lr(Number.isFinite(o) ? o : d.x, -1, 1), p = lr(Number.isFinite(u) ? u : d.y, -1, 1);
    return d.deltaX = r === "move" && d.dragging ? m - d.x : 0, d.deltaY = r === "move" && d.dragging ? p - d.y : 0, r === "start" && (d.dragging = !0), (r === "end" || r === "cancel") && (d.dragging = !1), d.x = m, d.y = p, d.orbit.yaw += d.deltaX, d.orbit.pitch = lr(d.orbit.pitch + d.deltaY, -1, 1), (g = (v = this.adapter) == null ? void 0 : v.setPointer) == null || g.call(v, gt(d)), this.requestRender(), gt(d);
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
const ds = "/hmi-assets/", e0 = {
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
function cr({ name: c, className: r = "" }) {
  const o = `hmi-source-icon ${r}`;
  return c === "pause" ? /* @__PURE__ */ s.jsx("img", { draggable: "false", className: o, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ s.jsx(ur, { symbolId: e0[c], className: o }) : /* @__PURE__ */ s.jsx("img", { draggable: "false", className: o, "data-chrome-icon": c, src: `${ds}icons/${e0[c]}.svg`, alt: "" });
}
function ka({ name: c, label: r, x: o, y: u, size: d, onClick: m, children: p, ...v }) {
  return /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: o, top: u, width: d, height: d }, "aria-label": r, onClick: m, ...v, children: p || /* @__PURE__ */ s.jsx(cr, { name: c }) });
}
function L1({ playing: c = !1, onTogglePlay: r, muted: o = !1, onVolume: u, track: d, progress: m = 55, onNext: p, temperature: v = 23, onTemperatureChange: g, onHome: y, onMap: j, onMedia: x, onSurround: k, onWeather: z, onVehicle: X, onSeat: K, onClimate: Z, onApps: H, onArtworkIntent: L }) {
  const ee = Number.isFinite(Number(v)) ? Number(v) : 23, le = (d == null ? void 0 : d.id) === 0 ? `${d.image}?size=dock` : (d == null ? void 0 : d.image) || `${ds}bitmaps/album-current.png`, J = (q) => g == null ? void 0 : g(Math.min(30, Math.max(16, ee + q))), he = _.useRef(), P = () => clearTimeout(he.current);
  _.useEffect(() => P, []);
  const C = (q) => ({
    onPointerEnter: (M) => {
      M.pointerType === "mouse" && (P(), he.current = setTimeout(() => L == null ? void 0 : L(q, "low"), 100));
    },
    onPointerLeave: P,
    onPointerDown: () => {
      P(), L == null || L(q, "high");
    }
  }), W = [
    ["vehicle", "车辆控制", X],
    ["map", "地图", j],
    ["surround", "全景影像", k],
    ["music", "QQ音乐", x],
    ["weather", "天气", z],
    ["apps", "更多应用", H]
  ];
  return /* @__PURE__ */ s.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ s.jsx(ka, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: y }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-dock-cover-button", onClick: x, "aria-label": "打开音乐", children: /* @__PURE__ */ s.jsx(Oe, { src: le, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-dock-track", onClick: x, children: d != null && d.id ? d.title : "The Clouds In …" }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(m), children: [
        /* @__PURE__ */ s.jsx("span", { style: { width: `${m}%` } }),
        /* @__PURE__ */ s.jsx("i", { style: { left: `calc(${m}% - 4px)` } })
      ] }),
      /* @__PURE__ */ s.jsx(ka, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: r, "aria-pressed": c, children: /* @__PURE__ */ s.jsx(cr, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ s.jsx(ka, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: p })
    ] }),
    W.map(([q, M, U], F) => /* @__PURE__ */ s.jsx(
      ka,
      {
        name: q,
        label: M,
        x: 652 + F * 116,
        y: 22,
        size: 56,
        onClick: U,
        ...C(q)
      },
      q
    )),
    /* @__PURE__ */ s.jsx(ka, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => J(-0.5), children: /* @__PURE__ */ s.jsx(cr, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${ee.toFixed(1)}度，点击打开空调界面`, onClick: Z, ...C("climate"), children: /* @__PURE__ */ s.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: ee.toFixed(1) }) }),
    /* @__PURE__ */ s.jsx(ka, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => J(0.5) }),
    /* @__PURE__ */ s.jsx(ka, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: K, ...C("seat") }),
    /* @__PURE__ */ s.jsx(ka, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": o, onClick: u })
  ] });
}
function R1({ singleWeight: c = 1, wirelessEnabled: r = !0, darkArtwork: o = !1, onSwitch: u, onFeedback: d }) {
  const m = Math.max(0, Math.min(1, c)), p = m < 0.01, v = m < 0.99, g = (y, j, x, k = 1) => /* @__PURE__ */ s.jsx("div", { className: "hmi-status-icon", style: { left: j, opacity: k }, role: "img", "aria-label": x, "aria-hidden": k < 0.01, children: /* @__PURE__ */ s.jsx(cr, { name: y }) }, y);
  return /* @__PURE__ */ s.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": o, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-status-home", style: { opacity: m, pointerEvents: p ? "none" : "auto" }, inert: p, "aria-hidden": p, children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => d == null ? void 0 : d("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ s.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ s.jsx("img", { src: `${ds}icons/login-avatar.svg`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ s.jsx(ka, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => d == null ? void 0 : d("暂无新消息") }),
      /* @__PURE__ */ s.jsx(ka, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: u }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => d == null ? void 0 : d("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * m, r ? "无线充电" : "无线充电已关闭", r ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", m),
    g("wifi", 1393 + 80 * m, "无线网络已连接"),
    g("signal", 1481 + 80 * m, "5G信号"),
    g("battery", 1569 + 80 * m, "电量"),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * m, width: 51 }, children: "50%" }),
    /* @__PURE__ */ s.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * m, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - m, pointerEvents: m > 0.99 ? "none" : "auto" }, tabIndex: m > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": m > 0.99, onClick: () => d == null ? void 0 : d("账户服务待接入"), children: v && /* @__PURE__ */ s.jsx(
      "img",
      {
        src: `${ds}bitmaps/profile-160.webp`,
        srcSet: `${ds}bitmaps/profile-160.webp 160w, ${ds}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const t0 = (c, r = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${r}`, O1 = [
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
], _1 = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], sa = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: t0("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...O1.map((c, r) => Object.freeze({ id: r + 1, kind: "playlist", title: c, artist: "", image: t0(`playlist-${String(r + 1).padStart(2, "0")}`, r < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(_1[r] || [0, 0, 180, 180]) }))
]), Go = "/hmi-assets/apps-20261112/music/icons/", z0 = "/hmi-assets/", U1 = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, q1 = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function xn({ name: c, className: r = "" }) {
  const o = `hmi-media-icon ${r}`;
  return c === "pause" ? /* @__PURE__ */ s.jsx("img", { className: o, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ s.jsx(ur, { name: "media-qq-music", className: o }) : /* @__PURE__ */ s.jsx("img", { className: o, src: `${z0}icons/${U1[c]}.svg`, alt: "", draggable: "false" });
}
function H1({ playing: c = !1, onTogglePlay: r, onSelectTrack: o, trackIndex: u = 0, onExpand: d, onFeedback: m }) {
  const [p, v] = _.useState("推荐"), g = Math.max(0, Math.min(sa.length - 1, u)), y = sa[g], j = (z) => {
    o == null || o(z), m == null || m("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, x = (z) => {
    v(z), z !== "推荐" && (m == null || m(`已选择「${z}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, k = () => {
    r == null || r();
  };
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-source", onClick: d, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ s.jsx(xn, { name: "qq" }),
        /* @__PURE__ */ s.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ s.jsx(xn, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((z, X) => /* @__PURE__ */ s.jsx(
        "button",
        {
          className: `hmi-media-tab${p === z ? " is-active" : ""}`,
          style: { left: [298, 394, 490][X], width: X === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": p === z,
          "aria-controls": "hmi-music-library",
          onClick: () => x(z),
          children: z
        },
        z
      )) })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${p}歌单`, tabIndex: 0, children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => j(1), children: [
        /* @__PURE__ */ s.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ s.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => j(2), children: [
        /* @__PURE__ */ s.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ s.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => j(3), children: [
        /* @__PURE__ */ s.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ s.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ s.jsx(xn, { name: "play" }) })
      ] }),
      /* @__PURE__ */ s.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ s.jsx("div", { className: "hmi-media-albums", children: q1.map((z, X) => /* @__PURE__ */ s.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => j(X + 1),
          "aria-label": `选择歌单：${z.title.replace(`
`, " ")}`,
          "aria-pressed": g === X + 1,
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ s.jsx(Oe, { src: `${z0}bitmaps/${z.image}`, alt: "", draggable: "false", style: { left: z.rect[0], top: z.rect[1], width: z.rect[2], height: z.rect[3] } }) }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-media-album-title", children: z.title })
          ]
        },
        z.image
      )) })
    ] }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ s.jsx(Oe, { className: "hmi-media-current-cover", src: y.id === 0 ? `${y.image}?size=dock` : y.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ s.jsx("strong", { children: y.title.replace(`
`, " ") }),
        /* @__PURE__ */ s.jsx("span", { children: y.artist })
      ] }),
      /* @__PURE__ */ s.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: k, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ s.jsx(xn, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ s.jsx("button", { className: "hmi-media-next", onClick: () => j((g + 1) % sa.length), "aria-label": "下一首", children: /* @__PURE__ */ s.jsx(xn, { name: "next" }) })
    ] })
  ] });
}
const _e = (c = 408, r = 128, o, u) => ({
  position: "absolute",
  left: c - 408,
  top: `calc(${r}px - var(--hmi-settings-origin-y, 128px))`,
  width: o,
  height: u
}), G1 = (c, r) => c != null && c.startsWith("/") ? c : `/hmi-assets/settings/${r ? "common/" : ""}icons/${c}.svg`, Fo = _.createContext(!1);
function gs(c, r) {
  return _.useContext(Fo) && r ? r : c;
}
function Ht({ name: c, common: r = !1, ...o }) {
  return /* @__PURE__ */ s.jsx("img", { "data-settings-icon": !0, src: G1(c, r), alt: "", draggable: "false", ...o });
}
function M0({ src: c, lightSrc: r, x: o, y: u, width: d, height: m, style: p, ...v }) {
  const g = gs(c, r);
  return /* @__PURE__ */ s.jsx(Oe, { alt: "", draggable: "false", src: g, style: { ..._e(o, u, d, m), ...p }, ...v });
}
function vs({ x: c = 408, y: r, width: o = 1448, height: u, radius: d = 32, style: m, children: p, ...v }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-detail-card", style: { ..._e(c, r, o, u), borderRadius: d, ...m }, ...v, children: p });
}
function kt({ x: c = 440, y: r, width: o, height: u, size: d = 24, lineHeight: m = 36, weight: p = 400, color: v, children: g, style: y, as: j = "p", ...x }) {
  return /* @__PURE__ */ s.jsx(j, { className: "hmi-detail-text", style: { ..._e(c, r, o, u), fontSize: d, lineHeight: `${m}px`, fontWeight: p, color: v, ...y }, ...x, children: g });
}
function ke({ x: c = 440, y: r, info: o = !0, children: u, style: d }) {
  return /* @__PURE__ */ s.jsxs("h3", { className: "hmi-setting-title", style: { ..._e(c, r), ...d }, children: [
    u,
    o && /* @__PURE__ */ s.jsx(Ht, { name: "info" })
  ] });
}
function Wo({ name: c, src: r, label: o }) {
  const u = gs(`/hmi-assets/settings/cars/${c}.webp`, `/hmi-assets/settings/cars/${c}-light.webp`);
  return /* @__PURE__ */ s.jsx(
    Oe,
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
function vt({ title: c, y: r, height: o, children: u }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(kt, { as: "h2", x: 408, y: r, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: c }),
    /* @__PURE__ */ s.jsx(vs, { y: r + 60, height: o, children: u })
  ] });
}
function et({ x: c = 440, y: r, width: o = 1384, style: u }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-divider", style: { ..._e(c, r - 0.5, o, 1), ...u } });
}
function Fe({ x: c = 440, y: r, width: o = 1384, value: u, onChange: d, children: m, label: p, description: v, icon: g, disabled: y = !1, style: j }) {
  return /* @__PURE__ */ s.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${v ? "has-description" : ""}`, style: { ..._e(c, r, o, 128), ...j }, children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": p || m, "aria-checked": !!u, disabled: y, onClick: () => d(!u), children: /* @__PURE__ */ s.jsx("span", {}) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ s.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        g && /* @__PURE__ */ s.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ s.jsx(Ht, { name: typeof g == "string" ? g : "wiper-row" }) }),
        m
      ] }),
      v && /* @__PURE__ */ s.jsx("p", { children: v })
    ] })
  ] });
}
function Ct({ x: c = 440, y: r, width: o = 1384, height: u = 80, items: d, value: m, onChange: p, label: v, disabled: g = !1, style: y }) {
  const j = d.map((x, k) => typeof x == "string" ? { value: k, label: x } : x);
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": v, style: { ..._e(c, r, o, u), ...y }, children: j.map((x) => /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-label": x.ariaLabel || void 0, disabled: g || x.disabled, "aria-pressed": m === x.value, onClick: () => p(x.value), children: [
    x.icon && /* @__PURE__ */ s.jsx(Ht, { name: x.icon, common: x.common ?? !0 }),
    /* @__PURE__ */ s.jsx("span", { children: x.label })
  ] }, x.value)) });
}
function Y1({ x: c = 440, y: r, width: o = 676, value: u, onChange: d, label: m, min: p = 0, max: v = 100, step: g = 1, minLabel: y = "小", maxLabel: j = "大", suffix: x = "", hideValue: k = !1, disabled: z = !1, style: X, thumbWidth: K = 145 }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ..._e(c, r, o, 80), "--hmi-detail-thumb-width": `${K}px`, ...X }, children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-min", children: y }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-max", children: j }),
    /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", style: { left: (o - K) / 2, width: K }, children: k ? "" : `${u}${x}` }),
    /* @__PURE__ */ s.jsx("input", { type: "range", "aria-label": m, "aria-valuetext": k ? void 0 : `${u}${x}`, min: p, max: v, step: g, disabled: z, value: u, onChange: (Z) => d(Number(Z.target.value)) })
  ] });
}
function Kl({ x: c = 440, y: r, width: o = 320, height: u = 80, children: d, label: m, icon: p, common: v = !1, corner: g = !1, onClick: y, disabled: j = !1, style: x }) {
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": m || (typeof d == "string" ? d : void 0), disabled: j, style: { ..._e(c, r, o, u), ...x }, onClick: y, children: [
    p && /* @__PURE__ */ s.jsx(Ht, { name: p, common: v }),
    /* @__PURE__ */ s.jsx("span", { children: d }),
    g && /* @__PURE__ */ s.jsx(Ht, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const Q1 = "/hmi-assets/settings/icons/info.svg", V1 = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function X1(c, r) {
  return c.enabledWhen ? (Array.isArray(c.enabledWhen) ? c.enabledWhen : [c.enabledWhen]).every((u) => r[u.key] === u.value) : !0;
}
function Z1({ control: c, values: r, session: o, store: u, onFeedback: d }) {
  var Z, H;
  const { type: m, key: p, label: v } = c, g = X1(c, r), y = c.sessionKey ? o[c.sessionKey] : r[p], j = ((Z = c.descriptionLabels) == null ? void 0 : Z[String(y)]) ?? c.description, x = c.icon || V1[p], k = ((H = c.valueLabels) == null ? void 0 : H[String(y)]) ?? c.value ?? (typeof y == "boolean" ? y ? "已开启" : "已关闭" : y) ?? "—", z = (L) => {
    c.sessionKey ? u.setSession(c.sessionKey, L) : u.set(p, L), c.feedback && d(c.feedback);
  }, X = (c.options || []).map((L) => typeof L == "object" ? L : { value: L, label: String(L) }), K = () => {
    c.command && u.command(c.command), d(c.feedback || `${v}：相关服务待接入。`);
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
        onClick: () => z(!y),
        children: /* @__PURE__ */ s.jsx("span", {})
      }
    ),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ s.jsx("span", { children: v }),
      j && /* @__PURE__ */ s.jsx("p", { children: j })
    ] })
  ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    (m !== "action" || c.buttonLabel && c.buttonLabel !== v) && /* @__PURE__ */ s.jsxs("div", { className: "hmi-framework-label", children: [
      x && /* @__PURE__ */ s.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${x}.svg`, alt: "" }),
      /* @__PURE__ */ s.jsx("h3", { children: v }),
      c.info && /* @__PURE__ */ s.jsx("img", { src: Q1, alt: "" })
    ] }),
    j && /* @__PURE__ */ s.jsx("p", { className: "hmi-framework-description", children: j }),
    m === "segments" && /* @__PURE__ */ s.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": v, children: X.map((L) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        disabled: !g,
        "aria-pressed": y === L.value,
        onClick: () => z(L.value),
        children: L.label
      },
      String(L.value)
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
          onChange: (L) => z(Number(L.target.value))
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
        onClick: K,
        children: c.buttonLabel || v
      }
    ),
    m === "status" && /* @__PURE__ */ s.jsx("output", { className: "hmi-framework-value", children: k })
  ] }) });
}
function $1({ page: c, snapshot: r, store: o, onFeedback: u }) {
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
      Z1,
      {
        control: p,
        values: r.values,
        session: r.session,
        store: o,
        onFeedback: u
      },
      `${p.key || p.label}-${p.type}-${v}`
    )) })
  ] }, `${d.title}-${m}`)) }) : null;
}
const bi = [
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
], K1 = {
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
}, J1 = {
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
}, Yo = "var(--hmi-text-secondary)", La = (c, r) => (o) => c.set(r, o), it = (c, r, o) => ({ value: c, label: r, ...o ? { icon: o } : {} }), F1 = /* @__PURE__ */ s.jsx(Ht, { name: "info", className: "hmi-le-row-info" });
function ys({ y: c, title: r, field: o, snapshot: u, store: d, withInfo: m = !1, ...p }) {
  return /* @__PURE__ */ s.jsxs(Fe, { y: c - 8, value: u.values[o], onChange: La(d, o), label: r, ...p, children: [
    r,
    m && F1
  ] });
}
function zn({ y: c, children: r, ...o }) {
  return /* @__PURE__ */ s.jsx(kt, { y: c, size: 20, lineHeight: 30, color: Yo, ...o, children: r });
}
function W1({ snapshot: c, store: r }) {
  const o = c.values;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx(vt, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ s.jsx(ke, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 398, width: 1030, label: "车外灯光", value: o.exteriorLightMode, onChange: La(r, "exteriorLightMode"), items: [
      it("off", "关闭"),
      { ...it("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...it("position", "", "position-light"), ariaLabel: "位置灯" },
      it("auto", "自动")
    ] }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: _e(1502, 398, 322, 80), "aria-pressed": o.rearFogLight, onClick: () => r.set("rearFogLight", !o.rearFogLight), children: [
      /* @__PURE__ */ s.jsx(Ht, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ s.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ s.jsx(et, { y: 534 }),
    /* @__PURE__ */ s.jsx(Ht, { common: !0, name: "headlight-height", style: _e(440, 590, 48, 48) }),
    /* @__PURE__ */ s.jsx(ke, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 662, label: "前照明灯高度调节", value: o.headlightHeight, onChange: La(r, "headlightHeight"), items: [
      it("lowest", "最低"),
      it("low", "低"),
      it("middle", "中"),
      it("high", "高"),
      it("highest", "最高")
    ] }),
    /* @__PURE__ */ s.jsx(et, { y: 798 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 854, value: o.intelligentHighBeam, onChange: La(r, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 1014, value: o.rearPositionWithDrl, onChange: La(r, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ s.jsx(vt, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 1388, label: "伴我回家", value: o.followMeHome, onChange: La(r, "followMeHome"), items: [it("off", "关闭"), it("15", "15s"), it("30", "30s"), it("60", "60s")] }),
    /* @__PURE__ */ s.jsx(zn, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ s.jsx(et, { y: 1570 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 1692, label: "迎送宾灯光", value: o.welcomeLighting, onChange: La(r, "welcomeLighting"), items: [it("off", "关闭"), it("cheerful", "欢快"), it("comfort", "舒适"), it("free", "自由")] }),
    /* @__PURE__ */ s.jsx(et, { y: 1828 }),
    /* @__PURE__ */ s.jsx(ys, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: c, store: r }),
    /* @__PURE__ */ s.jsx(ys, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: c, store: r })
  ] });
}
function I1({ snapshot: c, store: r }) {
  const o = gs("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), u = c.values;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-mask-x", style: _e(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ s.jsx(Oe, { src: o, alt: "", draggable: "false", fetchPriority: "high" }) }) }) }) }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: _e(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": u.ambientEnabled, onClick: () => r.set("ambientEnabled", !u.ambientEnabled), children: /* @__PURE__ */ s.jsx(Ht, { common: !0, name: "close" }) }),
    /* @__PURE__ */ s.jsx(vs, { y: 702, height: 468 }),
    /* @__PURE__ */ s.jsx(ke, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 800, width: 676, label: "氛围灯模式", value: u.ambientMode, onChange: La(r, "ambientMode"), disabled: !u.ambientEnabled, items: [it("static", "静态"), it("music", "音乐律动")] }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-brightness", style: _e(1148, 800, 676, 80), children: [
      /* @__PURE__ */ s.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * u.ambientBrightness) } }),
      /* @__PURE__ */ s.jsx(Ht, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: u.ambientBrightness, disabled: !u.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (d) => r.set("ambientBrightness", Number(d.target.value)) })
    ] }),
    /* @__PURE__ */ s.jsx(et, { y: 936 }),
    /* @__PURE__ */ s.jsx(ke, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 1058, width: 676, label: "氛围灯颜色模式", value: u.ambientColorMode, onChange: La(r, "ambientColorMode"), disabled: !u.ambientEnabled, items: [it("single", "单色"), it("multiple", "多色")] }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-hue", style: _e(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ s.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * u.ambientHuePosition } }),
      /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: u.ambientHuePosition, disabled: !u.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (d) => r.set("ambientHuePosition", Number(d.target.value)) })
    ] })
  ] });
}
function P1({ snapshot: c, store: r, discharge: o }) {
  const u = o ? "dischargeLimit" : "chargeLimit", d = c.values[u], m = o ? 93 + (d - 15) * 6.68 : 627 + (d - 92) * 6.68;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("div", { className: `hmi-le-energy-bar ${o ? "is-discharge" : ""}`, style: _e(468, 900, 676, 80), children: /* @__PURE__ */ s.jsx("div", {}) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-ticks", style: _e(o ? 524 : 842, 988, o ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: o ? 71 : 51 }, (p, v) => /* @__PURE__ */ s.jsx("i", { style: { left: v * 6, height: v === 0 || v === (o ? 70 : 30) || v === 50 && !o ? 16 : 8 } }, v)) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-limit-marker", style: _e(468 + Math.min(674, Math.max(2, m)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsxs(kt, { x: 468 + Math.min(674, Math.max(2, m)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      d,
      "%"
    ] }),
    /* @__PURE__ */ s.jsx("input", { className: "hmi-le-limit-input", style: _e(468, 876, 676, 128), "aria-label": o ? "放电电量限值" : "充电限值", "aria-valuetext": `${d}%`, type: "range", min: "0", max: "100", step: "1", value: d, onChange: (p) => r.set(u, Number(p.target.value)) }),
    !o && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(zn, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ s.jsx(zn, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function B0({ snapshot: c, store: r, onFeedback: o, discharge: u = !1 }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(vs, { y: 232, height: u ? 832 : 866, children: /* @__PURE__ */ s.jsx(Wo, { name: u ? "discharge" : "charge", label: u ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cltc", style: _e(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ s.jsx(kt, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ s.jsx(kt, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ s.jsx(kt, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 440, size: 28, lineHeight: 42, color: Yo, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ s.jsxs(Kl, { x: 468, y: 522, width: 321, onClick: () => o == null ? void 0 : o(`当前仅为原型${u ? "放" : "充"}电会话状态；未连接车辆${u ? "放" : "充"}电设备。`), children: [
      "停止",
      u ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ s.jsx(et, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 760, size: 28, lineHeight: 42, color: Yo, children: u ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ s.jsx(P1, { snapshot: c, store: r, discharge: u })
  ] });
}
function e2({ snapshot: c, store: r, onFeedback: o }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx(B0, { snapshot: c, store: r, onFeedback: o }),
    /* @__PURE__ */ s.jsx(vs, { y: 1154, height: 1024 }),
    /* @__PURE__ */ s.jsx(ys, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: c, store: r }),
    /* @__PURE__ */ s.jsx(Kl, { y: 1314, width: 321, corner: !0, disabled: !c.values.scheduledCharging, onClick: () => o == null ? void 0 : o("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ s.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ s.jsx("span", { children: "每天" }),
      /* @__PURE__ */ s.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ s.jsx(et, { y: 1450 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ s.jsx(Kl, { y: 1572, width: 321, onClick: () => o == null ? void 0 : o("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ s.jsx(zn, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ s.jsx(ys, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: c, store: r, withInfo: !0 }),
    /* @__PURE__ */ s.jsx(et, { y: 1898 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ s.jsx(Y1, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: c.values.chargeCurrentLimit, onChange: La(r, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ s.jsx(zn, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function t2({ snapshot: c, store: r, onFeedback: o }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx(B0, { snapshot: c, store: r, onFeedback: o, discharge: !0 }),
    /* @__PURE__ */ s.jsx(vs, { y: 1120, height: 320 }),
    /* @__PURE__ */ s.jsx(ys, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: c, store: r, withInfo: !0 }),
    /* @__PURE__ */ s.jsx(ys, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: c, store: r, withInfo: !0 })
  ] });
}
const a2 = {
  "lights/exterior": { Component: W1, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: I1, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: e2, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: t2, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, l2 = `// Coordinates are on the full driving-mode card, including its empty right side.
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
`, i2 = `// UVs are registered to the entire Sketch card, including its empty right side.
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
`, s2 = `precision highp float;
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
`, n2 = ["sport", "eco", "comfort", "performance", "snow"], c2 = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, r2 = s2.replace("#include FLOW", l2).replace("#include ATMOSPHERE", i2);
function u2(c) {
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
function o2(c) {
  const r = document.createElement("canvas");
  r.width = 128, r.height = 64;
  const o = r.getContext("2d");
  o.fillStyle = "#19181a", o.fillRect(0, 0, r.width, r.height), o.drawImage(c, 540, 767, 378, 88, 0, 0, r.width, r.height);
  const { data: u } = o.getImageData(0, 0, r.width, r.height), d = new Uint8Array(r.width * r.height);
  for (let m = 0; m < r.height; m++) {
    const p = m * r.width;
    let v = 0, g = 0;
    for (let x = 0; x < r.width; x++) {
      const k = (p + x) * 4, z = Math.round(0.21 * u[k] + 0.72 * u[k + 1] + 0.07 * u[k + 2]);
      d[p + x] = z, v += z, g += z * z;
    }
    const y = v / r.width, j = Math.sqrt(Math.max(16, g / r.width - y * y));
    for (let x = 0; x < r.width; x++)
      d[p + x] = Math.min(255, Math.max(0, 128 + 47 * (d[p + x] - y) / j));
  }
  return { width: r.width, height: r.height, values: d };
}
function f2(c, r) {
  const o = r.createProgram(), u = [];
  for (const [L, ee] of [[r.VERTEX_SHADER, c2], [r.FRAGMENT_SHADER, r2]]) {
    const le = r.createShader(L);
    r.shaderSource(le, ee), r.compileShader(le), r.attachShader(o, le), u.push(le);
  }
  r.linkProgram(o);
  const d = r.getProgramParameter(o, r.LINK_STATUS), m = d ? "" : u.map((L) => r.getShaderInfoLog(L)).join(`
`) + r.getProgramInfoLog(o);
  if (u.forEach((L) => r.deleteShader(L)), !d)
    throw r.deleteProgram(o), new Error(m);
  r.useProgram(o);
  const p = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, p), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), r.STATIC_DRAW);
  const v = r.getAttribLocation(o, "point");
  r.enableVertexAttribArray(v), r.vertexAttribPointer(v, 2, r.FLOAT, !1, 0, 0);
  const g = ["uArt", "uMask", "uPrevious", "uRoad"].map((L, ee) => {
    const le = r.createTexture();
    return r.activeTexture(r.TEXTURE0 + ee), r.bindTexture(r.TEXTURE_2D, le), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, 1, 1, 0, r.RGBA, r.UNSIGNED_BYTE, new Uint8Array(4)), r.uniform1i(r.getUniformLocation(o, L), ee), le;
  }), y = r.getUniformLocation(o, "uMode"), j = r.getUniformLocation(o, "uTime"), x = r.getUniformLocation(o, "uHandoff"), k = r.getUniformLocation(o, "uWheelPace"), z = r.getUniformLocation(o, "uCard"), X = r.getUniformLocation(o, "uLight");
  let K = null, Z = !1, H = !1;
  return {
    use(L, ee, le, J, he) {
      if (L === K) return;
      Z = !!K, [g[0], g[2]] = [g[2], g[0]], r.activeTexture(r.TEXTURE2), r.bindTexture(r.TEXTURE_2D, g[2]), K = L;
      const P = n2.indexOf(ee);
      if ([L, u2(P)].forEach((C, W) => {
        r.activeTexture(r.TEXTURE0 + W), r.bindTexture(r.TEXTURE_2D, g[W]), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, C);
      }), P === 0 && (r.uniform2f(k, le, J), !H)) {
        const C = o2(L);
        r.activeTexture(r.TEXTURE3), r.bindTexture(r.TEXTURE_2D, g[3]), r.texImage2D(r.TEXTURE_2D, 0, r.LUMINANCE, C.width, C.height, 0, r.LUMINANCE, r.UNSIGNED_BYTE, C.values), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.MIRRORED_REPEAT), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.MIRRORED_REPEAT), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR), r.generateMipmap(r.TEXTURE_2D), H = !0;
      }
      he ? r.uniform3f(z, 238 / 255, 242 / 255, 252 / 255) : r.uniform3f(z, 0.098, 0.094, 0.102), r.uniform1f(X, Number(he)), r.uniform1i(y, P);
    },
    resize() {
      const L = c.getBoundingClientRect(), ee = Math.min(devicePixelRatio, 2), le = Math.max(1, Math.min(1564, Math.round(L.width * ee))), J = Math.max(1, Math.min(1044, Math.round(L.height * ee)));
      (c.width !== le || c.height !== J) && (c.width = le, c.height = J), r.viewport(0, 0, le, J);
    },
    draw(L) {
      const ee = Math.min(1, L / 0.32);
      r.uniform1f(x, Z ? 1 - ee * ee * (3 - 2 * ee) : 0), r.uniform1f(j, L), r.drawArrays(r.TRIANGLES, 0, 3);
    },
    dispose() {
      g.forEach((L) => r.deleteTexture(L)), r.deleteBuffer(p), r.deleteProgram(o);
    }
  };
}
function d2({ image: c, mode: r, visible: o, wheelPeriod: u, wheelRise: d, light: m }) {
  const p = _.useRef(null), v = _.useRef(null), g = _.useRef(null);
  return _.useLayoutEffect(() => {
    var y;
    v.current = { image: c, mode: r, visible: o, wheelPeriod: u, wheelRise: d, light: m }, (y = g.current) == null || y.call(g);
  }, [c, r, o, u, d, m]), _.useLayoutEffect(() => {
    const y = p.current, j = matchMedia("(prefers-reduced-motion:reduce)");
    let x = null, k = null, z = 0, X = 0, K = 0, Z = null, H = !1;
    function L() {
      cancelAnimationFrame(z), z = 0, X = 0;
    }
    function ee(P) {
      X && (K += Math.min(0.08, (P - X) / 1e3)), X = P, k.draw(K), z = requestAnimationFrame(ee);
    }
    function le() {
      const { image: P, mode: C, visible: W, wheelPeriod: q, wheelRise: M, light: U } = v.current;
      if (!P || !W || j.matches || H) {
        L();
        return;
      }
      if (!k) {
        if (x = y.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !x || x.isContextLost()) return;
        try {
          k = f2(y, x);
        } catch (F) {
          console.error("Driving light shader", F), H = !0;
          return;
        }
      }
      Z !== P && (k.use(P, C, q, M, U), Z = P, K = 0, X = 0), k.resize(), k.draw(K), z || (z = requestAnimationFrame(ee));
    }
    const J = (P) => {
      P.preventDefault(), L(), k = null, Z = null;
    }, he = () => {
      H = !1, le();
    };
    return g.current = le, j.addEventListener("change", le), window.addEventListener("resize", le), y.addEventListener("webglcontextlost", J), y.addEventListener("webglcontextrestored", he), le(), () => {
      L(), g.current = null, j.removeEventListener("change", le), window.removeEventListener("resize", le), y.removeEventListener("webglcontextlost", J), y.removeEventListener("webglcontextrestored", he), k == null || k.dispose(), x && queueMicrotask(() => {
        var P;
        y.isConnected || (P = x.getExtension("WEBGL_lose_context")) == null || P.loseContext();
      });
    };
  }, []), /* @__PURE__ */ s.jsx("canvas", { ref: p, className: "hmi-mode-light", "aria-hidden": "true" });
}
const k0 = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, No = "/hmi-assets/settings/cars";
let Pc;
function m2(c) {
  if (Pc) return Pc;
  const r = c.naturalWidth / 4, o = 2 * Math.PI / (80 * k0.sport.period);
  return Pc = [0, 1].map((u) => {
    const d = document.createElement("canvas");
    d.width = d.height = r;
    const m = d.getContext("2d");
    m.translate(r / 2, r / 2), m.beginPath(), m.arc(0, 0, r / 2, 0, 2 * Math.PI), m.clip(), m.globalCompositeOperation = "lighter";
    const p = 32;
    for (let v = 0; v < p; v++) {
      const g = (v + 0.5) / p;
      m.globalAlpha = (0.44 + 1.68 * (1 - g) ** 2) / p, m.save(), m.rotate(g * o), m.drawImage(c, r, u * r, r, r, -r / 2, -r / 2, r, r), m.restore();
    }
    return d;
  }), Pc;
}
function h2({ surface: c }) {
  const r = _.useRef(null);
  return _.useLayoutEffect(() => {
    r.current.getContext("2d").drawImage(c, 0, 0);
  }, [c]), /* @__PURE__ */ s.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ s.jsx("canvas", { ref: r, width: c.width, height: c.height }),
    /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function a0({ axle: c, rear: r, reflected: o, shutter: u }) {
  const [d, m, p, v, g] = c, y = {
    left: `${(d + 0.5 - p) / 2172 * 100}%`,
    top: `${((o ? g : m) + 0.5) / 1044 * 100}%`,
    width: `${2 * p / 2172 * 100}%`,
    "--wheel-projection": v / p * (o ? 0.82 : 1),
    "--axle-row": r ? "100%" : "0%"
  };
  return /* @__PURE__ */ s.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (o ? " hmi-wheel-reflection" : ""), style: y, children: [
    (!o || !u) && /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-wheel-face", children: u ? /* @__PURE__ */ s.jsx(h2, { surface: u }) : /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !o && /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function p2({ mode: c }) {
  const r = _.useRef(null), o = _.useContext(Fo), u = `${No}/${c.key}${o ? "-light" : ""}.webp`, [d, m] = _.useState(!1), [p, v] = _.useState(() => ({ mode: c, light: o, src: u, moving: !1 }));
  _.useEffect(() => {
    let X = !0;
    const K = Xh(`${No}/wheels/${c.key}.webp`, "auto").catch(() => null), Z = { mode: c, light: o, src: u, moving: !1 };
    return Xh(u).then(async (H) => {
      if (!X) return;
      v({ ...Z, image: H });
      const L = await K;
      X && L && v({
        ...Z,
        image: H,
        moving: !0,
        shutters: c.key === "sport" ? m2(L) : null
      });
    }).catch(() => {
      X && v(Z);
    }), () => {
      X = !1;
    };
  }, [c, o, u]), _.useEffect(() => {
    let X = !1;
    const K = () => m(X && !document.hidden), Z = new IntersectionObserver(([H]) => {
      X = H.isIntersecting, K();
    });
    return Z.observe(r.current), document.addEventListener("visibilitychange", K), () => {
      Z.disconnect(), document.removeEventListener("visibilitychange", K);
    };
  }, []);
  const { key: g, title: y } = p.mode, { axles: j, period: x, rise: k, reflection: z } = k0[g];
  return /* @__PURE__ */ s.jsxs("div", { ref: r, className: "hmi-driving-art", "data-light": p.light, "data-running": d, style: {
    "--wheel-atlas": `url("${No}/wheels/${g}.webp")`,
    "--wheel-period": `${x}s`,
    "--wheel-rise": `${k}s`,
    "--launch-end": `${-180 * k / x}deg`,
    "--reflection-strength": z
  }, children: [
    /* @__PURE__ */ s.jsx(Wo, { name: g, src: p.src, label: `${y}模式车模` }),
    /* @__PURE__ */ s.jsx(d2, { image: p.image, light: p.light, mode: g, visible: d, wheelPeriod: x, wheelRise: k }),
    p.moving && /* @__PURE__ */ s.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: j.map((X, K) => {
      var Z, H;
      return /* @__PURE__ */ s.jsxs(xi.Fragment, { children: [
        /* @__PURE__ */ s.jsx(a0, { axle: X, rear: K === 1, shutter: (Z = p.shutters) == null ? void 0 : Z[K] }),
        /* @__PURE__ */ s.jsx(a0, { axle: X, rear: K === 1, shutter: (H = p.shutters) == null ? void 0 : H[K], reflected: !0 })
      ] }, K);
    }) }, g)
  ] });
}
const L0 = (c) => `/hmi-assets/settings/detail-driving/${c}.png`, R0 = (c) => `/hmi-assets/settings/detail-driving/${c}-light.webp`, $l = (c, r) => c.map((o, u) => ({ value: o, label: r[u] })), l0 = $l(["low", "middle", "high"], ["低", "中", "高"]), zo = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function En({ y: c, children: r }) {
  return /* @__PURE__ */ s.jsx(kt, { y: c, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: r });
}
function er(c) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ s.jsx(Fe, { ...c, style: { height: 112 } }) });
}
function g2({ value: c, onChange: r }) {
  const o = zo.find((u) => u.key === c) || zo[0];
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(vt, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ s.jsx(p2, { mode: o }) }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: o.title }),
    /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ..._e(552, 287, 8, 8), background: o.color } }),
    /* @__PURE__ */ s.jsx(M0, { src: L0(`word-${o.key}`), lightSrc: R0(`word-${o.key}`), x: 570, y: 268, width: o.wordWidth, height: 53 }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ..._e(468, 342, 130, 48), "--mode-color": o.color }, children: [
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ s.jsx(Ht, { name: "check", common: !0, style: o.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: o.description }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: _e(1436, 264, 360, 576), children: zo.map((u) => /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-pressed": c === u.key, onClick: () => r(u.key), children: [
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ s.jsx(Ht, { name: `mode-${u.key}`, common: !0 }) }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-label", children: u.title }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-summary", children: u.summary })
    ] }, u.key)) })
  ] });
}
function y2({ snapshot: c, store: r }) {
  const o = c.values, u = (d) => (m) => r.set(d, m);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ s.jsx(g2, { value: o.drivingMode, onChange: u("drivingMode") }),
    /* @__PURE__ */ s.jsx(vt, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 1114, value: o.regenerationLevel, onChange: u("regenerationLevel"), label: "能量回收等级", items: [...l0, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ s.jsx(En, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ s.jsx(et, { y: 1296 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 1418, width: 1030, value: o.powerMode, onChange: u("powerMode"), label: "动力模式", items: $l(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ s.jsx(En, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ s.jsx(er, { y: 1576, value: o.forceElectric, onChange: u("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ s.jsx(vt, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ s.jsx(Ct, { y: 1934, width: 1030, value: o.suspensionHeight, onChange: u("suspensionHeight"), label: "悬架高度", items: l0, disabled: o.suspensionServiceMode }) }),
    /* @__PURE__ */ s.jsx(En, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ s.jsx(er, { y: 2092, value: o.speedAdaptiveSuspension, onChange: u("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 2236, value: o.easyLoading, onChange: u("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ s.jsx(er, { y: 2396, value: o.easyEntrySuspension, onChange: u("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 2540, value: o.suspensionServiceMode, onChange: u("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ s.jsx(vt, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 2848, value: o.electronicParking, onChange: u("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 3008, value: o.stabilityControl, onChange: u("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 3168, value: o.hillDescent, onChange: u("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ s.jsx(er, { y: 3328, value: o.comfortStop, onChange: u("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 3472, value: o.crabMode, onChange: u("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ s.jsx(et, { y: 3656 }),
    /* @__PURE__ */ s.jsx(ke, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 3778, width: 676, value: o.autoHoldActivation, onChange: u("autoHoldActivation"), label: "自动驻车", items: $l(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ s.jsx(En, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function pi({ name: c, y: r }) {
  const o = r < 980;
  return /* @__PURE__ */ s.jsx(
    M0,
    {
      src: L0(c),
      lightSrc: R0(c),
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
function v2({ snapshot: c, store: r }) {
  const o = c.values, u = (d) => (m) => r.set(d, m);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ s.jsx(vt, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 348, value: o.forwardCollisionWarning, onChange: u("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ s.jsx(pi, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ s.jsx(ke, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 574, width: 1030, value: o.forwardWarningSensitivity, onChange: u("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !o.forwardCollisionWarning, items: $l(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ s.jsx(et, { y: 710 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 766, value: o.automaticEmergencyBraking, onChange: u("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ s.jsx(pi, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ s.jsx(et, { y: 950 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 1006, value: o.emergencySteering, onChange: u("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ s.jsx(pi, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ s.jsx(vt, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 1314, value: o.rearCollisionWarning, onChange: u("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ s.jsx(pi, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ s.jsx(et, { y: 1498 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 1554, value: o.lowSpeedEmergencyBraking, onChange: u("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ s.jsx(pi, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ s.jsx(vt, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 1862, value: o.laneDepartureAssist, onChange: u("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ s.jsx(pi, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ s.jsx(ke, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 2088, width: 676, value: o.laneAssistMode, onChange: u("laneAssistMode"), label: "车道偏离辅助模式", disabled: !o.laneDepartureAssist, items: $l(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ s.jsx(ke, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 2266, width: 676, value: o.laneWarningMode, onChange: u("laneWarningMode"), label: "车道偏离报警方式", disabled: !o.laneDepartureAssist, items: $l(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ s.jsx(et, { y: 2402 }),
    /* @__PURE__ */ s.jsx(Fe, { y: 2458, value: o.emergencyLaneKeeping, onChange: u("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ s.jsx(pi, { name: "lane-keeping", y: 2426 })
  ] });
}
function b2({ value: c, onChange: r }) {
  const o = c <= 50 ? 342 * c / 50 : 342 + 326 * (c - 50) / 50;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-center-brightness", style: _e(440, 330, 676, 80), children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-center-brightness-fill", style: { width: o } }),
    /* @__PURE__ */ s.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c, "aria-label": "中控屏亮度调节", onChange: (u) => r(Number(u.target.value)) })
  ] });
}
function x2({ snapshot: c, store: r, onFeedback: o }) {
  const u = c.values, d = (m) => (p) => r.set(m, p);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ s.jsx(vs, { y: 232, height: 1030 }),
    /* @__PURE__ */ s.jsx(ke, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ s.jsx(b2, { value: u.centerBrightness, onChange: d("centerBrightness") }),
    /* @__PURE__ */ s.jsx(Kl, { x: 1148, y: 330, width: 322, onClick: () => o == null ? void 0 : o("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ s.jsx(et, { y: 466 }),
    /* @__PURE__ */ s.jsx(ke, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 588, width: 1030, value: u.systemTheme, onChange: d("systemTheme"), label: "系统主题", items: $l(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ s.jsx(En, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ s.jsx(et, { y: 770 }),
    /* @__PURE__ */ s.jsx(ke, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 892, width: 676, value: u.timeFormat, onChange: d("timeFormat"), label: "时间制式", items: $l(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ s.jsx(et, { y: 1028 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ s.jsx(Kl, { y: 1150, onClick: () => o == null ? void 0 : o("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const S2 = {
  "driving/main": { Component: y2, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: v2, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: x2, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, vi = (c) => `/hmi-assets/settings/detail-sound/${c}.png`, Qo = (c) => `/hmi-assets/settings/detail-sound/${c}-light.webp`, Io = "var(--hmi-text-secondary)", i0 = (c, r) => c.map((o, u) => ({ value: o, label: r[u] }));
function O0() {
  const c = [
    ["interior", 0.04, 2, 0],
    ["fridge", -0.02, 1, 0],
    ["device", 0.02, 0.52, 0],
    ["lamp", -0.02, 0.52, 0],
    ["glow", 0, 2, 135],
    ["glow-soft", 0, 2, 138.6188214026187]
  ];
  return /* @__PURE__ */ s.jsx("svg", { width: "0", height: "0", "aria-hidden": "true", className: "hmi-sds-filter-definitions", children: /* @__PURE__ */ s.jsx("defs", { children: c.map(([r, o, u, d]) => /* @__PURE__ */ s.jsxs("filter", { id: `hmi-sds-${r}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB", children: [
    /* @__PURE__ */ s.jsx("feColorMatrix", { type: "hueRotate", values: d }),
    /* @__PURE__ */ s.jsx("feColorMatrix", { type: "saturate", values: u }),
    /* @__PURE__ */ s.jsxs("feComponentTransfer", { children: [
      /* @__PURE__ */ s.jsx("feFuncR", { type: "linear", slope: "1", intercept: o }),
      /* @__PURE__ */ s.jsx("feFuncG", { type: "linear", slope: "1", intercept: o }),
      /* @__PURE__ */ s.jsx("feFuncB", { type: "linear", slope: "1", intercept: o })
    ] }),
    r === "glow-soft" && /* @__PURE__ */ s.jsx("feGaussianBlur", { stdDeviation: "14.4814814814815" })
  ] }, r)) }) });
}
function A2({ x: c, y: r, label: o, field: u, icon: d, snapshot: m, store: p }) {
  const v = m.values[u], g = v <= 50 ? v / 50 * 342 : 342 + (v - 50) / 50 * 326;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-volume", style: _e(c, r, 676, 80), children: [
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
        "aria-label": `${o}音量`,
        "aria-valuetext": `${v}${u === "mediaVolume" && m.session.muted ? "，已静音" : ""}`,
        onChange: (y) => p.set(u, Number(y.target.value))
      }
    )
  ] });
}
function j2({ snapshot: c, store: r }) {
  const { values: o } = c, u = (d, m, p, v) => /* @__PURE__ */ s.jsx(Fe, { y: v ? p : p - 8, value: o[d], onChange: (g) => r.set(d, g), description: v, children: m }, d);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ s.jsx(vt, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([d, m, p, v, g]) => /* @__PURE__ */ s.jsxs(xi.Fragment, { children: [
      /* @__PURE__ */ s.jsx(ke, { x: d, y: m, info: !1, children: p }),
      /* @__PURE__ */ s.jsx(A2, { x: d, y: m + 66, label: p, field: v, icon: g, snapshot: c, store: r })
    ] }, v)),
    /* @__PURE__ */ s.jsx(vt, { title: "舱内声音", y: 760, height: 1136 }),
    u("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    u("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    u("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    u("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    u("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ s.jsx(et, { y: 1676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 1798, width: 1030, label: "仪表提示音", items: i0(["low", "middle", "high"], ["低", "中", "高"]), value: o.clusterPromptVolume, onChange: (d) => r.set("clusterPromptVolume", d) }),
    /* @__PURE__ */ s.jsx(kt, { y: 1894, size: 20, lineHeight: 30, color: Io, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ s.jsx(vt, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    u("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    u("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    u("duckMediaForDoor", "开门时压低媒体音量", 2392),
    u("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ s.jsx(vt, { title: "舱外声音", y: 2736, height: 192 }),
    u("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ s.jsx(vt, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ s.jsx(ke, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ s.jsx(Ct, { y: 3202, width: 1030, label: "驾驶辅助播报", items: i0(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: o.assistAnnouncement, onChange: (d) => r.set("assistAnnouncement", d) }),
    u("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function Mo({ y: c, label: r, field: o, items: u, values: d, store: m, disabled: p = !1, onFeedback: v }) {
  return /* @__PURE__ */ s.jsx("div", { role: "group", "aria-label": r, children: u.map(([g, y, j], x) => /* @__PURE__ */ s.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: _e(440 + x % 3 * 236, c + Math.floor(x / 3) * 104, 204, 80),
      "aria-pressed": d[o] === g,
      disabled: p,
      onClick: () => {
        m.set(o, g), j && (v == null || v(`${y}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        y,
        j && /* @__PURE__ */ s.jsx(Ht, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    g
  )) });
}
function w2() {
  const c = gs(vi("sound-interior"), Qo("sound-interior")), r = `url(${hs(vi("sound-wave"))})`;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-art-clip", style: _e(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ s.jsx(Oe, { src: c, alt: "", draggable: "false", className: "hmi-sds-interior", fetchPriority: "high" }) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: r, WebkitMaskImage: r } }),
    /* @__PURE__ */ s.jsx(Oe, { src: vi("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ s.jsx(Oe, { src: vi("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function E2({ snapshot: c, store: r, onFeedback: o }) {
  const { values: u } = c;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ s.jsx(O0, {}),
    /* @__PURE__ */ s.jsx(vt, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ s.jsx(w2, {}),
    /* @__PURE__ */ s.jsx(ke, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ s.jsx(Mo, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: u, store: r }),
    /* @__PURE__ */ s.jsx(kt, { y: 614, size: 20, lineHeight: 30, color: Io, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ s.jsx(et, { y: 700, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 822, value: u.intelligentSoundFocus, onChange: (d) => r.set("intelligentSoundFocus", d), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ s.jsx(Mo, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: u, store: r, disabled: u.intelligentSoundFocus, onFeedback: o }),
    /* @__PURE__ */ s.jsx(et, { y: 1214, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ s.jsx(Fe, { y: 1336, value: u.aiMusicStyleAdaptation, onChange: (d) => r.set("aiMusicStyleAdaptation", d), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ s.jsx(Mo, { y: 1488, label: "声场音色", field: "soundTone", items: [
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
const D2 = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function C2({ snapshot: c, store: r, onFeedback: o }) {
  const u = gs(vi("devices-interior"), Qo("devices-interior")), d = gs(vi("devices-shadow"), Qo("devices-shadow"));
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ s.jsx(O0, {}),
    /* @__PURE__ */ s.jsx(vt, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-sds-art-clip", style: _e(408, 204, 1448, 1322), children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ s.jsx(Oe, { src: d, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ s.jsx(Oe, { src: u, alt: "", draggable: "false", className: "hmi-sds-device-interior", fetchPriority: "high", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ s.jsx(ke, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ s.jsx(ke, { y: 710, info: !1, children: "智能家居" }),
    D2.map(([m, p, v, g, y, j, x]) => /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-device", style: _e(440, v, 676, 132), children: [
      /* @__PURE__ */ s.jsx(Oe, { src: vi(g), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + j, top: 16 + j, width: y, height: y, filter: `url(#hmi-sds-${x})` } }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-sds-device-name", children: p }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-sds-device-state", children: c.values[m] ? "已开启" : "已关机" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": p, "aria-checked": c.values[m], onClick: () => {
        r.set(m, !c.values[m]), o("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ s.jsx(Ht, { name: "close", common: !0 }) })
    ] }, m)),
    /* @__PURE__ */ s.jsx(et, { y: 654, width: 676 }),
    /* @__PURE__ */ s.jsx(et, { y: 1292, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ s.jsx(Kl, { y: 1414, width: 322, onClick: () => o("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ s.jsx(Kl, { x: 794, y: 1414, width: 322, onClick: () => o("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function T2({ snapshot: c, store: r, onFeedback: o }) {
  const { values: u } = c;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ s.jsx(vt, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ s.jsx(Wo, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ s.jsx(kt, { x: 468, y: 412, color: Io, children: "已是最新版本" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-sds-version-link", style: _e(644, 412, 96, 36), onClick: () => o("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ s.jsx(Fe, { x: 468, y: 480, width: 1328, value: u.automaticUpdate, onChange: (d) => r.set("automaticUpdate", d), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ s.jsx(Fe, { x: 468, y: 632, width: 1328, value: u.downloadUpdateWhenLocked, onChange: (d) => r.set("downloadUpdateWhenLocked", d), children: "锁车下载更新包" }),
    /* @__PURE__ */ s.jsx(vt, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((d, m) => /* @__PURE__ */ s.jsx(Fe, { x: 468, y: d, width: 1328, label: `信息隐藏${m ? "（第二处原稿入口）" : ""}`, value: u.hidePersonalInformation, onChange: (p) => r.set("hidePersonalInformation", p), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, d)),
    /* @__PURE__ */ s.jsx(vt, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ s.jsx(Kl, { x: 468, y: 1556, width: 322, onClick: () => o("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const N2 = {
  "sound/volume": { Component: j2, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: E2, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: C2, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: T2, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, z2 = (c) => `/hmi-assets/settings/icons/${c}.svg`, M2 = { quick: 2698, doors: 3560 }, B2 = { ...a2, ...S2, ...N2 }, ml = (c, r, o, u) => ({ left: c - 408, top: r - 128, width: o, height: u });
function Mn({ name: c, ...r }) {
  return /* @__PURE__ */ s.jsx("img", { "data-settings-icon": !0, src: z2(c), draggable: "false", alt: "", ...r });
}
function ms({ title: c, y: r, height: o }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { className: "hmi-settings-section-title", style: ml(408, r, 1448, 36), children: c }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-card", style: ml(408, r + 60, 1448, o) })
  ] });
}
function Bt({ children: c, y: r, info: o = !0 }) {
  return /* @__PURE__ */ s.jsxs("h3", { className: "hmi-setting-title", style: ml(440, r), children: [
    c,
    o && /* @__PURE__ */ s.jsx(Mn, { name: "info" })
  ] });
}
function Ca({ y: c, full: r = !1 }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-divider", style: ml(440, c - 0.5, r ? 1416 : 1384, 1) });
}
function Vo({ children: c, y: r }) {
  return /* @__PURE__ */ s.jsx("p", { className: "hmi-setting-hint", style: ml(440, r, 1384, 30), children: c });
}
function dl({ children: c, label: r, x: o = 440, y: u, width: d = 320, icon: m, corner: p, onClick: v }) {
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-setting-action", style: ml(o, u, d, 80), "aria-label": r || c, onClick: v, children: [
    m && /* @__PURE__ */ s.jsx(Mn, { name: m }),
    /* @__PURE__ */ s.jsx("span", { children: c }),
    p && /* @__PURE__ */ s.jsx(Mn, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function _0({ children: c, label: r, y: o, value: u, onChange: d, description: m, icon: p = !1 }) {
  return /* @__PURE__ */ s.jsxs("div", { className: `hmi-setting-toggle-row ${m ? "has-description" : ""}`, style: ml(440, o, 1384, 128), children: [
    /* @__PURE__ */ s.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": u, "aria-label": r || c, onClick: () => d(!u), children: /* @__PURE__ */ s.jsx("span", {}) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ s.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        p && /* @__PURE__ */ s.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ s.jsx(Mn, { name: "wiper-row" }) }),
        c
      ] }),
      m && /* @__PURE__ */ s.jsx("p", { children: m })
    ] })
  ] });
}
function U0({ label: c, items: r, value: o, onChange: u, y: d, width: m = 1384 }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-setting-segments", style: ml(440, d, m, 80), role: "group", "aria-label": c, children: r.map((p, v) => /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": o === v, onClick: () => u(v), children: p }, p)) });
}
function Bo({ label: c, value: r, onChange: o, y: u, min: d = 0, max: m = 100, width: p = 676 }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-slider", style: ml(440, u, p, 80), children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-min", children: d === 0 ? "关闭" : `${d}%` }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-max", children: d === 0 ? "开启" : `${m}%` }),
    /* @__PURE__ */ s.jsxs("output", { "aria-hidden": "true", style: { left: (p - 145) / 2 }, children: [
      r,
      "%"
    ] }),
    /* @__PURE__ */ s.jsx("input", { type: "range", "aria-label": c, "aria-valuetext": `${r}%`, min: d, max: m, step: 1, value: r, onChange: (v) => o(Number(v.target.value)) })
  ] });
}
function k2({ values: c, store: r, onFeedback: o }) {
  const u = (d, m, p, v = {}) => /* @__PURE__ */ s.jsx(_0, { y: p, value: c[d], onChange: (g) => r.set(d, g), ...v, children: m }, d);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ms, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ s.jsx(dl, { y: 302, corner: !0, onClick: () => o("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ s.jsx(Ca, { y: 438, full: !0 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ s.jsx(dl, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => o("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ s.jsx(Vo, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ s.jsx(ms, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ s.jsx(U0, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: c.wiperSensitivity, onChange: (d) => r.set("wiperSensitivity", d) }),
    /* @__PURE__ */ s.jsx(Vo, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ s.jsx(Ca, { y: 1114 }),
    u("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ s.jsx(ms, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 1478, children: "座椅迎宾" }),
    u("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ s.jsx(Ca, { y: 1712 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 1768, children: "无线充电" }),
    u("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ s.jsx(Ca, { y: 2002 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 2058, children: "哨兵模式" }),
    u("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ s.jsx(Ca, { y: 2292 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 2348, children: "洗车模式" }),
    u("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function L2({ values: c, vehicle: r, store: o, onFeedback: u }) {
  const d = (p, v, g, y) => /* @__PURE__ */ s.jsx(_0, { y: g, label: y, value: c[p], onChange: (j) => o.set(p, j), children: v }, p), m = (p, v) => {
    o.command(p), u(v);
  };
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ms, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 236, children: "车窗" }),
    /* @__PURE__ */ s.jsx(dl, { y: 302, width: 322, icon: "windows-open", onClick: () => m("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ s.jsx(dl, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => m("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ s.jsx(dl, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => m("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    d("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ s.jsx(Ca, { y: 574 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 630, children: "天窗" }),
    /* @__PURE__ */ s.jsx(Bo, { label: "天窗开度", y: 696, value: c.sunroof, onChange: (p) => o.set("sunroof", p) }),
    /* @__PURE__ */ s.jsx(dl, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => m("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ s.jsx(Ca, { y: 832 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ s.jsx(Bo, { label: "遮阳帘开度", y: 954, value: c.sunshade, onChange: (p) => o.set("sunshade", p) }),
    /* @__PURE__ */ s.jsx(Ca, { y: 1090 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ s.jsx(dl, { y: 1212, width: 322, icon: "trunk-open", onClick: () => m("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ s.jsx(dl, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => m("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ s.jsx(Ca, { y: 1348 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ s.jsx(Bo, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: c.trunkHeight, onChange: (p) => o.set("trunkHeight", p) }),
    /* @__PURE__ */ s.jsx(ms, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ s.jsx(dl, { y: 1796, icon: "lock", label: "上锁", onClick: () => m("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ s.jsx(Ca, { y: 1932 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ s.jsx(U0, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: c.unlockMode === "driver" ? 0 : 1, onChange: (p) => o.set("unlockMode", p === 0 ? "driver" : "all") }),
    /* @__PURE__ */ s.jsx(Vo, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    d("parkUnlock", "P挡解锁", 2204),
    d("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ s.jsx(ms, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 2648, children: "远程钥匙" }),
    d("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    d("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ s.jsx(Ca, { y: 3026 }),
    /* @__PURE__ */ s.jsx(Bt, { y: 3082, children: "蓝牙钥匙" }),
    d("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    d("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function R2({ open: c, page: r, onPageChange: o, store: u, snapshot: d, onFeedback: m }) {
  const p = _.useRef(null), v = _.useRef(null), g = _.useRef(null), y = d.values.systemTheme === "light", j = bi.find((C) => C.key === r) || bi[0], x = d.navigation.subpages[j.key] || j.tabs[0].key, k = d.values.drivingMode, z = j.tabs, X = _.useRef(null), K = z.length > 1, Z = r === "quick" || r === "doors", H = K1[`${j.key}/${x}`], L = B2[`${j.key}/${x}`], ee = L == null ? void 0 : L.Component, le = (L == null ? void 0 : L.originY) ?? (K ? 220 : 128);
  _.useEffect(() => () => clearTimeout(g.current), [c]), _.useEffect(() => {
    if (c)
      return w0(
        yi(j.key, x, y, k),
        y1(j.key, x, y, k)
      );
  }, [c, j.key, x, y, k]);
  const J = (C, W, q = !1) => {
    if (clearTimeout(g.current), !c || C === j.key && W === x) return;
    const M = yi(C, W, y, k);
    M.length && (q ? ps(M, "high") : g.current = setTimeout(() => ps(M), 100));
  }, he = (C, W) => ({
    onPointerEnter: (q) => {
      q.pointerType === "mouse" && J(C, W);
    },
    onPointerLeave: () => clearTimeout(g.current),
    onPointerDown: () => J(C, W, !0),
    onFocus: (q) => {
      q.currentTarget.matches(":focus-visible") && J(C, W);
    }
  });
  _.useLayoutEffect(() => {
    if (!c) {
      X.current = null;
      return;
    }
    const C = p.current;
    C.scrollTop = u.getScroll(j.key, x);
    const W = z.findIndex((q) => q.key === x);
    if (X.current) {
      const q = X.current.category === j.key ? Math.sign(W - X.current.index) : 0;
      C.style.setProperty("--settings-offset", q * 16 + "px"), C.dataset.arrive = "true";
    } else
      delete C.dataset.arrive;
    X.current = { category: j.key, index: W };
  }, [j.key, x, c, u, z]), _.useLayoutEffect(() => {
    if (!c) return;
    const C = v.current, W = C == null ? void 0 : C.querySelector('[aria-current="page"]');
    W && (C.scrollTop = Math.max(0, W.offsetTop + W.offsetHeight - C.clientHeight));
  }, [j.key, c]);
  const P = (C) => {
    var M;
    const W = z.findIndex((U) => U.key === x), q = C.key === "Home" ? 0 : C.key === "End" ? z.length - 1 : C.key === "ArrowRight" ? (W + 1) % z.length : C.key === "ArrowLeft" ? (W + z.length - 1) % z.length : -1;
    q < 0 || (C.preventDefault(), o(j.key, z[q].key), (M = C.currentTarget.querySelectorAll('[role="tab"]')[q]) == null || M.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ s.jsx(Fo.Provider, { value: y, children: /* @__PURE__ */ s.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !c, hidden: !c, children: [
    /* @__PURE__ */ s.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ s.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: v, children: bi.map(({ key: C, title: W, tabs: q }) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        "aria-current": r === C ? "page" : void 0,
        ...he(C, d.navigation.subpages[C] || q[0].key),
        onClick: () => o(C),
        children: [
          /* @__PURE__ */ s.jsx(Mn, { name: `nav-${C}` }),
          /* @__PURE__ */ s.jsx("span", { children: W })
        ]
      },
      C
    )) }),
    K && /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${j.title}分类`, onKeyDown: P, children: z.map((C) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${j.key}-${C.key}`,
        "aria-selected": x === C.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: x === C.key ? 0 : -1,
        ...he(j.key, C.key),
        onClick: () => o(j.key, C.key),
        children: C.title
      },
      C.key
    )) }),
    /* @__PURE__ */ s.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${K ? " has-tabs" : ""}`,
        ref: p,
        style: L != null && L.originY ? { top: le, height: 980 - le } : void 0,
        role: K ? "tabpanel" : "region",
        "aria-label": `${j.title}设置内容`,
        tabIndex: 0,
        onScroll: (C) => {
          c && u.setScroll(j.key, x, C.currentTarget.scrollTop);
        },
        children: Z ? /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-long-content", style: { height: M2[r] - 228 }, children: r === "quick" ? /* @__PURE__ */ s.jsx(k2, { ...d, store: u, onFeedback: m }) : /* @__PURE__ */ s.jsx(L2, { ...d, store: u, onFeedback: m }) }) : ee ? /* @__PURE__ */ s.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": L.sourceId,
            style: { height: L.height - le - 100, "--hmi-settings-origin-y": `${le}px` },
            children: /* @__PURE__ */ s.jsx(ee, { snapshot: d, store: u, onFeedback: m })
          }
        ) : /* @__PURE__ */ s.jsx($1, { page: H, snapshot: d, store: u, onFeedback: m })
      },
      j.key + "/" + x
    )
  ] }) });
}
const ul = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], O2 = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], ko = /* @__PURE__ */ new WeakMap(), ol = (c, r, o, u) => ({ left: c, top: r - 88, width: o, height: u }), Lo = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function Xo({ name: c, colored: r = !1, className: o = "", style: u }) {
  const d = `${Go}${c}.svg`;
  return r ? /* @__PURE__ */ s.jsx("img", { src: d, alt: "", draggable: "false", className: `hmi-music-icon ${o}`, style: u }) : /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${o}`, style: { maskImage: `url(${d})`, WebkitMaskImage: `url(${d})`, ...u } });
}
function s0({ track: c, size: r = 180 }) {
  const o = r / c.artworkSize, [u, d, m, p] = c.artworkRect;
  return /* @__PURE__ */ s.jsx(Oe, { src: c.image, designWidth: r, alt: "", draggable: "false", style: { left: u * o, top: d * o, width: m * o, height: p * o } });
}
function Xl({ name: c, label: r, x: o, y: u = 884, size: d = 48, iconSize: m = d, active: p, onClick: v, className: g = "", dialog: y, colored: j = !1 }) {
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: ol(o, u, d, d),
      "aria-label": r,
      "aria-pressed": p,
      "aria-haspopup": y ? "dialog" : void 0,
      "aria-controls": y,
      onClick: v,
      children: /* @__PURE__ */ s.jsx(Xo, { name: c, colored: j, style: { width: m, height: m } })
    }
  );
}
function _2({ snapshot: c, store: r, onClose: o, onFeedback: u, onOpenImmersive: d, splitLibrary: m = !1 }) {
  const p = xi.useId(), { session: v, values: g } = c, y = Math.max(0, Math.min(sa.length - 1, v.trackIndex)), j = sa[y], x = ul.some((M) => M.key === v.musicTab) ? v.musicTab : "recommend", k = Math.max(0, Math.min(299, v.musicProgress ?? 103)), z = k <= 103 ? k / 103 * 180 : 180 + (k - 103) / 196 * 340, X = _.useRef(null), K = _.useRef(null), Z = _.useRef(null), [H, L] = _.useState(0), ee = (M) => u == null ? void 0 : u(M);
  _.useLayoutEffect(() => {
    const M = X.current;
    M.scrollTop = ko.get(r) || 0;
    const U = M.scrollHeight - M.clientHeight;
    return L(U > 0 ? M.scrollTop / U : 0), () => ko.set(r, M.scrollTop);
  }, [r]);
  const le = (M) => {
    r.selectMusicTrack(M), ee(M === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${sa[M].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, J = () => {
    r.setSession("playing", !v.playing), ee("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, he = (M) => {
    r.setSession("musicTab", M), M !== "recommend" && ee(`已选择「${ul.find((U) => U.key === M).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, P = (M) => {
    const U = ul.findIndex((oe) => oe.key === x), F = M.key === "Home" ? 0 : M.key === "End" ? ul.length - 1 : M.key === "ArrowRight" ? (U + 1) % ul.length : M.key === "ArrowLeft" ? (U + ul.length - 1) % ul.length : -1;
    F < 0 || (M.preventDefault(), he(ul[F].key), K.current.querySelectorAll('[role="tab"]')[F].focus({ preventScroll: !0 }));
  }, C = (M) => {
    M.target.closest("input") || (M.key === "ArrowUp" || M.key === "ArrowDown" ? (M.preventDefault(), r.set("mediaVolume", g.mediaVolume + (M.key === "ArrowUp" ? 1 : -1)), ee(`媒体音量：${r.getSnapshot().values.mediaVolume}`)) : M.target === M.currentTarget && M.key === " " && (M.preventDefault(), J()));
  }, W = (M) => {
    const U = M.currentTarget, F = U.scrollHeight - U.clientHeight;
    ko.set(r, U.scrollTop), L(F > 0 ? U.scrollTop / F : 0);
  }, q = (M) => {
    if (!Z.current) return;
    const U = X.current, F = U.getBoundingClientRect().height / U.clientHeight, oe = U.clientHeight - 120, Se = Math.max(0, Math.min(1, Z.current.fraction + (M.clientY - Z.current.y) / F / oe));
    U.scrollTop = Se * (U.scrollHeight - U.clientHeight);
  };
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (M) => {
    M.key === "Escape" && o && (M.preventDefault(), M.stopPropagation(), o());
  }, children: [
    /* @__PURE__ */ s.jsxs("button", { hidden: m, type: "button", className: "hmi-music-source", style: ol(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => ee("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ s.jsx(ur, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ s.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ s.jsx(Xo, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    d && !m && /* @__PURE__ */ s.jsx(
      Xl,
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
    /* @__PURE__ */ s.jsxs("div", { hidden: m, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${v.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: C, children: [
      /* @__PURE__ */ s.jsx("div", { className: "hmi-music-current-cover", style: ol(140, 206, 360, 360), children: /* @__PURE__ */ s.jsx(s0, { track: j, size: 360 }) }),
      /* @__PURE__ */ s.jsxs("div", { className: `hmi-music-current-title${j.vip ? " has-vip" : ""}`, style: ol(j.vip ? 108 : 60, 606, j.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ s.jsx("h1", { title: j.title.replace(`
`, " "), children: j.title.replace(`
`, " ") }),
        j.vip && /* @__PURE__ */ s.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "hmi-music-artist", style: ol(170, 662, 300, 36), children: j.artist || "已选择歌单" }),
      /* @__PURE__ */ s.jsx(Xl, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => ee("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ s.jsx(Xl, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!v.musicAccompaniment, onClick: () => {
        r.setSession("musicAccompaniment", !v.musicAccompaniment), ee("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-music-progress", style: ol(60, 798, 520, 8), children: [
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-progress-fill", style: { width: z } }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, z - 8) } }),
        /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: k, "aria-label": "播放进度预览", "aria-valuetext": Lo(k), onChange: (M) => r.setSession("musicProgress", Number(M.target.value)), onPointerUp: () => ee("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-music-time", style: ol(60, 814, 55, 30), children: Lo(k) }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-music-time hmi-music-duration", style: ol(525, 814, 55, 30), children: j.durationSeconds === null ? "--:--" : Lo(j.durationSeconds) }),
      /* @__PURE__ */ s.jsx(
        Xl,
        {
          name: v.musicLiked ? "like-filled" : "like",
          label: v.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!v.musicLiked,
          onClick: () => {
            r.setSession("musicLiked", !v.musicLiked), ee(v.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ s.jsx(Xl, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => le((y + sa.length - 1) % sa.length) }),
      /* @__PURE__ */ s.jsx(Xl, { name: v.playing ? "pause" : "play", label: v.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!v.playing, onClick: J }),
      /* @__PURE__ */ s.jsx(Xl, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => le((y + 1) % sa.length) }),
      /* @__PURE__ */ s.jsx(Xl, { name: "loop", label: "循环播放", x: 532, active: !!v.musicLoop, onClick: () => {
        r.setSession("musicLoop", !v.musicLoop), ee(v.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: K, onKeyDown: P, children: ul.map((M) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        id: `${p}-tab-${M.key}`,
        role: "tab",
        "aria-selected": x === M.key,
        "aria-controls": p,
        tabIndex: x === M.key ? 0 : -1,
        style: ol(M.x, 115, M.width, 49),
        onClick: () => he(M.key),
        children: M.label
      },
      M.key
    )) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-music-scroll", id: p, role: "tabpanel", "aria-labelledby": `${p}-tab-${x}`, ref: X, tabIndex: 0, onScroll: W, children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-music-scroll-content", children: [
      O2.map((M) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${M.className}`, style: { left: M.x }, onClick: () => ee(`「${M.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ s.jsx("strong", { children: M.name }),
        /* @__PURE__ */ s.jsx("span", { children: M.description }),
        M.play && /* @__PURE__ */ s.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ s.jsx(Xo, { name: "card-play" }) })
      ] }, M.name)),
      /* @__PURE__ */ s.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ s.jsx("div", { className: "hmi-music-playlists", children: sa.slice(1).map((M) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${M.title.replace(`
`, " ")}`, "aria-pressed": y === M.id, onClick: () => le(M.id), children: [
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ s.jsx(s0, { track: M }) }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-playlist-title", children: M.title })
      ] }, M.id)) })
    ] }) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + H * 652 }, onPointerDown: (M) => {
      Z.current = { y: M.clientY, fraction: H }, M.currentTarget.setPointerCapture(M.pointerId), M.preventDefault();
    }, onPointerMove: q, onPointerUp: () => {
      Z.current = null;
    }, onPointerCancel: () => {
      Z.current = null;
    } })
  ] });
}
const U2 = xi.memo(_2), gi = "/hmi-assets/apps-20261112/music/immersive/", Cn = [0, 2.5, 6.5], q2 = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], n0 = (c) => c >= Cn[2] ? 2 : c >= Cn[1] ? 1 : 0;
function Sn({ src: c }) {
  return /* @__PURE__ */ s.jsx("img", { src: c, alt: "", draggable: "false" });
}
function H2({ liked: c, onToggleFavorite: r, onClose: o }) {
  const u = _.useRef(null), d = _.useRef(null), m = _.useRef(null), p = _.useRef(), [v, g] = _.useState(!0), [y, j] = _.useState(!0), [x, k] = _.useState(0);
  function z(L = y) {
    window.clearTimeout(p.current), g(!0), L && (p.current = window.setTimeout(() => g(!1), 2e3));
  }
  _.useLayoutEffect(() => {
    d.current.focus({ preventScroll: !0 });
  }, []), _.useEffect(() => {
    const L = u.current;
    return L.paused && L.play().catch(() => j(!1)), () => {
      window.clearTimeout(p.current), L.pause();
    };
  }, []);
  function X() {
    const L = u.current;
    L.paused ? L.play().catch(() => j(!1)) : L.pause();
  }
  function K(L) {
    const ee = u.current;
    if (!ee.readyState) return;
    const le = (n0(ee.currentTime) + L + Cn.length) % Cn.length;
    ee.currentTime = Cn[le], k(le), z();
  }
  function Z(L) {
    if (L.stopPropagation(), L.key === "Escape") {
      L.preventDefault(), o();
      return;
    }
    z(), L.key === "Tab" && (L.shiftKey && L.target === d.current ? (L.preventDefault(), m.current.focus()) : !L.shiftKey && L.target === m.current && (L.preventDefault(), d.current.focus()));
  }
  const H = hs(gi + "lyric-poster.webp");
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${H}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": v,
      onPointerMove: () => z(),
      onPointerDown: () => z(),
      onFocus: () => z(),
      onKeyDown: Z,
      children: [
        /* @__PURE__ */ s.jsx(
          "video",
          {
            ref: u,
            className: "hmi-immersive-motion",
            src: gi + "lyric-motion.mp4?v=smooth-light",
            poster: H,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (L) => k(n0(L.currentTarget.currentTime)),
            onPlaying: () => {
              j(!0), z(!0);
            },
            onPause: () => {
              j(!1), z(!1);
            }
          }
        ),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-immersive-lyric-text", children: q2[x] }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ s.jsx("button", { ref: d, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: o, children: /* @__PURE__ */ s.jsx(Sn, { src: gi + "close.svg" }) }),
          /* @__PURE__ */ s.jsx(Oe, { className: "hmi-immersive-cover", src: gi + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ s.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ s.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ s.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: r, children: /* @__PURE__ */ s.jsx(Sn, { src: Go + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-label": y ? "暂停" : "播放", onClick: X, children: /* @__PURE__ */ s.jsx(Sn, { src: y ? gi + "pause.svg" : Go + "play.svg" }) }),
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => K(-1), children: /* @__PURE__ */ s.jsx(Sn, { src: gi + "previous.svg" }) }),
            /* @__PURE__ */ s.jsx("button", { ref: m, type: "button", "aria-label": "下一句歌词", onClick: () => K(1), children: /* @__PURE__ */ s.jsx(Sn, { src: gi + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const Po = "/hmi-assets/apps-20261112/weather/", yt = (c, r, o, u) => ({ position: "absolute", left: c, top: r, width: o, height: u }), G2 = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], Y2 = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], Q2 = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function c0() {
  return /* @__PURE__ */ s.jsx(
    Oe,
    {
      className: "hmi-weather-background",
      src: nr[0][0],
      candidates: nr,
      sizes: D0,
      alt: "",
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function ze({ x: c, y: r, width: o, size: u = 28, line: d = 42, weight: m = 400, dim: p = !1, center: v = !1, children: g, style: y }) {
  return /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-text", style: { ...yt(c, r, o, d), fontSize: u, lineHeight: `${d}px`, fontWeight: m, color: p ? "rgb(255 255 255 / .6)" : void 0, textAlign: v ? "center" : "left", ...y }, children: g });
}
function Ft({ name: c, x: r, y: o, size: u = 48, dim: d = !1 }) {
  return /* @__PURE__ */ s.jsx("img", { className: "hmi-weather-image", src: `${Po}${c}.svg`, alt: "", draggable: "false", style: { ...yt(r, o, u, u), opacity: d ? 0.6 : 1 } });
}
function r0({ name: c, x: r, y: o }) {
  return /* @__PURE__ */ s.jsx(Oe, { className: "hmi-weather-image", src: `${Po}${c}.png`, alt: "", draggable: "false", style: yt(r, o, 74, 74) });
}
function Ro({ y: c, height: r, icon: o, title: u, divider: d = !0 }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-panel", style: yt(40, c, 1840, r) }),
    /* @__PURE__ */ s.jsx(Ft, { name: o, x: 72, y: c + 16, dim: !0 }),
    /* @__PURE__ */ s.jsx(ze, { x: 128, y: c + 19, width: 240, dim: !0, children: u }),
    d && /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-divider", style: yt(41, c + 79, 1838, 1) })
  ] });
}
function V2({ onClose: c, onFeedback: r }) {
  const [o, u] = _.useState(!1), d = (m) => r == null ? void 0 : r(m);
  return /* @__PURE__ */ s.jsxs(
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
        /* @__PURE__ */ s.jsx(c0, {}),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-scroll", onScroll: (m) => u(m.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ s.jsx(c0, {}),
          /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-location", style: yt(40, 103, 218, 66), onClick: () => d("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ s.jsx(Ft, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ s.jsx(ze, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ s.jsx(Ft, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-button", style: yt(318, 112, 120, 48), onClick: () => d("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ s.jsx(Ft, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ s.jsx(ze, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-button", style: yt(1641, 112, 239, 48), onClick: () => d("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ s.jsx(Ft, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ s.jsx(ze, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ s.jsx(ze, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ s.jsx("button", { className: "hmi-weather-alert", style: yt(369, 266, 140, 38), onClick: () => d("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ s.jsx(ze, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ s.jsx(ze, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ s.jsx(ze, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ s.jsx(ze, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: yt(875, 273, 123, 38), children: /* @__PURE__ */ s.jsx(ze, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ s.jsx(Ft, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ s.jsx(ze, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-aqi", style: yt(938, 361, 60, 38), children: /* @__PURE__ */ s.jsx(ze, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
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
          [1038, 1479].map((m) => /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-divider", style: yt(m, 268, 1, 136) }, m)),
          /* @__PURE__ */ s.jsx(Ro, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-chart", style: yt(40, 870, 1840, 160), children: /* @__PURE__ */ s.jsx("img", { src: `${Po}temperature-curve.svg`, alt: "", draggable: "false", style: yt(120, 8, 1733, 80) }) }),
          G2.map(([m, p, v, g, y, j]) => /* @__PURE__ */ s.jsxs(xi.Fragment, { children: [
            /* @__PURE__ */ s.jsx(ze, { x: g, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ s.jsx(r0, { name: p, x: g + 23, y: 692 }),
            /* @__PURE__ */ s.jsx(ze, { x: g, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-chart-point", style: yt(g + 54, y, 12, 12) }),
            /* @__PURE__ */ s.jsxs(ze, { x: g, y: j, width: 120, size: 32, line: 48, center: !0, children: [
              v,
              "°"
            ] })
          ] }, m)),
          /* @__PURE__ */ s.jsx(Ro, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          Y2.map(([m, p, v, g], y) => /* @__PURE__ */ s.jsxs("div", { className: `hmi-weather-day${y === 0 ? " is-past" : ""}`, style: yt(100 + y * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: p }),
            /* @__PURE__ */ s.jsx(r0, { name: v, x: 23, y: 160 }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: g }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-temperature-track", style: yt(54, 368, 12, 108), children: /* @__PURE__ */ s.jsx("span", {}) }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-aqi", style: yt(30, 550, 60, 38), children: /* @__PURE__ */ s.jsx(ze, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, p)),
          /* @__PURE__ */ s.jsx(Ro, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          Q2.map(([m, p, v], g) => /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-index", style: yt(80 + g * 360, 1966, 320, 148), onClick: () => d(`${v}原稿示例：${p}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ s.jsx(Ft, { name: m, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ s.jsx(ze, { x: 112, y: 33, width: 196, weight: 600, children: p }),
            /* @__PURE__ */ s.jsx(ze, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: v })
          ] }, m))
        ] }) })
      ]
    }
  );
}
const Dn = "/hmi-assets/apps-20261112/surround/", u0 = /* @__PURE__ */ new WeakMap();
function os({ name: c, selected: r = !1, className: o = "" }) {
  return /* @__PURE__ */ s.jsx("img", { className: `hmi-surround-icon ${o}`, src: `${Dn}${c}${r ? "-selected" : ""}.svg`, alt: "", draggable: "false" });
}
function o0({ value: c, onChange: r, kind: o, label: u }) {
  const d = o === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ s.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${o}`, role: "group", "aria-label": u, children: ["front", "rear"].map((m, p) => /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": d[p], "aria-pressed": c === m, onClick: () => r(m), children: /* @__PURE__ */ s.jsx(os, { name: `${o}-${m}`, selected: c === m }) }, m)) });
}
function X2({ scene: c, vehicleSnapshot: r, onClose: o, onOverhead: u, onFeedback: d }) {
  const [m, p] = _.useState(() => u0.get(c) || { camera: "front", wheel: "rear" }), v = (y, j) => {
    p((x) => {
      const k = { ...x, [y]: j };
      return c && typeof c == "object" && u0.set(c, k), k;
    }), y === "camera" ? d == null || d(j === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : d == null || d(j === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, g = (y) => {
    y.key === "Escape" && o && (y.preventDefault(), y.stopPropagation(), o());
  };
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (c == null ? void 0 : c.id) || (r == null ? void 0 : r.id),
      onKeyDown: g,
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ s.jsx(Oe, { className: "hmi-surround-ground", src: `${Dn}ground.png`, designWidth: 610, alt: "", draggable: "false", fetchPriority: "high" }) }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ s.jsx(Oe, { className: "hmi-surround-front-image", src: `${Dn}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ s.jsx(Oe, { className: "hmi-surround-wheel-left-image", src: `${Dn}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ s.jsx(Oe, { className: "hmi-surround-wheel-right-image", src: `${Dn}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => d == null ? void 0 : d("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ s.jsx(os, { name: "mirror" }) }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => d == null ? void 0 : d("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ s.jsx(os, { name: "settings" }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: u, children: [
            /* @__PURE__ */ s.jsx(os, { name: "top-view" }),
            /* @__PURE__ */ s.jsx(os, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => d == null ? void 0 : d("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ s.jsx(os, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ s.jsx(o0, { kind: "camera", label: "摄像头方向", value: m.camera, onChange: (y) => v("camera", y) }),
        /* @__PURE__ */ s.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ s.jsx(o0, { kind: "wheel", label: "近轮视角", value: m.wheel, onChange: (y) => v("wheel", y) })
      ]
    }
  );
}
const Z2 = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function $2({ open: c, snapshot: r, store: o, onClose: u }) {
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
    if (p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), u()), p.key !== "Tab") return;
    const v = [...d.current.querySelectorAll("input")], g = v.indexOf(document.activeElement);
    p.shiftKey && g === 0 ? (p.preventDefault(), v[v.length - 1].focus()) : !p.shiftKey && g === v.length - 1 && (p.preventDefault(), v[0].focus());
  };
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (p) => {
    p.target === p.currentTarget && u();
  }, children: /* @__PURE__ */ s.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: d, onKeyDown: m, children: Z2.map(([p, v, g], y) => {
    const j = p === "mediaVolume" && r.session.muted ? 0 : r.values[p];
    return /* @__PURE__ */ s.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + y * 112 }, children: [
      /* @__PURE__ */ s.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * j / 100 } }),
      /* @__PURE__ */ s.jsx("img", { className: j < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-volume-channel-label", style: { color: j < 20 ? "#fff" : "#000" }, children: v }),
      /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", children: j }),
      /* @__PURE__ */ s.jsx("input", { type: "range", "aria-label": `${v}音量`, min: "0", max: "100", step: "1", value: j, onChange: (x) => o.set(p, Number(x.target.value)) })
    ] }, p);
  }) }) });
}
const f0 = (c) => JSON.parse(JSON.stringify(c));
function Bn(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(Bn), Object.freeze(c)), c;
}
const Zl = Bn({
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
  ...J1
}), An = Bn({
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
Bn(Object.fromEntries(
  Object.entries(Zl).map(([c, r]) => [c, r.default])
));
const Zo = ["frontLeft", "frontRight", "rearLeft", "rearRight"], Oo = (c, r) => Math.abs(c - r) < 1e-4;
function d0(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function K2(c, r) {
  return r.reduce((o, u) => o == null ? void 0 : o[u], c);
}
function J2(c, r) {
  return c.reduceRight((o, u) => ({ [u]: o }), r);
}
function F2(c, r = 0.1) {
  const o = Zo.map((u) => c[u]);
  return o.every((u) => Oo(u, 0)) ? "closed" : o.every((u) => Oo(u, 1)) ? "open" : o.every((u) => Oo(u, r)) ? "vent" : "mixed";
}
function cs(c, r, o = Zl) {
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
function W2({ scene: c, initialValues: r = {}, initialSession: o = {}, initialNavigation: u = {}, ventPosition: d = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(d) || d <= 0 || d >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const m = Object.fromEntries(Object.entries(Zl).filter(([, C]) => !C.scene).map(([C, W]) => [C, W.default]));
  for (const [C, W] of Object.entries(r)) {
    const q = cs(C, W);
    if (Zl[C].scene)
      throw new TypeError(`Initialize ${C} through VehicleScene.initialState`);
    m[C] = q;
  }
  const p = Object.fromEntries(Object.entries(An).map(([C, W]) => [C, W.default]));
  for (const [C, W] of Object.entries(o)) p[C] = cs(C, W, An);
  const v = Zl.mediaVolume;
  let g = v ? m.mediaVolume > v.min ? m.mediaVolume : v.default : null;
  v && m.mediaVolume <= v.min && (p.muted = !0);
  const y = new Map(bi.map((C) => [C.key, C])), j = {
    category: y.has(u.category) ? u.category : "quick",
    subpages: Object.fromEntries(bi.map((C) => {
      var q;
      const W = (q = u.subpages) == null ? void 0 : q[C.key];
      return [C.key, C.tabs.some((M) => M.key === W) ? W : C.tabs[0].key];
    }))
  }, x = /* @__PURE__ */ new Map();
  function k(C, W) {
    const q = y.get(C);
    if (!q) throw new RangeError(`Unknown settings category: ${C}`);
    const M = W ?? j.subpages[C];
    if (!q.tabs.some((U) => U.key === M)) throw new RangeError(`Unknown ${C} settings tab: ${M}`);
    return `${C}/${M}`;
  }
  const z = /* @__PURE__ */ new Set();
  let X = !1, K = c.getSnapshot(), Z, H;
  function L() {
    if (X) return;
    const C = JSON.stringify([m, p, j, K.id, K.state]);
    if (C === Z) return;
    Z = C;
    const W = f0(K.state), q = { ...m };
    for (const [M, U] of Object.entries(Zl)) {
      const F = d0(U);
      if (!F) continue;
      const oe = K2(W, F.path);
      q[M] = cs(M, U.type === "range" ? Number((oe * F.scale).toFixed(6)) : oe);
    }
    H = Bn({
      values: q,
      vehicle: W,
      windowMode: F2(W.windows, d),
      sceneId: K.id,
      session: { ...p },
      navigation: f0(j)
    });
    for (const M of z) M(H);
  }
  L();
  const ee = c.subscribe((C) => {
    K = C, L();
  });
  function le(C, W) {
    if (X) return H;
    const q = cs(C, W), M = Zl[C];
    if (M.scene) {
      const U = d0(M), F = J2(U.path, M.type === "range" ? q / U.scale : q);
      C === "sunroof" && (F.sunroofVent = !1), c.setState(F);
    } else
      m[C] = q, C === "mediaVolume" && (q > v.min ? (g = q, p.muted = !1) : p.muted = !0), L();
    return H;
  }
  function J(C, W) {
    if (X) return H;
    if (!Zo.includes(C)) throw new RangeError(`Unknown vehicle window: ${C}`);
    if (!Number.isFinite(W)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [C]: Math.max(0, Math.min(1, W)) } }), H;
  }
  function he(C) {
    if (X) return H;
    const W = { "windows.open": 1, "windows.close": 0, "windows.vent": d };
    if (Object.prototype.hasOwnProperty.call(W, C))
      c.setState({ windows: Object.fromEntries(Zo.map((q) => [q, W[C]])) });
    else if (C === "lock" || C === "unlock")
      c.setState({ locked: C === "lock" });
    else if (C === "trunk.open" || C === "trunk.close")
      c.setState({ doors: { trunk: C === "trunk.open" ? 1 : 0 } });
    else if (C === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${C}`);
    return H;
  }
  function P(C, W) {
    if (X) return H;
    const q = cs(C, W, An);
    return C === "muted" && v && (q && m.mediaVolume > v.min && (g = m.mediaVolume), !q && m.mediaVolume <= v.min && (m.mediaVolume = g)), p[C] = q, L(), H;
  }
  return {
    getSnapshot: () => H,
    subscribe(C) {
      return X ? () => {
      } : (z.add(C), C(H), () => z.delete(C));
    },
    set: le,
    setSession: P,
    selectMusicTrack(C) {
      return X || (p.trackIndex = cs("trackIndex", C, An), p.musicProgress = p.trackIndex === 0 ? An.musicProgress.default : 0, L()), H;
    },
    toggleMute() {
      return P("muted", !p.muted);
    },
    navigate(C, W) {
      if (X) return H;
      const q = k(C, W).slice(C.length + 1);
      return j.category = C, j.subpages[C] = q, L(), H;
    },
    getScroll(C, W) {
      return x.get(k(C, W)) ?? 0;
    },
    setScroll(C, W, q) {
      if (!X) {
        if (!Number.isFinite(q)) throw new TypeError("Settings scroll position requires a finite number");
        x.set(k(C, W), Math.max(0, q));
      }
    },
    toggle(C) {
      var W;
      if (X) return H;
      if (((W = Zl[C]) == null ? void 0 : W.type) !== "boolean") throw new TypeError(`${C} is not a toggle`);
      return le(C, !H.values[C]);
    },
    setWindow: J,
    command: he,
    dispose() {
      X || (X = !0, ee(), z.clear());
    }
  };
}
const q0 = (c) => `/hmi-assets/bitmaps/${c}.png`, H0 = "/hmi-assets/bitmaps/purple-vehicle-preview", I2 = "/hmi-assets/bitmaps/approved-vehicle-home";
function _o({ source: c = H0, fallbackSource: r = q0("purple-vehicle-reference"), fetchPriority: o = "low", ...u }) {
  const [d, m] = _.useState(0);
  return /* @__PURE__ */ s.jsxs("picture", { children: [
    d === 0 && /* @__PURE__ */ s.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ s.jsx(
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
const ir = (c) => `/hmi-assets/icons/${c}.svg`, jn = ["single", "dual", "triple", "map"], tr = g1, m0 = new Set(bi.map((c) => c.key)), P2 = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], ey = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", Da = xi.memo(function({ active: r, children: o }) {
  const u = _.useRef(!1);
  return r && (u.current = !0), u.current ? o : null;
}, (c, r) => !c.active && !r.active), ty = xi.memo(H1);
function ay({ weights: c }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const ly = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function iy({ scene: c, snapshot: r, opacity: o, active: u, onFeedback: d }) {
  const m = r.state, p = (v, g) => {
    const y = m.doors[v] ? 0 : 1;
    if (y && m.locked) {
      d("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [v]: y } }), d(`${g}状态：${y ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-vehicle-controls", inert: !u, style: { opacity: o }, children: [
    ly.map(([v, g, y, j]) => /* @__PURE__ */ s.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: y, top: j },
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
        children: m.locked ? /* @__PURE__ */ s.jsx("img", { src: ir("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ s.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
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
        children: /* @__PURE__ */ s.jsx("img", { src: ir("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ s.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!m.doors.trunk, onClick: () => p("trunk", "后备门"), children: /* @__PURE__ */ s.jsx("img", { src: ir("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function Uo(c, r = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: r, visibility: r <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function sy() {
  const c = new URLSearchParams(location.search), r = c.get("app") === "music" ? "music" : Object.prototype.hasOwnProperty.call(qt, c.get("mode")) ? c.get("mode") : "triple", o = c.has("capture"), [u, d] = _.useState(r), [m, p] = _.useState(() => ({ ...qt[r], mode: r, settled: !0 })), [v, g] = _.useState(1), [y, j] = _.useState(() => window.devicePixelRatio || 1), [x, k] = _.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [z] = _.useState(() => new Ph({ initialState: { locked: !1 } })), [X, K] = _.useState(() => z.getSnapshot()), [Z] = _.useState(() => new Ph({ initialState: { locked: !1 } })), [H] = _.useState(() => W2({ scene: Z, initialNavigation: {
    category: c.get("settings"),
    subpages: { [c.get("settings")]: c.get("tab") }
  } })), L = _.useSyncExternalStore(H.subscribe, H.getSnapshot), { playing: ee, temperature: le, trackIndex: J, muted: he } = L.session, P = L.navigation.category, C = L.values.systemTheme === "light" ? "light" : "dark", W = C === "light" ? "/hmi-assets/bitmaps/map-light.webp" : q0("map"), [q, M] = _.useState(m0.has(c.get("settings")) && !tr.includes(c.get("app"))), [U, F] = _.useState(c.get("app") !== "music" && tr.includes(c.get("app")) ? c.get("app") : null), [oe, Se] = _.useState(c.get("volume") === "1"), [R, I] = _.useState(!1), ce = _.useRef(null), Ae = _.useCallback((b) => {
    ce.current = b.currentTarget, I(!0);
  }, []), ge = _.useCallback(() => {
    I(!1), requestAnimationFrame(() => {
      var b;
      return (b = ce.current) == null ? void 0 : b.focus({ preventScroll: !0 });
    });
  }, []), A = _.useRef(location.href), Q = _.useRef(null), ae = _.useRef(null), te = _.useRef(null), pe = _.useRef(null), ve = _.useRef(null), Te = _.useRef(null), st = _.useRef(null), Ne = U || (q ? "settings" : u === "music" ? "music" : "home"), hl = _.useRef(Ne);
  _.useLayoutEffect(() => {
    const b = hl.current;
    if (b === Ne) return;
    let E = "dock";
    b === "climate" && Ne === "seat" ? E = "next-tab" : b === "seat" && Ne === "climate" ? E = "previous-tab" : b !== "home" && Ne !== "home" && (E = "peer"), st.current.dataset.navigation = E, hl.current = Ne;
  }, [Ne]);
  const Lt = _.useRef(null), Jl = _.useRef(null), ga = _.useRef(null), mt = _.useRef(null), Gt = _.useRef(null), Ra = _.useRef(!1), [xt, kn] = _.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), We = xt.progress > 1e-3 || xt.target === 1 || xt.dragging, Si = We || Ne === "apps" || Ne === "weather", bs = Ne === "home" && u === "single", Oa = _.useCallback((b) => {
    var $, ie;
    b && !(($ = Lt.current) != null && $.getSnapshot().progress) && (ga.current = document.activeElement), (ie = Lt.current) == null || ie.setOpen(b);
    const E = new URL(location.href);
    b ? E.searchParams.set("panel", "control") : E.searchParams.delete("panel"), history.replaceState(null, "", E);
  }, []), _a = _.useCallback(() => Oa(!1), [Oa]);
  _.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), E = r1({ initialOpen: c.get("panel") === "control", reducedMotion: b.matches, onFrame: kn });
    Lt.current = E;
    const $ = () => E.setReducedMotion(b.matches), ie = () => document.hidden ? E.pause() : E.resume();
    return b.addEventListener("change", $), document.addEventListener("visibilitychange", ie), () => {
      b.removeEventListener("change", $), document.removeEventListener("visibilitychange", ie), E.dispose();
    };
  }, []), _.useEffect(() => {
    var b, E, $;
    if (xt.settled) {
      if (xt.progress === 1)
        ga.current || (ga.current = document.querySelector(".hmi-control-center-trigger")), (b = Jl.current) == null || b.focus({ preventScroll: !0 });
      else if (ga.current || (E = Jl.current) != null && E.contains(document.activeElement)) {
        const ie = ga.current;
        ga.current = null, ($ = ie != null && ie.isConnected && ie.tabIndex >= 0 && !ie.closest("[hidden],[inert]") ? ie : document.querySelector(".hmi-control-center-trigger")) == null || $.focus({ preventScroll: !0 });
      }
    }
  }, [xt.settled, xt.progress]);
  const [tt, Ln] = _.useState(!1), [pl, Ai] = _.useState(null), [gl, Rn] = _.useState(!1), [xs, Ss] = _.useState(0), [or, yl] = _.useState("正在加载 3D 车模…"), St = o && c.has("preview") && window.parent !== window, Yt = _.useRef(null), [Tt, fr] = _.useState(!St), Ua = gl && !pl && X.status === "connected";
  _.useEffect(() => {
    if (pl !== "load" || !tt) return;
    const b = () => Ss((E) => E + 1);
    return window.addEventListener("online", b, { once: !0 }), () => window.removeEventListener("online", b);
  }, [pl, tt]), _.useLayoutEffect(() => {
    var re;
    if (!St) return;
    const b = window.location.origin, E = ({ origin: Re, source: rt, data: _t }) => {
      Re !== b || rt !== window.parent || _t === "hmi:activate-vehicle" && fr(!0);
    };
    window.addEventListener("message", E), window.parent.postMessage("hmi:runtime-ready", b);
    const $ = (re = Te.current) == null ? void 0 : re.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let ie = !1;
    const de = () => {
      ie || (ie = !0, window.parent.postMessage("hmi:interface-ready", b));
    };
    Yt.current = de;
    const me = window.setTimeout(de, 1200);
    return !$ || $.complete && $.naturalWidth ? de() : $.addEventListener("load", de, { once: !0 }), () => {
      window.clearTimeout(me), $ == null || $.removeEventListener("load", de), window.removeEventListener("message", E), Yt.current = null;
    };
  }, [St]), _.useEffect(() => {
    Tt && !q && !U && m.panes.vehicle.opacity > 0.01 ? Ln(!0) : tt && !gl && (window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), Ln(!1), Ss((E) => E + 1));
  }, [Tt, q, U, m.panes.vehicle.opacity, tt, gl]), _.useEffect(() => {
    if (!tt) return;
    const b = new AbortController();
    let E;
    const $ = ve.current;
    Ai(null), Rn(!1), yl("正在加载 3D 车模…");
    const ie = () => {
      b.signal.aborted || Ai((me) => me || "context");
    };
    $.addEventListener("webglcontextlost", ie);
    async function de() {
      const me = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, { createVehicleRenderer: re } = await import(
        /* @vite-ignore */
        me
      );
      if (b.signal.aborted) return;
      const Re = await re({
        createAccessMotion: M1,
        canvas: $,
        signal: b.signal,
        onLoadStatus: (rt) => {
          b.signal.aborted || yl(rt);
        },
        onFirstFrame: () => {
          var rt;
          b.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), Rn(!0), (rt = Yt.current) == null || rt.call(Yt));
        },
        invalidate: () => {
          var rt;
          return (rt = te.current) == null ? void 0 : rt.invalidate();
        }
      });
      if (b.signal.aborted) {
        Re.dispose();
        return;
      }
      E = z.connect(Re);
    }
    return de().catch((me) => {
      b.signal.aborted || (console.error("HMI vehicle", me), window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), Ai(me.code === "vehicle-gpu-unavailable" ? "unavailable" : "load"));
    }), () => {
      b.abort(), $.removeEventListener("webglcontextlost", ie), E == null || E();
    };
  }, [tt, xs, z]), _.useLayoutEffect(() => {
    const b = m.panes.vehicle, E = b.opacity > 0 && b.x < 1920 && b.x + b.width > 0, $ = () => z.updateFrame({ ...m, theme: C, present: E && !q && !U && !document.hidden, display: { scale: v, pixelRatio: window.devicePixelRatio || 1 } });
    return $(), document.addEventListener("visibilitychange", $), () => document.removeEventListener("visibilitychange", $);
  }, [m, v, z, q, U, C]);
  const Rt = _.useCallback((b) => k(b), []), Fl = _.useCallback(() => {
    M(!1);
    const b = new URL(location.href);
    b.searchParams.delete("settings"), b.searchParams.delete("tab"), history.replaceState(null, "", b);
  }, []), qa = _.useCallback(() => {
    const { category: b, subpages: E } = H.getSnapshot().navigation, $ = new URL(location.href);
    $.searchParams.delete("app"), $.searchParams.delete("volume"), $.searchParams.set("settings", b), E[b] !== "main" ? $.searchParams.set("tab", E[b]) : $.searchParams.delete("tab"), history.replaceState(null, "", $);
  }, [H]), ya = _.useCallback((b, E, $) => {
    const { navigation: ie, values: de } = H.getSnapshot();
    ps(yi(b, E ?? ie.subpages[b], de.systemTheme === "light", de.drivingMode), $);
  }, [H]), na = _.useCallback((b, E) => {
    ps(Co(b, H.getSnapshot().values.systemTheme === "light"), E);
  }, [H]);
  _.useEffect(() => {
    if (U !== "seat" && U !== "climate") return;
    const b = C === "light", E = U === "seat" ? "climate" : "seat";
    return w0(Co(U, b), Co(E, b));
  }, [U, C]);
  const ji = _.useCallback((b, E) => {
    b === "vehicle" ? ya(H.getSnapshot().navigation.category, void 0, E) : na(b, E);
  }, [H, ya, na]), va = _.useCallback((b = H.getSnapshot().navigation.category, E) => {
    _a(), I(!1), ae.current = document.activeElement, H.navigate(m0.has(b) ? b : "quick", E), ya(b, E, "high"), M(!0), F(null), Se(!1), qa(), k("设置更改会在本次会话中保留。");
  }, [H, qa, ya]), dr = _.useCallback((b, E) => {
    ya(b, E, "high"), H.navigate(b, E), qa();
  }, [H, qa, ya]), Wt = _.useCallback((b) => {
    var $, ie, de, me;
    if (!Object.prototype.hasOwnProperty.call(qt, b)) return;
    _a(), I(!1), (ie = ($ = document.activeElement) == null ? void 0 : $.closest) != null && ie.call($, ".hmi-settings, .hmi-fullscreen-app") && ((de = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || de.focus({ preventScroll: !0 })), M(!1), F(null), Se(!1), d(b), (me = te.current) == null || me.setMode(b);
    const E = new URL(location.href);
    E.searchParams.set("mode", b), E.searchParams.delete("settings"), E.searchParams.delete("tab"), E.searchParams.delete("app"), E.searchParams.delete("volume"), history.replaceState(null, "", E);
  }, []), Ha = _.useCallback(() => {
    var de, me, re;
    const b = new URLSearchParams(location.search);
    I(!1), (de = Lt.current) == null || de.setOpen(b.get("panel") === "control");
    const E = tr.includes(b.get("app")) ? b.get("app") : null;
    F(E === "music" ? null : E), Se(b.get("volume") === "1");
    const $ = bi.find((Re) => Re.key === b.get("settings"));
    if (M(!!$ && !E), $) {
      const Re = (me = $.tabs.find((rt) => rt.key === b.get("tab"))) == null ? void 0 : me.key;
      H.navigate($.key, Re);
    }
    const ie = E === "music" ? "music" : Object.prototype.hasOwnProperty.call(qt, b.get("mode")) ? b.get("mode") : "triple";
    d(ie), (re = te.current) == null || re.setMode(ie);
  }, [H]), ht = _.useCallback((b) => {
    var ie, de, me;
    if (!tr.includes(b)) return;
    na(b, "high");
    const E = (de = (ie = document.activeElement) == null ? void 0 : ie.closest) == null ? void 0 : de.call(ie, ".hmi-seat-tabs,.hmi-climate-tabs");
    _a(), I(!1);
    const $ = new URL(location.href);
    $.searchParams.has("app") || (A.current = location.href, Q.current = document.activeElement), $.searchParams.set("app", b), $.searchParams.delete("settings"), $.searchParams.delete("tab"), $.searchParams.delete("volume"), history.replaceState(null, "", $), b === "music" && (d("music"), (me = te.current) == null || me.setMode("music")), F(b === "music" ? null : b), M(!1), Se(!1), E && ["climate", "seat"].includes(b) && requestAnimationFrame(() => {
      var re;
      (re = document.getElementById(`hmi-${b}-tab`)) == null || re.focus({ preventScroll: !0 });
    }), k(b === "apps" ? "应用中心" : b === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : b === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : b === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : b === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, [na]), wi = _.useCallback(() => {
    const b = new URL(A.current);
    b.searchParams.delete("app"), b.searchParams.delete("volume"), history.replaceState(null, "", b), Ha(), requestAnimationFrame(() => {
      const E = Q.current, $ = E != null && E.isConnected && !E.closest("[hidden],[inert]") ? E : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      $ == null || $.focus({ preventScroll: !0 });
    });
  }, [Ha]), Ei = _.useCallback(() => {
    Se(!1);
    const b = new URL(location.href);
    b.searchParams.delete("volume"), history.replaceState(null, "", b);
  }, []), As = _.useCallback(() => {
    Se(!0);
    const b = new URL(location.href);
    b.searchParams.set("volume", "1"), history.replaceState(null, "", b);
  }, []);
  _.useEffect(() => (window.addEventListener("popstate", Ha), () => window.removeEventListener("popstate", Ha)), [Ha]), _.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), E = n1({ initialMode: r, reducedMotion: b.matches, onFrame(re) {
      var Re;
      re.settled && ((Re = z.frame) != null && Re.settled) && re.mode === z.frame.mode ? z.updateFrame({ ...z.frame, time: re.time, delta: re.delta }) : p(re);
    } });
    te.current = E, z.setInvalidator(E.invalidate);
    const $ = z.subscribe((re) => {
      var Re;
      K(re), (Re = E.invalidate) == null || Re.call(E);
    }), ie = () => E.setReducedMotion(b.matches), de = () => document.hidden ? E.pause() : E.resume();
    b.addEventListener("change", ie), document.addEventListener("visibilitychange", de);
    const me = (re) => {
      var rt;
      if (re.defaultPrevented) return;
      const Re = new URLSearchParams(location.search);
      if (Re.has("volume")) {
        re.key === "Escape" && (re.preventDefault(), Ei());
        return;
      }
      if (re.key === "Escape" && (((rt = Lt.current) == null ? void 0 : rt.getSnapshot().progress) > 0 || Re.has("panel"))) {
        re.preventDefault(), _a();
        return;
      }
      if (re.key === "Escape" && Re.has("app")) {
        re.preventDefault(), wi();
        return;
      }
      if (re.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        re.preventDefault(), Fl();
        const _t = ae.current, Sa = _t != null && _t.isConnected && !_t.closest(".hmi-settings, [hidden], [inert]") ? _t : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        Sa == null || Sa.focus({ preventScroll: !0 });
        return;
      }
      re.target instanceof Element && re.target.closest("input,textarea,select") || re.metaKey || re.ctrlKey || re.altKey || ["1", "2", "3", "4"].includes(re.key) && (re.preventDefault(), Wt(jn[Number(re.key) - 1]));
    };
    return window.addEventListener("keydown", me), window.hmi = {
      setMode: Wt,
      openSettings: va,
      closeSettings: Fl,
      openApp: ht,
      closeApp: wi,
      openVolume: As,
      closeVolume: Ei,
      openControlCenter: () => Oa(!0),
      closeControlCenter: _a,
      getSnapshot: () => ({ layout: E.getSnapshot(), vehicle: z.getSnapshot(), settings: H.getSnapshot() }),
      scene: z,
      settings: H,
      connectVehicleRenderer(re) {
        var _t;
        const Re = typeof re == "function" ? re({ canvas: ve.current, scene: z }) : re, rt = z.connect(Re);
        return E.setContinuous(!!Re), (_t = E.invalidate) == null || _t.call(E), () => {
          rt(), E.setContinuous(z.getSnapshot().status === "connected");
        };
      }
    }, () => {
      b.removeEventListener("change", ie), document.removeEventListener("visibilitychange", de), window.removeEventListener("keydown", me), $(), H.dispose(), Z.dispose(), E.dispose(), z.dispose(), delete window.hmi;
    };
  }, []), _.useLayoutEffect(() => {
    const b = pe.current, E = (ie, de) => {
      var me, re;
      g(Math.max(0.05, Math.min(ie / 1920, de / 1080))), (re = (me = te.current) == null ? void 0 : me.invalidate) == null || re.call(me);
    };
    E(b.clientWidth, b.clientHeight);
    const $ = new ResizeObserver(([{ contentRect: ie }]) => {
      E(ie.width, ie.height);
    });
    return $.observe(b), () => $.disconnect();
  }, []), _.useEffect(() => {
    const b = window.matchMedia(`(resolution: ${y}dppx)`), E = () => j(window.devicePixelRatio || 1);
    return b.addEventListener("change", E), window.addEventListener("resize", E), () => {
      b.removeEventListener("change", E), window.removeEventListener("resize", E);
    };
  }, [y]);
  const { weights: Je, panes: He } = m, js = Ne === "home" && m.camera.topWeight < 0.5 && He.vehicle.opacity > 0.5 && He.vehicle.x + He.vehicle.width > 1440, Nt = qt[u], Di = Object.keys(Nt.panes).filter((b) => Nt.panes[b].opacity).sort((b, E) => Nt.panes[b].x - Nt.panes[E].x), Qt = Di.length, nt = He[Di[0]], At = Qt === 1 ? m.split.position : nt.x + nt.width + 9, Ga = Qt === 3 ? He[Di[2]].x - 9 : 1920, vl = Nt.camera.topWeight === 1, Ya = Math.max(0, Math.min(1, (He.media.width - 628) / 646)), mr = He.map.opacity > 0 || Nt.panes.map.opacity > 0, On = He.media.opacity > 0 || Nt.panes.media.opacity > 0, Ta = Math.max(0, Math.min(1, (He.media.width - 1274) / 646)), ws = Math.max(0, Math.min(He.map.x + He.map.width, He.vehicle.x + He.vehicle.width) - Math.max(He.map.x, He.vehicle.x)), bl = He.map.opacity * (1 - Math.min(1, ws / Math.min(He.map.width, He.vehicle.width)) * 0.88), Xe = q || !!U, Qa = tt || !Xe && He.vehicle.opacity > 0.01, xl = _.useRef({ entered: !1, restore: null });
  _.useEffect(() => {
    const b = xl.current, E = X.state.lights.mode, $ = m.camera.topWeight;
    if (b.restore !== null && E !== "lowBeam" && (b.restore = null), !b.entered && Ua && !Xe && vl && $ >= 0.54)
      b.entered = !0, E === "off" || E === "auto" ? (b.restore = E, z.setState({ lights: { mode: "lowBeam" } })) : E === "position" && (b.restore = "position", z.setState({ lights: { mode: "lowBeam" } }));
    else if (b.entered && $ < 0.42 && !vl) {
      b.entered = !1;
      const ie = b.restore;
      b.restore = null, ie !== null && z.setState({ lights: { mode: ie } });
    }
  }, [m.camera.topWeight, vl, z, Xe, Ua, X.state.lights.mode]);
  const ct = sa[J] || sa[0], _n = `/hmi-assets/bitmaps/approved-vehicle-top-${C}`, Ci = Je.single > 0.999, Va = {
    left: -111.015625 + 94.015625 * Je.single,
    top: -67 * Je.single,
    width: 1496.03125 + (1954 - 1496.03125) * Je.single,
    height: 980 + 300 * Je.single,
    opacity: 1 - Je.triple
  }, ba = (b, E) => {
    var ie, de, me;
    if (b.target.closest("button") || (ie = mt.current) != null && ie.active) return;
    const $ = Te.current.getBoundingClientRect();
    E === "start" && b.currentTarget.setPointerCapture(b.pointerId), z.pointer({ phase: E, x: (b.clientX - $.left) / $.width * 2 - 1, y: (b.clientY - $.top) / $.height * 2 - 1 }), (me = (de = te.current) == null ? void 0 : de.invalidate) == null || me.call(de);
  }, Es = (b) => {
    const E = st.current.getBoundingClientRect();
    return { x: (b.clientX - E.left) / v, y: (b.clientY - E.top) / v };
  }, Wl = (b) => {
    d(b);
    const E = new URL(location.href);
    E.searchParams.set("mode", b), b !== "music" && E.searchParams.delete("app"), history.replaceState(null, "", E);
  }, Un = _.useCallback(() => H.setSession("playing", !H.getSnapshot().session.playing), [H]), qn = H.selectMusicTrack, Ti = _.useCallback(() => ht("music"), [ht]), Xa = (b) => {
    const E = Gt.current;
    !E || b && b.pointerId !== E.id || (Gt.current = null, Wl(te.current.endSplitDrag({ cancel: !0 })), E.owner.hasPointerCapture(E.id) && E.owner.releasePointerCapture(E.id));
  }, xa = (b) => {
    var me;
    if (b.button !== 0 || !b.isPrimary || Xe || We) return;
    if (Gt.current) {
      if (Gt.current.id !== b.pointerId) return;
      Xa(b);
    }
    const E = b.currentTarget, $ = Es(b).x, ie = E.dataset.handle, de = ie === "main" ? At : ie === "second" ? Ga : void 0;
    (me = te.current) != null && me.beginSplitDrag($, b.timeStamp, ie, de) && (Gt.current = { id: b.pointerId, owner: E, x: $, clientX: b.clientX, scale: v, moved: !1 }, b.preventDefault(), E.setPointerCapture(b.pointerId));
  }, Ot = (b) => {
    var ie;
    const E = Gt.current;
    if (!E || E.id !== b.pointerId) return;
    const $ = E.x + (b.clientX - E.clientX) / E.scale;
    Math.abs($ - E.x) > 3 && (E.moved = !0), (ie = te.current) == null || ie.updateSplitDrag($, b.timeStamp);
  }, Hn = (b) => {
    const E = Gt.current;
    !E || E.id !== b.pointerId || (Ot(b), Gt.current = null, E.moved && (Ra.current = !0), Wl(te.current.endSplitDrag({ cancel: !E.moved })), E.owner.hasPointerCapture(E.id) && E.owner.releasePointerCapture(E.id));
  }, hr = (b) => {
    const { frames: E, start: $ } = y0(u, b.currentTarget.dataset.handle), ie = { ArrowLeft: E[Math.max(0, $ - 1)].mode, ArrowRight: E[Math.min(3, $ + 1)].mode, Home: "triple", Enter: u === "dual" ? "triple" : "dual", " ": "dual" };
    ie[b.key] && (b.preventDefault(), Wt(ie[b.key]));
  }, Ds = (b) => {
    var $;
    if (!b.isPrimary || b.button !== 0 || R || ((($ = mt.current) == null ? void 0 : $.id) === b.pointerId && Il(b), mt.current || Gt.current && Gt.current.id !== b.pointerId) || (Ra.current = !1, oe || b.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const E = Es(b);
    !We && X.status === "connected" && b.target.closest(".hmi-vehicle-pane") && E.y > 88 && (u !== "single" || E.x > 64) || !We && (Xe && E.y > 88 || b.target.closest("button") && E.y > 88) || We && b.target.closest("button") && !b.target.closest(".hmi-pull-dismiss") || (mt.current = { id: b.pointerId, x: E.x, y: E.y, time: b.timeStamp, active: !1, axis: null, open: We });
  }, Gn = (b) => {
    var me;
    const E = mt.current;
    if (!E || E.id !== b.pointerId) return;
    if (!b.buttons) {
      Il(b);
      return;
    }
    const $ = Es(b), ie = $.x - E.x, de = $.y - E.y;
    if (!E.active) {
      if (Math.max(Math.abs(ie), Math.abs(de)) < 9) return;
      if (!E.open && !Xe && ["single", "map"].includes(u) && Math.abs(ie) > Math.abs(de) * 1.2) {
        if (!((me = te.current) != null && me.beginSplitDrag(E.x, E.time))) {
          mt.current = null;
          return;
        }
        E.axis = "split";
      } else if (Math.abs(de) > Math.abs(ie) * 1.2 && (E.open || de > 0))
        E.axis = "pull", ga.current = document.activeElement, Lt.current.begin(E.y, E.time);
      else {
        mt.current = null;
        return;
      }
      E.active = !0, b.currentTarget.setPointerCapture(b.pointerId), z.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    b.preventDefault(), b.stopPropagation(), E.axis === "pull" ? Lt.current.move($.y, b.timeStamp) : te.current.updateSplitDrag($.x, b.timeStamp);
  }, Ni = (b) => {
    const E = mt.current;
    if (!(!E || E.id !== b.pointerId) && (mt.current = null, !!E.active)) {
      if (Ra.current = !0, b.preventDefault(), b.stopPropagation(), E.axis === "pull") {
        const $ = Lt.current.release(b.timeStamp), ie = new URL(location.href);
        $ ? ie.searchParams.set("panel", "control") : ie.searchParams.delete("panel"), history.replaceState(null, "", ie);
      } else Wl(te.current.endSplitDrag());
      b.currentTarget.hasPointerCapture(b.pointerId) && b.currentTarget.releasePointerCapture(b.pointerId);
    }
  }, Il = (b) => {
    const E = mt.current;
    !E || b && b.pointerId !== E.id || (mt.current = null, E != null && E.active && (E.axis === "pull" ? Lt.current.cancel() : Wl(te.current.endSplitDrag({ cancel: !0 }))));
  };
  return _.useEffect(() => {
    const b = st.current;
    let E = 0, $ = 0;
    const ie = (me) => {
      if (R || oe || me.target.closest("input,textarea,select")) return;
      const re = Lt.current.getSnapshot(), Re = b.getBoundingClientRect(), rt = (me.clientY - Re.top) / v <= 88, _t = !Xe && !me.target.closest(".hmi-media-pane,.hmi-dock");
      if (re.target === 0 && (!rt && !_t || re.progress > 0) || re.dragging) return;
      const Sa = me.deltaY * (me.deltaMode === 1 ? 20 : me.deltaMode === 2 ? 600 : 1) / v;
      re.target === 0 && Sa < 0 || re.target === 1 && Sa > 0 || (me.preventDefault(), me.timeStamp - $ > 220 && (E = 0), E += Sa, $ = me.timeStamp, Math.abs(E) > 100 && (Oa(Sa > 0), E = 0));
    }, de = () => {
      Il(), Xa();
    };
    return b.addEventListener("wheel", ie, { passive: !1 }), window.addEventListener("blur", de), window.addEventListener("resize", de), () => {
      b.removeEventListener("wheel", ie), window.removeEventListener("blur", de), window.removeEventListener("resize", de);
    };
  }, [v, Xe, oe, R, Oa]), /* @__PURE__ */ s.jsx(S0.Provider, { value: C === "light", children: /* @__PURE__ */ s.jsx(T0.Provider, { value: { scale: v, pixelRatio: y }, children: /* @__PURE__ */ s.jsxs("main", { className: `hmi-workbench ${o ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-viewport", ref: pe, children: /* @__PURE__ */ s.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * v, height: 1080 * v }, children: /* @__PURE__ */ s.jsxs("div", { ref: st, className: "hmi-stage", onClickCapture: (b) => {
      Ra.current && b.detail > 0 && (b.preventDefault(), b.stopPropagation(), Ra.current = !1);
    }, onPointerDownCapture: Ds, onPointerMoveCapture: Gn, onPointerUpCapture: Ni, onPointerCancelCapture: Il, onLostPointerCapture: (b) => {
      b.target === b.currentTarget && Il(b);
    }, "data-control-center": We, "data-split-dragging": !!m.dragging, "data-mode": u, "data-view": Ne, "data-theme": C, "data-settled": m.settled, "data-scene-id": z.id, style: { transform: `scale(${v})` }, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-base-layer", inert: oe || R, "aria-hidden": oe || R, children: [
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-content-layer", inert: We, "aria-hidden": We, children: [
          (u === "map" || Je.map > 0) && /* @__PURE__ */ s.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: Je.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ s.jsx("img", { src: hs(W), decoding: "async", alt: "" }),
            /* @__PURE__ */ s.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          Qa && (u === "single" || Je.single > 0) && /* @__PURE__ */ s.jsx("div", { className: "hmi-dock-underlay", style: { opacity: Je.single }, children: /* @__PURE__ */ s.jsx(_o, { alt: "" }) }),
          /* @__PURE__ */ s.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": C === "light" && m.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: Xe || !Nt.panes.vehicle.opacity,
              "aria-hidden": Xe || !Nt.panes.vehicle.opacity,
              ref: Te,
              style: Uo(He.vehicle),
              onPointerDown: (b) => ba(b, "start"),
              onPointerMove: (b) => ba(b, "move"),
              onPointerUp: (b) => ba(b, "end"),
              onPointerCancel: (b) => ba(b, "cancel"),
              children: [
                Qa && !Ua && Je.triple > 0 && /* @__PURE__ */ s.jsx(
                  _o,
                  {
                    className: "hmi-top-loading",
                    source: _n,
                    fallbackSource: C === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: Je.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  C
                ),
                Qa && !Ua && Je.triple < 1 && /* @__PURE__ */ s.jsx(
                  _o,
                  {
                    className: "hmi-purple-reference",
                    source: Ci ? I2 : H0,
                    style: Ci ? { inset: 0, width: "100%", height: "100%" } : Va,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": Je.triple > 0.99,
                    draggable: "false"
                  },
                  Ci
                ),
                /* @__PURE__ */ s.jsx("canvas", { className: "hmi-vehicle-canvas", ref: ve, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: Ua ? "visible" : "hidden" } }, xs),
                !Ua && /* @__PURE__ */ s.jsx("div", { className: "hmi-car-status", role: "status", children: pl === "unavailable" ? "当前设备显示车模图片，座舱功能仍可使用" : pl ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
                  "实时车模暂未就绪 ",
                  /* @__PURE__ */ s.jsx("button", { onClick: () => Ss((b) => b + 1), children: "继续加载" })
                ] }) : or }),
                /* @__PURE__ */ s.jsx(ay, { weights: Je }),
                /* @__PURE__ */ s.jsx(iy, { scene: z, snapshot: X, opacity: Je.triple, active: vl && Ua, onFeedback: Rt })
              ]
            }
          ),
          /* @__PURE__ */ s.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: Xe || !Nt.panes.map.opacity, "aria-hidden": Xe, style: Uo(He.map, bl), children: /* @__PURE__ */ s.jsx(Da, { active: mr, children: /* @__PURE__ */ s.jsx(p1, { pane: He.map, weights: Je, onFeedback: Rt }) }) }),
          /* @__PURE__ */ s.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: Xe || !Nt.panes.media.opacity, "aria-hidden": Xe, style: Uo(He.media), children: [
            /* @__PURE__ */ s.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - Ya, visibility: Ya === 1 ? "hidden" : void 0 }, inert: Ya > 0.5, children: /* @__PURE__ */ s.jsx(Da, { active: On, children: /* @__PURE__ */ s.jsx(
              ty,
              {
                playing: ee,
                onTogglePlay: Un,
                trackIndex: J,
                onSelectTrack: qn,
                onExpand: Ti,
                onFeedback: Rt
              }
            ) }) }),
            /* @__PURE__ */ s.jsx("div", { className: "hmi-wide-music", inert: Ya <= 0.5, style: { opacity: Ya, visibility: Ya === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - Ta)}px,0,0)` }, children: /* @__PURE__ */ s.jsx(Da, { active: Ya > 0 || u === "music", children: /* @__PURE__ */ s.jsx(
              U2,
              {
                snapshot: L,
                store: H,
                onFeedback: Rt,
                splitLibrary: Ta === 0,
                onOpenImmersive: Ta === 1 ? Ae : void 0
              }
            ) }) })
          ] }),
          /* @__PURE__ */ s.jsx(Da, { active: q, children: /* @__PURE__ */ s.jsx(R2, { open: q, page: P, onPageChange: dr, store: H, snapshot: L, onFeedback: Rt }) }),
          /* @__PURE__ */ s.jsx(Da, { active: U === "weather", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: U !== "weather", hidden: U !== "weather", children: /* @__PURE__ */ s.jsx(V2, { onClose: wi, onFeedback: Rt }) }) }),
          /* @__PURE__ */ s.jsx(Da, { active: U === "surround", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "surround", hidden: U !== "surround", children: /* @__PURE__ */ s.jsx(X2, { onOverhead: () => Wt("triple"), scene: z, vehicleSnapshot: X, onClose: wi, onFeedback: Rt }) }) }),
          /* @__PURE__ */ s.jsx(Da, { active: U === "seat", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "seat", hidden: U !== "seat", children: /* @__PURE__ */ s.jsx(x1, { settings: H, onClimate: () => ht("climate"), onFeedback: Rt }) }) }),
          /* @__PURE__ */ s.jsx(Da, { active: U === "climate", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "climate", hidden: U !== "climate", children: /* @__PURE__ */ s.jsx(S1, { store: H, snapshot: L, onSeat: () => ht("seat"), onFeedback: Rt }) }) }),
          /* @__PURE__ */ s.jsx(Da, { active: U === "apps", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: U !== "apps", hidden: U !== "apps", children: /* @__PURE__ */ s.jsx(D1, { onOpenApp: ht, onOpenSettings: va, onMap: () => Wt("dual"), onFeedback: Rt }) }) })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: xt.progress, pointerEvents: We ? "auto" : "none" } }),
        /* @__PURE__ */ s.jsxs(
          "section",
          {
            ref: Jl,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !We,
            "aria-hidden": !We,
            "data-progress": xt.progress.toFixed(4),
            style: { transform: `translate3d(0,${(xt.progress - 1) * 1080}px,0)`, visibility: We ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ s.jsx(Da, { active: We, children: /* @__PURE__ */ s.jsx(N1, { settings: H, scene: z, vehicle: X.state, onFeedback: Rt, onOpenSettings: va, onOpenApp: ht, onClose: _a, progress: xt.progress }) }),
              /* @__PURE__ */ s.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: _a })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(
          R1,
          {
            darkArtwork: Si || js,
            singleWeight: Xe ? 1 : (Je.single + (Je.map || 0) + Ta * He.media.opacity) * (1 - xt.progress) + xt.progress,
            wirelessEnabled: L.values.wirelessCharging,
            onSwitch: () => Wt(jn[(jn.indexOf(u) + 1) % jn.length]),
            onFeedback: Rt
          }
        ),
        /* @__PURE__ */ s.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": We, onClick: () => Oa(!We), onKeyDown: (b) => {
          b.key === "ArrowDown" && (b.preventDefault(), Oa(!0));
        } }),
        ["main", "second", "left", "right"].map((b) => {
          var re;
          const E = b === "left" || b === "right", $ = ((re = m.grab) == null ? void 0 : re.handle) === b, ie = b === "main" || (b === "second" ? Qt === 3 : Qt < 3 && (Qt !== 1 || (b === "left" ? Nt.split.position !== 0 : Nt.split.position !== 1920))), de = $ ? m.grab.position : E ? b === "left" ? 0 : 1920 : b === "second" ? Ga : At, me = Xe || We || !ie && !$;
          return /* @__PURE__ */ s.jsx(
            "button",
            {
              className: "hmi-split-handle" + (E && !$ ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": b,
              hidden: me,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[b],
              style: { left: Math.max(14, Math.min(1896, de - 5)) },
              onPointerDown: xa,
              onPointerMove: Ot,
              onPointerUp: Hn,
              onPointerCancel: Xa,
              onLostPointerCapture: Xa,
              onKeyDown: hr,
              onDoubleClick: () => Wt("triple"),
              children: /* @__PURE__ */ s.jsx("img", { src: ir(ey), alt: "" })
            },
            b
          );
        }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": Si || bs, style: !Xe && !We ? { "--hmi-dock-underlay-opacity": Je.triple } : void 0, children: /* @__PURE__ */ s.jsx(
          L1,
          {
            playing: ee,
            onTogglePlay: () => H.setSession("playing", !ee),
            temperature: le,
            track: ct,
            progress: L.session.musicProgress / 299 * 100,
            onNext: () => qn((J + 1) % sa.length),
            muted: he,
            onVolume: As,
            onClimate: () => ht("climate"),
            onApps: () => ht("apps"),
            onArtworkIntent: ji,
            onTemperatureChange: (b) => H.setSession("temperature", b),
            onHome: () => Wt("triple"),
            onSeat: () => ht("seat"),
            onMap: () => Wt("dual"),
            onMedia: () => ht("music"),
            onSurround: () => ht("surround"),
            onWeather: () => ht("weather"),
            onVehicle: () => va(P),
            onFeedback: Rt
          }
        ) })
      ] }),
      /* @__PURE__ */ s.jsx(Da, { active: oe, children: /* @__PURE__ */ s.jsx($2, { open: oe, snapshot: L, store: H, onClose: Ei }) }),
      R && /* @__PURE__ */ s.jsx(
        H2,
        {
          liked: L.session.musicLiked,
          onClose: ge,
          onToggleFavorite: () => H.setSession("musicLiked", !H.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !o && /* @__PURE__ */ s.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ s.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        jn.map((b, E) => /* @__PURE__ */ s.jsxs("button", { "aria-pressed": !Xe && u === b, onClick: () => Wt(b), children: [
          P2[E],
          /* @__PURE__ */ s.jsx("kbd", { children: E + 1 })
        ] }, b)),
        /* @__PURE__ */ s.jsx("button", { "aria-pressed": q, onClick: () => va(P), children: "车辆设置" }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-motion-status", role: "status", children: xt.dragging ? "拖动中" : xt.settled ? m.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ s.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: x })
    ] })
  ] }) }) });
}
let Tn, G0 = !1;
window.parent !== window && window.addEventListener("message", ({ origin: c, source: r, data: o }) => {
  c !== location.origin || r !== window.parent || o !== "hmi:dispose" || (G0 = !0, window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), Tn == null || Tn.unmount());
});
m1().then(() => {
  G0 || (Tn = a1.createRoot(document.getElementById("hmi-root")), Tn.render(/* @__PURE__ */ s.jsx(sy, {})));
});

function qg(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var po = { exports: {} }, dn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nh;
function Hg() {
  if (Nh) return dn;
  Nh = 1;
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
  return dn.Fragment = u, dn.jsx = f, dn.jsxs = f, dn;
}
var zh;
function Yg() {
  return zh || (zh = 1, po.exports = Hg()), po.exports;
}
var i = Yg(), go = { exports: {} }, ye = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mh;
function Gg() {
  if (Mh) return ye;
  Mh = 1;
  var c = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), p = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), z = Symbol.iterator;
  function B(j) {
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
  function R(j, V, ae) {
    this.props = j, this.context = V, this.refs = $, this.updater = ae || Z;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(j, V) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, V, "setState");
  }, R.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function U() {
  }
  U.prototype = R.prototype;
  function ee(j, V, ae) {
    this.props = j, this.context = V, this.refs = $, this.updater = ae || Z;
  }
  var le = ee.prototype = new U();
  le.constructor = ee, I(le, R.prototype), le.isPureReactComponent = !0;
  var J = Array.isArray;
  function he() {
  }
  var H = { H: null, A: null, T: null, S: null }, k = Object.prototype.hasOwnProperty;
  function P(j, V, ae) {
    var te = ae.ref;
    return {
      $$typeof: c,
      type: j,
      key: V,
      ref: te !== void 0 ? te : null,
      props: ae
    };
  }
  function G(j, V) {
    return P(j.type, V, j.props);
  }
  function M(j) {
    return typeof j == "object" && j !== null && j.$$typeof === c;
  }
  function q(j) {
    var V = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(ae) {
      return V[ae];
    });
  }
  var F = /\/+/g;
  function oe(j, V) {
    return typeof j == "object" && j !== null && j.key != null ? q("" + j.key) : V.toString(36);
  }
  function Se(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(he, he) : (j.status = "pending", j.then(
          function(V) {
            j.status === "pending" && (j.status = "fulfilled", j.value = V);
          },
          function(V) {
            j.status === "pending" && (j.status = "rejected", j.reason = V);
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
  function L(j, V, ae, te, me) {
    var ve = typeof j;
    (ve === "undefined" || ve === "boolean") && (j = null);
    var Te = !1;
    if (j === null) Te = !0;
    else
      switch (ve) {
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
              return Te = j._init, L(
                Te(j._payload),
                V,
                ae,
                te,
                me
              );
          }
      }
    if (Te)
      return me = me(j), Te = te === "" ? "." + oe(j, 0) : te, J(me) ? (ae = "", Te != null && (ae = Te.replace(F, "$&/") + "/"), L(me, V, ae, "", function(ml) {
        return ml;
      })) : me != null && (M(me) && (me = G(
        me,
        ae + (me.key == null || j && j.key === me.key ? "" : ("" + me.key).replace(
          F,
          "$&/"
        ) + "/") + Te
      )), V.push(me)), 1;
    Te = 0;
    var st = te === "" ? "." : te + ":";
    if (J(j))
      for (var Ne = 0; Ne < j.length; Ne++)
        te = j[Ne], ve = st + oe(te, Ne), Te += L(
          te,
          V,
          ae,
          ve,
          me
        );
    else if (Ne = B(j), typeof Ne == "function")
      for (j = Ne.call(j), Ne = 0; !(te = j.next()).done; )
        te = te.value, ve = st + oe(te, Ne++), Te += L(
          te,
          V,
          ae,
          ve,
          me
        );
    else if (ve === "object") {
      if (typeof j.then == "function")
        return L(
          Se(j),
          V,
          ae,
          te,
          me
        );
      throw V = String(j), Error(
        "Objects are not valid as a React child (found: " + (V === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : V) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Te;
  }
  function W(j, V, ae) {
    if (j == null) return j;
    var te = [], me = 0;
    return L(j, te, "", "", function(ve) {
      return V.call(ae, ve, me++);
    }), te;
  }
  function ce(j) {
    if (j._status === -1) {
      var V = j._result;
      V = V(), V.then(
        function(ae) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = ae);
        },
        function(ae) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = ae);
        }
      ), j._status === -1 && (j._status = 0, j._result = V);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var je = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var V = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(V)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  }, ge = {
    map: W,
    forEach: function(j, V, ae) {
      W(
        j,
        function() {
          V.apply(this, arguments);
        },
        ae
      );
    },
    count: function(j) {
      var V = 0;
      return W(j, function() {
        V++;
      }), V;
    },
    toArray: function(j) {
      return W(j, function(V) {
        return V;
      }) || [];
    },
    only: function(j) {
      if (!M(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return ye.Activity = x, ye.Children = ge, ye.Component = R, ye.Fragment = f, ye.Profiler = d, ye.PureComponent = ee, ye.StrictMode = r, ye.Suspense = g, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return H.H.useMemoCache(j);
    }
  }, ye.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(j, V, ae) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var te = I({}, j.props), me = j.key;
    if (V != null)
      for (ve in V.key !== void 0 && (me = "" + V.key), V)
        !k.call(V, ve) || ve === "key" || ve === "__self" || ve === "__source" || ve === "ref" && V.ref === void 0 || (te[ve] = V[ve]);
    var ve = arguments.length - 2;
    if (ve === 1) te.children = ae;
    else if (1 < ve) {
      for (var Te = Array(ve), st = 0; st < ve; st++)
        Te[st] = arguments[st + 2];
      te.children = Te;
    }
    return P(j.type, me, te);
  }, ye.createContext = function(j) {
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
  }, ye.createElement = function(j, V, ae) {
    var te, me = {}, ve = null;
    if (V != null)
      for (te in V.key !== void 0 && (ve = "" + V.key), V)
        k.call(V, te) && te !== "key" && te !== "__self" && te !== "__source" && (me[te] = V[te]);
    var Te = arguments.length - 2;
    if (Te === 1) me.children = ae;
    else if (1 < Te) {
      for (var st = Array(Te), Ne = 0; Ne < Te; Ne++)
        st[Ne] = arguments[Ne + 2];
      me.children = st;
    }
    if (j && j.defaultProps)
      for (te in Te = j.defaultProps, Te)
        me[te] === void 0 && (me[te] = Te[te]);
    return P(j, ve, me);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(j) {
    return { $$typeof: v, render: j };
  }, ye.isValidElement = M, ye.lazy = function(j) {
    return {
      $$typeof: E,
      _payload: { _status: -1, _result: j },
      _init: ce
    };
  }, ye.memo = function(j, V) {
    return {
      $$typeof: y,
      type: j,
      compare: V === void 0 ? null : V
    };
  }, ye.startTransition = function(j) {
    var V = H.T, ae = {};
    H.T = ae;
    try {
      var te = j(), me = H.S;
      me !== null && me(ae, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(he, je);
    } catch (ve) {
      je(ve);
    } finally {
      V !== null && ae.types !== null && (V.types = ae.types), H.T = V;
    }
  }, ye.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, ye.use = function(j) {
    return H.H.use(j);
  }, ye.useActionState = function(j, V, ae) {
    return H.H.useActionState(j, V, ae);
  }, ye.useCallback = function(j, V) {
    return H.H.useCallback(j, V);
  }, ye.useContext = function(j) {
    return H.H.useContext(j);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(j, V) {
    return H.H.useDeferredValue(j, V);
  }, ye.useEffect = function(j, V) {
    return H.H.useEffect(j, V);
  }, ye.useEffectEvent = function(j) {
    return H.H.useEffectEvent(j);
  }, ye.useId = function() {
    return H.H.useId();
  }, ye.useImperativeHandle = function(j, V, ae) {
    return H.H.useImperativeHandle(j, V, ae);
  }, ye.useInsertionEffect = function(j, V) {
    return H.H.useInsertionEffect(j, V);
  }, ye.useLayoutEffect = function(j, V) {
    return H.H.useLayoutEffect(j, V);
  }, ye.useMemo = function(j, V) {
    return H.H.useMemo(j, V);
  }, ye.useOptimistic = function(j, V) {
    return H.H.useOptimistic(j, V);
  }, ye.useReducer = function(j, V, ae) {
    return H.H.useReducer(j, V, ae);
  }, ye.useRef = function(j) {
    return H.H.useRef(j);
  }, ye.useState = function(j) {
    return H.H.useState(j);
  }, ye.useSyncExternalStore = function(j, V, ae) {
    return H.H.useSyncExternalStore(
      j,
      V,
      ae
    );
  }, ye.useTransition = function() {
    return H.H.useTransition();
  }, ye.version = "19.2.0", ye;
}
var Bh;
function Go() {
  return Bh || (Bh = 1, go.exports = Gg()), go.exports;
}
var _ = Go();
const vs = /* @__PURE__ */ qg(_);
var yo = { exports: {} }, mn = {}, vo = { exports: {} }, bo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kh;
function Qg() {
  return kh || (kh = 1, (function(c) {
    function u(L, W) {
      var ce = L.length;
      L.push(W);
      e: for (; 0 < ce; ) {
        var je = ce - 1 >>> 1, ge = L[je];
        if (0 < d(ge, W))
          L[je] = W, L[ce] = ge, ce = je;
        else break e;
      }
    }
    function f(L) {
      return L.length === 0 ? null : L[0];
    }
    function r(L) {
      if (L.length === 0) return null;
      var W = L[0], ce = L.pop();
      if (ce !== W) {
        L[0] = ce;
        e: for (var je = 0, ge = L.length, j = ge >>> 1; je < j; ) {
          var V = 2 * (je + 1) - 1, ae = L[V], te = V + 1, me = L[te];
          if (0 > d(ae, ce))
            te < ge && 0 > d(me, ae) ? (L[je] = me, L[te] = ce, je = te) : (L[je] = ae, L[V] = ce, je = V);
          else if (te < ge && 0 > d(me, ce))
            L[je] = me, L[te] = ce, je = te;
          else break e;
        }
      }
      return W;
    }
    function d(L, W) {
      var ce = L.sortIndex - W.sortIndex;
      return ce !== 0 ? ce : L.id - W.id;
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
    var g = [], y = [], E = 1, x = null, z = 3, B = !1, Z = !1, I = !1, $ = !1, R = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, ee = typeof setImmediate < "u" ? setImmediate : null;
    function le(L) {
      for (var W = f(y); W !== null; ) {
        if (W.callback === null) r(y);
        else if (W.startTime <= L)
          r(y), W.sortIndex = W.expirationTime, u(g, W);
        else break;
        W = f(y);
      }
    }
    function J(L) {
      if (I = !1, le(L), !Z)
        if (f(g) !== null)
          Z = !0, he || (he = !0, q());
        else {
          var W = f(y);
          W !== null && Se(J, W.startTime - L);
        }
    }
    var he = !1, H = -1, k = 5, P = -1;
    function G() {
      return $ ? !0 : !(c.unstable_now() - P < k);
    }
    function M() {
      if ($ = !1, he) {
        var L = c.unstable_now();
        P = L;
        var W = !0;
        try {
          e: {
            Z = !1, I && (I = !1, U(H), H = -1), B = !0;
            var ce = z;
            try {
              t: {
                for (le(L), x = f(g); x !== null && !(x.expirationTime > L && G()); ) {
                  var je = x.callback;
                  if (typeof je == "function") {
                    x.callback = null, z = x.priorityLevel;
                    var ge = je(
                      x.expirationTime <= L
                    );
                    if (L = c.unstable_now(), typeof ge == "function") {
                      x.callback = ge, le(L), W = !0;
                      break t;
                    }
                    x === f(g) && r(g), le(L);
                  } else r(g);
                  x = f(g);
                }
                if (x !== null) W = !0;
                else {
                  var j = f(y);
                  j !== null && Se(
                    J,
                    j.startTime - L
                  ), W = !1;
                }
              }
              break e;
            } finally {
              x = null, z = ce, B = !1;
            }
            W = void 0;
          }
        } finally {
          W ? q() : he = !1;
        }
      }
    }
    var q;
    if (typeof ee == "function")
      q = function() {
        ee(M);
      };
    else if (typeof MessageChannel < "u") {
      var F = new MessageChannel(), oe = F.port2;
      F.port1.onmessage = M, q = function() {
        oe.postMessage(null);
      };
    } else
      q = function() {
        R(M, 0);
      };
    function Se(L, W) {
      H = R(function() {
        L(c.unstable_now());
      }, W);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, c.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : k = 0 < L ? Math.floor(1e3 / L) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, c.unstable_next = function(L) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = z;
      }
      var ce = z;
      z = W;
      try {
        return L();
      } finally {
        z = ce;
      }
    }, c.unstable_requestPaint = function() {
      $ = !0;
    }, c.unstable_runWithPriority = function(L, W) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var ce = z;
      z = L;
      try {
        return W();
      } finally {
        z = ce;
      }
    }, c.unstable_scheduleCallback = function(L, W, ce) {
      var je = c.unstable_now();
      switch (typeof ce == "object" && ce !== null ? (ce = ce.delay, ce = typeof ce == "number" && 0 < ce ? je + ce : je) : ce = je, L) {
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
      return ge = ce + ge, L = {
        id: E++,
        callback: W,
        priorityLevel: L,
        startTime: ce,
        expirationTime: ge,
        sortIndex: -1
      }, ce > je ? (L.sortIndex = ce, u(y, L), f(g) === null && L === f(y) && (I ? (U(H), H = -1) : I = !0, Se(J, ce - je))) : (L.sortIndex = ge, u(g, L), Z || B || (Z = !0, he || (he = !0, q()))), L;
    }, c.unstable_shouldYield = G, c.unstable_wrapCallback = function(L) {
      var W = z;
      return function() {
        var ce = z;
        z = W;
        try {
          return L.apply(this, arguments);
        } finally {
          z = ce;
        }
      };
    };
  })(bo)), bo;
}
var Lh;
function Vg() {
  return Lh || (Lh = 1, vo.exports = Qg()), vo.exports;
}
var xo = { exports: {} }, zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rh;
function Xg() {
  if (Rh) return zt;
  Rh = 1;
  var c = Go();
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
  return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, zt.createPortal = function(g, y) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(u(299));
    return m(g, y, null, E);
  }, zt.flushSync = function(g) {
    var y = p.T, E = r.p;
    try {
      if (p.T = null, r.p = 2, g) return g();
    } finally {
      p.T = y, r.p = E, r.d.f();
    }
  }, zt.preconnect = function(g, y) {
    typeof g == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(g, y));
  }, zt.prefetchDNS = function(g) {
    typeof g == "string" && r.d.D(g);
  }, zt.preinit = function(g, y) {
    if (typeof g == "string" && y && typeof y.as == "string") {
      var E = y.as, x = v(E, y.crossOrigin), z = typeof y.integrity == "string" ? y.integrity : void 0, B = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      E === "style" ? r.d.S(
        g,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: x,
          integrity: z,
          fetchPriority: B
        }
      ) : E === "script" && r.d.X(g, {
        crossOrigin: x,
        integrity: z,
        fetchPriority: B,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, zt.preinitModule = function(g, y) {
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
  }, zt.preload = function(g, y) {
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
  }, zt.preloadModule = function(g, y) {
    if (typeof g == "string")
      if (y) {
        var E = v(y.as, y.crossOrigin);
        r.d.m(g, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: E,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else r.d.m(g);
  }, zt.requestFormReset = function(g) {
    r.d.r(g);
  }, zt.unstable_batchedUpdates = function(g, y) {
    return g(y);
  }, zt.useFormState = function(g, y, E) {
    return p.H.useFormState(g, y, E);
  }, zt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, zt.version = "19.2.0", zt;
}
var Oh;
function Zg() {
  if (Oh) return xo.exports;
  Oh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), xo.exports = Xg(), xo.exports;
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
var _h;
function $g() {
  if (_h) return mn;
  _h = 1;
  var c = Vg(), u = Go(), f = Zg();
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
      var s = a.return;
      if (s === null) break;
      var n = s.alternate;
      if (n === null) {
        if (l = s.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (s.child === n.child) {
        for (n = s.child; n; ) {
          if (n === a) return g(s), e;
          if (n === l) return g(s), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) a = s, l = n;
      else {
        for (var o = !1, h = s.child; h; ) {
          if (h === a) {
            o = !0, a = s, l = n;
            break;
          }
          if (h === l) {
            o = !0, l = s, a = n;
            break;
          }
          h = h.sibling;
        }
        if (!o) {
          for (h = n.child; h; ) {
            if (h === a) {
              o = !0, a = n, l = s;
              break;
            }
            if (h === l) {
              o = !0, l = n, a = s;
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
  var x = Object.assign, z = Symbol.for("react.element"), B = Symbol.for("react.transitional.element"), Z = Symbol.for("react.portal"), I = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), R = Symbol.for("react.profiler"), U = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), he = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), P = Symbol.for("react.activity"), G = Symbol.for("react.memo_cache_sentinel"), M = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object" ? null : (e = M && e[M] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var F = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === F ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case I:
        return "Fragment";
      case R:
        return "Profiler";
      case $:
        return "StrictMode";
      case J:
        return "Suspense";
      case he:
        return "SuspenseList";
      case P:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Z:
          return "Portal";
        case ee:
          return e.displayName || "Context";
        case U:
          return (e._context.displayName || "Context") + ".Consumer";
        case le:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case H:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case k:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var Se = Array.isArray, L = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, je = [], ge = -1;
  function j(e) {
    return { current: e };
  }
  function V(e) {
    0 > ge || (e.current = je[ge], je[ge] = null, ge--);
  }
  function ae(e, t) {
    ge++, je[ge] = e.current, e.current = t;
  }
  var te = j(null), me = j(null), ve = j(null), Te = j(null);
  function st(e, t) {
    switch (ae(ve, t), ae(me, e), ae(te, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Im(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Im(t), e = Pm(t, e);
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
    V(te), ae(te, e);
  }
  function Ne() {
    V(te), V(me), V(ve);
  }
  function ml(e) {
    e.memoizedState !== null && ae(Te, e);
    var t = te.current, a = Pm(t, e.type);
    t !== a && (ae(me, e), ae(te, a));
  }
  function Lt(e) {
    me.current === e && (V(te), V(me)), Te.current === e && (V(Te), un._currentValue = ce);
  }
  var $l, ga;
  function dt(e) {
    if ($l === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        $l = t && t[1] || "", ga = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + $l + e + ga;
  }
  var Yt = !1;
  function La(e, t) {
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
                } catch (O) {
                  var N = O;
                }
                Reflect.construct(e, [], X);
              } else {
                try {
                  X.call();
                } catch (O) {
                  N = O;
                }
                e.call(X.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                N = O;
              }
              (X = e()) && typeof X.catch == "function" && X.catch(function() {
              });
            }
          } catch (O) {
            if (O && N && typeof O.stack == "string")
              return [O.stack, N.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = l.DetermineComponentFrameRoot(), o = n[0], h = n[1];
      if (o && h) {
        var S = o.split(`
`), T = h.split(`
`);
        for (s = l = 0; l < S.length && !S[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < T.length && !T[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === S.length || s === T.length)
          for (l = S.length - 1, s = T.length - 1; 1 <= l && 0 <= s && S[l] !== T[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (S[l] !== T[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || S[l] !== T[s]) {
                  var Y = `
` + S[l].replace(" at new ", " at ");
                  return e.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", e.displayName)), Y;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      Yt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? dt(a) : "";
  }
  function xt(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return dt(e.type);
      case 16:
        return dt("Lazy");
      case 13:
        return e.child !== t && t !== null ? dt("Suspense Fallback") : dt("Suspense");
      case 19:
        return dt("SuspenseList");
      case 0:
      case 15:
        return La(e.type, !1);
      case 11:
        return La(e.type.render, !1);
      case 1:
        return La(e.type, !0);
      case 31:
        return dt("Activity");
      default:
        return "";
    }
  }
  function Nn(e) {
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
  var We = Object.prototype.hasOwnProperty, bs = c.unstable_scheduleCallback, gi = c.unstable_cancelCallback, Ra = c.unstable_shouldYield, Oa = c.unstable_requestPaint, mt = c.unstable_now, zn = c.unstable_getCurrentPriorityLevel, yi = c.unstable_ImmediatePriority, xs = c.unstable_UserBlockingPriority, hl = c.unstable_NormalPriority, Mn = c.unstable_LowPriority, vi = c.unstable_IdlePriority, Bn = c.log, iu = c.unstable_setDisableYieldValue, pl = null, St = null;
  function Gt(e) {
    if (typeof Bn == "function" && iu(e), St && typeof St.setStrictMode == "function")
      try {
        St.setStrictMode(pl, e);
      } catch {
      }
  }
  var Tt = Math.clz32 ? Math.clz32 : Rt, nu = Math.log, _a = Math.LN2;
  function Rt(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (nu(e) / _a | 0) | 0;
  }
  var Kl = 256, Ua = 262144, qa = 4194304;
  function ca(e) {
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
  function Ss(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, n = e.suspendedLanes, o = e.pingedLanes;
    e = e.warmLanes;
    var h = l & 134217727;
    return h !== 0 ? (l = h & ~n, l !== 0 ? s = ca(l) : (o &= h, o !== 0 ? s = ca(o) : a || (a = h & ~e, a !== 0 && (s = ca(a))))) : (h = l & ~n, h !== 0 ? s = ca(h) : o !== 0 ? s = ca(o) : a || (a = l & ~e, a !== 0 && (s = ca(a)))), s === 0 ? 0 : t !== 0 && t !== s && (t & n) === 0 && (n = s & -s, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : s;
  }
  function ya(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function cu(e, t) {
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
    var e = qa;
    return qa <<= 1, (qa & 62914560) === 0 && (qa = 4194304), e;
  }
  function Ha(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function ht(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function js(e, t, a, l, s, n) {
    var o = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var h = e.entanglements, S = e.expirationTimes, T = e.hiddenUpdates;
    for (a = o & ~a; 0 < a; ) {
      var Y = 31 - Tt(a), X = 1 << Y;
      h[Y] = 0, S[Y] = -1;
      var N = T[Y];
      if (N !== null)
        for (T[Y] = null, Y = 0; Y < N.length; Y++) {
          var O = N[Y];
          O !== null && (O.lane &= -536870913);
        }
      a &= ~X;
    }
    l !== 0 && ws(e, l, 0), n !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= n & ~(o & ~t));
  }
  function ws(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Tt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function bi(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Tt(a), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), a &= ~s;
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
  function xi(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Nt() {
    var e = W.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : jh(e.type));
  }
  function Es(e, t) {
    var a = W.p;
    try {
      return W.p = e, t();
    } finally {
      W.p = a;
    }
  }
  var Qt = Math.random().toString(36).slice(2), it = "__reactFiber$" + Qt, jt = "__reactProps$" + Qt, Ya = "__reactContainer$" + Qt, gl = "__reactEvents$" + Qt, Ga = "__reactListeners$" + Qt, uu = "__reactHandles$" + Qt, kn = "__reactResources$" + Qt, Ca = "__reactMarker$" + Qt;
  function Si(e) {
    delete e[it], delete e[jt], delete e[gl], delete e[Ga], delete e[uu];
  }
  function yl(e) {
    var t = e[it];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Ya] || a[it]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = nh(e); e !== null; ) {
            if (a = e[it]) return a;
            e = nh(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Xe(e) {
    if (e = e[it] || e[Ya]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Qa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function vl(e) {
    var t = e[kn];
    return t || (t = e[kn] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function nt(e) {
    e[Ca] = !0;
  }
  var Ln = /* @__PURE__ */ new Set(), As = {};
  function Va(e, t) {
    va(e, t), va(e + "Capture", t);
  }
  function va(e, t) {
    for (As[e] = t, e = 0; e < t.length; e++)
      Ln.add(t[e]);
  }
  var ji = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Jl = {}, Rn = {};
  function On(e) {
    return We.call(Rn, e) ? !0 : We.call(Jl, e) ? !1 : ji.test(e) ? Rn[e] = !0 : (Jl[e] = !0, !1);
  }
  function Ds(e, t, a) {
    if (On(t))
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
  function ba(e, t, a, l) {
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
  function _n(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ru(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var s = l.get, n = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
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
  function wi(e) {
    if (!e._valueTracker) {
      var t = _n(e) ? "checked" : "value";
      e._valueTracker = ru(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Un(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = _n(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Cs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Fl = /[\n"\\]/g;
  function b(e) {
    return e.replace(
      Fl,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function A(e, t, a, l, s, n, o, h) {
    e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t != null ? o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)) : o !== "submit" && o !== "reset" || e.removeAttribute("value"), t != null ? se(e, o, Ot(t)) : a != null ? se(e, o, Ot(a)) : l != null && e.removeAttribute("value"), s == null && n != null && (e.defaultChecked = !!n), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Ot(h) : e.removeAttribute("name");
  }
  function K(e, t, a, l, s, n, o, h) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        wi(e);
        return;
      }
      a = a != null ? "" + Ot(a) : "", t = t != null ? "" + Ot(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = h ? e.checked : !!l, e.defaultChecked = !!l, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), wi(e);
  }
  function se(e, t, a) {
    t === "number" && Cs(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function de(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < a.length; s++)
        t["$" + a[s]] = !0;
      for (a = 0; a < e.length; a++)
        s = t.hasOwnProperty("$" + e[a].value), e[a].selected !== s && (e[a].selected = s), s && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Ot(a), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === a) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function pe(e, t, a) {
    if (t != null && (t = "" + Ot(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Ot(a) : "";
  }
  function ue(e, t, a, l) {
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
    a = Ot(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), wi(e);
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
  var ct = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function _t(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || ct.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function xa(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && a[s] !== l && _t(e, s, l);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && _t(e, n, t[n]);
  }
  function ou(e) {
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
  var R0 = /* @__PURE__ */ new Map([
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
  ]), O0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function qn(e) {
    return O0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Za() {
  }
  var fu = null;
  function du(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ts = null, Ns = null;
  function Fo(e) {
    var t = Xe(e);
    if (t && (e = t.stateNode)) {
      var a = e[jt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (A(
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
                var s = l[jt] || null;
                if (!s) throw Error(r(90));
                A(
                  l,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && Un(l);
          }
          break e;
        case "textarea":
          pe(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && de(e, !!a.multiple, t, !1);
      }
    }
  }
  var mu = !1;
  function Wo(e, t, a) {
    if (mu) return e(t, a);
    mu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (mu = !1, (Ts !== null || Ns !== null) && (Dc(), Ts && (t = Ts, e = Ns, Ns = Ts = null, Fo(t), e)))
        for (t = 0; t < e.length; t++) Fo(e[t]);
    }
  }
  function Ei(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[jt] || null;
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
  var $a = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), hu = !1;
  if ($a)
    try {
      var Ai = {};
      Object.defineProperty(Ai, "passive", {
        get: function() {
          hu = !0;
        }
      }), window.addEventListener("test", Ai, Ai), window.removeEventListener("test", Ai, Ai);
    } catch {
      hu = !1;
    }
  var bl = null, pu = null, Hn = null;
  function Io() {
    if (Hn) return Hn;
    var e, t = pu, a = t.length, l, s = "value" in bl ? bl.value : bl.textContent, n = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++) ;
    var o = a - e;
    for (l = 1; l <= o && t[a - l] === s[n - l]; l++) ;
    return Hn = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Yn(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Gn() {
    return !0;
  }
  function Po() {
    return !1;
  }
  function Vt(e) {
    function t(a, l, s, n, o) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = n, this.target = o, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(n) : n[h]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Gn : Po, this.isPropagationStopped = Po, this;
    }
    return x(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Gn);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Gn);
      },
      persist: function() {
      },
      isPersistent: Gn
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
  }, Qn = Vt(Wl), Di = x({}, Wl, { view: 0, detail: 0 }), _0 = Vt(Di), gu, yu, Ci, Vn = x({}, Di, {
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
    getModifierState: bu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ci && (Ci && e.type === "mousemove" ? (gu = e.screenX - Ci.screenX, yu = e.screenY - Ci.screenY) : yu = gu = 0, Ci = e), gu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : yu;
    }
  }), ef = Vt(Vn), U0 = x({}, Vn, { dataTransfer: 0 }), q0 = Vt(U0), H0 = x({}, Di, { relatedTarget: 0 }), vu = Vt(H0), Y0 = x({}, Wl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G0 = Vt(Y0), Q0 = x({}, Wl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), V0 = Vt(Q0), X0 = x({}, Wl, { data: 0 }), tf = Vt(X0), Z0 = {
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
  }, $0 = {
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
  }, K0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function J0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = K0[e]) ? !!t[e] : !1;
  }
  function bu() {
    return J0;
  }
  var F0 = x({}, Di, {
    key: function(e) {
      if (e.key) {
        var t = Z0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Yn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bu,
    charCode: function(e) {
      return e.type === "keypress" ? Yn(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Yn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), W0 = Vt(F0), I0 = x({}, Vn, {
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
  }), af = Vt(I0), P0 = x({}, Di, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bu
  }), ep = Vt(P0), tp = x({}, Wl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ap = Vt(tp), lp = x({}, Vn, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), sp = Vt(lp), ip = x({}, Wl, {
    newState: 0,
    oldState: 0
  }), np = Vt(ip), cp = [9, 13, 27, 32], xu = $a && "CompositionEvent" in window, Ti = null;
  $a && "documentMode" in document && (Ti = document.documentMode);
  var up = $a && "TextEvent" in window && !Ti, lf = $a && (!xu || Ti && 8 < Ti && 11 >= Ti), sf = " ", nf = !1;
  function cf(e, t) {
    switch (e) {
      case "keyup":
        return cp.indexOf(t.keyCode) !== -1;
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
  function uf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var zs = !1;
  function rp(e, t) {
    switch (e) {
      case "compositionend":
        return uf(t);
      case "keypress":
        return t.which !== 32 ? null : (nf = !0, sf);
      case "textInput":
        return e = t.data, e === sf && nf ? null : e;
      default:
        return null;
    }
  }
  function op(e, t) {
    if (zs)
      return e === "compositionend" || !xu && cf(e, t) ? (e = Io(), Hn = pu = bl = null, zs = !1, e) : null;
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
        return lf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var fp = {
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
  function rf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!fp[e.type] : t === "textarea";
  }
  function of(e, t, a, l) {
    Ts ? Ns ? Ns.push(l) : Ns = [l] : Ts = l, t = kc(t, "onChange"), 0 < t.length && (a = new Qn(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var Ni = null, zi = null;
  function dp(e) {
    Zm(e, 0);
  }
  function Xn(e) {
    var t = Qa(e);
    if (Un(t)) return e;
  }
  function ff(e, t) {
    if (e === "change") return t;
  }
  var df = !1;
  if ($a) {
    var Su;
    if ($a) {
      var ju = "oninput" in document;
      if (!ju) {
        var mf = document.createElement("div");
        mf.setAttribute("oninput", "return;"), ju = typeof mf.oninput == "function";
      }
      Su = ju;
    } else Su = !1;
    df = Su && (!document.documentMode || 9 < document.documentMode);
  }
  function hf() {
    Ni && (Ni.detachEvent("onpropertychange", pf), zi = Ni = null);
  }
  function pf(e) {
    if (e.propertyName === "value" && Xn(zi)) {
      var t = [];
      of(
        t,
        zi,
        e,
        du(e)
      ), Wo(dp, t);
    }
  }
  function mp(e, t, a) {
    e === "focusin" ? (hf(), Ni = t, zi = a, Ni.attachEvent("onpropertychange", pf)) : e === "focusout" && hf();
  }
  function hp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Xn(zi);
  }
  function pp(e, t) {
    if (e === "click") return Xn(t);
  }
  function gp(e, t) {
    if (e === "input" || e === "change")
      return Xn(t);
  }
  function yp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var It = typeof Object.is == "function" ? Object.is : yp;
  function Mi(e, t) {
    if (It(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var s = a[l];
      if (!We.call(t, s) || !It(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function gf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function yf(e, t) {
    var a = gf(e);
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
      a = gf(a);
    }
  }
  function vf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Cs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Cs(e.document);
    }
    return t;
  }
  function wu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var vp = $a && "documentMode" in document && 11 >= document.documentMode, Ms = null, Eu = null, Bi = null, Au = !1;
  function xf(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Au || Ms == null || Ms !== Cs(l) || (l = Ms, "selectionStart" in l && wu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Bi && Mi(Bi, l) || (Bi = l, l = kc(Eu, "onSelect"), 0 < l.length && (t = new Qn(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = Ms)));
  }
  function Il(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Bs = {
    animationend: Il("Animation", "AnimationEnd"),
    animationiteration: Il("Animation", "AnimationIteration"),
    animationstart: Il("Animation", "AnimationStart"),
    transitionrun: Il("Transition", "TransitionRun"),
    transitionstart: Il("Transition", "TransitionStart"),
    transitioncancel: Il("Transition", "TransitionCancel"),
    transitionend: Il("Transition", "TransitionEnd")
  }, Du = {}, Sf = {};
  $a && (Sf = document.createElement("div").style, "AnimationEvent" in window || (delete Bs.animationend.animation, delete Bs.animationiteration.animation, delete Bs.animationstart.animation), "TransitionEvent" in window || delete Bs.transitionend.transition);
  function Pl(e) {
    if (Du[e]) return Du[e];
    if (!Bs[e]) return e;
    var t = Bs[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Sf)
        return Du[e] = t[a];
    return e;
  }
  var jf = Pl("animationend"), wf = Pl("animationiteration"), Ef = Pl("animationstart"), bp = Pl("transitionrun"), xp = Pl("transitionstart"), Sp = Pl("transitioncancel"), Af = Pl("transitionend"), Df = /* @__PURE__ */ new Map(), Cu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Cu.push("scrollEnd");
  function Sa(e, t) {
    Df.set(e, t), Va(t, [e]);
  }
  var Zn = typeof reportError == "function" ? reportError : function(e) {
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
  }, ua = [], ks = 0, Tu = 0;
  function $n() {
    for (var e = ks, t = Tu = ks = 0; t < e; ) {
      var a = ua[t];
      ua[t++] = null;
      var l = ua[t];
      ua[t++] = null;
      var s = ua[t];
      ua[t++] = null;
      var n = ua[t];
      if (ua[t++] = null, l !== null && s !== null) {
        var o = l.pending;
        o === null ? s.next = s : (s.next = o.next, o.next = s), l.pending = s;
      }
      n !== 0 && Cf(a, s, n);
    }
  }
  function Kn(e, t, a, l) {
    ua[ks++] = e, ua[ks++] = t, ua[ks++] = a, ua[ks++] = l, Tu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Nu(e, t, a, l) {
    return Kn(e, t, a, l), Jn(e);
  }
  function es(e, t) {
    return Kn(e, null, null, t), Jn(e);
  }
  function Cf(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var s = !1, n = e.return; n !== null; )
      n.childLanes |= a, l = n.alternate, l !== null && (l.childLanes |= a), n.tag === 22 && (e = n.stateNode, e === null || e._visibility & 1 || (s = !0)), e = n, n = n.return;
    return e.tag === 3 ? (n = e.stateNode, s && t !== null && (s = 31 - Tt(a), e = n.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = a | 536870912), n) : null;
  }
  function Jn(e) {
    if (50 < en)
      throw en = 0, Ur = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ls = {};
  function jp(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pt(e, t, a, l) {
    return new jp(e, t, a, l);
  }
  function zu(e) {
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
  function Tf(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Fn(e, t, a, l, s, n) {
    var o = 0;
    if (l = e, typeof e == "function") zu(e) && (o = 1);
    else if (typeof e == "string")
      o = Cg(
        e,
        a,
        te.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case P:
          return e = Pt(31, a, t, s), e.elementType = P, e.lanes = n, e;
        case I:
          return ts(a.children, s, n, t);
        case $:
          o = 8, s |= 24;
          break;
        case R:
          return e = Pt(12, a, t, s | 2), e.elementType = R, e.lanes = n, e;
        case J:
          return e = Pt(13, a, t, s), e.elementType = J, e.lanes = n, e;
        case he:
          return e = Pt(19, a, t, s), e.elementType = he, e.lanes = n, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ee:
                o = 10;
                break e;
              case U:
                o = 9;
                break e;
              case le:
                o = 11;
                break e;
              case H:
                o = 14;
                break e;
              case k:
                o = 16, l = null;
                break e;
            }
          o = 29, a = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Pt(o, a, t, s), t.elementType = e, t.type = l, t.lanes = n, t;
  }
  function ts(e, t, a, l) {
    return e = Pt(7, e, l, t), e.lanes = a, e;
  }
  function Mu(e, t, a) {
    return e = Pt(6, e, null, t), e.lanes = a, e;
  }
  function Nf(e) {
    var t = Pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Bu(e, t, a) {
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
  var zf = /* @__PURE__ */ new WeakMap();
  function ra(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = zf.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Nn(t)
      }, zf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Nn(t)
    };
  }
  var Rs = [], Os = 0, Wn = null, ki = 0, oa = [], fa = 0, xl = null, Ta = 1, Na = "";
  function Ja(e, t) {
    Rs[Os++] = ki, Rs[Os++] = Wn, Wn = e, ki = t;
  }
  function Mf(e, t, a) {
    oa[fa++] = Ta, oa[fa++] = Na, oa[fa++] = xl, xl = e;
    var l = Ta;
    e = Na;
    var s = 32 - Tt(l) - 1;
    l &= ~(1 << s), a += 1;
    var n = 32 - Tt(t) + s;
    if (30 < n) {
      var o = s - s % 5;
      n = (l & (1 << o) - 1).toString(32), l >>= o, s -= o, Ta = 1 << 32 - Tt(t) + s | a << s | l, Na = n + e;
    } else
      Ta = 1 << n | a << s | l, Na = e;
  }
  function ku(e) {
    e.return !== null && (Ja(e, 1), Mf(e, 1, 0));
  }
  function Lu(e) {
    for (; e === Wn; )
      Wn = Rs[--Os], Rs[Os] = null, ki = Rs[--Os], Rs[Os] = null;
    for (; e === xl; )
      xl = oa[--fa], oa[fa] = null, Na = oa[--fa], oa[fa] = null, Ta = oa[--fa], oa[fa] = null;
  }
  function Bf(e, t) {
    oa[fa++] = Ta, oa[fa++] = Na, oa[fa++] = xl, Ta = t.id, Na = t.overflow, xl = e;
  }
  var wt = null, Ze = null, Ce = !1, Sl = null, da = !1, Ru = Error(r(519));
  function jl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Li(ra(t, e)), Ru;
  }
  function kf(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[it] = e, t[jt] = l, a) {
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
        for (a = 0; a < an.length; a++)
          Ee(an[a], t);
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
        Ee("invalid", t), K(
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
        Ee("invalid", t), ue(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || Fm(t.textContent, a) ? (l.popover != null && (Ee("beforetoggle", t), Ee("toggle", t)), l.onScroll != null && Ee("scroll", t), l.onScrollEnd != null && Ee("scrollend", t), l.onClick != null && (t.onclick = Za), t = !0) : t = !1, t || jl(e, !0);
  }
  function Lf(e) {
    for (wt = e.return; wt; )
      switch (wt.tag) {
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
          wt = wt.return;
      }
  }
  function _s(e) {
    if (e !== wt) return !1;
    if (!Ce) return Lf(e), Ce = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Pr(e.type, e.memoizedProps)), a = !a), a && Ze && jl(e), Lf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ze = ih(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ze = ih(e);
    } else
      t === 27 ? (t = Ze, Ol(e.type) ? (e = so, so = null, Ze = e) : Ze = t) : Ze = wt ? ha(e.stateNode.nextSibling) : null;
    return !0;
  }
  function as() {
    Ze = wt = null, Ce = !1;
  }
  function Ou() {
    var e = Sl;
    return e !== null && (Kt === null ? Kt = e : Kt.push.apply(
      Kt,
      e
    ), Sl = null), e;
  }
  function Li(e) {
    Sl === null ? Sl = [e] : Sl.push(e);
  }
  var _u = j(null), ls = null, Fa = null;
  function wl(e, t, a) {
    ae(_u, t._currentValue), t._currentValue = a;
  }
  function Wa(e) {
    e._currentValue = _u.current, V(_u);
  }
  function Uu(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function qu(e, t, a, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var n = s.dependencies;
      if (n !== null) {
        var o = s.child;
        n = n.firstContext;
        e: for (; n !== null; ) {
          var h = n;
          n = s;
          for (var S = 0; S < t.length; S++)
            if (h.context === t[S]) {
              n.lanes |= a, h = n.alternate, h !== null && (h.lanes |= a), Uu(
                n.return,
                a,
                e
              ), l || (o = null);
              break e;
            }
          n = h.next;
        }
      } else if (s.tag === 18) {
        if (o = s.return, o === null) throw Error(r(341));
        o.lanes |= a, n = o.alternate, n !== null && (n.lanes |= a), Uu(o, a, e), o = null;
      } else o = s.child;
      if (o !== null) o.return = s;
      else
        for (o = s; o !== null; ) {
          if (o === e) {
            o = null;
            break;
          }
          if (s = o.sibling, s !== null) {
            s.return = o.return, o = s;
            break;
          }
          o = o.return;
        }
      s = o;
    }
  }
  function Us(e, t, a, l) {
    e = null;
    for (var s = t, n = !1; s !== null; ) {
      if (!n) {
        if ((s.flags & 524288) !== 0) n = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var o = s.alternate;
        if (o === null) throw Error(r(387));
        if (o = o.memoizedProps, o !== null) {
          var h = s.type;
          It(s.pendingProps.value, o.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (s === Te.current) {
        if (o = s.alternate, o === null) throw Error(r(387));
        o.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(un) : e = [un]);
      }
      s = s.return;
    }
    e !== null && qu(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function In(e) {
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
  function ss(e) {
    ls = e, Fa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Et(e) {
    return Rf(ls, e);
  }
  function Pn(e, t) {
    return ls === null && ss(e), Rf(e, t);
  }
  function Rf(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Fa === null) {
      if (e === null) throw Error(r(308));
      Fa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Fa = Fa.next = t;
    return a;
  }
  var wp = typeof AbortController < "u" ? AbortController : function() {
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
  }, Ep = c.unstable_scheduleCallback, Ap = c.unstable_NormalPriority, ut = {
    $$typeof: ee,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hu() {
    return {
      controller: new wp(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ri(e) {
    e.refCount--, e.refCount === 0 && Ep(Ap, function() {
      e.controller.abort();
    });
  }
  var Oi = null, Yu = 0, qs = 0, Hs = null;
  function Dp(e, t) {
    if (Oi === null) {
      var a = Oi = [];
      Yu = 0, qs = Vr(), Hs = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Yu++, t.then(Of, Of), t;
  }
  function Of() {
    if (--Yu === 0 && Oi !== null) {
      Hs !== null && (Hs.status = "fulfilled");
      var e = Oi;
      Oi = null, qs = 0, Hs = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Cp(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        a.push(s);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var s = 0; s < a.length; s++) (0, a[s])(t);
      },
      function(s) {
        for (l.status = "rejected", l.reason = s, s = 0; s < a.length; s++)
          (0, a[s])(void 0);
      }
    ), l;
  }
  var _f = L.S;
  L.S = function(e, t) {
    xm = mt(), typeof t == "object" && t !== null && typeof t.then == "function" && Dp(e, t), _f !== null && _f(e, t);
  };
  var is = j(null);
  function Gu() {
    var e = is.current;
    return e !== null ? e : Ve.pooledCache;
  }
  function ec(e, t) {
    t === null ? ae(is, is.current) : ae(is, t.pool);
  }
  function Uf() {
    var e = Gu();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var Ys = Error(r(460)), Qu = Error(r(474)), tc = Error(r(542)), ac = { then: function() {
  } };
  function qf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Hf(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Za, Za), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Gf(e), e;
      default:
        if (typeof t.status == "string") t.then(Za, Za);
        else {
          if (e = Ve, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var s = t;
                s.status = "fulfilled", s.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var s = t;
                s.status = "rejected", s.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Gf(e), e;
        }
        throw cs = t, Ys;
    }
  }
  function ns(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (cs = a, Ys) : a;
    }
  }
  var cs = null;
  function Yf() {
    if (cs === null) throw Error(r(459));
    var e = cs;
    return cs = null, e;
  }
  function Gf(e) {
    if (e === Ys || e === tc)
      throw Error(r(483));
  }
  var Gs = null, _i = 0;
  function lc(e) {
    var t = _i;
    return _i += 1, Gs === null && (Gs = []), Hf(Gs, e, t);
  }
  function Ui(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function sc(e, t) {
    throw t.$$typeof === z ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Qf(e) {
    function t(D, w) {
      if (e) {
        var C = D.deletions;
        C === null ? (D.deletions = [w], D.flags |= 16) : C.push(w);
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
    function s(D, w) {
      return D = Ka(D, w), D.index = 0, D.sibling = null, D;
    }
    function n(D, w, C) {
      return D.index = C, e ? (C = D.alternate, C !== null ? (C = C.index, C < w ? (D.flags |= 67108866, w) : C) : (D.flags |= 67108866, w)) : (D.flags |= 1048576, w);
    }
    function o(D) {
      return e && D.alternate === null && (D.flags |= 67108866), D;
    }
    function h(D, w, C, Q) {
      return w === null || w.tag !== 6 ? (w = Mu(C, D.mode, Q), w.return = D, w) : (w = s(w, C), w.return = D, w);
    }
    function S(D, w, C, Q) {
      var re = C.type;
      return re === I ? Y(
        D,
        w,
        C.props.children,
        Q,
        C.key
      ) : w !== null && (w.elementType === re || typeof re == "object" && re !== null && re.$$typeof === k && ns(re) === w.type) ? (w = s(w, C.props), Ui(w, C), w.return = D, w) : (w = Fn(
        C.type,
        C.key,
        C.props,
        null,
        D.mode,
        Q
      ), Ui(w, C), w.return = D, w);
    }
    function T(D, w, C, Q) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== C.containerInfo || w.stateNode.implementation !== C.implementation ? (w = Bu(C, D.mode, Q), w.return = D, w) : (w = s(w, C.children || []), w.return = D, w);
    }
    function Y(D, w, C, Q, re) {
      return w === null || w.tag !== 7 ? (w = ts(
        C,
        D.mode,
        Q,
        re
      ), w.return = D, w) : (w = s(w, C), w.return = D, w);
    }
    function X(D, w, C) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = Mu(
          "" + w,
          D.mode,
          C
        ), w.return = D, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case B:
            return C = Fn(
              w.type,
              w.key,
              w.props,
              null,
              D.mode,
              C
            ), Ui(C, w), C.return = D, C;
          case Z:
            return w = Bu(
              w,
              D.mode,
              C
            ), w.return = D, w;
          case k:
            return w = ns(w), X(D, w, C);
        }
        if (Se(w) || q(w))
          return w = ts(
            w,
            D.mode,
            C,
            null
          ), w.return = D, w;
        if (typeof w.then == "function")
          return X(D, lc(w), C);
        if (w.$$typeof === ee)
          return X(
            D,
            Pn(D, w),
            C
          );
        sc(D, w);
      }
      return null;
    }
    function N(D, w, C, Q) {
      var re = w !== null ? w.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return re !== null ? null : h(D, w, "" + C, Q);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case B:
            return C.key === re ? S(D, w, C, Q) : null;
          case Z:
            return C.key === re ? T(D, w, C, Q) : null;
          case k:
            return C = ns(C), N(D, w, C, Q);
        }
        if (Se(C) || q(C))
          return re !== null ? null : Y(D, w, C, Q, null);
        if (typeof C.then == "function")
          return N(
            D,
            w,
            lc(C),
            Q
          );
        if (C.$$typeof === ee)
          return N(
            D,
            w,
            Pn(D, C),
            Q
          );
        sc(D, C);
      }
      return null;
    }
    function O(D, w, C, Q, re) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return D = D.get(C) || null, h(w, D, "" + Q, re);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case B:
            return D = D.get(
              Q.key === null ? C : Q.key
            ) || null, S(w, D, Q, re);
          case Z:
            return D = D.get(
              Q.key === null ? C : Q.key
            ) || null, T(w, D, Q, re);
          case k:
            return Q = ns(Q), O(
              D,
              w,
              C,
              Q,
              re
            );
        }
        if (Se(Q) || q(Q))
          return D = D.get(C) || null, Y(w, D, Q, re, null);
        if (typeof Q.then == "function")
          return O(
            D,
            w,
            C,
            lc(Q),
            re
          );
        if (Q.$$typeof === ee)
          return O(
            D,
            w,
            C,
            Pn(w, Q),
            re
          );
        sc(w, Q);
      }
      return null;
    }
    function ie(D, w, C, Q) {
      for (var re = null, Me = null, ne = w, xe = w = 0, De = null; ne !== null && xe < C.length; xe++) {
        ne.index > xe ? (De = ne, ne = null) : De = ne.sibling;
        var Be = N(
          D,
          ne,
          C[xe],
          Q
        );
        if (Be === null) {
          ne === null && (ne = De);
          break;
        }
        e && ne && Be.alternate === null && t(D, ne), w = n(Be, w, xe), Me === null ? re = Be : Me.sibling = Be, Me = Be, ne = De;
      }
      if (xe === C.length)
        return a(D, ne), Ce && Ja(D, xe), re;
      if (ne === null) {
        for (; xe < C.length; xe++)
          ne = X(D, C[xe], Q), ne !== null && (w = n(
            ne,
            w,
            xe
          ), Me === null ? re = ne : Me.sibling = ne, Me = ne);
        return Ce && Ja(D, xe), re;
      }
      for (ne = l(ne); xe < C.length; xe++)
        De = O(
          ne,
          D,
          xe,
          C[xe],
          Q
        ), De !== null && (e && De.alternate !== null && ne.delete(
          De.key === null ? xe : De.key
        ), w = n(
          De,
          w,
          xe
        ), Me === null ? re = De : Me.sibling = De, Me = De);
      return e && ne.forEach(function(Yl) {
        return t(D, Yl);
      }), Ce && Ja(D, xe), re;
    }
    function fe(D, w, C, Q) {
      if (C == null) throw Error(r(151));
      for (var re = null, Me = null, ne = w, xe = w = 0, De = null, Be = C.next(); ne !== null && !Be.done; xe++, Be = C.next()) {
        ne.index > xe ? (De = ne, ne = null) : De = ne.sibling;
        var Yl = N(D, ne, Be.value, Q);
        if (Yl === null) {
          ne === null && (ne = De);
          break;
        }
        e && ne && Yl.alternate === null && t(D, ne), w = n(Yl, w, xe), Me === null ? re = Yl : Me.sibling = Yl, Me = Yl, ne = De;
      }
      if (Be.done)
        return a(D, ne), Ce && Ja(D, xe), re;
      if (ne === null) {
        for (; !Be.done; xe++, Be = C.next())
          Be = X(D, Be.value, Q), Be !== null && (w = n(Be, w, xe), Me === null ? re = Be : Me.sibling = Be, Me = Be);
        return Ce && Ja(D, xe), re;
      }
      for (ne = l(ne); !Be.done; xe++, Be = C.next())
        Be = O(ne, D, xe, Be.value, Q), Be !== null && (e && Be.alternate !== null && ne.delete(Be.key === null ? xe : Be.key), w = n(Be, w, xe), Me === null ? re = Be : Me.sibling = Be, Me = Be);
      return e && ne.forEach(function(Ug) {
        return t(D, Ug);
      }), Ce && Ja(D, xe), re;
    }
    function Qe(D, w, C, Q) {
      if (typeof C == "object" && C !== null && C.type === I && C.key === null && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case B:
            e: {
              for (var re = C.key; w !== null; ) {
                if (w.key === re) {
                  if (re = C.type, re === I) {
                    if (w.tag === 7) {
                      a(
                        D,
                        w.sibling
                      ), Q = s(
                        w,
                        C.props.children
                      ), Q.return = D, D = Q;
                      break e;
                    }
                  } else if (w.elementType === re || typeof re == "object" && re !== null && re.$$typeof === k && ns(re) === w.type) {
                    a(
                      D,
                      w.sibling
                    ), Q = s(w, C.props), Ui(Q, C), Q.return = D, D = Q;
                    break e;
                  }
                  a(D, w);
                  break;
                } else t(D, w);
                w = w.sibling;
              }
              C.type === I ? (Q = ts(
                C.props.children,
                D.mode,
                Q,
                C.key
              ), Q.return = D, D = Q) : (Q = Fn(
                C.type,
                C.key,
                C.props,
                null,
                D.mode,
                Q
              ), Ui(Q, C), Q.return = D, D = Q);
            }
            return o(D);
          case Z:
            e: {
              for (re = C.key; w !== null; ) {
                if (w.key === re)
                  if (w.tag === 4 && w.stateNode.containerInfo === C.containerInfo && w.stateNode.implementation === C.implementation) {
                    a(
                      D,
                      w.sibling
                    ), Q = s(w, C.children || []), Q.return = D, D = Q;
                    break e;
                  } else {
                    a(D, w);
                    break;
                  }
                else t(D, w);
                w = w.sibling;
              }
              Q = Bu(C, D.mode, Q), Q.return = D, D = Q;
            }
            return o(D);
          case k:
            return C = ns(C), Qe(
              D,
              w,
              C,
              Q
            );
        }
        if (Se(C))
          return ie(
            D,
            w,
            C,
            Q
          );
        if (q(C)) {
          if (re = q(C), typeof re != "function") throw Error(r(150));
          return C = re.call(C), fe(
            D,
            w,
            C,
            Q
          );
        }
        if (typeof C.then == "function")
          return Qe(
            D,
            w,
            lc(C),
            Q
          );
        if (C.$$typeof === ee)
          return Qe(
            D,
            w,
            Pn(D, C),
            Q
          );
        sc(D, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, w !== null && w.tag === 6 ? (a(D, w.sibling), Q = s(w, C), Q.return = D, D = Q) : (a(D, w), Q = Mu(C, D.mode, Q), Q.return = D, D = Q), o(D)) : a(D, w);
    }
    return function(D, w, C, Q) {
      try {
        _i = 0;
        var re = Qe(
          D,
          w,
          C,
          Q
        );
        return Gs = null, re;
      } catch (ne) {
        if (ne === Ys || ne === tc) throw ne;
        var Me = Pt(29, ne, null, D.mode);
        return Me.lanes = Q, Me.return = D, Me;
      } finally {
      }
    };
  }
  var us = Qf(!0), Vf = Qf(!1), El = !1;
  function Vu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Al(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Dl(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Le & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = Jn(e), Cf(e, null, a), t;
    }
    return Kn(e, l, t, a), Jn(e);
  }
  function qi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, bi(e, a);
    }
  }
  function Zu(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var s = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var o = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? s = n = o : n = n.next = o, a = a.next;
        } while (a !== null);
        n === null ? s = n = t : n = n.next = t;
      } else s = n = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: n,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var $u = !1;
  function Hi() {
    if ($u) {
      var e = Hs;
      if (e !== null) throw e;
    }
  }
  function Yi(e, t, a, l) {
    $u = !1;
    var s = e.updateQueue;
    El = !1;
    var n = s.firstBaseUpdate, o = s.lastBaseUpdate, h = s.shared.pending;
    if (h !== null) {
      s.shared.pending = null;
      var S = h, T = S.next;
      S.next = null, o === null ? n = T : o.next = T, o = S;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, h = Y.lastBaseUpdate, h !== o && (h === null ? Y.firstBaseUpdate = T : h.next = T, Y.lastBaseUpdate = S));
    }
    if (n !== null) {
      var X = s.baseState;
      o = 0, Y = T = S = null, h = n;
      do {
        var N = h.lane & -536870913, O = N !== h.lane;
        if (O ? (Ae & N) === N : (l & N) === N) {
          N !== 0 && N === qs && ($u = !0), Y !== null && (Y = Y.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var ie = e, fe = h;
            N = t;
            var Qe = a;
            switch (fe.tag) {
              case 1:
                if (ie = fe.payload, typeof ie == "function") {
                  X = ie.call(Qe, X, N);
                  break e;
                }
                X = ie;
                break e;
              case 3:
                ie.flags = ie.flags & -65537 | 128;
              case 0:
                if (ie = fe.payload, N = typeof ie == "function" ? ie.call(Qe, X, N) : ie, N == null) break e;
                X = x({}, X, N);
                break e;
              case 2:
                El = !0;
            }
          }
          N = h.callback, N !== null && (e.flags |= 64, O && (e.flags |= 8192), O = s.callbacks, O === null ? s.callbacks = [N] : O.push(N));
        } else
          O = {
            lane: N,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, Y === null ? (T = Y = O, S = X) : Y = Y.next = O, o |= N;
        if (h = h.next, h === null) {
          if (h = s.shared.pending, h === null)
            break;
          O = h, h = O.next, O.next = null, s.lastBaseUpdate = O, s.shared.pending = null;
        }
      } while (!0);
      Y === null && (S = X), s.baseState = S, s.firstBaseUpdate = T, s.lastBaseUpdate = Y, n === null && (s.shared.lanes = 0), Ml |= o, e.lanes = o, e.memoizedState = X;
    }
  }
  function Xf(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Zf(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Xf(a[e], t);
  }
  var Qs = j(null), ic = j(0);
  function $f(e, t) {
    e = nl, ae(ic, e), ae(Qs, t), nl = e | t.baseLanes;
  }
  function Ku() {
    ae(ic, nl), ae(Qs, Qs.current);
  }
  function Ju() {
    nl = ic.current, V(Qs), V(ic);
  }
  var ea = j(null), ma = null;
  function Cl(e) {
    var t = e.alternate;
    ae(tt, tt.current & 1), ae(ea, e), ma === null && (t === null || Qs.current !== null || t.memoizedState !== null) && (ma = e);
  }
  function Fu(e) {
    ae(tt, tt.current), ae(ea, e), ma === null && (ma = e);
  }
  function Kf(e) {
    e.tag === 22 ? (ae(tt, tt.current), ae(ea, e), ma === null && (ma = e)) : Tl();
  }
  function Tl() {
    ae(tt, tt.current), ae(ea, ea.current);
  }
  function ta(e) {
    V(ea), ma === e && (ma = null), V(tt);
  }
  var tt = j(0);
  function nc(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || ao(a) || lo(a)))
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
  var Ia = 0, be = null, Ye = null, rt = null, cc = !1, Vs = !1, rs = !1, uc = 0, Gi = 0, Xs = null, Tp = 0;
  function Ie() {
    throw Error(r(321));
  }
  function Wu(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!It(e[a], t[a])) return !1;
    return !0;
  }
  function Iu(e, t, a, l, s, n) {
    return Ia = n, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, L.H = e === null || e.memoizedState === null ? Md : mr, rs = !1, n = a(l, s), rs = !1, Vs && (n = Ff(
      t,
      a,
      l,
      s
    )), Jf(e), n;
  }
  function Jf(e) {
    L.H = Xi;
    var t = Ye !== null && Ye.next !== null;
    if (Ia = 0, rt = Ye = be = null, cc = !1, Gi = 0, Xs = null, t) throw Error(r(300));
    e === null || ot || (e = e.dependencies, e !== null && In(e) && (ot = !0));
  }
  function Ff(e, t, a, l) {
    be = e;
    var s = 0;
    do {
      if (Vs && (Xs = null), Gi = 0, Vs = !1, 25 <= s) throw Error(r(301));
      if (s += 1, rt = Ye = null, e.updateQueue != null) {
        var n = e.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      L.H = Bd, n = t(a, l);
    } while (Vs);
    return n;
  }
  function Np() {
    var e = L.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Qi(t) : t, e = e.useState()[0], (Ye !== null ? Ye.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function Pu() {
    var e = uc !== 0;
    return uc = 0, e;
  }
  function er(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function tr(e) {
    if (cc) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      cc = !1;
    }
    Ia = 0, rt = Ye = be = null, Vs = !1, Gi = uc = 0, Xs = null;
  }
  function Ut() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rt === null ? be.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function at() {
    if (Ye === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ye.next;
    var t = rt === null ? be.memoizedState : rt.next;
    if (t !== null)
      rt = t, Ye = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(r(467)) : Error(r(310));
      Ye = e, e = {
        memoizedState: Ye.memoizedState,
        baseState: Ye.baseState,
        baseQueue: Ye.baseQueue,
        queue: Ye.queue,
        next: null
      }, rt === null ? be.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function rc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Qi(e) {
    var t = Gi;
    return Gi += 1, Xs === null && (Xs = []), e = Hf(Xs, e, t), t = be, (rt === null ? t.memoizedState : rt.next) === null && (t = t.alternate, L.H = t === null || t.memoizedState === null ? Md : mr), e;
  }
  function oc(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Qi(e);
      if (e.$$typeof === ee) return Et(e);
    }
    throw Error(r(438, String(e)));
  }
  function ar(e) {
    var t = null, a = be.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = be.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = rc(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = G;
    return t.index++, a;
  }
  function Pa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function fc(e) {
    var t = at();
    return lr(t, Ye, e);
  }
  function lr(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var s = e.baseQueue, n = l.pending;
    if (n !== null) {
      if (s !== null) {
        var o = s.next;
        s.next = n.next, n.next = o;
      }
      t.baseQueue = s = n, l.pending = null;
    }
    if (n = e.baseState, s === null) e.memoizedState = n;
    else {
      t = s.next;
      var h = o = null, S = null, T = t, Y = !1;
      do {
        var X = T.lane & -536870913;
        if (X !== T.lane ? (Ae & X) === X : (Ia & X) === X) {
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
            }), X === qs && (Y = !0);
          else if ((Ia & N) === N) {
            T = T.next, N === qs && (Y = !0);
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
            }, S === null ? (h = S = X, o = n) : S = S.next = X, be.lanes |= N, Ml |= N;
          X = T.action, rs && a(n, X), n = T.hasEagerState ? T.eagerState : a(n, X);
        } else
          N = {
            lane: X,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, S === null ? (h = S = N, o = n) : S = S.next = N, be.lanes |= X, Ml |= X;
        T = T.next;
      } while (T !== null && T !== t);
      if (S === null ? o = n : S.next = h, !It(n, e.memoizedState) && (ot = !0, Y && (a = Hs, a !== null)))
        throw a;
      e.memoizedState = n, e.baseState = o, e.baseQueue = S, l.lastRenderedState = n;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function sr(e) {
    var t = at(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, s = a.pending, n = t.memoizedState;
    if (s !== null) {
      a.pending = null;
      var o = s = s.next;
      do
        n = e(n, o.action), o = o.next;
      while (o !== s);
      It(n, t.memoizedState) || (ot = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, l];
  }
  function Wf(e, t, a) {
    var l = be, s = at(), n = Ce;
    if (n) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var o = !It(
      (Ye || s).memoizedState,
      a
    );
    if (o && (s.memoizedState = a, ot = !0), s = s.queue, cr(ed.bind(null, l, s, e), [
      e
    ]), s.getSnapshot !== t || o || rt !== null && rt.memoizedState.tag & 1) {
      if (l.flags |= 2048, Zs(
        9,
        { destroy: void 0 },
        Pf.bind(
          null,
          l,
          s,
          a,
          t
        ),
        null
      ), Ve === null) throw Error(r(349));
      n || (Ia & 127) !== 0 || If(l, t, a);
    }
    return a;
  }
  function If(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = rc(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Pf(e, t, a, l) {
    t.value = a, t.getSnapshot = l, td(t) && ad(e);
  }
  function ed(e, t, a) {
    return a(function() {
      td(t) && ad(e);
    });
  }
  function td(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !It(e, a);
    } catch {
      return !0;
    }
  }
  function ad(e) {
    var t = es(e, 2);
    t !== null && Jt(t, e, 2);
  }
  function ir(e) {
    var t = Ut();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), rs) {
        Gt(!0);
        try {
          a();
        } finally {
          Gt(!1);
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
  function ld(e, t, a, l) {
    return e.baseState = a, lr(
      e,
      Ye,
      typeof l == "function" ? l : Pa
    );
  }
  function zp(e, t, a, l, s) {
    if (hc(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var n = {
        payload: s,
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
      L.T !== null ? a(!0) : n.isTransition = !1, l(n), a = t.pending, a === null ? (n.next = t.pending = n, sd(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function sd(e, t) {
    var a = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var n = L.T, o = {};
      L.T = o;
      try {
        var h = a(s, l), S = L.S;
        S !== null && S(o, h), id(e, t, h);
      } catch (T) {
        nr(e, t, T);
      } finally {
        n !== null && o.types !== null && (n.types = o.types), L.T = n;
      }
    } else
      try {
        n = a(s, l), id(e, t, n);
      } catch (T) {
        nr(e, t, T);
      }
  }
  function id(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        nd(e, t, l);
      },
      function(l) {
        return nr(e, t, l);
      }
    ) : nd(e, t, a);
  }
  function nd(e, t, a) {
    t.status = "fulfilled", t.value = a, cd(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, sd(e, a)));
  }
  function nr(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, cd(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function cd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ud(e, t) {
    return t;
  }
  function rd(e, t) {
    if (Ce) {
      var a = Ve.formState;
      if (a !== null) {
        e: {
          var l = be;
          if (Ce) {
            if (Ze) {
              t: {
                for (var s = Ze, n = da; s.nodeType !== 8; ) {
                  if (!n) {
                    s = null;
                    break t;
                  }
                  if (s = ha(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                n = s.data, s = n === "F!" || n === "F" ? s : null;
              }
              if (s) {
                Ze = ha(
                  s.nextSibling
                ), l = s.data === "F!";
                break e;
              }
            }
            jl(l);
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
      lastRenderedReducer: ud,
      lastRenderedState: t
    }, a.queue = l, a = Td.bind(
      null,
      be,
      l
    ), l.dispatch = a, l = ir(!1), n = dr.bind(
      null,
      be,
      !1,
      l.queue
    ), l = Ut(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, a = zp.bind(
      null,
      be,
      s,
      n,
      a
    ), s.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function od(e) {
    var t = at();
    return fd(t, Ye, e);
  }
  function fd(e, t, a) {
    if (t = lr(
      e,
      t,
      ud
    )[0], e = fc(Pa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Qi(t);
      } catch (o) {
        throw o === Ys ? tc : o;
      }
    else l = t;
    t = at();
    var s = t.queue, n = s.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, Zs(
      9,
      { destroy: void 0 },
      Mp.bind(null, s, a),
      null
    )), [l, n, e];
  }
  function Mp(e, t) {
    e.action = t;
  }
  function dd(e) {
    var t = at(), a = Ye;
    if (a !== null)
      return fd(t, a, e);
    at(), t = t.memoizedState, a = at();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Zs(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = be.updateQueue, t === null && (t = rc(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function md() {
    return at().memoizedState;
  }
  function dc(e, t, a, l) {
    var s = Ut();
    be.flags |= e, s.memoizedState = Zs(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function mc(e, t, a, l) {
    var s = at();
    l = l === void 0 ? null : l;
    var n = s.memoizedState.inst;
    Ye !== null && l !== null && Wu(l, Ye.memoizedState.deps) ? s.memoizedState = Zs(t, n, a, l) : (be.flags |= e, s.memoizedState = Zs(
      1 | t,
      n,
      a,
      l
    ));
  }
  function hd(e, t) {
    dc(8390656, 8, e, t);
  }
  function cr(e, t) {
    mc(2048, 8, e, t);
  }
  function Bp(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = rc(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function pd(e) {
    var t = at().memoizedState;
    return Bp({ ref: t, nextImpl: e }), function() {
      if ((Le & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function gd(e, t) {
    return mc(4, 2, e, t);
  }
  function yd(e, t) {
    return mc(4, 4, e, t);
  }
  function vd(e, t) {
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
  function bd(e, t, a) {
    a = a != null ? a.concat([e]) : null, mc(4, 4, vd.bind(null, t, e), a);
  }
  function ur() {
  }
  function xd(e, t) {
    var a = at();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Wu(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Sd(e, t) {
    var a = at();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Wu(t, l[1]))
      return l[0];
    if (l = e(), rs) {
      Gt(!0);
      try {
        e();
      } finally {
        Gt(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function rr(e, t, a) {
    return a === void 0 || (Ia & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = jm(), be.lanes |= e, Ml |= e, a);
  }
  function jd(e, t, a, l) {
    return It(a, t) ? a : Qs.current !== null ? (e = rr(e, a, l), It(e, t) || (ot = !0), e) : (Ia & 42) === 0 || (Ia & 1073741824) !== 0 && (Ae & 261930) === 0 ? (ot = !0, e.memoizedState = a) : (e = jm(), be.lanes |= e, Ml |= e, t);
  }
  function wd(e, t, a, l, s) {
    var n = W.p;
    W.p = n !== 0 && 8 > n ? n : 8;
    var o = L.T, h = {};
    L.T = h, dr(e, !1, t, a);
    try {
      var S = s(), T = L.S;
      if (T !== null && T(h, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var Y = Cp(
          S,
          l
        );
        Vi(
          e,
          t,
          Y,
          sa(e)
        );
      } else
        Vi(
          e,
          t,
          l,
          sa(e)
        );
    } catch (X) {
      Vi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: X },
        sa()
      );
    } finally {
      W.p = n, o !== null && h.types !== null && (o.types = h.types), L.T = o;
    }
  }
  function kp() {
  }
  function or(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = Ed(e).queue;
    wd(
      e,
      s,
      t,
      ce,
      a === null ? kp : function() {
        return Ad(e), a(l);
      }
    );
  }
  function Ed(e) {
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
  function Ad(e) {
    var t = Ed(e);
    t.next === null && (t = e.alternate.memoizedState), Vi(
      e,
      t.next.queue,
      {},
      sa()
    );
  }
  function fr() {
    return Et(un);
  }
  function Dd() {
    return at().memoizedState;
  }
  function Cd() {
    return at().memoizedState;
  }
  function Lp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = sa();
          e = Al(a);
          var l = Dl(t, e, a);
          l !== null && (Jt(l, t, a), qi(l, t, a)), t = { cache: Hu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rp(e, t, a) {
    var l = sa();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, hc(e) ? Nd(t, a) : (a = Nu(e, t, a, l), a !== null && (Jt(a, e, l), zd(a, t, l)));
  }
  function Td(e, t, a) {
    var l = sa();
    Vi(e, t, a, l);
  }
  function Vi(e, t, a, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (hc(e)) Nd(t, s);
    else {
      var n = e.alternate;
      if (e.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var o = t.lastRenderedState, h = n(o, a);
          if (s.hasEagerState = !0, s.eagerState = h, It(h, o))
            return Kn(e, t, s, 0), Ve === null && $n(), !1;
        } catch {
        } finally {
        }
      if (a = Nu(e, t, s, l), a !== null)
        return Jt(a, e, l), zd(a, t, l), !0;
    }
    return !1;
  }
  function dr(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Vr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, hc(e)) {
      if (t) throw Error(r(479));
    } else
      t = Nu(
        e,
        a,
        l,
        2
      ), t !== null && Jt(t, e, 2);
  }
  function hc(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function Nd(e, t) {
    Vs = cc = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function zd(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, bi(e, a);
    }
  }
  var Xi = {
    readContext: Et,
    use: oc,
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
  Xi.useEffectEvent = Ie;
  var Md = {
    readContext: Et,
    use: oc,
    useCallback: function(e, t) {
      return Ut().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Et,
    useEffect: hd,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, dc(
        4194308,
        4,
        vd.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return dc(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      dc(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ut();
      t = t === void 0 ? null : t;
      var l = e();
      if (rs) {
        Gt(!0);
        try {
          e();
        } finally {
          Gt(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Ut();
      if (a !== void 0) {
        var s = a(t);
        if (rs) {
          Gt(!0);
          try {
            a(t);
          } finally {
            Gt(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = Rp.bind(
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
      e = ir(e);
      var t = e.queue, a = Td.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: ur,
    useDeferredValue: function(e, t) {
      var a = Ut();
      return rr(a, e, t);
    },
    useTransition: function() {
      var e = ir(!1);
      return e = wd.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), Ut().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = be, s = Ut();
      if (Ce) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), Ve === null)
          throw Error(r(349));
        (Ae & 127) !== 0 || If(l, t, a);
      }
      s.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return s.queue = n, hd(ed.bind(null, l, n, e), [
        e
      ]), l.flags |= 2048, Zs(
        9,
        { destroy: void 0 },
        Pf.bind(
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
        var a = Na, l = Ta;
        a = (l & ~(1 << 32 - Tt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = uc++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Tp++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: fr,
    useFormState: rd,
    useActionState: rd,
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
      return t.queue = a, t = dr.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: ar,
    useCacheRefresh: function() {
      return Ut().memoizedState = Lp.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = Ut(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Le & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, mr = {
    readContext: Et,
    use: oc,
    useCallback: xd,
    useContext: Et,
    useEffect: cr,
    useImperativeHandle: bd,
    useInsertionEffect: gd,
    useLayoutEffect: yd,
    useMemo: Sd,
    useReducer: fc,
    useRef: md,
    useState: function() {
      return fc(Pa);
    },
    useDebugValue: ur,
    useDeferredValue: function(e, t) {
      var a = at();
      return jd(
        a,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = fc(Pa)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Qi(e),
        t
      ];
    },
    useSyncExternalStore: Wf,
    useId: Dd,
    useHostTransitionStatus: fr,
    useFormState: od,
    useActionState: od,
    useOptimistic: function(e, t) {
      var a = at();
      return ld(a, Ye, e, t);
    },
    useMemoCache: ar,
    useCacheRefresh: Cd
  };
  mr.useEffectEvent = pd;
  var Bd = {
    readContext: Et,
    use: oc,
    useCallback: xd,
    useContext: Et,
    useEffect: cr,
    useImperativeHandle: bd,
    useInsertionEffect: gd,
    useLayoutEffect: yd,
    useMemo: Sd,
    useReducer: sr,
    useRef: md,
    useState: function() {
      return sr(Pa);
    },
    useDebugValue: ur,
    useDeferredValue: function(e, t) {
      var a = at();
      return Ye === null ? rr(a, e, t) : jd(
        a,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = sr(Pa)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Qi(e),
        t
      ];
    },
    useSyncExternalStore: Wf,
    useId: Dd,
    useHostTransitionStatus: fr,
    useFormState: dd,
    useActionState: dd,
    useOptimistic: function(e, t) {
      var a = at();
      return Ye !== null ? ld(a, Ye, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: ar,
    useCacheRefresh: Cd
  };
  Bd.useEffectEvent = pd;
  function hr(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : x({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var pr = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = sa(), s = Al(l);
      s.payload = t, a != null && (s.callback = a), t = Dl(e, s, l), t !== null && (Jt(t, e, l), qi(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = sa(), s = Al(l);
      s.tag = 1, s.payload = t, a != null && (s.callback = a), t = Dl(e, s, l), t !== null && (Jt(t, e, l), qi(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = sa(), l = Al(a);
      l.tag = 2, t != null && (l.callback = t), t = Dl(e, l, a), t !== null && (Jt(t, e, a), qi(t, e, a));
    }
  };
  function kd(e, t, a, l, s, n, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, n, o) : t.prototype && t.prototype.isPureReactComponent ? !Mi(a, l) || !Mi(s, n) : !0;
  }
  function Ld(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && pr.enqueueReplaceState(t, t.state, null);
  }
  function os(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = x({}, a));
      for (var s in e)
        a[s] === void 0 && (a[s] = e[s]);
    }
    return a;
  }
  function Rd(e) {
    Zn(e);
  }
  function Od(e) {
    console.error(e);
  }
  function _d(e) {
    Zn(e);
  }
  function pc(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Ud(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function gr(e, t, a) {
    return a = Al(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      pc(e, t);
    }, a;
  }
  function qd(e) {
    return e = Al(e), e.tag = 3, e;
  }
  function Hd(e, t, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var n = l.value;
      e.payload = function() {
        return s(n);
      }, e.callback = function() {
        Ud(t, a, l);
      };
    }
    var o = a.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
      Ud(t, a, l), typeof s != "function" && (Bl === null ? Bl = /* @__PURE__ */ new Set([this]) : Bl.add(this));
      var h = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Op(e, t, a, l, s) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Us(
        t,
        a,
        s,
        !0
      ), a = ea.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return ma === null ? Cc() : a.alternate === null && Pe === 0 && (Pe = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === ac ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Yr(e, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === ac ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Yr(e, l, s)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return Yr(e, l, s), Cc(), !1;
    }
    if (Ce)
      return t = ea.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Ru && (e = Error(r(422), { cause: l }), Li(ra(e, a)))) : (l !== Ru && (t = Error(r(423), {
        cause: l
      }), Li(
        ra(t, a)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = ra(l, a), s = gr(
        e.stateNode,
        l,
        s
      ), Zu(e, s), Pe !== 4 && (Pe = 2)), !1;
    var n = Error(r(520), { cause: l });
    if (n = ra(n, a), Pi === null ? Pi = [n] : Pi.push(n), Pe !== 4 && (Pe = 2), t === null) return !0;
    l = ra(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = s & -s, a.lanes |= e, e = gr(a.stateNode, l, e), Zu(a, e), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Bl === null || !Bl.has(n))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = qd(s), Hd(
              s,
              e,
              a,
              l
            ), Zu(a, s), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var yr = Error(r(461)), ot = !1;
  function At(e, t, a, l) {
    t.child = e === null ? Vf(t, null, a, l) : us(
      t,
      e.child,
      a,
      l
    );
  }
  function Yd(e, t, a, l, s) {
    a = a.render;
    var n = t.ref;
    if ("ref" in l) {
      var o = {};
      for (var h in l)
        h !== "ref" && (o[h] = l[h]);
    } else o = l;
    return ss(t), l = Iu(
      e,
      t,
      a,
      o,
      n,
      s
    ), h = Pu(), e !== null && !ot ? (er(e, t, s), el(e, t, s)) : (Ce && h && ku(t), t.flags |= 1, At(e, t, l, s), t.child);
  }
  function Gd(e, t, a, l, s) {
    if (e === null) {
      var n = a.type;
      return typeof n == "function" && !zu(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, Qd(
        e,
        t,
        n,
        l,
        s
      )) : (e = Fn(
        a.type,
        null,
        l,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (n = e.child, !Ar(e, s)) {
      var o = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Mi, a(o, l) && e.ref === t.ref)
        return el(e, t, s);
    }
    return t.flags |= 1, e = Ka(n, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qd(e, t, a, l, s) {
    if (e !== null) {
      var n = e.memoizedProps;
      if (Mi(n, l) && e.ref === t.ref)
        if (ot = !1, t.pendingProps = l = n, Ar(e, s))
          (e.flags & 131072) !== 0 && (ot = !0);
        else
          return t.lanes = e.lanes, el(e, t, s);
    }
    return vr(
      e,
      t,
      a,
      l,
      s
    );
  }
  function Vd(e, t, a, l) {
    var s = l.children, n = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, s = 0; l !== null; )
            s = s | l.lanes | l.childLanes, l = l.sibling;
          l = s & ~n;
        } else l = 0, t.child = null;
        return Xd(
          e,
          t,
          n,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ec(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? $f(t, n) : Ku(), Kf(t);
      else
        return l = t.lanes = 536870912, Xd(
          e,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          l
        );
    } else
      n !== null ? (ec(t, n.cachePool), $f(t, n), Tl(), t.memoizedState = null) : (e !== null && ec(t, null), Ku(), Tl());
    return At(e, t, s, a), t.child;
  }
  function Zi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Xd(e, t, a, l, s) {
    var n = Gu();
    return n = n === null ? null : { parent: ut._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, e !== null && ec(t, null), Ku(), Kf(t), e !== null && Us(e, t, l, !0), t.childLanes = s, null;
  }
  function gc(e, t) {
    return t = vc(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Zd(e, t, a) {
    return us(t, e.child, null, a), e = gc(t, t.pendingProps), e.flags |= 2, ta(t), t.memoizedState = null, e;
  }
  function _p(e, t, a) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ce) {
        if (l.mode === "hidden")
          return e = gc(t, l), t.lanes = 536870912, Zi(null, e);
        if (Fu(t), (e = Ze) ? (e = sh(
          e,
          da
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: xl !== null ? { id: Ta, overflow: Na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Nf(e), a.return = t, t.child = a, wt = t, Ze = null)) : e = null, e === null) throw jl(t);
        return t.lanes = 536870912, null;
      }
      return gc(t, l);
    }
    var n = e.memoizedState;
    if (n !== null) {
      var o = n.dehydrated;
      if (Fu(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Zd(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ot || Us(e, t, a, !1), s = (a & e.childLanes) !== 0, ot || s) {
        if (l = Ve, l !== null && (o = Je(l, a), o !== 0 && o !== n.retryLane))
          throw n.retryLane = o, es(e, o), Jt(l, e, o), yr;
        Cc(), t = Zd(
          e,
          t,
          a
        );
      } else
        e = n.treeContext, Ze = ha(o.nextSibling), wt = t, Ce = !0, Sl = null, da = !1, e !== null && Bf(t, e), t = gc(t, l), t.flags |= 4096;
      return t;
    }
    return e = Ka(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function yc(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function vr(e, t, a, l, s) {
    return ss(t), a = Iu(
      e,
      t,
      a,
      l,
      void 0,
      s
    ), l = Pu(), e !== null && !ot ? (er(e, t, s), el(e, t, s)) : (Ce && l && ku(t), t.flags |= 1, At(e, t, a, s), t.child);
  }
  function $d(e, t, a, l, s, n) {
    return ss(t), t.updateQueue = null, a = Ff(
      t,
      l,
      a,
      s
    ), Jf(e), l = Pu(), e !== null && !ot ? (er(e, t, n), el(e, t, n)) : (Ce && l && ku(t), t.flags |= 1, At(e, t, a, n), t.child);
  }
  function Kd(e, t, a, l, s) {
    if (ss(t), t.stateNode === null) {
      var n = Ls, o = a.contextType;
      typeof o == "object" && o !== null && (n = Et(o)), n = new a(l, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = pr, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = l, n.state = t.memoizedState, n.refs = {}, Vu(t), o = a.contextType, n.context = typeof o == "object" && o !== null ? Et(o) : Ls, n.state = t.memoizedState, o = a.getDerivedStateFromProps, typeof o == "function" && (hr(
        t,
        a,
        o,
        l
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (o = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), o !== n.state && pr.enqueueReplaceState(n, n.state, null), Yi(t, l, n, s), Hi(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      n = t.stateNode;
      var h = t.memoizedProps, S = os(a, h);
      n.props = S;
      var T = n.context, Y = a.contextType;
      o = Ls, typeof Y == "object" && Y !== null && (o = Et(Y));
      var X = a.getDerivedStateFromProps;
      Y = typeof X == "function" || typeof n.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, Y || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (h || T !== o) && Ld(
        t,
        n,
        l,
        o
      ), El = !1;
      var N = t.memoizedState;
      n.state = N, Yi(t, l, n, s), Hi(), T = t.memoizedState, h || N !== T || El ? (typeof X == "function" && (hr(
        t,
        a,
        X,
        l
      ), T = t.memoizedState), (S = El || kd(
        t,
        a,
        S,
        l,
        N,
        T,
        o
      )) ? (Y || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = T), n.props = l, n.state = T, n.context = o, l = S) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      n = t.stateNode, Xu(e, t), o = t.memoizedProps, Y = os(a, o), n.props = Y, X = t.pendingProps, N = n.context, T = a.contextType, S = Ls, typeof T == "object" && T !== null && (S = Et(T)), h = a.getDerivedStateFromProps, (T = typeof h == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (o !== X || N !== S) && Ld(
        t,
        n,
        l,
        S
      ), El = !1, N = t.memoizedState, n.state = N, Yi(t, l, n, s), Hi();
      var O = t.memoizedState;
      o !== X || N !== O || El || e !== null && e.dependencies !== null && In(e.dependencies) ? (typeof h == "function" && (hr(
        t,
        a,
        h,
        l
      ), O = t.memoizedState), (Y = El || kd(
        t,
        a,
        Y,
        l,
        N,
        O,
        S
      ) || e !== null && e.dependencies !== null && In(e.dependencies)) ? (T || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(l, O, S), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        l,
        O,
        S
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = O), n.props = l, n.state = O, n.context = S, l = Y) : (typeof n.componentDidUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return n = l, yc(e, t), l = (t.flags & 128) !== 0, n || l ? (n = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, e !== null && l ? (t.child = us(
      t,
      e.child,
      null,
      s
    ), t.child = us(
      t,
      null,
      a,
      s
    )) : At(e, t, a, s), t.memoizedState = n.state, e = t.child) : e = el(
      e,
      t,
      s
    ), e;
  }
  function Jd(e, t, a, l) {
    return as(), t.flags |= 256, At(e, t, a, l), t.child;
  }
  var br = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function xr(e) {
    return { baseLanes: e, cachePool: Uf() };
  }
  function Sr(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= la), e;
  }
  function Fd(e, t, a) {
    var l = t.pendingProps, s = !1, n = (t.flags & 128) !== 0, o;
    if ((o = n) || (o = e !== null && e.memoizedState === null ? !1 : (tt.current & 2) !== 0), o && (s = !0, t.flags &= -129), o = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ce) {
        if (s ? Cl(t) : Tl(), (e = Ze) ? (e = sh(
          e,
          da
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: xl !== null ? { id: Ta, overflow: Na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Nf(e), a.return = t, t.child = a, wt = t, Ze = null)) : e = null, e === null) throw jl(t);
        return lo(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var h = l.children;
      return l = l.fallback, s ? (Tl(), s = t.mode, h = vc(
        { mode: "hidden", children: h },
        s
      ), l = ts(
        l,
        s,
        a,
        null
      ), h.return = t, l.return = t, h.sibling = l, t.child = h, l = t.child, l.memoizedState = xr(a), l.childLanes = Sr(
        e,
        o,
        a
      ), t.memoizedState = br, Zi(null, l)) : (Cl(t), jr(t, h));
    }
    var S = e.memoizedState;
    if (S !== null && (h = S.dehydrated, h !== null)) {
      if (n)
        t.flags & 256 ? (Cl(t), t.flags &= -257, t = wr(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (Tl(), t.child = e.child, t.flags |= 128, t = null) : (Tl(), h = l.fallback, s = t.mode, l = vc(
          { mode: "visible", children: l.children },
          s
        ), h = ts(
          h,
          s,
          a,
          null
        ), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, us(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = xr(a), l.childLanes = Sr(
          e,
          o,
          a
        ), t.memoizedState = br, t = Zi(null, l));
      else if (Cl(t), lo(h)) {
        if (o = h.nextSibling && h.nextSibling.dataset, o) var T = o.dgst;
        o = T, l = Error(r(419)), l.stack = "", l.digest = o, Li({ value: l, source: null, stack: null }), t = wr(
          e,
          t,
          a
        );
      } else if (ot || Us(e, t, a, !1), o = (a & e.childLanes) !== 0, ot || o) {
        if (o = Ve, o !== null && (l = Je(o, a), l !== 0 && l !== S.retryLane))
          throw S.retryLane = l, es(e, l), Jt(o, e, l), yr;
        ao(h) || Cc(), t = wr(
          e,
          t,
          a
        );
      } else
        ao(h) ? (t.flags |= 192, t.child = e.child, t = null) : (e = S.treeContext, Ze = ha(
          h.nextSibling
        ), wt = t, Ce = !0, Sl = null, da = !1, e !== null && Bf(t, e), t = jr(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return s ? (Tl(), h = l.fallback, s = t.mode, S = e.child, T = S.sibling, l = Ka(S, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = S.subtreeFlags & 65011712, T !== null ? h = Ka(
      T,
      h
    ) : (h = ts(
      h,
      s,
      a,
      null
    ), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, Zi(null, l), l = t.child, h = e.child.memoizedState, h === null ? h = xr(a) : (s = h.cachePool, s !== null ? (S = ut._currentValue, s = s.parent !== S ? { parent: S, pool: S } : s) : s = Uf(), h = {
      baseLanes: h.baseLanes | a,
      cachePool: s
    }), l.memoizedState = h, l.childLanes = Sr(
      e,
      o,
      a
    ), t.memoizedState = br, Zi(e.child, l)) : (Cl(t), a = e.child, e = a.sibling, a = Ka(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function jr(e, t) {
    return t = vc(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function vc(e, t) {
    return e = Pt(22, e, null, t), e.lanes = 0, e;
  }
  function wr(e, t, a) {
    return us(t, e.child, null, a), e = jr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Wd(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Uu(e.return, t, a);
  }
  function Er(e, t, a, l, s, n) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: s,
      treeForkCount: n
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = l, o.tail = a, o.tailMode = s, o.treeForkCount = n);
  }
  function Id(e, t, a) {
    var l = t.pendingProps, s = l.revealOrder, n = l.tail;
    l = l.children;
    var o = tt.current, h = (o & 2) !== 0;
    if (h ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ae(tt, o), At(e, t, l, a), l = Ce ? ki : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Wd(e, a, t);
        else if (e.tag === 19)
          Wd(e, a, t);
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
    switch (s) {
      case "forwards":
        for (a = t.child, s = null; a !== null; )
          e = a.alternate, e !== null && nc(e) === null && (s = a), a = a.sibling;
        a = s, a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null), Er(
          t,
          !1,
          s,
          a,
          n,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && nc(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = a, a = s, s = e;
        }
        Er(
          t,
          !0,
          a,
          null,
          n,
          l
        );
        break;
      case "together":
        Er(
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
    if (e !== null && (t.dependencies = e.dependencies), Ml |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Us(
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
      for (e = t.child, a = Ka(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Ka(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Ar(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && In(e)));
  }
  function Up(e, t, a) {
    switch (t.tag) {
      case 3:
        st(t, t.stateNode.containerInfo), wl(t, ut, e.memoizedState.cache), as();
        break;
      case 27:
      case 5:
        ml(t);
        break;
      case 4:
        st(t, t.stateNode.containerInfo);
        break;
      case 10:
        wl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Fu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (Cl(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Fd(e, t, a) : (Cl(t), e = el(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        Cl(t);
        break;
      case 19:
        var s = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (Us(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), s) {
          if (l)
            return Id(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), ae(tt, tt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Vd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        wl(t, ut, e.memoizedState.cache);
    }
    return el(e, t, a);
  }
  function Pd(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ot = !0;
      else {
        if (!Ar(e, a) && (t.flags & 128) === 0)
          return ot = !1, Up(
            e,
            t,
            a
          );
        ot = (e.flags & 131072) !== 0;
      }
    else
      ot = !1, Ce && (t.flags & 1048576) !== 0 && Mf(t, ki, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = ns(t.elementType), t.type = e, typeof e == "function")
            zu(e) ? (l = os(e, l), t.tag = 1, t = Kd(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = vr(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === le) {
                t.tag = 11, t = Yd(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === H) {
                t.tag = 14, t = Gd(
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
        return vr(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, s = os(
          l,
          t.pendingProps
        ), Kd(
          e,
          t,
          l,
          s,
          a
        );
      case 3:
        e: {
          if (st(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var n = t.memoizedState;
          s = n.element, Xu(e, t), Yi(t, l, null, a);
          var o = t.memoizedState;
          if (l = o.cache, wl(t, ut, l), l !== n.cache && qu(
            t,
            [ut],
            a,
            !0
          ), Hi(), l = o.element, n.isDehydrated)
            if (n = {
              element: l,
              isDehydrated: !1,
              cache: o.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Jd(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== s) {
              s = ra(
                Error(r(424)),
                t
              ), Li(s), t = Jd(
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
              for (Ze = ha(e.firstChild), wt = t, Ce = !0, Sl = null, da = !0, a = Vf(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (as(), l === s) {
              t = el(
                e,
                t,
                a
              );
              break e;
            }
            At(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return yc(e, t), e === null ? (a = oh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Ce || (a = t.type, e = t.pendingProps, l = Lc(
          ve.current
        ).createElement(a), l[it] = t, l[jt] = e, Dt(l, a, e), nt(l), t.stateNode = l) : t.memoizedState = oh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ml(t), e === null && Ce && (l = t.stateNode = ch(
          t.type,
          t.pendingProps,
          ve.current
        ), wt = t, da = !0, s = Ze, Ol(t.type) ? (so = s, Ze = ha(l.firstChild)) : Ze = s), At(
          e,
          t,
          t.pendingProps.children,
          a
        ), yc(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ce && ((s = l = Ze) && (l = hg(
          l,
          t.type,
          t.pendingProps,
          da
        ), l !== null ? (t.stateNode = l, wt = t, Ze = ha(l.firstChild), da = !1, s = !0) : s = !1), s || jl(t)), ml(t), s = t.type, n = t.pendingProps, o = e !== null ? e.memoizedProps : null, l = n.children, Pr(s, n) ? l = null : o !== null && Pr(s, o) && (t.flags |= 32), t.memoizedState !== null && (s = Iu(
          e,
          t,
          Np,
          null,
          null,
          a
        ), un._currentValue = s), yc(e, t), At(e, t, l, a), t.child;
      case 6:
        return e === null && Ce && ((e = a = Ze) && (a = pg(
          a,
          t.pendingProps,
          da
        ), a !== null ? (t.stateNode = a, wt = t, Ze = null, e = !0) : e = !1), e || jl(t)), null;
      case 13:
        return Fd(e, t, a);
      case 4:
        return st(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = us(
          t,
          null,
          l,
          a
        ) : At(e, t, l, a), t.child;
      case 11:
        return Yd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return At(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return At(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return At(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, wl(t, t.type, l.value), At(e, t, l.children, a), t.child;
      case 9:
        return s = t.type._context, l = t.pendingProps.children, ss(t), s = Et(s), l = l(s), t.flags |= 1, At(e, t, l, a), t.child;
      case 14:
        return Gd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Qd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Id(e, t, a);
      case 31:
        return _p(e, t, a);
      case 22:
        return Vd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return ss(t), l = Et(ut), e === null ? (s = Gu(), s === null && (s = Ve, n = Hu(), s.pooledCache = n, n.refCount++, n !== null && (s.pooledCacheLanes |= a), s = n), t.memoizedState = { parent: l, cache: s }, Vu(t), wl(t, ut, s)) : ((e.lanes & a) !== 0 && (Xu(e, t), Yi(t, null, null, a), Hi()), s = e.memoizedState, n = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), wl(t, ut, l)) : (l = n.cache, wl(t, ut, l), l !== s.cache && qu(
          t,
          [ut],
          a,
          !0
        ))), At(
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
  function tl(e) {
    e.flags |= 4;
  }
  function Dr(e, t, a, l, s) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Dm()) e.flags |= 8192;
        else
          throw cs = ac, Qu;
    } else e.flags &= -16777217;
  }
  function em(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ph(t))
      if (Dm()) e.flags |= 8192;
      else
        throw cs = ac, Qu;
  }
  function bc(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Wt() : 536870912, e.lanes |= t, Fs |= t);
  }
  function $i(e, t) {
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
      for (var s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags & 65011712, l |= s.flags & 65011712, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function qp(e, t, a) {
    var l = t.pendingProps;
    switch (Lu(t), t.tag) {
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
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Wa(ut), Ne(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (_s(t) ? tl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ou())), $e(t), null;
      case 26:
        var s = t.type, n = t.memoizedState;
        return e === null ? (tl(t), n !== null ? ($e(t), em(t, n)) : ($e(t), Dr(
          t,
          s,
          null,
          l,
          a
        ))) : n ? n !== e.memoizedState ? (tl(t), $e(t), em(t, n)) : ($e(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && tl(t), $e(t), Dr(
          t,
          s,
          e,
          l,
          a
        )), null;
      case 27:
        if (Lt(t), a = ve.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && tl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return $e(t), null;
          }
          e = te.current, _s(t) ? kf(t) : (e = ch(s, l, a), t.stateNode = e, tl(t));
        }
        return $e(t), null;
      case 5:
        if (Lt(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && tl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return $e(t), null;
          }
          if (n = te.current, _s(t))
            kf(t);
          else {
            var o = Lc(
              ve.current
            );
            switch (n) {
              case 1:
                n = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                n = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    n = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    n = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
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
                    n = typeof l.is == "string" ? o.createElement(s, { is: l.is }) : o.createElement(s);
                }
            }
            n[it] = t, n[jt] = l;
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
            e: switch (Dt(n, s, l), s) {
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
        return $e(t), Dr(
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
            throw Error(r(166));
          if (e = ve.current, _s(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, s = wt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[it] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Fm(e.nodeValue, a)), e || jl(t, !0);
          } else
            e = Lc(e).createTextNode(
              l
            ), e[it] = t, t.stateNode = e;
        }
        return $e(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = _s(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[it] = t;
            } else
              as(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), e = !1;
          } else
            a = Ou(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (ta(t), t) : (ta(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return $e(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = _s(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[it] = t;
            } else
              as(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), s = !1;
          } else
            s = Ou(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (ta(t), t) : (ta(t), null);
        }
        return ta(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), n = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (n = l.memoizedState.cachePool.pool), n !== s && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), bc(t, t.updateQueue), $e(t), null);
      case 4:
        return Ne(), e === null && Kr(t.stateNode.containerInfo), $e(t), null;
      case 10:
        return Wa(t.type), $e(t), null;
      case 19:
        if (V(tt), l = t.memoizedState, l === null) return $e(t), null;
        if (s = (t.flags & 128) !== 0, n = l.rendering, n === null)
          if (s) $i(l, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (n = nc(e), n !== null) {
                  for (t.flags |= 128, $i(l, !1), e = n.updateQueue, t.updateQueue = e, bc(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Tf(a, e), a = a.sibling;
                  return ae(
                    tt,
                    tt.current & 1 | 2
                  ), Ce && Ja(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && mt() > Ec && (t.flags |= 128, s = !0, $i(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = nc(n), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, bc(t, e), $i(l, !0), l.tail === null && l.tailMode === "hidden" && !n.alternate && !Ce)
                return $e(t), null;
            } else
              2 * mt() - l.renderingStartTime > Ec && a !== 536870912 && (t.flags |= 128, s = !0, $i(l, !1), t.lanes = 4194304);
          l.isBackwards ? (n.sibling = t.child, t.child = n) : (e = l.last, e !== null ? e.sibling = n : t.child = n, l.last = n);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = mt(), e.sibling = null, a = tt.current, ae(
          tt,
          s ? a & 1 | 2 : a & 1
        ), Ce && Ja(t, l.treeForkCount), e) : ($e(t), null);
      case 22:
      case 23:
        return ta(t), Ju(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), a = t.updateQueue, a !== null && bc(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && V(is), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Wa(ut), $e(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(r(156, t.tag));
  }
  function Hp(e, t) {
    switch (Lu(t), t.tag) {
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
            throw Error(r(340));
          as();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (ta(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          as();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return V(tt), null;
      case 4:
        return Ne(), null;
      case 10:
        return Wa(t.type), null;
      case 22:
      case 23:
        return ta(t), Ju(), e !== null && V(is), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Wa(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function tm(e, t) {
    switch (Lu(t), t.tag) {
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
        V(tt);
        break;
      case 10:
        Wa(t.type);
        break;
      case 22:
      case 23:
        ta(t), Ju(), e !== null && V(is);
        break;
      case 24:
        Wa(ut);
    }
  }
  function Ki(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var n = a.create, o = a.inst;
            l = n(), o.destroy = l;
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (h) {
      qe(t, t.return, h);
    }
  }
  function Nl(e, t, a) {
    try {
      var l = t.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var n = s.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            var o = l.inst, h = o.destroy;
            if (h !== void 0) {
              o.destroy = void 0, s = t;
              var S = a, T = h;
              try {
                T();
              } catch (Y) {
                qe(
                  s,
                  S,
                  Y
                );
              }
            }
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (Y) {
      qe(t, t.return, Y);
    }
  }
  function am(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Zf(t, a);
      } catch (l) {
        qe(e, e.return, l);
      }
    }
  }
  function lm(e, t, a) {
    a.props = os(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      qe(e, t, l);
    }
  }
  function Ji(e, t) {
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
    } catch (s) {
      qe(e, t, s);
    }
  }
  function za(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          qe(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          qe(e, t, s);
        }
      else a.current = null;
  }
  function sm(e) {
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
    } catch (s) {
      qe(e, e.return, s);
    }
  }
  function Cr(e, t, a) {
    try {
      var l = e.stateNode;
      ug(l, e.type, a, t), l[jt] = t;
    } catch (s) {
      qe(e, e.return, s);
    }
  }
  function im(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ol(e.type) || e.tag === 4;
  }
  function Tr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || im(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ol(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Nr(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Za));
    else if (l !== 4 && (l === 27 && Ol(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Nr(e, t, a), e = e.sibling; e !== null; )
        Nr(e, t, a), e = e.sibling;
  }
  function xc(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && Ol(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (xc(e, t, a), e = e.sibling; e !== null; )
        xc(e, t, a), e = e.sibling;
  }
  function nm(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      Dt(t, l, a), t[it] = e, t[jt] = a;
    } catch (n) {
      qe(e, e.return, n);
    }
  }
  var al = !1, ft = !1, zr = !1, cm = typeof WeakSet == "function" ? WeakSet : Set, bt = null;
  function Yp(e, t) {
    if (e = e.containerInfo, Wr = Yc, e = bf(e), wu(e)) {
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
            var s = l.anchorOffset, n = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, n.nodeType;
            } catch {
              a = null;
              break e;
            }
            var o = 0, h = -1, S = -1, T = 0, Y = 0, X = e, N = null;
            t: for (; ; ) {
              for (var O; X !== a || s !== 0 && X.nodeType !== 3 || (h = o + s), X !== n || l !== 0 && X.nodeType !== 3 || (S = o + l), X.nodeType === 3 && (o += X.nodeValue.length), (O = X.firstChild) !== null; )
                N = X, X = O;
              for (; ; ) {
                if (X === e) break t;
                if (N === a && ++T === s && (h = o), N === n && ++Y === l && (S = o), (O = X.nextSibling) !== null) break;
                X = N, N = X.parentNode;
              }
              X = O;
            }
            a = h === -1 || S === -1 ? null : { start: h, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Ir = { focusedElem: e, selectionRange: a }, Yc = !1, bt = t; bt !== null; )
      if (t = bt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, bt = e;
      else
        for (; bt !== null; ) {
          switch (t = bt, n = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  s = e[a], s.ref.impl = s.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && n !== null) {
                e = void 0, a = t, s = n.memoizedProps, n = n.memoizedState, l = a.stateNode;
                try {
                  var ie = os(
                    a.type,
                    s
                  );
                  e = l.getSnapshotBeforeUpdate(
                    ie,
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
                  to(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      to(e);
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
  function um(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        sl(e, a), l & 4 && Ki(5, a);
        break;
      case 1:
        if (sl(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (o) {
              qe(a, a.return, o);
            }
          else {
            var s = os(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                s,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              qe(
                a,
                a.return,
                o
              );
            }
          }
        l & 64 && am(a), l & 512 && Ji(a, a.return);
        break;
      case 3:
        if (sl(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            Zf(e, t);
          } catch (o) {
            qe(a, a.return, o);
          }
        }
        break;
      case 27:
        t === null && l & 4 && nm(a);
      case 26:
      case 5:
        sl(e, a), t === null && l & 4 && sm(a), l & 512 && Ji(a, a.return);
        break;
      case 12:
        sl(e, a);
        break;
      case 31:
        sl(e, a), l & 4 && fm(e, a);
        break;
      case 13:
        sl(e, a), l & 4 && dm(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Fp.bind(
          null,
          a
        ), gg(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || al, !l) {
          t = t !== null && t.memoizedState !== null || ft, s = al;
          var n = ft;
          al = l, (ft = t) && !n ? il(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : sl(e, a), al = s, ft = n;
        }
        break;
      case 30:
        break;
      default:
        sl(e, a);
    }
  }
  function rm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, rm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Si(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Xt = !1;
  function ll(e, t, a) {
    for (a = a.child; a !== null; )
      om(e, t, a), a = a.sibling;
  }
  function om(e, t, a) {
    if (St && typeof St.onCommitFiberUnmount == "function")
      try {
        St.onCommitFiberUnmount(pl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        ft || za(a, t), ll(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ft || za(a, t);
        var l = Ke, s = Xt;
        Ol(a.type) && (Ke = a.stateNode, Xt = !1), ll(
          e,
          t,
          a
        ), sn(a.stateNode), Ke = l, Xt = s;
        break;
      case 5:
        ft || za(a, t);
      case 6:
        if (l = Ke, s = Xt, Ke = null, ll(
          e,
          t,
          a
        ), Ke = l, Xt = s, Ke !== null)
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
        Ke !== null && (Xt ? (e = Ke, ah(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), si(e)) : ah(Ke, a.stateNode));
        break;
      case 4:
        l = Ke, s = Xt, Ke = a.stateNode.containerInfo, Xt = !0, ll(
          e,
          t,
          a
        ), Ke = l, Xt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Nl(2, a, t), ft || Nl(4, a, t), ll(
          e,
          t,
          a
        );
        break;
      case 1:
        ft || (za(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && lm(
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
        ft = (l = ft) || a.memoizedState !== null, ll(
          e,
          t,
          a
        ), ft = l;
        break;
      default:
        ll(
          e,
          t,
          a
        );
    }
  }
  function fm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        si(e);
      } catch (a) {
        qe(t, t.return, a);
      }
    }
  }
  function dm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        si(e);
      } catch (a) {
        qe(t, t.return, a);
      }
  }
  function Gp(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new cm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new cm()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Sc(e, t) {
    var a = Gp(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = Wp.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Zt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l], n = e, o = t, h = o;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (Ol(h.type)) {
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
        if (Ke === null) throw Error(r(160));
        om(n, o, s), Ke = null, Xt = !1, n = s.alternate, n !== null && (n.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        mm(t, e), t = t.sibling;
  }
  var ja = null;
  function mm(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Zt(t, e), $t(e), l & 4 && (Nl(3, e, e.return), Ki(3, e), Nl(5, e, e.return));
        break;
      case 1:
        Zt(t, e), $t(e), l & 512 && (ft || a === null || za(a, a.return)), l & 64 && al && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var s = ja;
        if (Zt(t, e), $t(e), l & 512 && (ft || a === null || za(a, a.return)), l & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, s = s.ownerDocument || s;
                  t: switch (l) {
                    case "title":
                      n = s.getElementsByTagName("title")[0], (!n || n[Ca] || n[it] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = s.createElement(l), s.head.insertBefore(
                        n,
                        s.querySelector("head > title")
                      )), Dt(n, l, a), n[it] = e, nt(n), l = n;
                      break e;
                    case "link":
                      var o = mh(
                        "link",
                        "href",
                        s
                      ).get(l + (a.href || ""));
                      if (o) {
                        for (var h = 0; h < o.length; h++)
                          if (n = o[h], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            o.splice(h, 1);
                            break t;
                          }
                      }
                      n = s.createElement(l), Dt(n, l, a), s.head.appendChild(n);
                      break;
                    case "meta":
                      if (o = mh(
                        "meta",
                        "content",
                        s
                      ).get(l + (a.content || ""))) {
                        for (h = 0; h < o.length; h++)
                          if (n = o[h], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            o.splice(h, 1);
                            break t;
                          }
                      }
                      n = s.createElement(l), Dt(n, l, a), s.head.appendChild(n);
                      break;
                    default:
                      throw Error(r(468, l));
                  }
                  n[it] = e, nt(n), l = n;
                }
                e.stateNode = l;
              } else
                hh(
                  s,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = dh(
                s,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, l === null ? hh(
              s,
              e.type,
              e.stateNode
            ) : dh(
              s,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Cr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Zt(t, e), $t(e), l & 512 && (ft || a === null || za(a, a.return)), a !== null && l & 4 && Cr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Zt(t, e), $t(e), l & 512 && (ft || a === null || za(a, a.return)), e.flags & 32) {
          s = e.stateNode;
          try {
            Re(s, "");
          } catch (ie) {
            qe(e, e.return, ie);
          }
        }
        l & 4 && e.stateNode != null && (s = e.memoizedProps, Cr(
          e,
          s,
          a !== null ? a.memoizedProps : s
        )), l & 1024 && (zr = !0);
        break;
      case 6:
        if (Zt(t, e), $t(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (ie) {
            qe(e, e.return, ie);
          }
        }
        break;
      case 3:
        if (_c = null, s = ja, ja = Rc(t.containerInfo), Zt(t, e), ja = s, $t(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            si(t.containerInfo);
          } catch (ie) {
            qe(e, e.return, ie);
          }
        zr && (zr = !1, hm(e));
        break;
      case 4:
        l = ja, ja = Rc(
          e.stateNode.containerInfo
        ), Zt(t, e), $t(e), ja = l;
        break;
      case 12:
        Zt(t, e), $t(e);
        break;
      case 31:
        Zt(t, e), $t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Sc(e, l)));
        break;
      case 13:
        Zt(t, e), $t(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (wc = mt()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Sc(e, l)));
        break;
      case 22:
        s = e.memoizedState !== null;
        var S = a !== null && a.memoizedState !== null, T = al, Y = ft;
        if (al = T || s, ft = Y || S, Zt(t, e), ft = Y, al = T, $t(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, s && (a === null || S || al || ft || fs(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                S = a = t;
                try {
                  if (n = S.stateNode, s)
                    o = n.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
                  else {
                    h = S.stateNode;
                    var X = S.memoizedProps.style, N = X != null && X.hasOwnProperty("display") ? X.display : null;
                    h.style.display = N == null || typeof N == "boolean" ? "" : ("" + N).trim();
                  }
                } catch (ie) {
                  qe(S, S.return, ie);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                S = t;
                try {
                  S.stateNode.nodeValue = s ? "" : S.memoizedProps;
                } catch (ie) {
                  qe(S, S.return, ie);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                S = t;
                try {
                  var O = S.stateNode;
                  s ? lh(O, !0) : lh(S.stateNode, !1);
                } catch (ie) {
                  qe(S, S.return, ie);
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
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, Sc(e, a))));
        break;
      case 19:
        Zt(t, e), $t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Sc(e, l)));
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
          if (im(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var s = a.stateNode, n = Tr(e);
            xc(e, n, s);
            break;
          case 5:
            var o = a.stateNode;
            a.flags & 32 && (Re(o, ""), a.flags &= -33);
            var h = Tr(e);
            xc(e, h, o);
            break;
          case 3:
          case 4:
            var S = a.stateNode.containerInfo, T = Tr(e);
            Nr(
              e,
              T,
              S
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (Y) {
        qe(e, e.return, Y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        hm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function sl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        um(e, t.alternate, t), t = t.sibling;
  }
  function fs(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Nl(4, t, t.return), fs(t);
          break;
        case 1:
          za(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && lm(
            t,
            t.return,
            a
          ), fs(t);
          break;
        case 27:
          sn(t.stateNode);
        case 26:
        case 5:
          za(t, t.return), fs(t);
          break;
        case 22:
          t.memoizedState === null && fs(t);
          break;
        case 30:
          fs(t);
          break;
        default:
          fs(t);
      }
      e = e.sibling;
    }
  }
  function il(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, n = t, o = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          il(
            s,
            n,
            a
          ), Ki(4, n);
          break;
        case 1:
          if (il(
            s,
            n,
            a
          ), l = n, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (T) {
              qe(l, l.return, T);
            }
          if (l = n, s = l.updateQueue, s !== null) {
            var h = l.stateNode;
            try {
              var S = s.shared.hiddenCallbacks;
              if (S !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < S.length; s++)
                  Xf(S[s], h);
            } catch (T) {
              qe(l, l.return, T);
            }
          }
          a && o & 64 && am(n), Ji(n, n.return);
          break;
        case 27:
          nm(n);
        case 26:
        case 5:
          il(
            s,
            n,
            a
          ), a && l === null && o & 4 && sm(n), Ji(n, n.return);
          break;
        case 12:
          il(
            s,
            n,
            a
          );
          break;
        case 31:
          il(
            s,
            n,
            a
          ), a && o & 4 && fm(s, n);
          break;
        case 13:
          il(
            s,
            n,
            a
          ), a && o & 4 && dm(s, n);
          break;
        case 22:
          n.memoizedState === null && il(
            s,
            n,
            a
          ), Ji(n, n.return);
          break;
        case 30:
          break;
        default:
          il(
            s,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Mr(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Ri(a));
  }
  function Br(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ri(e));
  }
  function wa(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        pm(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function pm(e, t, a, l) {
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        wa(
          e,
          t,
          a,
          l
        ), s & 2048 && Ki(9, t);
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
        ), s & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ri(e)));
        break;
      case 12:
        if (s & 2048) {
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
        n = t.stateNode, o = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? wa(
          e,
          t,
          a,
          l
        ) : Fi(e, t) : n._visibility & 2 ? wa(
          e,
          t,
          a,
          l
        ) : (n._visibility |= 2, $s(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), s & 2048 && Mr(o, t);
        break;
      case 24:
        wa(
          e,
          t,
          a,
          l
        ), s & 2048 && Br(t.alternate, t);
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
  function $s(e, t, a, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = e, o = t, h = a, S = l, T = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          $s(
            n,
            o,
            h,
            S,
            s
          ), Ki(8, o);
          break;
        case 23:
          break;
        case 22:
          var Y = o.stateNode;
          o.memoizedState !== null ? Y._visibility & 2 ? $s(
            n,
            o,
            h,
            S,
            s
          ) : Fi(
            n,
            o
          ) : (Y._visibility |= 2, $s(
            n,
            o,
            h,
            S,
            s
          )), s && T & 2048 && Mr(
            o.alternate,
            o
          );
          break;
        case 24:
          $s(
            n,
            o,
            h,
            S,
            s
          ), s && T & 2048 && Br(o.alternate, o);
          break;
        default:
          $s(
            n,
            o,
            h,
            S,
            s
          );
      }
      t = t.sibling;
    }
  }
  function Fi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            Fi(a, l), s & 2048 && Mr(
              l.alternate,
              l
            );
            break;
          case 24:
            Fi(a, l), s & 2048 && Br(l.alternate, l);
            break;
          default:
            Fi(a, l);
        }
        t = t.sibling;
      }
  }
  var Wi = 8192;
  function Ks(e, t, a) {
    if (e.subtreeFlags & Wi)
      for (e = e.child; e !== null; )
        gm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function gm(e, t, a) {
    switch (e.tag) {
      case 26:
        Ks(
          e,
          t,
          a
        ), e.flags & Wi && e.memoizedState !== null && Tg(
          a,
          ja,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Ks(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = ja;
        ja = Rc(e.stateNode.containerInfo), Ks(
          e,
          t,
          a
        ), ja = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Wi, Wi = 16777216, Ks(
          e,
          t,
          a
        ), Wi = l) : Ks(
          e,
          t,
          a
        ));
        break;
      default:
        Ks(
          e,
          t,
          a
        );
    }
  }
  function ym(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ii(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, bm(
            l,
            e
          );
        }
      ym(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        vm(e), e = e.sibling;
  }
  function vm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ii(e), e.flags & 2048 && Nl(9, e, e.return);
        break;
      case 3:
        Ii(e);
        break;
      case 12:
        Ii(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, jc(e)) : Ii(e);
        break;
      default:
        Ii(e);
    }
  }
  function jc(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, bm(
            l,
            e
          );
        }
      ym(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Nl(8, t, t.return), jc(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, jc(t));
          break;
        default:
          jc(t);
      }
      e = e.sibling;
    }
  }
  function bm(e, t) {
    for (; bt !== null; ) {
      var a = bt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Nl(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Ri(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, bt = l;
      else
        e: for (a = e; bt !== null; ) {
          l = bt;
          var s = l.sibling, n = l.return;
          if (rm(l), l === a) {
            bt = null;
            break e;
          }
          if (s !== null) {
            s.return = n, bt = s;
            break e;
          }
          bt = n;
        }
    }
  }
  var Qp = {
    getCacheForType: function(e) {
      var t = Et(ut), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Et(ut).controller.signal;
    }
  }, Vp = typeof WeakMap == "function" ? WeakMap : Map, Le = 0, Ve = null, we = null, Ae = 0, Ue = 0, aa = null, zl = !1, Js = !1, kr = !1, nl = 0, Pe = 0, Ml = 0, ds = 0, Lr = 0, la = 0, Fs = 0, Pi = null, Kt = null, Rr = !1, wc = 0, xm = 0, Ec = 1 / 0, Ac = null, Bl = null, pt = 0, kl = null, Ws = null, cl = 0, Or = 0, _r = null, Sm = null, en = 0, Ur = null;
  function sa() {
    return (Le & 2) !== 0 && Ae !== 0 ? Ae & -Ae : L.T !== null ? Vr() : Nt();
  }
  function jm() {
    if (la === 0)
      if ((Ae & 536870912) === 0 || Ce) {
        var e = Ua;
        Ua <<= 1, (Ua & 3932160) === 0 && (Ua = 262144), la = e;
      } else la = 536870912;
    return e = ea.current, e !== null && (e.flags |= 32), la;
  }
  function Jt(e, t, a) {
    (e === Ve && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Is(e, 0), Ll(
      e,
      Ae,
      la,
      !1
    )), ht(e, a), ((Le & 2) === 0 || e !== Ve) && (e === Ve && ((Le & 2) === 0 && (ds |= a), Pe === 4 && Ll(
      e,
      Ae,
      la,
      !1
    )), Ma(e));
  }
  function wm(e, t, a) {
    if ((Le & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ya(e, t), s = l ? $p(e, t) : Hr(e, t, !0), n = l;
    do {
      if (s === 0) {
        Js && !l && Ll(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, n && !Xp(a)) {
          s = Hr(e, t, !1), n = !1;
          continue;
        }
        if (s === 2) {
          if (n = t, e.errorRecoveryDisabledLanes & n)
            var o = 0;
          else
            o = e.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            t = o;
            e: {
              var h = e;
              s = Pi;
              var S = h.current.memoizedState.isDehydrated;
              if (S && (Is(h, o).flags |= 256), o = Hr(
                h,
                o,
                !1
              ), o !== 2) {
                if (kr && !S) {
                  h.errorRecoveryDisabledLanes |= n, ds |= n, s = 4;
                  break e;
                }
                n = Kt, Kt = s, n !== null && (Kt === null ? Kt = n : Kt.push.apply(
                  Kt,
                  n
                ));
              }
              s = o;
            }
            if (n = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Is(e, 0), Ll(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, n = s, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ll(
                l,
                t,
                la,
                !zl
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
          if ((t & 62914560) === t && (s = wc + 300 - mt(), 10 < s)) {
            if (Ll(
              l,
              t,
              la,
              !zl
            ), Ss(l, 0, !0) !== 0) break e;
            cl = t, l.timeoutHandle = eh(
              Em.bind(
                null,
                l,
                a,
                Kt,
                Ac,
                Rr,
                t,
                la,
                ds,
                Fs,
                zl,
                n,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Em(
            l,
            a,
            Kt,
            Ac,
            Rr,
            t,
            la,
            ds,
            Fs,
            zl,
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
  function Em(e, t, a, l, s, n, o, h, S, T, Y, X, N, O) {
    if (e.timeoutHandle = -1, X = t.subtreeFlags, X & 8192 || (X & 16785408) === 16785408) {
      X = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Za
      }, gm(
        t,
        n,
        X
      );
      var ie = (n & 62914560) === n ? wc - mt() : (n & 4194048) === n ? xm - mt() : 0;
      if (ie = Ng(
        X,
        ie
      ), ie !== null) {
        cl = n, e.cancelPendingCommit = ie(
          Bm.bind(
            null,
            e,
            t,
            n,
            a,
            l,
            s,
            o,
            h,
            S,
            Y,
            X,
            null,
            N,
            O
          )
        ), Ll(e, n, o, !T);
        return;
      }
    }
    Bm(
      e,
      t,
      n,
      a,
      l,
      s,
      o,
      h,
      S
    );
  }
  function Xp(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var s = a[l], n = s.getSnapshot;
          s = s.value;
          try {
            if (!It(n(), s)) return !1;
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
  function Ll(e, t, a, l) {
    t &= ~Lr, t &= ~ds, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var n = 31 - Tt(s), o = 1 << n;
      l[n] = -1, s &= ~o;
    }
    a !== 0 && ws(e, a, t);
  }
  function Dc() {
    return (Le & 6) === 0 ? (tn(0), !1) : !0;
  }
  function qr() {
    if (we !== null) {
      if (Ue === 0)
        var e = we.return;
      else
        e = we, Fa = ls = null, tr(e), Gs = null, _i = 0, e = we;
      for (; e !== null; )
        tm(e.alternate, e), e = e.return;
      we = null;
    }
  }
  function Is(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, fg(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), cl = 0, qr(), Ve = e, we = a = Ka(e.current, null), Ae = t, Ue = 0, aa = null, zl = !1, Js = ya(e, t), kr = !1, Fs = la = Lr = ds = Ml = Pe = 0, Kt = Pi = null, Rr = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var s = 31 - Tt(l), n = 1 << s;
        t |= e[s], l &= ~n;
      }
    return nl = t, $n(), a;
  }
  function Am(e, t) {
    be = null, L.H = Xi, t === Ys || t === tc ? (t = Yf(), Ue = 3) : t === Qu ? (t = Yf(), Ue = 4) : Ue = t === yr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, aa = t, we === null && (Pe = 1, pc(
      e,
      ra(t, e.current)
    ));
  }
  function Dm() {
    var e = ea.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? ma === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === ma : !1;
  }
  function Cm() {
    var e = L.H;
    return L.H = Xi, e === null ? Xi : e;
  }
  function Tm() {
    var e = L.A;
    return L.A = Qp, e;
  }
  function Cc() {
    Pe = 4, zl || (Ae & 4194048) !== Ae && ea.current !== null || (Js = !0), (Ml & 134217727) === 0 && (ds & 134217727) === 0 || Ve === null || Ll(
      Ve,
      Ae,
      la,
      !1
    );
  }
  function Hr(e, t, a) {
    var l = Le;
    Le |= 2;
    var s = Cm(), n = Tm();
    (Ve !== e || Ae !== t) && (Ac = null, Is(e, t)), t = !1;
    var o = Pe;
    e: do
      try {
        if (Ue !== 0 && we !== null) {
          var h = we, S = aa;
          switch (Ue) {
            case 8:
              qr(), o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ea.current === null && (t = !0);
              var T = Ue;
              if (Ue = 0, aa = null, Ps(e, h, S, T), a && Js) {
                o = 0;
                break e;
              }
              break;
            default:
              T = Ue, Ue = 0, aa = null, Ps(e, h, S, T);
          }
        }
        Zp(), o = Pe;
        break;
      } catch (Y) {
        Am(e, Y);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Fa = ls = null, Le = l, L.H = s, L.A = n, we === null && (Ve = null, Ae = 0, $n()), o;
  }
  function Zp() {
    for (; we !== null; ) Nm(we);
  }
  function $p(e, t) {
    var a = Le;
    Le |= 2;
    var l = Cm(), s = Tm();
    Ve !== e || Ae !== t ? (Ac = null, Ec = mt() + 500, Is(e, t)) : Js = ya(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && we !== null) {
          t = we;
          var n = aa;
          t: switch (Ue) {
            case 1:
              Ue = 0, aa = null, Ps(e, t, n, 1);
              break;
            case 2:
            case 9:
              if (qf(n)) {
                Ue = 0, aa = null, zm(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || Ve !== e || (Ue = 7), Ma(e);
              }, n.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              qf(n) ? (Ue = 0, aa = null, zm(t)) : (Ue = 0, aa = null, Ps(e, t, n, 7));
              break;
            case 5:
              var o = null;
              switch (we.tag) {
                case 26:
                  o = we.memoizedState;
                case 5:
                case 27:
                  var h = we;
                  if (o ? ph(o) : h.stateNode.complete) {
                    Ue = 0, aa = null;
                    var S = h.sibling;
                    if (S !== null) we = S;
                    else {
                      var T = h.return;
                      T !== null ? (we = T, Tc(T)) : we = null;
                    }
                    break t;
                  }
              }
              Ue = 0, aa = null, Ps(e, t, n, 5);
              break;
            case 6:
              Ue = 0, aa = null, Ps(e, t, n, 6);
              break;
            case 8:
              qr(), Pe = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Kp();
        break;
      } catch (Y) {
        Am(e, Y);
      }
    while (!0);
    return Fa = ls = null, L.H = l, L.A = s, Le = a, we !== null ? 0 : (Ve = null, Ae = 0, $n(), Pe);
  }
  function Kp() {
    for (; we !== null && !Ra(); )
      Nm(we);
  }
  function Nm(e) {
    var t = Pd(e.alternate, e, nl);
    e.memoizedProps = e.pendingProps, t === null ? Tc(e) : we = t;
  }
  function zm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = $d(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = $d(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        tr(t);
      default:
        tm(a, t), t = we = Tf(t, nl), t = Pd(a, t, nl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Tc(e) : we = t;
  }
  function Ps(e, t, a, l) {
    Fa = ls = null, tr(t), Gs = null, _i = 0;
    var s = t.return;
    try {
      if (Op(
        e,
        s,
        t,
        a,
        Ae
      )) {
        Pe = 1, pc(
          e,
          ra(a, e.current)
        ), we = null;
        return;
      }
    } catch (n) {
      if (s !== null) throw we = s, n;
      Pe = 1, pc(
        e,
        ra(a, e.current)
      ), we = null;
      return;
    }
    t.flags & 32768 ? (Ce || l === 1 ? e = !0 : Js || (Ae & 536870912) !== 0 ? e = !1 : (zl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ea.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Mm(t, e)) : Tc(t);
  }
  function Tc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Mm(
          t,
          zl
        );
        return;
      }
      e = t.return;
      var a = qp(
        t.alternate,
        t,
        nl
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
    Pe === 0 && (Pe = 5);
  }
  function Mm(e, t) {
    do {
      var a = Hp(e.alternate, e);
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
    Pe = 6, we = null;
  }
  function Bm(e, t, a, l, s, n, o, h, S) {
    e.cancelPendingCommit = null;
    do
      Nc();
    while (pt !== 0);
    if ((Le & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      if (n = t.lanes | t.childLanes, n |= Tu, js(
        e,
        a,
        n,
        o,
        h,
        S
      ), e === Ve && (we = Ve = null, Ae = 0), Ws = t, kl = e, cl = a, Or = n, _r = s, Sm = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ip(hl, function() {
        return _m(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = L.T, L.T = null, s = W.p, W.p = 2, o = Le, Le |= 4;
        try {
          Yp(e, t, a);
        } finally {
          Le = o, W.p = s, L.T = l;
        }
      }
      pt = 1, km(), Lm(), Rm();
    }
  }
  function km() {
    if (pt === 1) {
      pt = 0;
      var e = kl, t = Ws, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = L.T, L.T = null;
        var l = W.p;
        W.p = 2;
        var s = Le;
        Le |= 4;
        try {
          mm(t, e);
          var n = Ir, o = bf(e.containerInfo), h = n.focusedElem, S = n.selectionRange;
          if (o !== h && h && h.ownerDocument && vf(
            h.ownerDocument.documentElement,
            h
          )) {
            if (S !== null && wu(h)) {
              var T = S.start, Y = S.end;
              if (Y === void 0 && (Y = T), "selectionStart" in h)
                h.selectionStart = T, h.selectionEnd = Math.min(
                  Y,
                  h.value.length
                );
              else {
                var X = h.ownerDocument || document, N = X && X.defaultView || window;
                if (N.getSelection) {
                  var O = N.getSelection(), ie = h.textContent.length, fe = Math.min(S.start, ie), Qe = S.end === void 0 ? fe : Math.min(S.end, ie);
                  !O.extend && fe > Qe && (o = Qe, Qe = fe, fe = o);
                  var D = yf(
                    h,
                    fe
                  ), w = yf(
                    h,
                    Qe
                  );
                  if (D && w && (O.rangeCount !== 1 || O.anchorNode !== D.node || O.anchorOffset !== D.offset || O.focusNode !== w.node || O.focusOffset !== w.offset)) {
                    var C = X.createRange();
                    C.setStart(D.node, D.offset), O.removeAllRanges(), fe > Qe ? (O.addRange(C), O.extend(w.node, w.offset)) : (C.setEnd(w.node, w.offset), O.addRange(C));
                  }
                }
              }
            }
            for (X = [], O = h; O = O.parentNode; )
              O.nodeType === 1 && X.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < X.length; h++) {
              var Q = X[h];
              Q.element.scrollLeft = Q.left, Q.element.scrollTop = Q.top;
            }
          }
          Yc = !!Wr, Ir = Wr = null;
        } finally {
          Le = s, W.p = l, L.T = a;
        }
      }
      e.current = t, pt = 2;
    }
  }
  function Lm() {
    if (pt === 2) {
      pt = 0;
      var e = kl, t = Ws, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = L.T, L.T = null;
        var l = W.p;
        W.p = 2;
        var s = Le;
        Le |= 4;
        try {
          um(e, t.alternate, t);
        } finally {
          Le = s, W.p = l, L.T = a;
        }
      }
      pt = 3;
    }
  }
  function Rm() {
    if (pt === 4 || pt === 3) {
      pt = 0, Oa();
      var e = kl, t = Ws, a = cl, l = Sm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? pt = 5 : (pt = 0, Ws = kl = null, Om(e, e.pendingLanes));
      var s = e.pendingLanes;
      if (s === 0 && (Bl = null), xi(a), t = t.stateNode, St && typeof St.onCommitFiberRoot == "function")
        try {
          St.onCommitFiberRoot(
            pl,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = L.T, s = W.p, W.p = 2, L.T = null;
        try {
          for (var n = e.onRecoverableError, o = 0; o < l.length; o++) {
            var h = l[o];
            n(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          L.T = t, W.p = s;
        }
      }
      (cl & 3) !== 0 && Nc(), Ma(e), s = e.pendingLanes, (a & 261930) !== 0 && (s & 42) !== 0 ? e === Ur ? en++ : (en = 0, Ur = e) : en = 0, tn(0);
    }
  }
  function Om(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ri(t)));
  }
  function Nc() {
    return km(), Lm(), Rm(), _m();
  }
  function _m() {
    if (pt !== 5) return !1;
    var e = kl, t = Or;
    Or = 0;
    var a = xi(cl), l = L.T, s = W.p;
    try {
      W.p = 32 > a ? 32 : a, L.T = null, a = _r, _r = null;
      var n = kl, o = cl;
      if (pt = 0, Ws = kl = null, cl = 0, (Le & 6) !== 0) throw Error(r(331));
      var h = Le;
      if (Le |= 4, vm(n.current), pm(
        n,
        n.current,
        o,
        a
      ), Le = h, tn(0, !1), St && typeof St.onPostCommitFiberRoot == "function")
        try {
          St.onPostCommitFiberRoot(pl, n);
        } catch {
        }
      return !0;
    } finally {
      W.p = s, L.T = l, Om(e, t);
    }
  }
  function Um(e, t, a) {
    t = ra(a, t), t = gr(e.stateNode, t, 2), e = Dl(e, t, 2), e !== null && (ht(e, 2), Ma(e));
  }
  function qe(e, t, a) {
    if (e.tag === 3)
      Um(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Um(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Bl === null || !Bl.has(l))) {
            e = ra(a, e), a = qd(2), l = Dl(t, a, 2), l !== null && (Hd(
              a,
              l,
              t,
              e
            ), ht(l, 2), Ma(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Yr(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Vp();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(a) || (kr = !0, s.add(a), e = Jp.bind(null, e, t, a), t.then(e, e));
  }
  function Jp(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ve === e && (Ae & a) === a && (Pe === 4 || Pe === 3 && (Ae & 62914560) === Ae && 300 > mt() - wc ? (Le & 2) === 0 && Is(e, 0) : Lr |= a, Fs === Ae && (Fs = 0)), Ma(e);
  }
  function qm(e, t) {
    t === 0 && (t = Wt()), e = es(e, t), e !== null && (ht(e, t), Ma(e));
  }
  function Fp(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), qm(e, a);
  }
  function Wp(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, s = e.memoizedState;
        s !== null && (a = s.retryLane);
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
    l !== null && l.delete(t), qm(e, a);
  }
  function Ip(e, t) {
    return bs(e, t);
  }
  var zc = null, ei = null, Gr = !1, Mc = !1, Qr = !1, Rl = 0;
  function Ma(e) {
    e !== ei && e.next === null && (ei === null ? zc = ei = e : ei = ei.next = e), Mc = !0, Gr || (Gr = !0, eg());
  }
  function tn(e, t) {
    if (!Qr && Mc) {
      Qr = !0;
      do
        for (var a = !1, l = zc; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var n = 0;
            else {
              var o = l.suspendedLanes, h = l.pingedLanes;
              n = (1 << 31 - Tt(42 | e) + 1) - 1, n &= s & ~(o & ~h), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, Qm(l, n));
          } else
            n = Ae, n = Ss(
              l,
              l === Ve ? n : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (n & 3) === 0 || ya(l, n) || (a = !0, Qm(l, n));
          l = l.next;
        }
      while (a);
      Qr = !1;
    }
  }
  function Pp() {
    Hm();
  }
  function Hm() {
    Mc = Gr = !1;
    var e = 0;
    Rl !== 0 && og() && (e = Rl);
    for (var t = mt(), a = null, l = zc; l !== null; ) {
      var s = l.next, n = Ym(l, t);
      n === 0 ? (l.next = null, a === null ? zc = s : a.next = s, s === null && (ei = a)) : (a = l, (e !== 0 || (n & 3) !== 0) && (Mc = !0)), l = s;
    }
    pt !== 0 && pt !== 5 || tn(e), Rl !== 0 && (Rl = 0);
  }
  function Ym(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, n = e.pendingLanes & -62914561; 0 < n; ) {
      var o = 31 - Tt(n), h = 1 << o, S = s[o];
      S === -1 ? ((h & a) === 0 || (h & l) !== 0) && (s[o] = cu(h, t)) : S <= t && (e.expiredLanes |= h), n &= ~h;
    }
    if (t = Ve, a = Ae, a = Ss(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && gi(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || ya(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && gi(l), xi(a)) {
        case 2:
        case 8:
          a = xs;
          break;
        case 32:
          a = hl;
          break;
        case 268435456:
          a = vi;
          break;
        default:
          a = hl;
      }
      return l = Gm.bind(null, e), a = bs(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && gi(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Gm(e, t) {
    if (pt !== 0 && pt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (Nc() && e.callbackNode !== a)
      return null;
    var l = Ae;
    return l = Ss(
      e,
      e === Ve ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (wm(e, l, t), Ym(e, mt()), e.callbackNode != null && e.callbackNode === a ? Gm.bind(null, e) : null);
  }
  function Qm(e, t) {
    if (Nc()) return null;
    wm(e, t, !0);
  }
  function eg() {
    dg(function() {
      (Le & 6) !== 0 ? bs(
        yi,
        Pp
      ) : Hm();
    });
  }
  function Vr() {
    if (Rl === 0) {
      var e = qs;
      e === 0 && (e = Kl, Kl <<= 1, (Kl & 261888) === 0 && (Kl = 256)), Rl = e;
    }
    return Rl;
  }
  function Vm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : qn("" + e);
  }
  function Xm(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function tg(e, t, a, l, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var n = Vm(
        (s[jt] || null).action
      ), o = l.submitter;
      o && (t = (t = o[jt] || null) ? Vm(t.formAction) : o.getAttribute("formAction"), t !== null && (n = t, o = null));
      var h = new Qn(
        "action",
        "action",
        null,
        l,
        s
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Rl !== 0) {
                  var S = o ? Xm(s, o) : new FormData(s);
                  or(
                    a,
                    {
                      pending: !0,
                      data: S,
                      method: s.method,
                      action: n
                    },
                    null,
                    S
                  );
                }
              } else
                typeof n == "function" && (h.preventDefault(), S = o ? Xm(s, o) : new FormData(s), or(
                  a,
                  {
                    pending: !0,
                    data: S,
                    method: s.method,
                    action: n
                  },
                  n,
                  S
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Xr = 0; Xr < Cu.length; Xr++) {
    var Zr = Cu[Xr], ag = Zr.toLowerCase(), lg = Zr[0].toUpperCase() + Zr.slice(1);
    Sa(
      ag,
      "on" + lg
    );
  }
  Sa(jf, "onAnimationEnd"), Sa(wf, "onAnimationIteration"), Sa(Ef, "onAnimationStart"), Sa("dblclick", "onDoubleClick"), Sa("focusin", "onFocus"), Sa("focusout", "onBlur"), Sa(bp, "onTransitionRun"), Sa(xp, "onTransitionStart"), Sa(Sp, "onTransitionCancel"), Sa(Af, "onTransitionEnd"), va("onMouseEnter", ["mouseout", "mouseover"]), va("onMouseLeave", ["mouseout", "mouseover"]), va("onPointerEnter", ["pointerout", "pointerover"]), va("onPointerLeave", ["pointerout", "pointerover"]), Va(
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
  var an = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), sg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(an)
  );
  function Zm(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], s = l.event;
      l = l.listeners;
      e: {
        var n = void 0;
        if (t)
          for (var o = l.length - 1; 0 <= o; o--) {
            var h = l[o], S = h.instance, T = h.currentTarget;
            if (h = h.listener, S !== n && s.isPropagationStopped())
              break e;
            n = h, s.currentTarget = T;
            try {
              n(s);
            } catch (Y) {
              Zn(Y);
            }
            s.currentTarget = null, n = S;
          }
        else
          for (o = 0; o < l.length; o++) {
            if (h = l[o], S = h.instance, T = h.currentTarget, h = h.listener, S !== n && s.isPropagationStopped())
              break e;
            n = h, s.currentTarget = T;
            try {
              n(s);
            } catch (Y) {
              Zn(Y);
            }
            s.currentTarget = null, n = S;
          }
      }
    }
  }
  function Ee(e, t) {
    var a = t[gl];
    a === void 0 && (a = t[gl] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || ($m(t, e, 2, !1), a.add(l));
  }
  function $r(e, t, a) {
    var l = 0;
    t && (l |= 4), $m(
      a,
      e,
      l,
      t
    );
  }
  var Bc = "_reactListening" + Math.random().toString(36).slice(2);
  function Kr(e) {
    if (!e[Bc]) {
      e[Bc] = !0, Ln.forEach(function(a) {
        a !== "selectionchange" && (sg.has(a) || $r(a, !1, e), $r(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Bc] || (t[Bc] = !0, $r("selectionchange", !1, t));
    }
  }
  function $m(e, t, a, l) {
    switch (jh(t)) {
      case 2:
        var s = Bg;
        break;
      case 8:
        s = kg;
        break;
      default:
        s = ro;
    }
    a = s.bind(
      null,
      t,
      a,
      e
    ), s = void 0, !hu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, a, !0) : s !== void 0 ? e.addEventListener(t, a, {
      passive: s
    }) : e.addEventListener(t, a, !1);
  }
  function Jr(e, t, a, l, s) {
    var n = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var o = l.tag;
        if (o === 3 || o === 4) {
          var h = l.stateNode.containerInfo;
          if (h === s) break;
          if (o === 4)
            for (o = l.return; o !== null; ) {
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === s)
                return;
              o = o.return;
            }
          for (; h !== null; ) {
            if (o = yl(h), o === null) return;
            if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              l = n = o;
              continue e;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    Wo(function() {
      var T = n, Y = du(a), X = [];
      e: {
        var N = Df.get(e);
        if (N !== void 0) {
          var O = Qn, ie = e;
          switch (e) {
            case "keypress":
              if (Yn(a) === 0) break e;
            case "keydown":
            case "keyup":
              O = W0;
              break;
            case "focusin":
              ie = "focus", O = vu;
              break;
            case "focusout":
              ie = "blur", O = vu;
              break;
            case "beforeblur":
            case "afterblur":
              O = vu;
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
              O = ef;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = q0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = ep;
              break;
            case jf:
            case wf:
            case Ef:
              O = G0;
              break;
            case Af:
              O = ap;
              break;
            case "scroll":
            case "scrollend":
              O = _0;
              break;
            case "wheel":
              O = sp;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = V0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = af;
              break;
            case "toggle":
            case "beforetoggle":
              O = np;
          }
          var fe = (t & 4) !== 0, Qe = !fe && (e === "scroll" || e === "scrollend"), D = fe ? N !== null ? N + "Capture" : null : N;
          fe = [];
          for (var w = T, C; w !== null; ) {
            var Q = w;
            if (C = Q.stateNode, Q = Q.tag, Q !== 5 && Q !== 26 && Q !== 27 || C === null || D === null || (Q = Ei(w, D), Q != null && fe.push(
              ln(w, Q, C)
            )), Qe) break;
            w = w.return;
          }
          0 < fe.length && (N = new O(
            N,
            ie,
            null,
            a,
            Y
          ), X.push({ event: N, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", N && a !== fu && (ie = a.relatedTarget || a.fromElement) && (yl(ie) || ie[Ya]))
            break e;
          if ((O || N) && (N = Y.window === Y ? Y : (N = Y.ownerDocument) ? N.defaultView || N.parentWindow : window, O ? (ie = a.relatedTarget || a.toElement, O = T, ie = ie ? yl(ie) : null, ie !== null && (Qe = m(ie), fe = ie.tag, ie !== Qe || fe !== 5 && fe !== 27 && fe !== 6) && (ie = null)) : (O = null, ie = T), O !== ie)) {
            if (fe = ef, Q = "onMouseLeave", D = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (fe = af, Q = "onPointerLeave", D = "onPointerEnter", w = "pointer"), Qe = O == null ? N : Qa(O), C = ie == null ? N : Qa(ie), N = new fe(
              Q,
              w + "leave",
              O,
              a,
              Y
            ), N.target = Qe, N.relatedTarget = C, Q = null, yl(Y) === T && (fe = new fe(
              D,
              w + "enter",
              ie,
              a,
              Y
            ), fe.target = C, fe.relatedTarget = Qe, Q = fe), Qe = Q, O && ie)
              t: {
                for (fe = ig, D = O, w = ie, C = 0, Q = D; Q; Q = fe(Q))
                  C++;
                Q = 0;
                for (var re = w; re; re = fe(re))
                  Q++;
                for (; 0 < C - Q; )
                  D = fe(D), C--;
                for (; 0 < Q - C; )
                  w = fe(w), Q--;
                for (; C--; ) {
                  if (D === w || w !== null && D === w.alternate) {
                    fe = D;
                    break t;
                  }
                  D = fe(D), w = fe(w);
                }
                fe = null;
              }
            else fe = null;
            O !== null && Km(
              X,
              N,
              O,
              fe,
              !1
            ), ie !== null && Qe !== null && Km(
              X,
              Qe,
              ie,
              fe,
              !0
            );
          }
        }
        e: {
          if (N = T ? Qa(T) : window, O = N.nodeName && N.nodeName.toLowerCase(), O === "select" || O === "input" && N.type === "file")
            var Me = ff;
          else if (rf(N))
            if (df)
              Me = gp;
            else {
              Me = hp;
              var ne = mp;
            }
          else
            O = N.nodeName, !O || O.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? T && ou(T.elementType) && (Me = ff) : Me = pp;
          if (Me && (Me = Me(e, T))) {
            of(
              X,
              Me,
              a,
              Y
            );
            break e;
          }
          ne && ne(e, N, T), e === "focusout" && T && N.type === "number" && T.memoizedProps.value != null && se(N, "number", N.value);
        }
        switch (ne = T ? Qa(T) : window, e) {
          case "focusin":
            (rf(ne) || ne.contentEditable === "true") && (Ms = ne, Eu = T, Bi = null);
            break;
          case "focusout":
            Bi = Eu = Ms = null;
            break;
          case "mousedown":
            Au = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Au = !1, xf(X, a, Y);
            break;
          case "selectionchange":
            if (vp) break;
          case "keydown":
          case "keyup":
            xf(X, a, Y);
        }
        var xe;
        if (xu)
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
          zs ? cf(e, a) && (De = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (De = "onCompositionStart");
        De && (lf && a.locale !== "ko" && (zs || De !== "onCompositionStart" ? De === "onCompositionEnd" && zs && (xe = Io()) : (bl = Y, pu = "value" in bl ? bl.value : bl.textContent, zs = !0)), ne = kc(T, De), 0 < ne.length && (De = new tf(
          De,
          e,
          null,
          a,
          Y
        ), X.push({ event: De, listeners: ne }), xe ? De.data = xe : (xe = uf(a), xe !== null && (De.data = xe)))), (xe = up ? rp(e, a) : op(e, a)) && (De = kc(T, "onBeforeInput"), 0 < De.length && (ne = new tf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          Y
        ), X.push({
          event: ne,
          listeners: De
        }), ne.data = xe)), tg(
          X,
          e,
          T,
          a,
          Y
        );
      }
      Zm(X, t);
    });
  }
  function ln(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function kc(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var s = e, n = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || n === null || (s = Ei(e, a), s != null && l.unshift(
        ln(e, s, n)
      ), s = Ei(e, t), s != null && l.push(
        ln(e, s, n)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function ig(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Km(e, t, a, l, s) {
    for (var n = t._reactName, o = []; a !== null && a !== l; ) {
      var h = a, S = h.alternate, T = h.stateNode;
      if (h = h.tag, S !== null && S === l) break;
      h !== 5 && h !== 26 && h !== 27 || T === null || (S = T, s ? (T = Ei(a, n), T != null && o.unshift(
        ln(a, T, S)
      )) : s || (T = Ei(a, n), T != null && o.push(
        ln(a, T, S)
      ))), a = a.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var ng = /\r\n?/g, cg = /\u0000|\uFFFD/g;
  function Jm(e) {
    return (typeof e == "string" ? e : "" + e).replace(ng, `
`).replace(cg, "");
  }
  function Fm(e, t) {
    return t = Jm(t), Jm(e) === t;
  }
  function Ge(e, t, a, l, s, n) {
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
        xa(e, l, n);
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
        l = qn("" + l), e.setAttribute(a, l);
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
          typeof n == "function" && (a === "formAction" ? (t !== "input" && Ge(e, t, "name", s.name, s, null), Ge(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Ge(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Ge(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Ge(e, t, "encType", s.encType, s, null), Ge(e, t, "method", s.method, s, null), Ge(e, t, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = qn("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Za);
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
            if (s.children != null) throw Error(r(60));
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
        a = qn("" + l), e.setAttributeNS(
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
        Ee("beforetoggle", e), Ee("toggle", e), Ds(e, "popover", l);
        break;
      case "xlinkActuate":
        ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ba(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ba(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ba(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Ds(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = R0.get(a) || a, Ds(e, a, l));
    }
  }
  function Fr(e, t, a, l, s, n) {
    switch (a) {
      case "style":
        xa(e, l, n);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(r(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Re(e, l) : (typeof l == "number" || typeof l == "bigint") && Re(e, "" + l);
        break;
      case "onScroll":
        l != null && Ee("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ee("scrollend", e);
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
        if (!As.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (s = a.endsWith("Capture"), t = a.slice(2, s ? a.length - 7 : void 0), n = e[jt] || null, n = n != null ? n[a] : null, typeof n == "function" && e.removeEventListener(t, n, s), typeof l == "function")) {
              typeof n != "function" && n !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, s);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Ds(e, a, l);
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
        Ee("error", e), Ee("load", e);
        var l = !1, s = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var o = a[n];
            if (o != null)
              switch (n) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Ge(e, t, n, o, a, null);
              }
          }
        s && Ge(e, t, "srcSet", a.srcSet, a, null), l && Ge(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ee("invalid", e);
        var h = n = o = s = null, S = null, T = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var Y = a[l];
            if (Y != null)
              switch (l) {
                case "name":
                  s = Y;
                  break;
                case "type":
                  o = Y;
                  break;
                case "checked":
                  S = Y;
                  break;
                case "defaultChecked":
                  T = Y;
                  break;
                case "value":
                  n = Y;
                  break;
                case "defaultValue":
                  h = Y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Y != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ge(e, t, l, Y, a, null);
              }
          }
        K(
          e,
          n,
          h,
          S,
          T,
          o,
          s,
          !1
        );
        return;
      case "select":
        Ee("invalid", e), l = o = n = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (h = a[s], h != null))
            switch (s) {
              case "value":
                n = h;
                break;
              case "defaultValue":
                o = h;
                break;
              case "multiple":
                l = h;
              default:
                Ge(e, t, s, h, a, null);
            }
        t = n, a = o, e.multiple = !!l, t != null ? de(e, !!l, t, !1) : a != null && de(e, !!l, a, !0);
        return;
      case "textarea":
        Ee("invalid", e), n = s = l = null;
        for (o in a)
          if (a.hasOwnProperty(o) && (h = a[o], h != null))
            switch (o) {
              case "value":
                l = h;
                break;
              case "defaultValue":
                s = h;
                break;
              case "children":
                n = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(r(91));
                break;
              default:
                Ge(e, t, o, h, a, null);
            }
        ue(e, l, s, n);
        return;
      case "option":
        for (S in a)
          if (a.hasOwnProperty(S) && (l = a[S], l != null))
            switch (S) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ge(e, t, S, l, a, null);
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
        for (l = 0; l < an.length; l++)
          Ee(an[l], e);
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
                Ge(e, t, T, l, a, null);
            }
        return;
      default:
        if (ou(t)) {
          for (Y in a)
            a.hasOwnProperty(Y) && (l = a[Y], l !== void 0 && Fr(
              e,
              t,
              Y,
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
  function ug(e, t, a, l) {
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
        var s = null, n = null, o = null, h = null, S = null, T = null, Y = null;
        for (O in a) {
          var X = a[O];
          if (a.hasOwnProperty(O) && X != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = X;
              default:
                l.hasOwnProperty(O) || Ge(e, t, O, null, l, X);
            }
        }
        for (var N in l) {
          var O = l[N];
          if (X = a[N], l.hasOwnProperty(N) && (O != null || X != null))
            switch (N) {
              case "type":
                n = O;
                break;
              case "name":
                s = O;
                break;
              case "checked":
                T = O;
                break;
              case "defaultChecked":
                Y = O;
                break;
              case "value":
                o = O;
                break;
              case "defaultValue":
                h = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(r(137, t));
                break;
              default:
                O !== X && Ge(
                  e,
                  t,
                  N,
                  O,
                  l,
                  X
                );
            }
        }
        A(
          e,
          o,
          h,
          S,
          T,
          Y,
          n,
          s
        );
        return;
      case "select":
        O = o = h = N = null;
        for (n in a)
          if (S = a[n], a.hasOwnProperty(n) && S != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                O = S;
              default:
                l.hasOwnProperty(n) || Ge(
                  e,
                  t,
                  n,
                  null,
                  l,
                  S
                );
            }
        for (s in l)
          if (n = l[s], S = a[s], l.hasOwnProperty(s) && (n != null || S != null))
            switch (s) {
              case "value":
                N = n;
                break;
              case "defaultValue":
                h = n;
                break;
              case "multiple":
                o = n;
              default:
                n !== S && Ge(
                  e,
                  t,
                  s,
                  n,
                  l,
                  S
                );
            }
        t = h, a = o, l = O, N != null ? de(e, !!a, N, !1) : !!l != !!a && (t != null ? de(e, !!a, t, !0) : de(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        O = N = null;
        for (h in a)
          if (s = a[h], a.hasOwnProperty(h) && s != null && !l.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ge(e, t, h, null, l, s);
            }
        for (o in l)
          if (s = l[o], n = a[o], l.hasOwnProperty(o) && (s != null || n != null))
            switch (o) {
              case "value":
                N = s;
                break;
              case "defaultValue":
                O = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== n && Ge(e, t, o, s, l, n);
            }
        pe(e, N, O);
        return;
      case "option":
        for (var ie in a)
          if (N = a[ie], a.hasOwnProperty(ie) && N != null && !l.hasOwnProperty(ie))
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
                  N
                );
            }
        for (S in l)
          if (N = l[S], O = a[S], l.hasOwnProperty(S) && N !== O && (N != null || O != null))
            switch (S) {
              case "selected":
                e.selected = N && typeof N != "function" && typeof N != "symbol";
                break;
              default:
                Ge(
                  e,
                  t,
                  S,
                  N,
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
          N = a[fe], a.hasOwnProperty(fe) && N != null && !l.hasOwnProperty(fe) && Ge(e, t, fe, null, l, N);
        for (T in l)
          if (N = l[T], O = a[T], l.hasOwnProperty(T) && N !== O && (N != null || O != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(r(137, t));
                break;
              default:
                Ge(
                  e,
                  t,
                  T,
                  N,
                  l,
                  O
                );
            }
        return;
      default:
        if (ou(t)) {
          for (var Qe in a)
            N = a[Qe], a.hasOwnProperty(Qe) && N !== void 0 && !l.hasOwnProperty(Qe) && Fr(
              e,
              t,
              Qe,
              void 0,
              l,
              N
            );
          for (Y in l)
            N = l[Y], O = a[Y], !l.hasOwnProperty(Y) || N === O || N === void 0 && O === void 0 || Fr(
              e,
              t,
              Y,
              N,
              l,
              O
            );
          return;
        }
    }
    for (var D in a)
      N = a[D], a.hasOwnProperty(D) && N != null && !l.hasOwnProperty(D) && Ge(e, t, D, null, l, N);
    for (X in l)
      N = l[X], O = a[X], !l.hasOwnProperty(X) || N === O || N == null && O == null || Ge(e, t, X, N, l, O);
  }
  function Wm(e) {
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
  function rg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], n = s.transferSize, o = s.initiatorType, h = s.duration;
        if (n && h && Wm(o)) {
          for (o = 0, h = s.responseEnd, l += 1; l < a.length; l++) {
            var S = a[l], T = S.startTime;
            if (T > h) break;
            var Y = S.transferSize, X = S.initiatorType;
            Y && Wm(X) && (S = S.responseEnd, o += Y * (S < h ? 1 : (h - T) / (S - T)));
          }
          if (--l, t += 8 * (n + o) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Wr = null, Ir = null;
  function Lc(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Im(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Pm(e, t) {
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
  function Pr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var eo = null;
  function og() {
    var e = window.event;
    return e && e.type === "popstate" ? e === eo ? !1 : (eo = e, !0) : (eo = null, !1);
  }
  var eh = typeof setTimeout == "function" ? setTimeout : void 0, fg = typeof clearTimeout == "function" ? clearTimeout : void 0, th = typeof Promise == "function" ? Promise : void 0, dg = typeof queueMicrotask == "function" ? queueMicrotask : typeof th < "u" ? function(e) {
    return th.resolve(null).then(e).catch(mg);
  } : eh;
  function mg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ol(e) {
    return e === "head";
  }
  function ah(e, t) {
    var a = t, l = 0;
    do {
      var s = a.nextSibling;
      if (e.removeChild(a), s && s.nodeType === 8)
        if (a = s.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(s), si(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          sn(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, sn(a);
          for (var n = a.firstChild; n; ) {
            var o = n.nextSibling, h = n.nodeName;
            n[Ca] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = o;
          }
        } else
          a === "body" && sn(e.ownerDocument.body);
      a = s;
    } while (a);
    si(t);
  }
  function lh(e, t) {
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
  function to(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          to(a), Si(a);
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
  function hg(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var s = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ca])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (n = e.getAttribute("rel"), n === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (n !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (n = e.getAttribute("src"), (n !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && n && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var n = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === n)
          return e;
      } else return e;
      if (e = ha(e.nextSibling), e === null) break;
    }
    return null;
  }
  function pg(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ha(e.nextSibling), e === null)) return null;
    return e;
  }
  function sh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ha(e.nextSibling), e === null)) return null;
    return e;
  }
  function ao(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function lo(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function gg(e, t) {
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
  var so = null;
  function ih(e) {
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
  function nh(e) {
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
  function ch(e, t, a) {
    switch (t = Lc(a), e) {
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
  function sn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Si(e);
  }
  var pa = /* @__PURE__ */ new Map(), uh = /* @__PURE__ */ new Set();
  function Rc(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ul = W.d;
  W.d = {
    f: yg,
    r: vg,
    D: bg,
    C: xg,
    L: Sg,
    m: jg,
    X: Eg,
    S: wg,
    M: Ag
  };
  function yg() {
    var e = ul.f(), t = Dc();
    return e || t;
  }
  function vg(e) {
    var t = Xe(e);
    t !== null && t.tag === 5 && t.type === "form" ? Ad(t) : ul.r(e);
  }
  var ti = typeof document > "u" ? null : document;
  function rh(e, t, a) {
    var l = ti;
    if (l && typeof t == "string" && t) {
      var s = b(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), uh.has(s) || (uh.add(s), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), Dt(t, "link", e), nt(t), l.head.appendChild(t)));
    }
  }
  function bg(e) {
    ul.D(e), rh("dns-prefetch", e, null);
  }
  function xg(e, t) {
    ul.C(e, t), rh("preconnect", e, t);
  }
  function Sg(e, t, a) {
    ul.L(e, t, a);
    var l = ti;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + b(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (s += '[imagesrcset="' + b(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (s += '[imagesizes="' + b(
        a.imageSizes
      ) + '"]')) : s += '[href="' + b(e) + '"]';
      var n = s;
      switch (t) {
        case "style":
          n = ai(e);
          break;
        case "script":
          n = li(e);
      }
      pa.has(n) || (e = x(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), pa.set(n, e), l.querySelector(s) !== null || t === "style" && l.querySelector(nn(n)) || t === "script" && l.querySelector(cn(n)) || (t = l.createElement("link"), Dt(t, "link", e), nt(t), l.head.appendChild(t)));
    }
  }
  function jg(e, t) {
    ul.m(e, t);
    var a = ti;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + b(l) + '"][href="' + b(e) + '"]', n = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = li(e);
      }
      if (!pa.has(n) && (e = x({ rel: "modulepreload", href: e }, t), pa.set(n, e), a.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(cn(n)))
              return;
        }
        l = a.createElement("link"), Dt(l, "link", e), nt(l), a.head.appendChild(l);
      }
    }
  }
  function wg(e, t, a) {
    ul.S(e, t, a);
    var l = ti;
    if (l && e) {
      var s = vl(l).hoistableStyles, n = ai(e);
      t = t || "default";
      var o = s.get(n);
      if (!o) {
        var h = { loading: 0, preload: null };
        if (o = l.querySelector(
          nn(n)
        ))
          h.loading = 5;
        else {
          e = x(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = pa.get(n)) && io(e, a);
          var S = o = l.createElement("link");
          nt(S), Dt(S, "link", e), S._p = new Promise(function(T, Y) {
            S.onload = T, S.onerror = Y;
          }), S.addEventListener("load", function() {
            h.loading |= 1;
          }), S.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, Oc(o, t, l);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: h
        }, s.set(n, o);
      }
    }
  }
  function Eg(e, t) {
    ul.X(e, t);
    var a = ti;
    if (a && e) {
      var l = vl(a).hoistableScripts, s = li(e), n = l.get(s);
      n || (n = a.querySelector(cn(s)), n || (e = x({ src: e, async: !0 }, t), (t = pa.get(s)) && no(e, t), n = a.createElement("script"), nt(n), Dt(n, "link", e), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(s, n));
    }
  }
  function Ag(e, t) {
    ul.M(e, t);
    var a = ti;
    if (a && e) {
      var l = vl(a).hoistableScripts, s = li(e), n = l.get(s);
      n || (n = a.querySelector(cn(s)), n || (e = x({ src: e, async: !0, type: "module" }, t), (t = pa.get(s)) && no(e, t), n = a.createElement("script"), nt(n), Dt(n, "link", e), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(s, n));
    }
  }
  function oh(e, t, a, l) {
    var s = (s = ve.current) ? Rc(s) : null;
    if (!s) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = ai(a.href), a = vl(
          s
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = ai(a.href);
          var n = vl(
            s
          ).hoistableStyles, o = n.get(e);
          if (o || (s = s.ownerDocument || s, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(e, o), (n = s.querySelector(
            nn(e)
          )) && !n._p && (o.instance = n, o.state.loading = 5), pa.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, pa.set(e, a), n || Dg(
            s,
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
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = li(a), a = vl(
          s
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
  function ai(e) {
    return 'href="' + b(e) + '"';
  }
  function nn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function fh(e) {
    return x({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Dg(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), Dt(t, "link", a), nt(t), e.head.appendChild(t));
  }
  function li(e) {
    return '[src="' + b(e) + '"]';
  }
  function cn(e) {
    return "script[async]" + e;
  }
  function dh(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + b(a.href) + '"]'
          );
          if (l)
            return t.instance = l, nt(l), l;
          var s = x({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), nt(l), Dt(l, "style", s), Oc(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          s = ai(a.href);
          var n = e.querySelector(
            nn(s)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, nt(n), n;
          l = fh(a), (s = pa.get(s)) && io(l, s), n = (e.ownerDocument || e).createElement("link"), nt(n);
          var o = n;
          return o._p = new Promise(function(h, S) {
            o.onload = h, o.onerror = S;
          }), Dt(n, "link", l), t.state.loading |= 4, Oc(n, a.precedence, e), t.instance = n;
        case "script":
          return n = li(a.src), (s = e.querySelector(
            cn(n)
          )) ? (t.instance = s, nt(s), s) : (l = a, (s = pa.get(n)) && (l = x({}, a), no(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), nt(s), Dt(s, "link", l), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Oc(l, a.precedence, e));
    return t.instance;
  }
  function Oc(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, n = s, o = 0; o < l.length; o++) {
      var h = l[o];
      if (h.dataset.precedence === t) n = h;
      else if (n !== s) break;
    }
    n ? n.parentNode.insertBefore(e, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function io(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function no(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var _c = null;
  function mh(e, t, a) {
    if (_c === null) {
      var l = /* @__PURE__ */ new Map(), s = _c = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = _c, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), s = 0; s < a.length; s++) {
      var n = a[s];
      if (!(n[Ca] || n[it] || e === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = n.getAttribute(t) || "";
        o = e + o;
        var h = l.get(o);
        h ? h.push(n) : l.set(o, [n]);
      }
    }
    return l;
  }
  function hh(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Cg(e, t, a) {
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
  function ph(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Tg(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = ai(l.href), n = t.querySelector(
          nn(s)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Uc.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = n, nt(n);
          return;
        }
        n = t.ownerDocument || t, l = fh(l), (s = pa.get(s)) && io(l, s), n = n.createElement("link"), nt(n);
        var o = n;
        o._p = new Promise(function(h, S) {
          o.onload = h, o.onerror = S;
        }), Dt(n, "link", l), a.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Uc.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var co = 0;
  function Ng(e, t) {
    return e.stylesheets && e.count === 0 && Hc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Hc(e, e.stylesheets), e.unsuspend) {
          var n = e.unsuspend;
          e.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < e.imgBytes && co === 0 && (co = 62500 * rg());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Hc(e, e.stylesheets), e.unsuspend)) {
            var n = e.unsuspend;
            e.unsuspend = null, n();
          }
        },
        (e.imgBytes > co ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function Uc() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Hc(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var qc = null;
  function Hc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, qc = /* @__PURE__ */ new Map(), t.forEach(zg, e), qc = null, Uc.call(e));
  }
  function zg(e, t) {
    if (!(t.state.loading & 4)) {
      var a = qc.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), qc.set(e, a);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < s.length; n++) {
          var o = s[n];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (a.set(o.dataset.precedence, o), l = o);
        }
        l && a.set(null, l);
      }
      s = t.instance, o = s.getAttribute("data-precedence"), n = a.get(o) || l, n === l && a.set(null, s), a.set(o, s), this.count++, l = Uc.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), n ? n.parentNode.insertBefore(s, n.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var un = {
    $$typeof: ee,
    Provider: null,
    Consumer: null,
    _currentValue: ce,
    _currentValue2: ce,
    _threadCount: 0
  };
  function Mg(e, t, a, l, s, n, o, h, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ha(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ha(0), this.hiddenUpdates = Ha(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = n, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function gh(e, t, a, l, s, n, o, h, S, T, Y, X) {
    return e = new Mg(
      e,
      t,
      a,
      o,
      S,
      T,
      Y,
      X,
      h
    ), t = 1, n === !0 && (t |= 24), n = Pt(3, null, null, t), e.current = n, n.stateNode = e, t = Hu(), t.refCount++, e.pooledCache = t, t.refCount++, n.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Vu(n), e;
  }
  function yh(e) {
    return e ? (e = Ls, e) : Ls;
  }
  function vh(e, t, a, l, s, n) {
    s = yh(s), l.context === null ? l.context = s : l.pendingContext = s, l = Al(t), l.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (l.callback = n), a = Dl(e, l, t), a !== null && (Jt(a, e, t), qi(a, e, t));
  }
  function bh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function uo(e, t) {
    bh(e, t), (e = e.alternate) && bh(e, t);
  }
  function xh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = es(e, 67108864);
      t !== null && Jt(t, e, 67108864), uo(e, 67108864);
    }
  }
  function Sh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = sa();
      t = He(t);
      var a = es(e, t);
      a !== null && Jt(a, e, t), uo(e, t);
    }
  }
  var Yc = !0;
  function Bg(e, t, a, l) {
    var s = L.T;
    L.T = null;
    var n = W.p;
    try {
      W.p = 2, ro(e, t, a, l);
    } finally {
      W.p = n, L.T = s;
    }
  }
  function kg(e, t, a, l) {
    var s = L.T;
    L.T = null;
    var n = W.p;
    try {
      W.p = 8, ro(e, t, a, l);
    } finally {
      W.p = n, L.T = s;
    }
  }
  function ro(e, t, a, l) {
    if (Yc) {
      var s = oo(l);
      if (s === null)
        Jr(
          e,
          t,
          l,
          Gc,
          a
        ), wh(e, l);
      else if (Rg(
        s,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (wh(e, l), t & 4 && -1 < Lg.indexOf(e)) {
        for (; s !== null; ) {
          var n = Xe(s);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var o = ca(n.pendingLanes);
                  if (o !== 0) {
                    var h = n;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; o; ) {
                      var S = 1 << 31 - Tt(o);
                      h.entanglements[1] |= S, o &= ~S;
                    }
                    Ma(n), (Le & 6) === 0 && (Ec = mt() + 500, tn(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = es(n, 2), h !== null && Jt(h, n, 2), Dc(), uo(n, 2);
            }
          if (n = oo(l), n === null && Jr(
            e,
            t,
            l,
            Gc,
            a
          ), n === s) break;
          s = n;
        }
        s !== null && l.stopPropagation();
      } else
        Jr(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function oo(e) {
    return e = du(e), fo(e);
  }
  var Gc = null;
  function fo(e) {
    if (Gc = null, e = yl(e), e !== null) {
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
    return Gc = e, null;
  }
  function jh(e) {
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
        switch (zn()) {
          case yi:
            return 2;
          case xs:
            return 8;
          case hl:
          case Mn:
            return 32;
          case vi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var mo = !1, _l = null, Ul = null, ql = null, rn = /* @__PURE__ */ new Map(), on = /* @__PURE__ */ new Map(), Hl = [], Lg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function wh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        _l = null;
        break;
      case "dragenter":
      case "dragleave":
        Ul = null;
        break;
      case "mouseover":
      case "mouseout":
        ql = null;
        break;
      case "pointerover":
      case "pointerout":
        rn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        on.delete(t.pointerId);
    }
  }
  function fn(e, t, a, l, s, n) {
    return e === null || e.nativeEvent !== n ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: n,
      targetContainers: [s]
    }, t !== null && (t = Xe(t), t !== null && xh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Rg(e, t, a, l, s) {
    switch (t) {
      case "focusin":
        return _l = fn(
          _l,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "dragenter":
        return Ul = fn(
          Ul,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "mouseover":
        return ql = fn(
          ql,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "pointerover":
        var n = s.pointerId;
        return rn.set(
          n,
          fn(
            rn.get(n) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return n = s.pointerId, on.set(
          n,
          fn(
            on.get(n) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Eh(e) {
    var t = yl(e.target);
    if (t !== null) {
      var a = m(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, Es(e.priority, function() {
              Sh(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(a), t !== null) {
            e.blockedOn = t, Es(e.priority, function() {
              Sh(a);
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
  function Qc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = oo(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        fu = l, a.target.dispatchEvent(l), fu = null;
      } else
        return t = Xe(a), t !== null && xh(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Ah(e, t, a) {
    Qc(e) && a.delete(t);
  }
  function Og() {
    mo = !1, _l !== null && Qc(_l) && (_l = null), Ul !== null && Qc(Ul) && (Ul = null), ql !== null && Qc(ql) && (ql = null), rn.forEach(Ah), on.forEach(Ah);
  }
  function Vc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, mo || (mo = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Og
    )));
  }
  var Xc = null;
  function Dh(e) {
    Xc !== e && (Xc = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Xc === e && (Xc = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (fo(l || a) === null)
              continue;
            break;
          }
          var n = Xe(a);
          n !== null && (e.splice(t, 3), t -= 3, or(
            n,
            {
              pending: !0,
              data: s,
              method: a.method,
              action: l
            },
            l,
            s
          ));
        }
      }
    ));
  }
  function si(e) {
    function t(S) {
      return Vc(S, e);
    }
    _l !== null && Vc(_l, e), Ul !== null && Vc(Ul, e), ql !== null && Vc(ql, e), rn.forEach(t), on.forEach(t);
    for (var a = 0; a < Hl.length; a++) {
      var l = Hl[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Hl.length && (a = Hl[0], a.blockedOn === null); )
      Eh(a), a.blockedOn === null && Hl.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], n = a[l + 1], o = s[jt] || null;
        if (typeof n == "function")
          o || Dh(a);
        else if (o) {
          var h = null;
          if (n && n.hasAttribute("formAction")) {
            if (s = n, o = n[jt] || null)
              h = o.formAction;
            else if (fo(s) !== null) continue;
          } else h = o.action;
          typeof h == "function" ? a[l + 1] = h : (a.splice(l, 3), l -= 3), Dh(a);
        }
      }
  }
  function Ch() {
    function e(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(o) {
            return s = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      s !== null && (s(), s = null), l || setTimeout(a, 20);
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
      var l = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function ho(e) {
    this._internalRoot = e;
  }
  Zc.prototype.render = ho.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = sa();
    vh(a, l, e, t, null, null);
  }, Zc.prototype.unmount = ho.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      vh(e.current, 2, null, e, null, null), Dc(), t[Ya] = null;
    }
  };
  function Zc(e) {
    this._internalRoot = e;
  }
  Zc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Nt();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Hl.length && t !== 0 && t < Hl[a].priority; a++) ;
      Hl.splice(a, 0, e), a === 0 && Eh(e);
    }
  };
  var Th = u.version;
  if (Th !== "19.2.0")
    throw Error(
      r(
        527,
        Th,
        "19.2.0"
      )
    );
  W.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? E(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var _g = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $c = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$c.isDisabled && $c.supportsFiber)
      try {
        pl = $c.inject(
          _g
        ), St = $c;
      } catch {
      }
  }
  return mn.createRoot = function(e, t) {
    if (!d(e)) throw Error(r(299));
    var a = !1, l = "", s = Rd, n = Od, o = _d;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = gh(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      s,
      n,
      o,
      Ch
    ), e[Ya] = t.current, Kr(e), new ho(t);
  }, mn.hydrateRoot = function(e, t, a) {
    if (!d(e)) throw Error(r(299));
    var l = !1, s = "", n = Rd, o = Od, h = _d, S = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (o = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (S = a.formState)), t = gh(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      s,
      S,
      n,
      o,
      h,
      Ch
    ), t.context = yh(null), a = t.current, l = sa(), l = He(l), s = Al(l), s.callback = null, Dl(a, s, l), a = l, t.current.lanes = a, ht(t, a), Ma(t), e[Ya] = t.current, Kr(e), new Zc(t);
  }, mn.version = "19.2.0", mn;
}
var Uh;
function Kg() {
  if (Uh) return yo.exports;
  Uh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), yo.exports = $g(), yo.exports;
}
var Jg = Kg();
const ri = { v: "vehicle", m: "map", s: "media" }, Fg = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, o0 = {}, f0 = {}, Lo = [0, 637, 1283, 1920], Wg = [0, 628, 1274, 1920], d0 = (c) => Fg[c] ?? c, qh = (c, u, f, r) => ({ x: c, y: 0, width: u, height: 980, opacity: f, radius: r });
for (const c of Object.keys(ri)) for (const u of Object.keys(ri)) for (const f of Object.keys(ri)) {
  if (c === f && c !== u) continue;
  const r = c + u + f, d = d0(r), m = c === f, p = {};
  for (const [z, B] of Object.entries(ri)) {
    const Z = r.indexOf(z), I = r.split(z).length - 1;
    p[B] = Z < 0 ? qh(z === "m" ? -646 : 1938, 628, 0, m ? 0 : 24) : qh(Z * 646, Wg[I], 1, m ? 0 : 24);
  }
  const v = p.vehicle, g = +(v.opacity === 1 && v.width === 628), y = +(d === "single"), E = +(d === "map");
  let x = Lo[1];
  m ? x = d === "map" ? 1920 : 0 : c === u && (x = Lo[2]), o0[d] = r, f0[d] = {
    panes: p,
    split: { position: x, second: u !== f && c !== u ? 1283 : 1920 },
    weights: { single: y, dual: 1 - g - y - E, triple: g, map: E },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: v.width }
  };
}
const qt = Object.freeze(f0);
function m0(c, u = "main") {
  const f = o0[c], r = [...new Set(f)], [d, m, p] = r;
  let v, g, y;
  if (p)
    v = r, u === "second" ? (y = 2, g = [p + p + p, m + p + p, f, d + m + m]) : (y = 1, g = [m + m + p, f, d + d + m, d + d + d]);
  else if (u === "left" || u === "right" || !m) {
    const x = u === "left" || u === "main" && qt[c].split.position === 0, z = m ? Object.keys(ri).find((B) => !r.includes(B)) : d === "m" ? x ? "s" : "v" : "m";
    y = x ? 0 : 3, v = x ? [z, ...r] : [...r, z], x ? g = [f, z + d + (m ?? d), z + z + d, z.repeat(3)] : g = [z.repeat(3), (m ?? d) + z + z, d + (m ?? d) + z, f];
  } else
    y = f[0] === f[1] ? 2 : 1, v = r, g = [m + m + m, d + m + m, d + d + m, d + d + d];
  return { frames: g.map((x, z) => {
    const B = d0(x), Z = qt[B], I = { ...Z.panes };
    for (const $ of v) {
      if (x.includes($)) continue;
      const R = ri[$], U = v.indexOf($) < v.indexOf(x[0]);
      I[R] = { ...I[R], x: U ? -646 : 1938 };
    }
    return { mode: B, position: Lo[z], layout: { ...Z, panes: I } };
  }), start: y, fromThreePanes: r.length === 3 };
}
function Ig(c, u, f = 0, r = c.frames[c.start].position) {
  const d = (v) => c.frames.reduce((g, y) => Math.abs(v - y.position) < Math.abs(v - g.position) ? y : g), m = d(u), p = Math.abs(u - m.position) < 96 ? m : d(u + Math.max(-240, Math.min(240, f * 0.16)));
  return c.fromThreePanes && p === c.frames[c.start] && r - u >= 64 ? c.frames[c.start - 1] : p;
}
const Gl = (c) => JSON.parse(JSON.stringify(c)), ni = (c) => Math.max(0, Math.min(1, c));
function h0(c, u, f = []) {
  for (const [r, d] of Object.entries(c))
    typeof d == "number" ? u([...f, r], d) : h0(d, u, [...f, r]);
}
function Mt(c, u) {
  return u.reduce((f, r) => f[r], c);
}
function Ea(c, u, f) {
  const r = u.slice(0, -1).reduce((d, m) => d[m], c);
  r[u.at(-1)] = f;
}
function Hh(c, u) {
  const f = u <= 637 ? 0 : u <= 1283 ? 1 : 2, r = c.frames[f], d = c.frames[f + 1];
  return { from: r.layout, to: d.layout, t: ni((u - r.position) / (d.position - r.position)) };
}
function Qo(c, u, f, r, d = 13) {
  const m = c - f, p = u + d * m, v = Math.exp(-d * r);
  return {
    position: f + (m + p * r) * v,
    velocity: (u - d * p * r) * v
  };
}
function Pg({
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
  let g = u, y = qt[g], E = Gl(qt[g]);
  const x = Gl(E), z = [];
  h0(x, (G) => {
    z.push(G), Ea(x, G, 0);
  });
  let B = null, Z = null, I = !1, $ = !1, R = !0, U = !1, ee = v(), le = 0, J = null;
  function he() {
    const G = Gl(E);
    for (const F of Object.values(G.panes))
      F.opacity = ni(F.opacity), F.width = Math.max(1, F.width), F.radius = Math.max(0, F.radius);
    G.split.position = Math.max(0, Math.min(1920, G.split.position));
    for (const F of Object.keys(G.weights)) G.weights[F] = ni(G.weights[F]);
    const M = Object.values(G.weights).reduce((F, oe) => F + oe, 0) || 1;
    for (const F of Object.keys(G.weights)) G.weights[F] /= M;
    G.camera.topWeight = ni(G.camera.topWeight);
    const q = ni((G.camera.topWeight - 0.28) / 0.72);
    return G.camera.topWeight = q * q * (3 - 2 * q), G.camera.homeWeight = 1 - G.camera.topWeight, { ...G, mode: g, settled: R, time: ee, delta: le, dragging: !!J, grab: J && { handle: J.handle, position: J.previous } };
  }
  function H() {
    !I && !$ && B === null && (!R && !J || r || U) && (B = m(k));
  }
  function k(G) {
    if (B = null, I || $) return;
    if (U = !1, ee = G, le = Z === null ? 0 : Math.max(0, Math.min(64, G - Z)), Z = G, J) {
      c(he()), H();
      return;
    }
    const M = y;
    let q = 0, F = 0;
    for (const oe of z) {
      const Se = f ? { position: Mt(M, oe), velocity: 0 } : Qo(Mt(E, oe), Mt(x, oe), Mt(M, oe), le / 1e3, d);
      Ea(E, oe, Se.position), Ea(x, oe, Se.velocity), q = Math.max(q, Math.abs(Se.position - Mt(M, oe))), F = Math.max(F, Math.abs(Se.velocity));
    }
    R = q < 0.18 && F < 2, R && (y = qt[g], E = Gl(y), z.forEach((oe) => Ea(x, oe, 0))), c(he()), H();
  }
  const P = {
    setMode(G, M = qt[G]) {
      if (!I) {
        if (!qt[G]) throw new RangeError(`Unknown HMI layout: ${G}`);
        G === g && !J && R || (J = null, g = G, y = M, R = !1, B === null && (Z = v()), f && (y = qt[g], E = Gl(y), z.forEach((q) => Ea(x, q, 0)), R = !0), c(he()), H());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(G, M = v(), q = "main", F) {
      if (I || J || !Number.isFinite(G)) return !1;
      const oe = m0(g, q);
      let Se = oe.frames[oe.start].position;
      q === "main" && (Se = E.split.position), q === "second" && (Se = E.split.second), Se = Math.max(0, Math.min(1920, F ?? Se));
      const { from: L, to: W, t: ce } = Hh(oe, Se), je = Gl(L);
      for (const ge of z) Ea(je, ge, Mt(L, ge) + (Mt(W, ge) - Mt(L, ge)) * ce);
      J = { pointerX: G, base: Se, previous: Se, timestamp: M, velocity: 0, handle: q, track: oe, startMode: g, start: Gl(E), pathStart: je };
      for (const ge of Object.keys(E.panes))
        E.panes[ge].opacity === 0 && je.panes[ge].opacity === 0 && (J.start.panes[ge] = { ...je.panes[ge] });
      return z.forEach((ge) => Ea(x, ge, 0)), R = !1, B !== null && p(B), B = null, Z = M, c(he()), H(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(G, M = v()) {
      if (!J || I || !Number.isFinite(G)) return;
      const q = Math.max(0, Math.min(1920, J.base + G - J.pointerX));
      if (q === J.previous) return;
      const F = Math.max(1, M - J.timestamp), oe = (q - J.previous) / F * 1e3, Se = 1 - Math.exp(-F / 40);
      J.velocity += (oe - J.velocity) * Se, J.velocity = Math.max(-4500, Math.min(4500, J.velocity));
      const { from: L, to: W, t: ce } = Hh(J.track, q), je = q >= J.base ? 1920 - J.base : J.base, ge = 1 - ni(Math.abs(q - J.base) / Math.max(1, je));
      for (const j of z) {
        const V = Mt(L, j), ae = V + (Mt(W, j) - V) * ce + (Mt(J.start, j) - Mt(J.pathStart, j)) * ge, te = Mt(E, j);
        Ea(E, j, ae);
        const me = q - J.previous, ve = Math.abs(me) > 1e-3 ? (ae - te) / me : 0;
        Ea(x, j, ve * J.velocity);
      }
      if (J.handle === "main" || J.handle === "second") {
        const j = J.handle === "main" ? "position" : "second";
        E.split[j] = q, x.split[j] = J.velocity;
      }
      J.previous = q, J.timestamp = M, ee = M, le = F, f ? c(he()) : (U = !0, H());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: G = !1 } = {}) {
      if (!J || I) return g;
      const M = Math.max(0, v() - J.timestamp), q = J.velocity * Math.exp(-M / 80), F = G ? J.track.frames[J.track.start] : Ig(J.track, J.previous, q, J.base), oe = F.mode, Se = Math.exp(-M / 80);
      for (const L of z) {
        const W = Mt(F.layout, L) - Mt(E, L), ce = Math.sign(W), je = Mt(x, L) * Se * ce, ge = Math.min(Math.max(0, je), d * Math.abs(W));
        Ea(x, L, ce * ge);
      }
      return Z = v(), J = null, P.setMode(oe, F.layout), oe;
    },
    getSnapshot: he,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      I || (U = !0, H());
    },
    setReducedMotion(G) {
      I || (f = !!G, f && !R && !J && (y = qt[g], E = Gl(y), z.forEach((M) => Ea(x, M, 0)), R = !0, c(he())), H());
    },
    setContinuous(G) {
      r = !!G, H();
    },
    pause() {
      $ = !0, B !== null && p(B), B = null, Z = null;
    },
    resume() {
      I || ($ = !1, Z = v(), H());
    },
    dispose() {
      I = !0, J = null, B !== null && p(B), B = null;
    }
  };
  return c(he()), H(), P;
}
const e1 = 1080, So = (c) => Math.max(0, Math.min(1, c));
function t1({
  onFrame: c = () => {
  },
  reducedMotion: u = !1,
  requestFrame: f = (p) => requestAnimationFrame(p),
  cancelFrame: r = (p) => cancelAnimationFrame(p),
  now: d = () => performance.now(),
  initialOpen: m = !1
} = {}) {
  let p = m ? 1 : 0, v = p, g = 0, y = !1, E = !0, x = !1, z = !1, B = null, Z = d(), I = 0, $ = p, R = v, U = 0, ee = 0;
  const le = () => ({ progress: So(p), target: v, dragging: y, settled: E }), J = () => c(le()), he = () => {
    B !== null && r(B), B = null;
  }, H = () => {
    !x && !z && !y && !E && B === null && (B = f(k));
  };
  function k(G) {
    if (B = null, x || z || y) return;
    const M = Qo(p, g, v, Math.min(64, Math.max(0, G - Z)) / 1e3, 17);
    Z = G, p = So(M.position), g = M.velocity, (p === 0 && g < 0 || p === 1 && g > 0) && (g = 0), E = Math.abs(p - v) < 15e-5 && Math.abs(g) < 2e-3, E && (p = v, g = 0), J(), H();
  }
  function P(G, M = !1) {
    v = G, y = !1, M || (g = 0), E = u || Math.abs(p - v) < 15e-5 && Math.abs(g) < 2e-3, E && (p = v, g = 0), Z = d(), J(), H();
  }
  return {
    getSnapshot: le,
    setOpen(G) {
      x || P(G ? 1 : 0, !0);
    },
    begin(G, M = d()) {
      x || (he(), y = !0, E = !1, I = U = G, ee = M, $ = p, R = v, g = 0, J());
    },
    move(G, M = d()) {
      if (!y || x) return;
      const q = So($ + (G - I) / e1);
      if (q === p) return;
      const F = Math.max(1, M - ee), oe = (q - p) / (F / 1e3);
      g += (oe - g) * (1 - Math.exp(-F / 40)), p = q, U = G, ee = M, J();
    },
    release(G = d()) {
      if (!y || x) return v === 1;
      g *= Math.exp(-Math.max(0, G - ee) / 80), g = Math.max(-3, Math.min(3, g));
      const M = Math.abs(U - I), q = p + g * 0.18, F = M <= 24 ? R : Math.abs(g) > 0.65 ? +(g > 0) : +(q > (R ? 0.65 : 0.35));
      return P(F, !0), F === 1;
    },
    cancel() {
      y && !x && P(R);
    },
    setReducedMotion(G) {
      u = !!G, u && !y && P(v);
    },
    pause() {
      z = !0, he();
    },
    resume() {
      z = !1, Z = d(), H();
    },
    dispose() {
      x = !0, he();
    }
  };
}
const Vo = {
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
function Xo(c, u) {
  var f;
  return ((f = c[u]) == null ? void 0 : f[0]) ?? u;
}
function p0(c, u) {
  return u == null ? void 0 : u.map(([f, r]) => {
    var d;
    return `${Xo(c, f)} ${((d = c[f]) == null ? void 0 : d[1]) ?? r}w`;
  }).join(", ");
}
function a1(c, { src: u, candidates: f, designWidth: r, sizes: d }) {
  const m = `${u}?size=screen`, p = r && c[m] && c[u] ? [[m, c[m][1]], [u, c[u][1]]] : f;
  return {
    src: Xo(c, u),
    srcset: p0(c, p),
    sizes: d ?? (p && r ? `min(${r / 19.2}vw, ${r / 10.8}vh)` : void 0)
  };
}
const g0 = _.createContext(!1);
function An(c, u) {
  return _.useContext(g0) && u ? u : c;
}
function di(c) {
  return Xo(Vo, c);
}
function y0(c) {
  return a1(Vo, c);
}
function l1(c) {
  return p0(Vo, c);
}
function Yh(c, u = "high") {
  const f = new Image();
  return f.fetchPriority = u, f.src = di(c), f.decode().catch((r) => {
    if (di(c) === c) throw r;
    return f.src = c, f.decode();
  }).then(() => f);
}
const jo = /* @__PURE__ */ new Map();
function eu(c, u = "low") {
  const f = navigator.connection;
  if (!(u === "low" && (f != null && f.saveData || ["slow-2g", "2g"].includes(f == null ? void 0 : f.effectiveType))))
    for (const r of c) {
      const { src: d, srcset: m, sizes: p } = y0(r), v = JSON.stringify([d, m, p]), g = jo.get(v);
      if (g) {
        u === "high" && (g.fetchPriority = u);
        continue;
      }
      const y = new Image();
      y.fetchPriority = u, y.onload = y.onerror = () => jo.delete(v), jo.set(v, y), p && (y.sizes = p), m && (y.srcset = m), y.src = d;
    }
}
function Oe({ src: c, srcSet: u, sizes: f, candidates: r, designWidth: d, ...m }) {
  const p = y0({ src: c, sizes: f, candidates: r, designWidth: d });
  function v({ currentTarget: g }) {
    g.getAttribute("src") === c && !g.srcset || (g.removeAttribute("srcset"), g.src = c);
  }
  return /* @__PURE__ */ i.jsx(
    "img",
    {
      decoding: "async",
      onError: v,
      src: p.src,
      srcSet: u ?? p.srcset,
      sizes: p.sizes,
      ...m
    }
  );
}
const Gh = (c) => `/hmi-assets/bitmaps/${c}.png`, hn = (c) => `/hmi-assets/navigation-20261112/${c}.svg`, Qh = (c) => Math.max(0, Math.min(1, c || 0)), s1 = _.memo(function({ pane: u, onFeedback: f }) {
  const [r, d] = _.useState(""), [m, p] = _.useState(!0), v = An(Gh("map"), "/hmi-assets/bitmaps/map-light.webp"), g = Qh((u.width - 628) / 646), y = Qh((u.width - 1274) / 646), E = y > 0.98, x = g > 0.98;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": E, children: [
    /* @__PURE__ */ i.jsx(
      Oe,
      {
        className: "hmi-navigation-image",
        src: v,
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * y, top: -50 * (g - y), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * y } }),
    /* @__PURE__ */ i.jsx(
      Oe,
      {
        className: "hmi-navigation-position",
        src: Gh("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * y, top: 589 - 31 * g + 50 * y, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ i.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (z) => {
      z.preventDefault(), f(r.trim() ? `已输入目的地「${r.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ i.jsx("img", { src: hn("search"), alt: "" }),
      /* @__PURE__ */ i.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: r, onChange: (z) => d(z.target.value) })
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
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => f("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: hn("north"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "路况显示", "aria-pressed": m, onClick: () => {
            p(!m), f(m ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ i.jsx("img", { src: hn("traffic"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "查找充电站", onClick: () => f("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: hn("charge"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { "aria-label": "地图设置", onClick: () => f("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ i.jsx("img", { src: hn("settings"), alt: "" }),
            /* @__PURE__ */ i.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), pn = "/hmi-assets/settings/", ps = "/hmi-assets/apps-20261112/", ia = (c, u) => ({ src: c, ...u }), i1 = ["music", "weather", "surround", "seat", "climate", "apps"], v0 = "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw", tu = [1724, 3840].map((c) => [`${ps}seat/seats-${c}.png`, c]), b0 = "min(117.4vw, 208.7vh)", au = [2254, 4508, 8360].map((c) => [
  `${ps}weather/${c === 8360 ? "background.png" : `background-${c}.png`}`,
  c
]);
function x0(c, u, f, r) {
  const d = (p, v) => ia(`${pn}cars/${p}${f ? "-light" : ""}.webp`, { designWidth: v }), m = (p, v) => ia(`${pn}${p}/${v}${f ? "-light.webp" : ".png"}`);
  switch (`${c}/${u}`) {
    case "driving/main":
      return [d(r), ia(`${pn}cars/wheels/${r}.webp`)];
    case "energy/charge":
      return [d("charge", 1448)];
    case "energy/discharge":
      return [d("discharge", 1448)];
    case "system/main":
      return [d("system", 1448)];
    case "lights/ambient":
      return [m("detail-light-energy", "cabin")];
    case "sound/effects":
      return [m("detail-sound", "sound-interior"), ia(`${pn}detail-sound/sound-wave.png`), ia(`${pn}detail-sound/sound-glow.png`)];
    case "devices/main":
      return ["devices-interior", "devices-shadow"].map((p) => m("detail-sound", p));
    case "assist/active":
      return ["forward-collision", "emergency-braking", "emergency-steering"].map((p) => m("detail-driving", p));
    default:
      return [];
  }
}
function n1(c, u) {
  switch (c) {
    case "seat":
      return [u ? ia(`${ps}seat/seats-light.webp`) : ia(tu[0][0], {
        candidates: tu,
        sizes: v0
      }), ia(`${ps}seat/background${u ? "-light.webp" : ".png"}`)];
    case "climate":
      return [ia(`${ps}climate/background${u ? "-light.webp" : ".png"}`, { designWidth: 1920 })];
    case "surround":
      return [ia(`${ps}surround/ground.png`, { designWidth: 610 }), ia(`${ps}surround/camera-front.png`)];
    case "weather":
      return [ia(au[0][0], { candidates: au, sizes: b0 })];
    case "apps":
      return [ia("/hmi-assets/app-center/background@2x.png")];
    default:
      return [];
  }
}
const Sn = "/hmi-assets/apps-20261112/seat/", Vh = /* @__PURE__ */ new WeakMap(), c1 = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], S0 = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], u1 = () => Object.fromEntries(S0.map((c) => [c.key, { automatic: !1, level: 0 }]));
function wo({ name: c }) {
  return /* @__PURE__ */ i.jsx("img", { src: `${Sn}${c}.svg`, alt: "", draggable: "false" });
}
function r1({ settings: c, onClimate: u, onFeedback: f }) {
  const r = An(`${Sn}background.png`, `${Sn}background-light.webp`), d = An(`${Sn}seats-1724.png`, `${Sn}seats-light.webp`), [m, p] = _.useState(() => Vh.get(c) || u1()), v = (x, z) => {
    p((B) => {
      const Z = { ...B, [x.key]: { ...B[x.key], ...z } };
      return c && typeof c == "object" && Vh.set(c, Z), Z;
    });
  }, g = (x) => {
    const z = !m[x.key].automatic;
    v(x, { automatic: z }), f == null || f(`${x.name}座椅自动通风${z ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, y = (x) => {
    const z = (m[x.key].level + 1) % 4;
    v(x, { level: z, automatic: !1 }), f == null || f(`${x.name}座椅通风：${z ? `${z}档` : "关闭"}。`);
  }, E = (x) => f == null ? void 0 : f(`已选择${x}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ i.jsx(Oe, { className: "hmi-seat-background", src: r, alt: "", draggable: "false" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ i.jsx(
      Oe,
      {
        src: d,
        candidates: d === tu[0][0] ? tu : void 0,
        sizes: v0,
        alt: "",
        draggable: "false",
        fetchPriority: "high"
      }
    ) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: u, children: "空调" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => f == null ? void 0 : f("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => E("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: c1.map(([x, z], B) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + B * 112 },
        "aria-pressed": x === "ventilation",
        onClick: () => x === "ventilation" ? f == null ? void 0 : f("可独立调节四个座椅的通风或自动通风。") : E(z),
        children: [
          /* @__PURE__ */ i.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ i.jsx(wo, { name: x }) }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-seat-menu-label", children: z })
        ]
      },
      x
    )) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: S0.map((x) => /* @__PURE__ */ i.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${x.name}座椅通风`, style: { left: x.x, top: x.y }, children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${x.name}座椅自动通风`, "aria-pressed": m[x.key].automatic, onClick: () => g(x), children: /* @__PURE__ */ i.jsx(wo, { name: "auto" }) }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: "hmi-seat-level",
          "aria-label": `${x.name}座椅通风档位`,
          "aria-pressed": m[x.key].level > 0 && !m[x.key].automatic,
          "aria-description": m[x.key].automatic ? "自动模式，点击切换手动档位" : m[x.key].level ? `${m[x.key].level}档，点击切换下一档` : "关闭，点击开启1档",
          title: `${x.name}通风${m[x.key].automatic ? "：自动" : m[x.key].level ? `：${m[x.key].level}档` : "：关闭"}`,
          onClick: () => y(x),
          children: /* @__PURE__ */ i.jsx(wo, { name: `fan-${m[x.key].automatic ? 0 : m[x.key].level}` })
        }
      )
    ] }, x.key)) })
  ] });
}
const ci = "/hmi-assets/apps-20261112/climate/", Xh = [18, 109.5, 201, 292.25, 384], Kc = ({ name: c, className: u = "" }) => /* @__PURE__ */ i.jsx("img", { className: u, src: `${ci}${c}.svg`, alt: "", draggable: "false" });
function o1({ store: c, snapshot: u, onSeat: f, onFeedback: r }) {
  const d = An(`${ci}background.png`, `${ci}background-light.webp`), m = An(`${ci}overlay.svg`, `${ci}overlay-light.webp`), [p, v] = _.useState(!0), [g, y] = _.useState(3), [E, x] = _.useState({ left: !1, right: !1 }), [z, B] = _.useState(!1), [Z, I] = _.useState(!1), [$, R] = _.useState(null), { values: U, session: ee } = u;
  _.useEffect(() => {
    $ && ee.temperature !== ($ === "cool" ? 16 : 30) && R(null);
  }, [ee.temperature, $]);
  const le = (q) => r == null ? void 0 : r(q), J = () => {
    v((q) => !q), le(`空调${p ? "已关闭" : "已开启"}；温度保持 ${ee.temperature.toFixed(1)}°。`);
  }, he = (q) => {
    const F = Math.max(1, Math.min(5, Number(q)));
    y(F), v(!0), x({ left: !1, right: !1 }), R(null), le(`空调风量已调至 ${F} 档。`);
  }, H = (q) => {
    const F = !E[q];
    x((oe) => z ? { left: F, right: F } : { ...oe, [q]: F }), F && v(!0), R(null), le(`${q === "left" ? "主驾" : "副驾"}自动空调${F ? "已开启" : "已关闭"}。`);
  }, k = () => {
    const q = !z;
    B(q), q && x({ left: E.left, right: E.left }), le(`空调同步${q ? "已开启" : "已关闭"}。`);
  }, P = (q, F) => {
    c.toggle(q), le(`${F}${U[q] ? "已关闭" : "已开启"}。`);
  }, G = (q) => {
    const F = $ === q ? null : q;
    R(F), F && (v(!0), y(5), x({ left: !1, right: !1 }), c.setSession("temperature", F === "cool" ? 16 : 30)), le(F ? `最大制${F === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, M = (q, F, oe, Se, L) => /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: L },
      "aria-label": F,
      "aria-pressed": !!oe,
      onClick: Se,
      children: /* @__PURE__ */ i.jsx(Kc, { name: q })
    }
  );
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx(Oe, { className: "hmi-climate-background", src: d, designWidth: 1920, alt: "", draggable: "false", fetchPriority: "high" }),
      ["foot", "face", "windshield"].map((q) => /* @__PURE__ */ i.jsx(Oe, { className: "hmi-climate-airflow", style: { opacity: p ? 0.8 : 0 }, src: `${ci}${q}.png`, designWidth: 1920, alt: "", draggable: "false" }, q)),
      /* @__PURE__ */ i.jsx(Oe, { className: "hmi-climate-overlay", src: m, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => le("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: f, children: "座椅" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => le("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => le("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ i.jsx(Kc, { name: "vehicle" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ i.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ i.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ i.jsx(Kc, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-climate-fan-fill", style: { width: p ? Xh[g - 1] + 12 : 0 } }),
        Xh.map((q, F) => /* @__PURE__ */ i.jsx("i", { className: p && F === g - 1 ? "is-current" : "", style: { left: q, visibility: p && F < g - 1 ? "hidden" : "visible" } }, F)),
        /* @__PURE__ */ i.jsx("input", { "aria-label": "空调风量", "aria-valuetext": p ? `${g}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: g, onChange: (q) => he(q.target.value) })
      ] }),
      /* @__PURE__ */ i.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: p ? g : 0 }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": z, onClick: k, children: "同步" }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": E.left, onClick: () => H("left"), children: "自动" }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          M("rear-defog", "后挡风除雾", U.climateRearDefog, () => P("climateRearDefog", "后挡风除雾"), 40),
          M("front-defog", "前挡风除雾", U.climateFrontDefog, () => P("climateFrontDefog", "前挡风除雾"), 138),
          M("recirc", "内循环", Z, () => {
            I(!Z), le(`内循环${Z ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": p, "data-off": !p, onClick: J, children: /* @__PURE__ */ i.jsx(Kc, { name: "power" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          M("maxcool", "最大制冷", $ === "cool", () => G("cool"), 40),
          M("maxheat", "最大制热", $ === "heat", () => G("heat"), 138),
          M("fragrance", "香氛开关", U.fragrancePower, () => P("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": E.right, onClick: () => H("right"), children: "自动" }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": z, onClick: k, children: "同步" })
      ] })
    ] })
  ] });
}
const f1 = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), d1 = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, Zh = {
  icons: f1,
  symbolMap: d1
};
function m1(c, u) {
  const f = Number.isFinite(c) && c > 0 ? c : 1, r = Number.isFinite(u) && u > 0 ? u : 1;
  return f * r > 4 ? 8 : 4;
}
const j0 = _.createContext({ scale: 1, pixelRatio: 1 });
function su({ name: c, symbolId: u, className: f = "", ...r }) {
  var E;
  const { scale: d, pixelRatio: m } = _.useContext(j0), p = c || ((E = Zh.symbolMap[u]) == null ? void 0 : E.name), v = Zh.icons[p];
  if (!v) throw new Error(`Missing source App icon: ${c || u}`);
  const g = m1(d, m), y = v.variants[g];
  return /* @__PURE__ */ i.jsx(
    Oe,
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
      srcSet: l1([[y.url, y.size[0]]]),
      sizes: `${v.nativeSize[0] * d}px`
    }
  );
}
const h1 = [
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
function p1({ onOpenApp: c, onOpenSettings: u, onMap: f, onFeedback: r }) {
  const d = ([, m, p, v]) => {
    p === "app" ? c(v) : p === "settings" ? u(v) : p === "map" ? f() : r(`${m}服务待接入`);
  };
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-app-center",
      "aria-label": "应用中心",
      style: { backgroundImage: `url('${di("/hmi-assets/app-center/background@2x.png")}')` },
      children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-app-center-grid", children: h1.map((m) => /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "hmi-app-center-item",
            onClick: () => d(m),
            children: [
              /* @__PURE__ */ i.jsx(su, { name: `center-${m[0]}` }),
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
const gn = (c) => `/hmi-assets/control-center/${c}.svg`, $h = /* @__PURE__ */ new WeakMap(), g1 = [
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
], y1 = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function v1({ settings: c, scene: u, vehicle: f, onFeedback: r, onOpenSettings: d, onOpenApp: m, progress: p = 1 }) {
  const { values: v } = _.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, y] = _.useState(() => $h.get(c) || {
    "rear-screen": !1
  }), E = ($) => r == null ? void 0 : r($), x = ($, R) => {
    const U = { ...g, [$]: !g[$] };
    $h.set(c, U), y(U), E(`${R}：${U[$] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, z = ($, R) => {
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
      c.toggle(U), E(`${R}：${v[U] ? "关闭" : "开启"}。`);
    } else $ === "hud" ? d == null || d("display", "hud") : Object.hasOwn(g, $) ? x($, R) : E(`${R}：原稿未提供展开界面，待后续接入。`);
  }, B = ($) => $ === "lock" ? f.locked : $ === "charge" ? f.chargePort : $ === "wireless" ? v.wirelessCharging : $ === "fragrance" ? v.fragrancePower : $ === "front-defog" ? v.climateFrontDefog : $ === "rear-defog" ? v.climateRearDefog : Object.hasOwn(g, $) ? g[$] : void 0, Z = v.centerBrightness, I = 48 + 254 * Z / 100;
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": p, children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(Oe, { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-center-content", children: [
      g1.map(([$, R, U, ee, le]) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: U, top: ee },
          "aria-label": R,
          "aria-pressed": B($),
          onClick: () => z($, R),
          children: [
            /* @__PURE__ */ i.jsx("span", { children: R }),
            /* @__PURE__ */ i.jsx("img", { className: "hmi-control-tile-icon", src: gn($), alt: "", draggable: "false" }),
            le && /* @__PURE__ */ i.jsx("img", { className: "hmi-control-tile-corner", src: gn("corner"), alt: "", draggable: "false" })
          ]
        },
        $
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
            /* @__PURE__ */ i.jsx(Oe, { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ i.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-control-light-options", children: y1.map(([$, R, U, ee], le) => /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * le },
            "aria-label": R,
            "aria-pressed": f.lights.mode === $,
            onClick: () => u.setState({ lights: { mode: $ } }),
            children: ee ? /* @__PURE__ */ i.jsx("img", { src: gn(ee), alt: "", draggable: "false" }) : U
          },
          $
        )) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ i.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ i.jsx("img", { src: gn("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ i.jsx("div", { style: { width: I }, children: /* @__PURE__ */ i.jsx("i", {}) }),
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
              onChange: ($) => c.set("centerBrightness", Number($.target.value))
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
            /* @__PURE__ */ i.jsx("img", { src: gn("custom"), alt: "", draggable: "false" }),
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
const b1 = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function x1(c) {
  const u = b1.map(([d, m, p, v, g]) => ({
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
        const y = Qo(g.position, g.velocity, g.target, m, g.frequency);
        Math.abs(y.position - g.target) < 6e-4 && Math.abs(y.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = y.position, g.velocity = y.velocity, p = !0);
        for (const { node: E, closed: x } of g.nodes) E.rotation[g.axis] = x + g.radians * g.position;
        v = !0;
      }
      return r = p ? d : null, { changed: v, moving: p };
    }
  };
}
let S1 = 1;
const gt = (c) => JSON.parse(JSON.stringify(c)), Ic = (c, u, f) => Math.max(u, Math.min(f, c)), j1 = () => ({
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
}), w0 = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function Ro(c, u, f = "") {
  var r;
  for (const [d, m] of Object.entries(u || {})) {
    if (!Object.hasOwn(c, d)) continue;
    const p = f ? `${f}.${d}` : d;
    c[d] && typeof c[d] == "object" && !Array.isArray(c[d]) ? Ro(c[d], m, p) : typeof c[d] == "number" && Number.isFinite(m) ? c[d] = Ic(m, 0, 1) : (typeof c[d] == "boolean" && typeof m == "boolean" || typeof c[d] == "string" && ((r = w0[p]) != null && r.includes(m))) && (c[d] = m);
  }
}
function Kh(c, u) {
  if (!(u != null && u.lights)) return;
  const f = c.lights;
  if (Object.hasOwn(u.lights, "mode") && w0["lights.mode"].includes(u.lights.mode)) {
    if (f.mode === "auto") return;
    f.lowBeam = f.mode === "lowBeam", f.position = f.mode === "position", f.highBeam = !1;
  } else f.mode !== "auto" && (Object.hasOwn(u.lights, "lowBeam") || Object.hasOwn(u.lights, "position")) && (f.mode = f.lowBeam ? "lowBeam" : f.position ? "position" : "off");
}
class Jh {
  constructor({ initialState: u, invalidate: f = null } = {}) {
    this.id = `hmi-vehicle-scene-${S1++}`, this.state = j1(), Ro(this.state, u), Kh(this.state, u), this.environment = {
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
    } : ((r = (f = this.adapter) == null ? void 0 : f.dispose) == null || r.call(f), this.adapter = u || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((m = (d = this.adapter).initialize) == null || m.call(d, this.getSnapshot()), (v = (p = this.adapter).setVehicleState) == null || v.call(p, gt(this.state)), (y = (g = this.adapter).setEnvironment) == null || y.call(g, gt(this.environment)), (x = (E = this.adapter).setPointer) == null || x.call(E, gt(this.pointerState)), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var z, B;
      this.adapter === u && ((B = (z = this.adapter) == null ? void 0 : z.dispose) == null || B.call(z), this.adapter = null, this.notify());
    });
  }
  updateFrame(u) {
    var m, p, v, g, y, E, x;
    if (this.disposed) return;
    this.frame = gt(u);
    const f = (m = u.panes) == null ? void 0 : m.vehicle, r = f ? JSON.stringify(f) : null;
    f && r !== this.lastViewport && ((v = (p = this.adapter) == null ? void 0 : p.resize) == null || v.call(p, gt(f)), this.lastViewport = r);
    const d = u.camera ? JSON.stringify(u.camera) : null;
    u.camera && d !== this.lastCamera && ((y = (g = this.adapter) == null ? void 0 : g.setCamera) == null || y.call(g, gt(u.camera)), this.lastCamera = d), (x = (E = this.adapter) == null ? void 0 : E.render) == null || x.call(E, gt(u));
  }
  setState(u) {
    var f, r;
    if (!this.disposed)
      return Ro(this.state, u), Kh(this.state, u), (r = (f = this.adapter) == null ? void 0 : f.setVehicleState) == null || r.call(f, gt(this.state)), this.notify(), this.requestRender(), gt(this.state);
  }
  setEnvironment(u = {}) {
    var r, d;
    if (this.disposed) return;
    const f = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const m of f)
      !Object.hasOwn(u, m) || u[m] === void 0 || (m === "shadows" && u.shadows && typeof u.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...gt(u.shadows) } : this.environment[m] = gt(u[m]));
    (d = (r = this.adapter) == null ? void 0 : r.setEnvironment) == null || d.call(r, gt(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: u, x: f = this.pointerState.x, y: r = this.pointerState.y } = {}) {
    var v, g;
    if (this.disposed) return;
    const d = this.pointerState, m = Ic(Number.isFinite(f) ? f : d.x, -1, 1), p = Ic(Number.isFinite(r) ? r : d.y, -1, 1);
    return d.deltaX = u === "move" && d.dragging ? m - d.x : 0, d.deltaY = u === "move" && d.dragging ? p - d.y : 0, u === "start" && (d.dragging = !0), (u === "end" || u === "cancel") && (d.dragging = !1), d.x = m, d.y = p, d.orbit.yaw += d.deltaX, d.orbit.pitch = Ic(d.orbit.pitch + d.deltaY, -1, 1), (g = (v = this.adapter) == null ? void 0 : v.setPointer) == null || g.call(v, gt(d)), this.requestRender(), gt(d);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(u) {
    this.invalidate = u;
  }
  requestRender() {
    var u, f;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((f = (u = this.adapter) == null ? void 0 : u.render) == null || f.call(u, gt(this.frame))));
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
const oi = "/hmi-assets/", Fh = {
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
function lu({ name: c, className: u = "" }) {
  const f = `hmi-source-icon ${u}`;
  return c === "pause" ? /* @__PURE__ */ i.jsx("img", { draggable: "false", className: f, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ i.jsx(su, { symbolId: Fh[c], className: f }) : /* @__PURE__ */ i.jsx("img", { draggable: "false", className: f, "data-chrome-icon": c, src: `${oi}icons/${Fh[c]}.svg`, alt: "" });
}
function Ba({ name: c, label: u, x: f, y: r, size: d, onClick: m, children: p, ...v }) {
  return /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: f, top: r, width: d, height: d }, "aria-label": u, onClick: m, ...v, children: p || /* @__PURE__ */ i.jsx(lu, { name: c }) });
}
function w1({ playing: c = !1, onTogglePlay: u, muted: f = !1, onVolume: r, track: d, progress: m = 55, onNext: p, temperature: v = 23, onTemperatureChange: g, onHome: y, onMap: E, onMedia: x, onSurround: z, onWeather: B, onVehicle: Z, onSeat: I, onClimate: $, onApps: R, onArtworkIntent: U }) {
  const ee = Number.isFinite(Number(v)) ? Number(v) : 23, le = (d == null ? void 0 : d.id) === 0 ? `${d.image}?size=dock` : (d == null ? void 0 : d.image) || `${oi}bitmaps/album-current.png`, J = (G) => g == null ? void 0 : g(Math.min(30, Math.max(16, ee + G))), he = _.useRef(), H = () => clearTimeout(he.current);
  _.useEffect(() => H, []);
  const k = (G) => ({
    onPointerEnter: (M) => {
      M.pointerType === "mouse" && (H(), he.current = setTimeout(() => U == null ? void 0 : U(G, "low"), 100));
    },
    onPointerLeave: H,
    onPointerDown: () => {
      H(), U == null || U(G, "high");
    }
  }), P = [
    ["vehicle", "车辆控制", Z],
    ["map", "地图", E],
    ["surround", "全景影像", z],
    ["music", "QQ音乐", x],
    ["weather", "天气", B],
    ["apps", "更多应用", R]
  ];
  return /* @__PURE__ */ i.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ i.jsx(Ba, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: y }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-cover-button", onClick: x, "aria-label": "打开音乐", children: /* @__PURE__ */ i.jsx(Oe, { src: le, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-track", onClick: x, children: d != null && d.id ? d.title : "The Clouds In …" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(m), children: [
        /* @__PURE__ */ i.jsx("span", { style: { width: `${m}%` } }),
        /* @__PURE__ */ i.jsx("i", { style: { left: `calc(${m}% - 4px)` } })
      ] }),
      /* @__PURE__ */ i.jsx(Ba, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: u, "aria-pressed": c, children: /* @__PURE__ */ i.jsx(lu, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ i.jsx(Ba, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: p })
    ] }),
    P.map(([G, M, q], F) => /* @__PURE__ */ i.jsx(
      Ba,
      {
        name: G,
        label: M,
        x: 652 + F * 116,
        y: 22,
        size: 56,
        onClick: q,
        ...k(G)
      },
      G
    )),
    /* @__PURE__ */ i.jsx(Ba, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => J(-0.5), children: /* @__PURE__ */ i.jsx(lu, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${ee.toFixed(1)}度，点击打开空调界面`, onClick: $, ...k("climate"), children: /* @__PURE__ */ i.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: ee.toFixed(1) }) }),
    /* @__PURE__ */ i.jsx(Ba, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => J(0.5) }),
    /* @__PURE__ */ i.jsx(Ba, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: I, ...k("seat") }),
    /* @__PURE__ */ i.jsx(Ba, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": f, onClick: r })
  ] });
}
function E1({ singleWeight: c = 1, wirelessEnabled: u = !0, darkArtwork: f = !1, onSwitch: r, onFeedback: d }) {
  const m = Math.max(0, Math.min(1, c)), p = m < 0.01, v = m < 0.99, g = (y, E, x, z = 1) => /* @__PURE__ */ i.jsx("div", { className: "hmi-status-icon", style: { left: E, opacity: z }, role: "img", "aria-label": x, "aria-hidden": z < 0.01, children: /* @__PURE__ */ i.jsx(lu, { name: y }) }, y);
  return /* @__PURE__ */ i.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": f, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-status-home", style: { opacity: m, pointerEvents: p ? "none" : "auto" }, inert: p, "aria-hidden": p, children: [
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => d == null ? void 0 : d("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ i.jsx("img", { src: `${oi}icons/login-avatar.svg`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ i.jsx(Ba, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => d == null ? void 0 : d("暂无新消息") }),
      /* @__PURE__ */ i.jsx(Ba, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: r }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => d == null ? void 0 : d("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * m, u ? "无线充电" : "无线充电已关闭", u ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", m),
    g("wifi", 1393 + 80 * m, "无线网络已连接"),
    g("signal", 1481 + 80 * m, "5G信号"),
    g("battery", 1569 + 80 * m, "电量"),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * m, width: 51 }, children: "50%" }),
    /* @__PURE__ */ i.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * m, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - m, pointerEvents: m > 0.99 ? "none" : "auto" }, tabIndex: m > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": m > 0.99, onClick: () => d == null ? void 0 : d("账户服务待接入"), children: v && /* @__PURE__ */ i.jsx(
      "img",
      {
        src: `${oi}bitmaps/profile-160.webp`,
        srcSet: `${oi}bitmaps/profile-160.webp 160w, ${oi}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const Wh = (c, u = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${u}`, A1 = [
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
], D1 = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], na = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: Wh("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...A1.map((c, u) => Object.freeze({ id: u + 1, kind: "playlist", title: c, artist: "", image: Wh(`playlist-${String(u + 1).padStart(2, "0")}`, u < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(D1[u] || [0, 0, 180, 180]) }))
]), Oo = "/hmi-assets/apps-20261112/music/icons/", E0 = "/hmi-assets/", C1 = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, T1 = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function yn({ name: c, className: u = "" }) {
  const f = `hmi-media-icon ${u}`;
  return c === "pause" ? /* @__PURE__ */ i.jsx("img", { className: f, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ i.jsx(su, { name: "media-qq-music", className: f }) : /* @__PURE__ */ i.jsx("img", { className: f, src: `${E0}icons/${C1[c]}.svg`, alt: "", draggable: "false" });
}
function N1({ playing: c = !1, onTogglePlay: u, onSelectTrack: f, trackIndex: r = 0, onExpand: d, onFeedback: m }) {
  const [p, v] = _.useState("推荐"), g = Math.max(0, Math.min(na.length - 1, r)), y = na[g], E = (B) => {
    f == null || f(B), m == null || m("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, x = (B) => {
    v(B), B !== "推荐" && (m == null || m(`已选择「${B}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, z = () => {
    u == null || u();
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ i.jsxs("button", { className: "hmi-media-source", onClick: d, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ i.jsx(yn, { name: "qq" }),
        /* @__PURE__ */ i.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ i.jsx(yn, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((B, Z) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: `hmi-media-tab${p === B ? " is-active" : ""}`,
          style: { left: [298, 394, 490][Z], width: Z === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": p === B,
          "aria-controls": "hmi-music-library",
          onClick: () => x(B),
          children: B
        },
        B
      )) })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${p}歌单`, tabIndex: 0, children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-library", children: [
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
        /* @__PURE__ */ i.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ i.jsx(yn, { name: "play" }) })
      ] }),
      /* @__PURE__ */ i.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-media-albums", children: T1.map((B, Z) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => E(Z + 1),
          "aria-label": `选择歌单：${B.title.replace(`
`, " ")}`,
          "aria-pressed": g === Z + 1,
          children: [
            /* @__PURE__ */ i.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ i.jsx(Oe, { src: `${E0}bitmaps/${B.image}`, alt: "", draggable: "false", style: { left: B.rect[0], top: B.rect[1], width: B.rect[2], height: B.rect[3] } }) }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-media-album-title", children: B.title })
          ]
        },
        B.image
      )) })
    ] }) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ i.jsx(Oe, { className: "hmi-media-current-cover", src: y.id === 0 ? `${y.image}?size=dock` : y.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ i.jsx("strong", { children: y.title.replace(`
`, " ") }),
        /* @__PURE__ */ i.jsx("span", { children: y.artist })
      ] }),
      /* @__PURE__ */ i.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: z, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ i.jsx(yn, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ i.jsx("button", { className: "hmi-media-next", onClick: () => E((g + 1) % na.length), "aria-label": "下一首", children: /* @__PURE__ */ i.jsx(yn, { name: "next" }) })
    ] })
  ] });
}
const _e = (c = 408, u = 128, f, r) => ({
  position: "absolute",
  left: c - 408,
  top: `calc(${u}px - var(--hmi-settings-origin-y, 128px))`,
  width: f,
  height: r
}), z1 = (c, u) => c != null && c.startsWith("/") ? c : `/hmi-assets/settings/${u ? "common/" : ""}icons/${c}.svg`, Zo = _.createContext(!1);
function mi(c, u) {
  return _.useContext(Zo) && u ? u : c;
}
function Ht({ name: c, common: u = !1, ...f }) {
  return /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: z1(c, u), alt: "", draggable: "false", ...f });
}
function A0({ src: c, lightSrc: u, x: f, y: r, width: d, height: m, style: p, ...v }) {
  const g = mi(c, u);
  return /* @__PURE__ */ i.jsx(Oe, { alt: "", draggable: "false", src: g, style: { ..._e(f, r, d, m), ...p }, ...v });
}
function pi({ x: c = 408, y: u, width: f = 1448, height: r, radius: d = 32, style: m, children: p, ...v }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-detail-card", style: { ..._e(c, u, f, r), borderRadius: d, ...m }, ...v, children: p });
}
function kt({ x: c = 440, y: u, width: f, height: r, size: d = 24, lineHeight: m = 36, weight: p = 400, color: v, children: g, style: y, as: E = "p", ...x }) {
  return /* @__PURE__ */ i.jsx(E, { className: "hmi-detail-text", style: { ..._e(c, u, f, r), fontSize: d, lineHeight: `${m}px`, fontWeight: p, color: v, ...y }, ...x, children: g });
}
function ke({ x: c = 440, y: u, info: f = !0, children: r, style: d }) {
  return /* @__PURE__ */ i.jsxs("h3", { className: "hmi-setting-title", style: { ..._e(c, u), ...d }, children: [
    r,
    f && /* @__PURE__ */ i.jsx(Ht, { name: "info" })
  ] });
}
function $o({ name: c, src: u, label: f }) {
  const r = mi(`/hmi-assets/settings/cars/${c}.webp`, `/hmi-assets/settings/cars/${c}-light.webp`);
  return /* @__PURE__ */ i.jsx(
    Oe,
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
function vt({ title: c, y: u, height: f, children: r }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(kt, { as: "h2", x: 408, y: u, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: c }),
    /* @__PURE__ */ i.jsx(pi, { y: u + 60, height: f, children: r })
  ] });
}
function et({ x: c = 440, y: u, width: f = 1384, style: r }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-divider", style: { ..._e(c, u - 0.5, f, 1), ...r } });
}
function Fe({ x: c = 440, y: u, width: f = 1384, value: r, onChange: d, children: m, label: p, description: v, icon: g, disabled: y = !1, style: E }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${v ? "has-description" : ""}`, style: { ..._e(c, u, f, 128), ...E }, children: [
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": p || m, "aria-checked": !!r, disabled: y, onClick: () => d(!r), children: /* @__PURE__ */ i.jsx("span", {}) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        g && /* @__PURE__ */ i.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ i.jsx(Ht, { name: typeof g == "string" ? g : "wiper-row" }) }),
        m
      ] }),
      v && /* @__PURE__ */ i.jsx("p", { children: v })
    ] })
  ] });
}
function Ct({ x: c = 440, y: u, width: f = 1384, height: r = 80, items: d, value: m, onChange: p, label: v, disabled: g = !1, style: y }) {
  const E = d.map((x, z) => typeof x == "string" ? { value: z, label: x } : x);
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": v, style: { ..._e(c, u, f, r), ...y }, children: E.map((x) => /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-label": x.ariaLabel || void 0, disabled: g || x.disabled, "aria-pressed": m === x.value, onClick: () => p(x.value), children: [
    x.icon && /* @__PURE__ */ i.jsx(Ht, { name: x.icon, common: x.common ?? !0 }),
    /* @__PURE__ */ i.jsx("span", { children: x.label })
  ] }, x.value)) });
}
function M1({ x: c = 440, y: u, width: f = 676, value: r, onChange: d, label: m, min: p = 0, max: v = 100, step: g = 1, minLabel: y = "小", maxLabel: E = "大", suffix: x = "", hideValue: z = !1, disabled: B = !1, style: Z, thumbWidth: I = 145 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ..._e(c, u, f, 80), "--hmi-detail-thumb-width": `${I}px`, ...Z }, children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-min", children: y }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-max", children: E }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", style: { left: (f - I) / 2, width: I }, children: z ? "" : `${r}${x}` }),
    /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": m, "aria-valuetext": z ? void 0 : `${r}${x}`, min: p, max: v, step: g, disabled: B, value: r, onChange: ($) => d(Number($.target.value)) })
  ] });
}
function Zl({ x: c = 440, y: u, width: f = 320, height: r = 80, children: d, label: m, icon: p, common: v = !1, corner: g = !1, onClick: y, disabled: E = !1, style: x }) {
  return /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": m || (typeof d == "string" ? d : void 0), disabled: E, style: { ..._e(c, u, f, r), ...x }, onClick: y, children: [
    p && /* @__PURE__ */ i.jsx(Ht, { name: p, common: v }),
    /* @__PURE__ */ i.jsx("span", { children: d }),
    g && /* @__PURE__ */ i.jsx(Ht, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const B1 = "/hmi-assets/settings/icons/info.svg", k1 = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function L1(c, u) {
  return c.enabledWhen ? (Array.isArray(c.enabledWhen) ? c.enabledWhen : [c.enabledWhen]).every((r) => u[r.key] === r.value) : !0;
}
function R1({ control: c, values: u, session: f, store: r, onFeedback: d }) {
  var $, R;
  const { type: m, key: p, label: v } = c, g = L1(c, u), y = c.sessionKey ? f[c.sessionKey] : u[p], E = (($ = c.descriptionLabels) == null ? void 0 : $[String(y)]) ?? c.description, x = c.icon || k1[p], z = ((R = c.valueLabels) == null ? void 0 : R[String(y)]) ?? c.value ?? (typeof y == "boolean" ? y ? "已开启" : "已关闭" : y) ?? "—", B = (U) => {
    c.sessionKey ? r.setSession(c.sessionKey, U) : r.set(p, U), c.feedback && d(c.feedback);
  }, Z = (c.options || []).map((U) => typeof U == "object" ? U : { value: U, label: String(U) }), I = () => {
    c.command && r.command(c.command), d(c.feedback || `${v}：相关服务待接入。`);
  };
  return /* @__PURE__ */ i.jsx("div", { className: `hmi-framework-control hmi-framework-control--${m}`, "data-setting": p, children: m === "toggle" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: "hmi-setting-toggle",
        role: "switch",
        "aria-label": v,
        "aria-checked": !!y,
        disabled: !g,
        onClick: () => B(!y),
        children: /* @__PURE__ */ i.jsx("span", {})
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ i.jsx("span", { children: v }),
      E && /* @__PURE__ */ i.jsx("p", { children: E })
    ] })
  ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    (m !== "action" || c.buttonLabel && c.buttonLabel !== v) && /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-label", children: [
      x && /* @__PURE__ */ i.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${x}.svg`, alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: v }),
      c.info && /* @__PURE__ */ i.jsx("img", { src: B1, alt: "" })
    ] }),
    E && /* @__PURE__ */ i.jsx("p", { className: "hmi-framework-description", children: E }),
    m === "segments" && /* @__PURE__ */ i.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": v, children: Z.map((U) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        disabled: !g,
        "aria-pressed": y === U.value,
        onClick: () => B(U.value),
        children: U.label
      },
      String(U.value)
    )) }),
    m === "range" && /* @__PURE__ */ i.jsxs("div", { className: `hmi-framework-range${c.key === "ambientHuePosition" ? " is-color" : ""}`, children: [
      /* @__PURE__ */ i.jsx("span", { children: c.minLabel ?? c.min ?? 0 }),
      /* @__PURE__ */ i.jsx(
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
          onChange: (U) => B(Number(U.target.value))
        }
      ),
      /* @__PURE__ */ i.jsx("span", { children: c.maxLabel ?? c.max ?? 100 }),
      !c.hideValue && /* @__PURE__ */ i.jsxs("output", { "aria-hidden": "true", children: [
        y,
        c.unit || ""
      ] })
    ] }),
    m === "action" && /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: "hmi-framework-action",
        disabled: !g,
        onClick: I,
        children: c.buttonLabel || v
      }
    ),
    m === "status" && /* @__PURE__ */ i.jsx("output", { className: "hmi-framework-value", children: z })
  ] }) });
}
function O1({ page: c, snapshot: u, store: f, onFeedback: r }) {
  return c ? c.pending ? /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-framework", children: /* @__PURE__ */ i.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ i.jsx("h2", { children: c.title }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-framework-card hmi-framework-empty", children: [
      /* @__PURE__ */ i.jsx("h3", { children: "暂无可用内容" }),
      /* @__PURE__ */ i.jsx("p", { children: "此页面将在后续完善。" })
    ] })
  ] }) }) : /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-framework", "data-framework-page": c.sourceId, children: c.sections.map((d, m) => /* @__PURE__ */ i.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ i.jsx("h2", { children: d.title }),
    d.description && /* @__PURE__ */ i.jsx("p", { className: "hmi-framework-description", children: d.description }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-framework-card", children: d.controls.map((p, v) => /* @__PURE__ */ i.jsx(
      R1,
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
const ys = [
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
], _1 = {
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
}, U1 = {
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
}, _o = "var(--hmi-text-secondary)", ka = (c, u) => (f) => c.set(u, f), lt = (c, u, f) => ({ value: c, label: u, ...f ? { icon: f } : {} }), q1 = /* @__PURE__ */ i.jsx(Ht, { name: "info", className: "hmi-le-row-info" });
function hi({ y: c, title: u, field: f, snapshot: r, store: d, withInfo: m = !1, ...p }) {
  return /* @__PURE__ */ i.jsxs(Fe, { y: c - 8, value: r.values[f], onChange: ka(d, f), label: u, ...p, children: [
    u,
    m && q1
  ] });
}
function Dn({ y: c, children: u, ...f }) {
  return /* @__PURE__ */ i.jsx(kt, { y: c, size: 20, lineHeight: 30, color: _o, ...f, children: u });
}
function H1({ snapshot: c, store: u }) {
  const f = c.values;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(vt, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ i.jsx(ke, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 398, width: 1030, label: "车外灯光", value: f.exteriorLightMode, onChange: ka(u, "exteriorLightMode"), items: [
      lt("off", "关闭"),
      { ...lt("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...lt("position", "", "position-light"), ariaLabel: "位置灯" },
      lt("auto", "自动")
    ] }),
    /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: _e(1502, 398, 322, 80), "aria-pressed": f.rearFogLight, onClick: () => u.set("rearFogLight", !f.rearFogLight), children: [
      /* @__PURE__ */ i.jsx(Ht, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ i.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ i.jsx(et, { y: 534 }),
    /* @__PURE__ */ i.jsx(Ht, { common: !0, name: "headlight-height", style: _e(440, 590, 48, 48) }),
    /* @__PURE__ */ i.jsx(ke, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 662, label: "前照明灯高度调节", value: f.headlightHeight, onChange: ka(u, "headlightHeight"), items: [
      lt("lowest", "最低"),
      lt("low", "低"),
      lt("middle", "中"),
      lt("high", "高"),
      lt("highest", "最高")
    ] }),
    /* @__PURE__ */ i.jsx(et, { y: 798 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 854, value: f.intelligentHighBeam, onChange: ka(u, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1014, value: f.rearPositionWithDrl, onChange: ka(u, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ i.jsx(vt, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 1388, label: "伴我回家", value: f.followMeHome, onChange: ka(u, "followMeHome"), items: [lt("off", "关闭"), lt("15", "15s"), lt("30", "30s"), lt("60", "60s")] }),
    /* @__PURE__ */ i.jsx(Dn, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ i.jsx(et, { y: 1570 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 1692, label: "迎送宾灯光", value: f.welcomeLighting, onChange: ka(u, "welcomeLighting"), items: [lt("off", "关闭"), lt("cheerful", "欢快"), lt("comfort", "舒适"), lt("free", "自由")] }),
    /* @__PURE__ */ i.jsx(et, { y: 1828 }),
    /* @__PURE__ */ i.jsx(hi, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: c, store: u }),
    /* @__PURE__ */ i.jsx(hi, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: c, store: u })
  ] });
}
function Y1({ snapshot: c, store: u }) {
  const f = mi("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), r = c.values;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-mask-x", style: _e(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ i.jsx(Oe, { src: f, alt: "", draggable: "false", fetchPriority: "high" }) }) }) }) }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: _e(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": r.ambientEnabled, onClick: () => u.set("ambientEnabled", !r.ambientEnabled), children: /* @__PURE__ */ i.jsx(Ht, { common: !0, name: "close" }) }),
    /* @__PURE__ */ i.jsx(pi, { y: 702, height: 468 }),
    /* @__PURE__ */ i.jsx(ke, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 800, width: 676, label: "氛围灯模式", value: r.ambientMode, onChange: ka(u, "ambientMode"), disabled: !r.ambientEnabled, items: [lt("static", "静态"), lt("music", "音乐律动")] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-brightness", style: _e(1148, 800, 676, 80), children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * r.ambientBrightness) } }),
      /* @__PURE__ */ i.jsx(Ht, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: r.ambientBrightness, disabled: !r.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (d) => u.set("ambientBrightness", Number(d.target.value)) })
    ] }),
    /* @__PURE__ */ i.jsx(et, { y: 936 }),
    /* @__PURE__ */ i.jsx(ke, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 1058, width: 676, label: "氛围灯颜色模式", value: r.ambientColorMode, onChange: ka(u, "ambientColorMode"), disabled: !r.ambientEnabled, items: [lt("single", "单色"), lt("multiple", "多色")] }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-hue", style: _e(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * r.ambientHuePosition } }),
      /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: r.ambientHuePosition, disabled: !r.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (d) => u.set("ambientHuePosition", Number(d.target.value)) })
    ] })
  ] });
}
function G1({ snapshot: c, store: u, discharge: f }) {
  const r = f ? "dischargeLimit" : "chargeLimit", d = c.values[r], m = f ? 93 + (d - 15) * 6.68 : 627 + (d - 92) * 6.68;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: `hmi-le-energy-bar ${f ? "is-discharge" : ""}`, style: _e(468, 900, 676, 80), children: /* @__PURE__ */ i.jsx("div", {}) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-ticks", style: _e(f ? 524 : 842, 988, f ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: f ? 71 : 51 }, (p, v) => /* @__PURE__ */ i.jsx("i", { style: { left: v * 6, height: v === 0 || v === (f ? 70 : 30) || v === 50 && !f ? 16 : 8 } }, v)) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-limit-marker", style: _e(468 + Math.min(674, Math.max(2, m)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsxs(kt, { x: 468 + Math.min(674, Math.max(2, m)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      d,
      "%"
    ] }),
    /* @__PURE__ */ i.jsx("input", { className: "hmi-le-limit-input", style: _e(468, 876, 676, 128), "aria-label": f ? "放电电量限值" : "充电限值", "aria-valuetext": `${d}%`, type: "range", min: "0", max: "100", step: "1", value: d, onChange: (p) => u.set(r, Number(p.target.value)) }),
    !f && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(Dn, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ i.jsx(Dn, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function D0({ snapshot: c, store: u, onFeedback: f, discharge: r = !1 }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(pi, { y: 232, height: r ? 832 : 866, children: /* @__PURE__ */ i.jsx($o, { name: r ? "discharge" : "charge", label: r ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-le-cltc", style: _e(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ i.jsx(kt, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ i.jsx(kt, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ i.jsx(kt, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 440, size: 28, lineHeight: 42, color: _o, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ i.jsxs(Zl, { x: 468, y: 522, width: 321, onClick: () => f == null ? void 0 : f(`当前仅为原型${r ? "放" : "充"}电会话状态；未连接车辆${r ? "放" : "充"}电设备。`), children: [
      "停止",
      r ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ i.jsx(et, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ i.jsx(ke, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 760, size: 28, lineHeight: 42, color: _o, children: r ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ i.jsx(G1, { snapshot: c, store: u, discharge: r })
  ] });
}
function Q1({ snapshot: c, store: u, onFeedback: f }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(D0, { snapshot: c, store: u, onFeedback: f }),
    /* @__PURE__ */ i.jsx(pi, { y: 1154, height: 1024 }),
    /* @__PURE__ */ i.jsx(hi, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: c, store: u }),
    /* @__PURE__ */ i.jsx(Zl, { y: 1314, width: 321, corner: !0, disabled: !c.values.scheduledCharging, onClick: () => f == null ? void 0 : f("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ i.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ i.jsx("span", { children: "每天" }),
      /* @__PURE__ */ i.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ i.jsx(et, { y: 1450 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ i.jsx(Zl, { y: 1572, width: 321, onClick: () => f == null ? void 0 : f("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ i.jsx(Dn, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ i.jsx(hi, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: c, store: u, withInfo: !0 }),
    /* @__PURE__ */ i.jsx(et, { y: 1898 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ i.jsx(M1, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: c.values.chargeCurrentLimit, onChange: ka(u, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ i.jsx(Dn, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function V1({ snapshot: c, store: u, onFeedback: f }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ i.jsx(D0, { snapshot: c, store: u, onFeedback: f, discharge: !0 }),
    /* @__PURE__ */ i.jsx(pi, { y: 1120, height: 320 }),
    /* @__PURE__ */ i.jsx(hi, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: c, store: u, withInfo: !0 }),
    /* @__PURE__ */ i.jsx(hi, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: c, store: u, withInfo: !0 })
  ] });
}
const X1 = {
  "lights/exterior": { Component: H1, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: Y1, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: Q1, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: V1, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, Z1 = `// Coordinates are on the full driving-mode card, including its empty right side.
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
`, $1 = `// UVs are registered to the entire Sketch card, including its empty right side.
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
`, K1 = `precision highp float;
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
`, J1 = ["sport", "eco", "comfort", "performance", "snow"], F1 = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, W1 = K1.replace("#include FLOW", Z1).replace("#include ATMOSPHERE", $1);
function I1(c) {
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
function P1(c) {
  const u = document.createElement("canvas");
  u.width = 128, u.height = 64;
  const f = u.getContext("2d");
  f.fillStyle = "#19181a", f.fillRect(0, 0, u.width, u.height), f.drawImage(c, 540, 767, 378, 88, 0, 0, u.width, u.height);
  const { data: r } = f.getImageData(0, 0, u.width, u.height), d = new Uint8Array(u.width * u.height);
  for (let m = 0; m < u.height; m++) {
    const p = m * u.width;
    let v = 0, g = 0;
    for (let x = 0; x < u.width; x++) {
      const z = (p + x) * 4, B = Math.round(0.21 * r[z] + 0.72 * r[z + 1] + 0.07 * r[z + 2]);
      d[p + x] = B, v += B, g += B * B;
    }
    const y = v / u.width, E = Math.sqrt(Math.max(16, g / u.width - y * y));
    for (let x = 0; x < u.width; x++)
      d[p + x] = Math.min(255, Math.max(0, 128 + 47 * (d[p + x] - y) / E));
  }
  return { width: u.width, height: u.height, values: d };
}
function e2(c, u) {
  const f = u.createProgram(), r = [];
  for (const [U, ee] of [[u.VERTEX_SHADER, F1], [u.FRAGMENT_SHADER, W1]]) {
    const le = u.createShader(U);
    u.shaderSource(le, ee), u.compileShader(le), u.attachShader(f, le), r.push(le);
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
  const g = ["uArt", "uMask", "uPrevious", "uRoad"].map((U, ee) => {
    const le = u.createTexture();
    return u.activeTexture(u.TEXTURE0 + ee), u.bindTexture(u.TEXTURE_2D, le), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.LINEAR), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, u.LINEAR), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, 1, 1, 0, u.RGBA, u.UNSIGNED_BYTE, new Uint8Array(4)), u.uniform1i(u.getUniformLocation(f, U), ee), le;
  }), y = u.getUniformLocation(f, "uMode"), E = u.getUniformLocation(f, "uTime"), x = u.getUniformLocation(f, "uHandoff"), z = u.getUniformLocation(f, "uWheelPace"), B = u.getUniformLocation(f, "uCard"), Z = u.getUniformLocation(f, "uLight");
  let I = null, $ = !1, R = !1;
  return {
    use(U, ee, le, J, he) {
      if (U === I) return;
      $ = !!I, [g[0], g[2]] = [g[2], g[0]], u.activeTexture(u.TEXTURE2), u.bindTexture(u.TEXTURE_2D, g[2]), I = U;
      const H = J1.indexOf(ee);
      if ([U, I1(H)].forEach((k, P) => {
        u.activeTexture(u.TEXTURE0 + P), u.bindTexture(u.TEXTURE_2D, g[P]), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, u.RGBA, u.UNSIGNED_BYTE, k);
      }), H === 0 && (u.uniform2f(z, le, J), !R)) {
        const k = P1(U);
        u.activeTexture(u.TEXTURE3), u.bindTexture(u.TEXTURE_2D, g[3]), u.texImage2D(u.TEXTURE_2D, 0, u.LUMINANCE, k.width, k.height, 0, u.LUMINANCE, u.UNSIGNED_BYTE, k.values), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.MIRRORED_REPEAT), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.MIRRORED_REPEAT), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.LINEAR_MIPMAP_LINEAR), u.generateMipmap(u.TEXTURE_2D), R = !0;
      }
      he ? u.uniform3f(B, 238 / 255, 242 / 255, 252 / 255) : u.uniform3f(B, 0.098, 0.094, 0.102), u.uniform1f(Z, Number(he)), u.uniform1i(y, H);
    },
    resize() {
      const U = c.getBoundingClientRect(), ee = Math.min(devicePixelRatio, 2), le = Math.max(1, Math.min(1564, Math.round(U.width * ee))), J = Math.max(1, Math.min(1044, Math.round(U.height * ee)));
      (c.width !== le || c.height !== J) && (c.width = le, c.height = J), u.viewport(0, 0, le, J);
    },
    draw(U) {
      const ee = Math.min(1, U / 0.32);
      u.uniform1f(x, $ ? 1 - ee * ee * (3 - 2 * ee) : 0), u.uniform1f(E, U), u.drawArrays(u.TRIANGLES, 0, 3);
    },
    dispose() {
      g.forEach((U) => u.deleteTexture(U)), u.deleteBuffer(p), u.deleteProgram(f);
    }
  };
}
function t2({ image: c, mode: u, visible: f, wheelPeriod: r, wheelRise: d, light: m }) {
  const p = _.useRef(null), v = _.useRef(null), g = _.useRef(null);
  return _.useLayoutEffect(() => {
    var y;
    v.current = { image: c, mode: u, visible: f, wheelPeriod: r, wheelRise: d, light: m }, (y = g.current) == null || y.call(g);
  }, [c, u, f, r, d, m]), _.useLayoutEffect(() => {
    const y = p.current, E = matchMedia("(prefers-reduced-motion:reduce)");
    let x = null, z = null, B = 0, Z = 0, I = 0, $ = null, R = !1;
    function U() {
      cancelAnimationFrame(B), B = 0, Z = 0;
    }
    function ee(H) {
      Z && (I += Math.min(0.08, (H - Z) / 1e3)), Z = H, z.draw(I), B = requestAnimationFrame(ee);
    }
    function le() {
      const { image: H, mode: k, visible: P, wheelPeriod: G, wheelRise: M, light: q } = v.current;
      if (!H || !P || E.matches || R) {
        U();
        return;
      }
      if (!z) {
        if (x = y.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !x || x.isContextLost()) return;
        try {
          z = e2(y, x);
        } catch (F) {
          console.error("Driving light shader", F), R = !0;
          return;
        }
      }
      $ !== H && (z.use(H, k, G, M, q), $ = H, I = 0, Z = 0), z.resize(), z.draw(I), B || (B = requestAnimationFrame(ee));
    }
    const J = (H) => {
      H.preventDefault(), U(), z = null, $ = null;
    }, he = () => {
      R = !1, le();
    };
    return g.current = le, E.addEventListener("change", le), window.addEventListener("resize", le), y.addEventListener("webglcontextlost", J), y.addEventListener("webglcontextrestored", he), le(), () => {
      U(), g.current = null, E.removeEventListener("change", le), window.removeEventListener("resize", le), y.removeEventListener("webglcontextlost", J), y.removeEventListener("webglcontextrestored", he), z == null || z.dispose(), x && queueMicrotask(() => {
        var H;
        y.isConnected || (H = x.getExtension("WEBGL_lose_context")) == null || H.loseContext();
      });
    };
  }, []), /* @__PURE__ */ i.jsx("canvas", { ref: p, className: "hmi-mode-light", "aria-hidden": "true" });
}
const C0 = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, Eo = "/hmi-assets/settings/cars";
let Jc;
function a2(c) {
  if (Jc) return Jc;
  const u = c.naturalWidth / 4, f = 2 * Math.PI / (80 * C0.sport.period);
  return Jc = [0, 1].map((r) => {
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
  }), Jc;
}
function l2({ surface: c }) {
  const u = _.useRef(null);
  return _.useLayoutEffect(() => {
    u.current.getContext("2d").drawImage(c, 0, 0);
  }, [c]), /* @__PURE__ */ i.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ i.jsx("canvas", { ref: u, width: c.width, height: c.height }),
    /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function Ih({ axle: c, rear: u, reflected: f, shutter: r }) {
  const [d, m, p, v, g] = c, y = {
    left: `${(d + 0.5 - p) / 2172 * 100}%`,
    top: `${((f ? g : m) + 0.5) / 1044 * 100}%`,
    width: `${2 * p / 2172 * 100}%`,
    "--wheel-projection": v / p * (f ? 0.82 : 1),
    "--axle-row": u ? "100%" : "0%"
  };
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (f ? " hmi-wheel-reflection" : ""), style: y, children: [
    (!f || !r) && /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-wheel-face", children: r ? /* @__PURE__ */ i.jsx(l2, { surface: r }) : /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !f && /* @__PURE__ */ i.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function s2({ mode: c }) {
  const u = _.useRef(null), f = _.useContext(Zo), r = `${Eo}/${c.key}${f ? "-light" : ""}.webp`, [d, m] = _.useState(!1), [p, v] = _.useState(() => ({ mode: c, light: f, src: r, moving: !1 }));
  _.useEffect(() => {
    let Z = !0;
    const I = Yh(`${Eo}/wheels/${c.key}.webp`, "auto").catch(() => null), $ = { mode: c, light: f, src: r, moving: !1 };
    return Yh(r).then(async (R) => {
      if (!Z) return;
      v({ ...$, image: R });
      const U = await I;
      Z && U && v({
        ...$,
        image: R,
        moving: !0,
        shutters: c.key === "sport" ? a2(U) : null
      });
    }).catch(() => {
      Z && v($);
    }), () => {
      Z = !1;
    };
  }, [c, f, r]), _.useEffect(() => {
    let Z = !1;
    const I = () => m(Z && !document.hidden), $ = new IntersectionObserver(([R]) => {
      Z = R.isIntersecting, I();
    });
    return $.observe(u.current), document.addEventListener("visibilitychange", I), () => {
      $.disconnect(), document.removeEventListener("visibilitychange", I);
    };
  }, []);
  const { key: g, title: y } = p.mode, { axles: E, period: x, rise: z, reflection: B } = C0[g];
  return /* @__PURE__ */ i.jsxs("div", { ref: u, className: "hmi-driving-art", "data-light": p.light, "data-running": d, style: {
    "--wheel-atlas": `url("${Eo}/wheels/${g}.webp")`,
    "--wheel-period": `${x}s`,
    "--wheel-rise": `${z}s`,
    "--launch-end": `${-180 * z / x}deg`,
    "--reflection-strength": B
  }, children: [
    /* @__PURE__ */ i.jsx($o, { name: g, src: p.src, label: `${y}模式车模` }),
    /* @__PURE__ */ i.jsx(t2, { image: p.image, light: p.light, mode: g, visible: d, wheelPeriod: x, wheelRise: z }),
    p.moving && /* @__PURE__ */ i.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: E.map((Z, I) => {
      var $, R;
      return /* @__PURE__ */ i.jsxs(vs.Fragment, { children: [
        /* @__PURE__ */ i.jsx(Ih, { axle: Z, rear: I === 1, shutter: ($ = p.shutters) == null ? void 0 : $[I] }),
        /* @__PURE__ */ i.jsx(Ih, { axle: Z, rear: I === 1, shutter: (R = p.shutters) == null ? void 0 : R[I], reflected: !0 })
      ] }, I);
    }) }, g)
  ] });
}
const T0 = (c) => `/hmi-assets/settings/detail-driving/${c}.png`, N0 = (c) => `/hmi-assets/settings/detail-driving/${c}-light.webp`, Xl = (c, u) => c.map((f, r) => ({ value: f, label: u[r] })), Ph = Xl(["low", "middle", "high"], ["低", "中", "高"]), Ao = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function jn({ y: c, children: u }) {
  return /* @__PURE__ */ i.jsx(kt, { y: c, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: u });
}
function Fc(c) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ i.jsx(Fe, { ...c, style: { height: 112 } }) });
}
function i2({ value: c, onChange: u }) {
  const f = Ao.find((r) => r.key === c) || Ao[0];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(vt, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ i.jsx(s2, { mode: f }) }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: f.title }),
    /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ..._e(552, 287, 8, 8), background: f.color } }),
    /* @__PURE__ */ i.jsx(A0, { src: T0(`word-${f.key}`), lightSrc: N0(`word-${f.key}`), x: 570, y: 268, width: f.wordWidth, height: 53 }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ..._e(468, 342, 130, 48), "--mode-color": f.color }, children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ i.jsx(Ht, { name: "check", common: !0, style: f.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: f.description }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: _e(1436, 264, 360, 576), children: Ao.map((r) => /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-pressed": c === r.key, onClick: () => u(r.key), children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ i.jsx(Ht, { name: `mode-${r.key}`, common: !0 }) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-label", children: r.title }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-driving-mode-summary", children: r.summary })
    ] }, r.key)) })
  ] });
}
function n2({ snapshot: c, store: u }) {
  const f = c.values, r = (d) => (m) => u.set(d, m);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ i.jsx(i2, { value: f.drivingMode, onChange: r("drivingMode") }),
    /* @__PURE__ */ i.jsx(vt, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 1114, value: f.regenerationLevel, onChange: r("regenerationLevel"), label: "能量回收等级", items: [...Ph, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ i.jsx(jn, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ i.jsx(et, { y: 1296 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 1418, width: 1030, value: f.powerMode, onChange: r("powerMode"), label: "动力模式", items: Xl(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ i.jsx(jn, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ i.jsx(Fc, { y: 1576, value: f.forceElectric, onChange: r("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ i.jsx(vt, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ i.jsx(Ct, { y: 1934, width: 1030, value: f.suspensionHeight, onChange: r("suspensionHeight"), label: "悬架高度", items: Ph, disabled: f.suspensionServiceMode }) }),
    /* @__PURE__ */ i.jsx(jn, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ i.jsx(Fc, { y: 2092, value: f.speedAdaptiveSuspension, onChange: r("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2236, value: f.easyLoading, onChange: r("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ i.jsx(Fc, { y: 2396, value: f.easyEntrySuspension, onChange: r("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2540, value: f.suspensionServiceMode, onChange: r("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ i.jsx(vt, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2848, value: f.electronicParking, onChange: r("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 3008, value: f.stabilityControl, onChange: r("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 3168, value: f.hillDescent, onChange: r("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ i.jsx(Fc, { y: 3328, value: f.comfortStop, onChange: r("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 3472, value: f.crabMode, onChange: r("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ i.jsx(et, { y: 3656 }),
    /* @__PURE__ */ i.jsx(ke, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 3778, width: 676, value: f.autoHoldActivation, onChange: r("autoHoldActivation"), label: "自动驻车", items: Xl(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ i.jsx(jn, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function ms({ name: c, y: u }) {
  const f = u < 980;
  return /* @__PURE__ */ i.jsx(
    A0,
    {
      src: T0(c),
      lightSrc: N0(c),
      x: 1348,
      y: u,
      width: 476,
      height: 180,
      className: "hmi-adas-figure",
      loading: f ? "eager" : "lazy",
      fetchPriority: f ? "high" : "low"
    }
  );
}
function c2({ snapshot: c, store: u }) {
  const f = c.values, r = (d) => (m) => u.set(d, m);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ i.jsx(vt, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 348, value: f.forwardCollisionWarning, onChange: r("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ i.jsx(ms, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ i.jsx(ke, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 574, width: 1030, value: f.forwardWarningSensitivity, onChange: r("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !f.forwardCollisionWarning, items: Xl(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ i.jsx(et, { y: 710 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 766, value: f.automaticEmergencyBraking, onChange: r("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ i.jsx(ms, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ i.jsx(et, { y: 950 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1006, value: f.emergencySteering, onChange: r("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ i.jsx(ms, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ i.jsx(vt, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1314, value: f.rearCollisionWarning, onChange: r("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ i.jsx(ms, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ i.jsx(et, { y: 1498 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1554, value: f.lowSpeedEmergencyBraking, onChange: r("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ i.jsx(ms, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ i.jsx(vt, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1862, value: f.laneDepartureAssist, onChange: r("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ i.jsx(ms, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ i.jsx(ke, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 2088, width: 676, value: f.laneAssistMode, onChange: r("laneAssistMode"), label: "车道偏离辅助模式", disabled: !f.laneDepartureAssist, items: Xl(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ i.jsx(ke, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 2266, width: 676, value: f.laneWarningMode, onChange: r("laneWarningMode"), label: "车道偏离报警方式", disabled: !f.laneDepartureAssist, items: Xl(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ i.jsx(et, { y: 2402 }),
    /* @__PURE__ */ i.jsx(Fe, { y: 2458, value: f.emergencyLaneKeeping, onChange: r("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ i.jsx(ms, { name: "lane-keeping", y: 2426 })
  ] });
}
function u2({ value: c, onChange: u }) {
  const f = c <= 50 ? 342 * c / 50 : 342 + 326 * (c - 50) / 50;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-center-brightness", style: _e(440, 330, 676, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-center-brightness-fill", style: { width: f } }),
    /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c, "aria-label": "中控屏亮度调节", onChange: (r) => u(Number(r.target.value)) })
  ] });
}
function r2({ snapshot: c, store: u, onFeedback: f }) {
  const r = c.values, d = (m) => (p) => u.set(m, p);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ i.jsx(pi, { y: 232, height: 1030 }),
    /* @__PURE__ */ i.jsx(ke, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ i.jsx(u2, { value: r.centerBrightness, onChange: d("centerBrightness") }),
    /* @__PURE__ */ i.jsx(Zl, { x: 1148, y: 330, width: 322, onClick: () => f == null ? void 0 : f("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ i.jsx(et, { y: 466 }),
    /* @__PURE__ */ i.jsx(ke, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 588, width: 1030, value: r.systemTheme, onChange: d("systemTheme"), label: "系统主题", items: Xl(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ i.jsx(jn, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ i.jsx(et, { y: 770 }),
    /* @__PURE__ */ i.jsx(ke, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 892, width: 676, value: r.timeFormat, onChange: d("timeFormat"), label: "时间制式", items: Xl(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ i.jsx(et, { y: 1028 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ i.jsx(Zl, { y: 1150, onClick: () => f == null ? void 0 : f("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const o2 = {
  "driving/main": { Component: n2, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: c2, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: r2, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, gs = (c) => `/hmi-assets/settings/detail-sound/${c}.png`, Uo = (c) => `/hmi-assets/settings/detail-sound/${c}-light.webp`, Ko = "var(--hmi-text-secondary)", e0 = (c, u) => c.map((f, r) => ({ value: f, label: u[r] }));
function z0() {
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
function f2({ x: c, y: u, label: f, field: r, icon: d, snapshot: m, store: p }) {
  const v = m.values[r], g = v <= 50 ? v / 50 * 342 : 342 + (v - 50) / 50 * 326;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-volume", style: _e(c, u, 676, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-volume-fill", style: { width: g } }),
    /* @__PURE__ */ i.jsx(Ht, { name: d, common: !0, className: "hmi-sds-volume-icon" }),
    /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: v }),
    /* @__PURE__ */ i.jsx(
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
function d2({ snapshot: c, store: u }) {
  const { values: f } = c, r = (d, m, p, v) => /* @__PURE__ */ i.jsx(Fe, { y: v ? p : p - 8, value: f[d], onChange: (g) => u.set(d, g), description: v, children: m }, d);
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ i.jsx(vt, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([d, m, p, v, g]) => /* @__PURE__ */ i.jsxs(vs.Fragment, { children: [
      /* @__PURE__ */ i.jsx(ke, { x: d, y: m, info: !1, children: p }),
      /* @__PURE__ */ i.jsx(f2, { x: d, y: m + 66, label: p, field: v, icon: g, snapshot: c, store: u })
    ] }, v)),
    /* @__PURE__ */ i.jsx(vt, { title: "舱内声音", y: 760, height: 1136 }),
    r("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    r("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    r("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    r("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    r("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ i.jsx(et, { y: 1676 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 1798, width: 1030, label: "仪表提示音", items: e0(["low", "middle", "high"], ["低", "中", "高"]), value: f.clusterPromptVolume, onChange: (d) => u.set("clusterPromptVolume", d) }),
    /* @__PURE__ */ i.jsx(kt, { y: 1894, size: 20, lineHeight: 30, color: Ko, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ i.jsx(vt, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    r("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    r("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    r("duckMediaForDoor", "开门时压低媒体音量", 2392),
    r("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ i.jsx(vt, { title: "舱外声音", y: 2736, height: 192 }),
    r("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ i.jsx(vt, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ i.jsx(ke, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ i.jsx(Ct, { y: 3202, width: 1030, label: "驾驶辅助播报", items: e0(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: f.assistAnnouncement, onChange: (d) => u.set("assistAnnouncement", d) }),
    r("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function Do({ y: c, label: u, field: f, items: r, values: d, store: m, disabled: p = !1, onFeedback: v }) {
  return /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u, children: r.map(([g, y, E], x) => /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: _e(440 + x % 3 * 236, c + Math.floor(x / 3) * 104, 204, 80),
      "aria-pressed": d[f] === g,
      disabled: p,
      onClick: () => {
        m.set(f, g), E && (v == null || v(`${y}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        y,
        E && /* @__PURE__ */ i.jsx(Ht, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    g
  )) });
}
function m2() {
  const c = mi(gs("sound-interior"), Uo("sound-interior")), u = `url(${di(gs("sound-wave"))})`;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-art-clip", style: _e(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ i.jsx(Oe, { src: c, alt: "", draggable: "false", className: "hmi-sds-interior", fetchPriority: "high" }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: u, WebkitMaskImage: u } }),
    /* @__PURE__ */ i.jsx(Oe, { src: gs("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ i.jsx(Oe, { src: gs("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function h2({ snapshot: c, store: u, onFeedback: f }) {
  const { values: r } = c;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ i.jsx(z0, {}),
    /* @__PURE__ */ i.jsx(vt, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ i.jsx(m2, {}),
    /* @__PURE__ */ i.jsx(ke, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ i.jsx(Do, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: r, store: u }),
    /* @__PURE__ */ i.jsx(kt, { y: 614, size: 20, lineHeight: 30, color: Ko, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ i.jsx(et, { y: 700, width: 676 }),
    /* @__PURE__ */ i.jsx(ke, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 822, value: r.intelligentSoundFocus, onChange: (d) => u.set("intelligentSoundFocus", d), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ i.jsx(Do, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: r, store: u, disabled: r.intelligentSoundFocus, onFeedback: f }),
    /* @__PURE__ */ i.jsx(et, { y: 1214, width: 676 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ i.jsx(Fe, { y: 1336, value: r.aiMusicStyleAdaptation, onChange: (d) => u.set("aiMusicStyleAdaptation", d), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ i.jsx(Do, { y: 1488, label: "声场音色", field: "soundTone", items: [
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
const p2 = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function g2({ snapshot: c, store: u, onFeedback: f }) {
  const r = mi(gs("devices-interior"), Uo("devices-interior")), d = mi(gs("devices-shadow"), Uo("devices-shadow"));
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ i.jsx(z0, {}),
    /* @__PURE__ */ i.jsx(vt, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-sds-art-clip", style: _e(408, 204, 1448, 1322), children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ i.jsx(Oe, { src: d, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ i.jsx(Oe, { src: r, alt: "", draggable: "false", className: "hmi-sds-device-interior", fetchPriority: "high", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ i.jsx(ke, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ i.jsx(ke, { y: 710, info: !1, children: "智能家居" }),
    p2.map(([m, p, v, g, y, E, x]) => /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-device", style: _e(440, v, 676, 132), children: [
      /* @__PURE__ */ i.jsx(Oe, { src: gs(g), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + E, top: 16 + E, width: y, height: y, filter: `url(#hmi-sds-${x})` } }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-device-name", children: p }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-sds-device-state", children: c.values[m] ? "已开启" : "已关机" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": p, "aria-checked": c.values[m], onClick: () => {
        u.set(m, !c.values[m]), f("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ i.jsx(Ht, { name: "close", common: !0 }) })
    ] }, m)),
    /* @__PURE__ */ i.jsx(et, { y: 654, width: 676 }),
    /* @__PURE__ */ i.jsx(et, { y: 1292, width: 676 }),
    /* @__PURE__ */ i.jsx(ke, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ i.jsx(Zl, { y: 1414, width: 322, onClick: () => f("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ i.jsx(Zl, { x: 794, y: 1414, width: 322, onClick: () => f("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function y2({ snapshot: c, store: u, onFeedback: f }) {
  const { values: r } = c;
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ i.jsx(vt, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ i.jsx($o, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ i.jsx(ke, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ i.jsx(kt, { x: 468, y: 412, color: Ko, children: "已是最新版本" }),
    /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-sds-version-link", style: _e(644, 412, 96, 36), onClick: () => f("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ i.jsx(Fe, { x: 468, y: 480, width: 1328, value: r.automaticUpdate, onChange: (d) => u.set("automaticUpdate", d), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ i.jsx(Fe, { x: 468, y: 632, width: 1328, value: r.downloadUpdateWhenLocked, onChange: (d) => u.set("downloadUpdateWhenLocked", d), children: "锁车下载更新包" }),
    /* @__PURE__ */ i.jsx(vt, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ i.jsx(ke, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((d, m) => /* @__PURE__ */ i.jsx(Fe, { x: 468, y: d, width: 1328, label: `信息隐藏${m ? "（第二处原稿入口）" : ""}`, value: r.hidePersonalInformation, onChange: (p) => u.set("hidePersonalInformation", p), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, d)),
    /* @__PURE__ */ i.jsx(vt, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ i.jsx(ke, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ i.jsx(Zl, { x: 468, y: 1556, width: 322, onClick: () => f("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const v2 = {
  "sound/volume": { Component: d2, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: h2, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: g2, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: y2, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, b2 = (c) => `/hmi-assets/settings/icons/${c}.svg`, x2 = { quick: 2698, doors: 3560 }, S2 = { ...X1, ...o2, ...v2 }, dl = (c, u, f, r) => ({ left: c - 408, top: u - 128, width: f, height: r });
function Cn({ name: c, ...u }) {
  return /* @__PURE__ */ i.jsx("img", { "data-settings-icon": !0, src: b2(c), draggable: "false", alt: "", ...u });
}
function fi({ title: c, y: u, height: f }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("h2", { className: "hmi-settings-section-title", style: dl(408, u, 1448, 36), children: c }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-card", style: dl(408, u + 60, 1448, f) })
  ] });
}
function Bt({ children: c, y: u, info: f = !0 }) {
  return /* @__PURE__ */ i.jsxs("h3", { className: "hmi-setting-title", style: dl(440, u), children: [
    c,
    f && /* @__PURE__ */ i.jsx(Cn, { name: "info" })
  ] });
}
function Da({ y: c, full: u = !1 }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-divider", style: dl(440, c - 0.5, u ? 1416 : 1384, 1) });
}
function qo({ children: c, y: u }) {
  return /* @__PURE__ */ i.jsx("p", { className: "hmi-setting-hint", style: dl(440, u, 1384, 30), children: c });
}
function fl({ children: c, label: u, x: f = 440, y: r, width: d = 320, icon: m, corner: p, onClick: v }) {
  return /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-setting-action", style: dl(f, r, d, 80), "aria-label": u || c, onClick: v, children: [
    m && /* @__PURE__ */ i.jsx(Cn, { name: m }),
    /* @__PURE__ */ i.jsx("span", { children: c }),
    p && /* @__PURE__ */ i.jsx(Cn, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function M0({ children: c, label: u, y: f, value: r, onChange: d, description: m, icon: p = !1 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `hmi-setting-toggle-row ${m ? "has-description" : ""}`, style: dl(440, f, 1384, 128), children: [
    /* @__PURE__ */ i.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": r, "aria-label": u || c, onClick: () => d(!r), children: /* @__PURE__ */ i.jsx("span", {}) }),
    /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        p && /* @__PURE__ */ i.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ i.jsx(Cn, { name: "wiper-row" }) }),
        c
      ] }),
      m && /* @__PURE__ */ i.jsx("p", { children: m })
    ] })
  ] });
}
function B0({ label: c, items: u, value: f, onChange: r, y: d, width: m = 1384 }) {
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-setting-segments", style: dl(440, d, m, 80), role: "group", "aria-label": c, children: u.map((p, v) => /* @__PURE__ */ i.jsx("button", { type: "button", "aria-pressed": f === v, onClick: () => r(v), children: p }, p)) });
}
function Co({ label: c, value: u, onChange: f, y: r, min: d = 0, max: m = 100, width: p = 676 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-setting-slider", style: dl(440, r, p, 80), children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-min", children: d === 0 ? "关闭" : `${d}%` }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-slider-max", children: d === 0 ? "开启" : `${m}%` }),
    /* @__PURE__ */ i.jsxs("output", { "aria-hidden": "true", style: { left: (p - 145) / 2 }, children: [
      u,
      "%"
    ] }),
    /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": c, "aria-valuetext": `${u}%`, min: d, max: m, step: 1, value: u, onChange: (v) => f(Number(v.target.value)) })
  ] });
}
function j2({ values: c, store: u, onFeedback: f }) {
  const r = (d, m, p, v = {}) => /* @__PURE__ */ i.jsx(M0, { y: p, value: c[d], onChange: (g) => u.set(d, g), ...v, children: m }, d);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(fi, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ i.jsx(fl, { y: 302, corner: !0, onClick: () => f("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ i.jsx(Da, { y: 438, full: !0 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ i.jsx(fl, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => f("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ i.jsx(qo, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ i.jsx(fi, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ i.jsx(B0, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: c.wiperSensitivity, onChange: (d) => u.set("wiperSensitivity", d) }),
    /* @__PURE__ */ i.jsx(qo, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ i.jsx(Da, { y: 1114 }),
    r("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ i.jsx(fi, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1478, children: "座椅迎宾" }),
    r("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ i.jsx(Da, { y: 1712 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1768, children: "无线充电" }),
    r("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ i.jsx(Da, { y: 2002 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2058, children: "哨兵模式" }),
    r("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ i.jsx(Da, { y: 2292 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2348, children: "洗车模式" }),
    r("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function w2({ values: c, vehicle: u, store: f, onFeedback: r }) {
  const d = (p, v, g, y) => /* @__PURE__ */ i.jsx(M0, { y: g, label: y, value: c[p], onChange: (E) => f.set(p, E), children: v }, p), m = (p, v) => {
    f.command(p), r(v);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(fi, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 236, children: "车窗" }),
    /* @__PURE__ */ i.jsx(fl, { y: 302, width: 322, icon: "windows-open", onClick: () => m("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ i.jsx(fl, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => m("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ i.jsx(fl, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => m("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    d("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ i.jsx(Da, { y: 574 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 630, children: "天窗" }),
    /* @__PURE__ */ i.jsx(Co, { label: "天窗开度", y: 696, value: c.sunroof, onChange: (p) => f.set("sunroof", p) }),
    /* @__PURE__ */ i.jsx(fl, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => m("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ i.jsx(Da, { y: 832 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ i.jsx(Co, { label: "遮阳帘开度", y: 954, value: c.sunshade, onChange: (p) => f.set("sunshade", p) }),
    /* @__PURE__ */ i.jsx(Da, { y: 1090 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ i.jsx(fl, { y: 1212, width: 322, icon: "trunk-open", onClick: () => m("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ i.jsx(fl, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => m("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ i.jsx(Da, { y: 1348 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ i.jsx(Co, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: c.trunkHeight, onChange: (p) => f.set("trunkHeight", p) }),
    /* @__PURE__ */ i.jsx(fi, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ i.jsx(fl, { y: 1796, icon: "lock", label: "上锁", onClick: () => m("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ i.jsx(Da, { y: 1932 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ i.jsx(B0, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: c.unlockMode === "driver" ? 0 : 1, onChange: (p) => f.set("unlockMode", p === 0 ? "driver" : "all") }),
    /* @__PURE__ */ i.jsx(qo, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    d("parkUnlock", "P挡解锁", 2204),
    d("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ i.jsx(fi, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 2648, children: "远程钥匙" }),
    d("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    d("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ i.jsx(Da, { y: 3026 }),
    /* @__PURE__ */ i.jsx(Bt, { y: 3082, children: "蓝牙钥匙" }),
    d("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    d("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function E2({ open: c, page: u, onPageChange: f, store: r, snapshot: d, onFeedback: m }) {
  const p = _.useRef(null), v = _.useRef(null), g = _.useRef(null), y = d.values.systemTheme === "light", E = ys.find((H) => H.key === u) || ys[0], x = d.navigation.subpages[E.key] || E.tabs[0].key, z = E.tabs, B = _.useRef(null), Z = z.length > 1, I = u === "quick" || u === "doors", $ = _1[`${E.key}/${x}`], R = S2[`${E.key}/${x}`], U = R == null ? void 0 : R.Component, ee = (R == null ? void 0 : R.originY) ?? (Z ? 220 : 128);
  _.useEffect(() => () => clearTimeout(g.current), [c]);
  const le = (H, k, P = !1) => {
    if (clearTimeout(g.current), !c || H === E.key && k === x) return;
    const G = x0(H, k, y, d.values.drivingMode);
    G.length && (P ? eu(G, "high") : g.current = setTimeout(() => eu(G), 100));
  }, J = (H, k) => ({
    onPointerEnter: (P) => {
      P.pointerType === "mouse" && le(H, k);
    },
    onPointerLeave: () => clearTimeout(g.current),
    onPointerDown: () => le(H, k, !0),
    onFocus: (P) => {
      P.currentTarget.matches(":focus-visible") && le(H, k);
    }
  });
  _.useLayoutEffect(() => {
    if (!c) {
      B.current = null;
      return;
    }
    const H = p.current;
    H.scrollTop = r.getScroll(E.key, x);
    const k = z.findIndex((P) => P.key === x);
    if (B.current) {
      const P = B.current.category === E.key ? Math.sign(k - B.current.index) : 0;
      H.style.setProperty("--settings-offset", P * 16 + "px"), H.dataset.arrive = "true";
    } else
      delete H.dataset.arrive;
    B.current = { category: E.key, index: k };
  }, [E.key, x, c, r, z]), _.useLayoutEffect(() => {
    if (!c) return;
    const H = v.current, k = H == null ? void 0 : H.querySelector('[aria-current="page"]');
    k && (H.scrollTop = Math.max(0, k.offsetTop + k.offsetHeight - H.clientHeight));
  }, [E.key, c]);
  const he = (H) => {
    var G;
    const k = z.findIndex((M) => M.key === x), P = H.key === "Home" ? 0 : H.key === "End" ? z.length - 1 : H.key === "ArrowRight" ? (k + 1) % z.length : H.key === "ArrowLeft" ? (k + z.length - 1) % z.length : -1;
    P < 0 || (H.preventDefault(), f(E.key, z[P].key), (G = H.currentTarget.querySelectorAll('[role="tab"]')[P]) == null || G.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ i.jsx(Zo.Provider, { value: y, children: /* @__PURE__ */ i.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !c, hidden: !c, children: [
    /* @__PURE__ */ i.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ i.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: v, children: ys.map(({ key: H, title: k, tabs: P }) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        "aria-current": u === H ? "page" : void 0,
        ...J(H, d.navigation.subpages[H] || P[0].key),
        onClick: () => f(H),
        children: [
          /* @__PURE__ */ i.jsx(Cn, { name: `nav-${H}` }),
          /* @__PURE__ */ i.jsx("span", { children: k })
        ]
      },
      H
    )) }),
    Z && /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${E.title}分类`, onKeyDown: he, children: z.map((H) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${E.key}-${H.key}`,
        "aria-selected": x === H.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: x === H.key ? 0 : -1,
        ...J(E.key, H.key),
        onClick: () => f(E.key, H.key),
        children: H.title
      },
      H.key
    )) }),
    /* @__PURE__ */ i.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${Z ? " has-tabs" : ""}`,
        ref: p,
        style: R != null && R.originY ? { top: ee, height: 980 - ee } : void 0,
        role: Z ? "tabpanel" : "region",
        "aria-label": `${E.title}设置内容`,
        tabIndex: 0,
        onScroll: (H) => {
          c && r.setScroll(E.key, x, H.currentTarget.scrollTop);
        },
        children: I ? /* @__PURE__ */ i.jsx("div", { className: "hmi-settings-long-content", style: { height: x2[u] - 228 }, children: u === "quick" ? /* @__PURE__ */ i.jsx(j2, { ...d, store: r, onFeedback: m }) : /* @__PURE__ */ i.jsx(w2, { ...d, store: r, onFeedback: m }) }) : U ? /* @__PURE__ */ i.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": R.sourceId,
            style: { height: R.height - ee - 100, "--hmi-settings-origin-y": `${ee}px` },
            children: /* @__PURE__ */ i.jsx(U, { snapshot: d, store: r, onFeedback: m })
          }
        ) : /* @__PURE__ */ i.jsx(O1, { page: $, snapshot: d, store: r, onFeedback: m })
      },
      E.key + "/" + x
    )
  ] }) });
}
const rl = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], A2 = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], To = /* @__PURE__ */ new WeakMap(), ol = (c, u, f, r) => ({ left: c, top: u - 88, width: f, height: r }), No = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function Ho({ name: c, colored: u = !1, className: f = "", style: r }) {
  const d = `${Oo}${c}.svg`;
  return u ? /* @__PURE__ */ i.jsx("img", { src: d, alt: "", draggable: "false", className: `hmi-music-icon ${f}`, style: r }) : /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${f}`, style: { maskImage: `url(${d})`, WebkitMaskImage: `url(${d})`, ...r } });
}
function t0({ track: c, size: u = 180 }) {
  const f = u / c.artworkSize, [r, d, m, p] = c.artworkRect;
  return /* @__PURE__ */ i.jsx(Oe, { src: c.image, designWidth: u, alt: "", draggable: "false", style: { left: r * f, top: d * f, width: m * f, height: p * f } });
}
function Ql({ name: c, label: u, x: f, y: r = 884, size: d = 48, iconSize: m = d, active: p, onClick: v, className: g = "", dialog: y, colored: E = !1 }) {
  return /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: ol(f, r, d, d),
      "aria-label": u,
      "aria-pressed": p,
      "aria-haspopup": y ? "dialog" : void 0,
      "aria-controls": y,
      onClick: v,
      children: /* @__PURE__ */ i.jsx(Ho, { name: c, colored: E, style: { width: m, height: m } })
    }
  );
}
function D2({ snapshot: c, store: u, onClose: f, onFeedback: r, onOpenImmersive: d, splitLibrary: m = !1 }) {
  const p = vs.useId(), { session: v, values: g } = c, y = Math.max(0, Math.min(na.length - 1, v.trackIndex)), E = na[y], x = rl.some((M) => M.key === v.musicTab) ? v.musicTab : "recommend", z = Math.max(0, Math.min(299, v.musicProgress ?? 103)), B = z <= 103 ? z / 103 * 180 : 180 + (z - 103) / 196 * 340, Z = _.useRef(null), I = _.useRef(null), $ = _.useRef(null), [R, U] = _.useState(0), ee = (M) => r == null ? void 0 : r(M);
  _.useLayoutEffect(() => {
    const M = Z.current;
    M.scrollTop = To.get(u) || 0;
    const q = M.scrollHeight - M.clientHeight;
    return U(q > 0 ? M.scrollTop / q : 0), () => To.set(u, M.scrollTop);
  }, [u]);
  const le = (M) => {
    u.selectMusicTrack(M), ee(M === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${na[M].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, J = () => {
    u.setSession("playing", !v.playing), ee("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, he = (M) => {
    u.setSession("musicTab", M), M !== "recommend" && ee(`已选择「${rl.find((q) => q.key === M).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, H = (M) => {
    const q = rl.findIndex((oe) => oe.key === x), F = M.key === "Home" ? 0 : M.key === "End" ? rl.length - 1 : M.key === "ArrowRight" ? (q + 1) % rl.length : M.key === "ArrowLeft" ? (q + rl.length - 1) % rl.length : -1;
    F < 0 || (M.preventDefault(), he(rl[F].key), I.current.querySelectorAll('[role="tab"]')[F].focus({ preventScroll: !0 }));
  }, k = (M) => {
    M.target.closest("input") || (M.key === "ArrowUp" || M.key === "ArrowDown" ? (M.preventDefault(), u.set("mediaVolume", g.mediaVolume + (M.key === "ArrowUp" ? 1 : -1)), ee(`媒体音量：${u.getSnapshot().values.mediaVolume}`)) : M.target === M.currentTarget && M.key === " " && (M.preventDefault(), J()));
  }, P = (M) => {
    const q = M.currentTarget, F = q.scrollHeight - q.clientHeight;
    To.set(u, q.scrollTop), U(F > 0 ? q.scrollTop / F : 0);
  }, G = (M) => {
    if (!$.current) return;
    const q = Z.current, F = q.getBoundingClientRect().height / q.clientHeight, oe = q.clientHeight - 120, Se = Math.max(0, Math.min(1, $.current.fraction + (M.clientY - $.current.y) / F / oe));
    q.scrollTop = Se * (q.scrollHeight - q.clientHeight);
  };
  return /* @__PURE__ */ i.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (M) => {
    M.key === "Escape" && f && (M.preventDefault(), M.stopPropagation(), f());
  }, children: [
    /* @__PURE__ */ i.jsxs("button", { hidden: m, type: "button", className: "hmi-music-source", style: ol(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => ee("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ i.jsx(su, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ i.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ i.jsx(Ho, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    d && !m && /* @__PURE__ */ i.jsx(
      Ql,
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
    /* @__PURE__ */ i.jsxs("div", { hidden: m, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${v.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: k, children: [
      /* @__PURE__ */ i.jsx("div", { className: "hmi-music-current-cover", style: ol(140, 206, 360, 360), children: /* @__PURE__ */ i.jsx(t0, { track: E, size: 360 }) }),
      /* @__PURE__ */ i.jsxs("div", { className: `hmi-music-current-title${E.vip ? " has-vip" : ""}`, style: ol(E.vip ? 108 : 60, 606, E.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ i.jsx("h1", { title: E.title.replace(`
`, " "), children: E.title.replace(`
`, " ") }),
        E.vip && /* @__PURE__ */ i.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: "hmi-music-artist", style: ol(170, 662, 300, 36), children: E.artist || "已选择歌单" }),
      /* @__PURE__ */ i.jsx(Ql, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => ee("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ i.jsx(Ql, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!v.musicAccompaniment, onClick: () => {
        u.setSession("musicAccompaniment", !v.musicAccompaniment), ee("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-music-progress", style: ol(60, 798, 520, 8), children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-progress-fill", style: { width: B } }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, B - 8) } }),
        /* @__PURE__ */ i.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: z, "aria-label": "播放进度预览", "aria-valuetext": No(z), onChange: (M) => u.setSession("musicProgress", Number(M.target.value)), onPointerUp: () => ee("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-music-time", style: ol(60, 814, 55, 30), children: No(z) }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-music-time hmi-music-duration", style: ol(525, 814, 55, 30), children: E.durationSeconds === null ? "--:--" : No(E.durationSeconds) }),
      /* @__PURE__ */ i.jsx(
        Ql,
        {
          name: v.musicLiked ? "like-filled" : "like",
          label: v.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!v.musicLiked,
          onClick: () => {
            u.setSession("musicLiked", !v.musicLiked), ee(v.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ i.jsx(Ql, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => le((y + na.length - 1) % na.length) }),
      /* @__PURE__ */ i.jsx(Ql, { name: v.playing ? "pause" : "play", label: v.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!v.playing, onClick: J }),
      /* @__PURE__ */ i.jsx(Ql, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => le((y + 1) % na.length) }),
      /* @__PURE__ */ i.jsx(Ql, { name: "loop", label: "循环播放", x: 532, active: !!v.musicLoop, onClick: () => {
        u.setSession("musicLoop", !v.musicLoop), ee(v.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: I, onKeyDown: H, children: rl.map((M) => /* @__PURE__ */ i.jsx(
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
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-scroll", id: p, role: "tabpanel", "aria-labelledby": `${p}-tab-${x}`, ref: Z, tabIndex: 0, onScroll: P, children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-music-scroll-content", children: [
      A2.map((M) => /* @__PURE__ */ i.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${M.className}`, style: { left: M.x }, onClick: () => ee(`「${M.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ i.jsx("strong", { children: M.name }),
        /* @__PURE__ */ i.jsx("span", { children: M.description }),
        M.play && /* @__PURE__ */ i.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ i.jsx(Ho, { name: "card-play" }) })
      ] }, M.name)),
      /* @__PURE__ */ i.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ i.jsx("div", { className: "hmi-music-playlists", children: na.slice(1).map((M) => /* @__PURE__ */ i.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${M.title.replace(`
`, " ")}`, "aria-pressed": y === M.id, onClick: () => le(M.id), children: [
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ i.jsx(t0, { track: M }) }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-music-playlist-title", children: M.title })
      ] }, M.id)) })
    ] }) }),
    /* @__PURE__ */ i.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + R * 652 }, onPointerDown: (M) => {
      $.current = { y: M.clientY, fraction: R }, M.currentTarget.setPointerCapture(M.pointerId), M.preventDefault();
    }, onPointerMove: G, onPointerUp: () => {
      $.current = null;
    }, onPointerCancel: () => {
      $.current = null;
    } })
  ] });
}
const C2 = vs.memo(D2), hs = "/hmi-assets/apps-20261112/music/immersive/", En = [0, 2.5, 6.5], T2 = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], a0 = (c) => c >= En[2] ? 2 : c >= En[1] ? 1 : 0;
function vn({ src: c }) {
  return /* @__PURE__ */ i.jsx("img", { src: c, alt: "", draggable: "false" });
}
function N2({ liked: c, onToggleFavorite: u, onClose: f }) {
  const r = _.useRef(null), d = _.useRef(null), m = _.useRef(null), p = _.useRef(), [v, g] = _.useState(!0), [y, E] = _.useState(!0), [x, z] = _.useState(0);
  function B(U = y) {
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
    const ee = r.current;
    if (!ee.readyState) return;
    const le = (a0(ee.currentTime) + U + En.length) % En.length;
    ee.currentTime = En[le], z(le), B();
  }
  function $(U) {
    if (U.stopPropagation(), U.key === "Escape") {
      U.preventDefault(), f();
      return;
    }
    B(), U.key === "Tab" && (U.shiftKey && U.target === d.current ? (U.preventDefault(), m.current.focus()) : !U.shiftKey && U.target === m.current && (U.preventDefault(), d.current.focus()));
  }
  const R = di(hs + "lyric-poster.webp");
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${R}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": v,
      onPointerMove: () => B(),
      onPointerDown: () => B(),
      onFocus: () => B(),
      onKeyDown: $,
      children: [
        /* @__PURE__ */ i.jsx(
          "video",
          {
            ref: r,
            className: "hmi-immersive-motion",
            src: hs + "lyric-motion.mp4?v=smooth-light",
            poster: R,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (U) => z(a0(U.currentTarget.currentTime)),
            onPlaying: () => {
              E(!0), B(!0);
            },
            onPause: () => {
              E(!1), B(!1);
            }
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-immersive-lyric-text", children: T2[x] }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ i.jsx("button", { ref: d, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: f, children: /* @__PURE__ */ i.jsx(vn, { src: hs + "close.svg" }) }),
          /* @__PURE__ */ i.jsx(Oe, { className: "hmi-immersive-cover", src: hs + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ i.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ i.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: u, children: /* @__PURE__ */ i.jsx(vn, { src: Oo + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": y ? "暂停" : "播放", onClick: Z, children: /* @__PURE__ */ i.jsx(vn, { src: y ? hs + "pause.svg" : Oo + "play.svg" }) }),
            /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => I(-1), children: /* @__PURE__ */ i.jsx(vn, { src: hs + "previous.svg" }) }),
            /* @__PURE__ */ i.jsx("button", { ref: m, type: "button", "aria-label": "下一句歌词", onClick: () => I(1), children: /* @__PURE__ */ i.jsx(vn, { src: hs + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const Jo = "/hmi-assets/apps-20261112/weather/", yt = (c, u, f, r) => ({ position: "absolute", left: c, top: u, width: f, height: r }), z2 = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], M2 = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], B2 = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function l0() {
  return /* @__PURE__ */ i.jsx(
    Oe,
    {
      className: "hmi-weather-background",
      src: au[0][0],
      candidates: au,
      sizes: b0,
      alt: "",
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function ze({ x: c, y: u, width: f, size: r = 28, line: d = 42, weight: m = 400, dim: p = !1, center: v = !1, children: g, style: y }) {
  return /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-text", style: { ...yt(c, u, f, d), fontSize: r, lineHeight: `${d}px`, fontWeight: m, color: p ? "rgb(255 255 255 / .6)" : void 0, textAlign: v ? "center" : "left", ...y }, children: g });
}
function Ft({ name: c, x: u, y: f, size: r = 48, dim: d = !1 }) {
  return /* @__PURE__ */ i.jsx("img", { className: "hmi-weather-image", src: `${Jo}${c}.svg`, alt: "", draggable: "false", style: { ...yt(u, f, r, r), opacity: d ? 0.6 : 1 } });
}
function s0({ name: c, x: u, y: f }) {
  return /* @__PURE__ */ i.jsx(Oe, { className: "hmi-weather-image", src: `${Jo}${c}.png`, alt: "", draggable: "false", style: yt(u, f, 74, 74) });
}
function zo({ y: c, height: u, icon: f, title: r, divider: d = !0 }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-panel", style: yt(40, c, 1840, u) }),
    /* @__PURE__ */ i.jsx(Ft, { name: f, x: 72, y: c + 16, dim: !0 }),
    /* @__PURE__ */ i.jsx(ze, { x: 128, y: c + 19, width: 240, dim: !0, children: r }),
    d && /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-divider", style: yt(41, c + 79, 1838, 1) })
  ] });
}
function k2({ onClose: c, onFeedback: u }) {
  const [f, r] = _.useState(!1), d = (m) => u == null ? void 0 : u(m);
  return /* @__PURE__ */ i.jsxs(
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
        /* @__PURE__ */ i.jsx(l0, {}),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-scroll", onScroll: (m) => r(m.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ i.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ i.jsx(l0, {}),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-location", style: yt(40, 103, 218, 66), onClick: () => d("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ i.jsx(Ft, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ i.jsx(ze, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ i.jsx(Ft, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-button", style: yt(318, 112, 120, 48), onClick: () => d("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ i.jsx(Ft, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ i.jsx(ze, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-button", style: yt(1641, 112, 239, 48), onClick: () => d("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ i.jsx(Ft, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ i.jsx(ze, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ i.jsx(ze, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ i.jsx("button", { className: "hmi-weather-alert", style: yt(369, 266, 140, 38), onClick: () => d("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ i.jsx(ze, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ i.jsx(ze, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ i.jsx(ze, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ i.jsx(Ft, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ i.jsx(ze, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: yt(875, 273, 123, 38), children: /* @__PURE__ */ i.jsx(ze, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ i.jsx(Ft, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ i.jsx(ze, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi", style: yt(938, 361, 60, 38), children: /* @__PURE__ */ i.jsx(ze, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
          /* @__PURE__ */ i.jsx(Ft, { name: "uv", x: 1079, y: 268 }),
          /* @__PURE__ */ i.jsx(ze, { x: 1135, y: 271, width: 140, children: "紫外线指数" }),
          /* @__PURE__ */ i.jsx(ze, { x: 1383, y: 271, width: 56, children: "中等" }),
          /* @__PURE__ */ i.jsx(Ft, { name: "visibility", x: 1079, y: 356 }),
          /* @__PURE__ */ i.jsx(ze, { x: 1135, y: 359, width: 84, children: "能见度" }),
          /* @__PURE__ */ i.jsx(ze, { x: 1371, y: 359, width: 68, children: "10km" }),
          /* @__PURE__ */ i.jsx(Ft, { name: "uv", x: 1520, y: 268 }),
          /* @__PURE__ */ i.jsx(ze, { x: 1576, y: 271, width: 56, children: "风" }),
          /* @__PURE__ */ i.jsx(ze, { x: 1740, y: 271, width: 140, children: "西南风13级" }),
          /* @__PURE__ */ i.jsx(Ft, { name: "visibility", x: 1520, y: 356 }),
          /* @__PURE__ */ i.jsx(ze, { x: 1576, y: 359, width: 56, children: "气压" }),
          /* @__PURE__ */ i.jsx(ze, { x: 1754, y: 359, width: 126, children: "1,004 hPa" }),
          [1038, 1479].map((m) => /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-divider", style: yt(m, 268, 1, 136) }, m)),
          /* @__PURE__ */ i.jsx(zo, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ i.jsx(Ft, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ i.jsx(ze, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ i.jsx(Ft, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ i.jsx(ze, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-weather-chart", style: yt(40, 870, 1840, 160), children: /* @__PURE__ */ i.jsx("img", { src: `${Jo}temperature-curve.svg`, alt: "", draggable: "false", style: yt(120, 8, 1733, 80) }) }),
          z2.map(([m, p, v, g, y, E]) => /* @__PURE__ */ i.jsxs(vs.Fragment, { children: [
            /* @__PURE__ */ i.jsx(ze, { x: g, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ i.jsx(s0, { name: p, x: g + 23, y: 692 }),
            /* @__PURE__ */ i.jsx(ze, { x: g, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-chart-point", style: yt(g + 54, y, 12, 12) }),
            /* @__PURE__ */ i.jsxs(ze, { x: g, y: E, width: 120, size: 32, line: 48, center: !0, children: [
              v,
              "°"
            ] })
          ] }, m)),
          /* @__PURE__ */ i.jsx(zo, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          M2.map(([m, p, v, g], y) => /* @__PURE__ */ i.jsxs("div", { className: `hmi-weather-day${y === 0 ? " is-past" : ""}`, style: yt(100 + y * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ i.jsx(ze, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ i.jsx(ze, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: p }),
            /* @__PURE__ */ i.jsx(s0, { name: v, x: 23, y: 160 }),
            /* @__PURE__ */ i.jsx(ze, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: g }),
            /* @__PURE__ */ i.jsx(ze, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-temperature-track", style: yt(54, 368, 12, 108), children: /* @__PURE__ */ i.jsx("span", {}) }),
            /* @__PURE__ */ i.jsx(ze, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ i.jsx("span", { className: "hmi-weather-aqi", style: yt(30, 550, 60, 38), children: /* @__PURE__ */ i.jsx(ze, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, p)),
          /* @__PURE__ */ i.jsx(zo, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          B2.map(([m, p, v], g) => /* @__PURE__ */ i.jsxs("button", { className: "hmi-weather-index", style: yt(80 + g * 360, 1966, 320, 148), onClick: () => d(`${v}原稿示例：${p}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ i.jsx(Ft, { name: m, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ i.jsx(ze, { x: 112, y: 33, width: 196, weight: 600, children: p }),
            /* @__PURE__ */ i.jsx(ze, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: v })
          ] }, m))
        ] }) })
      ]
    }
  );
}
const wn = "/hmi-assets/apps-20261112/surround/", i0 = /* @__PURE__ */ new WeakMap();
function ui({ name: c, selected: u = !1, className: f = "" }) {
  return /* @__PURE__ */ i.jsx("img", { className: `hmi-surround-icon ${f}`, src: `${wn}${c}${u ? "-selected" : ""}.svg`, alt: "", draggable: "false" });
}
function n0({ value: c, onChange: u, kind: f, label: r }) {
  const d = f === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ i.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${f}`, role: "group", "aria-label": r, children: ["front", "rear"].map((m, p) => /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": d[p], "aria-pressed": c === m, onClick: () => u(m), children: /* @__PURE__ */ i.jsx(ui, { name: `${f}-${m}`, selected: c === m }) }, m)) });
}
function L2({ scene: c, vehicleSnapshot: u, onClose: f, onOverhead: r, onFeedback: d }) {
  const [m, p] = _.useState(() => i0.get(c) || { camera: "front", wheel: "rear" }), v = (y, E) => {
    p((x) => {
      const z = { ...x, [y]: E };
      return c && typeof c == "object" && i0.set(c, z), z;
    }), y === "camera" ? d == null || d(E === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : d == null || d(E === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, g = (y) => {
    y.key === "Escape" && f && (y.preventDefault(), y.stopPropagation(), f());
  };
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (c == null ? void 0 : c.id) || (u == null ? void 0 : u.id),
      onKeyDown: g,
      children: [
        /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ i.jsx(Oe, { className: "hmi-surround-ground", src: `${wn}ground.png`, designWidth: 610, alt: "", draggable: "false", fetchPriority: "high" }) }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ i.jsx(Oe, { className: "hmi-surround-front-image", src: `${wn}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ i.jsx(Oe, { className: "hmi-surround-wheel-left-image", src: `${wn}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsx(Oe, { className: "hmi-surround-wheel-right-image", src: `${wn}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => d == null ? void 0 : d("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ i.jsx(ui, { name: "mirror" }) }),
        /* @__PURE__ */ i.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => d == null ? void 0 : d("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ i.jsx(ui, { name: "settings" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ i.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: r, children: [
            /* @__PURE__ */ i.jsx(ui, { name: "top-view" }),
            /* @__PURE__ */ i.jsx(ui, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ i.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => d == null ? void 0 : d("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ i.jsx(ui, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ i.jsx(n0, { kind: "camera", label: "摄像头方向", value: m.camera, onChange: (y) => v("camera", y) }),
        /* @__PURE__ */ i.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ i.jsx(n0, { kind: "wheel", label: "近轮视角", value: m.wheel, onChange: (y) => v("wheel", y) })
      ]
    }
  );
}
const R2 = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function O2({ open: c, snapshot: u, store: f, onClose: r }) {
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
  return /* @__PURE__ */ i.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (p) => {
    p.target === p.currentTarget && r();
  }, children: /* @__PURE__ */ i.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: d, onKeyDown: m, children: R2.map(([p, v, g], y) => {
    const E = p === "mediaVolume" && u.session.muted ? 0 : u.values[p];
    return /* @__PURE__ */ i.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + y * 112 }, children: [
      /* @__PURE__ */ i.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * E / 100 } }),
      /* @__PURE__ */ i.jsx("img", { className: E < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ i.jsx("span", { className: "hmi-volume-channel-label", style: { color: E < 20 ? "#fff" : "#000" }, children: v }),
      /* @__PURE__ */ i.jsx("output", { "aria-hidden": "true", children: E }),
      /* @__PURE__ */ i.jsx("input", { type: "range", "aria-label": `${v}音量`, min: "0", max: "100", step: "1", value: E, onChange: (x) => f.set(p, Number(x.target.value)) })
    ] }, p);
  }) }) });
}
const c0 = (c) => JSON.parse(JSON.stringify(c));
function Tn(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(Tn), Object.freeze(c)), c;
}
const Vl = Tn({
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
  ...U1
}), bn = Tn({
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
Tn(Object.fromEntries(
  Object.entries(Vl).map(([c, u]) => [c, u.default])
));
const Yo = ["frontLeft", "frontRight", "rearLeft", "rearRight"], Mo = (c, u) => Math.abs(c - u) < 1e-4;
function u0(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function _2(c, u) {
  return u.reduce((f, r) => f == null ? void 0 : f[r], c);
}
function U2(c, u) {
  return c.reduceRight((f, r) => ({ [r]: f }), u);
}
function q2(c, u = 0.1) {
  const f = Yo.map((r) => c[r]);
  return f.every((r) => Mo(r, 0)) ? "closed" : f.every((r) => Mo(r, 1)) ? "open" : f.every((r) => Mo(r, u)) ? "vent" : "mixed";
}
function ii(c, u, f = Vl) {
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
function H2({ scene: c, initialValues: u = {}, initialSession: f = {}, initialNavigation: r = {}, ventPosition: d = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(d) || d <= 0 || d >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const m = Object.fromEntries(Object.entries(Vl).filter(([, k]) => !k.scene).map(([k, P]) => [k, P.default]));
  for (const [k, P] of Object.entries(u)) {
    const G = ii(k, P);
    if (Vl[k].scene)
      throw new TypeError(`Initialize ${k} through VehicleScene.initialState`);
    m[k] = G;
  }
  const p = Object.fromEntries(Object.entries(bn).map(([k, P]) => [k, P.default]));
  for (const [k, P] of Object.entries(f)) p[k] = ii(k, P, bn);
  const v = Vl.mediaVolume;
  let g = v ? m.mediaVolume > v.min ? m.mediaVolume : v.default : null;
  v && m.mediaVolume <= v.min && (p.muted = !0);
  const y = new Map(ys.map((k) => [k.key, k])), E = {
    category: y.has(r.category) ? r.category : "quick",
    subpages: Object.fromEntries(ys.map((k) => {
      var G;
      const P = (G = r.subpages) == null ? void 0 : G[k.key];
      return [k.key, k.tabs.some((M) => M.key === P) ? P : k.tabs[0].key];
    }))
  }, x = /* @__PURE__ */ new Map();
  function z(k, P) {
    const G = y.get(k);
    if (!G) throw new RangeError(`Unknown settings category: ${k}`);
    const M = P ?? E.subpages[k];
    if (!G.tabs.some((q) => q.key === M)) throw new RangeError(`Unknown ${k} settings tab: ${M}`);
    return `${k}/${M}`;
  }
  const B = /* @__PURE__ */ new Set();
  let Z = !1, I = c.getSnapshot(), $, R;
  function U() {
    if (Z) return;
    const k = JSON.stringify([m, p, E, I.id, I.state]);
    if (k === $) return;
    $ = k;
    const P = c0(I.state), G = { ...m };
    for (const [M, q] of Object.entries(Vl)) {
      const F = u0(q);
      if (!F) continue;
      const oe = _2(P, F.path);
      G[M] = ii(M, q.type === "range" ? Number((oe * F.scale).toFixed(6)) : oe);
    }
    R = Tn({
      values: G,
      vehicle: P,
      windowMode: q2(P.windows, d),
      sceneId: I.id,
      session: { ...p },
      navigation: c0(E)
    });
    for (const M of B) M(R);
  }
  U();
  const ee = c.subscribe((k) => {
    I = k, U();
  });
  function le(k, P) {
    if (Z) return R;
    const G = ii(k, P), M = Vl[k];
    if (M.scene) {
      const q = u0(M), F = U2(q.path, M.type === "range" ? G / q.scale : G);
      k === "sunroof" && (F.sunroofVent = !1), c.setState(F);
    } else
      m[k] = G, k === "mediaVolume" && (G > v.min ? (g = G, p.muted = !1) : p.muted = !0), U();
    return R;
  }
  function J(k, P) {
    if (Z) return R;
    if (!Yo.includes(k)) throw new RangeError(`Unknown vehicle window: ${k}`);
    if (!Number.isFinite(P)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [k]: Math.max(0, Math.min(1, P)) } }), R;
  }
  function he(k) {
    if (Z) return R;
    const P = { "windows.open": 1, "windows.close": 0, "windows.vent": d };
    if (Object.hasOwn(P, k))
      c.setState({ windows: Object.fromEntries(Yo.map((G) => [G, P[k]])) });
    else if (k === "lock" || k === "unlock")
      c.setState({ locked: k === "lock" });
    else if (k === "trunk.open" || k === "trunk.close")
      c.setState({ doors: { trunk: k === "trunk.open" ? 1 : 0 } });
    else if (k === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${k}`);
    return R;
  }
  function H(k, P) {
    if (Z) return R;
    const G = ii(k, P, bn);
    return k === "muted" && v && (G && m.mediaVolume > v.min && (g = m.mediaVolume), !G && m.mediaVolume <= v.min && (m.mediaVolume = g)), p[k] = G, U(), R;
  }
  return {
    getSnapshot: () => R,
    subscribe(k) {
      return Z ? () => {
      } : (B.add(k), k(R), () => B.delete(k));
    },
    set: le,
    setSession: H,
    selectMusicTrack(k) {
      return Z || (p.trackIndex = ii("trackIndex", k, bn), p.musicProgress = p.trackIndex === 0 ? bn.musicProgress.default : 0, U()), R;
    },
    toggleMute() {
      return H("muted", !p.muted);
    },
    navigate(k, P) {
      if (Z) return R;
      const G = z(k, P).slice(k.length + 1);
      return E.category = k, E.subpages[k] = G, U(), R;
    },
    getScroll(k, P) {
      return x.get(z(k, P)) ?? 0;
    },
    setScroll(k, P, G) {
      if (!Z) {
        if (!Number.isFinite(G)) throw new TypeError("Settings scroll position requires a finite number");
        x.set(z(k, P), Math.max(0, G));
      }
    },
    toggle(k) {
      var P;
      if (Z) return R;
      if (((P = Vl[k]) == null ? void 0 : P.type) !== "boolean") throw new TypeError(`${k} is not a toggle`);
      return le(k, !R.values[k]);
    },
    setWindow: J,
    command: he,
    dispose() {
      Z || (Z = !0, ee(), B.clear());
    }
  };
}
const k0 = (c) => `/hmi-assets/bitmaps/${c}.png`, L0 = "/hmi-assets/bitmaps/purple-vehicle-preview", Y2 = "/hmi-assets/bitmaps/approved-vehicle-home";
function Bo({ source: c = L0, fallbackSource: u = k0("purple-vehicle-reference"), fetchPriority: f = "low", ...r }) {
  const [d, m] = _.useState(0);
  return /* @__PURE__ */ i.jsxs("picture", { children: [
    d === 0 && /* @__PURE__ */ i.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ i.jsx(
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
const Pc = (c) => `/hmi-assets/icons/${c}.svg`, xn = ["single", "dual", "triple", "map"], Wc = i1, r0 = new Set(ys.map((c) => c.key)), G2 = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], Q2 = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", Aa = vs.memo(function({ active: u, children: f }) {
  const r = _.useRef(!1);
  return u && (r.current = !0), r.current ? f : null;
}, (c, u) => !c.active && !u.active), V2 = vs.memo(N1);
function X2({ weights: c }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ i.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const Z2 = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function $2({ scene: c, snapshot: u, opacity: f, active: r, onFeedback: d }) {
  const m = u.state, p = (v, g) => {
    const y = m.doors[v] ? 0 : 1;
    if (y && m.locked) {
      d("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [v]: y } }), d(`${g}状态：${y ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ i.jsxs("div", { className: "hmi-vehicle-controls", inert: !r, style: { opacity: f }, children: [
    Z2.map(([v, g, y, E]) => /* @__PURE__ */ i.jsx(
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
    /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": m.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": m.locked,
        onClick: () => {
          c.setState({ locked: !m.locked }), d(m.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: m.locked ? /* @__PURE__ */ i.jsx("img", { src: Pc("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ i.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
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
        children: /* @__PURE__ */ i.jsx("img", { src: Pc("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ i.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!m.doors.trunk, onClick: () => p("trunk", "后备门"), children: /* @__PURE__ */ i.jsx("img", { src: Pc("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function ko(c, u = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: u, visibility: u <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function K2() {
  const c = new URLSearchParams(location.search), u = c.get("app") === "music" ? "music" : Object.hasOwn(qt, c.get("mode")) ? c.get("mode") : "triple", f = c.has("capture"), [r, d] = _.useState(u), [m, p] = _.useState(() => ({ ...qt[u], mode: u, settled: !0 })), [v, g] = _.useState(1), [y, E] = _.useState(() => window.devicePixelRatio || 1), [x, z] = _.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [B] = _.useState(() => new Jh({ initialState: { locked: !1 } })), [Z, I] = _.useState(() => B.getSnapshot()), [$] = _.useState(() => new Jh({ initialState: { locked: !1 } })), [R] = _.useState(() => H2({ scene: $, initialNavigation: {
    category: c.get("settings"),
    subpages: { [c.get("settings")]: c.get("tab") }
  } })), U = _.useSyncExternalStore(R.subscribe, R.getSnapshot), { playing: ee, temperature: le, trackIndex: J, muted: he } = U.session, H = U.navigation.category, k = U.values.systemTheme === "light" ? "light" : "dark", P = k === "light" ? "/hmi-assets/bitmaps/map-light.webp" : k0("map"), [G, M] = _.useState(r0.has(c.get("settings")) && !Wc.includes(c.get("app"))), [q, F] = _.useState(c.get("app") !== "music" && Wc.includes(c.get("app")) ? c.get("app") : null), [oe, Se] = _.useState(c.get("volume") === "1"), [L, W] = _.useState(!1), ce = _.useRef(null), je = _.useCallback((b) => {
    ce.current = b.currentTarget, W(!0);
  }, []), ge = _.useCallback(() => {
    W(!1), requestAnimationFrame(() => {
      var b;
      return (b = ce.current) == null ? void 0 : b.focus({ preventScroll: !0 });
    });
  }, []), j = _.useRef(location.href), V = _.useRef(null), ae = _.useRef(null), te = _.useRef(null), me = _.useRef(null), ve = _.useRef(null), Te = _.useRef(null), st = _.useRef(null), Ne = q || (G ? "settings" : r === "music" ? "music" : "home"), ml = _.useRef(Ne);
  _.useLayoutEffect(() => {
    const b = ml.current;
    if (b === Ne) return;
    let A = "dock";
    b === "climate" && Ne === "seat" ? A = "next-tab" : b === "seat" && Ne === "climate" ? A = "previous-tab" : b !== "home" && Ne !== "home" && (A = "peer"), st.current.dataset.navigation = A, ml.current = Ne;
  }, [Ne]);
  const Lt = _.useRef(null), $l = _.useRef(null), ga = _.useRef(null), dt = _.useRef(null), Yt = _.useRef(null), La = _.useRef(!1), [xt, Nn] = _.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), We = xt.progress > 1e-3 || xt.target === 1 || xt.dragging, bs = We || Ne === "apps" || Ne === "weather", gi = Ne === "home" && r === "single", Ra = _.useCallback((b) => {
    var K, se;
    b && !((K = Lt.current) != null && K.getSnapshot().progress) && (ga.current = document.activeElement), (se = Lt.current) == null || se.setOpen(b);
    const A = new URL(location.href);
    b ? A.searchParams.set("panel", "control") : A.searchParams.delete("panel"), history.replaceState(null, "", A);
  }, []), Oa = _.useCallback(() => Ra(!1), [Ra]);
  _.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), A = t1({ initialOpen: c.get("panel") === "control", reducedMotion: b.matches, onFrame: Nn });
    Lt.current = A;
    const K = () => A.setReducedMotion(b.matches), se = () => document.hidden ? A.pause() : A.resume();
    return b.addEventListener("change", K), document.addEventListener("visibilitychange", se), () => {
      b.removeEventListener("change", K), document.removeEventListener("visibilitychange", se), A.dispose();
    };
  }, []), _.useEffect(() => {
    var b, A, K;
    if (xt.settled) {
      if (xt.progress === 1)
        ga.current || (ga.current = document.querySelector(".hmi-control-center-trigger")), (b = $l.current) == null || b.focus({ preventScroll: !0 });
      else if (ga.current || (A = $l.current) != null && A.contains(document.activeElement)) {
        const se = ga.current;
        ga.current = null, (K = se != null && se.isConnected && se.tabIndex >= 0 && !se.closest("[hidden],[inert]") ? se : document.querySelector(".hmi-control-center-trigger")) == null || K.focus({ preventScroll: !0 });
      }
    }
  }, [xt.settled, xt.progress]);
  const [mt, zn] = _.useState(!1), [yi, xs] = _.useState(!1), [hl, Mn] = _.useState(!1), [vi, Bn] = _.useState(0), [iu, pl] = _.useState("正在加载 3D 车模…"), St = f && c.has("preview") && window.parent !== window, Gt = _.useRef(null), [Tt, nu] = _.useState(!St), _a = hl && !yi && Z.status === "connected";
  _.useLayoutEffect(() => {
    var ue;
    if (!St) return;
    const b = window.location.origin, A = ({ origin: Re, source: ct, data: _t }) => {
      Re !== b || ct !== window.parent || _t === "hmi:activate-vehicle" && nu(!0);
    };
    window.addEventListener("message", A), window.parent.postMessage("hmi:runtime-ready", b);
    const K = (ue = Te.current) == null ? void 0 : ue.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let se = !1;
    const de = () => {
      se || (se = !0, window.parent.postMessage("hmi:interface-ready", b));
    };
    Gt.current = de;
    const pe = window.setTimeout(de, 1200);
    return !K || K.complete && K.naturalWidth ? de() : K.addEventListener("load", de, { once: !0 }), () => {
      window.clearTimeout(pe), K == null || K.removeEventListener("load", de), window.removeEventListener("message", A), Gt.current = null;
    };
  }, [St]), _.useEffect(() => {
    Tt && !G && !q && m.panes.vehicle.opacity > 0.01 ? zn(!0) : mt && !hl && (window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), zn(!1), Bn((A) => A + 1));
  }, [Tt, G, q, m.panes.vehicle.opacity, mt, hl]), _.useEffect(() => {
    if (!mt) return;
    const b = new AbortController();
    let A;
    const K = ve.current;
    xs(!1), Mn(!1), pl("正在加载 3D 车模…");
    const se = () => {
      b.signal.aborted || xs(!0);
    };
    K.addEventListener("webglcontextlost", se);
    async function de() {
      const pe = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, { createVehicleRenderer: ue } = await import(
        /* @vite-ignore */
        pe
      );
      if (b.signal.aborted) return;
      const Re = await ue({
        createAccessMotion: x1,
        canvas: K,
        signal: b.signal,
        onLoadStatus: (ct) => {
          b.signal.aborted || pl(ct);
        },
        onFirstFrame: () => {
          var ct;
          b.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), Mn(!0), (ct = Gt.current) == null || ct.call(Gt));
        },
        invalidate: () => {
          var ct;
          return (ct = te.current) == null ? void 0 : ct.invalidate();
        }
      });
      if (b.signal.aborted) {
        Re.dispose();
        return;
      }
      A = B.connect(Re);
    }
    return de().catch((pe) => {
      b.signal.aborted || (console.error("HMI vehicle", pe), xs(!0));
    }), () => {
      b.abort(), K.removeEventListener("webglcontextlost", se), A == null || A();
    };
  }, [mt, vi, B]), _.useLayoutEffect(() => {
    const b = m.panes.vehicle, A = b.opacity > 0 && b.x < 1920 && b.x + b.width > 0;
    B.updateFrame({ ...m, theme: k, present: A && !G && !q && !document.hidden, display: { scale: v, pixelRatio: window.devicePixelRatio || 1 } });
  }, [m, v, B, G, q, k]);
  const Rt = _.useCallback((b) => z(b), []), Kl = _.useCallback(() => {
    M(!1);
    const b = new URL(location.href);
    b.searchParams.delete("settings"), b.searchParams.delete("tab"), history.replaceState(null, "", b);
  }, []), Ua = _.useCallback(() => {
    const { category: b, subpages: A } = R.getSnapshot().navigation, K = new URL(location.href);
    K.searchParams.delete("app"), K.searchParams.delete("volume"), K.searchParams.set("settings", b), A[b] !== "main" ? K.searchParams.set("tab", A[b]) : K.searchParams.delete("tab"), history.replaceState(null, "", K);
  }, [R]), qa = _.useCallback((b, A, K) => {
    const { navigation: se, values: de } = R.getSnapshot();
    eu(x0(b, A ?? se.subpages[b], de.systemTheme === "light", de.drivingMode), K);
  }, [R]), ca = _.useCallback((b, A) => {
    eu(n1(b, R.getSnapshot().values.systemTheme === "light"), A);
  }, [R]), Ss = _.useCallback((b, A) => {
    b === "vehicle" ? qa(R.getSnapshot().navigation.category, void 0, A) : ca(b, A);
  }, [R, qa, ca]), ya = _.useCallback((b = R.getSnapshot().navigation.category, A) => {
    Oa(), W(!1), ae.current = document.activeElement, R.navigate(r0.has(b) ? b : "quick", A), qa(b, A, "high"), M(!0), F(null), Se(!1), Ua(), z("设置更改会在本次会话中保留。");
  }, [R, Ua, qa]), cu = _.useCallback((b, A) => {
    R.navigate(b, A), Ua();
  }, [R, Ua]), Wt = _.useCallback((b) => {
    var K, se, de, pe;
    if (!Object.hasOwn(qt, b)) return;
    Oa(), W(!1), (se = (K = document.activeElement) == null ? void 0 : K.closest) != null && se.call(K, ".hmi-settings, .hmi-fullscreen-app") && ((de = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || de.focus({ preventScroll: !0 })), M(!1), F(null), Se(!1), d(b), (pe = te.current) == null || pe.setMode(b);
    const A = new URL(location.href);
    A.searchParams.set("mode", b), A.searchParams.delete("settings"), A.searchParams.delete("tab"), A.searchParams.delete("app"), A.searchParams.delete("volume"), history.replaceState(null, "", A);
  }, []), Ha = _.useCallback(() => {
    var de, pe, ue;
    const b = new URLSearchParams(location.search);
    W(!1), (de = Lt.current) == null || de.setOpen(b.get("panel") === "control");
    const A = Wc.includes(b.get("app")) ? b.get("app") : null;
    F(A === "music" ? null : A), Se(b.get("volume") === "1");
    const K = ys.find((Re) => Re.key === b.get("settings"));
    if (M(!!K && !A), K) {
      const Re = (pe = K.tabs.find((ct) => ct.key === b.get("tab"))) == null ? void 0 : pe.key;
      R.navigate(K.key, Re);
    }
    const se = A === "music" ? "music" : Object.hasOwn(qt, b.get("mode")) ? b.get("mode") : "triple";
    d(se), (ue = te.current) == null || ue.setMode(se);
  }, [R]), ht = _.useCallback((b) => {
    var se, de, pe;
    if (!Wc.includes(b)) return;
    ca(b, "high");
    const A = (de = (se = document.activeElement) == null ? void 0 : se.closest) == null ? void 0 : de.call(se, ".hmi-seat-tabs,.hmi-climate-tabs");
    Oa(), W(!1);
    const K = new URL(location.href);
    K.searchParams.has("app") || (j.current = location.href, V.current = document.activeElement), K.searchParams.set("app", b), K.searchParams.delete("settings"), K.searchParams.delete("tab"), K.searchParams.delete("volume"), history.replaceState(null, "", K), b === "music" && (d("music"), (pe = te.current) == null || pe.setMode("music")), F(b === "music" ? null : b), M(!1), Se(!1), A && ["climate", "seat"].includes(b) && requestAnimationFrame(() => {
      var ue;
      (ue = document.getElementById(`hmi-${b}-tab`)) == null || ue.focus({ preventScroll: !0 });
    }), z(b === "apps" ? "应用中心" : b === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : b === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : b === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : b === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, [ca]), js = _.useCallback(() => {
    const b = new URL(j.current);
    b.searchParams.delete("app"), b.searchParams.delete("volume"), history.replaceState(null, "", b), Ha(), requestAnimationFrame(() => {
      const A = V.current, K = A != null && A.isConnected && !A.closest("[hidden],[inert]") ? A : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      K == null || K.focus({ preventScroll: !0 });
    });
  }, [Ha]), ws = _.useCallback(() => {
    Se(!1);
    const b = new URL(location.href);
    b.searchParams.delete("volume"), history.replaceState(null, "", b);
  }, []), bi = _.useCallback(() => {
    Se(!0);
    const b = new URL(location.href);
    b.searchParams.set("volume", "1"), history.replaceState(null, "", b);
  }, []);
  _.useEffect(() => (window.addEventListener("popstate", Ha), () => window.removeEventListener("popstate", Ha)), [Ha]), _.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), A = Pg({ initialMode: u, reducedMotion: b.matches, onFrame(ue) {
      var Re;
      ue.settled && ((Re = B.frame) != null && Re.settled) && ue.mode === B.frame.mode ? B.updateFrame({ ...B.frame, time: ue.time, delta: ue.delta }) : p(ue);
    } });
    te.current = A, B.setInvalidator(A.invalidate);
    const K = B.subscribe((ue) => {
      var Re;
      I(ue), (Re = A.invalidate) == null || Re.call(A);
    }), se = () => A.setReducedMotion(b.matches), de = () => document.hidden ? A.pause() : A.resume();
    b.addEventListener("change", se), document.addEventListener("visibilitychange", de);
    const pe = (ue) => {
      var ct;
      if (ue.defaultPrevented) return;
      const Re = new URLSearchParams(location.search);
      if (Re.has("volume")) {
        ue.key === "Escape" && (ue.preventDefault(), ws());
        return;
      }
      if (ue.key === "Escape" && (((ct = Lt.current) == null ? void 0 : ct.getSnapshot().progress) > 0 || Re.has("panel"))) {
        ue.preventDefault(), Oa();
        return;
      }
      if (ue.key === "Escape" && Re.has("app")) {
        ue.preventDefault(), js();
        return;
      }
      if (ue.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        ue.preventDefault(), Kl();
        const _t = ae.current, xa = _t != null && _t.isConnected && !_t.closest(".hmi-settings, [hidden], [inert]") ? _t : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        xa == null || xa.focus({ preventScroll: !0 });
        return;
      }
      ue.target instanceof Element && ue.target.closest("input,textarea,select") || ue.metaKey || ue.ctrlKey || ue.altKey || ["1", "2", "3", "4"].includes(ue.key) && (ue.preventDefault(), Wt(xn[Number(ue.key) - 1]));
    };
    return window.addEventListener("keydown", pe), window.hmi = {
      setMode: Wt,
      openSettings: ya,
      closeSettings: Kl,
      openApp: ht,
      closeApp: js,
      openVolume: bi,
      closeVolume: ws,
      openControlCenter: () => Ra(!0),
      closeControlCenter: Oa,
      getSnapshot: () => ({ layout: A.getSnapshot(), vehicle: B.getSnapshot(), settings: R.getSnapshot() }),
      scene: B,
      settings: R,
      connectVehicleRenderer(ue) {
        var _t;
        const Re = typeof ue == "function" ? ue({ canvas: ve.current, scene: B }) : ue, ct = B.connect(Re);
        return A.setContinuous(!!Re), (_t = A.invalidate) == null || _t.call(A), () => {
          ct(), A.setContinuous(B.getSnapshot().status === "connected");
        };
      }
    }, () => {
      b.removeEventListener("change", se), document.removeEventListener("visibilitychange", de), window.removeEventListener("keydown", pe), K(), R.dispose(), $.dispose(), A.dispose(), B.dispose(), delete window.hmi;
    };
  }, []), _.useLayoutEffect(() => {
    const b = me.current, A = (se, de) => {
      var pe, ue;
      g(Math.max(0.05, Math.min(se / 1920, de / 1080))), (ue = (pe = te.current) == null ? void 0 : pe.invalidate) == null || ue.call(pe);
    };
    A(b.clientWidth, b.clientHeight);
    const K = new ResizeObserver(([{ contentRect: se }]) => {
      A(se.width, se.height);
    });
    return K.observe(b), () => K.disconnect();
  }, []), _.useEffect(() => {
    const b = window.matchMedia(`(resolution: ${y}dppx)`), A = () => E(window.devicePixelRatio || 1);
    return b.addEventListener("change", A), window.addEventListener("resize", A), () => {
      b.removeEventListener("change", A), window.removeEventListener("resize", A);
    };
  }, [y]);
  const { weights: Je, panes: He } = m, xi = Ne === "home" && m.camera.topWeight < 0.5 && He.vehicle.opacity > 0.5 && He.vehicle.x + He.vehicle.width > 1440, Nt = qt[r], Es = Object.keys(Nt.panes).filter((b) => Nt.panes[b].opacity).sort((b, A) => Nt.panes[b].x - Nt.panes[A].x), Qt = Es.length, it = He[Es[0]], jt = Qt === 1 ? m.split.position : it.x + it.width + 9, Ya = Qt === 3 ? He[Es[2]].x - 9 : 1920, gl = Nt.camera.topWeight === 1, Ga = Math.max(0, Math.min(1, (He.media.width - 628) / 646)), uu = He.map.opacity > 0 || Nt.panes.map.opacity > 0, kn = He.media.opacity > 0 || Nt.panes.media.opacity > 0, Ca = Math.max(0, Math.min(1, (He.media.width - 1274) / 646)), Si = Math.max(0, Math.min(He.map.x + He.map.width, He.vehicle.x + He.vehicle.width) - Math.max(He.map.x, He.vehicle.x)), yl = He.map.opacity * (1 - Math.min(1, Si / Math.min(He.map.width, He.vehicle.width)) * 0.88), Xe = G || !!q, Qa = mt || !Xe && He.vehicle.opacity > 0.01, vl = _.useRef({ entered: !1, restore: null });
  _.useEffect(() => {
    const b = vl.current, A = Z.state.lights.mode, K = m.camera.topWeight;
    if (b.restore !== null && A !== "lowBeam" && (b.restore = null), !b.entered && _a && !Xe && gl && K >= 0.54)
      b.entered = !0, A === "off" || A === "auto" ? (b.restore = A, B.setState({ lights: { mode: "lowBeam" } })) : A === "position" && (b.restore = "position", B.setState({ lights: { mode: "lowBeam" } }));
    else if (b.entered && K < 0.42 && !gl) {
      b.entered = !1;
      const se = b.restore;
      b.restore = null, se !== null && B.setState({ lights: { mode: se } });
    }
  }, [m.camera.topWeight, gl, B, Xe, _a, Z.state.lights.mode]);
  const nt = na[J] || na[0], Ln = `/hmi-assets/bitmaps/approved-vehicle-top-${k}`, As = Je.single > 0.999, Va = {
    left: -111.015625 + 94.015625 * Je.single,
    top: -67 * Je.single,
    width: 1496.03125 + (1954 - 1496.03125) * Je.single,
    height: 980 + 300 * Je.single,
    opacity: 1 - Je.triple
  }, va = (b, A) => {
    var se, de, pe;
    if (b.target.closest("button") || (se = dt.current) != null && se.active) return;
    const K = Te.current.getBoundingClientRect();
    A === "start" && b.currentTarget.setPointerCapture(b.pointerId), B.pointer({ phase: A, x: (b.clientX - K.left) / K.width * 2 - 1, y: (b.clientY - K.top) / K.height * 2 - 1 }), (pe = (de = te.current) == null ? void 0 : de.invalidate) == null || pe.call(de);
  }, ji = (b) => {
    const A = st.current.getBoundingClientRect();
    return { x: (b.clientX - A.left) / v, y: (b.clientY - A.top) / v };
  }, Jl = (b) => {
    d(b);
    const A = new URL(location.href);
    A.searchParams.set("mode", b), b !== "music" && A.searchParams.delete("app"), history.replaceState(null, "", A);
  }, Rn = _.useCallback(() => R.setSession("playing", !R.getSnapshot().session.playing), [R]), On = R.selectMusicTrack, Ds = _.useCallback(() => ht("music"), [ht]), Xa = (b) => {
    const A = Yt.current;
    !A || b && b.pointerId !== A.id || (Yt.current = null, Jl(te.current.endSplitDrag({ cancel: !0 })), A.owner.hasPointerCapture(A.id) && A.owner.releasePointerCapture(A.id));
  }, ba = (b) => {
    var pe;
    if (b.button !== 0 || !b.isPrimary || Xe || We) return;
    if (Yt.current) {
      if (Yt.current.id !== b.pointerId) return;
      Xa(b);
    }
    const A = b.currentTarget, K = ji(b).x, se = A.dataset.handle, de = se === "main" ? jt : se === "second" ? Ya : void 0;
    (pe = te.current) != null && pe.beginSplitDrag(K, b.timeStamp, se, de) && (Yt.current = { id: b.pointerId, owner: A, x: K, clientX: b.clientX, scale: v, moved: !1 }, b.preventDefault(), A.setPointerCapture(b.pointerId));
  }, Ot = (b) => {
    var se;
    const A = Yt.current;
    if (!A || A.id !== b.pointerId) return;
    const K = A.x + (b.clientX - A.clientX) / A.scale;
    Math.abs(K - A.x) > 3 && (A.moved = !0), (se = te.current) == null || se.updateSplitDrag(K, b.timeStamp);
  }, _n = (b) => {
    const A = Yt.current;
    !A || A.id !== b.pointerId || (Ot(b), Yt.current = null, A.moved && (La.current = !0), Jl(te.current.endSplitDrag({ cancel: !A.moved })), A.owner.hasPointerCapture(A.id) && A.owner.releasePointerCapture(A.id));
  }, ru = (b) => {
    const { frames: A, start: K } = m0(r, b.currentTarget.dataset.handle), se = { ArrowLeft: A[Math.max(0, K - 1)].mode, ArrowRight: A[Math.min(3, K + 1)].mode, Home: "triple", Enter: r === "dual" ? "triple" : "dual", " ": "dual" };
    se[b.key] && (b.preventDefault(), Wt(se[b.key]));
  }, wi = (b) => {
    var K;
    if (!b.isPrimary || b.button !== 0 || L || (((K = dt.current) == null ? void 0 : K.id) === b.pointerId && Fl(b), dt.current || Yt.current && Yt.current.id !== b.pointerId) || (La.current = !1, oe || b.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const A = ji(b);
    !We && Z.status === "connected" && b.target.closest(".hmi-vehicle-pane") && A.y > 88 && (r !== "single" || A.x > 64) || !We && (Xe && A.y > 88 || b.target.closest("button") && A.y > 88) || We && b.target.closest("button") && !b.target.closest(".hmi-pull-dismiss") || (dt.current = { id: b.pointerId, x: A.x, y: A.y, time: b.timeStamp, active: !1, axis: null, open: We });
  }, Un = (b) => {
    var pe;
    const A = dt.current;
    if (!A || A.id !== b.pointerId) return;
    if (!b.buttons) {
      Fl(b);
      return;
    }
    const K = ji(b), se = K.x - A.x, de = K.y - A.y;
    if (!A.active) {
      if (Math.max(Math.abs(se), Math.abs(de)) < 9) return;
      if (!A.open && !Xe && ["single", "map"].includes(r) && Math.abs(se) > Math.abs(de) * 1.2) {
        if (!((pe = te.current) != null && pe.beginSplitDrag(A.x, A.time))) {
          dt.current = null;
          return;
        }
        A.axis = "split";
      } else if (Math.abs(de) > Math.abs(se) * 1.2 && (A.open || de > 0))
        A.axis = "pull", ga.current = document.activeElement, Lt.current.begin(A.y, A.time);
      else {
        dt.current = null;
        return;
      }
      A.active = !0, b.currentTarget.setPointerCapture(b.pointerId), B.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    b.preventDefault(), b.stopPropagation(), A.axis === "pull" ? Lt.current.move(K.y, b.timeStamp) : te.current.updateSplitDrag(K.x, b.timeStamp);
  }, Cs = (b) => {
    const A = dt.current;
    if (!(!A || A.id !== b.pointerId) && (dt.current = null, !!A.active)) {
      if (La.current = !0, b.preventDefault(), b.stopPropagation(), A.axis === "pull") {
        const K = Lt.current.release(b.timeStamp), se = new URL(location.href);
        K ? se.searchParams.set("panel", "control") : se.searchParams.delete("panel"), history.replaceState(null, "", se);
      } else Jl(te.current.endSplitDrag());
      b.currentTarget.hasPointerCapture(b.pointerId) && b.currentTarget.releasePointerCapture(b.pointerId);
    }
  }, Fl = (b) => {
    const A = dt.current;
    !A || b && b.pointerId !== A.id || (dt.current = null, A != null && A.active && (A.axis === "pull" ? Lt.current.cancel() : Jl(te.current.endSplitDrag({ cancel: !0 }))));
  };
  return _.useEffect(() => {
    const b = st.current;
    let A = 0, K = 0;
    const se = (pe) => {
      if (L || oe || pe.target.closest("input,textarea,select")) return;
      const ue = Lt.current.getSnapshot(), Re = b.getBoundingClientRect(), ct = (pe.clientY - Re.top) / v <= 88, _t = !Xe && !pe.target.closest(".hmi-media-pane,.hmi-dock");
      if (ue.target === 0 && (!ct && !_t || ue.progress > 0) || ue.dragging) return;
      const xa = pe.deltaY * (pe.deltaMode === 1 ? 20 : pe.deltaMode === 2 ? 600 : 1) / v;
      ue.target === 0 && xa < 0 || ue.target === 1 && xa > 0 || (pe.preventDefault(), pe.timeStamp - K > 220 && (A = 0), A += xa, K = pe.timeStamp, Math.abs(A) > 100 && (Ra(xa > 0), A = 0));
    }, de = () => {
      Fl(), Xa();
    };
    return b.addEventListener("wheel", se, { passive: !1 }), window.addEventListener("blur", de), window.addEventListener("resize", de), () => {
      b.removeEventListener("wheel", se), window.removeEventListener("blur", de), window.removeEventListener("resize", de);
    };
  }, [v, Xe, oe, L, Ra]), /* @__PURE__ */ i.jsx(g0.Provider, { value: k === "light", children: /* @__PURE__ */ i.jsx(j0.Provider, { value: { scale: v, pixelRatio: y }, children: /* @__PURE__ */ i.jsxs("main", { className: `hmi-workbench ${f ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ i.jsx("div", { className: "hmi-viewport", ref: me, children: /* @__PURE__ */ i.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * v, height: 1080 * v }, children: /* @__PURE__ */ i.jsxs("div", { ref: st, className: "hmi-stage", onClickCapture: (b) => {
      La.current && b.detail > 0 && (b.preventDefault(), b.stopPropagation(), La.current = !1);
    }, onPointerDownCapture: wi, onPointerMoveCapture: Un, onPointerUpCapture: Cs, onPointerCancelCapture: Fl, onLostPointerCapture: (b) => {
      b.target === b.currentTarget && Fl(b);
    }, "data-control-center": We, "data-split-dragging": !!m.dragging, "data-mode": r, "data-view": Ne, "data-theme": k, "data-settled": m.settled, "data-scene-id": B.id, style: { transform: `scale(${v})` }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-base-layer", inert: oe || L, "aria-hidden": oe || L, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "hmi-content-layer", inert: We, "aria-hidden": We, children: [
          (r === "map" || Je.map > 0) && /* @__PURE__ */ i.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: Je.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ i.jsx("img", { src: di(P), decoding: "async", alt: "" }),
            /* @__PURE__ */ i.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          Qa && (r === "single" || Je.single > 0) && /* @__PURE__ */ i.jsx("div", { className: "hmi-dock-underlay", style: { opacity: Je.single }, children: /* @__PURE__ */ i.jsx(Bo, { alt: "" }) }),
          /* @__PURE__ */ i.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": k === "light" && m.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: Xe || !Nt.panes.vehicle.opacity,
              "aria-hidden": Xe || !Nt.panes.vehicle.opacity,
              ref: Te,
              style: ko(He.vehicle),
              onPointerDown: (b) => va(b, "start"),
              onPointerMove: (b) => va(b, "move"),
              onPointerUp: (b) => va(b, "end"),
              onPointerCancel: (b) => va(b, "cancel"),
              children: [
                Qa && !_a && Je.triple > 0 && /* @__PURE__ */ i.jsx(
                  Bo,
                  {
                    className: "hmi-top-loading",
                    source: Ln,
                    fallbackSource: k === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: Je.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  k
                ),
                Qa && !_a && Je.triple < 1 && /* @__PURE__ */ i.jsx(
                  Bo,
                  {
                    className: "hmi-purple-reference",
                    source: As ? Y2 : L0,
                    style: As ? { inset: 0, width: "100%", height: "100%" } : Va,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": Je.triple > 0.99,
                    draggable: "false"
                  },
                  As
                ),
                /* @__PURE__ */ i.jsx("canvas", { className: "hmi-vehicle-canvas", ref: ve, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: _a ? "visible" : "hidden" } }, vi),
                !_a && /* @__PURE__ */ i.jsx("div", { className: "hmi-car-status", role: "status", children: yi ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                  "实时车模加载失败 ",
                  /* @__PURE__ */ i.jsx("button", { onClick: () => Bn((b) => b + 1), children: "重新加载" })
                ] }) : iu }),
                /* @__PURE__ */ i.jsx(X2, { weights: Je }),
                /* @__PURE__ */ i.jsx($2, { scene: B, snapshot: Z, opacity: Je.triple, active: gl && _a, onFeedback: Rt })
              ]
            }
          ),
          /* @__PURE__ */ i.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: Xe || !Nt.panes.map.opacity, "aria-hidden": Xe, style: ko(He.map, yl), children: /* @__PURE__ */ i.jsx(Aa, { active: uu, children: /* @__PURE__ */ i.jsx(s1, { pane: He.map, weights: Je, onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: Xe || !Nt.panes.media.opacity, "aria-hidden": Xe, style: ko(He.media), children: [
            /* @__PURE__ */ i.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - Ga, visibility: Ga === 1 ? "hidden" : void 0 }, inert: Ga > 0.5, children: /* @__PURE__ */ i.jsx(Aa, { active: kn, children: /* @__PURE__ */ i.jsx(
              V2,
              {
                playing: ee,
                onTogglePlay: Rn,
                trackIndex: J,
                onSelectTrack: On,
                onExpand: Ds,
                onFeedback: Rt
              }
            ) }) }),
            /* @__PURE__ */ i.jsx("div", { className: "hmi-wide-music", inert: Ga <= 0.5, style: { opacity: Ga, visibility: Ga === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - Ca)}px,0,0)` }, children: /* @__PURE__ */ i.jsx(Aa, { active: Ga > 0 || r === "music", children: /* @__PURE__ */ i.jsx(
              C2,
              {
                snapshot: U,
                store: R,
                onFeedback: Rt,
                splitLibrary: Ca === 0,
                onOpenImmersive: Ca === 1 ? je : void 0
              }
            ) }) })
          ] }),
          /* @__PURE__ */ i.jsx(Aa, { active: G, children: /* @__PURE__ */ i.jsx(E2, { open: G, page: H, onPageChange: cu, store: R, snapshot: U, onFeedback: Rt }) }),
          /* @__PURE__ */ i.jsx(Aa, { active: q === "weather", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: q !== "weather", hidden: q !== "weather", children: /* @__PURE__ */ i.jsx(k2, { onClose: js, onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Aa, { active: q === "surround", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "surround", hidden: q !== "surround", children: /* @__PURE__ */ i.jsx(L2, { onOverhead: () => Wt("triple"), scene: B, vehicleSnapshot: Z, onClose: js, onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Aa, { active: q === "seat", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "seat", hidden: q !== "seat", children: /* @__PURE__ */ i.jsx(r1, { settings: R, onClimate: () => ht("climate"), onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Aa, { active: q === "climate", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "climate", hidden: q !== "climate", children: /* @__PURE__ */ i.jsx(o1, { store: R, snapshot: U, onSeat: () => ht("seat"), onFeedback: Rt }) }) }),
          /* @__PURE__ */ i.jsx(Aa, { active: q === "apps", children: /* @__PURE__ */ i.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "apps", hidden: q !== "apps", children: /* @__PURE__ */ i.jsx(p1, { onOpenApp: ht, onOpenSettings: ya, onMap: () => Wt("dual"), onFeedback: Rt }) }) })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: xt.progress, pointerEvents: We ? "auto" : "none" } }),
        /* @__PURE__ */ i.jsxs(
          "section",
          {
            ref: $l,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !We,
            "aria-hidden": !We,
            "data-progress": xt.progress.toFixed(4),
            style: { transform: `translate3d(0,${(xt.progress - 1) * 1080}px,0)`, visibility: We ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ i.jsx(Aa, { active: We, children: /* @__PURE__ */ i.jsx(v1, { settings: R, scene: B, vehicle: Z.state, onFeedback: Rt, onOpenSettings: ya, onOpenApp: ht, onClose: Oa, progress: xt.progress }) }),
              /* @__PURE__ */ i.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: Oa })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx(
          E1,
          {
            darkArtwork: bs || xi,
            singleWeight: Xe ? 1 : (Je.single + (Je.map || 0) + Ca * He.media.opacity) * (1 - xt.progress) + xt.progress,
            wirelessEnabled: U.values.wirelessCharging,
            onSwitch: () => Wt(xn[(xn.indexOf(r) + 1) % xn.length]),
            onFeedback: Rt
          }
        ),
        /* @__PURE__ */ i.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": We, onClick: () => Ra(!We), onKeyDown: (b) => {
          b.key === "ArrowDown" && (b.preventDefault(), Ra(!0));
        } }),
        ["main", "second", "left", "right"].map((b) => {
          var ue;
          const A = b === "left" || b === "right", K = ((ue = m.grab) == null ? void 0 : ue.handle) === b, se = b === "main" || (b === "second" ? Qt === 3 : Qt < 3 && (Qt !== 1 || (b === "left" ? Nt.split.position !== 0 : Nt.split.position !== 1920))), de = K ? m.grab.position : A ? b === "left" ? 0 : 1920 : b === "second" ? Ya : jt, pe = Xe || We || !se && !K;
          return /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "hmi-split-handle" + (A && !K ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": b,
              hidden: pe,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[b],
              style: { left: Math.max(14, Math.min(1896, de - 5)) },
              onPointerDown: ba,
              onPointerMove: Ot,
              onPointerUp: _n,
              onPointerCancel: Xa,
              onLostPointerCapture: Xa,
              onKeyDown: ru,
              onDoubleClick: () => Wt("triple"),
              children: /* @__PURE__ */ i.jsx("img", { src: Pc(Q2), alt: "" })
            },
            b
          );
        }),
        /* @__PURE__ */ i.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": bs || gi, style: !Xe && !We ? { "--hmi-dock-underlay-opacity": Je.triple } : void 0, children: /* @__PURE__ */ i.jsx(
          w1,
          {
            playing: ee,
            onTogglePlay: () => R.setSession("playing", !ee),
            temperature: le,
            track: nt,
            progress: U.session.musicProgress / 299 * 100,
            onNext: () => On((J + 1) % na.length),
            muted: he,
            onVolume: bi,
            onClimate: () => ht("climate"),
            onApps: () => ht("apps"),
            onArtworkIntent: Ss,
            onTemperatureChange: (b) => R.setSession("temperature", b),
            onHome: () => Wt("triple"),
            onSeat: () => ht("seat"),
            onMap: () => Wt("dual"),
            onMedia: () => ht("music"),
            onSurround: () => ht("surround"),
            onWeather: () => ht("weather"),
            onVehicle: () => ya(H),
            onFeedback: Rt
          }
        ) })
      ] }),
      /* @__PURE__ */ i.jsx(Aa, { active: oe, children: /* @__PURE__ */ i.jsx(O2, { open: oe, snapshot: U, store: R, onClose: ws }) }),
      L && /* @__PURE__ */ i.jsx(
        N2,
        {
          liked: U.session.musicLiked,
          onClose: ge,
          onToggleFavorite: () => R.setSession("musicLiked", !R.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !f && /* @__PURE__ */ i.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ i.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        xn.map((b, A) => /* @__PURE__ */ i.jsxs("button", { "aria-pressed": !Xe && r === b, onClick: () => Wt(b), children: [
          G2[A],
          /* @__PURE__ */ i.jsx("kbd", { children: A + 1 })
        ] }, b)),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": G, onClick: () => ya(H), children: "车辆设置" }),
        /* @__PURE__ */ i.jsx("span", { className: "hmi-motion-status", role: "status", children: xt.dragging ? "拖动中" : xt.settled ? m.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ i.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: x })
    ] })
  ] }) }) });
}
Jg.createRoot(document.getElementById("hmi-root")).render(/* @__PURE__ */ i.jsx(K2, {}));

var ff = { exports: {} }, wi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vs;
function uo() {
  if (vs) return wi;
  vs = 1;
  var A = Symbol.for("react.transitional.element"), j = Symbol.for("react.fragment");
  function U(s, H, $) {
    var ae = null;
    if ($ !== void 0 && (ae = "" + $), H.key !== void 0 && (ae = "" + H.key), "key" in H) {
      $ = {};
      for (var L in H)
        L !== "key" && ($[L] = H[L]);
    } else $ = H;
    return H = $.ref, {
      $$typeof: A,
      type: s,
      key: ae,
      ref: H !== void 0 ? H : null,
      props: $
    };
  }
  return wi.Fragment = j, wi.jsx = U, wi.jsxs = U, wi;
}
var Ss;
function no() {
  return Ss || (Ss = 1, ff.exports = uo()), ff.exports;
}
var ot = no(), mf = { exports: {} }, q = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ws;
function co() {
  if (ws) return q;
  ws = 1;
  var A = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), U = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), $ = Symbol.for("react.consumer"), ae = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), z = Symbol.for("react.suspense"), w = Symbol.for("react.memo"), B = Symbol.for("react.lazy"), M = Symbol.for("react.activity"), K = Symbol.iterator;
  function He(d) {
    return d === null || typeof d != "object" ? null : (d = K && d[K] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var Be = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, Z = Object.assign, Ke = {};
  function Ne(d, _, D) {
    this.props = d, this.context = _, this.refs = Ke, this.updater = D || Be;
  }
  Ne.prototype.isReactComponent = {}, Ne.prototype.setState = function(d, _) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, _, "setState");
  }, Ne.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function tt() {
  }
  tt.prototype = Ne.prototype;
  function Y(d, _, D) {
    this.props = d, this.context = _, this.refs = Ke, this.updater = D || Be;
  }
  var I = Y.prototype = new tt();
  I.constructor = Y, Z(I, Ne.prototype), I.isPureReactComponent = !0;
  var re = Array.isArray;
  function ne() {
  }
  var x = { H: null, A: null, T: null, S: null }, se = Object.prototype.hasOwnProperty;
  function ve(d, _, D) {
    var O = D.ref;
    return {
      $$typeof: A,
      type: d,
      key: _,
      ref: O !== void 0 ? O : null,
      props: D
    };
  }
  function at(d, _) {
    return ve(d.type, _, d.props);
  }
  function lt(d) {
    return typeof d == "object" && d !== null && d.$$typeof === A;
  }
  function ke(d) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(D) {
      return _[D];
    });
  }
  var Nt = /\/+/g;
  function ht(d, _) {
    return typeof d == "object" && d !== null && d.key != null ? ke("" + d.key) : _.toString(36);
  }
  function we(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(ne, ne) : (d.status = "pending", d.then(
          function(_) {
            d.status === "pending" && (d.status = "fulfilled", d.value = _);
          },
          function(_) {
            d.status === "pending" && (d.status = "rejected", d.reason = _);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function p(d, _, D, O, Q) {
    var J = typeof d;
    (J === "undefined" || J === "boolean") && (d = null);
    var ce = !1;
    if (d === null) ce = !0;
    else
      switch (J) {
        case "bigint":
        case "string":
        case "number":
          ce = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case A:
            case j:
              ce = !0;
              break;
            case B:
              return ce = d._init, p(
                ce(d._payload),
                _,
                D,
                O,
                Q
              );
          }
      }
    if (ce)
      return Q = Q(d), ce = O === "" ? "." + ht(d, 0) : O, re(Q) ? (D = "", ce != null && (D = ce.replace(Nt, "$&/") + "/"), p(Q, _, D, "", function(Ml) {
        return Ml;
      })) : Q != null && (lt(Q) && (Q = at(
        Q,
        D + (Q.key == null || d && d.key === Q.key ? "" : ("" + Q.key).replace(
          Nt,
          "$&/"
        ) + "/") + ce
      )), _.push(Q)), 1;
    ce = 0;
    var Ze = O === "" ? "." : O + ":";
    if (re(d))
      for (var Ee = 0; Ee < d.length; Ee++)
        O = d[Ee], J = Ze + ht(O, Ee), ce += p(
          O,
          _,
          D,
          J,
          Q
        );
    else if (Ee = He(d), typeof Ee == "function")
      for (d = Ee.call(d), Ee = 0; !(O = d.next()).done; )
        O = O.value, J = Ze + ht(O, Ee++), ce += p(
          O,
          _,
          D,
          J,
          Q
        );
    else if (J === "object") {
      if (typeof d.then == "function")
        return p(
          we(d),
          _,
          D,
          O,
          Q
        );
      throw _ = String(d), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ce;
  }
  function E(d, _, D) {
    if (d == null) return d;
    var O = [], Q = 0;
    return p(d, O, "", "", function(J) {
      return _.call(D, J, Q++);
    }), O;
  }
  function N(d) {
    if (d._status === -1) {
      var _ = d._result;
      _ = _(), _.then(
        function(D) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = D);
        },
        function(D) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = D);
        }
      ), d._status === -1 && (d._status = 0, d._result = _);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var V = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  }, fe = {
    map: E,
    forEach: function(d, _, D) {
      E(
        d,
        function() {
          _.apply(this, arguments);
        },
        D
      );
    },
    count: function(d) {
      var _ = 0;
      return E(d, function() {
        _++;
      }), _;
    },
    toArray: function(d) {
      return E(d, function(_) {
        return _;
      }) || [];
    },
    only: function(d) {
      if (!lt(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return q.Activity = M, q.Children = fe, q.Component = Ne, q.Fragment = U, q.Profiler = H, q.PureComponent = Y, q.StrictMode = s, q.Suspense = z, q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, q.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return x.H.useMemoCache(d);
    }
  }, q.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, q.cacheSignal = function() {
    return null;
  }, q.cloneElement = function(d, _, D) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var O = Z({}, d.props), Q = d.key;
    if (_ != null)
      for (J in _.key !== void 0 && (Q = "" + _.key), _)
        !se.call(_, J) || J === "key" || J === "__self" || J === "__source" || J === "ref" && _.ref === void 0 || (O[J] = _[J]);
    var J = arguments.length - 2;
    if (J === 1) O.children = D;
    else if (1 < J) {
      for (var ce = Array(J), Ze = 0; Ze < J; Ze++)
        ce[Ze] = arguments[Ze + 2];
      O.children = ce;
    }
    return ve(d.type, Q, O);
  }, q.createContext = function(d) {
    return d = {
      $$typeof: ae,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: $,
      _context: d
    }, d;
  }, q.createElement = function(d, _, D) {
    var O, Q = {}, J = null;
    if (_ != null)
      for (O in _.key !== void 0 && (J = "" + _.key), _)
        se.call(_, O) && O !== "key" && O !== "__self" && O !== "__source" && (Q[O] = _[O]);
    var ce = arguments.length - 2;
    if (ce === 1) Q.children = D;
    else if (1 < ce) {
      for (var Ze = Array(ce), Ee = 0; Ee < ce; Ee++)
        Ze[Ee] = arguments[Ee + 2];
      Q.children = Ze;
    }
    if (d && d.defaultProps)
      for (O in ce = d.defaultProps, ce)
        Q[O] === void 0 && (Q[O] = ce[O]);
    return ve(d, J, Q);
  }, q.createRef = function() {
    return { current: null };
  }, q.forwardRef = function(d) {
    return { $$typeof: L, render: d };
  }, q.isValidElement = lt, q.lazy = function(d) {
    return {
      $$typeof: B,
      _payload: { _status: -1, _result: d },
      _init: N
    };
  }, q.memo = function(d, _) {
    return {
      $$typeof: w,
      type: d,
      compare: _ === void 0 ? null : _
    };
  }, q.startTransition = function(d) {
    var _ = x.T, D = {};
    x.T = D;
    try {
      var O = d(), Q = x.S;
      Q !== null && Q(D, O), typeof O == "object" && O !== null && typeof O.then == "function" && O.then(ne, V);
    } catch (J) {
      V(J);
    } finally {
      _ !== null && D.types !== null && (_.types = D.types), x.T = _;
    }
  }, q.unstable_useCacheRefresh = function() {
    return x.H.useCacheRefresh();
  }, q.use = function(d) {
    return x.H.use(d);
  }, q.useActionState = function(d, _, D) {
    return x.H.useActionState(d, _, D);
  }, q.useCallback = function(d, _) {
    return x.H.useCallback(d, _);
  }, q.useContext = function(d) {
    return x.H.useContext(d);
  }, q.useDebugValue = function() {
  }, q.useDeferredValue = function(d, _) {
    return x.H.useDeferredValue(d, _);
  }, q.useEffect = function(d, _) {
    return x.H.useEffect(d, _);
  }, q.useEffectEvent = function(d) {
    return x.H.useEffectEvent(d);
  }, q.useId = function() {
    return x.H.useId();
  }, q.useImperativeHandle = function(d, _, D) {
    return x.H.useImperativeHandle(d, _, D);
  }, q.useInsertionEffect = function(d, _) {
    return x.H.useInsertionEffect(d, _);
  }, q.useLayoutEffect = function(d, _) {
    return x.H.useLayoutEffect(d, _);
  }, q.useMemo = function(d, _) {
    return x.H.useMemo(d, _);
  }, q.useOptimistic = function(d, _) {
    return x.H.useOptimistic(d, _);
  }, q.useReducer = function(d, _, D) {
    return x.H.useReducer(d, _, D);
  }, q.useRef = function(d) {
    return x.H.useRef(d);
  }, q.useState = function(d) {
    return x.H.useState(d);
  }, q.useSyncExternalStore = function(d, _, D) {
    return x.H.useSyncExternalStore(
      d,
      _,
      D
    );
  }, q.useTransition = function() {
    return x.H.useTransition();
  }, q.version = "19.2.0", q;
}
var _s;
function pf() {
  return _s || (_s = 1, mf.exports = co()), mf.exports;
}
var Le = pf(), df = { exports: {} }, _i = {}, rf = { exports: {} }, sf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var As;
function fo() {
  return As || (As = 1, (function(A) {
    function j(p, E) {
      var N = p.length;
      p.push(E);
      e: for (; 0 < N; ) {
        var V = N - 1 >>> 1, fe = p[V];
        if (0 < H(fe, E))
          p[V] = E, p[N] = fe, N = V;
        else break e;
      }
    }
    function U(p) {
      return p.length === 0 ? null : p[0];
    }
    function s(p) {
      if (p.length === 0) return null;
      var E = p[0], N = p.pop();
      if (N !== E) {
        p[0] = N;
        e: for (var V = 0, fe = p.length, d = fe >>> 1; V < d; ) {
          var _ = 2 * (V + 1) - 1, D = p[_], O = _ + 1, Q = p[O];
          if (0 > H(D, N))
            O < fe && 0 > H(Q, D) ? (p[V] = Q, p[O] = N, V = O) : (p[V] = D, p[_] = N, V = _);
          else if (O < fe && 0 > H(Q, N))
            p[V] = Q, p[O] = N, V = O;
          else break e;
        }
      }
      return E;
    }
    function H(p, E) {
      var N = p.sortIndex - E.sortIndex;
      return N !== 0 ? N : p.id - E.id;
    }
    if (A.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var $ = performance;
      A.unstable_now = function() {
        return $.now();
      };
    } else {
      var ae = Date, L = ae.now();
      A.unstable_now = function() {
        return ae.now() - L;
      };
    }
    var z = [], w = [], B = 1, M = null, K = 3, He = !1, Be = !1, Z = !1, Ke = !1, Ne = typeof setTimeout == "function" ? setTimeout : null, tt = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function I(p) {
      for (var E = U(w); E !== null; ) {
        if (E.callback === null) s(w);
        else if (E.startTime <= p)
          s(w), E.sortIndex = E.expirationTime, j(z, E);
        else break;
        E = U(w);
      }
    }
    function re(p) {
      if (Z = !1, I(p), !Be)
        if (U(z) !== null)
          Be = !0, ne || (ne = !0, ke());
        else {
          var E = U(w);
          E !== null && we(re, E.startTime - p);
        }
    }
    var ne = !1, x = -1, se = 5, ve = -1;
    function at() {
      return Ke ? !0 : !(A.unstable_now() - ve < se);
    }
    function lt() {
      if (Ke = !1, ne) {
        var p = A.unstable_now();
        ve = p;
        var E = !0;
        try {
          e: {
            Be = !1, Z && (Z = !1, tt(x), x = -1), He = !0;
            var N = K;
            try {
              t: {
                for (I(p), M = U(z); M !== null && !(M.expirationTime > p && at()); ) {
                  var V = M.callback;
                  if (typeof V == "function") {
                    M.callback = null, K = M.priorityLevel;
                    var fe = V(
                      M.expirationTime <= p
                    );
                    if (p = A.unstable_now(), typeof fe == "function") {
                      M.callback = fe, I(p), E = !0;
                      break t;
                    }
                    M === U(z) && s(z), I(p);
                  } else s(z);
                  M = U(z);
                }
                if (M !== null) E = !0;
                else {
                  var d = U(w);
                  d !== null && we(
                    re,
                    d.startTime - p
                  ), E = !1;
                }
              }
              break e;
            } finally {
              M = null, K = N, He = !1;
            }
            E = void 0;
          }
        } finally {
          E ? ke() : ne = !1;
        }
      }
    }
    var ke;
    if (typeof Y == "function")
      ke = function() {
        Y(lt);
      };
    else if (typeof MessageChannel < "u") {
      var Nt = new MessageChannel(), ht = Nt.port2;
      Nt.port1.onmessage = lt, ke = function() {
        ht.postMessage(null);
      };
    } else
      ke = function() {
        Ne(lt, 0);
      };
    function we(p, E) {
      x = Ne(function() {
        p(A.unstable_now());
      }, E);
    }
    A.unstable_IdlePriority = 5, A.unstable_ImmediatePriority = 1, A.unstable_LowPriority = 4, A.unstable_NormalPriority = 3, A.unstable_Profiling = null, A.unstable_UserBlockingPriority = 2, A.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, A.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : se = 0 < p ? Math.floor(1e3 / p) : 5;
    }, A.unstable_getCurrentPriorityLevel = function() {
      return K;
    }, A.unstable_next = function(p) {
      switch (K) {
        case 1:
        case 2:
        case 3:
          var E = 3;
          break;
        default:
          E = K;
      }
      var N = K;
      K = E;
      try {
        return p();
      } finally {
        K = N;
      }
    }, A.unstable_requestPaint = function() {
      Ke = !0;
    }, A.unstable_runWithPriority = function(p, E) {
      switch (p) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          p = 3;
      }
      var N = K;
      K = p;
      try {
        return E();
      } finally {
        K = N;
      }
    }, A.unstable_scheduleCallback = function(p, E, N) {
      var V = A.unstable_now();
      switch (typeof N == "object" && N !== null ? (N = N.delay, N = typeof N == "number" && 0 < N ? V + N : V) : N = V, p) {
        case 1:
          var fe = -1;
          break;
        case 2:
          fe = 250;
          break;
        case 5:
          fe = 1073741823;
          break;
        case 4:
          fe = 1e4;
          break;
        default:
          fe = 5e3;
      }
      return fe = N + fe, p = {
        id: B++,
        callback: E,
        priorityLevel: p,
        startTime: N,
        expirationTime: fe,
        sortIndex: -1
      }, N > V ? (p.sortIndex = N, j(w, p), U(z) === null && p === U(w) && (Z ? (tt(x), x = -1) : Z = !0, we(re, N - V))) : (p.sortIndex = fe, j(z, p), Be || He || (Be = !0, ne || (ne = !0, ke()))), p;
    }, A.unstable_shouldYield = at, A.unstable_wrapCallback = function(p) {
      var E = K;
      return function() {
        var N = K;
        K = E;
        try {
          return p.apply(this, arguments);
        } finally {
          K = N;
        }
      };
    };
  })(sf)), sf;
}
var Es;
function mo() {
  return Es || (Es = 1, rf.exports = fo()), rf.exports;
}
var gf = { exports: {} }, Xe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zs;
function ro() {
  if (zs) return Xe;
  zs = 1;
  var A = pf();
  function j(z) {
    var w = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      w += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        w += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + z + "; visit " + w + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function U() {
  }
  var s = {
    d: {
      f: U,
      r: function() {
        throw Error(j(522));
      },
      D: U,
      C: U,
      L: U,
      m: U,
      X: U,
      S: U,
      M: U
    },
    p: 0,
    findDOMNode: null
  }, H = Symbol.for("react.portal");
  function $(z, w, B) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: H,
      key: M == null ? null : "" + M,
      children: z,
      containerInfo: w,
      implementation: B
    };
  }
  var ae = A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function L(z, w) {
    if (z === "font") return "";
    if (typeof w == "string")
      return w === "use-credentials" ? w : "";
  }
  return Xe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Xe.createPortal = function(z, w) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!w || w.nodeType !== 1 && w.nodeType !== 9 && w.nodeType !== 11)
      throw Error(j(299));
    return $(z, w, null, B);
  }, Xe.flushSync = function(z) {
    var w = ae.T, B = s.p;
    try {
      if (ae.T = null, s.p = 2, z) return z();
    } finally {
      ae.T = w, s.p = B, s.d.f();
    }
  }, Xe.preconnect = function(z, w) {
    typeof z == "string" && (w ? (w = w.crossOrigin, w = typeof w == "string" ? w === "use-credentials" ? w : "" : void 0) : w = null, s.d.C(z, w));
  }, Xe.prefetchDNS = function(z) {
    typeof z == "string" && s.d.D(z);
  }, Xe.preinit = function(z, w) {
    if (typeof z == "string" && w && typeof w.as == "string") {
      var B = w.as, M = L(B, w.crossOrigin), K = typeof w.integrity == "string" ? w.integrity : void 0, He = typeof w.fetchPriority == "string" ? w.fetchPriority : void 0;
      B === "style" ? s.d.S(
        z,
        typeof w.precedence == "string" ? w.precedence : void 0,
        {
          crossOrigin: M,
          integrity: K,
          fetchPriority: He
        }
      ) : B === "script" && s.d.X(z, {
        crossOrigin: M,
        integrity: K,
        fetchPriority: He,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0
      });
    }
  }, Xe.preinitModule = function(z, w) {
    if (typeof z == "string")
      if (typeof w == "object" && w !== null) {
        if (w.as == null || w.as === "script") {
          var B = L(
            w.as,
            w.crossOrigin
          );
          s.d.M(z, {
            crossOrigin: B,
            integrity: typeof w.integrity == "string" ? w.integrity : void 0,
            nonce: typeof w.nonce == "string" ? w.nonce : void 0
          });
        }
      } else w == null && s.d.M(z);
  }, Xe.preload = function(z, w) {
    if (typeof z == "string" && typeof w == "object" && w !== null && typeof w.as == "string") {
      var B = w.as, M = L(B, w.crossOrigin);
      s.d.L(z, B, {
        crossOrigin: M,
        integrity: typeof w.integrity == "string" ? w.integrity : void 0,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0,
        type: typeof w.type == "string" ? w.type : void 0,
        fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0,
        referrerPolicy: typeof w.referrerPolicy == "string" ? w.referrerPolicy : void 0,
        imageSrcSet: typeof w.imageSrcSet == "string" ? w.imageSrcSet : void 0,
        imageSizes: typeof w.imageSizes == "string" ? w.imageSizes : void 0,
        media: typeof w.media == "string" ? w.media : void 0
      });
    }
  }, Xe.preloadModule = function(z, w) {
    if (typeof z == "string")
      if (w) {
        var B = L(w.as, w.crossOrigin);
        s.d.m(z, {
          as: typeof w.as == "string" && w.as !== "script" ? w.as : void 0,
          crossOrigin: B,
          integrity: typeof w.integrity == "string" ? w.integrity : void 0
        });
      } else s.d.m(z);
  }, Xe.requestFormReset = function(z) {
    s.d.r(z);
  }, Xe.unstable_batchedUpdates = function(z, w) {
    return z(w);
  }, Xe.useFormState = function(z, w, B) {
    return ae.H.useFormState(z, w, B);
  }, Xe.useFormStatus = function() {
    return ae.H.useHostTransitionStatus();
  }, Xe.version = "19.2.0", Xe;
}
var Ds;
function so() {
  if (Ds) return gf.exports;
  Ds = 1;
  function A() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A);
      } catch (j) {
        console.error(j);
      }
  }
  return A(), gf.exports = ro(), gf.exports;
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
var Ts;
function go() {
  if (Ts) return _i;
  Ts = 1;
  var A = mo(), j = pf(), U = so();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function H(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function $(e) {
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
  function ae(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function L(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function z(e) {
    if ($(e) !== e)
      throw Error(s(188));
  }
  function w(e) {
    var t = e.alternate;
    if (!t) {
      if (t = $(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var i = a.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (l = i.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === a) return z(i), e;
          if (u === l) return z(i), t;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (a.return !== l.return) a = i, l = u;
      else {
        for (var n = !1, c = i.child; c; ) {
          if (c === a) {
            n = !0, a = i, l = u;
            break;
          }
          if (c === l) {
            n = !0, l = i, a = u;
            break;
          }
          c = c.sibling;
        }
        if (!n) {
          for (c = u.child; c; ) {
            if (c === a) {
              n = !0, a = u, l = i;
              break;
            }
            if (c === l) {
              n = !0, l = u, a = i;
              break;
            }
            c = c.sibling;
          }
          if (!n) throw Error(s(189));
        }
      }
      if (a.alternate !== l) throw Error(s(190));
    }
    if (a.tag !== 3) throw Error(s(188));
    return a.stateNode.current === a ? e : t;
  }
  function B(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = B(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var M = Object.assign, K = Symbol.for("react.element"), He = Symbol.for("react.transitional.element"), Be = Symbol.for("react.portal"), Z = Symbol.for("react.fragment"), Ke = Symbol.for("react.strict_mode"), Ne = Symbol.for("react.profiler"), tt = Symbol.for("react.consumer"), Y = Symbol.for("react.context"), I = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), x = Symbol.for("react.memo"), se = Symbol.for("react.lazy"), ve = Symbol.for("react.activity"), at = Symbol.for("react.memo_cache_sentinel"), lt = Symbol.iterator;
  function ke(e) {
    return e === null || typeof e != "object" ? null : (e = lt && e[lt] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Nt = Symbol.for("react.client.reference");
  function ht(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Nt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Z:
        return "Fragment";
      case Ne:
        return "Profiler";
      case Ke:
        return "StrictMode";
      case re:
        return "Suspense";
      case ne:
        return "SuspenseList";
      case ve:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Be:
          return "Portal";
        case Y:
          return e.displayName || "Context";
        case tt:
          return (e._context.displayName || "Context") + ".Consumer";
        case I:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case x:
          return t = e.displayName || null, t !== null ? t : ht(e.type) || "Memo";
        case se:
          t = e._payload, e = e._init;
          try {
            return ht(e(t));
          } catch {
          }
      }
    return null;
  }
  var we = Array.isArray, p = j.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = U.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, N = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, V = [], fe = -1;
  function d(e) {
    return { current: e };
  }
  function _(e) {
    0 > fe || (e.current = V[fe], V[fe] = null, fe--);
  }
  function D(e, t) {
    fe++, V[fe] = e.current, e.current = t;
  }
  var O = d(null), Q = d(null), J = d(null), ce = d(null);
  function Ze(e, t) {
    switch (D(J, t), D(Q, e), D(O, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Gr(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Gr(t), e = Xr(t, e);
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
    _(O), D(O, e);
  }
  function Ee() {
    _(O), _(Q), _(J);
  }
  function Ml(e) {
    e.memoizedState !== null && D(ce, e);
    var t = O.current, a = Xr(t, e.type);
    t !== a && (D(Q, e), D(O, a));
  }
  function Ai(e) {
    Q.current === e && (_(O), _(Q)), ce.current === e && (_(ce), pi._currentValue = N);
  }
  var Gu, yf;
  function za(e) {
    if (Gu === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Gu = t && t[1] || "", yf = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Gu + e + yf;
  }
  var Xu = !1;
  function Zu(e, t) {
    if (!e || Xu) return "";
    Xu = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var S = function() {
                throw Error();
              };
              if (Object.defineProperty(S.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(S, []);
                } catch (b) {
                  var h = b;
                }
                Reflect.construct(e, [], S);
              } else {
                try {
                  S.call();
                } catch (b) {
                  h = b;
                }
                e.call(S.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (b) {
                h = b;
              }
              (S = e()) && typeof S.catch == "function" && S.catch(function() {
              });
            }
          } catch (b) {
            if (b && h && typeof b.stack == "string")
              return [b.stack, h.stack];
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
      var u = l.DetermineComponentFrameRoot(), n = u[0], c = u[1];
      if (n && c) {
        var f = n.split(`
`), o = c.split(`
`);
        for (i = l = 0; l < f.length && !f[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; i < o.length && !o[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (l === f.length || i === o.length)
          for (l = f.length - 1, i = o.length - 1; 1 <= l && 0 <= i && f[l] !== o[i]; )
            i--;
        for (; 1 <= l && 0 <= i; l--, i--)
          if (f[l] !== o[i]) {
            if (l !== 1 || i !== 1)
              do
                if (l--, i--, 0 > i || f[l] !== o[i]) {
                  var y = `
` + f[l].replace(" at new ", " at ");
                  return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
                }
              while (1 <= l && 0 <= i);
            break;
          }
      }
    } finally {
      Xu = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? za(a) : "";
  }
  function xs(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return za(e.type);
      case 16:
        return za("Lazy");
      case 13:
        return e.child !== t && t !== null ? za("Suspense Fallback") : za("Suspense");
      case 19:
        return za("SuspenseList");
      case 0:
      case 15:
        return Zu(e.type, !1);
      case 11:
        return Zu(e.type.render, !1);
      case 1:
        return Zu(e.type, !0);
      case 31:
        return za("Activity");
      default:
        return "";
    }
  }
  function vf(e) {
    try {
      var t = "", a = null;
      do
        t += xs(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Vu = Object.prototype.hasOwnProperty, Lu = A.unstable_scheduleCallback, Ku = A.unstable_cancelCallback, ks = A.unstable_shouldYield, js = A.unstable_requestPaint, it = A.unstable_now, qs = A.unstable_getCurrentPriorityLevel, Sf = A.unstable_ImmediatePriority, wf = A.unstable_UserBlockingPriority, Ei = A.unstable_NormalPriority, Ys = A.unstable_LowPriority, _f = A.unstable_IdlePriority, Qs = A.log, Gs = A.unstable_setDisableYieldValue, Ol = null, ut = null;
  function Pt(e) {
    if (typeof Qs == "function" && Gs(e), ut && typeof ut.setStrictMode == "function")
      try {
        ut.setStrictMode(Ol, e);
      } catch {
      }
  }
  var nt = Math.clz32 ? Math.clz32 : Vs, Xs = Math.log, Zs = Math.LN2;
  function Vs(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Xs(e) / Zs | 0) | 0;
  }
  var zi = 256, Di = 262144, Ti = 4194304;
  function Da(e) {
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
  function Mi(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var i = 0, u = e.suspendedLanes, n = e.pingedLanes;
    e = e.warmLanes;
    var c = l & 134217727;
    return c !== 0 ? (l = c & ~u, l !== 0 ? i = Da(l) : (n &= c, n !== 0 ? i = Da(n) : a || (a = c & ~e, a !== 0 && (i = Da(a))))) : (c = l & ~u, c !== 0 ? i = Da(c) : n !== 0 ? i = Da(n) : a || (a = l & ~e, a !== 0 && (i = Da(a)))), i === 0 ? 0 : t !== 0 && t !== i && (t & u) === 0 && (u = i & -i, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : i;
  }
  function Cl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ls(e, t) {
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
  function Af() {
    var e = Ti;
    return Ti <<= 1, (Ti & 62914560) === 0 && (Ti = 4194304), e;
  }
  function Ju(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Bl(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ks(e, t, a, l, i, u) {
    var n = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var c = e.entanglements, f = e.expirationTimes, o = e.hiddenUpdates;
    for (a = n & ~a; 0 < a; ) {
      var y = 31 - nt(a), S = 1 << y;
      c[y] = 0, f[y] = -1;
      var h = o[y];
      if (h !== null)
        for (o[y] = null, y = 0; y < h.length; y++) {
          var b = h[y];
          b !== null && (b.lane &= -536870913);
        }
      a &= ~S;
    }
    l !== 0 && Ef(e, l, 0), u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(n & ~t));
  }
  function Ef(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - nt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function zf(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - nt(a), i = 1 << l;
      i & t | e[l] & t && (e[l] |= t), a &= ~i;
    }
  }
  function Df(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Fu(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Fu(e) {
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
  function Wu(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Tf() {
    var e = E.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : ss(e.type));
  }
  function Mf(e, t) {
    var a = E.p;
    try {
      return E.p = e, t();
    } finally {
      E.p = a;
    }
  }
  var ea = Math.random().toString(36).slice(2), je = "__reactFiber$" + ea, Je = "__reactProps$" + ea, Za = "__reactContainer$" + ea, $u = "__reactEvents$" + ea, Js = "__reactListeners$" + ea, Fs = "__reactHandles$" + ea, Of = "__reactResources$" + ea, Ul = "__reactMarker$" + ea;
  function Iu(e) {
    delete e[je], delete e[Je], delete e[$u], delete e[Js], delete e[Fs];
  }
  function Va(e) {
    var t = e[je];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Za] || a[je]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Wr(e); e !== null; ) {
            if (a = e[je]) return a;
            e = Wr(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function La(e) {
    if (e = e[je] || e[Za]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Hl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Ka(e) {
    var t = e[Of];
    return t || (t = e[Of] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Re(e) {
    e[Ul] = !0;
  }
  var Cf = /* @__PURE__ */ new Set(), Bf = {};
  function Ta(e, t) {
    Ja(e, t), Ja(e + "Capture", t);
  }
  function Ja(e, t) {
    for (Bf[e] = t, e = 0; e < t.length; e++)
      Cf.add(t[e]);
  }
  var Ws = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Uf = {}, Hf = {};
  function $s(e) {
    return Vu.call(Hf, e) ? !0 : Vu.call(Uf, e) ? !1 : Ws.test(e) ? Hf[e] = !0 : (Uf[e] = !0, !1);
  }
  function Oi(e, t, a) {
    if ($s(t))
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
  function Ci(e, t, a) {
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
  function Rt(e, t, a, l) {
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
  function bt(e) {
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
  function Nf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Is(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var i = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(n) {
          a = "" + n, u.call(this, n);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(n) {
          a = "" + n;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Pu(e) {
    if (!e._valueTracker) {
      var t = Nf(e) ? "checked" : "value";
      e._valueTracker = Is(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Rf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Nf(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Bi(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Ps = /[\n"\\]/g;
  function pt(e) {
    return e.replace(
      Ps,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function en(e, t, a, l, i, u, n, c) {
    e.name = "", n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" ? e.type = n : e.removeAttribute("type"), t != null ? n === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + bt(t)) : e.value !== "" + bt(t) && (e.value = "" + bt(t)) : n !== "submit" && n !== "reset" || e.removeAttribute("value"), t != null ? tn(e, n, bt(t)) : a != null ? tn(e, n, bt(a)) : l != null && e.removeAttribute("value"), i == null && u != null && (e.defaultChecked = !!u), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + bt(c) : e.removeAttribute("name");
  }
  function xf(e, t, a, l, i, u, n, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Pu(e);
        return;
      }
      a = a != null ? "" + bt(a) : "", t = t != null ? "" + bt(t) : a, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = c ? e.checked : !!l, e.defaultChecked = !!l, n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.name = n), Pu(e);
  }
  function tn(e, t, a) {
    t === "number" && Bi(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function Fa(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < a.length; i++)
        t["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++)
        i = t.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + bt(a), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, l && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function kf(e, t, a) {
    if (t != null && (t = "" + bt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + bt(a) : "";
  }
  function jf(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(s(92));
        if (we(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = bt(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Pu(e);
  }
  function Wa(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var eg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function qf(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || eg.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Yf(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var i in t)
        l = t[i], t.hasOwnProperty(i) && a[i] !== l && qf(e, i, l);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && qf(e, u, t[u]);
  }
  function an(e) {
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
  var tg = /* @__PURE__ */ new Map([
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
  ]), ag = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ui(e) {
    return ag.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function xt() {
  }
  var ln = null;
  function un(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var $a = null, Ia = null;
  function Qf(e) {
    var t = La(e);
    if (t && (e = t.stateNode)) {
      var a = e[Je] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (en(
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
              'input[name="' + pt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var i = l[Je] || null;
                if (!i) throw Error(s(90));
                en(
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
              l = a[t], l.form === e.form && Rf(l);
          }
          break e;
        case "textarea":
          kf(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Fa(e, !!a.multiple, t, !1);
      }
    }
  }
  var nn = !1;
  function Gf(e, t, a) {
    if (nn) return e(t, a);
    nn = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (nn = !1, ($a !== null || Ia !== null) && (vu(), $a && (t = $a, e = Ia, Ia = $a = null, Qf(t), e)))
        for (t = 0; t < e.length; t++) Qf(e[t]);
    }
  }
  function Nl(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[Je] || null;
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
        s(231, t, typeof a)
      );
    return a;
  }
  var kt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cn = !1;
  if (kt)
    try {
      var Rl = {};
      Object.defineProperty(Rl, "passive", {
        get: function() {
          cn = !0;
        }
      }), window.addEventListener("test", Rl, Rl), window.removeEventListener("test", Rl, Rl);
    } catch {
      cn = !1;
    }
  var ta = null, fn = null, Hi = null;
  function Xf() {
    if (Hi) return Hi;
    var e, t = fn, a = t.length, l, i = "value" in ta ? ta.value : ta.textContent, u = i.length;
    for (e = 0; e < a && t[e] === i[e]; e++) ;
    var n = a - e;
    for (l = 1; l <= n && t[a - l] === i[u - l]; l++) ;
    return Hi = i.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Ni(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ri() {
    return !0;
  }
  function Zf() {
    return !1;
  }
  function Fe(e) {
    function t(a, l, i, u, n) {
      this._reactName = a, this._targetInst = i, this.type = l, this.nativeEvent = u, this.target = n, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (a = e[c], this[c] = a ? a(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ri : Zf, this.isPropagationStopped = Zf, this;
    }
    return M(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ri);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ri);
      },
      persist: function() {
      },
      isPersistent: Ri
    }), t;
  }
  var Ma = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, xi = Fe(Ma), xl = M({}, Ma, { view: 0, detail: 0 }), lg = Fe(xl), mn, dn, kl, ki = M({}, xl, {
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
    getModifierState: sn,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== kl && (kl && e.type === "mousemove" ? (mn = e.screenX - kl.screenX, dn = e.screenY - kl.screenY) : dn = mn = 0, kl = e), mn);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : dn;
    }
  }), Vf = Fe(ki), ig = M({}, ki, { dataTransfer: 0 }), ug = Fe(ig), ng = M({}, xl, { relatedTarget: 0 }), rn = Fe(ng), cg = M({}, Ma, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), fg = Fe(cg), mg = M({}, Ma, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), dg = Fe(mg), rg = M({}, Ma, { data: 0 }), Lf = Fe(rg), sg = {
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
  }, gg = {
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
  }, og = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function hg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = og[e]) ? !!t[e] : !1;
  }
  function sn() {
    return hg;
  }
  var bg = M({}, xl, {
    key: function(e) {
      if (e.key) {
        var t = sg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ni(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? gg[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: sn,
    charCode: function(e) {
      return e.type === "keypress" ? Ni(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ni(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), pg = Fe(bg), yg = M({}, ki, {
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
  }), Kf = Fe(yg), vg = M({}, xl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: sn
  }), Sg = Fe(vg), wg = M({}, Ma, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _g = Fe(wg), Ag = M({}, ki, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Eg = Fe(Ag), zg = M({}, Ma, {
    newState: 0,
    oldState: 0
  }), Dg = Fe(zg), Tg = [9, 13, 27, 32], gn = kt && "CompositionEvent" in window, jl = null;
  kt && "documentMode" in document && (jl = document.documentMode);
  var Mg = kt && "TextEvent" in window && !jl, Jf = kt && (!gn || jl && 8 < jl && 11 >= jl), Ff = " ", Wf = !1;
  function $f(e, t) {
    switch (e) {
      case "keyup":
        return Tg.indexOf(t.keyCode) !== -1;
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
  function If(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Pa = !1;
  function Og(e, t) {
    switch (e) {
      case "compositionend":
        return If(t);
      case "keypress":
        return t.which !== 32 ? null : (Wf = !0, Ff);
      case "textInput":
        return e = t.data, e === Ff && Wf ? null : e;
      default:
        return null;
    }
  }
  function Cg(e, t) {
    if (Pa)
      return e === "compositionend" || !gn && $f(e, t) ? (e = Xf(), Hi = fn = ta = null, Pa = !1, e) : null;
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
        return Jf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Bg = {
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
  function Pf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Bg[e.type] : t === "textarea";
  }
  function em(e, t, a, l) {
    $a ? Ia ? Ia.push(l) : Ia = [l] : $a = l, t = Du(t, "onChange"), 0 < t.length && (a = new xi(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var ql = null, Yl = null;
  function Ug(e) {
    xr(e, 0);
  }
  function ji(e) {
    var t = Hl(e);
    if (Rf(t)) return e;
  }
  function tm(e, t) {
    if (e === "change") return t;
  }
  var am = !1;
  if (kt) {
    var on;
    if (kt) {
      var hn = "oninput" in document;
      if (!hn) {
        var lm = document.createElement("div");
        lm.setAttribute("oninput", "return;"), hn = typeof lm.oninput == "function";
      }
      on = hn;
    } else on = !1;
    am = on && (!document.documentMode || 9 < document.documentMode);
  }
  function im() {
    ql && (ql.detachEvent("onpropertychange", um), Yl = ql = null);
  }
  function um(e) {
    if (e.propertyName === "value" && ji(Yl)) {
      var t = [];
      em(
        t,
        Yl,
        e,
        un(e)
      ), Gf(Ug, t);
    }
  }
  function Hg(e, t, a) {
    e === "focusin" ? (im(), ql = t, Yl = a, ql.attachEvent("onpropertychange", um)) : e === "focusout" && im();
  }
  function Ng(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ji(Yl);
  }
  function Rg(e, t) {
    if (e === "click") return ji(t);
  }
  function xg(e, t) {
    if (e === "input" || e === "change")
      return ji(t);
  }
  function kg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ct = typeof Object.is == "function" ? Object.is : kg;
  function Ql(e, t) {
    if (ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var i = a[l];
      if (!Vu.call(t, i) || !ct(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function nm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function cm(e, t) {
    var a = nm(e);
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
      a = nm(a);
    }
  }
  function fm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function mm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Bi(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Bi(e.document);
    }
    return t;
  }
  function bn(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var jg = kt && "documentMode" in document && 11 >= document.documentMode, el = null, pn = null, Gl = null, yn = !1;
  function dm(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    yn || el == null || el !== Bi(l) || (l = el, "selectionStart" in l && bn(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Gl && Ql(Gl, l) || (Gl = l, l = Du(pn, "onSelect"), 0 < l.length && (t = new xi(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = el)));
  }
  function Oa(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var tl = {
    animationend: Oa("Animation", "AnimationEnd"),
    animationiteration: Oa("Animation", "AnimationIteration"),
    animationstart: Oa("Animation", "AnimationStart"),
    transitionrun: Oa("Transition", "TransitionRun"),
    transitionstart: Oa("Transition", "TransitionStart"),
    transitioncancel: Oa("Transition", "TransitionCancel"),
    transitionend: Oa("Transition", "TransitionEnd")
  }, vn = {}, rm = {};
  kt && (rm = document.createElement("div").style, "AnimationEvent" in window || (delete tl.animationend.animation, delete tl.animationiteration.animation, delete tl.animationstart.animation), "TransitionEvent" in window || delete tl.transitionend.transition);
  function Ca(e) {
    if (vn[e]) return vn[e];
    if (!tl[e]) return e;
    var t = tl[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in rm)
        return vn[e] = t[a];
    return e;
  }
  var sm = Ca("animationend"), gm = Ca("animationiteration"), om = Ca("animationstart"), qg = Ca("transitionrun"), Yg = Ca("transitionstart"), Qg = Ca("transitioncancel"), hm = Ca("transitionend"), bm = /* @__PURE__ */ new Map(), Sn = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sn.push("scrollEnd");
  function Dt(e, t) {
    bm.set(e, t), Ta(t, [e]);
  }
  var qi = typeof reportError == "function" ? reportError : function(e) {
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
  }, yt = [], al = 0, wn = 0;
  function Yi() {
    for (var e = al, t = wn = al = 0; t < e; ) {
      var a = yt[t];
      yt[t++] = null;
      var l = yt[t];
      yt[t++] = null;
      var i = yt[t];
      yt[t++] = null;
      var u = yt[t];
      if (yt[t++] = null, l !== null && i !== null) {
        var n = l.pending;
        n === null ? i.next = i : (i.next = n.next, n.next = i), l.pending = i;
      }
      u !== 0 && pm(a, i, u);
    }
  }
  function Qi(e, t, a, l) {
    yt[al++] = e, yt[al++] = t, yt[al++] = a, yt[al++] = l, wn |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function _n(e, t, a, l) {
    return Qi(e, t, a, l), Gi(e);
  }
  function Ba(e, t) {
    return Qi(e, null, null, t), Gi(e);
  }
  function pm(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var i = !1, u = e.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (i = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, i && t !== null && (i = 31 - nt(a), e = u.hiddenUpdates, l = e[i], l === null ? e[i] = [t] : l.push(t), t.lane = a | 536870912), u) : null;
  }
  function Gi(e) {
    if (50 < di)
      throw di = 0, Bc = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ll = {};
  function Gg(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ft(e, t, a, l) {
    return new Gg(e, t, a, l);
  }
  function An(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function jt(e, t) {
    var a = e.alternate;
    return a === null ? (a = ft(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function ym(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Xi(e, t, a, l, i, u) {
    var n = 0;
    if (l = e, typeof e == "function") An(e) && (n = 1);
    else if (typeof e == "string")
      n = K0(
        e,
        a,
        O.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case ve:
          return e = ft(31, a, t, i), e.elementType = ve, e.lanes = u, e;
        case Z:
          return Ua(a.children, i, u, t);
        case Ke:
          n = 8, i |= 24;
          break;
        case Ne:
          return e = ft(12, a, t, i | 2), e.elementType = Ne, e.lanes = u, e;
        case re:
          return e = ft(13, a, t, i), e.elementType = re, e.lanes = u, e;
        case ne:
          return e = ft(19, a, t, i), e.elementType = ne, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Y:
                n = 10;
                break e;
              case tt:
                n = 9;
                break e;
              case I:
                n = 11;
                break e;
              case x:
                n = 14;
                break e;
              case se:
                n = 16, l = null;
                break e;
            }
          n = 29, a = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = ft(n, a, t, i), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function Ua(e, t, a, l) {
    return e = ft(7, e, l, t), e.lanes = a, e;
  }
  function En(e, t, a) {
    return e = ft(6, e, null, t), e.lanes = a, e;
  }
  function vm(e) {
    var t = ft(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function zn(e, t, a) {
    return t = ft(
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
  var Sm = /* @__PURE__ */ new WeakMap();
  function vt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Sm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: vf(t)
      }, Sm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: vf(t)
    };
  }
  var il = [], ul = 0, Zi = null, Xl = 0, St = [], wt = 0, aa = null, Ct = 1, Bt = "";
  function qt(e, t) {
    il[ul++] = Xl, il[ul++] = Zi, Zi = e, Xl = t;
  }
  function wm(e, t, a) {
    St[wt++] = Ct, St[wt++] = Bt, St[wt++] = aa, aa = e;
    var l = Ct;
    e = Bt;
    var i = 32 - nt(l) - 1;
    l &= ~(1 << i), a += 1;
    var u = 32 - nt(t) + i;
    if (30 < u) {
      var n = i - i % 5;
      u = (l & (1 << n) - 1).toString(32), l >>= n, i -= n, Ct = 1 << 32 - nt(t) + i | a << i | l, Bt = u + e;
    } else
      Ct = 1 << u | a << i | l, Bt = e;
  }
  function Dn(e) {
    e.return !== null && (qt(e, 1), wm(e, 1, 0));
  }
  function Tn(e) {
    for (; e === Zi; )
      Zi = il[--ul], il[ul] = null, Xl = il[--ul], il[ul] = null;
    for (; e === aa; )
      aa = St[--wt], St[wt] = null, Bt = St[--wt], St[wt] = null, Ct = St[--wt], St[wt] = null;
  }
  function _m(e, t) {
    St[wt++] = Ct, St[wt++] = Bt, St[wt++] = aa, Ct = t.id, Bt = t.overflow, aa = e;
  }
  var qe = null, pe = null, te = !1, la = null, _t = !1, Mn = Error(s(519));
  function ia(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Zl(vt(t, e)), Mn;
  }
  function Am(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[je] = e, t[Je] = l, a) {
      case "dialog":
        W("cancel", t), W("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        W("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < si.length; a++)
          W(si[a], t);
        break;
      case "source":
        W("error", t);
        break;
      case "img":
      case "image":
      case "link":
        W("error", t), W("load", t);
        break;
      case "details":
        W("toggle", t);
        break;
      case "input":
        W("invalid", t), xf(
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
        W("invalid", t);
        break;
      case "textarea":
        W("invalid", t), jf(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || Yr(t.textContent, a) ? (l.popover != null && (W("beforetoggle", t), W("toggle", t)), l.onScroll != null && W("scroll", t), l.onScrollEnd != null && W("scrollend", t), l.onClick != null && (t.onclick = xt), t = !0) : t = !1, t || ia(e, !0);
  }
  function Em(e) {
    for (qe = e.return; qe; )
      switch (qe.tag) {
        case 5:
        case 31:
        case 13:
          _t = !1;
          return;
        case 27:
        case 3:
          _t = !0;
          return;
        default:
          qe = qe.return;
      }
  }
  function nl(e) {
    if (e !== qe) return !1;
    if (!te) return Em(e), te = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Lc(e.type, e.memoizedProps)), a = !a), a && pe && ia(e), Em(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      pe = Fr(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      pe = Fr(e);
    } else
      t === 27 ? (t = pe, ya(e.type) ? (e = $c, $c = null, pe = e) : pe = t) : pe = qe ? Et(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ha() {
    pe = qe = null, te = !1;
  }
  function On() {
    var e = la;
    return e !== null && (Pe === null ? Pe = e : Pe.push.apply(
      Pe,
      e
    ), la = null), e;
  }
  function Zl(e) {
    la === null ? la = [e] : la.push(e);
  }
  var Cn = d(null), Na = null, Yt = null;
  function ua(e, t, a) {
    D(Cn, t._currentValue), t._currentValue = a;
  }
  function Qt(e) {
    e._currentValue = Cn.current, _(Cn);
  }
  function Bn(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Un(e, t, a, l) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var u = i.dependencies;
      if (u !== null) {
        var n = i.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var c = u;
          u = i;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              u.lanes |= a, c = u.alternate, c !== null && (c.lanes |= a), Bn(
                u.return,
                a,
                e
              ), l || (n = null);
              break e;
            }
          u = c.next;
        }
      } else if (i.tag === 18) {
        if (n = i.return, n === null) throw Error(s(341));
        n.lanes |= a, u = n.alternate, u !== null && (u.lanes |= a), Bn(n, a, e), n = null;
      } else n = i.child;
      if (n !== null) n.return = i;
      else
        for (n = i; n !== null; ) {
          if (n === e) {
            n = null;
            break;
          }
          if (i = n.sibling, i !== null) {
            i.return = n.return, n = i;
            break;
          }
          n = n.return;
        }
      i = n;
    }
  }
  function cl(e, t, a, l) {
    e = null;
    for (var i = t, u = !1; i !== null; ) {
      if (!u) {
        if ((i.flags & 524288) !== 0) u = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var n = i.alternate;
        if (n === null) throw Error(s(387));
        if (n = n.memoizedProps, n !== null) {
          var c = i.type;
          ct(i.pendingProps.value, n.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (i === ce.current) {
        if (n = i.alternate, n === null) throw Error(s(387));
        n.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(pi) : e = [pi]);
      }
      i = i.return;
    }
    e !== null && Un(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function Vi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ct(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ra(e) {
    Na = e, Yt = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ye(e) {
    return zm(Na, e);
  }
  function Li(e, t) {
    return Na === null && Ra(e), zm(e, t);
  }
  function zm(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Yt === null) {
      if (e === null) throw Error(s(308));
      Yt = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Yt = Yt.next = t;
    return a;
  }
  var Xg = typeof AbortController < "u" ? AbortController : function() {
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
  }, Zg = A.unstable_scheduleCallback, Vg = A.unstable_NormalPriority, Te = {
    $$typeof: Y,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hn() {
    return {
      controller: new Xg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vl(e) {
    e.refCount--, e.refCount === 0 && Zg(Vg, function() {
      e.controller.abort();
    });
  }
  var Ll = null, Nn = 0, fl = 0, ml = null;
  function Lg(e, t) {
    if (Ll === null) {
      var a = Ll = [];
      Nn = 0, fl = kc(), ml = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Nn++, t.then(Dm, Dm), t;
  }
  function Dm() {
    if (--Nn === 0 && Ll !== null) {
      ml !== null && (ml.status = "fulfilled");
      var e = Ll;
      Ll = null, fl = 0, ml = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Kg(e, t) {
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
  var Tm = p.S;
  p.S = function(e, t) {
    dr = it(), typeof t == "object" && t !== null && typeof t.then == "function" && Lg(e, t), Tm !== null && Tm(e, t);
  };
  var xa = d(null);
  function Rn() {
    var e = xa.current;
    return e !== null ? e : be.pooledCache;
  }
  function Ki(e, t) {
    t === null ? D(xa, xa.current) : D(xa, t.pool);
  }
  function Mm() {
    var e = Rn();
    return e === null ? null : { parent: Te._currentValue, pool: e };
  }
  var dl = Error(s(460)), xn = Error(s(474)), Ji = Error(s(542)), Fi = { then: function() {
  } };
  function Om(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Cm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(xt, xt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Um(e), e;
      default:
        if (typeof t.status == "string") t.then(xt, xt);
        else {
          if (e = be, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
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
            throw e = t.reason, Um(e), e;
        }
        throw ja = t, dl;
    }
  }
  function ka(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (ja = a, dl) : a;
    }
  }
  var ja = null;
  function Bm() {
    if (ja === null) throw Error(s(459));
    var e = ja;
    return ja = null, e;
  }
  function Um(e) {
    if (e === dl || e === Ji)
      throw Error(s(483));
  }
  var rl = null, Kl = 0;
  function Wi(e) {
    var t = Kl;
    return Kl += 1, rl === null && (rl = []), Cm(rl, e, t);
  }
  function Jl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function $i(e, t) {
    throw t.$$typeof === K ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Hm(e) {
    function t(r, m) {
      if (e) {
        var g = r.deletions;
        g === null ? (r.deletions = [m], r.flags |= 16) : g.push(m);
      }
    }
    function a(r, m) {
      if (!e) return null;
      for (; m !== null; )
        t(r, m), m = m.sibling;
      return null;
    }
    function l(r) {
      for (var m = /* @__PURE__ */ new Map(); r !== null; )
        r.key !== null ? m.set(r.key, r) : m.set(r.index, r), r = r.sibling;
      return m;
    }
    function i(r, m) {
      return r = jt(r, m), r.index = 0, r.sibling = null, r;
    }
    function u(r, m, g) {
      return r.index = g, e ? (g = r.alternate, g !== null ? (g = g.index, g < m ? (r.flags |= 67108866, m) : g) : (r.flags |= 67108866, m)) : (r.flags |= 1048576, m);
    }
    function n(r) {
      return e && r.alternate === null && (r.flags |= 67108866), r;
    }
    function c(r, m, g, v) {
      return m === null || m.tag !== 6 ? (m = En(g, r.mode, v), m.return = r, m) : (m = i(m, g), m.return = r, m);
    }
    function f(r, m, g, v) {
      var R = g.type;
      return R === Z ? y(
        r,
        m,
        g.props.children,
        v,
        g.key
      ) : m !== null && (m.elementType === R || typeof R == "object" && R !== null && R.$$typeof === se && ka(R) === m.type) ? (m = i(m, g.props), Jl(m, g), m.return = r, m) : (m = Xi(
        g.type,
        g.key,
        g.props,
        null,
        r.mode,
        v
      ), Jl(m, g), m.return = r, m);
    }
    function o(r, m, g, v) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== g.containerInfo || m.stateNode.implementation !== g.implementation ? (m = zn(g, r.mode, v), m.return = r, m) : (m = i(m, g.children || []), m.return = r, m);
    }
    function y(r, m, g, v, R) {
      return m === null || m.tag !== 7 ? (m = Ua(
        g,
        r.mode,
        v,
        R
      ), m.return = r, m) : (m = i(m, g), m.return = r, m);
    }
    function S(r, m, g) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = En(
          "" + m,
          r.mode,
          g
        ), m.return = r, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case He:
            return g = Xi(
              m.type,
              m.key,
              m.props,
              null,
              r.mode,
              g
            ), Jl(g, m), g.return = r, g;
          case Be:
            return m = zn(
              m,
              r.mode,
              g
            ), m.return = r, m;
          case se:
            return m = ka(m), S(r, m, g);
        }
        if (we(m) || ke(m))
          return m = Ua(
            m,
            r.mode,
            g,
            null
          ), m.return = r, m;
        if (typeof m.then == "function")
          return S(r, Wi(m), g);
        if (m.$$typeof === Y)
          return S(
            r,
            Li(r, m),
            g
          );
        $i(r, m);
      }
      return null;
    }
    function h(r, m, g, v) {
      var R = m !== null ? m.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return R !== null ? null : c(r, m, "" + g, v);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case He:
            return g.key === R ? f(r, m, g, v) : null;
          case Be:
            return g.key === R ? o(r, m, g, v) : null;
          case se:
            return g = ka(g), h(r, m, g, v);
        }
        if (we(g) || ke(g))
          return R !== null ? null : y(r, m, g, v, null);
        if (typeof g.then == "function")
          return h(
            r,
            m,
            Wi(g),
            v
          );
        if (g.$$typeof === Y)
          return h(
            r,
            m,
            Li(r, g),
            v
          );
        $i(r, g);
      }
      return null;
    }
    function b(r, m, g, v, R) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return r = r.get(g) || null, c(m, r, "" + v, R);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case He:
            return r = r.get(
              v.key === null ? g : v.key
            ) || null, f(m, r, v, R);
          case Be:
            return r = r.get(
              v.key === null ? g : v.key
            ) || null, o(m, r, v, R);
          case se:
            return v = ka(v), b(
              r,
              m,
              g,
              v,
              R
            );
        }
        if (we(v) || ke(v))
          return r = r.get(g) || null, y(m, r, v, R, null);
        if (typeof v.then == "function")
          return b(
            r,
            m,
            g,
            Wi(v),
            R
          );
        if (v.$$typeof === Y)
          return b(
            r,
            m,
            g,
            Li(m, v),
            R
          );
        $i(m, v);
      }
      return null;
    }
    function T(r, m, g, v) {
      for (var R = null, le = null, C = m, X = m = 0, ee = null; C !== null && X < g.length; X++) {
        C.index > X ? (ee = C, C = null) : ee = C.sibling;
        var ie = h(
          r,
          C,
          g[X],
          v
        );
        if (ie === null) {
          C === null && (C = ee);
          break;
        }
        e && C && ie.alternate === null && t(r, C), m = u(ie, m, X), le === null ? R = ie : le.sibling = ie, le = ie, C = ee;
      }
      if (X === g.length)
        return a(r, C), te && qt(r, X), R;
      if (C === null) {
        for (; X < g.length; X++)
          C = S(r, g[X], v), C !== null && (m = u(
            C,
            m,
            X
          ), le === null ? R = C : le.sibling = C, le = C);
        return te && qt(r, X), R;
      }
      for (C = l(C); X < g.length; X++)
        ee = b(
          C,
          r,
          X,
          g[X],
          v
        ), ee !== null && (e && ee.alternate !== null && C.delete(
          ee.key === null ? X : ee.key
        ), m = u(
          ee,
          m,
          X
        ), le === null ? R = ee : le.sibling = ee, le = ee);
      return e && C.forEach(function(Aa) {
        return t(r, Aa);
      }), te && qt(r, X), R;
    }
    function k(r, m, g, v) {
      if (g == null) throw Error(s(151));
      for (var R = null, le = null, C = m, X = m = 0, ee = null, ie = g.next(); C !== null && !ie.done; X++, ie = g.next()) {
        C.index > X ? (ee = C, C = null) : ee = C.sibling;
        var Aa = h(r, C, ie.value, v);
        if (Aa === null) {
          C === null && (C = ee);
          break;
        }
        e && C && Aa.alternate === null && t(r, C), m = u(Aa, m, X), le === null ? R = Aa : le.sibling = Aa, le = Aa, C = ee;
      }
      if (ie.done)
        return a(r, C), te && qt(r, X), R;
      if (C === null) {
        for (; !ie.done; X++, ie = g.next())
          ie = S(r, ie.value, v), ie !== null && (m = u(ie, m, X), le === null ? R = ie : le.sibling = ie, le = ie);
        return te && qt(r, X), R;
      }
      for (C = l(C); !ie.done; X++, ie = g.next())
        ie = b(C, r, X, ie.value, v), ie !== null && (e && ie.alternate !== null && C.delete(ie.key === null ? X : ie.key), m = u(ie, m, X), le === null ? R = ie : le.sibling = ie, le = ie);
      return e && C.forEach(function(io) {
        return t(r, io);
      }), te && qt(r, X), R;
    }
    function he(r, m, g, v) {
      if (typeof g == "object" && g !== null && g.type === Z && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case He:
            e: {
              for (var R = g.key; m !== null; ) {
                if (m.key === R) {
                  if (R = g.type, R === Z) {
                    if (m.tag === 7) {
                      a(
                        r,
                        m.sibling
                      ), v = i(
                        m,
                        g.props.children
                      ), v.return = r, r = v;
                      break e;
                    }
                  } else if (m.elementType === R || typeof R == "object" && R !== null && R.$$typeof === se && ka(R) === m.type) {
                    a(
                      r,
                      m.sibling
                    ), v = i(m, g.props), Jl(v, g), v.return = r, r = v;
                    break e;
                  }
                  a(r, m);
                  break;
                } else t(r, m);
                m = m.sibling;
              }
              g.type === Z ? (v = Ua(
                g.props.children,
                r.mode,
                v,
                g.key
              ), v.return = r, r = v) : (v = Xi(
                g.type,
                g.key,
                g.props,
                null,
                r.mode,
                v
              ), Jl(v, g), v.return = r, r = v);
            }
            return n(r);
          case Be:
            e: {
              for (R = g.key; m !== null; ) {
                if (m.key === R)
                  if (m.tag === 4 && m.stateNode.containerInfo === g.containerInfo && m.stateNode.implementation === g.implementation) {
                    a(
                      r,
                      m.sibling
                    ), v = i(m, g.children || []), v.return = r, r = v;
                    break e;
                  } else {
                    a(r, m);
                    break;
                  }
                else t(r, m);
                m = m.sibling;
              }
              v = zn(g, r.mode, v), v.return = r, r = v;
            }
            return n(r);
          case se:
            return g = ka(g), he(
              r,
              m,
              g,
              v
            );
        }
        if (we(g))
          return T(
            r,
            m,
            g,
            v
          );
        if (ke(g)) {
          if (R = ke(g), typeof R != "function") throw Error(s(150));
          return g = R.call(g), k(
            r,
            m,
            g,
            v
          );
        }
        if (typeof g.then == "function")
          return he(
            r,
            m,
            Wi(g),
            v
          );
        if (g.$$typeof === Y)
          return he(
            r,
            m,
            Li(r, g),
            v
          );
        $i(r, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, m !== null && m.tag === 6 ? (a(r, m.sibling), v = i(m, g), v.return = r, r = v) : (a(r, m), v = En(g, r.mode, v), v.return = r, r = v), n(r)) : a(r, m);
    }
    return function(r, m, g, v) {
      try {
        Kl = 0;
        var R = he(
          r,
          m,
          g,
          v
        );
        return rl = null, R;
      } catch (C) {
        if (C === dl || C === Ji) throw C;
        var le = ft(29, C, null, r.mode);
        return le.lanes = v, le.return = r, le;
      } finally {
      }
    };
  }
  var qa = Hm(!0), Nm = Hm(!1), na = !1;
  function kn(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function jn(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ca(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function fa(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (ue & 2) !== 0) {
      var i = l.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), l.pending = t, t = Gi(e), pm(e, null, a), t;
    }
    return Qi(e, l, t, a), Gi(e);
  }
  function Fl(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, zf(e, a);
    }
  }
  function qn(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var i = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var n = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? i = u = n : u = u.next = n, a = a.next;
        } while (a !== null);
        u === null ? i = u = t : u = u.next = t;
      } else i = u = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Yn = !1;
  function Wl() {
    if (Yn) {
      var e = ml;
      if (e !== null) throw e;
    }
  }
  function $l(e, t, a, l) {
    Yn = !1;
    var i = e.updateQueue;
    na = !1;
    var u = i.firstBaseUpdate, n = i.lastBaseUpdate, c = i.shared.pending;
    if (c !== null) {
      i.shared.pending = null;
      var f = c, o = f.next;
      f.next = null, n === null ? u = o : n.next = o, n = f;
      var y = e.alternate;
      y !== null && (y = y.updateQueue, c = y.lastBaseUpdate, c !== n && (c === null ? y.firstBaseUpdate = o : c.next = o, y.lastBaseUpdate = f));
    }
    if (u !== null) {
      var S = i.baseState;
      n = 0, y = o = f = null, c = u;
      do {
        var h = c.lane & -536870913, b = h !== c.lane;
        if (b ? (P & h) === h : (l & h) === h) {
          h !== 0 && h === fl && (Yn = !0), y !== null && (y = y.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var T = e, k = c;
            h = t;
            var he = a;
            switch (k.tag) {
              case 1:
                if (T = k.payload, typeof T == "function") {
                  S = T.call(he, S, h);
                  break e;
                }
                S = T;
                break e;
              case 3:
                T.flags = T.flags & -65537 | 128;
              case 0:
                if (T = k.payload, h = typeof T == "function" ? T.call(he, S, h) : T, h == null) break e;
                S = M({}, S, h);
                break e;
              case 2:
                na = !0;
            }
          }
          h = c.callback, h !== null && (e.flags |= 64, b && (e.flags |= 8192), b = i.callbacks, b === null ? i.callbacks = [h] : b.push(h));
        } else
          b = {
            lane: h,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, y === null ? (o = y = b, f = S) : y = y.next = b, n |= h;
        if (c = c.next, c === null) {
          if (c = i.shared.pending, c === null)
            break;
          b = c, c = b.next, b.next = null, i.lastBaseUpdate = b, i.shared.pending = null;
        }
      } while (!0);
      y === null && (f = S), i.baseState = f, i.firstBaseUpdate = o, i.lastBaseUpdate = y, u === null && (i.shared.lanes = 0), ga |= n, e.lanes = n, e.memoizedState = S;
    }
  }
  function Rm(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function xm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Rm(a[e], t);
  }
  var sl = d(null), Ii = d(0);
  function km(e, t) {
    e = Wt, D(Ii, e), D(sl, t), Wt = e | t.baseLanes;
  }
  function Qn() {
    D(Ii, Wt), D(sl, sl.current);
  }
  function Gn() {
    Wt = Ii.current, _(sl), _(Ii);
  }
  var mt = d(null), At = null;
  function ma(e) {
    var t = e.alternate;
    D(ze, ze.current & 1), D(mt, e), At === null && (t === null || sl.current !== null || t.memoizedState !== null) && (At = e);
  }
  function Xn(e) {
    D(ze, ze.current), D(mt, e), At === null && (At = e);
  }
  function jm(e) {
    e.tag === 22 ? (D(ze, ze.current), D(mt, e), At === null && (At = e)) : da();
  }
  function da() {
    D(ze, ze.current), D(mt, mt.current);
  }
  function dt(e) {
    _(mt), At === e && (At = null), _(ze);
  }
  var ze = d(0);
  function Pi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Fc(a) || Wc(a)))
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
  var Gt = 0, G = null, ge = null, Me = null, eu = !1, gl = !1, Ya = !1, tu = 0, Il = 0, ol = null, Jg = 0;
  function _e() {
    throw Error(s(321));
  }
  function Zn(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!ct(e[a], t[a])) return !1;
    return !0;
  }
  function Vn(e, t, a, l, i, u) {
    return Gt = u, G = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, p.H = e === null || e.memoizedState === null ? wd : nc, Ya = !1, u = a(l, i), Ya = !1, gl && (u = Ym(
      t,
      a,
      l,
      i
    )), qm(e), u;
  }
  function qm(e) {
    p.H = ti;
    var t = ge !== null && ge.next !== null;
    if (Gt = 0, Me = ge = G = null, eu = !1, Il = 0, ol = null, t) throw Error(s(300));
    e === null || Oe || (e = e.dependencies, e !== null && Vi(e) && (Oe = !0));
  }
  function Ym(e, t, a, l) {
    G = e;
    var i = 0;
    do {
      if (gl && (ol = null), Il = 0, gl = !1, 25 <= i) throw Error(s(301));
      if (i += 1, Me = ge = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      p.H = _d, u = t(a, l);
    } while (gl);
    return u;
  }
  function Fg() {
    var e = p.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Pl(t) : t, e = e.useState()[0], (ge !== null ? ge.memoizedState : null) !== e && (G.flags |= 1024), t;
  }
  function Ln() {
    var e = tu !== 0;
    return tu = 0, e;
  }
  function Kn(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Jn(e) {
    if (eu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      eu = !1;
    }
    Gt = 0, Me = ge = G = null, gl = !1, Il = tu = 0, ol = null;
  }
  function Ve() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Me === null ? G.memoizedState = Me = e : Me = Me.next = e, Me;
  }
  function De() {
    if (ge === null) {
      var e = G.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ge.next;
    var t = Me === null ? G.memoizedState : Me.next;
    if (t !== null)
      Me = t, ge = e;
    else {
      if (e === null)
        throw G.alternate === null ? Error(s(467)) : Error(s(310));
      ge = e, e = {
        memoizedState: ge.memoizedState,
        baseState: ge.baseState,
        baseQueue: ge.baseQueue,
        queue: ge.queue,
        next: null
      }, Me === null ? G.memoizedState = Me = e : Me = Me.next = e;
    }
    return Me;
  }
  function au() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Pl(e) {
    var t = Il;
    return Il += 1, ol === null && (ol = []), e = Cm(ol, e, t), t = G, (Me === null ? t.memoizedState : Me.next) === null && (t = t.alternate, p.H = t === null || t.memoizedState === null ? wd : nc), e;
  }
  function lu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Pl(e);
      if (e.$$typeof === Y) return Ye(e);
    }
    throw Error(s(438, String(e)));
  }
  function Fn(e) {
    var t = null, a = G.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = G.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = au(), G.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = at;
    return t.index++, a;
  }
  function Xt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function iu(e) {
    var t = De();
    return Wn(t, ge, e);
  }
  function Wn(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = a;
    var i = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (i !== null) {
        var n = i.next;
        i.next = u.next, u.next = n;
      }
      t.baseQueue = i = u, l.pending = null;
    }
    if (u = e.baseState, i === null) e.memoizedState = u;
    else {
      t = i.next;
      var c = n = null, f = null, o = t, y = !1;
      do {
        var S = o.lane & -536870913;
        if (S !== o.lane ? (P & S) === S : (Gt & S) === S) {
          var h = o.revertLane;
          if (h === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: o.action,
              hasEagerState: o.hasEagerState,
              eagerState: o.eagerState,
              next: null
            }), S === fl && (y = !0);
          else if ((Gt & h) === h) {
            o = o.next, h === fl && (y = !0);
            continue;
          } else
            S = {
              lane: 0,
              revertLane: o.revertLane,
              gesture: null,
              action: o.action,
              hasEagerState: o.hasEagerState,
              eagerState: o.eagerState,
              next: null
            }, f === null ? (c = f = S, n = u) : f = f.next = S, G.lanes |= h, ga |= h;
          S = o.action, Ya && a(u, S), u = o.hasEagerState ? o.eagerState : a(u, S);
        } else
          h = {
            lane: S,
            revertLane: o.revertLane,
            gesture: o.gesture,
            action: o.action,
            hasEagerState: o.hasEagerState,
            eagerState: o.eagerState,
            next: null
          }, f === null ? (c = f = h, n = u) : f = f.next = h, G.lanes |= S, ga |= S;
        o = o.next;
      } while (o !== null && o !== t);
      if (f === null ? n = u : f.next = c, !ct(u, e.memoizedState) && (Oe = !0, y && (a = ml, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = n, e.baseQueue = f, l.lastRenderedState = u;
    }
    return i === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function $n(e) {
    var t = De(), a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, i = a.pending, u = t.memoizedState;
    if (i !== null) {
      a.pending = null;
      var n = i = i.next;
      do
        u = e(u, n.action), n = n.next;
      while (n !== i);
      ct(u, t.memoizedState) || (Oe = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function Qm(e, t, a) {
    var l = G, i = De(), u = te;
    if (u) {
      if (a === void 0) throw Error(s(407));
      a = a();
    } else a = t();
    var n = !ct(
      (ge || i).memoizedState,
      a
    );
    if (n && (i.memoizedState = a, Oe = !0), i = i.queue, ec(Zm.bind(null, l, i, e), [
      e
    ]), i.getSnapshot !== t || n || Me !== null && Me.memoizedState.tag & 1) {
      if (l.flags |= 2048, hl(
        9,
        { destroy: void 0 },
        Xm.bind(
          null,
          l,
          i,
          a,
          t
        ),
        null
      ), be === null) throw Error(s(349));
      u || (Gt & 127) !== 0 || Gm(l, t, a);
    }
    return a;
  }
  function Gm(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = G.updateQueue, t === null ? (t = au(), G.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Xm(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Vm(t) && Lm(e);
  }
  function Zm(e, t, a) {
    return a(function() {
      Vm(t) && Lm(e);
    });
  }
  function Vm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !ct(e, a);
    } catch {
      return !0;
    }
  }
  function Lm(e) {
    var t = Ba(e, 2);
    t !== null && et(t, e, 2);
  }
  function In(e) {
    var t = Ve();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Ya) {
        Pt(!0);
        try {
          a();
        } finally {
          Pt(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Xt,
      lastRenderedState: e
    }, t;
  }
  function Km(e, t, a, l) {
    return e.baseState = a, Wn(
      e,
      ge,
      typeof l == "function" ? l : Xt
    );
  }
  function Wg(e, t, a, l, i) {
    if (cu(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(n) {
          u.listeners.push(n);
        }
      };
      p.T !== null ? a(!0) : u.isTransition = !1, l(u), a = t.pending, a === null ? (u.next = t.pending = u, Jm(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function Jm(e, t) {
    var a = t.action, l = t.payload, i = e.state;
    if (t.isTransition) {
      var u = p.T, n = {};
      p.T = n;
      try {
        var c = a(i, l), f = p.S;
        f !== null && f(n, c), Fm(e, t, c);
      } catch (o) {
        Pn(e, t, o);
      } finally {
        u !== null && n.types !== null && (u.types = n.types), p.T = u;
      }
    } else
      try {
        u = a(i, l), Fm(e, t, u);
      } catch (o) {
        Pn(e, t, o);
      }
  }
  function Fm(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Wm(e, t, l);
      },
      function(l) {
        return Pn(e, t, l);
      }
    ) : Wm(e, t, a);
  }
  function Wm(e, t, a) {
    t.status = "fulfilled", t.value = a, $m(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Jm(e, a)));
  }
  function Pn(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, $m(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function $m(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Im(e, t) {
    return t;
  }
  function Pm(e, t) {
    if (te) {
      var a = be.formState;
      if (a !== null) {
        e: {
          var l = G;
          if (te) {
            if (pe) {
              t: {
                for (var i = pe, u = _t; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break t;
                  }
                  if (i = Et(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                pe = Et(
                  i.nextSibling
                ), l = i.data === "F!";
                break e;
              }
            }
            ia(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = Ve(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Im,
      lastRenderedState: t
    }, a.queue = l, a = yd.bind(
      null,
      G,
      l
    ), l.dispatch = a, l = In(!1), u = uc.bind(
      null,
      G,
      !1,
      l.queue
    ), l = Ve(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = i, a = Wg.bind(
      null,
      G,
      i,
      u,
      a
    ), i.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function ed(e) {
    var t = De();
    return td(t, ge, e);
  }
  function td(e, t, a) {
    if (t = Wn(
      e,
      t,
      Im
    )[0], e = iu(Xt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Pl(t);
      } catch (n) {
        throw n === dl ? Ji : n;
      }
    else l = t;
    t = De();
    var i = t.queue, u = i.dispatch;
    return a !== t.memoizedState && (G.flags |= 2048, hl(
      9,
      { destroy: void 0 },
      $g.bind(null, i, a),
      null
    )), [l, u, e];
  }
  function $g(e, t) {
    e.action = t;
  }
  function ad(e) {
    var t = De(), a = ge;
    if (a !== null)
      return td(t, a, e);
    De(), t = t.memoizedState, a = De();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function hl(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = G.updateQueue, t === null && (t = au(), G.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function ld() {
    return De().memoizedState;
  }
  function uu(e, t, a, l) {
    var i = Ve();
    G.flags |= e, i.memoizedState = hl(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function nu(e, t, a, l) {
    var i = De();
    l = l === void 0 ? null : l;
    var u = i.memoizedState.inst;
    ge !== null && l !== null && Zn(l, ge.memoizedState.deps) ? i.memoizedState = hl(t, u, a, l) : (G.flags |= e, i.memoizedState = hl(
      1 | t,
      u,
      a,
      l
    ));
  }
  function id(e, t) {
    uu(8390656, 8, e, t);
  }
  function ec(e, t) {
    nu(2048, 8, e, t);
  }
  function Ig(e) {
    G.flags |= 4;
    var t = G.updateQueue;
    if (t === null)
      t = au(), G.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function ud(e) {
    var t = De().memoizedState;
    return Ig({ ref: t, nextImpl: e }), function() {
      if ((ue & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function nd(e, t) {
    return nu(4, 2, e, t);
  }
  function cd(e, t) {
    return nu(4, 4, e, t);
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
  function md(e, t, a) {
    a = a != null ? a.concat([e]) : null, nu(4, 4, fd.bind(null, t, e), a);
  }
  function tc() {
  }
  function dd(e, t) {
    var a = De();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Zn(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function rd(e, t) {
    var a = De();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Zn(t, l[1]))
      return l[0];
    if (l = e(), Ya) {
      Pt(!0);
      try {
        e();
      } finally {
        Pt(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function ac(e, t, a) {
    return a === void 0 || (Gt & 1073741824) !== 0 && (P & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = sr(), G.lanes |= e, ga |= e, a);
  }
  function sd(e, t, a, l) {
    return ct(a, t) ? a : sl.current !== null ? (e = ac(e, a, l), ct(e, t) || (Oe = !0), e) : (Gt & 42) === 0 || (Gt & 1073741824) !== 0 && (P & 261930) === 0 ? (Oe = !0, e.memoizedState = a) : (e = sr(), G.lanes |= e, ga |= e, t);
  }
  function gd(e, t, a, l, i) {
    var u = E.p;
    E.p = u !== 0 && 8 > u ? u : 8;
    var n = p.T, c = {};
    p.T = c, uc(e, !1, t, a);
    try {
      var f = i(), o = p.S;
      if (o !== null && o(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var y = Kg(
          f,
          l
        );
        ei(
          e,
          t,
          y,
          gt(e)
        );
      } else
        ei(
          e,
          t,
          l,
          gt(e)
        );
    } catch (S) {
      ei(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: S },
        gt()
      );
    } finally {
      E.p = u, n !== null && c.types !== null && (n.types = c.types), p.T = n;
    }
  }
  function Pg() {
  }
  function lc(e, t, a, l) {
    if (e.tag !== 5) throw Error(s(476));
    var i = od(e).queue;
    gd(
      e,
      i,
      t,
      N,
      a === null ? Pg : function() {
        return hd(e), a(l);
      }
    );
  }
  function od(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: N,
      baseState: N,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xt,
        lastRenderedState: N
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
        lastRenderedReducer: Xt,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function hd(e) {
    var t = od(e);
    t.next === null && (t = e.alternate.memoizedState), ei(
      e,
      t.next.queue,
      {},
      gt()
    );
  }
  function ic() {
    return Ye(pi);
  }
  function bd() {
    return De().memoizedState;
  }
  function pd() {
    return De().memoizedState;
  }
  function e0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = gt();
          e = ca(a);
          var l = fa(t, e, a);
          l !== null && (et(l, t, a), Fl(l, t, a)), t = { cache: Hn() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function t0(e, t, a) {
    var l = gt();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, cu(e) ? vd(t, a) : (a = _n(e, t, a, l), a !== null && (et(a, e, l), Sd(a, t, l)));
  }
  function yd(e, t, a) {
    var l = gt();
    ei(e, t, a, l);
  }
  function ei(e, t, a, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (cu(e)) vd(t, i);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var n = t.lastRenderedState, c = u(n, a);
          if (i.hasEagerState = !0, i.eagerState = c, ct(c, n))
            return Qi(e, t, i, 0), be === null && Yi(), !1;
        } catch {
        } finally {
        }
      if (a = _n(e, t, i, l), a !== null)
        return et(a, e, l), Sd(a, t, l), !0;
    }
    return !1;
  }
  function uc(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: kc(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, cu(e)) {
      if (t) throw Error(s(479));
    } else
      t = _n(
        e,
        a,
        l,
        2
      ), t !== null && et(t, e, 2);
  }
  function cu(e) {
    var t = e.alternate;
    return e === G || t !== null && t === G;
  }
  function vd(e, t) {
    gl = eu = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Sd(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, zf(e, a);
    }
  }
  var ti = {
    readContext: Ye,
    use: lu,
    useCallback: _e,
    useContext: _e,
    useEffect: _e,
    useImperativeHandle: _e,
    useLayoutEffect: _e,
    useInsertionEffect: _e,
    useMemo: _e,
    useReducer: _e,
    useRef: _e,
    useState: _e,
    useDebugValue: _e,
    useDeferredValue: _e,
    useTransition: _e,
    useSyncExternalStore: _e,
    useId: _e,
    useHostTransitionStatus: _e,
    useFormState: _e,
    useActionState: _e,
    useOptimistic: _e,
    useMemoCache: _e,
    useCacheRefresh: _e
  };
  ti.useEffectEvent = _e;
  var wd = {
    readContext: Ye,
    use: lu,
    useCallback: function(e, t) {
      return Ve().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ye,
    useEffect: id,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, uu(
        4194308,
        4,
        fd.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return uu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      uu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ve();
      t = t === void 0 ? null : t;
      var l = e();
      if (Ya) {
        Pt(!0);
        try {
          e();
        } finally {
          Pt(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Ve();
      if (a !== void 0) {
        var i = a(t);
        if (Ya) {
          Pt(!0);
          try {
            a(t);
          } finally {
            Pt(!1);
          }
        }
      } else i = t;
      return l.memoizedState = l.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, l.queue = e, e = e.dispatch = t0.bind(
        null,
        G,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ve();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = In(e);
      var t = e.queue, a = yd.bind(null, G, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: tc,
    useDeferredValue: function(e, t) {
      var a = Ve();
      return ac(a, e, t);
    },
    useTransition: function() {
      var e = In(!1);
      return e = gd.bind(
        null,
        G,
        e.queue,
        !0,
        !1
      ), Ve().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = G, i = Ve();
      if (te) {
        if (a === void 0)
          throw Error(s(407));
        a = a();
      } else {
        if (a = t(), be === null)
          throw Error(s(349));
        (P & 127) !== 0 || Gm(l, t, a);
      }
      i.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return i.queue = u, id(Zm.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, hl(
        9,
        { destroy: void 0 },
        Xm.bind(
          null,
          l,
          u,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Ve(), t = be.identifierPrefix;
      if (te) {
        var a = Bt, l = Ct;
        a = (l & ~(1 << 32 - nt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = tu++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Jg++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: ic,
    useFormState: Pm,
    useActionState: Pm,
    useOptimistic: function(e) {
      var t = Ve();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = uc.bind(
        null,
        G,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Fn,
    useCacheRefresh: function() {
      return Ve().memoizedState = e0.bind(
        null,
        G
      );
    },
    useEffectEvent: function(e) {
      var t = Ve(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((ue & 2) !== 0)
          throw Error(s(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, nc = {
    readContext: Ye,
    use: lu,
    useCallback: dd,
    useContext: Ye,
    useEffect: ec,
    useImperativeHandle: md,
    useInsertionEffect: nd,
    useLayoutEffect: cd,
    useMemo: rd,
    useReducer: iu,
    useRef: ld,
    useState: function() {
      return iu(Xt);
    },
    useDebugValue: tc,
    useDeferredValue: function(e, t) {
      var a = De();
      return sd(
        a,
        ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = iu(Xt)[0], t = De().memoizedState;
      return [
        typeof e == "boolean" ? e : Pl(e),
        t
      ];
    },
    useSyncExternalStore: Qm,
    useId: bd,
    useHostTransitionStatus: ic,
    useFormState: ed,
    useActionState: ed,
    useOptimistic: function(e, t) {
      var a = De();
      return Km(a, ge, e, t);
    },
    useMemoCache: Fn,
    useCacheRefresh: pd
  };
  nc.useEffectEvent = ud;
  var _d = {
    readContext: Ye,
    use: lu,
    useCallback: dd,
    useContext: Ye,
    useEffect: ec,
    useImperativeHandle: md,
    useInsertionEffect: nd,
    useLayoutEffect: cd,
    useMemo: rd,
    useReducer: $n,
    useRef: ld,
    useState: function() {
      return $n(Xt);
    },
    useDebugValue: tc,
    useDeferredValue: function(e, t) {
      var a = De();
      return ge === null ? ac(a, e, t) : sd(
        a,
        ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = $n(Xt)[0], t = De().memoizedState;
      return [
        typeof e == "boolean" ? e : Pl(e),
        t
      ];
    },
    useSyncExternalStore: Qm,
    useId: bd,
    useHostTransitionStatus: ic,
    useFormState: ad,
    useActionState: ad,
    useOptimistic: function(e, t) {
      var a = De();
      return ge !== null ? Km(a, ge, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Fn,
    useCacheRefresh: pd
  };
  _d.useEffectEvent = ud;
  function cc(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : M({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var fc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = gt(), i = ca(l);
      i.payload = t, a != null && (i.callback = a), t = fa(e, i, l), t !== null && (et(t, e, l), Fl(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = gt(), i = ca(l);
      i.tag = 1, i.payload = t, a != null && (i.callback = a), t = fa(e, i, l), t !== null && (et(t, e, l), Fl(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = gt(), l = ca(a);
      l.tag = 2, t != null && (l.callback = t), t = fa(e, l, a), t !== null && (et(t, e, a), Fl(t, e, a));
    }
  };
  function Ad(e, t, a, l, i, u, n) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, n) : t.prototype && t.prototype.isPureReactComponent ? !Ql(a, l) || !Ql(i, u) : !0;
  }
  function Ed(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && fc.enqueueReplaceState(t, t.state, null);
  }
  function Qa(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = M({}, a));
      for (var i in e)
        a[i] === void 0 && (a[i] = e[i]);
    }
    return a;
  }
  function zd(e) {
    qi(e);
  }
  function Dd(e) {
    console.error(e);
  }
  function Td(e) {
    qi(e);
  }
  function fu(e, t) {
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
  function mc(e, t, a) {
    return a = ca(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      fu(e, t);
    }, a;
  }
  function Od(e) {
    return e = ca(e), e.tag = 3, e;
  }
  function Cd(e, t, a, l) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = l.value;
      e.payload = function() {
        return i(u);
      }, e.callback = function() {
        Md(t, a, l);
      };
    }
    var n = a.stateNode;
    n !== null && typeof n.componentDidCatch == "function" && (e.callback = function() {
      Md(t, a, l), typeof i != "function" && (oa === null ? oa = /* @__PURE__ */ new Set([this]) : oa.add(this));
      var c = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function a0(e, t, a, l, i) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && cl(
        t,
        a,
        i,
        !0
      ), a = mt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return At === null ? Su() : a.alternate === null && Ae === 0 && (Ae = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, l === Fi ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Nc(e, l, i)), !1;
          case 22:
            return a.flags |= 65536, l === Fi ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Nc(e, l, i)), !1;
        }
        throw Error(s(435, a.tag));
      }
      return Nc(e, l, i), Su(), !1;
    }
    if (te)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, l !== Mn && (e = Error(s(422), { cause: l }), Zl(vt(e, a)))) : (l !== Mn && (t = Error(s(423), {
        cause: l
      }), Zl(
        vt(t, a)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, l = vt(l, a), i = mc(
        e.stateNode,
        l,
        i
      ), qn(e, i), Ae !== 4 && (Ae = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = vt(u, a), mi === null ? mi = [u] : mi.push(u), Ae !== 4 && (Ae = 2), t === null) return !0;
    l = vt(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = i & -i, a.lanes |= e, e = mc(a.stateNode, l, e), qn(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (oa === null || !oa.has(u))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = Od(i), Cd(
              i,
              e,
              a,
              l
            ), qn(a, i), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var dc = Error(s(461)), Oe = !1;
  function Qe(e, t, a, l) {
    t.child = e === null ? Nm(t, null, a, l) : qa(
      t,
      e.child,
      a,
      l
    );
  }
  function Bd(e, t, a, l, i) {
    a = a.render;
    var u = t.ref;
    if ("ref" in l) {
      var n = {};
      for (var c in l)
        c !== "ref" && (n[c] = l[c]);
    } else n = l;
    return Ra(t), l = Vn(
      e,
      t,
      a,
      n,
      u,
      i
    ), c = Ln(), e !== null && !Oe ? (Kn(e, t, i), Zt(e, t, i)) : (te && c && Dn(t), t.flags |= 1, Qe(e, t, l, i), t.child);
  }
  function Ud(e, t, a, l, i) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !An(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, Hd(
        e,
        t,
        u,
        l,
        i
      )) : (e = Xi(
        a.type,
        null,
        l,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !yc(e, i)) {
      var n = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ql, a(n, l) && e.ref === t.ref)
        return Zt(e, t, i);
    }
    return t.flags |= 1, e = jt(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Hd(e, t, a, l, i) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Ql(u, l) && e.ref === t.ref)
        if (Oe = !1, t.pendingProps = l = u, yc(e, i))
          (e.flags & 131072) !== 0 && (Oe = !0);
        else
          return t.lanes = e.lanes, Zt(e, t, i);
    }
    return rc(
      e,
      t,
      a,
      l,
      i
    );
  }
  function Nd(e, t, a, l) {
    var i = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, i = 0; l !== null; )
            i = i | l.lanes | l.childLanes, l = l.sibling;
          l = i & ~u;
        } else l = 0, t.child = null;
        return Rd(
          e,
          t,
          u,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ki(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? km(t, u) : Qn(), jm(t);
      else
        return l = t.lanes = 536870912, Rd(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Ki(t, u.cachePool), km(t, u), da(), t.memoizedState = null) : (e !== null && Ki(t, null), Qn(), da());
    return Qe(e, t, i, a), t.child;
  }
  function ai(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Rd(e, t, a, l, i) {
    var u = Rn();
    return u = u === null ? null : { parent: Te._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Ki(t, null), Qn(), jm(t), e !== null && cl(e, t, l, !0), t.childLanes = i, null;
  }
  function mu(e, t) {
    return t = ru(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function xd(e, t, a) {
    return qa(t, e.child, null, a), e = mu(t, t.pendingProps), e.flags |= 2, dt(t), t.memoizedState = null, e;
  }
  function l0(e, t, a) {
    var l = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (te) {
        if (l.mode === "hidden")
          return e = mu(t, l), t.lanes = 536870912, ai(null, e);
        if (Xn(t), (e = pe) ? (e = Jr(
          e,
          _t
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: aa !== null ? { id: Ct, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = vm(e), a.return = t, t.child = a, qe = t, pe = null)) : e = null, e === null) throw ia(t);
        return t.lanes = 536870912, null;
      }
      return mu(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var n = u.dehydrated;
      if (Xn(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = xd(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (Oe || cl(e, t, a, !1), i = (a & e.childLanes) !== 0, Oe || i) {
        if (l = be, l !== null && (n = Df(l, a), n !== 0 && n !== u.retryLane))
          throw u.retryLane = n, Ba(e, n), et(l, e, n), dc;
        Su(), t = xd(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, pe = Et(n.nextSibling), qe = t, te = !0, la = null, _t = !1, e !== null && _m(t, e), t = mu(t, l), t.flags |= 4096;
      return t;
    }
    return e = jt(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function du(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(s(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function rc(e, t, a, l, i) {
    return Ra(t), a = Vn(
      e,
      t,
      a,
      l,
      void 0,
      i
    ), l = Ln(), e !== null && !Oe ? (Kn(e, t, i), Zt(e, t, i)) : (te && l && Dn(t), t.flags |= 1, Qe(e, t, a, i), t.child);
  }
  function kd(e, t, a, l, i, u) {
    return Ra(t), t.updateQueue = null, a = Ym(
      t,
      l,
      a,
      i
    ), qm(e), l = Ln(), e !== null && !Oe ? (Kn(e, t, u), Zt(e, t, u)) : (te && l && Dn(t), t.flags |= 1, Qe(e, t, a, u), t.child);
  }
  function jd(e, t, a, l, i) {
    if (Ra(t), t.stateNode === null) {
      var u = ll, n = a.contextType;
      typeof n == "object" && n !== null && (u = Ye(n)), u = new a(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = fc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, kn(t), n = a.contextType, u.context = typeof n == "object" && n !== null ? Ye(n) : ll, u.state = t.memoizedState, n = a.getDerivedStateFromProps, typeof n == "function" && (cc(
        t,
        a,
        n,
        l
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (n = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), n !== u.state && fc.enqueueReplaceState(u, u.state, null), $l(t, l, u, i), Wl(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, f = Qa(a, c);
      u.props = f;
      var o = u.context, y = a.contextType;
      n = ll, typeof y == "object" && y !== null && (n = Ye(y));
      var S = a.getDerivedStateFromProps;
      y = typeof S == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, y || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || o !== n) && Ed(
        t,
        u,
        l,
        n
      ), na = !1;
      var h = t.memoizedState;
      u.state = h, $l(t, l, u, i), Wl(), o = t.memoizedState, c || h !== o || na ? (typeof S == "function" && (cc(
        t,
        a,
        S,
        l
      ), o = t.memoizedState), (f = na || Ad(
        t,
        a,
        f,
        l,
        h,
        o,
        n
      )) ? (y || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = o), u.props = l, u.state = o, u.context = n, l = f) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, jn(e, t), n = t.memoizedProps, y = Qa(a, n), u.props = y, S = t.pendingProps, h = u.context, o = a.contextType, f = ll, typeof o == "object" && o !== null && (f = Ye(o)), c = a.getDerivedStateFromProps, (o = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (n !== S || h !== f) && Ed(
        t,
        u,
        l,
        f
      ), na = !1, h = t.memoizedState, u.state = h, $l(t, l, u, i), Wl();
      var b = t.memoizedState;
      n !== S || h !== b || na || e !== null && e.dependencies !== null && Vi(e.dependencies) ? (typeof c == "function" && (cc(
        t,
        a,
        c,
        l
      ), b = t.memoizedState), (y = na || Ad(
        t,
        a,
        y,
        l,
        h,
        b,
        f
      ) || e !== null && e.dependencies !== null && Vi(e.dependencies)) ? (o || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, b, f), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        b,
        f
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || n === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || n === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = b), u.props = l, u.state = b, u.context = f, l = y) : (typeof u.componentDidUpdate != "function" || n === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || n === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, du(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = qa(
      t,
      e.child,
      null,
      i
    ), t.child = qa(
      t,
      null,
      a,
      i
    )) : Qe(e, t, a, i), t.memoizedState = u.state, e = t.child) : e = Zt(
      e,
      t,
      i
    ), e;
  }
  function qd(e, t, a, l) {
    return Ha(), t.flags |= 256, Qe(e, t, a, l), t.child;
  }
  var sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function gc(e) {
    return { baseLanes: e, cachePool: Mm() };
  }
  function oc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= st), e;
  }
  function Yd(e, t, a) {
    var l = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, n;
    if ((n = u) || (n = e !== null && e.memoizedState === null ? !1 : (ze.current & 2) !== 0), n && (i = !0, t.flags &= -129), n = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (te) {
        if (i ? ma(t) : da(), (e = pe) ? (e = Jr(
          e,
          _t
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: aa !== null ? { id: Ct, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = vm(e), a.return = t, t.child = a, qe = t, pe = null)) : e = null, e === null) throw ia(t);
        return Wc(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = l.children;
      return l = l.fallback, i ? (da(), i = t.mode, c = ru(
        { mode: "hidden", children: c },
        i
      ), l = Ua(
        l,
        i,
        a,
        null
      ), c.return = t, l.return = t, c.sibling = l, t.child = c, l = t.child, l.memoizedState = gc(a), l.childLanes = oc(
        e,
        n,
        a
      ), t.memoizedState = sc, ai(null, l)) : (ma(t), hc(t, c));
    }
    var f = e.memoizedState;
    if (f !== null && (c = f.dehydrated, c !== null)) {
      if (u)
        t.flags & 256 ? (ma(t), t.flags &= -257, t = bc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (da(), t.child = e.child, t.flags |= 128, t = null) : (da(), c = l.fallback, i = t.mode, l = ru(
          { mode: "visible", children: l.children },
          i
        ), c = Ua(
          c,
          i,
          a,
          null
        ), c.flags |= 2, l.return = t, c.return = t, l.sibling = c, t.child = l, qa(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = gc(a), l.childLanes = oc(
          e,
          n,
          a
        ), t.memoizedState = sc, t = ai(null, l));
      else if (ma(t), Wc(c)) {
        if (n = c.nextSibling && c.nextSibling.dataset, n) var o = n.dgst;
        n = o, l = Error(s(419)), l.stack = "", l.digest = n, Zl({ value: l, source: null, stack: null }), t = bc(
          e,
          t,
          a
        );
      } else if (Oe || cl(e, t, a, !1), n = (a & e.childLanes) !== 0, Oe || n) {
        if (n = be, n !== null && (l = Df(n, a), l !== 0 && l !== f.retryLane))
          throw f.retryLane = l, Ba(e, l), et(n, e, l), dc;
        Fc(c) || Su(), t = bc(
          e,
          t,
          a
        );
      } else
        Fc(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = f.treeContext, pe = Et(
          c.nextSibling
        ), qe = t, te = !0, la = null, _t = !1, e !== null && _m(t, e), t = hc(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (da(), c = l.fallback, i = t.mode, f = e.child, o = f.sibling, l = jt(f, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = f.subtreeFlags & 65011712, o !== null ? c = jt(
      o,
      c
    ) : (c = Ua(
      c,
      i,
      a,
      null
    ), c.flags |= 2), c.return = t, l.return = t, l.sibling = c, t.child = l, ai(null, l), l = t.child, c = e.child.memoizedState, c === null ? c = gc(a) : (i = c.cachePool, i !== null ? (f = Te._currentValue, i = i.parent !== f ? { parent: f, pool: f } : i) : i = Mm(), c = {
      baseLanes: c.baseLanes | a,
      cachePool: i
    }), l.memoizedState = c, l.childLanes = oc(
      e,
      n,
      a
    ), t.memoizedState = sc, ai(e.child, l)) : (ma(t), a = e.child, e = a.sibling, a = jt(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function hc(e, t) {
    return t = ru(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ru(e, t) {
    return e = ft(22, e, null, t), e.lanes = 0, e;
  }
  function bc(e, t, a) {
    return qa(t, e.child, null, a), e = hc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Qd(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Bn(e.return, t, a);
  }
  function pc(e, t, a, l, i, u) {
    var n = e.memoizedState;
    n === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: i,
      treeForkCount: u
    } : (n.isBackwards = t, n.rendering = null, n.renderingStartTime = 0, n.last = l, n.tail = a, n.tailMode = i, n.treeForkCount = u);
  }
  function Gd(e, t, a) {
    var l = t.pendingProps, i = l.revealOrder, u = l.tail;
    l = l.children;
    var n = ze.current, c = (n & 2) !== 0;
    if (c ? (n = n & 1 | 2, t.flags |= 128) : n &= 1, D(ze, n), Qe(e, t, l, a), l = te ? Xl : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Qd(e, a, t);
        else if (e.tag === 19)
          Qd(e, a, t);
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
          e = a.alternate, e !== null && Pi(e) === null && (i = a), a = a.sibling;
        a = i, a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null), pc(
          t,
          !1,
          i,
          a,
          u,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Pi(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        pc(
          t,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "together":
        pc(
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
  function Zt(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), ga |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (cl(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, a = jt(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = jt(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function yc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Vi(e)));
  }
  function i0(e, t, a) {
    switch (t.tag) {
      case 3:
        Ze(t, t.stateNode.containerInfo), ua(t, Te, e.memoizedState.cache), Ha();
        break;
      case 27:
      case 5:
        Ml(t);
        break;
      case 4:
        Ze(t, t.stateNode.containerInfo);
        break;
      case 10:
        ua(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Xn(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (ma(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Yd(e, t, a) : (ma(t), e = Zt(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        ma(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (cl(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), i) {
          if (l)
            return Gd(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), D(ze, ze.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Nd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ua(t, Te, e.memoizedState.cache);
    }
    return Zt(e, t, a);
  }
  function Xd(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Oe = !0;
      else {
        if (!yc(e, a) && (t.flags & 128) === 0)
          return Oe = !1, i0(
            e,
            t,
            a
          );
        Oe = (e.flags & 131072) !== 0;
      }
    else
      Oe = !1, te && (t.flags & 1048576) !== 0 && wm(t, Xl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = ka(t.elementType), t.type = e, typeof e == "function")
            An(e) ? (l = Qa(e, l), t.tag = 1, t = jd(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = rc(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === I) {
                t.tag = 11, t = Bd(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (i === x) {
                t.tag = 14, t = Ud(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = ht(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return rc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, i = Qa(
          l,
          t.pendingProps
        ), jd(
          e,
          t,
          l,
          i,
          a
        );
      case 3:
        e: {
          if (Ze(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          i = u.element, jn(e, t), $l(t, l, null, a);
          var n = t.memoizedState;
          if (l = n.cache, ua(t, Te, l), l !== u.cache && Un(
            t,
            [Te],
            a,
            !0
          ), Wl(), l = n.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: n.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = qd(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== i) {
              i = vt(
                Error(s(424)),
                t
              ), Zl(i), t = qd(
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
              for (pe = Et(e.firstChild), qe = t, te = !0, la = null, _t = !0, a = Nm(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (Ha(), l === i) {
              t = Zt(
                e,
                t,
                a
              );
              break e;
            }
            Qe(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return du(e, t), e === null ? (a = es(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : te || (a = t.type, e = t.pendingProps, l = Tu(
          J.current
        ).createElement(a), l[je] = t, l[Je] = e, Ge(l, a, e), Re(l), t.stateNode = l) : t.memoizedState = es(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ml(t), e === null && te && (l = t.stateNode = $r(
          t.type,
          t.pendingProps,
          J.current
        ), qe = t, _t = !0, i = pe, ya(t.type) ? ($c = i, pe = Et(l.firstChild)) : pe = i), Qe(
          e,
          t,
          t.pendingProps.children,
          a
        ), du(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && te && ((i = l = pe) && (l = N0(
          l,
          t.type,
          t.pendingProps,
          _t
        ), l !== null ? (t.stateNode = l, qe = t, pe = Et(l.firstChild), _t = !1, i = !0) : i = !1), i || ia(t)), Ml(t), i = t.type, u = t.pendingProps, n = e !== null ? e.memoizedProps : null, l = u.children, Lc(i, u) ? l = null : n !== null && Lc(i, n) && (t.flags |= 32), t.memoizedState !== null && (i = Vn(
          e,
          t,
          Fg,
          null,
          null,
          a
        ), pi._currentValue = i), du(e, t), Qe(e, t, l, a), t.child;
      case 6:
        return e === null && te && ((e = a = pe) && (a = R0(
          a,
          t.pendingProps,
          _t
        ), a !== null ? (t.stateNode = a, qe = t, pe = null, e = !0) : e = !1), e || ia(t)), null;
      case 13:
        return Yd(e, t, a);
      case 4:
        return Ze(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = qa(
          t,
          null,
          l,
          a
        ) : Qe(e, t, l, a), t.child;
      case 11:
        return Bd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return Qe(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return Qe(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Qe(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, ua(t, t.type, l.value), Qe(e, t, l.children, a), t.child;
      case 9:
        return i = t.type._context, l = t.pendingProps.children, Ra(t), i = Ye(i), l = l(i), t.flags |= 1, Qe(e, t, l, a), t.child;
      case 14:
        return Ud(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Hd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Gd(e, t, a);
      case 31:
        return l0(e, t, a);
      case 22:
        return Nd(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Ra(t), l = Ye(Te), e === null ? (i = Rn(), i === null && (i = be, u = Hn(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= a), i = u), t.memoizedState = { parent: l, cache: i }, kn(t), ua(t, Te, i)) : ((e.lanes & a) !== 0 && (jn(e, t), $l(t, null, null, a), Wl()), i = e.memoizedState, u = t.memoizedState, i.parent !== l ? (i = { parent: l, cache: l }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ua(t, Te, l)) : (l = u.cache, ua(t, Te, l), l !== i.cache && Un(
          t,
          [Te],
          a,
          !0
        ))), Qe(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function Vt(e) {
    e.flags |= 4;
  }
  function vc(e, t, a, l, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (br()) e.flags |= 8192;
        else
          throw ja = Fi, xn;
    } else e.flags &= -16777217;
  }
  function Zd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !us(t))
      if (br()) e.flags |= 8192;
      else
        throw ja = Fi, xn;
  }
  function su(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Af() : 536870912, e.lanes |= t, vl |= t);
  }
  function li(e, t) {
    if (!te)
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
  function ye(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags & 65011712, l |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function u0(e, t, a) {
    var l = t.pendingProps;
    switch (Tn(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ye(t), null;
      case 1:
        return ye(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Qt(Te), Ee(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (nl(t) ? Vt(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, On())), ye(t), null;
      case 26:
        var i = t.type, u = t.memoizedState;
        return e === null ? (Vt(t), u !== null ? (ye(t), Zd(t, u)) : (ye(t), vc(
          t,
          i,
          null,
          l,
          a
        ))) : u ? u !== e.memoizedState ? (Vt(t), ye(t), Zd(t, u)) : (ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Vt(t), ye(t), vc(
          t,
          i,
          e,
          l,
          a
        )), null;
      case 27:
        if (Ai(t), a = J.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Vt(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return ye(t), null;
          }
          e = O.current, nl(t) ? Am(t) : (e = $r(i, l, a), t.stateNode = e, Vt(t));
        }
        return ye(t), null;
      case 5:
        if (Ai(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Vt(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return ye(t), null;
          }
          if (u = O.current, nl(t))
            Am(t);
          else {
            var n = Tu(
              J.current
            );
            switch (u) {
              case 1:
                u = n.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                u = n.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    u = n.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    u = n.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    u = n.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? n.createElement("select", {
                      is: l.is
                    }) : n.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? n.createElement(i, { is: l.is }) : n.createElement(i);
                }
            }
            u[je] = t, u[Je] = l;
            e: for (n = t.child; n !== null; ) {
              if (n.tag === 5 || n.tag === 6)
                u.appendChild(n.stateNode);
              else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                n.child.return = n, n = n.child;
                continue;
              }
              if (n === t) break e;
              for (; n.sibling === null; ) {
                if (n.return === null || n.return === t)
                  break e;
                n = n.return;
              }
              n.sibling.return = n.return, n = n.sibling;
            }
            t.stateNode = u;
            e: switch (Ge(u, i, l), i) {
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
            l && Vt(t);
          }
        }
        return ye(t), vc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Vt(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = J.current, nl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, i = qe, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps;
              }
            e[je] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Yr(e.nodeValue, a)), e || ia(t, !0);
          } else
            e = Tu(e).createTextNode(
              l
            ), e[je] = t, t.stateNode = e;
        }
        return ye(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = nl(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[je] = t;
            } else
              Ha(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ye(t), e = !1;
          } else
            a = On(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return ye(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = nl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[je] = t;
            } else
              Ha(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ye(t), i = !1;
          } else
            i = On(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
        }
        return dt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== i && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), su(t, t.updateQueue), ye(t), null);
      case 4:
        return Ee(), e === null && Qc(t.stateNode.containerInfo), ye(t), null;
      case 10:
        return Qt(t.type), ye(t), null;
      case 19:
        if (_(ze), l = t.memoizedState, l === null) return ye(t), null;
        if (i = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (i) li(l, !1);
          else {
            if (Ae !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Pi(e), u !== null) {
                  for (t.flags |= 128, li(l, !1), e = u.updateQueue, t.updateQueue = e, su(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    ym(a, e), a = a.sibling;
                  return D(
                    ze,
                    ze.current & 1 | 2
                  ), te && qt(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && it() > pu && (t.flags |= 128, i = !0, li(l, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = Pi(u), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, su(t, e), li(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !te)
                return ye(t), null;
            } else
              2 * it() - l.renderingStartTime > pu && a !== 536870912 && (t.flags |= 128, i = !0, li(l, !1), t.lanes = 4194304);
          l.isBackwards ? (u.sibling = t.child, t.child = u) : (e = l.last, e !== null ? e.sibling = u : t.child = u, l.last = u);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = it(), e.sibling = null, a = ze.current, D(
          ze,
          i ? a & 1 | 2 : a & 1
        ), te && qt(t, l.treeForkCount), e) : (ye(t), null);
      case 22:
      case 23:
        return dt(t), Gn(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ye(t), a = t.updateQueue, a !== null && su(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && _(xa), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qt(Te), ye(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function n0(e, t) {
    switch (Tn(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qt(Te), Ee(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ai(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dt(t), t.alternate === null)
            throw Error(s(340));
          Ha();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (dt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          Ha();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return _(ze), null;
      case 4:
        return Ee(), null;
      case 10:
        return Qt(t.type), null;
      case 22:
      case 23:
        return dt(t), Gn(), e !== null && _(xa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qt(Te), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vd(e, t) {
    switch (Tn(t), t.tag) {
      case 3:
        Qt(Te), Ee();
        break;
      case 26:
      case 27:
      case 5:
        Ai(t);
        break;
      case 4:
        Ee();
        break;
      case 31:
        t.memoizedState !== null && dt(t);
        break;
      case 13:
        dt(t);
        break;
      case 19:
        _(ze);
        break;
      case 10:
        Qt(t.type);
        break;
      case 22:
      case 23:
        dt(t), Gn(), e !== null && _(xa);
        break;
      case 24:
        Qt(Te);
    }
  }
  function ii(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var u = a.create, n = a.inst;
            l = u(), n.destroy = l;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (c) {
      de(t, t.return, c);
    }
  }
  function ra(e, t, a) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var n = l.inst, c = n.destroy;
            if (c !== void 0) {
              n.destroy = void 0, i = t;
              var f = a, o = c;
              try {
                o();
              } catch (y) {
                de(
                  i,
                  f,
                  y
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (y) {
      de(t, t.return, y);
    }
  }
  function Ld(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        xm(t, a);
      } catch (l) {
        de(e, e.return, l);
      }
    }
  }
  function Kd(e, t, a) {
    a.props = Qa(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      de(e, t, l);
    }
  }
  function ui(e, t) {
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
      de(e, t, i);
    }
  }
  function Ut(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (i) {
          de(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          de(e, t, i);
        }
      else a.current = null;
  }
  function Jd(e) {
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
      de(e, e.return, i);
    }
  }
  function Sc(e, t, a) {
    try {
      var l = e.stateNode;
      M0(l, e.type, a, t), l[Je] = t;
    } catch (i) {
      de(e, e.return, i);
    }
  }
  function Fd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ya(e.type) || e.tag === 4;
  }
  function wc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Fd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ya(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function _c(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = xt));
    else if (l !== 4 && (l === 27 && ya(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (_c(e, t, a), e = e.sibling; e !== null; )
        _c(e, t, a), e = e.sibling;
  }
  function gu(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && ya(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (gu(e, t, a), e = e.sibling; e !== null; )
        gu(e, t, a), e = e.sibling;
  }
  function Wd(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      Ge(t, l, a), t[je] = e, t[Je] = a;
    } catch (u) {
      de(e, e.return, u);
    }
  }
  var Lt = !1, Ce = !1, Ac = !1, $d = typeof WeakSet == "function" ? WeakSet : Set, xe = null;
  function c0(e, t) {
    if (e = e.containerInfo, Zc = Nu, e = mm(e), bn(e)) {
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
            var i = l.anchorOffset, u = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, u.nodeType;
            } catch {
              a = null;
              break e;
            }
            var n = 0, c = -1, f = -1, o = 0, y = 0, S = e, h = null;
            t: for (; ; ) {
              for (var b; S !== a || i !== 0 && S.nodeType !== 3 || (c = n + i), S !== u || l !== 0 && S.nodeType !== 3 || (f = n + l), S.nodeType === 3 && (n += S.nodeValue.length), (b = S.firstChild) !== null; )
                h = S, S = b;
              for (; ; ) {
                if (S === e) break t;
                if (h === a && ++o === i && (c = n), h === u && ++y === l && (f = n), (b = S.nextSibling) !== null) break;
                S = h, h = S.parentNode;
              }
              S = b;
            }
            a = c === -1 || f === -1 ? null : { start: c, end: f };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Vc = { focusedElem: e, selectionRange: a }, Nu = !1, xe = t; xe !== null; )
      if (t = xe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, xe = e;
      else
        for (; xe !== null; ) {
          switch (t = xe, u = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  i = e[a], i.ref.impl = i.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                e = void 0, a = t, i = u.memoizedProps, u = u.memoizedState, l = a.stateNode;
                try {
                  var T = Qa(
                    a.type,
                    i
                  );
                  e = l.getSnapshotBeforeUpdate(
                    T,
                    u
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (k) {
                  de(
                    a,
                    a.return,
                    k
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  Jc(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Jc(e);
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
              if ((e & 1024) !== 0) throw Error(s(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, xe = e;
            break;
          }
          xe = t.return;
        }
  }
  function Id(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Jt(e, a), l & 4 && ii(5, a);
        break;
      case 1:
        if (Jt(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (n) {
              de(a, a.return, n);
            }
          else {
            var i = Qa(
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
            } catch (n) {
              de(
                a,
                a.return,
                n
              );
            }
          }
        l & 64 && Ld(a), l & 512 && ui(a, a.return);
        break;
      case 3:
        if (Jt(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            xm(e, t);
          } catch (n) {
            de(a, a.return, n);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Wd(a);
      case 26:
      case 5:
        Jt(e, a), t === null && l & 4 && Jd(a), l & 512 && ui(a, a.return);
        break;
      case 12:
        Jt(e, a);
        break;
      case 31:
        Jt(e, a), l & 4 && tr(e, a);
        break;
      case 13:
        Jt(e, a), l & 4 && ar(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = b0.bind(
          null,
          a
        ), x0(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Lt, !l) {
          t = t !== null && t.memoizedState !== null || Ce, i = Lt;
          var u = Ce;
          Lt = l, (Ce = t) && !u ? Ft(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Jt(e, a), Lt = i, Ce = u;
        }
        break;
      case 30:
        break;
      default:
        Jt(e, a);
    }
  }
  function Pd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Pd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Iu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Se = null, We = !1;
  function Kt(e, t, a) {
    for (a = a.child; a !== null; )
      er(e, t, a), a = a.sibling;
  }
  function er(e, t, a) {
    if (ut && typeof ut.onCommitFiberUnmount == "function")
      try {
        ut.onCommitFiberUnmount(Ol, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Ce || Ut(a, t), Kt(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Ce || Ut(a, t);
        var l = Se, i = We;
        ya(a.type) && (Se = a.stateNode, We = !1), Kt(
          e,
          t,
          a
        ), oi(a.stateNode), Se = l, We = i;
        break;
      case 5:
        Ce || Ut(a, t);
      case 6:
        if (l = Se, i = We, Se = null, Kt(
          e,
          t,
          a
        ), Se = l, We = i, Se !== null)
          if (We)
            try {
              (Se.nodeType === 9 ? Se.body : Se.nodeName === "HTML" ? Se.ownerDocument.body : Se).removeChild(a.stateNode);
            } catch (u) {
              de(
                a,
                t,
                u
              );
            }
          else
            try {
              Se.removeChild(a.stateNode);
            } catch (u) {
              de(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        Se !== null && (We ? (e = Se, Lr(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Tl(e)) : Lr(Se, a.stateNode));
        break;
      case 4:
        l = Se, i = We, Se = a.stateNode.containerInfo, We = !0, Kt(
          e,
          t,
          a
        ), Se = l, We = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ra(2, a, t), Ce || ra(4, a, t), Kt(
          e,
          t,
          a
        );
        break;
      case 1:
        Ce || (Ut(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Kd(
          a,
          t,
          l
        )), Kt(
          e,
          t,
          a
        );
        break;
      case 21:
        Kt(
          e,
          t,
          a
        );
        break;
      case 22:
        Ce = (l = Ce) || a.memoizedState !== null, Kt(
          e,
          t,
          a
        ), Ce = l;
        break;
      default:
        Kt(
          e,
          t,
          a
        );
    }
  }
  function tr(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Tl(e);
      } catch (a) {
        de(t, t.return, a);
      }
    }
  }
  function ar(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Tl(e);
      } catch (a) {
        de(t, t.return, a);
      }
  }
  function f0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new $d()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new $d()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function ou(e, t) {
    var a = f0(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var i = p0.bind(null, e, l);
        l.then(i, i);
      }
    });
  }
  function $e(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l], u = e, n = t, c = n;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (ya(c.type)) {
                Se = c.stateNode, We = !1;
                break e;
              }
              break;
            case 5:
              Se = c.stateNode, We = !1;
              break e;
            case 3:
            case 4:
              Se = c.stateNode.containerInfo, We = !0;
              break e;
          }
          c = c.return;
        }
        if (Se === null) throw Error(s(160));
        er(u, n, i), Se = null, We = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        lr(t, e), t = t.sibling;
  }
  var Tt = null;
  function lr(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        $e(t, e), Ie(e), l & 4 && (ra(3, e, e.return), ii(3, e), ra(5, e, e.return));
        break;
      case 1:
        $e(t, e), Ie(e), l & 512 && (Ce || a === null || Ut(a, a.return)), l & 64 && Lt && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var i = Tt;
        if ($e(t, e), Ie(e), l & 512 && (Ce || a === null || Ut(a, a.return)), l & 4) {
          var u = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (l) {
                    case "title":
                      u = i.getElementsByTagName("title")[0], (!u || u[Ul] || u[je] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = i.createElement(l), i.head.insertBefore(
                        u,
                        i.querySelector("head > title")
                      )), Ge(u, l, a), u[je] = e, Re(u), l = u;
                      break e;
                    case "link":
                      var n = ls(
                        "link",
                        "href",
                        i
                      ).get(l + (a.href || ""));
                      if (n) {
                        for (var c = 0; c < n.length; c++)
                          if (u = n[c], u.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && u.getAttribute("rel") === (a.rel == null ? null : a.rel) && u.getAttribute("title") === (a.title == null ? null : a.title) && u.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            n.splice(c, 1);
                            break t;
                          }
                      }
                      u = i.createElement(l), Ge(u, l, a), i.head.appendChild(u);
                      break;
                    case "meta":
                      if (n = ls(
                        "meta",
                        "content",
                        i
                      ).get(l + (a.content || ""))) {
                        for (c = 0; c < n.length; c++)
                          if (u = n[c], u.getAttribute("content") === (a.content == null ? null : "" + a.content) && u.getAttribute("name") === (a.name == null ? null : a.name) && u.getAttribute("property") === (a.property == null ? null : a.property) && u.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && u.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            n.splice(c, 1);
                            break t;
                          }
                      }
                      u = i.createElement(l), Ge(u, l, a), i.head.appendChild(u);
                      break;
                    default:
                      throw Error(s(468, l));
                  }
                  u[je] = e, Re(u), l = u;
                }
                e.stateNode = l;
              } else
                is(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = as(
                i,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : u.count--, l === null ? is(
              i,
              e.type,
              e.stateNode
            ) : as(
              i,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Sc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        $e(t, e), Ie(e), l & 512 && (Ce || a === null || Ut(a, a.return)), a !== null && l & 4 && Sc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if ($e(t, e), Ie(e), l & 512 && (Ce || a === null || Ut(a, a.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            Wa(i, "");
          } catch (T) {
            de(e, e.return, T);
          }
        }
        l & 4 && e.stateNode != null && (i = e.memoizedProps, Sc(
          e,
          i,
          a !== null ? a.memoizedProps : i
        )), l & 1024 && (Ac = !0);
        break;
      case 6:
        if ($e(t, e), Ie(e), l & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (T) {
            de(e, e.return, T);
          }
        }
        break;
      case 3:
        if (Cu = null, i = Tt, Tt = Mu(t.containerInfo), $e(t, e), Tt = i, Ie(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Tl(t.containerInfo);
          } catch (T) {
            de(e, e.return, T);
          }
        Ac && (Ac = !1, ir(e));
        break;
      case 4:
        l = Tt, Tt = Mu(
          e.stateNode.containerInfo
        ), $e(t, e), Ie(e), Tt = l;
        break;
      case 12:
        $e(t, e), Ie(e);
        break;
      case 31:
        $e(t, e), Ie(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, ou(e, l)));
        break;
      case 13:
        $e(t, e), Ie(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (bu = it()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, ou(e, l)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var f = a !== null && a.memoizedState !== null, o = Lt, y = Ce;
        if (Lt = o || i, Ce = y || f, $e(t, e), Ce = y, Lt = o, Ie(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (a === null || f || Lt || Ce || Ga(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                f = a = t;
                try {
                  if (u = f.stateNode, i)
                    n = u.style, typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
                  else {
                    c = f.stateNode;
                    var S = f.memoizedProps.style, h = S != null && S.hasOwnProperty("display") ? S.display : null;
                    c.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim();
                  }
                } catch (T) {
                  de(f, f.return, T);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                f = t;
                try {
                  f.stateNode.nodeValue = i ? "" : f.memoizedProps;
                } catch (T) {
                  de(f, f.return, T);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                f = t;
                try {
                  var b = f.stateNode;
                  i ? Kr(b, !0) : Kr(f.stateNode, !1);
                } catch (T) {
                  de(f, f.return, T);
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
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, ou(e, a))));
        break;
      case 19:
        $e(t, e), Ie(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, ou(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        $e(t, e), Ie(e);
    }
  }
  function Ie(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Fd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(s(160));
        switch (a.tag) {
          case 27:
            var i = a.stateNode, u = wc(e);
            gu(e, u, i);
            break;
          case 5:
            var n = a.stateNode;
            a.flags & 32 && (Wa(n, ""), a.flags &= -33);
            var c = wc(e);
            gu(e, c, n);
            break;
          case 3:
          case 4:
            var f = a.stateNode.containerInfo, o = wc(e);
            _c(
              e,
              o,
              f
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (y) {
        de(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ir(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        ir(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Jt(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Id(e, t.alternate, t), t = t.sibling;
  }
  function Ga(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ra(4, t, t.return), Ga(t);
          break;
        case 1:
          Ut(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Kd(
            t,
            t.return,
            a
          ), Ga(t);
          break;
        case 27:
          oi(t.stateNode);
        case 26:
        case 5:
          Ut(t, t.return), Ga(t);
          break;
        case 22:
          t.memoizedState === null && Ga(t);
          break;
        case 30:
          Ga(t);
          break;
        default:
          Ga(t);
      }
      e = e.sibling;
    }
  }
  function Ft(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, i = e, u = t, n = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ft(
            i,
            u,
            a
          ), ii(4, u);
          break;
        case 1:
          if (Ft(
            i,
            u,
            a
          ), l = u, i = l.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (o) {
              de(l, l.return, o);
            }
          if (l = u, i = l.updateQueue, i !== null) {
            var c = l.stateNode;
            try {
              var f = i.shared.hiddenCallbacks;
              if (f !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < f.length; i++)
                  Rm(f[i], c);
            } catch (o) {
              de(l, l.return, o);
            }
          }
          a && n & 64 && Ld(u), ui(u, u.return);
          break;
        case 27:
          Wd(u);
        case 26:
        case 5:
          Ft(
            i,
            u,
            a
          ), a && l === null && n & 4 && Jd(u), ui(u, u.return);
          break;
        case 12:
          Ft(
            i,
            u,
            a
          );
          break;
        case 31:
          Ft(
            i,
            u,
            a
          ), a && n & 4 && tr(i, u);
          break;
        case 13:
          Ft(
            i,
            u,
            a
          ), a && n & 4 && ar(i, u);
          break;
        case 22:
          u.memoizedState === null && Ft(
            i,
            u,
            a
          ), ui(u, u.return);
          break;
        case 30:
          break;
        default:
          Ft(
            i,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ec(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Vl(a));
  }
  function zc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Vl(e));
  }
  function Mt(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        ur(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function ur(e, t, a, l) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mt(
          e,
          t,
          a,
          l
        ), i & 2048 && ii(9, t);
        break;
      case 1:
        Mt(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        Mt(
          e,
          t,
          a,
          l
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Vl(e)));
        break;
      case 12:
        if (i & 2048) {
          Mt(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, n = u.id, c = u.onPostCommit;
            typeof c == "function" && c(
              n,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (f) {
            de(t, t.return, f);
          }
        } else
          Mt(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        Mt(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        Mt(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, n = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Mt(
          e,
          t,
          a,
          l
        ) : ni(e, t) : u._visibility & 2 ? Mt(
          e,
          t,
          a,
          l
        ) : (u._visibility |= 2, bl(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && Ec(n, t);
        break;
      case 24:
        Mt(
          e,
          t,
          a,
          l
        ), i & 2048 && zc(t.alternate, t);
        break;
      default:
        Mt(
          e,
          t,
          a,
          l
        );
    }
  }
  function bl(e, t, a, l, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, n = t, c = a, f = l, o = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          bl(
            u,
            n,
            c,
            f,
            i
          ), ii(8, n);
          break;
        case 23:
          break;
        case 22:
          var y = n.stateNode;
          n.memoizedState !== null ? y._visibility & 2 ? bl(
            u,
            n,
            c,
            f,
            i
          ) : ni(
            u,
            n
          ) : (y._visibility |= 2, bl(
            u,
            n,
            c,
            f,
            i
          )), i && o & 2048 && Ec(
            n.alternate,
            n
          );
          break;
        case 24:
          bl(
            u,
            n,
            c,
            f,
            i
          ), i && o & 2048 && zc(n.alternate, n);
          break;
        default:
          bl(
            u,
            n,
            c,
            f,
            i
          );
      }
      t = t.sibling;
    }
  }
  function ni(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, i = l.flags;
        switch (l.tag) {
          case 22:
            ni(a, l), i & 2048 && Ec(
              l.alternate,
              l
            );
            break;
          case 24:
            ni(a, l), i & 2048 && zc(l.alternate, l);
            break;
          default:
            ni(a, l);
        }
        t = t.sibling;
      }
  }
  var ci = 8192;
  function pl(e, t, a) {
    if (e.subtreeFlags & ci)
      for (e = e.child; e !== null; )
        nr(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function nr(e, t, a) {
    switch (e.tag) {
      case 26:
        pl(
          e,
          t,
          a
        ), e.flags & ci && e.memoizedState !== null && J0(
          a,
          Tt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        pl(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = Tt;
        Tt = Mu(e.stateNode.containerInfo), pl(
          e,
          t,
          a
        ), Tt = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = ci, ci = 16777216, pl(
          e,
          t,
          a
        ), ci = l) : pl(
          e,
          t,
          a
        ));
        break;
      default:
        pl(
          e,
          t,
          a
        );
    }
  }
  function cr(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function fi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          xe = l, mr(
            l,
            e
          );
        }
      cr(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        fr(e), e = e.sibling;
  }
  function fr(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        fi(e), e.flags & 2048 && ra(9, e, e.return);
        break;
      case 3:
        fi(e);
        break;
      case 12:
        fi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, hu(e)) : fi(e);
        break;
      default:
        fi(e);
    }
  }
  function hu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          xe = l, mr(
            l,
            e
          );
        }
      cr(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ra(8, t, t.return), hu(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, hu(t));
          break;
        default:
          hu(t);
      }
      e = e.sibling;
    }
  }
  function mr(e, t) {
    for (; xe !== null; ) {
      var a = xe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ra(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Vl(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, xe = l;
      else
        e: for (a = e; xe !== null; ) {
          l = xe;
          var i = l.sibling, u = l.return;
          if (Pd(l), l === a) {
            xe = null;
            break e;
          }
          if (i !== null) {
            i.return = u, xe = i;
            break e;
          }
          xe = u;
        }
    }
  }
  var m0 = {
    getCacheForType: function(e) {
      var t = Ye(Te), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Ye(Te).controller.signal;
    }
  }, d0 = typeof WeakMap == "function" ? WeakMap : Map, ue = 0, be = null, F = null, P = 0, me = 0, rt = null, sa = !1, yl = !1, Dc = !1, Wt = 0, Ae = 0, ga = 0, Xa = 0, Tc = 0, st = 0, vl = 0, mi = null, Pe = null, Mc = !1, bu = 0, dr = 0, pu = 1 / 0, yu = null, oa = null, Ue = 0, ha = null, Sl = null, $t = 0, Oc = 0, Cc = null, rr = null, di = 0, Bc = null;
  function gt() {
    return (ue & 2) !== 0 && P !== 0 ? P & -P : p.T !== null ? kc() : Tf();
  }
  function sr() {
    if (st === 0)
      if ((P & 536870912) === 0 || te) {
        var e = Di;
        Di <<= 1, (Di & 3932160) === 0 && (Di = 262144), st = e;
      } else st = 536870912;
    return e = mt.current, e !== null && (e.flags |= 32), st;
  }
  function et(e, t, a) {
    (e === be && (me === 2 || me === 9) || e.cancelPendingCommit !== null) && (wl(e, 0), ba(
      e,
      P,
      st,
      !1
    )), Bl(e, a), ((ue & 2) === 0 || e !== be) && (e === be && ((ue & 2) === 0 && (Xa |= a), Ae === 4 && ba(
      e,
      P,
      st,
      !1
    )), Ht(e));
  }
  function gr(e, t, a) {
    if ((ue & 6) !== 0) throw Error(s(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Cl(e, t), i = l ? g0(e, t) : Hc(e, t, !0), u = l;
    do {
      if (i === 0) {
        yl && !l && ba(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !r0(a)) {
          i = Hc(e, t, !1), u = !1;
          continue;
        }
        if (i === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var n = 0;
          else
            n = e.pendingLanes & -536870913, n = n !== 0 ? n : n & 536870912 ? 536870912 : 0;
          if (n !== 0) {
            t = n;
            e: {
              var c = e;
              i = mi;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (wl(c, n).flags |= 256), n = Hc(
                c,
                n,
                !1
              ), n !== 2) {
                if (Dc && !f) {
                  c.errorRecoveryDisabledLanes |= u, Xa |= u, i = 4;
                  break e;
                }
                u = Pe, Pe = i, u !== null && (Pe === null ? Pe = u : Pe.push.apply(
                  Pe,
                  u
                ));
              }
              i = n;
            }
            if (u = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          wl(e, 0), ba(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = i, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              ba(
                l,
                t,
                st,
                !sa
              );
              break e;
            case 2:
              Pe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (i = bu + 300 - it(), 10 < i)) {
            if (ba(
              l,
              t,
              st,
              !sa
            ), Mi(l, 0, !0) !== 0) break e;
            $t = t, l.timeoutHandle = Zr(
              or.bind(
                null,
                l,
                a,
                Pe,
                yu,
                Mc,
                t,
                st,
                Xa,
                vl,
                sa,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          or(
            l,
            a,
            Pe,
            yu,
            Mc,
            t,
            st,
            Xa,
            vl,
            sa,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ht(e);
  }
  function or(e, t, a, l, i, u, n, c, f, o, y, S, h, b) {
    if (e.timeoutHandle = -1, S = t.subtreeFlags, S & 8192 || (S & 16785408) === 16785408) {
      S = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: xt
      }, nr(
        t,
        u,
        S
      );
      var T = (u & 62914560) === u ? bu - it() : (u & 4194048) === u ? dr - it() : 0;
      if (T = F0(
        S,
        T
      ), T !== null) {
        $t = u, e.cancelPendingCommit = T(
          _r.bind(
            null,
            e,
            t,
            u,
            a,
            l,
            i,
            n,
            c,
            f,
            y,
            S,
            null,
            h,
            b
          )
        ), ba(e, u, n, !o);
        return;
      }
    }
    _r(
      e,
      t,
      u,
      a,
      l,
      i,
      n,
      c,
      f
    );
  }
  function r0(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var i = a[l], u = i.getSnapshot;
          i = i.value;
          try {
            if (!ct(u(), i)) return !1;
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
  function ba(e, t, a, l) {
    t &= ~Tc, t &= ~Xa, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var u = 31 - nt(i), n = 1 << u;
      l[u] = -1, i &= ~n;
    }
    a !== 0 && Ef(e, a, t);
  }
  function vu() {
    return (ue & 6) === 0 ? (ri(0), !1) : !0;
  }
  function Uc() {
    if (F !== null) {
      if (me === 0)
        var e = F.return;
      else
        e = F, Yt = Na = null, Jn(e), rl = null, Kl = 0, e = F;
      for (; e !== null; )
        Vd(e.alternate, e), e = e.return;
      F = null;
    }
  }
  function wl(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, B0(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), $t = 0, Uc(), be = e, F = a = jt(e.current, null), P = t, me = 0, rt = null, sa = !1, yl = Cl(e, t), Dc = !1, vl = st = Tc = Xa = ga = Ae = 0, Pe = mi = null, Mc = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - nt(l), u = 1 << i;
        t |= e[i], l &= ~u;
      }
    return Wt = t, Yi(), a;
  }
  function hr(e, t) {
    G = null, p.H = ti, t === dl || t === Ji ? (t = Bm(), me = 3) : t === xn ? (t = Bm(), me = 4) : me = t === dc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, rt = t, F === null && (Ae = 1, fu(
      e,
      vt(t, e.current)
    ));
  }
  function br() {
    var e = mt.current;
    return e === null ? !0 : (P & 4194048) === P ? At === null : (P & 62914560) === P || (P & 536870912) !== 0 ? e === At : !1;
  }
  function pr() {
    var e = p.H;
    return p.H = ti, e === null ? ti : e;
  }
  function yr() {
    var e = p.A;
    return p.A = m0, e;
  }
  function Su() {
    Ae = 4, sa || (P & 4194048) !== P && mt.current !== null || (yl = !0), (ga & 134217727) === 0 && (Xa & 134217727) === 0 || be === null || ba(
      be,
      P,
      st,
      !1
    );
  }
  function Hc(e, t, a) {
    var l = ue;
    ue |= 2;
    var i = pr(), u = yr();
    (be !== e || P !== t) && (yu = null, wl(e, t)), t = !1;
    var n = Ae;
    e: do
      try {
        if (me !== 0 && F !== null) {
          var c = F, f = rt;
          switch (me) {
            case 8:
              Uc(), n = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var o = me;
              if (me = 0, rt = null, _l(e, c, f, o), a && yl) {
                n = 0;
                break e;
              }
              break;
            default:
              o = me, me = 0, rt = null, _l(e, c, f, o);
          }
        }
        s0(), n = Ae;
        break;
      } catch (y) {
        hr(e, y);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Yt = Na = null, ue = l, p.H = i, p.A = u, F === null && (be = null, P = 0, Yi()), n;
  }
  function s0() {
    for (; F !== null; ) vr(F);
  }
  function g0(e, t) {
    var a = ue;
    ue |= 2;
    var l = pr(), i = yr();
    be !== e || P !== t ? (yu = null, pu = it() + 500, wl(e, t)) : yl = Cl(
      e,
      t
    );
    e: do
      try {
        if (me !== 0 && F !== null) {
          t = F;
          var u = rt;
          t: switch (me) {
            case 1:
              me = 0, rt = null, _l(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Om(u)) {
                me = 0, rt = null, Sr(t);
                break;
              }
              t = function() {
                me !== 2 && me !== 9 || be !== e || (me = 7), Ht(e);
              }, u.then(t, t);
              break e;
            case 3:
              me = 7;
              break e;
            case 4:
              me = 5;
              break e;
            case 7:
              Om(u) ? (me = 0, rt = null, Sr(t)) : (me = 0, rt = null, _l(e, t, u, 7));
              break;
            case 5:
              var n = null;
              switch (F.tag) {
                case 26:
                  n = F.memoizedState;
                case 5:
                case 27:
                  var c = F;
                  if (n ? us(n) : c.stateNode.complete) {
                    me = 0, rt = null;
                    var f = c.sibling;
                    if (f !== null) F = f;
                    else {
                      var o = c.return;
                      o !== null ? (F = o, wu(o)) : F = null;
                    }
                    break t;
                  }
              }
              me = 0, rt = null, _l(e, t, u, 5);
              break;
            case 6:
              me = 0, rt = null, _l(e, t, u, 6);
              break;
            case 8:
              Uc(), Ae = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        o0();
        break;
      } catch (y) {
        hr(e, y);
      }
    while (!0);
    return Yt = Na = null, p.H = l, p.A = i, ue = a, F !== null ? 0 : (be = null, P = 0, Yi(), Ae);
  }
  function o0() {
    for (; F !== null && !ks(); )
      vr(F);
  }
  function vr(e) {
    var t = Xd(e.alternate, e, Wt);
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : F = t;
  }
  function Sr(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = kd(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          P
        );
        break;
      case 11:
        t = kd(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          P
        );
        break;
      case 5:
        Jn(t);
      default:
        Vd(a, t), t = F = ym(t, Wt), t = Xd(a, t, Wt);
    }
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : F = t;
  }
  function _l(e, t, a, l) {
    Yt = Na = null, Jn(t), rl = null, Kl = 0;
    var i = t.return;
    try {
      if (a0(
        e,
        i,
        t,
        a,
        P
      )) {
        Ae = 1, fu(
          e,
          vt(a, e.current)
        ), F = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw F = i, u;
      Ae = 1, fu(
        e,
        vt(a, e.current)
      ), F = null;
      return;
    }
    t.flags & 32768 ? (te || l === 1 ? e = !0 : yl || (P & 536870912) !== 0 ? e = !1 : (sa = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = mt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), wr(t, e)) : wu(t);
  }
  function wu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        wr(
          t,
          sa
        );
        return;
      }
      e = t.return;
      var a = u0(
        t.alternate,
        t,
        Wt
      );
      if (a !== null) {
        F = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        F = t;
        return;
      }
      F = t = e;
    } while (t !== null);
    Ae === 0 && (Ae = 5);
  }
  function wr(e, t) {
    do {
      var a = n0(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, F = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        F = e;
        return;
      }
      F = e = a;
    } while (e !== null);
    Ae = 6, F = null;
  }
  function _r(e, t, a, l, i, u, n, c, f) {
    e.cancelPendingCommit = null;
    do
      _u();
    while (Ue !== 0);
    if ((ue & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      if (u = t.lanes | t.childLanes, u |= wn, Ks(
        e,
        a,
        u,
        n,
        c,
        f
      ), e === be && (F = be = null, P = 0), Sl = t, ha = e, $t = a, Oc = u, Cc = i, rr = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, y0(Ei, function() {
        return Tr(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = p.T, p.T = null, i = E.p, E.p = 2, n = ue, ue |= 4;
        try {
          c0(e, t, a);
        } finally {
          ue = n, E.p = i, p.T = l;
        }
      }
      Ue = 1, Ar(), Er(), zr();
    }
  }
  function Ar() {
    if (Ue === 1) {
      Ue = 0;
      var e = ha, t = Sl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = p.T, p.T = null;
        var l = E.p;
        E.p = 2;
        var i = ue;
        ue |= 4;
        try {
          lr(t, e);
          var u = Vc, n = mm(e.containerInfo), c = u.focusedElem, f = u.selectionRange;
          if (n !== c && c && c.ownerDocument && fm(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && bn(c)) {
              var o = f.start, y = f.end;
              if (y === void 0 && (y = o), "selectionStart" in c)
                c.selectionStart = o, c.selectionEnd = Math.min(
                  y,
                  c.value.length
                );
              else {
                var S = c.ownerDocument || document, h = S && S.defaultView || window;
                if (h.getSelection) {
                  var b = h.getSelection(), T = c.textContent.length, k = Math.min(f.start, T), he = f.end === void 0 ? k : Math.min(f.end, T);
                  !b.extend && k > he && (n = he, he = k, k = n);
                  var r = cm(
                    c,
                    k
                  ), m = cm(
                    c,
                    he
                  );
                  if (r && m && (b.rangeCount !== 1 || b.anchorNode !== r.node || b.anchorOffset !== r.offset || b.focusNode !== m.node || b.focusOffset !== m.offset)) {
                    var g = S.createRange();
                    g.setStart(r.node, r.offset), b.removeAllRanges(), k > he ? (b.addRange(g), b.extend(m.node, m.offset)) : (g.setEnd(m.node, m.offset), b.addRange(g));
                  }
                }
              }
            }
            for (S = [], b = c; b = b.parentNode; )
              b.nodeType === 1 && S.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < S.length; c++) {
              var v = S[c];
              v.element.scrollLeft = v.left, v.element.scrollTop = v.top;
            }
          }
          Nu = !!Zc, Vc = Zc = null;
        } finally {
          ue = i, E.p = l, p.T = a;
        }
      }
      e.current = t, Ue = 2;
    }
  }
  function Er() {
    if (Ue === 2) {
      Ue = 0;
      var e = ha, t = Sl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = p.T, p.T = null;
        var l = E.p;
        E.p = 2;
        var i = ue;
        ue |= 4;
        try {
          Id(e, t.alternate, t);
        } finally {
          ue = i, E.p = l, p.T = a;
        }
      }
      Ue = 3;
    }
  }
  function zr() {
    if (Ue === 4 || Ue === 3) {
      Ue = 0, js();
      var e = ha, t = Sl, a = $t, l = rr;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ue = 5 : (Ue = 0, Sl = ha = null, Dr(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (oa = null), Wu(a), t = t.stateNode, ut && typeof ut.onCommitFiberRoot == "function")
        try {
          ut.onCommitFiberRoot(
            Ol,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = p.T, i = E.p, E.p = 2, p.T = null;
        try {
          for (var u = e.onRecoverableError, n = 0; n < l.length; n++) {
            var c = l[n];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          p.T = t, E.p = i;
        }
      }
      ($t & 3) !== 0 && _u(), Ht(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === Bc ? di++ : (di = 0, Bc = e) : di = 0, ri(0);
    }
  }
  function Dr(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Vl(t)));
  }
  function _u() {
    return Ar(), Er(), zr(), Tr();
  }
  function Tr() {
    if (Ue !== 5) return !1;
    var e = ha, t = Oc;
    Oc = 0;
    var a = Wu($t), l = p.T, i = E.p;
    try {
      E.p = 32 > a ? 32 : a, p.T = null, a = Cc, Cc = null;
      var u = ha, n = $t;
      if (Ue = 0, Sl = ha = null, $t = 0, (ue & 6) !== 0) throw Error(s(331));
      var c = ue;
      if (ue |= 4, fr(u.current), ur(
        u,
        u.current,
        n,
        a
      ), ue = c, ri(0, !1), ut && typeof ut.onPostCommitFiberRoot == "function")
        try {
          ut.onPostCommitFiberRoot(Ol, u);
        } catch {
        }
      return !0;
    } finally {
      E.p = i, p.T = l, Dr(e, t);
    }
  }
  function Mr(e, t, a) {
    t = vt(a, t), t = mc(e.stateNode, t, 2), e = fa(e, t, 2), e !== null && (Bl(e, 2), Ht(e));
  }
  function de(e, t, a) {
    if (e.tag === 3)
      Mr(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Mr(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (oa === null || !oa.has(l))) {
            e = vt(a, e), a = Od(2), l = fa(t, a, 2), l !== null && (Cd(
              a,
              l,
              t,
              e
            ), Bl(l, 2), Ht(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Nc(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new d0();
      var i = /* @__PURE__ */ new Set();
      l.set(t, i);
    } else
      i = l.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(t, i));
    i.has(a) || (Dc = !0, i.add(a), e = h0.bind(null, e, t, a), t.then(e, e));
  }
  function h0(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, be === e && (P & a) === a && (Ae === 4 || Ae === 3 && (P & 62914560) === P && 300 > it() - bu ? (ue & 2) === 0 && wl(e, 0) : Tc |= a, vl === P && (vl = 0)), Ht(e);
  }
  function Or(e, t) {
    t === 0 && (t = Af()), e = Ba(e, t), e !== null && (Bl(e, t), Ht(e));
  }
  function b0(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Or(e, a);
  }
  function p0(e, t) {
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
        throw Error(s(314));
    }
    l !== null && l.delete(t), Or(e, a);
  }
  function y0(e, t) {
    return Lu(e, t);
  }
  var Au = null, Al = null, Rc = !1, Eu = !1, xc = !1, pa = 0;
  function Ht(e) {
    e !== Al && e.next === null && (Al === null ? Au = Al = e : Al = Al.next = e), Eu = !0, Rc || (Rc = !0, S0());
  }
  function ri(e, t) {
    if (!xc && Eu) {
      xc = !0;
      do
        for (var a = !1, l = Au; l !== null; ) {
          if (e !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var n = l.suspendedLanes, c = l.pingedLanes;
              u = (1 << 31 - nt(42 | e) + 1) - 1, u &= i & ~(n & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, Hr(l, u));
          } else
            u = P, u = Mi(
              l,
              l === be ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Cl(l, u) || (a = !0, Hr(l, u));
          l = l.next;
        }
      while (a);
      xc = !1;
    }
  }
  function v0() {
    Cr();
  }
  function Cr() {
    Eu = Rc = !1;
    var e = 0;
    pa !== 0 && C0() && (e = pa);
    for (var t = it(), a = null, l = Au; l !== null; ) {
      var i = l.next, u = Br(l, t);
      u === 0 ? (l.next = null, a === null ? Au = i : a.next = i, i === null && (Al = a)) : (a = l, (e !== 0 || (u & 3) !== 0) && (Eu = !0)), l = i;
    }
    Ue !== 0 && Ue !== 5 || ri(e), pa !== 0 && (pa = 0);
  }
  function Br(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var n = 31 - nt(u), c = 1 << n, f = i[n];
      f === -1 ? ((c & a) === 0 || (c & l) !== 0) && (i[n] = Ls(c, t)) : f <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = be, a = P, a = Mi(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (me === 2 || me === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Ku(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Cl(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Ku(l), Wu(a)) {
        case 2:
        case 8:
          a = wf;
          break;
        case 32:
          a = Ei;
          break;
        case 268435456:
          a = _f;
          break;
        default:
          a = Ei;
      }
      return l = Ur.bind(null, e), a = Lu(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Ku(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Ur(e, t) {
    if (Ue !== 0 && Ue !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (_u() && e.callbackNode !== a)
      return null;
    var l = P;
    return l = Mi(
      e,
      e === be ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (gr(e, l, t), Br(e, it()), e.callbackNode != null && e.callbackNode === a ? Ur.bind(null, e) : null);
  }
  function Hr(e, t) {
    if (_u()) return null;
    gr(e, t, !0);
  }
  function S0() {
    U0(function() {
      (ue & 6) !== 0 ? Lu(
        Sf,
        v0
      ) : Cr();
    });
  }
  function kc() {
    if (pa === 0) {
      var e = fl;
      e === 0 && (e = zi, zi <<= 1, (zi & 261888) === 0 && (zi = 256)), pa = e;
    }
    return pa;
  }
  function Nr(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ui("" + e);
  }
  function Rr(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function w0(e, t, a, l, i) {
    if (t === "submit" && a && a.stateNode === i) {
      var u = Nr(
        (i[Je] || null).action
      ), n = l.submitter;
      n && (t = (t = n[Je] || null) ? Nr(t.formAction) : n.getAttribute("formAction"), t !== null && (u = t, n = null));
      var c = new xi(
        "action",
        "action",
        null,
        l,
        i
      );
      e.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (pa !== 0) {
                  var f = n ? Rr(i, n) : new FormData(i);
                  lc(
                    a,
                    {
                      pending: !0,
                      data: f,
                      method: i.method,
                      action: u
                    },
                    null,
                    f
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), f = n ? Rr(i, n) : new FormData(i), lc(
                  a,
                  {
                    pending: !0,
                    data: f,
                    method: i.method,
                    action: u
                  },
                  u,
                  f
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var jc = 0; jc < Sn.length; jc++) {
    var qc = Sn[jc], _0 = qc.toLowerCase(), A0 = qc[0].toUpperCase() + qc.slice(1);
    Dt(
      _0,
      "on" + A0
    );
  }
  Dt(sm, "onAnimationEnd"), Dt(gm, "onAnimationIteration"), Dt(om, "onAnimationStart"), Dt("dblclick", "onDoubleClick"), Dt("focusin", "onFocus"), Dt("focusout", "onBlur"), Dt(qg, "onTransitionRun"), Dt(Yg, "onTransitionStart"), Dt(Qg, "onTransitionCancel"), Dt(hm, "onTransitionEnd"), Ja("onMouseEnter", ["mouseout", "mouseover"]), Ja("onMouseLeave", ["mouseout", "mouseover"]), Ja("onPointerEnter", ["pointerout", "pointerover"]), Ja("onPointerLeave", ["pointerout", "pointerover"]), Ta(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ta(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ta("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ta(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ta(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ta(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var si = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), E0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si)
  );
  function xr(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], i = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var n = l.length - 1; 0 <= n; n--) {
            var c = l[n], f = c.instance, o = c.currentTarget;
            if (c = c.listener, f !== u && i.isPropagationStopped())
              break e;
            u = c, i.currentTarget = o;
            try {
              u(i);
            } catch (y) {
              qi(y);
            }
            i.currentTarget = null, u = f;
          }
        else
          for (n = 0; n < l.length; n++) {
            if (c = l[n], f = c.instance, o = c.currentTarget, c = c.listener, f !== u && i.isPropagationStopped())
              break e;
            u = c, i.currentTarget = o;
            try {
              u(i);
            } catch (y) {
              qi(y);
            }
            i.currentTarget = null, u = f;
          }
      }
    }
  }
  function W(e, t) {
    var a = t[$u];
    a === void 0 && (a = t[$u] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (kr(t, e, 2, !1), a.add(l));
  }
  function Yc(e, t, a) {
    var l = 0;
    t && (l |= 4), kr(
      a,
      e,
      l,
      t
    );
  }
  var zu = "_reactListening" + Math.random().toString(36).slice(2);
  function Qc(e) {
    if (!e[zu]) {
      e[zu] = !0, Cf.forEach(function(a) {
        a !== "selectionchange" && (E0.has(a) || Yc(a, !1, e), Yc(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zu] || (t[zu] = !0, Yc("selectionchange", !1, t));
    }
  }
  function kr(e, t, a, l) {
    switch (ss(t)) {
      case 2:
        var i = I0;
        break;
      case 8:
        i = P0;
        break;
      default:
        i = af;
    }
    a = i.bind(
      null,
      t,
      a,
      e
    ), i = void 0, !cn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), l ? i !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, a, !0) : i !== void 0 ? e.addEventListener(t, a, {
      passive: i
    }) : e.addEventListener(t, a, !1);
  }
  function Gc(e, t, a, l, i) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var n = l.tag;
        if (n === 3 || n === 4) {
          var c = l.stateNode.containerInfo;
          if (c === i) break;
          if (n === 4)
            for (n = l.return; n !== null; ) {
              var f = n.tag;
              if ((f === 3 || f === 4) && n.stateNode.containerInfo === i)
                return;
              n = n.return;
            }
          for (; c !== null; ) {
            if (n = Va(c), n === null) return;
            if (f = n.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              l = u = n;
              continue e;
            }
            c = c.parentNode;
          }
        }
        l = l.return;
      }
    Gf(function() {
      var o = u, y = un(a), S = [];
      e: {
        var h = bm.get(e);
        if (h !== void 0) {
          var b = xi, T = e;
          switch (e) {
            case "keypress":
              if (Ni(a) === 0) break e;
            case "keydown":
            case "keyup":
              b = pg;
              break;
            case "focusin":
              T = "focus", b = rn;
              break;
            case "focusout":
              T = "blur", b = rn;
              break;
            case "beforeblur":
            case "afterblur":
              b = rn;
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
              b = Vf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = ug;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = Sg;
              break;
            case sm:
            case gm:
            case om:
              b = fg;
              break;
            case hm:
              b = _g;
              break;
            case "scroll":
            case "scrollend":
              b = lg;
              break;
            case "wheel":
              b = Eg;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = dg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = Kf;
              break;
            case "toggle":
            case "beforetoggle":
              b = Dg;
          }
          var k = (t & 4) !== 0, he = !k && (e === "scroll" || e === "scrollend"), r = k ? h !== null ? h + "Capture" : null : h;
          k = [];
          for (var m = o, g; m !== null; ) {
            var v = m;
            if (g = v.stateNode, v = v.tag, v !== 5 && v !== 26 && v !== 27 || g === null || r === null || (v = Nl(m, r), v != null && k.push(
              gi(m, v, g)
            )), he) break;
            m = m.return;
          }
          0 < k.length && (h = new b(
            h,
            T,
            null,
            a,
            y
          ), S.push({ event: h, listeners: k }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (h = e === "mouseover" || e === "pointerover", b = e === "mouseout" || e === "pointerout", h && a !== ln && (T = a.relatedTarget || a.fromElement) && (Va(T) || T[Za]))
            break e;
          if ((b || h) && (h = y.window === y ? y : (h = y.ownerDocument) ? h.defaultView || h.parentWindow : window, b ? (T = a.relatedTarget || a.toElement, b = o, T = T ? Va(T) : null, T !== null && (he = $(T), k = T.tag, T !== he || k !== 5 && k !== 27 && k !== 6) && (T = null)) : (b = null, T = o), b !== T)) {
            if (k = Vf, v = "onMouseLeave", r = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (k = Kf, v = "onPointerLeave", r = "onPointerEnter", m = "pointer"), he = b == null ? h : Hl(b), g = T == null ? h : Hl(T), h = new k(
              v,
              m + "leave",
              b,
              a,
              y
            ), h.target = he, h.relatedTarget = g, v = null, Va(y) === o && (k = new k(
              r,
              m + "enter",
              T,
              a,
              y
            ), k.target = g, k.relatedTarget = he, v = k), he = v, b && T)
              t: {
                for (k = z0, r = b, m = T, g = 0, v = r; v; v = k(v))
                  g++;
                v = 0;
                for (var R = m; R; R = k(R))
                  v++;
                for (; 0 < g - v; )
                  r = k(r), g--;
                for (; 0 < v - g; )
                  m = k(m), v--;
                for (; g--; ) {
                  if (r === m || m !== null && r === m.alternate) {
                    k = r;
                    break t;
                  }
                  r = k(r), m = k(m);
                }
                k = null;
              }
            else k = null;
            b !== null && jr(
              S,
              h,
              b,
              k,
              !1
            ), T !== null && he !== null && jr(
              S,
              he,
              T,
              k,
              !0
            );
          }
        }
        e: {
          if (h = o ? Hl(o) : window, b = h.nodeName && h.nodeName.toLowerCase(), b === "select" || b === "input" && h.type === "file")
            var le = tm;
          else if (Pf(h))
            if (am)
              le = xg;
            else {
              le = Ng;
              var C = Hg;
            }
          else
            b = h.nodeName, !b || b.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? o && an(o.elementType) && (le = tm) : le = Rg;
          if (le && (le = le(e, o))) {
            em(
              S,
              le,
              a,
              y
            );
            break e;
          }
          C && C(e, h, o), e === "focusout" && o && h.type === "number" && o.memoizedProps.value != null && tn(h, "number", h.value);
        }
        switch (C = o ? Hl(o) : window, e) {
          case "focusin":
            (Pf(C) || C.contentEditable === "true") && (el = C, pn = o, Gl = null);
            break;
          case "focusout":
            Gl = pn = el = null;
            break;
          case "mousedown":
            yn = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            yn = !1, dm(S, a, y);
            break;
          case "selectionchange":
            if (jg) break;
          case "keydown":
          case "keyup":
            dm(S, a, y);
        }
        var X;
        if (gn)
          e: {
            switch (e) {
              case "compositionstart":
                var ee = "onCompositionStart";
                break e;
              case "compositionend":
                ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ee = "onCompositionUpdate";
                break e;
            }
            ee = void 0;
          }
        else
          Pa ? $f(e, a) && (ee = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (ee = "onCompositionStart");
        ee && (Jf && a.locale !== "ko" && (Pa || ee !== "onCompositionStart" ? ee === "onCompositionEnd" && Pa && (X = Xf()) : (ta = y, fn = "value" in ta ? ta.value : ta.textContent, Pa = !0)), C = Du(o, ee), 0 < C.length && (ee = new Lf(
          ee,
          e,
          null,
          a,
          y
        ), S.push({ event: ee, listeners: C }), X ? ee.data = X : (X = If(a), X !== null && (ee.data = X)))), (X = Mg ? Og(e, a) : Cg(e, a)) && (ee = Du(o, "onBeforeInput"), 0 < ee.length && (C = new Lf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          y
        ), S.push({
          event: C,
          listeners: ee
        }), C.data = X)), w0(
          S,
          e,
          o,
          a,
          y
        );
      }
      xr(S, t);
    });
  }
  function gi(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Du(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var i = e, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = Nl(e, a), i != null && l.unshift(
        gi(e, i, u)
      ), i = Nl(e, t), i != null && l.push(
        gi(e, i, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function z0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function jr(e, t, a, l, i) {
    for (var u = t._reactName, n = []; a !== null && a !== l; ) {
      var c = a, f = c.alternate, o = c.stateNode;
      if (c = c.tag, f !== null && f === l) break;
      c !== 5 && c !== 26 && c !== 27 || o === null || (f = o, i ? (o = Nl(a, u), o != null && n.unshift(
        gi(a, o, f)
      )) : i || (o = Nl(a, u), o != null && n.push(
        gi(a, o, f)
      ))), a = a.return;
    }
    n.length !== 0 && e.push({ event: t, listeners: n });
  }
  var D0 = /\r\n?/g, T0 = /\u0000|\uFFFD/g;
  function qr(e) {
    return (typeof e == "string" ? e : "" + e).replace(D0, `
`).replace(T0, "");
  }
  function Yr(e, t) {
    return t = qr(t), qr(e) === t;
  }
  function oe(e, t, a, l, i, u) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || Wa(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Wa(e, "" + l);
        break;
      case "className":
        Ci(e, "class", l);
        break;
      case "tabIndex":
        Ci(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ci(e, a, l);
        break;
      case "style":
        Yf(e, l, u);
        break;
      case "data":
        if (t !== "object") {
          Ci(e, "data", l);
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
        l = Ui("" + l), e.setAttribute(a, l);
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
          typeof u == "function" && (a === "formAction" ? (t !== "input" && oe(e, t, "name", i.name, i, null), oe(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), oe(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), oe(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (oe(e, t, "encType", i.encType, i, null), oe(e, t, "method", i.method, i, null), oe(e, t, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Ui("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = xt);
        break;
      case "onScroll":
        l != null && W("scroll", e);
        break;
      case "onScrollEnd":
        l != null && W("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(s(60));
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
        a = Ui("" + l), e.setAttributeNS(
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
        W("beforetoggle", e), W("toggle", e), Oi(e, "popover", l);
        break;
      case "xlinkActuate":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Rt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Rt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Rt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Oi(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = tg.get(a) || a, Oi(e, a, l));
    }
  }
  function Xc(e, t, a, l, i, u) {
    switch (a) {
      case "style":
        Yf(e, l, u);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(s(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Wa(e, l) : (typeof l == "number" || typeof l == "bigint") && Wa(e, "" + l);
        break;
      case "onScroll":
        l != null && W("scroll", e);
        break;
      case "onScrollEnd":
        l != null && W("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = xt);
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
        if (!Bf.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), t = a.slice(2, i ? a.length - 7 : void 0), u = e[Je] || null, u = u != null ? u[a] : null, typeof u == "function" && e.removeEventListener(t, u, i), typeof l == "function")) {
              typeof u != "function" && u !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, i);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Oi(e, a, l);
          }
    }
  }
  function Ge(e, t, a) {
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
        W("error", e), W("load", e);
        var l = !1, i = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var n = a[u];
            if (n != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  oe(e, t, u, n, a, null);
              }
          }
        i && oe(e, t, "srcSet", a.srcSet, a, null), l && oe(e, t, "src", a.src, a, null);
        return;
      case "input":
        W("invalid", e);
        var c = u = n = i = null, f = null, o = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var y = a[l];
            if (y != null)
              switch (l) {
                case "name":
                  i = y;
                  break;
                case "type":
                  n = y;
                  break;
                case "checked":
                  f = y;
                  break;
                case "defaultChecked":
                  o = y;
                  break;
                case "value":
                  u = y;
                  break;
                case "defaultValue":
                  c = y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (y != null)
                    throw Error(s(137, t));
                  break;
                default:
                  oe(e, t, l, y, a, null);
              }
          }
        xf(
          e,
          u,
          c,
          f,
          o,
          n,
          i,
          !1
        );
        return;
      case "select":
        W("invalid", e), l = n = u = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (c = a[i], c != null))
            switch (i) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "multiple":
                l = c;
              default:
                oe(e, t, i, c, a, null);
            }
        t = u, a = n, e.multiple = !!l, t != null ? Fa(e, !!l, t, !1) : a != null && Fa(e, !!l, a, !0);
        return;
      case "textarea":
        W("invalid", e), u = i = l = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (c = a[n], c != null))
            switch (n) {
              case "value":
                l = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(s(91));
                break;
              default:
                oe(e, t, n, c, a, null);
            }
        jf(e, l, i, u);
        return;
      case "option":
        for (f in a)
          if (a.hasOwnProperty(f) && (l = a[f], l != null))
            switch (f) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                oe(e, t, f, l, a, null);
            }
        return;
      case "dialog":
        W("beforetoggle", e), W("toggle", e), W("cancel", e), W("close", e);
        break;
      case "iframe":
      case "object":
        W("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < si.length; l++)
          W(si[l], e);
        break;
      case "image":
        W("error", e), W("load", e);
        break;
      case "details":
        W("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        W("error", e), W("load", e);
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
        for (o in a)
          if (a.hasOwnProperty(o) && (l = a[o], l != null))
            switch (o) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                oe(e, t, o, l, a, null);
            }
        return;
      default:
        if (an(t)) {
          for (y in a)
            a.hasOwnProperty(y) && (l = a[y], l !== void 0 && Xc(
              e,
              t,
              y,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && (l = a[c], l != null && oe(e, t, c, l, a, null));
  }
  function M0(e, t, a, l) {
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
        var i = null, u = null, n = null, c = null, f = null, o = null, y = null;
        for (b in a) {
          var S = a[b];
          if (a.hasOwnProperty(b) && S != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = S;
              default:
                l.hasOwnProperty(b) || oe(e, t, b, null, l, S);
            }
        }
        for (var h in l) {
          var b = l[h];
          if (S = a[h], l.hasOwnProperty(h) && (b != null || S != null))
            switch (h) {
              case "type":
                u = b;
                break;
              case "name":
                i = b;
                break;
              case "checked":
                o = b;
                break;
              case "defaultChecked":
                y = b;
                break;
              case "value":
                n = b;
                break;
              case "defaultValue":
                c = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(s(137, t));
                break;
              default:
                b !== S && oe(
                  e,
                  t,
                  h,
                  b,
                  l,
                  S
                );
            }
        }
        en(
          e,
          n,
          c,
          f,
          o,
          y,
          u,
          i
        );
        return;
      case "select":
        b = n = c = h = null;
        for (u in a)
          if (f = a[u], a.hasOwnProperty(u) && f != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                b = f;
              default:
                l.hasOwnProperty(u) || oe(
                  e,
                  t,
                  u,
                  null,
                  l,
                  f
                );
            }
        for (i in l)
          if (u = l[i], f = a[i], l.hasOwnProperty(i) && (u != null || f != null))
            switch (i) {
              case "value":
                h = u;
                break;
              case "defaultValue":
                c = u;
                break;
              case "multiple":
                n = u;
              default:
                u !== f && oe(
                  e,
                  t,
                  i,
                  u,
                  l,
                  f
                );
            }
        t = c, a = n, l = b, h != null ? Fa(e, !!a, h, !1) : !!l != !!a && (t != null ? Fa(e, !!a, t, !0) : Fa(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        b = h = null;
        for (c in a)
          if (i = a[c], a.hasOwnProperty(c) && i != null && !l.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                oe(e, t, c, null, l, i);
            }
        for (n in l)
          if (i = l[n], u = a[n], l.hasOwnProperty(n) && (i != null || u != null))
            switch (n) {
              case "value":
                h = i;
                break;
              case "defaultValue":
                b = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(s(91));
                break;
              default:
                i !== u && oe(e, t, n, i, l, u);
            }
        kf(e, h, b);
        return;
      case "option":
        for (var T in a)
          if (h = a[T], a.hasOwnProperty(T) && h != null && !l.hasOwnProperty(T))
            switch (T) {
              case "selected":
                e.selected = !1;
                break;
              default:
                oe(
                  e,
                  t,
                  T,
                  null,
                  l,
                  h
                );
            }
        for (f in l)
          if (h = l[f], b = a[f], l.hasOwnProperty(f) && h !== b && (h != null || b != null))
            switch (f) {
              case "selected":
                e.selected = h && typeof h != "function" && typeof h != "symbol";
                break;
              default:
                oe(
                  e,
                  t,
                  f,
                  h,
                  l,
                  b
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
        for (var k in a)
          h = a[k], a.hasOwnProperty(k) && h != null && !l.hasOwnProperty(k) && oe(e, t, k, null, l, h);
        for (o in l)
          if (h = l[o], b = a[o], l.hasOwnProperty(o) && h !== b && (h != null || b != null))
            switch (o) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(s(137, t));
                break;
              default:
                oe(
                  e,
                  t,
                  o,
                  h,
                  l,
                  b
                );
            }
        return;
      default:
        if (an(t)) {
          for (var he in a)
            h = a[he], a.hasOwnProperty(he) && h !== void 0 && !l.hasOwnProperty(he) && Xc(
              e,
              t,
              he,
              void 0,
              l,
              h
            );
          for (y in l)
            h = l[y], b = a[y], !l.hasOwnProperty(y) || h === b || h === void 0 && b === void 0 || Xc(
              e,
              t,
              y,
              h,
              l,
              b
            );
          return;
        }
    }
    for (var r in a)
      h = a[r], a.hasOwnProperty(r) && h != null && !l.hasOwnProperty(r) && oe(e, t, r, null, l, h);
    for (S in l)
      h = l[S], b = a[S], !l.hasOwnProperty(S) || h === b || h == null && b == null || oe(e, t, S, h, l, b);
  }
  function Qr(e) {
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
  function O0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var i = a[l], u = i.transferSize, n = i.initiatorType, c = i.duration;
        if (u && c && Qr(n)) {
          for (n = 0, c = i.responseEnd, l += 1; l < a.length; l++) {
            var f = a[l], o = f.startTime;
            if (o > c) break;
            var y = f.transferSize, S = f.initiatorType;
            y && Qr(S) && (f = f.responseEnd, n += y * (f < c ? 1 : (c - o) / (f - o)));
          }
          if (--l, t += 8 * (u + n) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Zc = null, Vc = null;
  function Tu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Gr(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Xr(e, t) {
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
  function Lc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Kc = null;
  function C0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Kc ? !1 : (Kc = e, !0) : (Kc = null, !1);
  }
  var Zr = typeof setTimeout == "function" ? setTimeout : void 0, B0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Vr = typeof Promise == "function" ? Promise : void 0, U0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Vr < "u" ? function(e) {
    return Vr.resolve(null).then(e).catch(H0);
  } : Zr;
  function H0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ya(e) {
    return e === "head";
  }
  function Lr(e, t) {
    var a = t, l = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(i), Tl(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          oi(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, oi(a);
          for (var u = a.firstChild; u; ) {
            var n = u.nextSibling, c = u.nodeName;
            u[Ul] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = n;
          }
        } else
          a === "body" && oi(e.ownerDocument.body);
      a = i;
    } while (a);
    Tl(t);
  }
  function Kr(e, t) {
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
  function Jc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Jc(a), Iu(a);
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
  function N0(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var i = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ul])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Et(e.nextSibling), e === null) break;
    }
    return null;
  }
  function R0(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Et(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jr(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Et(e.nextSibling), e === null)) return null;
    return e;
  }
  function Fc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Wc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function x0(e, t) {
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
  function Et(e) {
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
  var $c = null;
  function Fr(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return Et(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Wr(e) {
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
  function $r(e, t, a) {
    switch (t = Tu(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(s(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(s(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function oi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Iu(e);
  }
  var zt = /* @__PURE__ */ new Map(), Ir = /* @__PURE__ */ new Set();
  function Mu(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var It = E.d;
  E.d = {
    f: k0,
    r: j0,
    D: q0,
    C: Y0,
    L: Q0,
    m: G0,
    X: Z0,
    S: X0,
    M: V0
  };
  function k0() {
    var e = It.f(), t = vu();
    return e || t;
  }
  function j0(e) {
    var t = La(e);
    t !== null && t.tag === 5 && t.type === "form" ? hd(t) : It.r(e);
  }
  var El = typeof document > "u" ? null : document;
  function Pr(e, t, a) {
    var l = El;
    if (l && typeof t == "string" && t) {
      var i = pt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), Ir.has(i) || (Ir.add(i), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(i) === null && (t = l.createElement("link"), Ge(t, "link", e), Re(t), l.head.appendChild(t)));
    }
  }
  function q0(e) {
    It.D(e), Pr("dns-prefetch", e, null);
  }
  function Y0(e, t) {
    It.C(e, t), Pr("preconnect", e, t);
  }
  function Q0(e, t, a) {
    It.L(e, t, a);
    var l = El;
    if (l && e && t) {
      var i = 'link[rel="preload"][as="' + pt(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + pt(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + pt(
        a.imageSizes
      ) + '"]')) : i += '[href="' + pt(e) + '"]';
      var u = i;
      switch (t) {
        case "style":
          u = zl(e);
          break;
        case "script":
          u = Dl(e);
      }
      zt.has(u) || (e = M(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), zt.set(u, e), l.querySelector(i) !== null || t === "style" && l.querySelector(hi(u)) || t === "script" && l.querySelector(bi(u)) || (t = l.createElement("link"), Ge(t, "link", e), Re(t), l.head.appendChild(t)));
    }
  }
  function G0(e, t) {
    It.m(e, t);
    var a = El;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + pt(l) + '"][href="' + pt(e) + '"]', u = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Dl(e);
      }
      if (!zt.has(u) && (e = M({ rel: "modulepreload", href: e }, t), zt.set(u, e), a.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(bi(u)))
              return;
        }
        l = a.createElement("link"), Ge(l, "link", e), Re(l), a.head.appendChild(l);
      }
    }
  }
  function X0(e, t, a) {
    It.S(e, t, a);
    var l = El;
    if (l && e) {
      var i = Ka(l).hoistableStyles, u = zl(e);
      t = t || "default";
      var n = i.get(u);
      if (!n) {
        var c = { loading: 0, preload: null };
        if (n = l.querySelector(
          hi(u)
        ))
          c.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = zt.get(u)) && Ic(e, a);
          var f = n = l.createElement("link");
          Re(f), Ge(f, "link", e), f._p = new Promise(function(o, y) {
            f.onload = o, f.onerror = y;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Ou(n, t, l);
        }
        n = {
          type: "stylesheet",
          instance: n,
          count: 1,
          state: c
        }, i.set(u, n);
      }
    }
  }
  function Z0(e, t) {
    It.X(e, t);
    var a = El;
    if (a && e) {
      var l = Ka(a).hoistableScripts, i = Dl(e), u = l.get(i);
      u || (u = a.querySelector(bi(i)), u || (e = M({ src: e, async: !0 }, t), (t = zt.get(i)) && Pc(e, t), u = a.createElement("script"), Re(u), Ge(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(i, u));
    }
  }
  function V0(e, t) {
    It.M(e, t);
    var a = El;
    if (a && e) {
      var l = Ka(a).hoistableScripts, i = Dl(e), u = l.get(i);
      u || (u = a.querySelector(bi(i)), u || (e = M({ src: e, async: !0, type: "module" }, t), (t = zt.get(i)) && Pc(e, t), u = a.createElement("script"), Re(u), Ge(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(i, u));
    }
  }
  function es(e, t, a, l) {
    var i = (i = J.current) ? Mu(i) : null;
    if (!i) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = zl(a.href), a = Ka(
          i
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = zl(a.href);
          var u = Ka(
            i
          ).hoistableStyles, n = u.get(e);
          if (n || (i = i.ownerDocument || i, n = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, n), (u = i.querySelector(
            hi(e)
          )) && !u._p && (n.instance = u, n.state.loading = 5), zt.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, zt.set(e, a), u || L0(
            i,
            e,
            a,
            n.state
          ))), t && l === null)
            throw Error(s(528, ""));
          return n;
        }
        if (t && l !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Dl(a), a = Ka(
          i
        ).hoistableScripts, l = a.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, e));
    }
  }
  function zl(e) {
    return 'href="' + pt(e) + '"';
  }
  function hi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ts(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function L0(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), Ge(t, "link", a), Re(t), e.head.appendChild(t));
  }
  function Dl(e) {
    return '[src="' + pt(e) + '"]';
  }
  function bi(e) {
    return "script[async]" + e;
  }
  function as(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + pt(a.href) + '"]'
          );
          if (l)
            return t.instance = l, Re(l), l;
          var i = M({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Re(l), Ge(l, "style", i), Ou(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          i = zl(a.href);
          var u = e.querySelector(
            hi(i)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Re(u), u;
          l = ts(a), (i = zt.get(i)) && Ic(l, i), u = (e.ownerDocument || e).createElement("link"), Re(u);
          var n = u;
          return n._p = new Promise(function(c, f) {
            n.onload = c, n.onerror = f;
          }), Ge(u, "link", l), t.state.loading |= 4, Ou(u, a.precedence, e), t.instance = u;
        case "script":
          return u = Dl(a.src), (i = e.querySelector(
            bi(u)
          )) ? (t.instance = i, Re(i), i) : (l = a, (i = zt.get(u)) && (l = M({}, a), Pc(l, i)), e = e.ownerDocument || e, i = e.createElement("script"), Re(i), Ge(i, "link", l), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Ou(l, a.precedence, e));
    return t.instance;
  }
  function Ou(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = l.length ? l[l.length - 1] : null, u = i, n = 0; n < l.length; n++) {
      var c = l[n];
      if (c.dataset.precedence === t) u = c;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Ic(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Pc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Cu = null;
  function ls(e, t, a) {
    if (Cu === null) {
      var l = /* @__PURE__ */ new Map(), i = Cu = /* @__PURE__ */ new Map();
      i.set(a, l);
    } else
      i = Cu, l = i.get(a), l || (l = /* @__PURE__ */ new Map(), i.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), i = 0; i < a.length; i++) {
      var u = a[i];
      if (!(u[Ul] || u[je] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var n = u.getAttribute(t) || "";
        n = e + n;
        var c = l.get(n);
        c ? c.push(u) : l.set(n, [u]);
      }
    }
    return l;
  }
  function is(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function K0(e, t, a) {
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
  function us(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function J0(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = zl(l.href), u = t.querySelector(
          hi(i)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Bu.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, Re(u);
          return;
        }
        u = t.ownerDocument || t, l = ts(l), (i = zt.get(i)) && Ic(l, i), u = u.createElement("link"), Re(u);
        var n = u;
        n._p = new Promise(function(c, f) {
          n.onload = c, n.onerror = f;
        }), Ge(u, "link", l), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Bu.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var ef = 0;
  function F0(e, t) {
    return e.stylesheets && e.count === 0 && Hu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Hu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ef === 0 && (ef = 62500 * O0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Hu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > ef ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function Bu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Hu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Uu = null;
  function Hu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Uu = /* @__PURE__ */ new Map(), t.forEach(W0, e), Uu = null, Bu.call(e));
  }
  function W0(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Uu.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Uu.set(e, a);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var n = i[u];
          (n.nodeName === "LINK" || n.getAttribute("media") !== "not all") && (a.set(n.dataset.precedence, n), l = n);
        }
        l && a.set(null, l);
      }
      i = t.instance, n = i.getAttribute("data-precedence"), u = a.get(n) || l, u === l && a.set(null, i), a.set(n, i), this.count++, l = Bu.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), u ? u.parentNode.insertBefore(i, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var pi = {
    $$typeof: Y,
    Provider: null,
    Consumer: null,
    _currentValue: N,
    _currentValue2: N,
    _threadCount: 0
  };
  function $0(e, t, a, l, i, u, n, c, f) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ju(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ju(0), this.hiddenUpdates = Ju(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = n, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ns(e, t, a, l, i, u, n, c, f, o, y, S) {
    return e = new $0(
      e,
      t,
      a,
      n,
      f,
      o,
      y,
      S,
      c
    ), t = 1, u === !0 && (t |= 24), u = ft(3, null, null, t), e.current = u, u.stateNode = e, t = Hn(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, kn(u), e;
  }
  function cs(e) {
    return e ? (e = ll, e) : ll;
  }
  function fs(e, t, a, l, i, u) {
    i = cs(i), l.context === null ? l.context = i : l.pendingContext = i, l = ca(t), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = fa(e, l, t), a !== null && (et(a, e, t), Fl(a, e, t));
  }
  function ms(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function tf(e, t) {
    ms(e, t), (e = e.alternate) && ms(e, t);
  }
  function ds(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ba(e, 67108864);
      t !== null && et(t, e, 67108864), tf(e, 67108864);
    }
  }
  function rs(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = gt();
      t = Fu(t);
      var a = Ba(e, t);
      a !== null && et(a, e, t), tf(e, t);
    }
  }
  var Nu = !0;
  function I0(e, t, a, l) {
    var i = p.T;
    p.T = null;
    var u = E.p;
    try {
      E.p = 2, af(e, t, a, l);
    } finally {
      E.p = u, p.T = i;
    }
  }
  function P0(e, t, a, l) {
    var i = p.T;
    p.T = null;
    var u = E.p;
    try {
      E.p = 8, af(e, t, a, l);
    } finally {
      E.p = u, p.T = i;
    }
  }
  function af(e, t, a, l) {
    if (Nu) {
      var i = lf(l);
      if (i === null)
        Gc(
          e,
          t,
          l,
          Ru,
          a
        ), gs(e, l);
      else if (to(
        i,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (gs(e, l), t & 4 && -1 < eo.indexOf(e)) {
        for (; i !== null; ) {
          var u = La(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var n = Da(u.pendingLanes);
                  if (n !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; n; ) {
                      var f = 1 << 31 - nt(n);
                      c.entanglements[1] |= f, n &= ~f;
                    }
                    Ht(u), (ue & 6) === 0 && (pu = it() + 500, ri(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Ba(u, 2), c !== null && et(c, u, 2), vu(), tf(u, 2);
            }
          if (u = lf(l), u === null && Gc(
            e,
            t,
            l,
            Ru,
            a
          ), u === i) break;
          i = u;
        }
        i !== null && l.stopPropagation();
      } else
        Gc(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function lf(e) {
    return e = un(e), uf(e);
  }
  var Ru = null;
  function uf(e) {
    if (Ru = null, e = Va(e), e !== null) {
      var t = $(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = ae(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = L(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ru = e, null;
  }
  function ss(e) {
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
        switch (qs()) {
          case Sf:
            return 2;
          case wf:
            return 8;
          case Ei:
          case Ys:
            return 32;
          case _f:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var nf = !1, va = null, Sa = null, wa = null, yi = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), _a = [], eo = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function gs(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        va = null;
        break;
      case "dragenter":
      case "dragleave":
        Sa = null;
        break;
      case "mouseover":
      case "mouseout":
        wa = null;
        break;
      case "pointerover":
      case "pointerout":
        yi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vi.delete(t.pointerId);
    }
  }
  function Si(e, t, a, l, i, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [i]
    }, t !== null && (t = La(t), t !== null && ds(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function to(e, t, a, l, i) {
    switch (t) {
      case "focusin":
        return va = Si(
          va,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "dragenter":
        return Sa = Si(
          Sa,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "mouseover":
        return wa = Si(
          wa,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return yi.set(
          u,
          Si(
            yi.get(u) || null,
            e,
            t,
            a,
            l,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, vi.set(
          u,
          Si(
            vi.get(u) || null,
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
  function os(e) {
    var t = Va(e.target);
    if (t !== null) {
      var a = $(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = ae(a), t !== null) {
            e.blockedOn = t, Mf(e.priority, function() {
              rs(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = L(a), t !== null) {
            e.blockedOn = t, Mf(e.priority, function() {
              rs(a);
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
  function xu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = lf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        ln = l, a.target.dispatchEvent(l), ln = null;
      } else
        return t = La(a), t !== null && ds(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function hs(e, t, a) {
    xu(e) && a.delete(t);
  }
  function ao() {
    nf = !1, va !== null && xu(va) && (va = null), Sa !== null && xu(Sa) && (Sa = null), wa !== null && xu(wa) && (wa = null), yi.forEach(hs), vi.forEach(hs);
  }
  function ku(e, t) {
    e.blockedOn === t && (e.blockedOn = null, nf || (nf = !0, A.unstable_scheduleCallback(
      A.unstable_NormalPriority,
      ao
    )));
  }
  var ju = null;
  function bs(e) {
    ju !== e && (ju = e, A.unstable_scheduleCallback(
      A.unstable_NormalPriority,
      function() {
        ju === e && (ju = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], i = e[t + 2];
          if (typeof l != "function") {
            if (uf(l || a) === null)
              continue;
            break;
          }
          var u = La(a);
          u !== null && (e.splice(t, 3), t -= 3, lc(
            u,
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
  function Tl(e) {
    function t(f) {
      return ku(f, e);
    }
    va !== null && ku(va, e), Sa !== null && ku(Sa, e), wa !== null && ku(wa, e), yi.forEach(t), vi.forEach(t);
    for (var a = 0; a < _a.length; a++) {
      var l = _a[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < _a.length && (a = _a[0], a.blockedOn === null); )
      os(a), a.blockedOn === null && _a.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var i = a[l], u = a[l + 1], n = i[Je] || null;
        if (typeof u == "function")
          n || bs(a);
        else if (n) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, n = u[Je] || null)
              c = n.formAction;
            else if (uf(i) !== null) continue;
          } else c = n.action;
          typeof c == "function" ? a[l + 1] = c : (a.splice(l, 3), l -= 3), bs(a);
        }
      }
  }
  function ps() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(n) {
            return i = n;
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function cf(e) {
    this._internalRoot = e;
  }
  qu.prototype.render = cf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var a = t.current, l = gt();
    fs(a, l, e, t, null, null);
  }, qu.prototype.unmount = cf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      fs(e.current, 2, null, e, null, null), vu(), t[Za] = null;
    }
  };
  function qu(e) {
    this._internalRoot = e;
  }
  qu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Tf();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < _a.length && t !== 0 && t < _a[a].priority; a++) ;
      _a.splice(a, 0, e), a === 0 && os(e);
    }
  };
  var ys = j.version;
  if (ys !== "19.2.0")
    throw Error(
      s(
        527,
        ys,
        "19.2.0"
      )
    );
  E.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = w(t), e = e !== null ? B(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var lo = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: p,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yu.isDisabled && Yu.supportsFiber)
      try {
        Ol = Yu.inject(
          lo
        ), ut = Yu;
      } catch {
      }
  }
  return _i.createRoot = function(e, t) {
    if (!H(e)) throw Error(s(299));
    var a = !1, l = "", i = zd, u = Dd, n = Td;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (n = t.onRecoverableError)), t = ns(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      i,
      u,
      n,
      ps
    ), e[Za] = t.current, Qc(e), new cf(t);
  }, _i.hydrateRoot = function(e, t, a) {
    if (!H(e)) throw Error(s(299));
    var l = !1, i = "", u = zd, n = Dd, c = Td, f = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (n = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), t = ns(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      i,
      f,
      u,
      n,
      c,
      ps
    ), t.context = cs(null), a = t.current, l = gt(), l = Fu(l), i = ca(l), i.callback = null, fa(a, i, l), a = l, t.current.lanes = a, Bl(t, a), Ht(t), e[Za] = t.current, Qc(e), new qu(t);
  }, _i.version = "19.2.0", _i;
}
var Ms;
function oo() {
  if (Ms) return df.exports;
  Ms = 1;
  function A() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A);
      } catch (j) {
        console.error(j);
      }
  }
  return A(), df.exports = go(), df.exports;
}
var ho = oo();
const bo = /* @__PURE__ */ JSON.parse('[{"id":"mechanical","title":"机械模式","pairs":[{"id":"home","title":"双表盘首页","dark":{"image":"/runtime/media/tank-cluster/mechanical/home-dark.webp","source":"1.机械模式/1_标注/1.2通用标注/preview/本地功能-52-首页.png"},"light":{"image":"/runtime/media/tank-cluster/mechanical/home-light.webp","source":"1.机械模式/1_标注/1.2通用标注/preview/本地功能-34-首页.png"}},{"id":"hybrid","title":"混动表盘","dark":{"image":"/runtime/media/tank-cluster/mechanical/hybrid-dark.webp","source":"1.机械模式/1_标注/1.1车型分类/preview/本地功能-66-混动.png"},"light":{"image":"/runtime/media/tank-cluster/mechanical/hybrid-light.webp","source":"1.机械模式/1_标注/1.1车型分类/preview/本地功能-32-混动.png"}},{"id":"trip","title":"行车电脑","dark":{"image":"/runtime/media/tank-cluster/mechanical/trip-dark.webp","source":"1.机械模式/1_标注/1.3行车电脑/preview/行车电脑-71-行车电脑-bsg-p1.png"},"light":{"image":"/runtime/media/tank-cluster/mechanical/trip-light.webp","source":"1.机械模式/1_标注/1.3行车电脑/preview/行车电脑-2-行车电脑-bsg-p1.png"}},{"id":"energy","title":"能量回收","dark":{"image":"/runtime/media/tank-cluster/mechanical/energy-dark.webp","source":"1.机械模式/1_标注/1.2通用标注/preview/本地功能-58-能量回收.png"},"light":{"image":"/runtime/media/tank-cluster/mechanical/energy-light.webp","source":"1.机械模式/1_标注/1.2通用标注/preview/本地功能-36-能量回收.png"}},{"id":"charging","title":"充电中","dark":{"image":"/runtime/media/tank-cluster/mechanical/charging-dark.webp","source":"1.机械模式/1_标注/1.2通用标注/preview/本地功能-62-充电卡片_正在充电中.png"},"light":{"image":"/runtime/media/tank-cluster/mechanical/charging-light.webp","source":"1.机械模式/1_标注/1.2通用标注/preview/本地功能-40-充电卡片_正在充电中.png"}}]},{"id":"offroad","title":"越野模式","pairs":[{"id":"home","title":"燃油车型首页","dark":{"image":"/runtime/media/tank-cluster/offroad/home-dark.webp","source":"2.越野模式/1.标注/1.1车型分类/preview/越野模式-43-越野模式_纯油.png"},"light":{"image":"/runtime/media/tank-cluster/offroad/home-light.webp","source":"2.越野模式/1.标注/1.1车型分类/preview/越野模式-45-越野模式_纯油.png"}},{"id":"trip","title":"海拔与气压","dark":{"image":"/runtime/media/tank-cluster/offroad/trip-dark.webp","source":"2.越野模式/1.标注/1.2行车电脑/preview/越野模式-21-越野模式_行车电脑p1.png"},"light":{"image":"/runtime/media/tank-cluster/offroad/trip-light.webp","source":"2.越野模式/1.标注/1.2行车电脑/preview/越野模式-10-越野模式_行车电脑p1.png"}},{"id":"trip-p6","title":"瞬时油耗","dark":{"image":"/runtime/media/tank-cluster/offroad/trip-p6-dark.webp","source":"2.越野模式/1.标注/1.2行车电脑/preview/越野模式-17-越野模式_行车电脑p6.png"},"light":{"image":"/runtime/media/tank-cluster/offroad/trip-p6-light.webp","source":"2.越野模式/1.标注/1.2行车电脑/preview/越野模式-7-越野模式_行车电脑p6.png"}},{"id":"scene","title":"场景切换","dark":{"image":"/runtime/media/tank-cluster/offroad/scene-dark.webp","source":"2.越野模式/1.标注/1.3互动模块/preview/越野模式-31-越野模式_场景模式.png"},"light":{"image":"/runtime/media/tank-cluster/offroad/scene-light.webp","source":"2.越野模式/1.标注/1.3互动模块/preview/越野模式-28-越野模式_场景模式.png"}}]},{"id":"guidance","title":"指引模式","pairs":[{"id":"home","title":"车道级导航","dark":{"image":"/runtime/media/tank-cluster/guidance/home-dark.webp","source":"3.指引模式/标注/preview/指引模式-5-指引模式_默认.png"},"light":{"image":"/runtime/media/tank-cluster/guidance/home-light.webp","source":"3.指引模式/标注/preview/指引模式-5-指引模式_默认.png"}},{"id":"trip","title":"行车电脑","dark":{"image":"/runtime/media/tank-cluster/guidance/trip-dark.webp","source":"3.指引模式/标注/preview/指引模式-6-指引模式_行车电脑.png"},"light":{"image":"/runtime/media/tank-cluster/guidance/trip-light.webp","source":"3.指引模式/标注/preview/指引模式-6-指引模式_行车电脑.png"}},{"id":"exit","title":"出口指引","dark":{"image":"/runtime/media/tank-cluster/guidance/exit-dark.webp","source":"3.指引模式/标注/preview/指引模式-13-指引模式_引导信息_出口信息.png"},"light":{"image":"/runtime/media/tank-cluster/guidance/exit-light.webp","source":"3.指引模式/标注/preview/指引模式-12-指引模式_引导信息_出口信息.png"}},{"id":"media","title":"导航与音乐","dark":{"image":"/runtime/media/tank-cluster/guidance/media-dark.webp","source":"3.指引模式/标注/preview/指引模式-12-指引模式_媒体.png"},"light":{"image":"/runtime/media/tank-cluster/guidance/media-light.webp","source":"3.指引模式/标注/preview/指引模式-10-指引模式_媒体.png"}}]},{"id":"classic","title":"经典模式","pairs":[{"id":"home","title":"经典双表盘","dark":{"image":"/runtime/media/tank-cluster/classic/home-dark.webp","source":"4.经典模式/1.标注/1.本地功能/preview/本地功能-3-首页.png"},"light":{"image":"/runtime/media/tank-cluster/classic/home-light.webp","source":"4.经典模式/1.标注/1.经典模式/1.本地功能/preview/本地功能-1-首页.png"}},{"id":"idle","title":"零车速","dark":{"image":"/runtime/media/tank-cluster/classic/idle-dark.webp","source":"4.经典模式/1.标注/1.本地功能/preview/本地功能-4-首页_车速为0.png"},"light":{"image":"/runtime/media/tank-cluster/classic/idle-light.webp","source":"4.经典模式/1.标注/1.经典模式/1.本地功能/preview/本地功能-6-首页_车速为0.png"}},{"id":"power","title":"能量输出","dark":{"image":"/runtime/media/tank-cluster/classic/power-dark.webp","source":"4.经典模式/1.标注/1.本地功能/preview/本地功能-6-功率.png"},"light":{"image":"/runtime/media/tank-cluster/classic/power-light.webp","source":"4.经典模式/1.标注/1.经典模式/1.本地功能/preview/本地功能-2-功率.png"}},{"id":"energy","title":"能量回收","dark":{"image":"/runtime/media/tank-cluster/classic/energy-dark.webp","source":"4.经典模式/1.标注/1.本地功能/preview/本地功能-8-能量回收.png"},"light":{"image":"/runtime/media/tank-cluster/classic/energy-light.webp","source":"4.经典模式/1.标注/1.经典模式/1.本地功能/preview/本地功能-4-能量回收.png"}},{"id":"regen100","title":"最大能量回收","dark":{"image":"/runtime/media/tank-cluster/classic/regen100-dark.webp","source":"4.经典模式/1.标注/1.本地功能/preview/本地功能-9-能量回收-100.png"},"light":{"image":"/runtime/media/tank-cluster/classic/regen100-light.webp","source":"4.经典模式/1.标注/1.经典模式/1.本地功能/preview/本地功能-5-能量回收-100.png"}}]},{"id":"mechanical-sketch","title":"机械仪表 · 原稿精选","pairs":[{"id":"dial-navigation","title":"双表盘导航指引","dark":{"image":"/runtime/media/tank-cluster/mechanical-sketch/dial-navigation-dark.webp","source":"P03_机械仪表_20210526.sketch / 指引模式 / 经典模式_导航","layerId":"F37582C1-E103-4494-9AC7-D0F2D49C7400"},"light":{"image":"/runtime/media/tank-cluster/mechanical-sketch/dial-navigation-light.webp","source":"P03_机械仪表_light_20210526.sketch / 指引模式 / 经典模式_导航","layerId":"8261ED3F-987E-4C2A-939D-48B8A80B3989"}},{"id":"trailer-mode","title":"拖车模式","dark":{"image":"/runtime/media/tank-cluster/mechanical-sketch/trailer-mode-dark.webp","source":"P03_机械仪表_20210526.sketch / ADAS_拖车模式 / 拖车模式-开启","layerId":"4025889B-BD14-458F-950C-CF8C1A5278E0"},"light":{"image":"/runtime/media/tank-cluster/mechanical-sketch/trailer-mode-light.webp","source":"P03_机械仪表_light_20210526.sketch / ADAS_拖车模式 / 拖车模式-开启","layerId":"4025889B-BD14-458F-950C-CF8C1A5278E0"}},{"id":"trip-summary","title":"启动后行程统计","dark":{"image":"/runtime/media/tank-cluster/mechanical-sketch/trip-summary-dark.webp","source":"P03_机械仪表_20210526.sketch / 行车电脑 / 行车电脑-p2","layerId":"46F19FDD-6588-4B72-B11D-7C5AE38A7006"},"light":{"image":"/runtime/media/tank-cluster/mechanical-sketch/trip-summary-light.webp","source":"P03_机械仪表_light_20210526.sketch / 行车电脑 / 行车电脑-p2","layerId":"F5329CBB-298D-425F-9C68-AC82F6C32E15"}},{"id":"music-card","title":"仪表音乐卡片","dark":{"image":"/runtime/media/tank-cluster/mechanical-sketch/music-card-dark.webp","source":"P03_机械仪表_20210526.sketch / 互动模块 / 互动模式/音乐/播放","layerId":"71FA96B3-561B-4DF7-A57F-78ACFE163972"},"light":{"image":"/runtime/media/tank-cluster/mechanical-sketch/music-card-light.webp","source":"P03_机械仪表_light_20210526.sketch / 互动模块 / 互动模式/音乐/播放","layerId":"685C1376-144A-4F18-BED3-B68ABF2B1C8F"}}]},{"id":"classic-sketch","title":"经典模式 · 仪表交互","pairs":[{"id":"driver-enrollment","title":"驾驶员人脸录入","dark":{"image":"/runtime/media/tank-cluster/classic-sketch/driver-enrollment-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 本地功能 / DMS人脸录入中","layerId":"CB264213-75C8-4C35-848C-DA4DAA49B732"},"light":{"image":"/runtime/media/tank-cluster/classic-sketch/driver-enrollment-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 本地功能 / DMS人脸录入中","layerId":"C7EB245E-8A9E-44F2-B1D5-7E10161E00D3"}},{"id":"full-screen-charging","title":"全屏充电","dark":{"image":"/runtime/media/tank-cluster/classic-sketch/full-screen-charging-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 充电模式 / 充电模式-电量高","layerId":"1BE026AF-8D5E-423E-A1D5-85E5AAA4E7C6"},"light":{"image":"/runtime/media/tank-cluster/classic-sketch/full-screen-charging-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 充电模式 / 充电模式-电量高","layerId":"0CFE600C-CC6F-495B-BEBC-5EEAA13E89FF"}},{"id":"engine-readings","title":"温度与压力读数","dark":{"image":"/runtime/media/tank-cluster/classic-sketch/engine-readings-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 行车电脑 / 行车电脑-p9","layerId":"DF037658-1A84-493B-B6DF-45B1F5EA5013"},"light":{"image":"/runtime/media/tank-cluster/classic-sketch/engine-readings-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 行车电脑 / 行车电脑-p9","layerId":"A2B0A3DB-2887-465B-B220-D0BDE9B22CE0"}},{"id":"fm-radio","title":"FM 电台","dark":{"image":"/runtime/media/tank-cluster/classic-sketch/fm-radio-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 互动模块 / 互动模式/FM/播放","layerId":"F1760022-6B19-470A-9B99-8B4E5E2862F5"},"light":{"image":"/runtime/media/tank-cluster/classic-sketch/fm-radio-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 互动模块 / 互动模式/FM/播放","layerId":"2F408CCD-7E18-4BBF-9309-E5A72A0F76BC"}},{"id":"incoming-call","title":"来电卡片","dark":{"image":"/runtime/media/tank-cluster/classic-sketch/incoming-call-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 互动模块 / 互动模式/电话/来电","layerId":"720991D7-794F-42FD-91A1-1D4324E047C0"},"light":{"image":"/runtime/media/tank-cluster/classic-sketch/incoming-call-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 互动模块 / 互动模式/电话/来电","layerId":"5AB13885-0772-4824-BF81-9781A6F4A4D6"}}]},{"id":"classic-assistance-sketch","title":"经典模式 · 驾驶辅助","pairs":[{"id":"cruise-speed","title":"巡航车速设置","dark":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/cruise-speed-dark.webp","source":"P03_10.25Cluster_20210820.sketch / ADAS_智驾助手 / 智驾助手-巡航车速设置","layerId":"97BF2F5D-698D-462D-8C67-0DC486F8082A"},"light":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/cruise-speed-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / ADAS_智驾助手 / 智驾助手-巡航车速设置","layerId":"FACAA454-794A-432F-88BD-C73DBD257164"}},{"id":"follow-vehicle","title":"前车跟随","dark":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/follow-vehicle-dark.webp","source":"P03_10.25Cluster_20210820.sketch / ADAS_还原世界 / 驾驶辅助-跟车","layerId":"803A3D10-E901-4DF6-8EF2-A924B12D756C"},"light":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/follow-vehicle-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / ADAS_还原世界 / 驾驶辅助-跟车","layerId":"068B7555-CED6-4153-B283-83EB968DD2EC"}},{"id":"lane-change","title":"自动变道指引","dark":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/lane-change-dark.webp","source":"P03_10.25Cluster_20210820.sketch / ADAS_还原世界 / 驾驶辅助-自动变道-可变道","layerId":"B24D463A-E7B4-4392-AEB1-F4D8DB1D14C7"},"light":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/lane-change-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / ADAS_还原世界 / 驾驶辅助-自动变道-可变道","layerId":"D97295FD-D158-44C7-9C2C-313F5C8C2BBC"}},{"id":"traffic-cones","title":"锥桶道路还原","dark":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/traffic-cones-dark.webp","source":"P03_10.25Cluster_20210820.sketch / ADAS_还原世界 / 车道类型-锥桶","layerId":"65D89A2F-2468-4927-9884-1C4297475B06"},"light":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/traffic-cones-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / ADAS_还原世界 / 车道类型-锥桶","layerId":"823CF8BA-3266-4D75-8716-7CAA471E9148"}},{"id":"road-barrier","title":"围栏道路还原","dark":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/road-barrier-dark.webp","source":"P03_10.25Cluster_20210820.sketch / ADAS_还原世界 / 车道类型-围栏","layerId":"19DD5BF3-1B53-47D4-AD13-1E1EA9EC2DEC"},"light":{"image":"/runtime/media/tank-cluster/classic-assistance-sketch/road-barrier-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / ADAS_还原世界 / 车道类型-围栏","layerId":"09E14DE7-9555-4A25-B25C-E28E35BA4DAD"}}]},{"id":"classic-guidance-sketch","title":"经典模式 · 路线指引","pairs":[{"id":"map-recent-calls","title":"导航与最近通话","dark":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/map-recent-calls-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 指引模式 / 指引模式_最近通话","layerId":"D9F93F69-F0C4-4B0E-A4D6-309B382A1A86"},"light":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/map-recent-calls-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 指引模式 / 指引模式_最近通话","layerId":"59FD47EC-39D3-4120-AB94-1F2EE5807B2C"}},{"id":"destination-approach","title":"即将到达目的地","dark":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/destination-approach-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 指引模式 / 指引模式_引导信息_即将到达目的地","layerId":"852DEF99-FE5A-4674-BB1E-E2AA8D6952D7"},"light":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/destination-approach-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 指引模式 / 指引模式_引导信息_即将到达目的地","layerId":"81C70741-D5A9-40B2-9D99-838C45FDA7BF"}},{"id":"destination-building","title":"导航结束与目的地建筑","dark":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/destination-building-dark.webp","source":"P03_10.25Cluster_20210820.sketch / 指引模式 / 指引模式_引导信息_导航结束","layerId":"297E312F-D233-48B2-B15D-FAFCE6DA4DDB"},"light":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/destination-building-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / 指引模式 / 指引模式_引导信息_导航结束","layerId":"0A5F11B5-5D8A-4BCD-B1EF-D088F1F2C42B"}},{"id":"green-wave","title":"绿波车速引导","dark":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/green-wave-dark.webp","source":"P03_10.25Cluster_20210820.sketch / V2X弹窗 / V2X_绿波车速引导","layerId":"67743E2D-361F-4FA5-8D5A-8E3E19D4FD6E"},"light":{"image":"/runtime/media/tank-cluster/classic-guidance-sketch/green-wave-light.webp","source":"P03_10.25Cluster_202108113_light.sketch / V2X弹窗 / V2X_绿波车速引导","layerId":"1AB595D9-95CB-4D4F-9B28-B3E097764FF5"}}]}]'), po = [
  {
    id: "cluster",
    title: "仪表信息",
    cards: [
      {
        id: "driving",
        image: "/runtime/media/wey-gallery/cluster/driving.webp",
        label: "三位数车速与功率",
        source: {
          document: "cluster",
          page: "读数功能",
          layer: "HMI_reading_speed for phev&hev_三位数",
          id: "38B9CBC6-BE38-45DA-A327-C06161CF6C0A"
        }
      },
      {
        id: "media",
        image: "/runtime/media/wey-gallery/cluster/media.webp",
        label: "仪表音乐卡片",
        source: {
          document: "cluster",
          page: "PUI",
          layer: "HMI_card_media",
          id: "08F1F8AD-1894-4ABE-AD7F-449EFB4CA2E3"
        }
      },
      {
        id: "compass",
        image: "/runtime/media/wey-gallery/cluster/compass.webp",
        label: "行车电脑与指南针",
        source: {
          document: "cluster",
          page: "行车电脑",
          layer: "HMI_tripcomputer_group6 for ICE&PHEV_指南针",
          id: "407553EB-7906-4A98-A225-ADB5C9C7E4C5"
        }
      },
      {
        id: "charging",
        image: "/runtime/media/wey-gallery/cluster/charging.webp",
        label: "仪表充电模式",
        source: {
          document: "cluster",
          page: "充电模式",
          layer: "HMI_tripcomputer_group x_charging off_充电模式_正在充电",
          id: "E7B7F9D3-7BC8-46A5-B0A9-1D2CAD9FFCAC"
        }
      }
    ]
  },
  {
    id: "assistance",
    title: "驾驶辅助",
    cards: [
      {
        id: "acc-target",
        image: "/runtime/media/wey-gallery/assistance/acc-target.webp",
        label: "巡航辅助与目标车辆",
        source: {
          document: "cluster",
          page: "ADAS",
          layer: "ACC/纵向控制_主目标车辆绿色",
          id: "A05CFB3E-2F1D-4EC7-A150-329CD9658BBD"
        }
      },
      {
        id: "noh",
        image: "/runtime/media/wey-gallery/assistance/noh.webp",
        label: "导航辅助驾驶",
        source: {
          document: "cluster",
          page: "ADAS",
          layer: "NOH/开启",
          id: "58DD26E2-310C-4C29-8408-B37CD58CFDA2"
        }
      },
      {
        id: "lane-guide",
        image: "/runtime/media/wey-gallery/assistance/lane-guide.webp",
        label: "变道引导",
        source: {
          document: "cluster",
          page: "ADAS",
          layer: "NOH/左侧车道绿色光晕及绿色车道线闪烁_向左转向引导线转弯",
          id: "230D00F1-AA64-45BF-88C8-25A66A0C3145"
        }
      },
      {
        id: "lane-lines",
        image: "/runtime/media/wey-gallery/assistance/lane-lines.webp",
        label: "双虚线道路显示",
        source: {
          document: "cluster",
          page: "ADAS",
          layer: "车道线类型/双虚线",
          id: "6C9B9606-97AB-44D1-89FF-8D3248B10B01"
        }
      }
    ]
  },
  {
    id: "energy-flow",
    title: "中控能量流",
    cards: [
      {
        id: "electric-drive",
        image: "/runtime/media/wey-gallery/energy-flow/electric-drive.webp",
        label: "纯电前驱",
        source: {
          document: "energy",
          page: "能量流",
          layer: "12_纯电行驶-前驱",
          id: "F8D33BD5-227C-4EEF-8DC2-6241C992860E"
        }
      },
      {
        id: "regenerative-braking",
        image: "/runtime/media/wey-gallery/energy-flow/regenerative-braking.webp",
        label: "前后桥能量回收",
        source: {
          document: "energy",
          page: "能量流",
          layer: "09_前后桥能量回收",
          id: "23B14E70-C22F-4477-9B0A-C749DB1691F8"
        }
      },
      {
        id: "direct-drive",
        image: "/runtime/media/wey-gallery/energy-flow/direct-drive.webp",
        label: "发动机直驱",
        source: {
          document: "energy",
          page: "能量流",
          layer: "15_发动机直驱（电池放电）",
          id: "4187CBD6-4074-4011-B993-FCE23075CC44"
        }
      },
      {
        id: "fast-charging",
        image: "/runtime/media/wey-gallery/energy-flow/fast-charging.webp",
        label: "外接快速充电",
        source: {
          document: "energy",
          page: "能量流",
          layer: "33_外接充电（快充）",
          id: "2496B497-B9F0-4F57-A23A-BFCC0BD1A413"
        }
      },
      {
        id: "power-out",
        image: "/runtime/media/wey-gallery/energy-flow/power-out.webp",
        label: "外接放电",
        source: {
          document: "energy",
          page: "能量流",
          layer: "36_外接放电（电池放电）",
          id: "74AC631B-63BC-474A-A9DB-579D6C2C0384"
        }
      }
    ]
  },
  {
    id: "energy-assistant",
    title: "中控能耗助手",
    cards: [
      {
        id: "energy-overview",
        image: "/runtime/media/wey-gallery/energy-assistant/energy-overview.webp",
        label: "能耗总览",
        source: {
          document: "energy",
          page: "能耗助手",
          layer: "A1能耗总览PHEV",
          id: "6ABF0152-7E13-44BC-B2BF-D0172DC2C4E6"
        }
      },
      {
        id: "energy-trend",
        image: "/runtime/media/wey-gallery/energy-assistant/energy-trend.webp",
        label: "能耗趋势",
        source: {
          document: "energy",
          page: "能耗助手",
          layer: "A2能耗趋势 PHEV_10公里",
          id: "B293C4F9-E260-49CB-8759-92AC13D8354E"
        }
      },
      {
        id: "daily-consumption",
        image: "/runtime/media/wey-gallery/energy-assistant/daily-consumption.webp",
        label: "日能耗数据",
        source: {
          document: "energy",
          page: "能耗助手",
          layer: "A2能耗数据 PHEV_日",
          id: "365B76E6-CEAC-4864-88C4-5F1475350E89"
        }
      },
      {
        id: "charging-management",
        image: "/runtime/media/wey-gallery/energy-assistant/charging-management.webp",
        label: "充电管理",
        source: {
          document: "energy",
          page: "能耗助手",
          layer: "A3_充电管理",
          id: "62C55E89-F284-478A-BF68-F71DEF87B275"
        }
      },
      {
        id: "scheduled-charging",
        image: "/runtime/media/wey-gallery/energy-assistant/scheduled-charging.webp",
        label: "预约充电",
        source: {
          document: "energy",
          page: "能耗助手",
          layer: "A3_2充电管理_预约弹窗_单次",
          id: "973EA30E-BA0A-4A4B-A1EE-6FA7F4799338"
        }
      }
    ]
  }
], yo = [
  {
    id: "desktop",
    title: "桌面",
    pairs: [
      {
        id: "dashboard",
        title: "卡片式桌面",
        dark: {
          image: "/runtime/media/maxus-sk85/desktop/dashboard-dark.webp",
          source: "深色画板 726:86447"
        },
        light: {
          image: "/runtime/media/maxus-sk85/desktop/dashboard-light.webp",
          source: "浅色画板 726:86447"
        }
      },
      {
        id: "immersive",
        title: "沉浸式歌词桌面",
        dark: {
          image: "/runtime/media/maxus-sk85/desktop/immersive-dark.webp",
          source: "深色画板 719:107982"
        },
        light: {
          image: "/runtime/media/maxus-sk85/desktop/immersive-light.webp",
          source: "浅色画板 719:107982"
        }
      }
    ]
  },
  {
    id: "settings",
    title: "车辆与系统设置",
    pairs: [
      {
        id: "driving",
        title: "驾驶操控",
        dark: {
          image: "/runtime/media/maxus-sk85/settings/driving-dark.webp",
          source: "深色画板 1788:22130"
        },
        light: {
          image: "/runtime/media/maxus-sk85/settings/driving-light.webp",
          source: "浅色画板 1788:22130"
        }
      },
      {
        id: "wallpaper",
        title: "壁纸设置",
        dark: {
          image: "/runtime/media/maxus-sk85/settings/wallpaper-dark.webp",
          source: "深色画板 1800:52801"
        },
        light: {
          image: "/runtime/media/maxus-sk85/settings/wallpaper-light.webp",
          source: "浅色画板 1800:52801"
        }
      }
    ]
  },
  {
    id: "climate",
    title: "空调",
    pairs: [
      {
        id: "seat-heating",
        title: "空调与座椅加热",
        dark: {
          image: "/runtime/media/maxus-sk85/climate/seat-heating-dark.webp",
          source: "深色画板 127:8010"
        },
        light: {
          image: "/runtime/media/maxus-sk85/climate/seat-heating-light.webp",
          source: "浅色画板 127:8010"
        }
      },
      {
        id: "quick-etc",
        title: "空调快捷调温",
        dark: {
          image: "/runtime/media/maxus-sk85/climate/quick-etc-dark.webp",
          source: "深色画板 2124:8368"
        },
        light: {
          image: "/runtime/media/maxus-sk85/climate/quick-etc-light.webp",
          source: "浅色画板 376:9742"
        }
      }
    ]
  },
  {
    id: "music",
    title: "音乐",
    pairs: [
      {
        id: "bluetooth",
        title: "蓝牙音乐播放",
        dark: {
          image: "/runtime/media/maxus-sk85/music/bluetooth-dark.webp",
          source: "深色画板 349:33177"
        },
        light: {
          image: "/runtime/media/maxus-sk85/music/bluetooth-light.webp",
          source: "浅色画板 349:33177"
        }
      },
      {
        id: "fm",
        title: "FM 收音机",
        dark: {
          image: "/runtime/media/maxus-sk85/music/fm-dark.webp",
          source: "深色画板 349:34056"
        },
        light: {
          image: "/runtime/media/maxus-sk85/music/fm-light.webp",
          source: "浅色画板 349:34056"
        }
      }
    ]
  },
  {
    id: "phone",
    title: "蓝牙电话",
    pairs: [
      {
        id: "contacts",
        title: "联系人",
        dark: {
          image: "/runtime/media/maxus-sk85/phone/contacts-dark.webp",
          source: "深色画板 231:9039"
        },
        light: {
          image: "/runtime/media/maxus-sk85/phone/contacts-light.webp",
          source: "浅色画板 231:9039"
        }
      },
      {
        id: "incoming",
        title: "来电界面",
        dark: {
          image: "/runtime/media/maxus-sk85/phone/incoming-dark.webp",
          source: "深色画板 231:9381"
        },
        light: {
          image: "/runtime/media/maxus-sk85/phone/incoming-light.webp",
          source: "浅色画板 231:9381"
        }
      }
    ]
  },
  {
    id: "connect",
    title: "手机互联",
    pairs: [
      {
        id: "device-management",
        title: "手机设备管理",
        dark: {
          image: "/runtime/media/maxus-sk85/connect/device-management-dark.webp",
          source: "深色画板 0:197"
        },
        light: {
          image: "/runtime/media/maxus-sk85/connect/device-management-light.webp",
          source: "浅色画板 0:197"
        }
      },
      {
        id: "hicar",
        title: "HiCar 手机桌面",
        dark: {
          image: "/runtime/media/maxus-sk85/connect/hicar-dark.webp",
          source: "深色画板 2255:20523"
        },
        light: {
          image: "/runtime/media/maxus-sk85/connect/hicar-light.webp",
          source: "浅色画板 511:27398"
        }
      }
    ]
  },
  {
    id: "controls",
    title: "集控",
    pairs: [
      {
        id: "main",
        title: "集控中心",
        dark: {
          image: "/runtime/media/maxus-sk85/controls/main-dark.webp",
          source: "深色画板 198:10165"
        },
        light: {
          image: "/runtime/media/maxus-sk85/controls/main-light.webp",
          source: "浅色画板 198:10165"
        }
      },
      {
        id: "volume",
        title: "音量调节",
        dark: {
          image: "/runtime/media/maxus-sk85/controls/volume-dark.webp",
          source: "深色画板 2043:12140"
        },
        light: {
          image: "/runtime/media/maxus-sk85/controls/volume-light.webp",
          source: "浅色画板 198:16526"
        }
      }
    ]
  },
  {
    id: "parking",
    title: "泊车影像",
    pairs: [
      {
        id: "rearview",
        title: "泊车影像主界面",
        dark: {
          image: "/runtime/media/maxus-sk85/parking/rearview-dark.webp",
          source: "深色画板 19:520"
        },
        light: {
          image: "/runtime/media/maxus-sk85/parking/rearview-light.webp",
          source: "浅色画板 19:520"
        }
      },
      {
        id: "rearview-settings",
        title: "泊车影像设置",
        dark: {
          image: "/runtime/media/maxus-sk85/parking/rearview-settings-dark.webp",
          source: "深色画板 2067:5547"
        },
        light: {
          image: "/runtime/media/maxus-sk85/parking/rearview-settings-light.webp",
          source: "浅色画板 282:19653"
        }
      }
    ]
  },
  {
    id: "surround",
    title: "全景影像",
    pairs: [
      {
        id: "front",
        title: "全景前视",
        dark: {
          image: "/runtime/media/maxus-sk85/surround/front-dark.webp",
          source: "深色画板 12:19477"
        },
        light: {
          image: "/runtime/media/maxus-sk85/surround/front-light.webp",
          source: "浅色画板 12:19477"
        }
      },
      {
        id: "turn-view",
        title: "转向触发全景小卡",
        dark: {
          image: "/runtime/media/maxus-sk85/surround/turn-view-dark.webp",
          source: "深色画板 2129:11306"
        },
        light: {
          image: "/runtime/media/maxus-sk85/surround/turn-view-light.webp",
          source: "浅色画板 569:9447"
        }
      }
    ]
  },
  {
    id: "video",
    title: "USB 视频",
    pairs: [
      {
        id: "playback",
        title: "视频播放",
        dark: {
          image: "/runtime/media/maxus-sk85/video/playback-dark.webp",
          source: "深色画板 237:5745"
        },
        light: {
          image: "/runtime/media/maxus-sk85/video/playback-light.webp",
          source: "浅色画板 237:5745"
        }
      },
      {
        id: "library",
        title: "视频列表全屏",
        dark: {
          image: "/runtime/media/maxus-sk85/video/library-dark.webp",
          source: "深色画板 237:5790"
        },
        light: {
          image: "/runtime/media/maxus-sk85/video/library-light.webp",
          source: "浅色画板 237:5790"
        }
      }
    ]
  }
], vo = [
  {
    id: "home",
    title: "主页",
    cards: [
      {
        id: "dashboard",
        image: "/runtime/media/volkswagen-gstp-redacted/home/dashboard.webp",
        label: "多功能卡片主页"
      },
      {
        id: "source-switch",
        image: "/runtime/media/volkswagen-gstp-redacted/home/source-switch.webp",
        label: "主页音源切换"
      }
    ]
  },
  {
    id: "offroad",
    title: "越野专家",
    cards: [
      {
        id: "vehicle-status",
        image: "/runtime/media/volkswagen-gstp-redacted/offroad/vehicle-status.webp",
        label: "车辆姿态与胎压总览"
      },
      {
        id: "gauges",
        image: "/runtime/media/volkswagen-gstp-redacted/offroad/gauges.webp",
        label: "坡度与侧倾仪表"
      }
    ]
  },
  {
    id: "climate",
    title: "空调",
    cards: [
      {
        id: "main",
        image: "/runtime/media/volkswagen-gstp-redacted/climate/main.webp",
        label: "空调主界面"
      },
      {
        id: "quick",
        image: "/runtime/media/volkswagen-gstp-redacted/climate/quick.webp",
        label: "空调快捷调节"
      },
      {
        id: "settings",
        image: "/runtime/media/volkswagen-gstp-redacted/climate/settings.webp",
        label: "空调设置"
      }
    ]
  },
  {
    id: "vehicle-settings",
    title: "车辆设置",
    cards: [
      {
        id: "driving",
        image: "/runtime/media/volkswagen-gstp-redacted/vehicle-settings/driving.webp",
        label: "驾驶模式与转向设置"
      },
      {
        id: "lights",
        image: "/runtime/media/volkswagen-gstp-redacted/vehicle-settings/lights.webp",
        label: "车灯与照明设置"
      },
      {
        id: "comfort",
        image: "/runtime/media/volkswagen-gstp-redacted/vehicle-settings/comfort.webp",
        label: "舒适与便捷设置"
      }
    ]
  },
  {
    id: "phone-projection",
    title: "手机互联",
    cards: [
      {
        id: "carplay",
        image: "/runtime/media/volkswagen-gstp-redacted/phone-projection/carplay.webp",
        label: "CarPlay 投屏"
      },
      {
        id: "android-auto",
        image: "/runtime/media/volkswagen-gstp-redacted/phone-projection/android-auto.webp",
        label: "Android Auto 投屏"
      }
    ]
  },
  {
    id: "quick-access",
    title: "下拉快捷控制",
    cards: [
      {
        id: "split",
        image: "/runtime/media/volkswagen-gstp-redacted/quick-access/split.webp",
        label: "系统与车辆控制分区"
      },
      {
        id: "tiles",
        image: "/runtime/media/volkswagen-gstp-redacted/quick-access/tiles.webp",
        label: "快捷控制与灯光滑动选择"
      }
    ]
  },
  {
    id: "parking-radar",
    title: "泊车雷达",
    cards: [
      {
        id: "active",
        image: "/runtime/media/volkswagen-gstp-redacted/parking-radar/active.webp",
        label: "泊车雷达开启"
      },
      {
        id: "off",
        image: "/runtime/media/volkswagen-gstp-redacted/parking-radar/off.webp",
        label: "泊车雷达关闭"
      }
    ]
  },
  {
    id: "system-settings",
    title: "系统设置",
    cards: [
      {
        id: "equalizer",
        image: "/runtime/media/volkswagen-gstp-redacted/system-settings/equalizer.webp",
        label: "声音均衡器"
      },
      {
        id: "bluetooth",
        image: "/runtime/media/volkswagen-gstp-redacted/system-settings/bluetooth.webp",
        label: "蓝牙设备管理"
      },
      {
        id: "general",
        image: "/runtime/media/volkswagen-gstp-redacted/system-settings/general.webp",
        label: "通用设置"
      }
    ]
  },
  {
    id: "bluetooth-phone",
    title: "蓝牙电话",
    cards: [
      {
        id: "contacts",
        image: "/runtime/media/volkswagen-gstp-redacted/bluetooth-phone/contacts.webp",
        label: "联系人列表"
      },
      {
        id: "incoming",
        image: "/runtime/media/volkswagen-gstp-redacted/bluetooth-phone/incoming.webp",
        label: "蓝牙来电"
      }
    ]
  },
  {
    id: "usb-video",
    title: "USB 视频",
    cards: [
      {
        id: "playback",
        image: "/runtime/media/volkswagen-gstp-redacted/usb-video/playback.webp",
        label: "USB 视频播放"
      },
      {
        id: "library",
        image: "/runtime/media/volkswagen-gstp-redacted/usb-video/library.webp",
        label: "全屏视频列表"
      }
    ]
  },
  {
    id: "radio",
    title: "收音机",
    cards: [
      {
        id: "fm",
        image: "/runtime/media/volkswagen-gstp-redacted/radio/fm.webp",
        label: "FM 收音机"
      },
      {
        id: "station-list",
        image: "/runtime/media/volkswagen-gstp-redacted/radio/station-list.webp",
        label: "电台搜索列表"
      }
    ]
  },
  {
    id: "music",
    title: "音乐",
    cards: [
      {
        id: "playback",
        image: "/runtime/media/volkswagen-gstp-redacted/music/playback.webp",
        label: "蓝牙音乐播放"
      },
      {
        id: "usb-library",
        image: "/runtime/media/volkswagen-gstp-redacted/music/usb-library.webp",
        label: "USB 音乐文件夹"
      }
    ]
  },
  {
    id: "app-grid",
    title: "应用网格",
    cards: [
      {
        id: "default",
        image: "/runtime/media/volkswagen-gstp-redacted/app-grid/default.webp",
        label: "应用网格默认状态"
      },
      {
        id: "carplay-connected",
        image: "/runtime/media/volkswagen-gstp-redacted/app-grid/carplay-connected.webp",
        label: "应用网格 CarPlay 已连接"
      }
    ]
  },
  {
    id: "onboarding",
    title: "开机引导",
    cards: [
      {
        id: "language",
        image: "/runtime/media/volkswagen-gstp-redacted/onboarding/language.webp",
        label: "开机语言选择"
      },
      {
        id: "timezone",
        image: "/runtime/media/volkswagen-gstp-redacted/onboarding/timezone.webp",
        label: "开机时区选择"
      }
    ]
  }
], So = [
  {
    id: "climate",
    title: "车辆控制／空调",
    pairs: [
      {
        id: "main",
        title: "空调主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/climate/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/climate/light.webp"
        }
      }
    ]
  },
  {
    id: "seat",
    title: "车辆控制／座椅",
    pairs: [
      {
        id: "main",
        title: "座椅概览",
        dark: {
          image: "/runtime/media/toyota-ayt5/seat/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/seat/light.webp"
        }
      }
    ]
  },
  {
    id: "sound-tuner",
    title: "调音大师",
    pairs: [
      {
        id: "main",
        title: "调音大师播放主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/sound-tuner/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/sound-tuner/light.webp"
        }
      }
    ]
  },
  {
    id: "app-menu",
    title: "应用总览",
    pairs: [
      {
        id: "main",
        title: "应用总览主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/app-menu/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/app-menu/light.webp"
        }
      }
    ]
  },
  {
    id: "parking-view",
    title: "泊车影像与自动泊车",
    pairs: [
      {
        id: "main",
        title: "智能泊车主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/parking-view/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/parking-view/light.webp"
        }
      }
    ]
  },
  {
    id: "my-car",
    title: "我的车",
    pairs: [
      {
        id: "main",
        title: "车辆快捷控制主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/my-car/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/my-car/light.webp"
        }
      }
    ]
  },
  {
    id: "bluetooth-phone",
    title: "蓝牙电话",
    pairs: [
      {
        id: "main",
        title: "蓝牙拨号主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/bluetooth-phone/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/bluetooth-phone/light.webp"
        }
      }
    ]
  },
  {
    id: "ximalaya",
    title: "喜马拉雅",
    pairs: [
      {
        id: "main",
        title: "喜马拉雅分类首页",
        dark: {
          image: "/runtime/media/toyota-ayt5/ximalaya/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/ximalaya/light.webp"
        }
      }
    ]
  },
  {
    id: "weather",
    title: "天气",
    pairs: [
      {
        id: "main",
        title: "天气首页",
        dark: {
          image: "/runtime/media/toyota-ayt5/weather/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/weather/light.webp"
        }
      }
    ]
  },
  {
    id: "netease-music",
    title: "网易云音乐",
    pairs: [
      {
        id: "main",
        title: "网易云音乐全屏播放器",
        dark: {
          image: "/runtime/media/toyota-ayt5/netease-music/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/netease-music/light.webp"
        }
      }
    ]
  },
  {
    id: "message-center",
    title: "消息中心",
    pairs: [
      {
        id: "main",
        title: "消息通知主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/message-center/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/message-center/light.webp"
        }
      }
    ]
  },
  {
    id: "home-screen",
    title: "桌面",
    pairs: [
      {
        id: "main",
        title: "地图桌面主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/home-screen/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/home-screen/light.webp"
        }
      }
    ]
  },
  {
    id: "control-center",
    title: "控制中心",
    pairs: [
      {
        id: "main",
        title: "控制中心主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/control-center/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/control-center/light.webp"
        }
      }
    ]
  },
  {
    id: "qq-music",
    title: "QQ音乐",
    pairs: [
      {
        id: "main",
        title: "QQ音乐推荐首页",
        dark: {
          image: "/runtime/media/toyota-ayt5/qq-music/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/qq-music/light.webp"
        }
      }
    ]
  },
  {
    id: "connection-panel",
    title: "连接面板",
    pairs: [
      {
        id: "main",
        title: "WLAN 连接主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/connection-panel/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/connection-panel/light.webp"
        }
      }
    ]
  },
  {
    id: "sound-effects",
    title: "声音音效",
    pairs: [
      {
        id: "main",
        title: "声场调节主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/sound-effects/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/sound-effects/light.webp"
        }
      }
    ]
  },
  {
    id: "smart-recommendations",
    title: "智能推荐",
    pairs: [
      {
        id: "main",
        title: "周边推荐设置",
        dark: {
          image: "/runtime/media/toyota-ayt5/smart-recommendations/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/smart-recommendations/light.webp"
        }
      }
    ]
  },
  {
    id: "driving-assistance",
    title: "智能辅助驾驶",
    pairs: [
      {
        id: "main",
        title: "巡航辅助设置主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/driving-assistance/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/driving-assistance/light.webp"
        }
      }
    ]
  },
  {
    id: "voice-assistant",
    title: "智能语音",
    pairs: [
      {
        id: "main",
        title: "语音助手唤醒界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/voice-assistant/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/voice-assistant/light.webp"
        }
      }
    ]
  },
  {
    id: "broadcast-radio",
    title: "广播电台",
    pairs: [
      {
        id: "main",
        title: "广播电台主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/broadcast-radio/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/broadcast-radio/light.webp"
        }
      }
    ]
  },
  {
    id: "navigation-map",
    title: "地图",
    pairs: [
      {
        id: "main",
        title: "地图导航主界面",
        dark: {
          image: "/runtime/media/toyota-ayt5/navigation-map/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/navigation-map/light.webp"
        }
      }
    ]
  },
  {
    id: "scene-master",
    title: "场景大师",
    pairs: [
      {
        id: "main",
        title: "场景大师推荐首页",
        dark: {
          image: "/runtime/media/toyota-ayt5/scene-master/dark.webp"
        },
        light: {
          image: "/runtime/media/toyota-ayt5/scene-master/light.webp"
        }
      }
    ]
  }
], wo = [
  {
    id: "offroad",
    title: "越野中心",
    pairs: [
      {
        id: "main",
        title: "沙地驾驶模式",
        dark: {
          image: "/runtime/media/beijing-b31/offroad/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/offroad/light.webp"
        }
      }
    ]
  },
  {
    id: "home",
    title: "首页与应用",
    pairs: [
      {
        id: "main",
        title: "座舱默认桌面",
        dark: {
          image: "/runtime/media/beijing-b31/home/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/home/light.webp"
        }
      }
    ]
  },
  {
    id: "cluster",
    title: "数字仪表",
    pairs: [
      {
        id: "main",
        title: "驾驶辅助主界面",
        imageSize: {
          width: 1280,
          height: 480
        },
        dark: {
          image: "/runtime/media/beijing-b31/cluster/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/cluster/light.webp"
        }
      }
    ]
  },
  {
    id: "desktop",
    title: "3D桌面",
    pairs: [
      {
        id: "main",
        title: "3D桌面车窗控制",
        dark: {
          image: "/runtime/media/beijing-b31/desktop/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/desktop/light.webp"
        }
      }
    ]
  },
  {
    id: "climate",
    title: "空调与座椅",
    pairs: [
      {
        id: "main",
        title: "前排空调",
        dark: {
          image: "/runtime/media/beijing-b31/climate/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/climate/light.webp"
        }
      }
    ]
  },
  {
    id: "vehicle-status",
    title: "车辆状况",
    pairs: [
      {
        id: "main",
        title: "车辆状况总览",
        dark: {
          image: "/runtime/media/beijing-b31/vehicle-status/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/vehicle-status/light.webp"
        }
      }
    ]
  },
  {
    id: "energy",
    title: "3C能量",
    pairs: [
      {
        id: "main",
        title: "充放电管理",
        dark: {
          image: "/runtime/media/beijing-b31/energy/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/energy/light.webp"
        }
      }
    ]
  },
  {
    id: "control-center",
    title: "中控控制中心",
    pairs: [
      {
        id: "main",
        title: "控制中心主界面",
        dark: {
          image: "/runtime/media/beijing-b31/control-center/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/control-center/light.webp"
        }
      }
    ]
  },
  {
    id: "vehicle-settings",
    title: "车辆设置",
    pairs: [
      {
        id: "main",
        title: "驾驶模式设置",
        dark: {
          image: "/runtime/media/beijing-b31/vehicle-settings/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/vehicle-settings/light.webp"
        }
      }
    ]
  },
  {
    id: "scenes",
    title: "Hygge实验室",
    pairs: [
      {
        id: "main",
        title: "Hygge实验室主界面",
        dark: {
          image: "/runtime/media/beijing-b31/scenes/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/scenes/light.webp"
        }
      }
    ]
  },
  {
    id: "wallpaper",
    title: "壁纸商城",
    pairs: [
      {
        id: "main",
        title: "壁纸商城推荐",
        dark: {
          image: "/runtime/media/beijing-b31/wallpaper/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/wallpaper/light.webp"
        }
      }
    ]
  },
  {
    id: "camera",
    title: "相机",
    pairs: [
      {
        id: "main",
        title: "相机取景",
        dark: {
          image: "/runtime/media/beijing-b31/camera/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/camera/light.webp"
        }
      }
    ]
  },
  {
    id: "recording",
    title: "影像记录",
    pairs: [
      {
        id: "main",
        title: "车外影像实时画面",
        dark: {
          image: "/runtime/media/beijing-b31/recording/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/recording/light.webp"
        }
      }
    ]
  },
  {
    id: "gallery",
    title: "图库",
    pairs: [
      {
        id: "main",
        title: "图库集锦",
        dark: {
          image: "/runtime/media/beijing-b31/gallery/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/gallery/light.webp"
        }
      }
    ]
  },
  {
    id: "media",
    title: "本地媒体",
    pairs: [
      {
        id: "main",
        title: "本地音乐播放详情",
        dark: {
          image: "/runtime/media/beijing-b31/media/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/media/light.webp"
        }
      }
    ]
  },
  {
    id: "music",
    title: "QQ音乐",
    pairs: [
      {
        id: "main",
        title: "QQ音乐推荐",
        dark: {
          image: "/runtime/media/beijing-b31/music/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/music/light.webp"
        }
      }
    ]
  },
  {
    id: "audio-books",
    title: "喜马拉雅",
    pairs: [
      {
        id: "main",
        title: "喜马拉雅首页",
        dark: {
          image: "/runtime/media/beijing-b31/audio-books/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/audio-books/light.webp"
        }
      }
    ]
  },
  {
    id: "weather",
    title: "天气",
    pairs: [
      {
        id: "main",
        title: "天气首页",
        dark: {
          image: "/runtime/media/beijing-b31/weather/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/weather/light.webp"
        }
      }
    ]
  },
  {
    id: "phone",
    title: "蓝牙电话",
    pairs: [
      {
        id: "main",
        title: "蓝牙电话通话首页",
        dark: {
          image: "/runtime/media/beijing-b31/phone/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/phone/light.webp"
        }
      }
    ]
  },
  {
    id: "phone-connect",
    title: "车手互联",
    pairs: [
      {
        id: "main",
        title: "手机互联应用中心",
        dark: {
          image: "/runtime/media/beijing-b31/phone-connect/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/phone-connect/light.webp"
        }
      }
    ]
  },
  {
    id: "voice",
    title: "智能语音助手",
    pairs: [
      {
        id: "main",
        title: "汽车大师图文回复",
        dark: {
          image: "/runtime/media/beijing-b31/voice/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/voice/light.webp"
        }
      }
    ]
  },
  {
    id: "app-store",
    title: "应用商城",
    pairs: [
      {
        id: "main",
        title: "应用商城首页",
        dark: {
          image: "/runtime/media/beijing-b31/app-store/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/app-store/light.webp"
        }
      }
    ]
  },
  {
    id: "account",
    title: "账号中心",
    pairs: [
      {
        id: "main",
        title: "账号中心个性化",
        dark: {
          image: "/runtime/media/beijing-b31/account/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/account/light.webp"
        }
      }
    ]
  },
  {
    id: "manager",
    title: "车机管家",
    pairs: [
      {
        id: "main",
        title: "车机管家首页",
        dark: {
          image: "/runtime/media/beijing-b31/manager/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/manager/light.webp"
        }
      }
    ]
  },
  {
    id: "owner-guide",
    title: "车主指南",
    pairs: [
      {
        id: "main",
        title: "用户手册首页",
        dark: {
          image: "/runtime/media/beijing-b31/owner-guide/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/owner-guide/light.webp"
        }
      }
    ]
  },
  {
    id: "ota",
    title: "系统升级",
    pairs: [
      {
        id: "main",
        title: "系统更新界面",
        dark: {
          image: "/runtime/media/beijing-b31/ota/dark.webp"
        },
        light: {
          image: "/runtime/media/beijing-b31/ota/light.webp"
        }
      }
    ]
  },
  {
    id: "theater",
    title: "国家大剧院",
    pairs: [
      {
        id: "main",
        title: "剧院节目浏览",
        dark: {
          image: "/runtime/media/beijing-b31/theater/dark.webp"
        }
      }
    ]
  }
], _o = /* @__PURE__ */ JSON.parse('[{"id":"01-01","title":"HUD","cards":[{"id":"01-01","image":"/runtime/media/plane-draft/01-01.webp","label":"HUD_超速","imageSize":{"width":790,"height":350}},{"id":"01-02","image":"/runtime/media/plane-draft/01-02.webp","label":"HUD_正常车速+NOH","imageSize":{"width":790,"height":350}},{"id":"01-03","image":"/runtime/media/plane-draft/01-03.webp","label":"HUD_全车道","imageSize":{"width":790,"height":350}},{"id":"01-04","image":"/runtime/media/plane-draft/01-04.webp","label":"HUD_左侧来车","imageSize":{"width":790,"height":350}},{"id":"01-05","image":"/runtime/media/plane-draft/01-05.webp","label":"HUD_跟车车距","imageSize":{"width":790,"height":350}},{"id":"01-06","image":"/runtime/media/plane-draft/01-06.webp","label":"应用场景","imageSize":{"width":1340,"height":800}}],"imageSize":{"width":790,"height":350}},{"id":"02-01","title":"仪表","cards":[{"id":"02-01","image":"/runtime/media/plane-draft/02-01.webp","label":"仪表_自启动后","imageSize":{"width":1920,"height":720}},{"id":"02-02","image":"/runtime/media/plane-draft/02-02.webp","label":"仪表_胎温胎压","imageSize":{"width":1920,"height":720}},{"id":"02-03","image":"/runtime/media/plane-draft/02-03.webp","label":"仪表_多媒体","imageSize":{"width":1920,"height":720}},{"id":"02-04","image":"/runtime/media/plane-draft/02-04.webp","label":"仪表_报警信息","imageSize":{"width":1920,"height":720}},{"id":"02-05","image":"/runtime/media/plane-draft/02-05.webp","label":"仪表_充电信息","imageSize":{"width":1920,"height":720}}],"imageSize":{"width":1920,"height":720}},{"id":"03-01","title":"主页（1/3）","cards":[{"id":"03-01","image":"/runtime/media/plane-draft/03-01.webp","label":"中控_主界面_车控模式"},{"id":"03-02","image":"/runtime/media/plane-draft/03-02.webp","label":"中控_主界面_消息中心"},{"id":"03-03","image":"/runtime/media/plane-draft/03-03.webp","label":"中控_来电"},{"id":"03-04","image":"/runtime/media/plane-draft/03-04.webp","label":"中控_主界面_壁纸模式"},{"id":"03-05","image":"/runtime/media/plane-draft/03-05.webp","label":"中控_天气"},{"id":"03-06","image":"/runtime/media/plane-draft/03-06.webp","label":"中控_主界面_地图模式"},{"id":"03-07","image":"/runtime/media/plane-draft/03-07.webp","label":"中控_组件编辑"}]},{"id":"03-02","title":"主页（2/3）","cards":[{"id":"03-08","image":"/runtime/media/plane-draft/03-08.webp","label":"中控_组件选择"},{"id":"03-09","image":"/runtime/media/plane-draft/03-09.webp","label":"中控_组件选择_1"},{"id":"03-10","image":"/runtime/media/plane-draft/03-10.webp","label":"中控_车辆控制编辑态"},{"id":"03-11","image":"/runtime/media/plane-draft/03-11.webp","label":"中控_应用中心编辑态"},{"id":"03-12","image":"/runtime/media/plane-draft/03-12.webp","label":"中控_负一屏"},{"id":"03-13","image":"/runtime/media/plane-draft/03-13.webp","label":"中控_右滑Applist"},{"id":"03-14","image":"/runtime/media/plane-draft/03-14.webp","label":"中控_来电_全屏"}]},{"id":"03-03","title":"主页（3/3）","cards":[{"id":"03-15","image":"/runtime/media/plane-draft/03-15.webp","label":"中控_来电_一路来电"},{"id":"03-16","image":"/runtime/media/plane-draft/03-16.webp","label":"中控_来电_二路电话切换"},{"id":"03-17","image":"/runtime/media/plane-draft/03-17.webp","label":"中控_来电_二路来电"},{"id":"03-18","image":"/runtime/media/plane-draft/03-18.webp","label":"中控_来电_通讯录"},{"id":"03-19","image":"/runtime/media/plane-draft/03-19.webp","label":"中控_来电_通话记录"},{"id":"03-20","image":"/runtime/media/plane-draft/03-20.webp","label":"中控_来电_搜索联系人"},{"id":"03-21","image":"/runtime/media/plane-draft/03-21.webp","label":"中控_来电_搜索联系人_1"}]},{"id":"04-01","title":"地图","cards":[{"id":"04-01","image":"/runtime/media/plane-draft/04-01.webp","label":"地图_主界面"},{"id":"04-02","image":"/runtime/media/plane-draft/04-02.webp","label":"地图_主界面_设置_导航"},{"id":"04-03","image":"/runtime/media/plane-draft/04-03.webp","label":"地图_主界面_设置_播报"},{"id":"04-04","image":"/runtime/media/plane-draft/04-04.webp","label":"地图_路线列表"},{"id":"04-05","image":"/runtime/media/plane-draft/04-05.webp","label":"地图_搜索目的地"},{"id":"04-06","image":"/runtime/media/plane-draft/04-06.webp","label":"地图_目的地详情"},{"id":"04-07","image":"/runtime/media/plane-draft/04-07.webp","label":"地图_开始导航"}]},{"id":"05-01","title":"泊车/360（1/2）","cards":[{"id":"05-01","image":"/runtime/media/plane-draft/05-01.webp","label":"360_常规_倒车1"},{"id":"05-02","image":"/runtime/media/plane-draft/05-02.webp","label":"360_轮毂"},{"id":"05-03","image":"/runtime/media/plane-draft/05-03.webp","label":"360_常规_2D"},{"id":"05-04","image":"/runtime/media/plane-draft/05-04.webp","label":"360_常规_D档视角"},{"id":"05-05","image":"/runtime/media/plane-draft/05-05.webp","label":"360_常规_R档视角"}]},{"id":"05-02","title":"泊车/360（2/2）","cards":[{"id":"05-06","image":"/runtime/media/plane-draft/05-06.webp","label":"360_常规_倒车2"},{"id":"05-07","image":"/runtime/media/plane-draft/05-07.webp","label":"360_设置"},{"id":"05-08","image":"/runtime/media/plane-draft/05-08.webp","label":"泊车"},{"id":"05-09","image":"/runtime/media/plane-draft/05-09.webp","label":"泊车_开始泊车"},{"id":"05-10","image":"/runtime/media/plane-draft/05-10.webp","label":"泊车_俯视"}]},{"id":"06-01","title":"多媒体（1/2）","cards":[{"id":"06-01","image":"/runtime/media/plane-draft/06-01.webp","label":"中控_QQ音乐主页"},{"id":"06-02","image":"/runtime/media/plane-draft/06-02.webp","label":"中控_腾讯视频主页","imageSize":{"width":1920,"height":2629}},{"id":"06-03","image":"/runtime/media/plane-draft/06-03.webp","label":"中控_腾讯视频主页_更多编辑态"},{"id":"06-04","image":"/runtime/media/plane-draft/06-04.webp","label":"中控_腾讯视频_电影简介"},{"id":"06-05","image":"/runtime/media/plane-draft/06-05.webp","label":"中控_腾讯视频播放窗口"}]},{"id":"06-02","title":"多媒体（2/2）","cards":[{"id":"06-06","image":"/runtime/media/plane-draft/06-06.webp","label":"中控_腾讯视频主页_历史观看"},{"id":"06-07","image":"/runtime/media/plane-draft/06-07.webp","label":"中控_QQ音乐专辑列表"},{"id":"06-08","image":"/runtime/media/plane-draft/06-08.webp","label":"中控_QQ音乐搜索"},{"id":"06-09","image":"/runtime/media/plane-draft/06-09.webp","label":"中控_QQ音乐播放器"},{"id":"06-10","image":"/runtime/media/plane-draft/06-10.webp","label":"中控_QQ音乐播放器_播放列表"}]},{"id":"07-01","title":"空调香氛（1/2）","cards":[{"id":"07-01","image":"/runtime/media/plane-draft/07-01.webp","label":"香氛_奇幻之旅"},{"id":"07-02","image":"/runtime/media/plane-draft/07-02.webp","label":"空调"},{"id":"07-03","image":"/runtime/media/plane-draft/07-03.webp","label":"中控_主界面_车控模式_空调快捷操作_温度"},{"id":"07-04","image":"/runtime/media/plane-draft/07-04.webp","label":"中控_主界面_车控模式_空调快捷操作_温度1"},{"id":"07-05","image":"/runtime/media/plane-draft/07-05.webp","label":"中控_主界面_车控模式_空调快捷操作_风量"}]},{"id":"07-02","title":"空调香氛（2/2）","cards":[{"id":"07-06","image":"/runtime/media/plane-draft/07-06.webp","label":"空调_新风系统_温柔海风"},{"id":"07-07","image":"/runtime/media/plane-draft/07-07.webp","label":"空调_新风系统_夏日暖阳"},{"id":"07-08","image":"/runtime/media/plane-draft/07-08.webp","label":"空调_新风系统_深秋山林"},{"id":"07-09","image":"/runtime/media/plane-draft/07-09.webp","label":"香氛_和煦之光"},{"id":"07-10","image":"/runtime/media/plane-draft/07-10.webp","label":"香氛_空灵之境"}]},{"id":"08-01","title":"第三空间","cards":[{"id":"08-01","image":"/runtime/media/plane-draft/08-01.webp","label":"小憩一下"},{"id":"08-02","image":"/runtime/media/plane-draft/08-02.webp","label":"露营空间"},{"id":"08-03","image":"/runtime/media/plane-draft/08-03.webp","label":"宠物模式"},{"id":"08-04","image":"/runtime/media/plane-draft/08-04.webp","label":"儿童模式"},{"id":"08-05","image":"/runtime/media/plane-draft/08-05.webp","label":"女王模式"}]},{"id":"10-01","title":"车辆设置（1/4）","cards":[{"id":"10-01","image":"/runtime/media/plane-draft/10-01.webp","label":"车辆设置_实况车控_运动"},{"id":"10-02","image":"/runtime/media/plane-draft/10-02.webp","label":"车辆设置_实况车控_经济"},{"id":"10-03","image":"/runtime/media/plane-draft/10-03.webp","label":"车辆设置_实况车控_舒适"},{"id":"10-04","image":"/runtime/media/plane-draft/10-04.webp","label":"车辆设置_车身设置_车灯调节"},{"id":"10-05","image":"/runtime/media/plane-draft/10-05.webp","label":"车辆设置_车身设置_后视镜调节"},{"id":"10-06","image":"/runtime/media/plane-draft/10-06.webp","label":"车辆设置_车身设置_门窗调节","imageSize":{"width":1920,"height":1465}}]},{"id":"10-02","title":"车辆设置（2/4）","cards":[{"id":"10-07","image":"/runtime/media/plane-draft/10-07.webp","label":"车辆设置_车身设置_方向盘调节"},{"id":"10-08","image":"/runtime/media/plane-draft/10-08.webp","label":"车辆设置_车身设置_调节指引"},{"id":"10-09","image":"/runtime/media/plane-draft/10-09.webp","label":"车辆设置_灯光氛围_氛围灯"},{"id":"10-10","image":"/runtime/media/plane-draft/10-10.webp","label":"车辆设置_辅助驾驶"},{"id":"10-11","image":"/runtime/media/plane-draft/10-11.webp","label":"车辆设置_驾驶体验"},{"id":"10-12","image":"/runtime/media/plane-draft/10-12.webp","label":"车辆设置_关于软件"},{"id":"10-13","image":"/runtime/media/plane-draft/10-13.webp","label":"车辆设置_语音助手"}]},{"id":"10-03","title":"车辆设置与充电（3/4）","cards":[{"id":"10-14","image":"/runtime/media/plane-draft/10-14.webp","label":"车辆设置_系统显示","imageSize":{"width":1920,"height":1482}},{"id":"10-15","image":"/runtime/media/plane-draft/10-15.webp","label":"车辆设置_声音设置","imageSize":{"width":1920,"height":1500}},{"id":"10-16","image":"/runtime/media/plane-draft/10-16.webp","label":"车辆设置_HUD调节"},{"id":"10-17","image":"/runtime/media/plane-draft/10-17.webp","label":"车辆设置_车身设置_HUD调节_指引"},{"id":"09-01","image":"/runtime/media/plane-draft/09-01.webp","label":"能耗助手_ON"},{"id":"10-19","image":"/runtime/media/plane-draft/10-19.webp","label":"车辆设置_能耗中心","imageSize":{"width":1920,"height":1715}}]},{"id":"10-04","title":"车辆设置（4/4）","cards":[{"id":"10-21","image":"/runtime/media/plane-draft/10-21.webp","label":"车辆设置_能耗中心_里程统计_日"},{"id":"10-22","image":"/runtime/media/plane-draft/10-22.webp","label":"车辆设置_能耗中心_里程统计_月"},{"id":"10-23","image":"/runtime/media/plane-draft/10-23.webp","label":"车辆设置_车身设置_座椅调节_主驾座椅_调节座椅"},{"id":"10-24","image":"/runtime/media/plane-draft/10-24.webp","label":"车辆设置_车身设置_座椅调节_主驾座椅_座椅通风","imageSize":{"width":1920,"height":1400}},{"id":"10-25","image":"/runtime/media/plane-draft/10-25.webp","label":"车辆设置_车身设置_座椅调节_主驾座椅_座椅加热","imageSize":{"width":1920,"height":1400}},{"id":"10-26","image":"/runtime/media/plane-draft/10-26.webp","label":"车辆设置_车身设置_座椅调节_主驾座椅_座椅按摩","imageSize":{"width":1920,"height":1520}},{"id":"10-27","image":"/runtime/media/plane-draft/10-27.webp","label":"车辆设置_车身设置_后视镜调节_指引"}]},{"id":"guideline-row-1","title":"组件规范（1/5）","cards":[{"id":"guideline-00","image":"/runtime/media/plane-draft/guideline-00.webp","label":"组件规范封面"},{"id":"guideline-01","image":"/runtime/media/plane-draft/guideline-01.webp","label":"组件规范 01 · 字体"},{"id":"guideline-02","image":"/runtime/media/plane-draft/guideline-02.webp","label":"组件规范 02 · 字体"},{"id":"guideline-03","image":"/runtime/media/plane-draft/guideline-03.webp","label":"组件规范 03 · 品牌色与中性色"},{"id":"guideline-04","image":"/runtime/media/plane-draft/guideline-04.webp","label":"组件规范 04 · 功能色"}]},{"id":"guideline-row-2","title":"组件规范（2/5）","cards":[{"id":"guideline-05","image":"/runtime/media/plane-draft/guideline-05.webp","label":"组件规范 05 · 按钮"},{"id":"guideline-06","image":"/runtime/media/plane-draft/guideline-06.webp","label":"组件规范 06 · 幽灵按钮与图标按钮"},{"id":"guideline-07","image":"/runtime/media/plane-draft/guideline-07.webp","label":"组件规范 07 · 导航与标签"},{"id":"guideline-08","image":"/runtime/media/plane-draft/guideline-08.webp","label":"组件规范 08 · 单选与选择控件"},{"id":"guideline-09","image":"/runtime/media/plane-draft/guideline-09.webp","label":"组件规范 09 · 文字选项与开关"}]},{"id":"guideline-row-3","title":"组件规范（3/5）","cards":[{"id":"guideline-10","image":"/runtime/media/plane-draft/guideline-10.webp","label":"组件规范 10 · 图文与图标选择"},{"id":"guideline-11","image":"/runtime/media/plane-draft/guideline-11.webp","label":"组件规范 11 · 滑块与选择控件状态"},{"id":"guideline-12","image":"/runtime/media/plane-draft/guideline-12.webp","label":"组件规范 12 · 系统标签与状态"},{"id":"guideline-13","image":"/runtime/media/plane-draft/guideline-13.webp","label":"组件规范 13 · 指示器、滚动条与输入框"},{"id":"guideline-14","image":"/runtime/media/plane-draft/guideline-14.webp","label":"组件规范 14 · 表单"}]},{"id":"guideline-row-4","title":"组件规范（4/5）","cards":[{"id":"guideline-15","image":"/runtime/media/plane-draft/guideline-15.webp","label":"组件规范 15 · 表单与提示"},{"id":"guideline-16","image":"/runtime/media/plane-draft/guideline-16.webp","label":"组件规范 16 · 对话框"},{"id":"guideline-17","image":"/runtime/media/plane-draft/guideline-17.webp","label":"组件规范 17 · 弹窗"},{"id":"guideline-18","image":"/runtime/media/plane-draft/guideline-18.webp","label":"组件规范 18 · 列表"},{"id":"guideline-19","image":"/runtime/media/plane-draft/guideline-19.webp","label":"组件规范 19 · 列表"}]},{"id":"guideline-row-5","title":"组件规范（5/5）","cards":[{"id":"guideline-20","image":"/runtime/media/plane-draft/guideline-20.webp","label":"组件规范 20 · 列表"},{"id":"guideline-21","image":"/runtime/media/plane-draft/guideline-21.webp","label":"组件规范 21 · 输入法"},{"id":"guideline-22","image":"/runtime/media/plane-draft/guideline-22.webp","label":"组件规范 22 · 图标"},{"id":"guideline-23","image":"/runtime/media/plane-draft/guideline-23.webp","label":"组件规范 23 · 图标"},{"id":"guideline-24","image":"/runtime/media/plane-draft/guideline-24.webp","label":"组件规范 24 · 图标"}]}]'), Ao = [
  {
    id: "row-01",
    title: "插画与趣味",
    cards: [
      {
        id: "watch-01",
        label: "徒步者",
        image: "/runtime/media/xiaomi-watch/watch-01.webp"
      },
      {
        id: "watch-02",
        label: "台球大师",
        image: "/runtime/media/xiaomi-watch/watch-02.webp"
      },
      {
        id: "watch-03",
        label: "每天经过",
        image: "/runtime/media/xiaomi-watch/watch-03.webp"
      },
      {
        id: "watch-04",
        label: "有橘猫漏",
        image: "/runtime/media/xiaomi-watch/watch-04.webp"
      },
      {
        id: "watch-05",
        label: "封心锁爱",
        image: "/runtime/media/xiaomi-watch/watch-05.webp"
      },
      {
        id: "watch-06",
        label: "星球狂想曲",
        image: "/runtime/media/xiaomi-watch/watch-06.webp"
      },
      {
        id: "watch-07",
        label: "无尽追逐",
        image: "/runtime/media/xiaomi-watch/watch-07.webp"
      }
    ]
  },
  {
    id: "row-02",
    title: "潮流与文字",
    cards: [
      {
        id: "watch-08",
        label: "今日好运",
        image: "/runtime/media/xiaomi-watch/watch-08.webp"
      },
      {
        id: "watch-09",
        label: "涂鸦文字",
        image: "/runtime/media/xiaomi-watch/watch-09.webp"
      },
      {
        id: "watch-10",
        label: "鱼眼时刻",
        image: "/runtime/media/xiaomi-watch/watch-10.webp"
      },
      {
        id: "watch-11",
        label: "港风招牌",
        image: "/runtime/media/xiaomi-watch/watch-11.webp"
      },
      {
        id: "watch-12",
        label: "涂鸦数字",
        image: "/runtime/media/xiaomi-watch/watch-12.webp"
      },
      {
        id: "watch-13",
        label: "学会拒绝",
        image: "/runtime/media/xiaomi-watch/watch-13.webp"
      }
    ]
  },
  {
    id: "row-03",
    title: "自然与色彩",
    cards: [
      {
        id: "watch-14",
        label: "郁堇花语",
        image: "/runtime/media/xiaomi-watch/watch-14.webp"
      },
      {
        id: "watch-15",
        label: "侘寂",
        image: "/runtime/media/xiaomi-watch/watch-15.webp"
      },
      {
        id: "watch-16",
        label: "自然肌理",
        image: "/runtime/media/xiaomi-watch/watch-16.webp"
      },
      {
        id: "watch-17",
        label: "潜翼",
        image: "/runtime/media/xiaomi-watch/watch-17.webp"
      },
      {
        id: "watch-18",
        label: "菱形时间",
        image: "/runtime/media/xiaomi-watch/watch-18.webp"
      },
      {
        id: "watch-19",
        label: "光照",
        image: "/runtime/media/xiaomi-watch/watch-19.webp"
      }
    ]
  },
  {
    id: "row-04",
    title: "经典与机械",
    cards: [
      {
        id: "watch-20",
        label: "雕琢",
        image: "/runtime/media/xiaomi-watch/watch-20.webp"
      },
      {
        id: "watch-21",
        label: "时光隽永",
        image: "/runtime/media/xiaomi-watch/watch-21.webp"
      },
      {
        id: "watch-22",
        label: "暗影之诗",
        image: "/runtime/media/xiaomi-watch/watch-22.webp"
      },
      {
        id: "watch-23",
        label: "机械核心 EVO",
        image: "/runtime/media/xiaomi-watch/watch-23.webp"
      },
      {
        id: "watch-24",
        label: "璀璨宝石",
        image: "/runtime/media/xiaomi-watch/watch-24.webp"
      },
      {
        id: "watch-25",
        label: "巴洛克华章 R",
        image: "/runtime/media/xiaomi-watch/watch-25.webp"
      },
      {
        id: "watch-26",
        label: "地平线指针",
        image: "/runtime/media/xiaomi-watch/watch-26.webp"
      }
    ]
  },
  {
    id: "row-05",
    title: "运动与仪表",
    cards: [
      {
        id: "watch-27",
        label: "X - 赛道",
        image: "/runtime/media/xiaomi-watch/watch-27.webp"
      },
      {
        id: "watch-28",
        label: "多元弧度",
        image: "/runtime/media/xiaomi-watch/watch-28.webp"
      },
      {
        id: "watch-29",
        label: "旋转轨道",
        image: "/runtime/media/xiaomi-watch/watch-29.webp"
      },
      {
        id: "watch-30",
        label: "竞速之跃",
        image: "/runtime/media/xiaomi-watch/watch-30.webp"
      },
      {
        id: "watch-31",
        label: "天气数据",
        image: "/runtime/media/xiaomi-watch/watch-31.webp"
      },
      {
        id: "watch-32",
        label: "彩色转盘",
        image: "/runtime/media/xiaomi-watch/watch-32.webp"
      }
    ]
  },
  {
    id: "row-06",
    title: "光效与星际",
    cards: [
      {
        id: "watch-33",
        label: "荧光派对",
        image: "/runtime/media/xiaomi-watch/watch-33.webp"
      },
      {
        id: "watch-34",
        label: "星际银河",
        image: "/runtime/media/xiaomi-watch/watch-34.webp"
      },
      {
        id: "watch-35",
        label: "多重宇宙",
        image: "/runtime/media/xiaomi-watch/watch-35.webp"
      },
      {
        id: "watch-36",
        label: "星际漫步",
        image: "/runtime/media/xiaomi-watch/watch-36.webp"
      },
      {
        id: "watch-37",
        label: "日食",
        image: "/runtime/media/xiaomi-watch/watch-37.webp"
      },
      {
        id: "watch-38",
        label: "Celestial",
        image: "/runtime/media/xiaomi-watch/watch-38.webp"
      }
    ]
  },
  {
    id: "row-07",
    title: "数字与字形",
    cards: [
      {
        id: "watch-39",
        label: "跃动光点",
        image: "/runtime/media/xiaomi-watch/watch-39.webp"
      },
      {
        id: "watch-40",
        label: "叠影重重",
        image: "/runtime/media/xiaomi-watch/watch-40.webp"
      },
      {
        id: "watch-41",
        label: "时间边界",
        image: "/runtime/media/xiaomi-watch/watch-41.webp"
      },
      {
        id: "watch-42",
        label: "钢铁时光",
        image: "/runtime/media/xiaomi-watch/watch-42.webp"
      },
      {
        id: "watch-43",
        label: "重叠空间",
        image: "/runtime/media/xiaomi-watch/watch-43.webp"
      },
      {
        id: "watch-44",
        label: "多彩数字",
        image: "/runtime/media/xiaomi-watch/watch-44.webp"
      }
    ]
  },
  {
    id: "row-08",
    title: "信息与读数",
    cards: [
      {
        id: "watch-45",
        label: "橙色数据",
        image: "/runtime/media/xiaomi-watch/watch-45.webp"
      },
      {
        id: "watch-46",
        label: "电子时刻",
        image: "/runtime/media/xiaomi-watch/watch-46.webp"
      },
      {
        id: "watch-47",
        label: "模块数据",
        image: "/runtime/media/xiaomi-watch/watch-47.webp"
      },
      {
        id: "watch-48",
        label: "竖排液晶",
        image: "/runtime/media/xiaomi-watch/watch-48.webp"
      },
      {
        id: "watch-49",
        label: "电子液晶",
        image: "/runtime/media/xiaomi-watch/watch-49.webp"
      },
      {
        id: "watch-50",
        label: "转盘",
        image: "/runtime/media/xiaomi-watch/watch-50.webp"
      }
    ]
  }
], Eo = [
  {
    id: "control",
    title: "机器人控制",
    cards: [
      {
        id: "main-dark",
        image: "/runtime/media/lingdong-robotics/main-dark.webp",
        label: "机器人控制主界面 · 深色"
      },
      {
        id: "main-light",
        image: "/runtime/media/lingdong-robotics/main-light.webp",
        label: "机器人控制主界面 · 浅色"
      },
      {
        id: "left-arm",
        image: "/runtime/media/lingdong-robotics/left-arm.webp",
        label: "左臂控制"
      },
      {
        id: "head-lift",
        image: "/runtime/media/lingdong-robotics/head-lift.webp",
        label: "升降与头部控制"
      }
    ]
  },
  {
    id: "monitoring",
    title: "底盘、视频与状态反馈",
    cards: [
      {
        id: "chassis",
        image: "/runtime/media/lingdong-robotics/chassis.webp",
        label: "底盘控制"
      },
      {
        id: "video-error",
        image: "/runtime/media/lingdong-robotics/video-error.webp",
        label: "视频异常"
      },
      {
        id: "voice",
        image: "/runtime/media/lingdong-robotics/voice.webp",
        label: "语音反馈"
      },
      {
        id: "alarm-dialog",
        image: "/runtime/media/lingdong-robotics/alarm-dialog.webp",
        label: "告警信息弹窗"
      }
    ]
  },
  {
    id: "programming",
    title: "编程与设置",
    cards: [
      {
        id: "control-panel",
        image: "/runtime/media/lingdong-robotics/control-panel.webp",
        label: "机器人控制操作面板"
      },
      {
        id: "programming-empty",
        image: "/runtime/media/lingdong-robotics/programming-empty.webp",
        label: "编程弹窗 · 初始状态"
      },
      {
        id: "programming-content",
        image: "/runtime/media/lingdong-robotics/programming-content.webp",
        label: "编程弹窗 · 有内容状态"
      },
      {
        id: "settings",
        image: "/runtime/media/lingdong-robotics/settings.webp",
        label: "机器人设置"
      }
    ]
  }
], zo = [
  {
    id: "pet",
    title: "宠物主题",
    cards: [
      {
        id: "pet-parked",
        image: "/runtime/media/two-wheeler/pet-parked.webp",
        label: "宠物主题 · 驻车首页",
        imageSize: {
          width: 1024,
          height: 600
        }
      },
      {
        id: "pet-driving",
        image: "/runtime/media/two-wheeler/pet-driving.webp",
        label: "宠物主题 · 行车首页"
      },
      {
        id: "pet-settings",
        image: "/runtime/media/two-wheeler/pet-settings.webp",
        label: "宠物主题 · 车辆设置"
      },
      {
        id: "pet-music",
        image: "/runtime/media/two-wheeler/pet-music.webp",
        label: "宠物主题 · 音乐播放"
      }
    ]
  },
  {
    id: "illustrated",
    title: "浅色插画主题",
    cards: [
      {
        id: "illustrated-parked",
        image: "/runtime/media/two-wheeler/illustrated-parked.webp",
        label: "浅色插画主题 · 驻车首页"
      },
      {
        id: "illustrated-driving",
        image: "/runtime/media/two-wheeler/illustrated-driving.webp",
        label: "浅色插画主题 · 行车首页"
      },
      {
        id: "illustrated-settings",
        image: "/runtime/media/two-wheeler/illustrated-settings.webp",
        label: "浅色插画主题 · 车辆设置"
      },
      {
        id: "illustrated-music",
        image: "/runtime/media/two-wheeler/illustrated-music.webp",
        label: "浅色插画主题 · 音乐播放"
      }
    ]
  },
  {
    id: "cyber",
    title: "赛博主题",
    cards: [
      {
        id: "cyber-parked",
        image: "/runtime/media/two-wheeler/cyber-parked.webp",
        label: "赛博主题 · 驻车首页"
      },
      {
        id: "cyber-driving",
        image: "/runtime/media/two-wheeler/cyber-driving.webp",
        label: "赛博主题 · 行车首页"
      },
      {
        id: "cyber-settings",
        image: "/runtime/media/two-wheeler/cyber-settings.webp",
        label: "赛博主题 · 车辆设置"
      },
      {
        id: "cyber-music",
        image: "/runtime/media/two-wheeler/cyber-music.webp",
        label: "赛博主题 · 音乐播放"
      }
    ]
  },
  {
    id: "mecha",
    title: "机甲主题",
    cards: [
      {
        id: "mecha-parked",
        image: "/runtime/media/two-wheeler/mecha-parked.webp",
        label: "机甲主题 · 驻车首页"
      },
      {
        id: "mecha-driving",
        image: "/runtime/media/two-wheeler/mecha-driving.webp",
        label: "机甲主题 · 行车首页"
      },
      {
        id: "mecha-settings",
        image: "/runtime/media/two-wheeler/mecha-settings.webp",
        label: "机甲主题 · 车辆设置",
        imageSize: {
          width: 1024,
          height: 600
        }
      },
      {
        id: "mecha-music",
        image: "/runtime/media/two-wheeler/mecha-music.webp",
        label: "机甲主题 · 音乐播放",
        imageSize: {
          width: 1024,
          height: 600
        }
      }
    ]
  }
], Os = "(prefers-reduced-motion: reduce)", Do = 18, To = 0.45, Mo = 19, Oo = -8, Cs = 1, Hs = 1.3, hf = { width: 1200, height: 450 }, Bs = 4, Ns = 10, bf = 1.18, Us = 850, Co = 4, Bo = "(max-width: 767px)", Qu = (A) => A.map(({ id: j, title: U, pairs: s }) => ({
  id: j,
  title: U,
  cards: s.flatMap((H) => {
    const $ = [{ id: `${H.id}-dark`, image: H.dark.image, imageSize: H.imageSize, label: `${H.title} · 深色` }];
    return H.light && $.push({ id: `${H.id}-light`, image: H.light.image, imageSize: H.imageSize, label: `${H.title} · 浅色` }), $;
  })
})), Ot = (A) => A.map((j, U) => {
  const s = (U * 0.6180339887 + 0.35) % 1 * 2 - 1;
  return {
    ...j,
    velocity: Do * (1 + To * s) * (U % 2 === 0 ? 1 : -1)
  };
}), Uo = /* @__PURE__ */ new Map([
  ["tank-suv", { lanes: Ot(Qu(bo)) }],
  ["wey", { lanes: Ot(po) }],
  ["saic-maxus", {
    lanes: Ot(Qu(yo)),
    imageSize: { width: 1920, height: 1080 }
  }],
  ["saic-volkswagen", { lanes: Ot(vo) }],
  ["gac-toyota", {
    lanes: Ot(Qu(So)),
    imageSize: { width: 1280, height: 720 },
    fitBottom: !0
  }],
  ["xiaomi", {
    lanes: Ot(Ao),
    imageSize: { width: 760, height: 1120 },
    fitTop: !0,
    fitBottom: !0
  }],
  ["lingdong-robotics", {
    lanes: Ot(Eo),
    imageSize: { width: 1920, height: 1080 },
    fitBottom: !0
  }],
  ["in-house", {
    lanes: Ot(zo),
    imageSize: { width: 2048, height: 1200 },
    fitBottom: !0
  }],
  ["beijing-offroad", {
    lanes: Ot(Qu(wo)),
    imageSize: { width: 1280, height: 720 },
    fitBottom: !0,
    uniqueCards: !0
  }],
  ["plane-draft", {
    lanes: Ot(_o),
    imageSize: { width: 1920, height: 1200 },
    fitBottom: !0
  }]
]), Ho = (A, j) => (A % j + j) % j, No = (A, j, U, s) => {
  const H = Math.max(166, Math.min(A * 0.215, 440)), $ = H * Hs, ae = A < 600 ? 12 : 18, L = Math.max(1, Math.round(A / (2 * ($ + ae))));
  let z = j, w = $;
  s && (w = Math.min($, A * 0.96 / (2 * L) - ae), z = Ot(Array.from({ length: Math.ceil(j.length / L) }, (I, re) => {
    const ne = re * L, x = j.slice(ne, ne + L);
    return {
      id: x[0].id,
      title: x.map((se) => se.title).join("、"),
      cards: x.flatMap((se) => se.cards.map((ve) => ({ ...ve, id: `${se.id}-${ve.id}` })))
    };
  }))), z = z.map((I) => ({
    ...I,
    tileHeight: w * (I.imageSize ? I.imageSize.height / I.imageSize.width : U)
  }));
  const B = z.length, M = Math.max(0, w - H) * U * Bs * bf, K = (I) => I.reduce((re, ne) => re + ne.tileHeight + ae, 0) * bf, He = K(z.slice(Bs)), Be = K(z), Z = B > Ns || U > hf.height / hf.width ? Math.max(Us, Be * 0.85, s ? A : 0) : Us, Ke = He ** 2 / (Z * 5), Ne = He + Ke * 0.7, tt = Math.max(90, A * 0.32), Y = A + tt * 2;
  return { width: A, rows: z, tileWidth: w, extraHeight: M, extensionHeight: Ne, projectionRise: Ke, wallPerspective: Z, gap: ae, overscan: tt, laneWidth: Y };
};
function of(A, j) {
  if (!j.length) return;
  const U = A.getBoundingClientRect(), s = Math.max(0, U.left), H = Math.min(document.documentElement.clientWidth, U.right), $ = Math.max(0, U.top), ae = Math.min(window.innerHeight, U.bottom), L = j.flatMap((B) => [...B.querySelectorAll("img[data-gallery-image]:not([src])")].map((M) => {
    const K = M.getBoundingClientRect();
    return {
      image: M,
      visible: K.right > s && K.left < H && K.bottom > $ && K.top < ae
    };
  })), z = new Set(L.filter((B) => B.visible).map(({ image: B }) => B.dataset.galleryImage)), w = new Set([...z].slice(0, Co));
  L.sort((B, M) => Number(M.visible) - Number(B.visible));
  for (const { image: B } of L) {
    const M = B.dataset.galleryImage;
    z.has(M) && (B.loading = "eager"), B.fetchPriority = w.has(M) ? "high" : z.has(M) ? "auto" : "low", B.src = M;
  }
}
function Rs(A) {
  const j = [...A.querySelectorAll("[data-gallery-image-row]")];
  if (typeof IntersectionObserver != "function")
    return of(A, j), () => {
    };
  const U = window.matchMedia(Bo);
  let s;
  const H = () => {
    s == null || s.disconnect();
    const $ = new Set(j.filter((L) => {
      const z = L.getBoundingClientRect();
      return z.bottom > 0 && z.top < window.innerHeight;
    }));
    of(A, [...$]);
    const ae = U.matches ? A.closest(".body-inner") : null;
    s = new IntersectionObserver((L, z) => {
      const w = new Set(L.filter((B) => B.isIntersecting).map((B) => B.target));
      of(A, j.filter((B) => w.has(B))), w.forEach((B) => z.unobserve(B));
    }, { root: ae, rootMargin: U.matches ? "120px 0px" : "240px 0px" }), j.forEach((L) => {
      $.has(L) || s.observe(L);
    });
  };
  return H(), U.addEventListener("change", H), () => {
    s.disconnect(), U.removeEventListener("change", H);
  };
}
function Ro({ lanes: A, imageSize: j, fitTop: U, fitBottom: s, uniqueCards: H }) {
  const $ = j.height / j.width, ae = Le.useRef(null), L = Le.useRef(null), z = Le.useRef([]), w = Le.useRef(A.map((Y, I) => I * 0.37 % 1)), B = Le.useRef(A.map(() => 0)), M = Le.useRef(-1), K = Le.useRef({ x: 0, y: 0 }), [He, Be] = Le.useState(null), [Z, Ke] = Le.useState(null);
  Le.useLayoutEffect(() => {
    const Y = ae.current, I = (ne) => {
      ne > 0 && Ke((x) => (x == null ? void 0 : x.width) === ne ? x : No(ne, A, $, H));
    };
    I(Y.clientWidth);
    const re = new ResizeObserver(([ne]) => I(ne.contentRect.width));
    return re.observe(Y), () => re.disconnect();
  }, [A, $, H]), Le.useLayoutEffect(() => {
    if (!Z) return;
    const Y = ae.current, I = L.current, re = Math.min(42, Z.width * 0.035), ne = Z.rows.map((we) => H ? 2 * Math.PI * re : we.cards.length * (Z.tileWidth + Z.gap)), x = { x: 0, y: 0 };
    let se = null, ve = null;
    const at = () => {
      I.style.transform = `translate(-50%, -50%) scale(${bf}) rotateX(${Mo + x.y}deg) rotateY(${Oo + x.x}deg) translateZ(-120px)`, Z.rows.forEach((we, p) => {
        const E = w.current[p], N = H ? Math.sin(E * 2 * Math.PI) * re : -E * ne[p], V = z.current[p];
        V.style.transform = H ? `translateX(-50%) translate3d(${N}px, 0, 0)` : `translate3d(${N}px, 0, 0)`;
      });
    }, lt = (we) => {
      const p = se === null ? 0 : Math.min(0.05, (we - se) / 1e3);
      se = we;
      const E = M.current;
      if (E === -1) {
        const N = 1 - Math.exp(-p / 0.12);
        x.x += (K.current.x * Cs * 8 - x.x) * N, x.y += (-K.current.y * Cs * 8 - x.y) * N;
      }
      Z.rows.forEach((N, V) => {
        if (E === V) {
          B.current[V] = 0;
          return;
        }
        const fe = 1 - Math.exp(-p / 0.28);
        B.current[V] += (N.velocity - B.current[V]) * fe, w.current[V] = Ho(
          w.current[V] + B.current[V] * p / ne[V],
          1
        );
      }), at(), ve = requestAnimationFrame(lt);
    }, ke = () => {
      cancelAnimationFrame(ve), ve = null, se = null;
    };
    if (Y.style.removeProperty("--dw-top-inset"), at(), s) {
      const we = I.getBoundingClientRect(), p = Y.getBoundingClientRect().top, E = U ? Math.max(0, Math.ceil(p - we.top) + 24) : 0;
      E && Y.style.setProperty("--dw-top-inset", `${E}px`), Y.style.setProperty("--dw-content-height", `${Math.ceil(we.bottom - p) + E + 24}px`);
    }
    const Nt = Rs(Y), ht = new IntersectionObserver(([we]) => {
      we.isIntersecting && ve === null && (ve = requestAnimationFrame(lt)), we.isIntersecting || ke();
    });
    return ht.observe(Y), () => {
      ke(), ht.disconnect(), Nt();
    };
  }, [Z, U, s, H]);
  function Ne(Y) {
    if (Y.pointerType === "touch") return;
    const I = Y.currentTarget.getBoundingClientRect(), re = Y.target.closest("[data-cluster-tile]");
    K.current = {
      x: (Y.clientX - I.left) / I.width - 0.5,
      y: (Y.clientY - I.top) / I.height - 0.5
    }, M.current = re ? Number(re.dataset.lane) : -1, Be((re == null ? void 0 : re.dataset.clusterTile) ?? null);
  }
  function tt() {
    M.current = -1, Be(null), K.current = { x: 0, y: 0 };
  }
  return /* @__PURE__ */ ot.jsx(
    "div",
    {
      ref: ae,
      className: H ? "project-drift-wall project-drift-wall--unique" : "project-drift-wall",
      style: Z ? {
        "--dw-extra-height": `${Z.extraHeight}px`,
        "--dw-extension-height": `${Z.extensionHeight}px`,
        "--dw-projection-rise": `${Z.projectionRise}px`,
        "--dw-perspective": `${Z.wallPerspective}px`,
        "--dw-bottom-fade-inset": !s && A.length > Ns ? "calc(var(--dw-base-height) * 0.47)" : void 0
      } : void 0,
      onPointerOver: Ne,
      onPointerMove: Ne,
      onPointerLeave: tt,
      children: Z && /* @__PURE__ */ ot.jsx(
        "div",
        {
          ref: L,
          className: "project-drift-wall__plane",
          style: {
            "--dw-tile-width": `${Z.tileWidth}px`,
            "--dw-gap": `${Z.gap}px`,
            "--dw-overscan": `${Z.overscan}px`
          },
          children: Z.rows.map((Y, I) => {
            const re = Y.cards.length * (Z.tileWidth + Z.gap), ne = H ? 1 : Math.max(2, Math.ceil(Z.laneWidth / re) + 1);
            return /* @__PURE__ */ ot.jsx(
              "div",
              {
                className: "project-drift-wall__lane",
                role: "group",
                "aria-label": Y.title,
                "data-gallery-image-row": !0,
                style: { "--dw-tile-height": `${Y.tileHeight}px` },
                children: /* @__PURE__ */ ot.jsx("div", { className: "project-drift-wall__track", ref: (x) => {
                  z.current[I] = x;
                }, children: Array.from({ length: ne }, (x, se) => Y.cards.map((ve) => {
                  const at = `${Y.id}-${se}-${ve.id}`;
                  return /* @__PURE__ */ ot.jsx(
                    "div",
                    {
                      className: He === at ? "project-drift-wall__tile is-active" : "project-drift-wall__tile",
                      "data-cluster-tile": at,
                      "data-lane": I,
                      "aria-hidden": se > 0 ? !0 : void 0,
                      children: /* @__PURE__ */ ot.jsx("span", { className: "project-drift-wall__inner", children: /* @__PURE__ */ ot.jsx(
                        "img",
                        {
                          "data-gallery-image": ve.image,
                          alt: se ? "" : ve.label,
                          ...ve.imageSize ?? j,
                          decoding: "async",
                          draggable: !1
                        }
                      ) })
                    },
                    at
                  );
                })) })
              },
              Y.id
            );
          })
        }
      )
    }
  );
}
function xo({ lanes: A, imageSize: j }) {
  const U = Le.useRef(null);
  return Le.useLayoutEffect(() => Rs(U.current), [A]), /* @__PURE__ */ ot.jsx("div", { ref: U, className: "project-gallery-static", style: { "--dw-tile-scale": Hs }, children: A.map((s) => /* @__PURE__ */ ot.jsx(
    "div",
    {
      className: "project-gallery-static__lane",
      tabIndex: 0,
      role: "region",
      "aria-label": s.title,
      "data-gallery-image-row": !0,
      children: s.cards.map((H) => /* @__PURE__ */ ot.jsx(
        "img",
        {
          "data-gallery-image": H.image,
          alt: H.label,
          ...H.imageSize ?? j,
          loading: "lazy",
          decoding: "async"
        },
        H.id
      ))
    },
    s.id
  )) });
}
function ko({ lanes: A, imageSize: j = hf, fitTop: U = !1, fitBottom: s = !1, uniqueCards: H = !1 }) {
  const [$, ae] = Le.useState(() => window.matchMedia(Os).matches);
  return Le.useEffect(() => {
    const L = window.matchMedia(Os), z = () => ae(L.matches);
    return L.addEventListener("change", z), z(), () => L.removeEventListener("change", z);
  }, []), $ ? /* @__PURE__ */ ot.jsx(xo, { lanes: A, imageSize: j }) : /* @__PURE__ */ ot.jsx(
    Ro,
    {
      lanes: A,
      imageSize: j,
      fitTop: U,
      fitBottom: s,
      uniqueCards: H
    }
  );
}
let Ea;
function jo() {
  const A = document.querySelector("[data-project-gallery]");
  if ((Ea == null ? void 0 : Ea.host) === A) return;
  Ea == null || Ea.root.unmount(), Ea = void 0;
  const j = Uo.get(A == null ? void 0 : A.dataset.projectGallery);
  if (!j) return;
  const U = ho.createRoot(A);
  Ea = { host: A, root: U }, U.render(/* @__PURE__ */ ot.jsx(ko, { ...j }));
}
export {
  ho as c,
  ot as j,
  Le as r,
  jo as s
};

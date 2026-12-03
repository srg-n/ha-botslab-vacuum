function Ig(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Au = { exports: {} }, Bi = {};
var Lp;
function Db() {
  if (Lp) return Bi;
  Lp = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function i(l, s, u) {
    var m = null;
    if (u !== void 0 && (m = "" + u), s.key !== void 0 && (m = "" + s.key), "key" in s) {
      u = {};
      for (var _ in s)
        _ !== "key" && (u[_] = s[_]);
    } else u = s;
    return s = u.ref, {
      $$typeof: n,
      type: l,
      key: m,
      ref: s !== void 0 ? s : null,
      props: u
    };
  }
  return Bi.Fragment = o, Bi.jsx = i, Bi.jsxs = i, Bi;
}
var Up;
function Lb() {
  return Up || (Up = 1, Au.exports = Db()), Au.exports;
}
var f = Lb(), Cu = { exports: {} }, Se = {};
var Yp;
function Ub() {
  if (Yp) return Se;
  Yp = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), i = /* @__PURE__ */ Symbol.for("react.fragment"), l = /* @__PURE__ */ Symbol.for("react.strict_mode"), s = /* @__PURE__ */ Symbol.for("react.profiler"), u = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), x = Symbol.iterator;
  function k(S) {
    return S === null || typeof S != "object" ? null : (S = x && S[x] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, M = {};
  function A(S, Y, Q) {
    this.props = S, this.context = Y, this.refs = M, this.updater = Q || w;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(S, Y) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, Y, "setState");
  }, A.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function H() {
  }
  H.prototype = A.prototype;
  function j(S, Y, Q) {
    this.props = S, this.context = Y, this.refs = M, this.updater = Q || w;
  }
  var L = j.prototype = new H();
  L.constructor = j, C(L, A.prototype), L.isPureReactComponent = !0;
  var B = Array.isArray;
  function J() {
  }
  var V = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function oe(S, Y, Q) {
    var ae = Q.ref;
    return {
      $$typeof: n,
      type: S,
      key: Y,
      ref: ae !== void 0 ? ae : null,
      props: Q
    };
  }
  function me(S, Y) {
    return oe(S.type, Y, S.props);
  }
  function ie(S) {
    return typeof S == "object" && S !== null && S.$$typeof === n;
  }
  function P(S) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(Q) {
      return Y[Q];
    });
  }
  var ee = /\/+/g;
  function F(S, Y) {
    return typeof S == "object" && S !== null && S.key != null ? P("" + S.key) : Y.toString(36);
  }
  function W(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(J, J) : (S.status = "pending", S.then(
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
  function T(S, Y, Q, ae, le) {
    var ye = typeof S;
    (ye === "undefined" || ye === "boolean") && (S = null);
    var ke = !1;
    if (S === null) ke = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          ke = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case n:
            case o:
              ke = !0;
              break;
            case v:
              return ke = S._init, T(
                ke(S._payload),
                Y,
                Q,
                ae,
                le
              );
          }
      }
    if (ke)
      return le = le(S), ke = ae === "" ? "." + F(S, 0) : ae, B(le) ? (Q = "", ke != null && (Q = ke.replace(ee, "$&/") + "/"), T(le, Y, Q, "", function(ut) {
        return ut;
      })) : le != null && (ie(le) && (le = me(
        le,
        Q + (le.key == null || S && S.key === le.key ? "" : ("" + le.key).replace(
          ee,
          "$&/"
        ) + "/") + ke
      )), Y.push(le)), 1;
    ke = 0;
    var Ee = ae === "" ? "." : ae + ":";
    if (B(S))
      for (var Ce = 0; Ce < S.length; Ce++)
        ae = S[Ce], ye = Ee + F(ae, Ce), ke += T(
          ae,
          Y,
          Q,
          ye,
          le
        );
    else if (Ce = k(S), typeof Ce == "function")
      for (S = Ce.call(S), Ce = 0; !(ae = S.next()).done; )
        ae = ae.value, ye = Ee + F(ae, Ce++), ke += T(
          ae,
          Y,
          Q,
          ye,
          le
        );
    else if (ye === "object") {
      if (typeof S.then == "function")
        return T(
          W(S),
          Y,
          Q,
          ae,
          le
        );
      throw Y = String(S), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ke;
  }
  function X(S, Y, Q) {
    if (S == null) return S;
    var ae = [], le = 0;
    return T(S, ae, "", "", function(ye) {
      return Y.call(Q, ye, le++);
    }), ae;
  }
  function K(S) {
    if (S._status === -1) {
      var Y = S._result;
      Y = Y(), Y.then(
        function(Q) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = Q);
        },
        function(Q) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = Q);
        }
      ), S._status === -1 && (S._status = 0, S._result = Y);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var se = typeof reportError == "function" ? reportError : function(S) {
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
  }, ne = {
    map: X,
    forEach: function(S, Y, Q) {
      X(
        S,
        function() {
          Y.apply(this, arguments);
        },
        Q
      );
    },
    count: function(S) {
      var Y = 0;
      return X(S, function() {
        Y++;
      }), Y;
    },
    toArray: function(S) {
      return X(S, function(Y) {
        return Y;
      }) || [];
    },
    only: function(S) {
      if (!ie(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return Se.Activity = b, Se.Children = ne, Se.Component = A, Se.Fragment = i, Se.Profiler = s, Se.PureComponent = j, Se.StrictMode = l, Se.Suspense = p, Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, Se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return V.H.useMemoCache(S);
    }
  }, Se.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, Se.cacheSignal = function() {
    return null;
  }, Se.cloneElement = function(S, Y, Q) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var ae = C({}, S.props), le = S.key;
    if (Y != null)
      for (ye in Y.key !== void 0 && (le = "" + Y.key), Y)
        !te.call(Y, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && Y.ref === void 0 || (ae[ye] = Y[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) ae.children = Q;
    else if (1 < ye) {
      for (var ke = Array(ye), Ee = 0; Ee < ye; Ee++)
        ke[Ee] = arguments[Ee + 2];
      ae.children = ke;
    }
    return oe(S.type, le, ae);
  }, Se.createContext = function(S) {
    return S = {
      $$typeof: m,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: u,
      _context: S
    }, S;
  }, Se.createElement = function(S, Y, Q) {
    var ae, le = {}, ye = null;
    if (Y != null)
      for (ae in Y.key !== void 0 && (ye = "" + Y.key), Y)
        te.call(Y, ae) && ae !== "key" && ae !== "__self" && ae !== "__source" && (le[ae] = Y[ae]);
    var ke = arguments.length - 2;
    if (ke === 1) le.children = Q;
    else if (1 < ke) {
      for (var Ee = Array(ke), Ce = 0; Ce < ke; Ce++)
        Ee[Ce] = arguments[Ce + 2];
      le.children = Ee;
    }
    if (S && S.defaultProps)
      for (ae in ke = S.defaultProps, ke)
        le[ae] === void 0 && (le[ae] = ke[ae]);
    return oe(S, ye, le);
  }, Se.createRef = function() {
    return { current: null };
  }, Se.forwardRef = function(S) {
    return { $$typeof: _, render: S };
  }, Se.isValidElement = ie, Se.lazy = function(S) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: S },
      _init: K
    };
  }, Se.memo = function(S, Y) {
    return {
      $$typeof: g,
      type: S,
      compare: Y === void 0 ? null : Y
    };
  }, Se.startTransition = function(S) {
    var Y = V.T, Q = {};
    V.T = Q;
    try {
      var ae = S(), le = V.S;
      le !== null && le(Q, ae), typeof ae == "object" && ae !== null && typeof ae.then == "function" && ae.then(J, se);
    } catch (ye) {
      se(ye);
    } finally {
      Y !== null && Q.types !== null && (Y.types = Q.types), V.T = Y;
    }
  }, Se.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, Se.use = function(S) {
    return V.H.use(S);
  }, Se.useActionState = function(S, Y, Q) {
    return V.H.useActionState(S, Y, Q);
  }, Se.useCallback = function(S, Y) {
    return V.H.useCallback(S, Y);
  }, Se.useContext = function(S) {
    return V.H.useContext(S);
  }, Se.useDebugValue = function() {
  }, Se.useDeferredValue = function(S, Y) {
    return V.H.useDeferredValue(S, Y);
  }, Se.useEffect = function(S, Y) {
    return V.H.useEffect(S, Y);
  }, Se.useEffectEvent = function(S) {
    return V.H.useEffectEvent(S);
  }, Se.useId = function() {
    return V.H.useId();
  }, Se.useImperativeHandle = function(S, Y, Q) {
    return V.H.useImperativeHandle(S, Y, Q);
  }, Se.useInsertionEffect = function(S, Y) {
    return V.H.useInsertionEffect(S, Y);
  }, Se.useLayoutEffect = function(S, Y) {
    return V.H.useLayoutEffect(S, Y);
  }, Se.useMemo = function(S, Y) {
    return V.H.useMemo(S, Y);
  }, Se.useOptimistic = function(S, Y) {
    return V.H.useOptimistic(S, Y);
  }, Se.useReducer = function(S, Y, Q) {
    return V.H.useReducer(S, Y, Q);
  }, Se.useRef = function(S) {
    return V.H.useRef(S);
  }, Se.useState = function(S) {
    return V.H.useState(S);
  }, Se.useSyncExternalStore = function(S, Y, Q) {
    return V.H.useSyncExternalStore(
      S,
      Y,
      Q
    );
  }, Se.useTransition = function() {
    return V.H.useTransition();
  }, Se.version = "19.2.3", Se;
}
var Hp;
function rd() {
  return Hp || (Hp = 1, Cu.exports = Ub()), Cu.exports;
}
var N = rd();
const Ji = /* @__PURE__ */ Ig(N);
var Mu = { exports: {} }, Gi = {}, Ou = { exports: {} }, ju = {};
var Zp;
function Yb() {
  return Zp || (Zp = 1, (function(n) {
    function o(T, X) {
      var K = T.length;
      T.push(X);
      e: for (; 0 < K; ) {
        var se = K - 1 >>> 1, ne = T[se];
        if (0 < s(ne, X))
          T[se] = X, T[K] = ne, K = se;
        else break e;
      }
    }
    function i(T) {
      return T.length === 0 ? null : T[0];
    }
    function l(T) {
      if (T.length === 0) return null;
      var X = T[0], K = T.pop();
      if (K !== X) {
        T[0] = K;
        e: for (var se = 0, ne = T.length, S = ne >>> 1; se < S; ) {
          var Y = 2 * (se + 1) - 1, Q = T[Y], ae = Y + 1, le = T[ae];
          if (0 > s(Q, K))
            ae < ne && 0 > s(le, Q) ? (T[se] = le, T[ae] = K, se = ae) : (T[se] = Q, T[Y] = K, se = Y);
          else if (ae < ne && 0 > s(le, K))
            T[se] = le, T[ae] = K, se = ae;
          else break e;
        }
      }
      return X;
    }
    function s(T, X) {
      var K = T.sortIndex - X.sortIndex;
      return K !== 0 ? K : T.id - X.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      n.unstable_now = function() {
        return u.now();
      };
    } else {
      var m = Date, _ = m.now();
      n.unstable_now = function() {
        return m.now() - _;
      };
    }
    var p = [], g = [], v = 1, b = null, x = 3, k = !1, w = !1, C = !1, M = !1, A = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function L(T) {
      for (var X = i(g); X !== null; ) {
        if (X.callback === null) l(g);
        else if (X.startTime <= T)
          l(g), X.sortIndex = X.expirationTime, o(p, X);
        else break;
        X = i(g);
      }
    }
    function B(T) {
      if (C = !1, L(T), !w)
        if (i(p) !== null)
          w = !0, J || (J = !0, P());
        else {
          var X = i(g);
          X !== null && W(B, X.startTime - T);
        }
    }
    var J = !1, V = -1, te = 5, oe = -1;
    function me() {
      return M ? !0 : !(n.unstable_now() - oe < te);
    }
    function ie() {
      if (M = !1, J) {
        var T = n.unstable_now();
        oe = T;
        var X = !0;
        try {
          e: {
            w = !1, C && (C = !1, H(V), V = -1), k = !0;
            var K = x;
            try {
              t: {
                for (L(T), b = i(p); b !== null && !(b.expirationTime > T && me()); ) {
                  var se = b.callback;
                  if (typeof se == "function") {
                    b.callback = null, x = b.priorityLevel;
                    var ne = se(
                      b.expirationTime <= T
                    );
                    if (T = n.unstable_now(), typeof ne == "function") {
                      b.callback = ne, L(T), X = !0;
                      break t;
                    }
                    b === i(p) && l(p), L(T);
                  } else l(p);
                  b = i(p);
                }
                if (b !== null) X = !0;
                else {
                  var S = i(g);
                  S !== null && W(
                    B,
                    S.startTime - T
                  ), X = !1;
                }
              }
              break e;
            } finally {
              b = null, x = K, k = !1;
            }
            X = void 0;
          }
        } finally {
          X ? P() : J = !1;
        }
      }
    }
    var P;
    if (typeof j == "function")
      P = function() {
        j(ie);
      };
    else if (typeof MessageChannel < "u") {
      var ee = new MessageChannel(), F = ee.port2;
      ee.port1.onmessage = ie, P = function() {
        F.postMessage(null);
      };
    } else
      P = function() {
        A(ie, 0);
      };
    function W(T, X) {
      V = A(function() {
        T(n.unstable_now());
      }, X);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(T) {
      T.callback = null;
    }, n.unstable_forceFrameRate = function(T) {
      0 > T || 125 < T ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : te = 0 < T ? Math.floor(1e3 / T) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, n.unstable_next = function(T) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = x;
      }
      var K = x;
      x = X;
      try {
        return T();
      } finally {
        x = K;
      }
    }, n.unstable_requestPaint = function() {
      M = !0;
    }, n.unstable_runWithPriority = function(T, X) {
      switch (T) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          T = 3;
      }
      var K = x;
      x = T;
      try {
        return X();
      } finally {
        x = K;
      }
    }, n.unstable_scheduleCallback = function(T, X, K) {
      var se = n.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? se + K : se) : K = se, T) {
        case 1:
          var ne = -1;
          break;
        case 2:
          ne = 250;
          break;
        case 5:
          ne = 1073741823;
          break;
        case 4:
          ne = 1e4;
          break;
        default:
          ne = 5e3;
      }
      return ne = K + ne, T = {
        id: v++,
        callback: X,
        priorityLevel: T,
        startTime: K,
        expirationTime: ne,
        sortIndex: -1
      }, K > se ? (T.sortIndex = K, o(g, T), i(p) === null && T === i(g) && (C ? (H(V), V = -1) : C = !0, W(B, K - se))) : (T.sortIndex = ne, o(p, T), w || k || (w = !0, J || (J = !0, P()))), T;
    }, n.unstable_shouldYield = me, n.unstable_wrapCallback = function(T) {
      var X = x;
      return function() {
        var K = x;
        x = X;
        try {
          return T.apply(this, arguments);
        } finally {
          x = K;
        }
      };
    };
  })(ju)), ju;
}
var Bp;
function Hb() {
  return Bp || (Bp = 1, Ou.exports = Yb()), Ou.exports;
}
var Ru = { exports: {} }, zt = {};
var Gp;
function Zb() {
  if (Gp) return zt;
  Gp = 1;
  var n = rd();
  function o(p) {
    var g = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        g += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return "Minified React error #" + p + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var l = {
    d: {
      f: i,
      r: function() {
        throw Error(o(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, s = /* @__PURE__ */ Symbol.for("react.portal");
  function u(p, g, v) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: b == null ? null : "" + b,
      children: p,
      containerInfo: g,
      implementation: v
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(p, g) {
    if (p === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, zt.createPortal = function(p, g) {
    var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(o(299));
    return u(p, g, null, v);
  }, zt.flushSync = function(p) {
    var g = m.T, v = l.p;
    try {
      if (m.T = null, l.p = 2, p) return p();
    } finally {
      m.T = g, l.p = v, l.d.f();
    }
  }, zt.preconnect = function(p, g) {
    typeof p == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, l.d.C(p, g));
  }, zt.prefetchDNS = function(p) {
    typeof p == "string" && l.d.D(p);
  }, zt.preinit = function(p, g) {
    if (typeof p == "string" && g && typeof g.as == "string") {
      var v = g.as, b = _(v, g.crossOrigin), x = typeof g.integrity == "string" ? g.integrity : void 0, k = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      v === "style" ? l.d.S(
        p,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: b,
          integrity: x,
          fetchPriority: k
        }
      ) : v === "script" && l.d.X(p, {
        crossOrigin: b,
        integrity: x,
        fetchPriority: k,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, zt.preinitModule = function(p, g) {
    if (typeof p == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var v = _(
            g.as,
            g.crossOrigin
          );
          l.d.M(p, {
            crossOrigin: v,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && l.d.M(p);
  }, zt.preload = function(p, g) {
    if (typeof p == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var v = g.as, b = _(v, g.crossOrigin);
      l.d.L(p, v, {
        crossOrigin: b,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, zt.preloadModule = function(p, g) {
    if (typeof p == "string")
      if (g) {
        var v = _(g.as, g.crossOrigin);
        l.d.m(p, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: v,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else l.d.m(p);
  }, zt.requestFormReset = function(p) {
    l.d.r(p);
  }, zt.unstable_batchedUpdates = function(p, g) {
    return p(g);
  }, zt.useFormState = function(p, g, v) {
    return m.H.useFormState(p, g, v);
  }, zt.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, zt.version = "19.2.3", zt;
}
var Kp;
function Bb() {
  if (Kp) return Ru.exports;
  Kp = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Ru.exports = Zb(), Ru.exports;
}
var Vp;
function Gb() {
  if (Vp) return Gi;
  Vp = 1;
  var n = Hb(), o = rd(), i = Bb();
  function l(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function u(e) {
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
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (u(e) !== e)
      throw Error(l(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = u(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var a = e, r = t; ; ) {
      var c = a.return;
      if (c === null) break;
      var d = c.alternate;
      if (d === null) {
        if (r = c.return, r !== null) {
          a = r;
          continue;
        }
        break;
      }
      if (c.child === d.child) {
        for (d = c.child; d; ) {
          if (d === a) return p(c), e;
          if (d === r) return p(c), t;
          d = d.sibling;
        }
        throw Error(l(188));
      }
      if (a.return !== r.return) a = c, r = d;
      else {
        for (var h = !1, y = c.child; y; ) {
          if (y === a) {
            h = !0, a = c, r = d;
            break;
          }
          if (y === r) {
            h = !0, r = c, a = d;
            break;
          }
          y = y.sibling;
        }
        if (!h) {
          for (y = d.child; y; ) {
            if (y === a) {
              h = !0, a = d, r = c;
              break;
            }
            if (y === r) {
              h = !0, r = d, a = c;
              break;
            }
            y = y.sibling;
          }
          if (!h) throw Error(l(189));
        }
      }
      if (a.alternate !== r) throw Error(l(190));
    }
    if (a.tag !== 3) throw Error(l(188));
    return a.stateNode.current === a ? e : t;
  }
  function v(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = v(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var b = Object.assign, x = /* @__PURE__ */ Symbol.for("react.element"), k = /* @__PURE__ */ Symbol.for("react.transitional.element"), w = /* @__PURE__ */ Symbol.for("react.portal"), C = /* @__PURE__ */ Symbol.for("react.fragment"), M = /* @__PURE__ */ Symbol.for("react.strict_mode"), A = /* @__PURE__ */ Symbol.for("react.profiler"), H = /* @__PURE__ */ Symbol.for("react.consumer"), j = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), J = /* @__PURE__ */ Symbol.for("react.suspense_list"), V = /* @__PURE__ */ Symbol.for("react.memo"), te = /* @__PURE__ */ Symbol.for("react.lazy"), oe = /* @__PURE__ */ Symbol.for("react.activity"), me = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), ie = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ee = /* @__PURE__ */ Symbol.for("react.client.reference");
  function F(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case A:
        return "Profiler";
      case M:
        return "StrictMode";
      case B:
        return "Suspense";
      case J:
        return "SuspenseList";
      case oe:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case w:
          return "Portal";
        case j:
          return e.displayName || "Context";
        case H:
          return (e._context.displayName || "Context") + ".Consumer";
        case L:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case V:
          return t = e.displayName || null, t !== null ? t : F(e.type) || "Memo";
        case te:
          t = e._payload, e = e._init;
          try {
            return F(e(t));
          } catch {
          }
      }
    return null;
  }
  var W = Array.isArray, T = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, K = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, se = [], ne = -1;
  function S(e) {
    return { current: e };
  }
  function Y(e) {
    0 > ne || (e.current = se[ne], se[ne] = null, ne--);
  }
  function Q(e, t) {
    ne++, se[ne] = e.current, e.current = t;
  }
  var ae = S(null), le = S(null), ye = S(null), ke = S(null);
  function Ee(e, t) {
    switch (Q(ye, t), Q(le, e), Q(ae, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ip(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ip(t), e = rp(t, e);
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
    Y(ae), Q(ae, e);
  }
  function Ce() {
    Y(ae), Y(le), Y(ye);
  }
  function ut(e) {
    e.memoizedState !== null && Q(ke, e);
    var t = ae.current, a = rp(t, e.type);
    t !== a && (Q(le, e), Q(ae, a));
  }
  function re(e) {
    le.current === e && (Y(ae), Y(le)), ke.current === e && (Y(ke), Ui._currentValue = K);
  }
  var ue, fe;
  function be(e) {
    if (ue === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ue = t && t[1] || "", fe = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ue + e + fe;
  }
  var ze = !1;
  function rt(e, t) {
    if (!e || ze) return "";
    ze = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var I = function() {
                throw Error();
              };
              if (Object.defineProperty(I.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(I, []);
                } catch (Z) {
                  var U = Z;
                }
                Reflect.construct(e, [], I);
              } else {
                try {
                  I.call();
                } catch (Z) {
                  U = Z;
                }
                e.call(I.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (Z) {
                U = Z;
              }
              (I = e()) && typeof I.catch == "function" && I.catch(function() {
              });
            }
          } catch (Z) {
            if (Z && U && typeof Z.stack == "string")
              return [Z.stack, U.stack];
          }
          return [null, null];
        }
      };
      r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var c = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        "name"
      );
      c && c.configurable && Object.defineProperty(
        r.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var d = r.DetermineComponentFrameRoot(), h = d[0], y = d[1];
      if (h && y) {
        var E = h.split(`
`), D = y.split(`
`);
        for (c = r = 0; r < E.length && !E[r].includes("DetermineComponentFrameRoot"); )
          r++;
        for (; c < D.length && !D[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (r === E.length || c === D.length)
          for (r = E.length - 1, c = D.length - 1; 1 <= r && 0 <= c && E[r] !== D[c]; )
            c--;
        for (; 1 <= r && 0 <= c; r--, c--)
          if (E[r] !== D[c]) {
            if (r !== 1 || c !== 1)
              do
                if (r--, c--, 0 > c || E[r] !== D[c]) {
                  var G = `
` + E[r].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= r && 0 <= c);
            break;
          }
      }
    } finally {
      ze = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? be(a) : "";
  }
  function fn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return be(e.type);
      case 16:
        return be("Lazy");
      case 13:
        return e.child !== t && t !== null ? be("Suspense Fallback") : be("Suspense");
      case 19:
        return be("SuspenseList");
      case 0:
      case 15:
        return rt(e.type, !1);
      case 11:
        return rt(e.type.render, !1);
      case 1:
        return rt(e.type, !0);
      case 31:
        return be("Activity");
      default:
        return "";
    }
  }
  function Ve(e) {
    try {
      var t = "", a = null;
      do
        t += fn(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (r) {
      return `
Error generating stack: ` + r.message + `
` + r.stack;
    }
  }
  var yt = Object.prototype.hasOwnProperty, Na = n.unstable_scheduleCallback, Io = n.unstable_cancelCallback, ds = n.unstable_shouldYield, ms = n.unstable_requestPaint, At = n.unstable_now, fs = n.unstable_getCurrentPriorityLevel, lr = n.unstable_ImmediatePriority, sr = n.unstable_UserBlockingPriority, Ja = n.unstable_NormalPriority, _s = n.unstable_LowPriority, cr = n.unstable_IdlePriority, ur = n.log, ps = n.unstable_setDisableYieldValue, Pn = null, We = null;
  function dt(e) {
    if (typeof ur == "function" && ps(e), We && typeof We.setStrictMode == "function")
      try {
        We.setStrictMode(Pn, e);
      } catch {
      }
  }
  var qe = Math.clz32 ? Math.clz32 : gs, dr = Math.log, Aa = Math.LN2;
  function gs(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (dr(e) / Aa | 0) | 0;
  }
  var mr = 256, fr = 262144, _r = 4194304;
  function Ca(e) {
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
  function pr(e, t, a) {
    var r = e.pendingLanes;
    if (r === 0) return 0;
    var c = 0, d = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var y = r & 134217727;
    return y !== 0 ? (r = y & ~d, r !== 0 ? c = Ca(r) : (h &= y, h !== 0 ? c = Ca(h) : a || (a = y & ~e, a !== 0 && (c = Ca(a))))) : (y = r & ~d, y !== 0 ? c = Ca(y) : h !== 0 ? c = Ca(h) : a || (a = r & ~e, a !== 0 && (c = Ca(a)))), c === 0 ? 0 : t !== 0 && t !== c && (t & d) === 0 && (d = c & -c, a = t & -t, d >= a || d === 32 && (a & 4194048) !== 0) ? t : c;
  }
  function Fo(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function kv(e, t) {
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
  function Hd() {
    var e = _r;
    return _r <<= 1, (_r & 62914560) === 0 && (_r = 4194304), e;
  }
  function hs(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Qo(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Sv(e, t, a, r, c, d) {
    var h = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var y = e.entanglements, E = e.expirationTimes, D = e.hiddenUpdates;
    for (a = h & ~a; 0 < a; ) {
      var G = 31 - qe(a), I = 1 << G;
      y[G] = 0, E[G] = -1;
      var U = D[G];
      if (U !== null)
        for (D[G] = null, G = 0; G < U.length; G++) {
          var Z = U[G];
          Z !== null && (Z.lane &= -536870913);
        }
      a &= ~I;
    }
    r !== 0 && Zd(e, r, 0), d !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= d & ~(h & ~t));
  }
  function Zd(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var r = 31 - qe(t);
    e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | a & 261930;
  }
  function Bd(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var r = 31 - qe(a), c = 1 << r;
      c & t | e[r] & t && (e[r] |= t), a &= ~c;
    }
  }
  function Gd(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : vs(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function vs(e) {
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
  function ys(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Kd() {
    var e = X.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ap(e.type));
  }
  function Vd(e, t) {
    var a = X.p;
    try {
      return X.p = e, t();
    } finally {
      X.p = a;
    }
  }
  var In = Math.random().toString(36).slice(2), kt = "__reactFiber$" + In, jt = "__reactProps$" + In, eo = "__reactContainer$" + In, bs = "__reactEvents$" + In, wv = "__reactListeners$" + In, Ev = "__reactHandles$" + In, qd = "__reactResources$" + In, Wo = "__reactMarker$" + In;
  function xs(e) {
    delete e[kt], delete e[jt], delete e[bs], delete e[wv], delete e[Ev];
  }
  function to(e) {
    var t = e[kt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[eo] || a[kt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = fp(e); e !== null; ) {
            if (a = e[kt]) return a;
            e = fp(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function no(e) {
    if (e = e[kt] || e[eo]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Jo(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(l(33));
  }
  function ao(e) {
    var t = e[qd];
    return t || (t = e[qd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function bt(e) {
    e[Wo] = !0;
  }
  var Xd = /* @__PURE__ */ new Set(), $d = {};
  function Ma(e, t) {
    oo(e, t), oo(e + "Capture", t);
  }
  function oo(e, t) {
    for ($d[e] = t, e = 0; e < t.length; e++)
      Xd.add(t[e]);
  }
  var Tv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pd = {}, Id = {};
  function zv(e) {
    return yt.call(Id, e) ? !0 : yt.call(Pd, e) ? !1 : Tv.test(e) ? Id[e] = !0 : (Pd[e] = !0, !1);
  }
  function gr(e, t, a) {
    if (zv(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var r = t.toLowerCase().slice(0, 5);
            if (r !== "data-" && r !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function hr(e, t, a) {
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
  function En(e, t, a, r) {
    if (r === null) e.removeAttribute(a);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + r);
    }
  }
  function Ft(e) {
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
  function Fd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Nv(e, t, a) {
    var r = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var c = r.get, d = r.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(h) {
          a = "" + h, d.call(this, h);
        }
      }), Object.defineProperty(e, t, {
        enumerable: r.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(h) {
          a = "" + h;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ks(e) {
    if (!e._valueTracker) {
      var t = Fd(e) ? "checked" : "value";
      e._valueTracker = Nv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Qd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), r = "";
    return e && (r = Fd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== a ? (t.setValue(e), !0) : !1;
  }
  function vr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Av = /[\n"\\]/g;
  function Qt(e) {
    return e.replace(
      Av,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ss(e, t, a, r, c, d, h, y) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ft(t)) : e.value !== "" + Ft(t) && (e.value = "" + Ft(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? ws(e, h, Ft(t)) : a != null ? ws(e, h, Ft(a)) : r != null && e.removeAttribute("value"), c == null && d != null && (e.defaultChecked = !!d), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + Ft(y) : e.removeAttribute("name");
  }
  function Wd(e, t, a, r, c, d, h, y) {
    if (d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.type = d), t != null || a != null) {
      if (!(d !== "submit" && d !== "reset" || t != null)) {
        ks(e);
        return;
      }
      a = a != null ? "" + Ft(a) : "", t = t != null ? "" + Ft(t) : a, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    r = r ?? c, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = y ? e.checked : !!r, e.defaultChecked = !!r, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), ks(e);
  }
  function ws(e, t, a) {
    t === "number" && vr(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function io(e, t, a, r) {
    if (e = e.options, t) {
      t = {};
      for (var c = 0; c < a.length; c++)
        t["$" + a[c]] = !0;
      for (a = 0; a < e.length; a++)
        c = t.hasOwnProperty("$" + e[a].value), e[a].selected !== c && (e[a].selected = c), c && r && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Ft(a), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === a) {
          e[c].selected = !0, r && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Jd(e, t, a) {
    if (t != null && (t = "" + Ft(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Ft(a) : "";
  }
  function em(e, t, a, r) {
    if (t == null) {
      if (r != null) {
        if (a != null) throw Error(l(92));
        if (W(r)) {
          if (1 < r.length) throw Error(l(93));
          r = r[0];
        }
        a = r;
      }
      a == null && (a = ""), t = a;
    }
    a = Ft(t), e.defaultValue = a, r = e.textContent, r === a && r !== "" && r !== null && (e.value = r), ks(e);
  }
  function ro(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Cv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tm(e, t, a) {
    var r = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Cv.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function nm(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(l(62));
    if (e = e.style, a != null) {
      for (var r in a)
        !a.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
      for (var c in t)
        r = t[c], t.hasOwnProperty(c) && a[c] !== r && tm(e, c, r);
    } else
      for (var d in t)
        t.hasOwnProperty(d) && tm(e, d, t[d]);
  }
  function Es(e) {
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
  var Mv = /* @__PURE__ */ new Map([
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
  ]), Ov = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function yr(e) {
    return Ov.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Tn() {
  }
  var Ts = null;
  function zs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var lo = null, so = null;
  function am(e) {
    var t = no(e);
    if (t && (e = t.stateNode)) {
      var a = e[jt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ss(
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
              'input[name="' + Qt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var r = a[t];
              if (r !== e && r.form === e.form) {
                var c = r[jt] || null;
                if (!c) throw Error(l(90));
                Ss(
                  r,
                  c.value,
                  c.defaultValue,
                  c.defaultValue,
                  c.checked,
                  c.defaultChecked,
                  c.type,
                  c.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              r = a[t], r.form === e.form && Qd(r);
          }
          break e;
        case "textarea":
          Jd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && io(e, !!a.multiple, t, !1);
      }
    }
  }
  var Ns = !1;
  function om(e, t, a) {
    if (Ns) return e(t, a);
    Ns = !0;
    try {
      var r = e(t);
      return r;
    } finally {
      if (Ns = !1, (lo !== null || so !== null) && (rl(), lo && (t = lo, e = so, so = lo = null, am(t), e)))
        for (t = 0; t < e.length; t++) am(e[t]);
    }
  }
  function ei(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var r = a[jt] || null;
    if (r === null) return null;
    a = r[t];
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        l(231, t, typeof a)
      );
    return a;
  }
  var zn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), As = !1;
  if (zn)
    try {
      var ti = {};
      Object.defineProperty(ti, "passive", {
        get: function() {
          As = !0;
        }
      }), window.addEventListener("test", ti, ti), window.removeEventListener("test", ti, ti);
    } catch {
      As = !1;
    }
  var Fn = null, Cs = null, br = null;
  function im() {
    if (br) return br;
    var e, t = Cs, a = t.length, r, c = "value" in Fn ? Fn.value : Fn.textContent, d = c.length;
    for (e = 0; e < a && t[e] === c[e]; e++) ;
    var h = a - e;
    for (r = 1; r <= h && t[a - r] === c[d - r]; r++) ;
    return br = c.slice(e, 1 < r ? 1 - r : void 0);
  }
  function xr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function kr() {
    return !0;
  }
  function rm() {
    return !1;
  }
  function Rt(e) {
    function t(a, r, c, d, h) {
      this._reactName = a, this._targetInst = c, this.type = r, this.nativeEvent = d, this.target = h, this.currentTarget = null;
      for (var y in e)
        e.hasOwnProperty(y) && (a = e[y], this[y] = a ? a(d) : d[y]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? kr : rm, this.isPropagationStopped = rm, this;
    }
    return b(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = kr);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = kr);
      },
      persist: function() {
      },
      isPersistent: kr
    }), t;
  }
  var Oa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Sr = Rt(Oa), ni = b({}, Oa, { view: 0, detail: 0 }), jv = Rt(ni), Ms, Os, ai, wr = b({}, ni, {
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
    getModifierState: Rs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ai && (ai && e.type === "mousemove" ? (Ms = e.screenX - ai.screenX, Os = e.screenY - ai.screenY) : Os = Ms = 0, ai = e), Ms);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Os;
    }
  }), lm = Rt(wr), Rv = b({}, wr, { dataTransfer: 0 }), Dv = Rt(Rv), Lv = b({}, ni, { relatedTarget: 0 }), js = Rt(Lv), Uv = b({}, Oa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Yv = Rt(Uv), Hv = b({}, Oa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Zv = Rt(Hv), Bv = b({}, Oa, { data: 0 }), sm = Rt(Bv), Gv = {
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
  }, Kv = {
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
  }, Vv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function qv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Vv[e]) ? !!t[e] : !1;
  }
  function Rs() {
    return qv;
  }
  var Xv = b({}, ni, {
    key: function(e) {
      if (e.key) {
        var t = Gv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = xr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Kv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rs,
    charCode: function(e) {
      return e.type === "keypress" ? xr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? xr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), $v = Rt(Xv), Pv = b({}, wr, {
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
  }), cm = Rt(Pv), Iv = b({}, ni, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rs
  }), Fv = Rt(Iv), Qv = b({}, Oa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wv = Rt(Qv), Jv = b({}, wr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ey = Rt(Jv), ty = b({}, Oa, {
    newState: 0,
    oldState: 0
  }), ny = Rt(ty), ay = [9, 13, 27, 32], Ds = zn && "CompositionEvent" in window, oi = null;
  zn && "documentMode" in document && (oi = document.documentMode);
  var oy = zn && "TextEvent" in window && !oi, um = zn && (!Ds || oi && 8 < oi && 11 >= oi), dm = " ", mm = !1;
  function fm(e, t) {
    switch (e) {
      case "keyup":
        return ay.indexOf(t.keyCode) !== -1;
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
  function _m(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var co = !1;
  function iy(e, t) {
    switch (e) {
      case "compositionend":
        return _m(t);
      case "keypress":
        return t.which !== 32 ? null : (mm = !0, dm);
      case "textInput":
        return e = t.data, e === dm && mm ? null : e;
      default:
        return null;
    }
  }
  function ry(e, t) {
    if (co)
      return e === "compositionend" || !Ds && fm(e, t) ? (e = im(), br = Cs = Fn = null, co = !1, e) : null;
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
        return um && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ly = {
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
  function pm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ly[e.type] : t === "textarea";
  }
  function gm(e, t, a, r) {
    lo ? so ? so.push(r) : so = [r] : lo = r, t = fl(t, "onChange"), 0 < t.length && (a = new Sr(
      "onChange",
      "change",
      null,
      a,
      r
    ), e.push({ event: a, listeners: t }));
  }
  var ii = null, ri = null;
  function sy(e) {
    J_(e, 0);
  }
  function Er(e) {
    var t = Jo(e);
    if (Qd(t)) return e;
  }
  function hm(e, t) {
    if (e === "change") return t;
  }
  var vm = !1;
  if (zn) {
    var Ls;
    if (zn) {
      var Us = "oninput" in document;
      if (!Us) {
        var ym = document.createElement("div");
        ym.setAttribute("oninput", "return;"), Us = typeof ym.oninput == "function";
      }
      Ls = Us;
    } else Ls = !1;
    vm = Ls && (!document.documentMode || 9 < document.documentMode);
  }
  function bm() {
    ii && (ii.detachEvent("onpropertychange", xm), ri = ii = null);
  }
  function xm(e) {
    if (e.propertyName === "value" && Er(ri)) {
      var t = [];
      gm(
        t,
        ri,
        e,
        zs(e)
      ), om(sy, t);
    }
  }
  function cy(e, t, a) {
    e === "focusin" ? (bm(), ii = t, ri = a, ii.attachEvent("onpropertychange", xm)) : e === "focusout" && bm();
  }
  function uy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Er(ri);
  }
  function dy(e, t) {
    if (e === "click") return Er(t);
  }
  function my(e, t) {
    if (e === "input" || e === "change")
      return Er(t);
  }
  function fy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Bt = typeof Object.is == "function" ? Object.is : fy;
  function li(e, t) {
    if (Bt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), r = Object.keys(t);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var c = a[r];
      if (!yt.call(t, c) || !Bt(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function km(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Sm(e, t) {
    var a = km(e);
    e = 0;
    for (var r; a; ) {
      if (a.nodeType === 3) {
        if (r = e + a.textContent.length, e <= t && r >= t)
          return { node: a, offset: t - e };
        e = r;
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
      a = km(a);
    }
  }
  function wm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Em(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = vr(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = vr(e.document);
    }
    return t;
  }
  function Ys(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _y = zn && "documentMode" in document && 11 >= document.documentMode, uo = null, Hs = null, si = null, Zs = !1;
  function Tm(e, t, a) {
    var r = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Zs || uo == null || uo !== vr(r) || (r = uo, "selectionStart" in r && Ys(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), si && li(si, r) || (si = r, r = fl(Hs, "onSelect"), 0 < r.length && (t = new Sr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: r }), t.target = uo)));
  }
  function ja(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var mo = {
    animationend: ja("Animation", "AnimationEnd"),
    animationiteration: ja("Animation", "AnimationIteration"),
    animationstart: ja("Animation", "AnimationStart"),
    transitionrun: ja("Transition", "TransitionRun"),
    transitionstart: ja("Transition", "TransitionStart"),
    transitioncancel: ja("Transition", "TransitionCancel"),
    transitionend: ja("Transition", "TransitionEnd")
  }, Bs = {}, zm = {};
  zn && (zm = document.createElement("div").style, "AnimationEvent" in window || (delete mo.animationend.animation, delete mo.animationiteration.animation, delete mo.animationstart.animation), "TransitionEvent" in window || delete mo.transitionend.transition);
  function Ra(e) {
    if (Bs[e]) return Bs[e];
    if (!mo[e]) return e;
    var t = mo[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in zm)
        return Bs[e] = t[a];
    return e;
  }
  var Nm = Ra("animationend"), Am = Ra("animationiteration"), Cm = Ra("animationstart"), py = Ra("transitionrun"), gy = Ra("transitionstart"), hy = Ra("transitioncancel"), Mm = Ra("transitionend"), Om = /* @__PURE__ */ new Map(), Gs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Gs.push("scrollEnd");
  function _n(e, t) {
    Om.set(e, t), Ma(t, [e]);
  }
  var Tr = typeof reportError == "function" ? reportError : function(e) {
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
  }, Wt = [], fo = 0, Ks = 0;
  function zr() {
    for (var e = fo, t = Ks = fo = 0; t < e; ) {
      var a = Wt[t];
      Wt[t++] = null;
      var r = Wt[t];
      Wt[t++] = null;
      var c = Wt[t];
      Wt[t++] = null;
      var d = Wt[t];
      if (Wt[t++] = null, r !== null && c !== null) {
        var h = r.pending;
        h === null ? c.next = c : (c.next = h.next, h.next = c), r.pending = c;
      }
      d !== 0 && jm(a, c, d);
    }
  }
  function Nr(e, t, a, r) {
    Wt[fo++] = e, Wt[fo++] = t, Wt[fo++] = a, Wt[fo++] = r, Ks |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
  }
  function Vs(e, t, a, r) {
    return Nr(e, t, a, r), Ar(e);
  }
  function Da(e, t) {
    return Nr(e, null, null, t), Ar(e);
  }
  function jm(e, t, a) {
    e.lanes |= a;
    var r = e.alternate;
    r !== null && (r.lanes |= a);
    for (var c = !1, d = e.return; d !== null; )
      d.childLanes |= a, r = d.alternate, r !== null && (r.childLanes |= a), d.tag === 22 && (e = d.stateNode, e === null || e._visibility & 1 || (c = !0)), e = d, d = d.return;
    return e.tag === 3 ? (d = e.stateNode, c && t !== null && (c = 31 - qe(a), e = d.hiddenUpdates, r = e[c], r === null ? e[c] = [t] : r.push(t), t.lane = a | 536870912), d) : null;
  }
  function Ar(e) {
    if (50 < Ci)
      throw Ci = 0, Jc = null, Error(l(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var _o = {};
  function vy(e, t, a, r) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Gt(e, t, a, r) {
    return new vy(e, t, a, r);
  }
  function qs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Nn(e, t) {
    var a = e.alternate;
    return a === null ? (a = Gt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Rm(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Cr(e, t, a, r, c, d) {
    var h = 0;
    if (r = e, typeof e == "function") qs(e) && (h = 1);
    else if (typeof e == "string")
      h = Sb(
        e,
        a,
        ae.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case oe:
          return e = Gt(31, a, t, c), e.elementType = oe, e.lanes = d, e;
        case C:
          return La(a.children, c, d, t);
        case M:
          h = 8, c |= 24;
          break;
        case A:
          return e = Gt(12, a, t, c | 2), e.elementType = A, e.lanes = d, e;
        case B:
          return e = Gt(13, a, t, c), e.elementType = B, e.lanes = d, e;
        case J:
          return e = Gt(19, a, t, c), e.elementType = J, e.lanes = d, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case j:
                h = 10;
                break e;
              case H:
                h = 9;
                break e;
              case L:
                h = 11;
                break e;
              case V:
                h = 14;
                break e;
              case te:
                h = 16, r = null;
                break e;
            }
          h = 29, a = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), r = null;
      }
    return t = Gt(h, a, t, c), t.elementType = e, t.type = r, t.lanes = d, t;
  }
  function La(e, t, a, r) {
    return e = Gt(7, e, r, t), e.lanes = a, e;
  }
  function Xs(e, t, a) {
    return e = Gt(6, e, null, t), e.lanes = a, e;
  }
  function Dm(e) {
    var t = Gt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function $s(e, t, a) {
    return t = Gt(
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
  var Lm = /* @__PURE__ */ new WeakMap();
  function Jt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Lm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Ve(t)
      }, Lm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ve(t)
    };
  }
  var po = [], go = 0, Mr = null, ci = 0, en = [], tn = 0, Qn = null, bn = 1, xn = "";
  function An(e, t) {
    po[go++] = ci, po[go++] = Mr, Mr = e, ci = t;
  }
  function Um(e, t, a) {
    en[tn++] = bn, en[tn++] = xn, en[tn++] = Qn, Qn = e;
    var r = bn;
    e = xn;
    var c = 32 - qe(r) - 1;
    r &= ~(1 << c), a += 1;
    var d = 32 - qe(t) + c;
    if (30 < d) {
      var h = c - c % 5;
      d = (r & (1 << h) - 1).toString(32), r >>= h, c -= h, bn = 1 << 32 - qe(t) + c | a << c | r, xn = d + e;
    } else
      bn = 1 << d | a << c | r, xn = e;
  }
  function Ps(e) {
    e.return !== null && (An(e, 1), Um(e, 1, 0));
  }
  function Is(e) {
    for (; e === Mr; )
      Mr = po[--go], po[go] = null, ci = po[--go], po[go] = null;
    for (; e === Qn; )
      Qn = en[--tn], en[tn] = null, xn = en[--tn], en[tn] = null, bn = en[--tn], en[tn] = null;
  }
  function Ym(e, t) {
    en[tn++] = bn, en[tn++] = xn, en[tn++] = Qn, bn = t.id, xn = t.overflow, Qn = e;
  }
  var St = null, Fe = null, je = !1, Wn = null, nn = !1, Fs = Error(l(519));
  function Jn(e) {
    var t = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ui(Jt(t, e)), Fs;
  }
  function Hm(e) {
    var t = e.stateNode, a = e.type, r = e.memoizedProps;
    switch (t[kt] = e, t[jt] = r, a) {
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
        for (a = 0; a < Oi.length; a++)
          Ae(Oi[a], t);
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
        Ae("invalid", t), Wd(
          t,
          r.value,
          r.defaultValue,
          r.checked,
          r.defaultChecked,
          r.type,
          r.name,
          !0
        );
        break;
      case "select":
        Ae("invalid", t);
        break;
      case "textarea":
        Ae("invalid", t), em(t, r.value, r.defaultValue, r.children);
    }
    a = r.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || r.suppressHydrationWarning === !0 || ap(t.textContent, a) ? (r.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), r.onScroll != null && Ae("scroll", t), r.onScrollEnd != null && Ae("scrollend", t), r.onClick != null && (t.onclick = Tn), t = !0) : t = !1, t || Jn(e, !0);
  }
  function Zm(e) {
    for (St = e.return; St; )
      switch (St.tag) {
        case 5:
        case 31:
        case 13:
          nn = !1;
          return;
        case 27:
        case 3:
          nn = !0;
          return;
        default:
          St = St.return;
      }
  }
  function ho(e) {
    if (e !== St) return !1;
    if (!je) return Zm(e), je = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || _u(e.type, e.memoizedProps)), a = !a), a && Fe && Jn(e), Zm(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Fe = mp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Fe = mp(e);
    } else
      t === 27 ? (t = Fe, fa(e.type) ? (e = yu, yu = null, Fe = e) : Fe = t) : Fe = St ? on(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ua() {
    Fe = St = null, je = !1;
  }
  function Qs() {
    var e = Wn;
    return e !== null && (Yt === null ? Yt = e : Yt.push.apply(
      Yt,
      e
    ), Wn = null), e;
  }
  function ui(e) {
    Wn === null ? Wn = [e] : Wn.push(e);
  }
  var Ws = S(null), Ya = null, Cn = null;
  function ea(e, t, a) {
    Q(Ws, t._currentValue), t._currentValue = a;
  }
  function Mn(e) {
    e._currentValue = Ws.current, Y(Ws);
  }
  function Js(e, t, a) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function ec(e, t, a, r) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var d = c.dependencies;
      if (d !== null) {
        var h = c.child;
        d = d.firstContext;
        e: for (; d !== null; ) {
          var y = d;
          d = c;
          for (var E = 0; E < t.length; E++)
            if (y.context === t[E]) {
              d.lanes |= a, y = d.alternate, y !== null && (y.lanes |= a), Js(
                d.return,
                a,
                e
              ), r || (h = null);
              break e;
            }
          d = y.next;
        }
      } else if (c.tag === 18) {
        if (h = c.return, h === null) throw Error(l(341));
        h.lanes |= a, d = h.alternate, d !== null && (d.lanes |= a), Js(h, a, e), h = null;
      } else h = c.child;
      if (h !== null) h.return = c;
      else
        for (h = c; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (c = h.sibling, c !== null) {
            c.return = h.return, h = c;
            break;
          }
          h = h.return;
        }
      c = h;
    }
  }
  function vo(e, t, a, r) {
    e = null;
    for (var c = t, d = !1; c !== null; ) {
      if (!d) {
        if ((c.flags & 524288) !== 0) d = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var h = c.alternate;
        if (h === null) throw Error(l(387));
        if (h = h.memoizedProps, h !== null) {
          var y = c.type;
          Bt(c.pendingProps.value, h.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (c === ke.current) {
        if (h = c.alternate, h === null) throw Error(l(387));
        h.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(Ui) : e = [Ui]);
      }
      c = c.return;
    }
    e !== null && ec(
      t,
      e,
      a,
      r
    ), t.flags |= 262144;
  }
  function Or(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Bt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ha(e) {
    Ya = e, Cn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function wt(e) {
    return Bm(Ya, e);
  }
  function jr(e, t) {
    return Ya === null && Ha(e), Bm(e, t);
  }
  function Bm(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Cn === null) {
      if (e === null) throw Error(l(308));
      Cn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Cn = Cn.next = t;
    return a;
  }
  var yy = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, r) {
        e.push(r);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, by = n.unstable_scheduleCallback, xy = n.unstable_NormalPriority, mt = {
    $$typeof: j,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function tc() {
    return {
      controller: new yy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function di(e) {
    e.refCount--, e.refCount === 0 && by(xy, function() {
      e.controller.abort();
    });
  }
  var mi = null, nc = 0, yo = 0, bo = null;
  function ky(e, t) {
    if (mi === null) {
      var a = mi = [];
      nc = 0, yo = iu(), bo = {
        status: "pending",
        value: void 0,
        then: function(r) {
          a.push(r);
        }
      };
    }
    return nc++, t.then(Gm, Gm), t;
  }
  function Gm() {
    if (--nc === 0 && mi !== null) {
      bo !== null && (bo.status = "fulfilled");
      var e = mi;
      mi = null, yo = 0, bo = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Sy(e, t) {
    var a = [], r = {
      status: "pending",
      value: null,
      reason: null,
      then: function(c) {
        a.push(c);
      }
    };
    return e.then(
      function() {
        r.status = "fulfilled", r.value = t;
        for (var c = 0; c < a.length; c++) (0, a[c])(t);
      },
      function(c) {
        for (r.status = "rejected", r.reason = c, c = 0; c < a.length; c++)
          (0, a[c])(void 0);
      }
    ), r;
  }
  var Km = T.S;
  T.S = function(e, t) {
    z_ = At(), typeof t == "object" && t !== null && typeof t.then == "function" && ky(e, t), Km !== null && Km(e, t);
  };
  var Za = S(null);
  function ac() {
    var e = Za.current;
    return e !== null ? e : Ie.pooledCache;
  }
  function Rr(e, t) {
    t === null ? Q(Za, Za.current) : Q(Za, t.pool);
  }
  function Vm() {
    var e = ac();
    return e === null ? null : { parent: mt._currentValue, pool: e };
  }
  var xo = Error(l(460)), oc = Error(l(474)), Dr = Error(l(542)), Lr = { then: function() {
  } };
  function qm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Xm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Tn, Tn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Pm(e), e;
      default:
        if (typeof t.status == "string") t.then(Tn, Tn);
        else {
          if (e = Ie, e !== null && 100 < e.shellSuspendCounter)
            throw Error(l(482));
          e = t, e.status = "pending", e.then(
            function(r) {
              if (t.status === "pending") {
                var c = t;
                c.status = "fulfilled", c.value = r;
              }
            },
            function(r) {
              if (t.status === "pending") {
                var c = t;
                c.status = "rejected", c.reason = r;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Pm(e), e;
        }
        throw Ga = t, xo;
    }
  }
  function Ba(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ga = a, xo) : a;
    }
  }
  var Ga = null;
  function $m() {
    if (Ga === null) throw Error(l(459));
    var e = Ga;
    return Ga = null, e;
  }
  function Pm(e) {
    if (e === xo || e === Dr)
      throw Error(l(483));
  }
  var ko = null, fi = 0;
  function Ur(e) {
    var t = fi;
    return fi += 1, ko === null && (ko = []), Xm(ko, e, t);
  }
  function _i(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Yr(e, t) {
    throw t.$$typeof === x ? Error(l(525)) : (e = Object.prototype.toString.call(t), Error(
      l(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Im(e) {
    function t(O, z) {
      if (e) {
        var R = O.deletions;
        R === null ? (O.deletions = [z], O.flags |= 16) : R.push(z);
      }
    }
    function a(O, z) {
      if (!e) return null;
      for (; z !== null; )
        t(O, z), z = z.sibling;
      return null;
    }
    function r(O) {
      for (var z = /* @__PURE__ */ new Map(); O !== null; )
        O.key !== null ? z.set(O.key, O) : z.set(O.index, O), O = O.sibling;
      return z;
    }
    function c(O, z) {
      return O = Nn(O, z), O.index = 0, O.sibling = null, O;
    }
    function d(O, z, R) {
      return O.index = R, e ? (R = O.alternate, R !== null ? (R = R.index, R < z ? (O.flags |= 67108866, z) : R) : (O.flags |= 67108866, z)) : (O.flags |= 1048576, z);
    }
    function h(O) {
      return e && O.alternate === null && (O.flags |= 67108866), O;
    }
    function y(O, z, R, q) {
      return z === null || z.tag !== 6 ? (z = Xs(R, O.mode, q), z.return = O, z) : (z = c(z, R), z.return = O, z);
    }
    function E(O, z, R, q) {
      var pe = R.type;
      return pe === C ? G(
        O,
        z,
        R.props.children,
        q,
        R.key
      ) : z !== null && (z.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === te && Ba(pe) === z.type) ? (z = c(z, R.props), _i(z, R), z.return = O, z) : (z = Cr(
        R.type,
        R.key,
        R.props,
        null,
        O.mode,
        q
      ), _i(z, R), z.return = O, z);
    }
    function D(O, z, R, q) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== R.containerInfo || z.stateNode.implementation !== R.implementation ? (z = $s(R, O.mode, q), z.return = O, z) : (z = c(z, R.children || []), z.return = O, z);
    }
    function G(O, z, R, q, pe) {
      return z === null || z.tag !== 7 ? (z = La(
        R,
        O.mode,
        q,
        pe
      ), z.return = O, z) : (z = c(z, R), z.return = O, z);
    }
    function I(O, z, R) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = Xs(
          "" + z,
          O.mode,
          R
        ), z.return = O, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case k:
            return R = Cr(
              z.type,
              z.key,
              z.props,
              null,
              O.mode,
              R
            ), _i(R, z), R.return = O, R;
          case w:
            return z = $s(
              z,
              O.mode,
              R
            ), z.return = O, z;
          case te:
            return z = Ba(z), I(O, z, R);
        }
        if (W(z) || P(z))
          return z = La(
            z,
            O.mode,
            R,
            null
          ), z.return = O, z;
        if (typeof z.then == "function")
          return I(O, Ur(z), R);
        if (z.$$typeof === j)
          return I(
            O,
            jr(O, z),
            R
          );
        Yr(O, z);
      }
      return null;
    }
    function U(O, z, R, q) {
      var pe = z !== null ? z.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return pe !== null ? null : y(O, z, "" + R, q);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case k:
            return R.key === pe ? E(O, z, R, q) : null;
          case w:
            return R.key === pe ? D(O, z, R, q) : null;
          case te:
            return R = Ba(R), U(O, z, R, q);
        }
        if (W(R) || P(R))
          return pe !== null ? null : G(O, z, R, q, null);
        if (typeof R.then == "function")
          return U(
            O,
            z,
            Ur(R),
            q
          );
        if (R.$$typeof === j)
          return U(
            O,
            z,
            jr(O, R),
            q
          );
        Yr(O, R);
      }
      return null;
    }
    function Z(O, z, R, q, pe) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return O = O.get(R) || null, y(z, O, "" + q, pe);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case k:
            return O = O.get(
              q.key === null ? R : q.key
            ) || null, E(z, O, q, pe);
          case w:
            return O = O.get(
              q.key === null ? R : q.key
            ) || null, D(z, O, q, pe);
          case te:
            return q = Ba(q), Z(
              O,
              z,
              R,
              q,
              pe
            );
        }
        if (W(q) || P(q))
          return O = O.get(R) || null, G(z, O, q, pe, null);
        if (typeof q.then == "function")
          return Z(
            O,
            z,
            R,
            Ur(q),
            pe
          );
        if (q.$$typeof === j)
          return Z(
            O,
            z,
            R,
            jr(z, q),
            pe
          );
        Yr(z, q);
      }
      return null;
    }
    function ce(O, z, R, q) {
      for (var pe = null, Le = null, de = z, Te = z = 0, Oe = null; de !== null && Te < R.length; Te++) {
        de.index > Te ? (Oe = de, de = null) : Oe = de.sibling;
        var Ue = U(
          O,
          de,
          R[Te],
          q
        );
        if (Ue === null) {
          de === null && (de = Oe);
          break;
        }
        e && de && Ue.alternate === null && t(O, de), z = d(Ue, z, Te), Le === null ? pe = Ue : Le.sibling = Ue, Le = Ue, de = Oe;
      }
      if (Te === R.length)
        return a(O, de), je && An(O, Te), pe;
      if (de === null) {
        for (; Te < R.length; Te++)
          de = I(O, R[Te], q), de !== null && (z = d(
            de,
            z,
            Te
          ), Le === null ? pe = de : Le.sibling = de, Le = de);
        return je && An(O, Te), pe;
      }
      for (de = r(de); Te < R.length; Te++)
        Oe = Z(
          de,
          O,
          Te,
          R[Te],
          q
        ), Oe !== null && (e && Oe.alternate !== null && de.delete(
          Oe.key === null ? Te : Oe.key
        ), z = d(
          Oe,
          z,
          Te
        ), Le === null ? pe = Oe : Le.sibling = Oe, Le = Oe);
      return e && de.forEach(function(va) {
        return t(O, va);
      }), je && An(O, Te), pe;
    }
    function xe(O, z, R, q) {
      if (R == null) throw Error(l(151));
      for (var pe = null, Le = null, de = z, Te = z = 0, Oe = null, Ue = R.next(); de !== null && !Ue.done; Te++, Ue = R.next()) {
        de.index > Te ? (Oe = de, de = null) : Oe = de.sibling;
        var va = U(O, de, Ue.value, q);
        if (va === null) {
          de === null && (de = Oe);
          break;
        }
        e && de && va.alternate === null && t(O, de), z = d(va, z, Te), Le === null ? pe = va : Le.sibling = va, Le = va, de = Oe;
      }
      if (Ue.done)
        return a(O, de), je && An(O, Te), pe;
      if (de === null) {
        for (; !Ue.done; Te++, Ue = R.next())
          Ue = I(O, Ue.value, q), Ue !== null && (z = d(Ue, z, Te), Le === null ? pe = Ue : Le.sibling = Ue, Le = Ue);
        return je && An(O, Te), pe;
      }
      for (de = r(de); !Ue.done; Te++, Ue = R.next())
        Ue = Z(de, O, Te, Ue.value, q), Ue !== null && (e && Ue.alternate !== null && de.delete(Ue.key === null ? Te : Ue.key), z = d(Ue, z, Te), Le === null ? pe = Ue : Le.sibling = Ue, Le = Ue);
      return e && de.forEach(function(Rb) {
        return t(O, Rb);
      }), je && An(O, Te), pe;
    }
    function Pe(O, z, R, q) {
      if (typeof R == "object" && R !== null && R.type === C && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case k:
            e: {
              for (var pe = R.key; z !== null; ) {
                if (z.key === pe) {
                  if (pe = R.type, pe === C) {
                    if (z.tag === 7) {
                      a(
                        O,
                        z.sibling
                      ), q = c(
                        z,
                        R.props.children
                      ), q.return = O, O = q;
                      break e;
                    }
                  } else if (z.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === te && Ba(pe) === z.type) {
                    a(
                      O,
                      z.sibling
                    ), q = c(z, R.props), _i(q, R), q.return = O, O = q;
                    break e;
                  }
                  a(O, z);
                  break;
                } else t(O, z);
                z = z.sibling;
              }
              R.type === C ? (q = La(
                R.props.children,
                O.mode,
                q,
                R.key
              ), q.return = O, O = q) : (q = Cr(
                R.type,
                R.key,
                R.props,
                null,
                O.mode,
                q
              ), _i(q, R), q.return = O, O = q);
            }
            return h(O);
          case w:
            e: {
              for (pe = R.key; z !== null; ) {
                if (z.key === pe)
                  if (z.tag === 4 && z.stateNode.containerInfo === R.containerInfo && z.stateNode.implementation === R.implementation) {
                    a(
                      O,
                      z.sibling
                    ), q = c(z, R.children || []), q.return = O, O = q;
                    break e;
                  } else {
                    a(O, z);
                    break;
                  }
                else t(O, z);
                z = z.sibling;
              }
              q = $s(R, O.mode, q), q.return = O, O = q;
            }
            return h(O);
          case te:
            return R = Ba(R), Pe(
              O,
              z,
              R,
              q
            );
        }
        if (W(R))
          return ce(
            O,
            z,
            R,
            q
          );
        if (P(R)) {
          if (pe = P(R), typeof pe != "function") throw Error(l(150));
          return R = pe.call(R), xe(
            O,
            z,
            R,
            q
          );
        }
        if (typeof R.then == "function")
          return Pe(
            O,
            z,
            Ur(R),
            q
          );
        if (R.$$typeof === j)
          return Pe(
            O,
            z,
            jr(O, R),
            q
          );
        Yr(O, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, z !== null && z.tag === 6 ? (a(O, z.sibling), q = c(z, R), q.return = O, O = q) : (a(O, z), q = Xs(R, O.mode, q), q.return = O, O = q), h(O)) : a(O, z);
    }
    return function(O, z, R, q) {
      try {
        fi = 0;
        var pe = Pe(
          O,
          z,
          R,
          q
        );
        return ko = null, pe;
      } catch (de) {
        if (de === xo || de === Dr) throw de;
        var Le = Gt(29, de, null, O.mode);
        return Le.lanes = q, Le.return = O, Le;
      }
    };
  }
  var Ka = Im(!0), Fm = Im(!1), ta = !1;
  function ic(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function rc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function na(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function aa(e, t, a) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (He & 2) !== 0) {
      var c = r.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), r.pending = t, t = Ar(e), jm(e, null, a), t;
    }
    return Nr(e, r, t, a), Ar(e);
  }
  function pi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Bd(e, a);
    }
  }
  function lc(e, t) {
    var a = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, a === r)) {
      var c = null, d = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var h = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          d === null ? c = d = h : d = d.next = h, a = a.next;
        } while (a !== null);
        d === null ? c = d = t : d = d.next = t;
      } else c = d = t;
      a = {
        baseState: r.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: d,
        shared: r.shared,
        callbacks: r.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var sc = !1;
  function gi() {
    if (sc) {
      var e = bo;
      if (e !== null) throw e;
    }
  }
  function hi(e, t, a, r) {
    sc = !1;
    var c = e.updateQueue;
    ta = !1;
    var d = c.firstBaseUpdate, h = c.lastBaseUpdate, y = c.shared.pending;
    if (y !== null) {
      c.shared.pending = null;
      var E = y, D = E.next;
      E.next = null, h === null ? d = D : h.next = D, h = E;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, y = G.lastBaseUpdate, y !== h && (y === null ? G.firstBaseUpdate = D : y.next = D, G.lastBaseUpdate = E));
    }
    if (d !== null) {
      var I = c.baseState;
      h = 0, G = D = E = null, y = d;
      do {
        var U = y.lane & -536870913, Z = U !== y.lane;
        if (Z ? (Me & U) === U : (r & U) === U) {
          U !== 0 && U === yo && (sc = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var ce = e, xe = y;
            U = t;
            var Pe = a;
            switch (xe.tag) {
              case 1:
                if (ce = xe.payload, typeof ce == "function") {
                  I = ce.call(Pe, I, U);
                  break e;
                }
                I = ce;
                break e;
              case 3:
                ce.flags = ce.flags & -65537 | 128;
              case 0:
                if (ce = xe.payload, U = typeof ce == "function" ? ce.call(Pe, I, U) : ce, U == null) break e;
                I = b({}, I, U);
                break e;
              case 2:
                ta = !0;
            }
          }
          U = y.callback, U !== null && (e.flags |= 64, Z && (e.flags |= 8192), Z = c.callbacks, Z === null ? c.callbacks = [U] : Z.push(U));
        } else
          Z = {
            lane: U,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, G === null ? (D = G = Z, E = I) : G = G.next = Z, h |= U;
        if (y = y.next, y === null) {
          if (y = c.shared.pending, y === null)
            break;
          Z = y, y = Z.next, Z.next = null, c.lastBaseUpdate = Z, c.shared.pending = null;
        }
      } while (!0);
      G === null && (E = I), c.baseState = E, c.firstBaseUpdate = D, c.lastBaseUpdate = G, d === null && (c.shared.lanes = 0), sa |= h, e.lanes = h, e.memoizedState = I;
    }
  }
  function Qm(e, t) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(t);
  }
  function Wm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Qm(a[e], t);
  }
  var So = S(null), Hr = S(0);
  function Jm(e, t) {
    e = Zn, Q(Hr, e), Q(So, t), Zn = e | t.baseLanes;
  }
  function cc() {
    Q(Hr, Zn), Q(So, So.current);
  }
  function uc() {
    Zn = Hr.current, Y(So), Y(Hr);
  }
  var Kt = S(null), an = null;
  function oa(e) {
    var t = e.alternate;
    Q(lt, lt.current & 1), Q(Kt, e), an === null && (t === null || So.current !== null || t.memoizedState !== null) && (an = e);
  }
  function dc(e) {
    Q(lt, lt.current), Q(Kt, e), an === null && (an = e);
  }
  function ef(e) {
    e.tag === 22 ? (Q(lt, lt.current), Q(Kt, e), an === null && (an = e)) : ia();
  }
  function ia() {
    Q(lt, lt.current), Q(Kt, Kt.current);
  }
  function Vt(e) {
    Y(Kt), an === e && (an = null), Y(lt);
  }
  var lt = S(0);
  function Zr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || hu(a) || vu(a)))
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
  var On = 0, we = null, Xe = null, ft = null, Br = !1, wo = !1, Va = !1, Gr = 0, vi = 0, Eo = null, wy = 0;
  function nt() {
    throw Error(l(321));
  }
  function mc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Bt(e[a], t[a])) return !1;
    return !0;
  }
  function fc(e, t, a, r, c, d) {
    return On = d, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Yf : Nc, Va = !1, d = a(r, c), Va = !1, wo && (d = nf(
      t,
      a,
      r,
      c
    )), tf(e), d;
  }
  function tf(e) {
    T.H = xi;
    var t = Xe !== null && Xe.next !== null;
    if (On = 0, ft = Xe = we = null, Br = !1, vi = 0, Eo = null, t) throw Error(l(300));
    e === null || _t || (e = e.dependencies, e !== null && Or(e) && (_t = !0));
  }
  function nf(e, t, a, r) {
    we = e;
    var c = 0;
    do {
      if (wo && (Eo = null), vi = 0, wo = !1, 25 <= c) throw Error(l(301));
      if (c += 1, ft = Xe = null, e.updateQueue != null) {
        var d = e.updateQueue;
        d.lastEffect = null, d.events = null, d.stores = null, d.memoCache != null && (d.memoCache.index = 0);
      }
      T.H = Hf, d = t(a, r);
    } while (wo);
    return d;
  }
  function Ey() {
    var e = T.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? yi(t) : t, e = e.useState()[0], (Xe !== null ? Xe.memoizedState : null) !== e && (we.flags |= 1024), t;
  }
  function _c() {
    var e = Gr !== 0;
    return Gr = 0, e;
  }
  function pc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function gc(e) {
    if (Br) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Br = !1;
    }
    On = 0, ft = Xe = we = null, wo = !1, vi = Gr = 0, Eo = null;
  }
  function Ct() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ft === null ? we.memoizedState = ft = e : ft = ft.next = e, ft;
  }
  function st() {
    if (Xe === null) {
      var e = we.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Xe.next;
    var t = ft === null ? we.memoizedState : ft.next;
    if (t !== null)
      ft = t, Xe = e;
    else {
      if (e === null)
        throw we.alternate === null ? Error(l(467)) : Error(l(310));
      Xe = e, e = {
        memoizedState: Xe.memoizedState,
        baseState: Xe.baseState,
        baseQueue: Xe.baseQueue,
        queue: Xe.queue,
        next: null
      }, ft === null ? we.memoizedState = ft = e : ft = ft.next = e;
    }
    return ft;
  }
  function Kr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function yi(e) {
    var t = vi;
    return vi += 1, Eo === null && (Eo = []), e = Xm(Eo, e, t), t = we, (ft === null ? t.memoizedState : ft.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Yf : Nc), e;
  }
  function Vr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return yi(e);
      if (e.$$typeof === j) return wt(e);
    }
    throw Error(l(438, String(e)));
  }
  function hc(e) {
    var t = null, a = we.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var r = we.alternate;
      r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
        data: r.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Kr(), we.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), r = 0; r < e; r++)
        a[r] = me;
    return t.index++, a;
  }
  function jn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function qr(e) {
    var t = st();
    return vc(t, Xe, e);
  }
  function vc(e, t, a) {
    var r = e.queue;
    if (r === null) throw Error(l(311));
    r.lastRenderedReducer = a;
    var c = e.baseQueue, d = r.pending;
    if (d !== null) {
      if (c !== null) {
        var h = c.next;
        c.next = d.next, d.next = h;
      }
      t.baseQueue = c = d, r.pending = null;
    }
    if (d = e.baseState, c === null) e.memoizedState = d;
    else {
      t = c.next;
      var y = h = null, E = null, D = t, G = !1;
      do {
        var I = D.lane & -536870913;
        if (I !== D.lane ? (Me & I) === I : (On & I) === I) {
          var U = D.revertLane;
          if (U === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), I === yo && (G = !0);
          else if ((On & U) === U) {
            D = D.next, U === yo && (G = !0);
            continue;
          } else
            I = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, E === null ? (y = E = I, h = d) : E = E.next = I, we.lanes |= U, sa |= U;
          I = D.action, Va && a(d, I), d = D.hasEagerState ? D.eagerState : a(d, I);
        } else
          U = {
            lane: I,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, E === null ? (y = E = U, h = d) : E = E.next = U, we.lanes |= I, sa |= I;
        D = D.next;
      } while (D !== null && D !== t);
      if (E === null ? h = d : E.next = y, !Bt(d, e.memoizedState) && (_t = !0, G && (a = bo, a !== null)))
        throw a;
      e.memoizedState = d, e.baseState = h, e.baseQueue = E, r.lastRenderedState = d;
    }
    return c === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
  }
  function yc(e) {
    var t = st(), a = t.queue;
    if (a === null) throw Error(l(311));
    a.lastRenderedReducer = e;
    var r = a.dispatch, c = a.pending, d = t.memoizedState;
    if (c !== null) {
      a.pending = null;
      var h = c = c.next;
      do
        d = e(d, h.action), h = h.next;
      while (h !== c);
      Bt(d, t.memoizedState) || (_t = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), a.lastRenderedState = d;
    }
    return [d, r];
  }
  function af(e, t, a) {
    var r = we, c = st(), d = je;
    if (d) {
      if (a === void 0) throw Error(l(407));
      a = a();
    } else a = t();
    var h = !Bt(
      (Xe || c).memoizedState,
      a
    );
    if (h && (c.memoizedState = a, _t = !0), c = c.queue, kc(lf.bind(null, r, c, e), [
      e
    ]), c.getSnapshot !== t || h || ft !== null && ft.memoizedState.tag & 1) {
      if (r.flags |= 2048, To(
        9,
        { destroy: void 0 },
        rf.bind(
          null,
          r,
          c,
          a,
          t
        ),
        null
      ), Ie === null) throw Error(l(349));
      d || (On & 127) !== 0 || of(r, t, a);
    }
    return a;
  }
  function of(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = we.updateQueue, t === null ? (t = Kr(), we.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function rf(e, t, a, r) {
    t.value = a, t.getSnapshot = r, sf(t) && cf(e);
  }
  function lf(e, t, a) {
    return a(function() {
      sf(t) && cf(e);
    });
  }
  function sf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Bt(e, a);
    } catch {
      return !0;
    }
  }
  function cf(e) {
    var t = Da(e, 2);
    t !== null && Ht(t, e, 2);
  }
  function bc(e) {
    var t = Ct();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Va) {
        dt(!0);
        try {
          a();
        } finally {
          dt(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: jn,
      lastRenderedState: e
    }, t;
  }
  function uf(e, t, a, r) {
    return e.baseState = a, vc(
      e,
      Xe,
      typeof r == "function" ? r : jn
    );
  }
  function Ty(e, t, a, r, c) {
    if (Pr(e)) throw Error(l(485));
    if (e = t.action, e !== null) {
      var d = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(h) {
          d.listeners.push(h);
        }
      };
      T.T !== null ? a(!0) : d.isTransition = !1, r(d), a = t.pending, a === null ? (d.next = t.pending = d, df(t, d)) : (d.next = a.next, t.pending = a.next = d);
    }
  }
  function df(e, t) {
    var a = t.action, r = t.payload, c = e.state;
    if (t.isTransition) {
      var d = T.T, h = {};
      T.T = h;
      try {
        var y = a(c, r), E = T.S;
        E !== null && E(h, y), mf(e, t, y);
      } catch (D) {
        xc(e, t, D);
      } finally {
        d !== null && h.types !== null && (d.types = h.types), T.T = d;
      }
    } else
      try {
        d = a(c, r), mf(e, t, d);
      } catch (D) {
        xc(e, t, D);
      }
  }
  function mf(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(r) {
        ff(e, t, r);
      },
      function(r) {
        return xc(e, t, r);
      }
    ) : ff(e, t, a);
  }
  function ff(e, t, a) {
    t.status = "fulfilled", t.value = a, _f(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, df(e, a)));
  }
  function xc(e, t, a) {
    var r = e.pending;
    if (e.pending = null, r !== null) {
      r = r.next;
      do
        t.status = "rejected", t.reason = a, _f(t), t = t.next;
      while (t !== r);
    }
    e.action = null;
  }
  function _f(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function pf(e, t) {
    return t;
  }
  function gf(e, t) {
    if (je) {
      var a = Ie.formState;
      if (a !== null) {
        e: {
          var r = we;
          if (je) {
            if (Fe) {
              t: {
                for (var c = Fe, d = nn; c.nodeType !== 8; ) {
                  if (!d) {
                    c = null;
                    break t;
                  }
                  if (c = on(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                d = c.data, c = d === "F!" || d === "F" ? c : null;
              }
              if (c) {
                Fe = on(
                  c.nextSibling
                ), r = c.data === "F!";
                break e;
              }
            }
            Jn(r);
          }
          r = !1;
        }
        r && (t = a[0]);
      }
    }
    return a = Ct(), a.memoizedState = a.baseState = t, r = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pf,
      lastRenderedState: t
    }, a.queue = r, a = Df.bind(
      null,
      we,
      r
    ), r.dispatch = a, r = bc(!1), d = zc.bind(
      null,
      we,
      !1,
      r.queue
    ), r = Ct(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, r.queue = c, a = Ty.bind(
      null,
      we,
      c,
      d,
      a
    ), c.dispatch = a, r.memoizedState = e, [t, a, !1];
  }
  function hf(e) {
    var t = st();
    return vf(t, Xe, e);
  }
  function vf(e, t, a) {
    if (t = vc(
      e,
      t,
      pf
    )[0], e = qr(jn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var r = yi(t);
      } catch (h) {
        throw h === xo ? Dr : h;
      }
    else r = t;
    t = st();
    var c = t.queue, d = c.dispatch;
    return a !== t.memoizedState && (we.flags |= 2048, To(
      9,
      { destroy: void 0 },
      zy.bind(null, c, a),
      null
    )), [r, d, e];
  }
  function zy(e, t) {
    e.action = t;
  }
  function yf(e) {
    var t = st(), a = Xe;
    if (a !== null)
      return vf(t, a, e);
    st(), t = t.memoizedState, a = st();
    var r = a.queue.dispatch;
    return a.memoizedState = e, [t, r, !1];
  }
  function To(e, t, a, r) {
    return e = { tag: e, create: a, deps: r, inst: t, next: null }, t = we.updateQueue, t === null && (t = Kr(), we.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (r = a.next, a.next = e, e.next = r, t.lastEffect = e), e;
  }
  function bf() {
    return st().memoizedState;
  }
  function Xr(e, t, a, r) {
    var c = Ct();
    we.flags |= e, c.memoizedState = To(
      1 | t,
      { destroy: void 0 },
      a,
      r === void 0 ? null : r
    );
  }
  function $r(e, t, a, r) {
    var c = st();
    r = r === void 0 ? null : r;
    var d = c.memoizedState.inst;
    Xe !== null && r !== null && mc(r, Xe.memoizedState.deps) ? c.memoizedState = To(t, d, a, r) : (we.flags |= e, c.memoizedState = To(
      1 | t,
      d,
      a,
      r
    ));
  }
  function xf(e, t) {
    Xr(8390656, 8, e, t);
  }
  function kc(e, t) {
    $r(2048, 8, e, t);
  }
  function Ny(e) {
    we.flags |= 4;
    var t = we.updateQueue;
    if (t === null)
      t = Kr(), we.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function kf(e) {
    var t = st().memoizedState;
    return Ny({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(l(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Sf(e, t) {
    return $r(4, 2, e, t);
  }
  function wf(e, t) {
    return $r(4, 4, e, t);
  }
  function Ef(e, t) {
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
  function Tf(e, t, a) {
    a = a != null ? a.concat([e]) : null, $r(4, 4, Ef.bind(null, t, e), a);
  }
  function Sc() {
  }
  function zf(e, t) {
    var a = st();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return t !== null && mc(t, r[1]) ? r[0] : (a.memoizedState = [e, t], e);
  }
  function Nf(e, t) {
    var a = st();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    if (t !== null && mc(t, r[1]))
      return r[0];
    if (r = e(), Va) {
      dt(!0);
      try {
        e();
      } finally {
        dt(!1);
      }
    }
    return a.memoizedState = [r, t], r;
  }
  function wc(e, t, a) {
    return a === void 0 || (On & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = A_(), we.lanes |= e, sa |= e, a);
  }
  function Af(e, t, a, r) {
    return Bt(a, t) ? a : So.current !== null ? (e = wc(e, a, r), Bt(e, t) || (_t = !0), e) : (On & 42) === 0 || (On & 1073741824) !== 0 && (Me & 261930) === 0 ? (_t = !0, e.memoizedState = a) : (e = A_(), we.lanes |= e, sa |= e, t);
  }
  function Cf(e, t, a, r, c) {
    var d = X.p;
    X.p = d !== 0 && 8 > d ? d : 8;
    var h = T.T, y = {};
    T.T = y, zc(e, !1, t, a);
    try {
      var E = c(), D = T.S;
      if (D !== null && D(y, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var G = Sy(
          E,
          r
        );
        bi(
          e,
          t,
          G,
          $t(e)
        );
      } else
        bi(
          e,
          t,
          r,
          $t(e)
        );
    } catch (I) {
      bi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: I },
        $t()
      );
    } finally {
      X.p = d, h !== null && y.types !== null && (h.types = y.types), T.T = h;
    }
  }
  function Ay() {
  }
  function Ec(e, t, a, r) {
    if (e.tag !== 5) throw Error(l(476));
    var c = Mf(e).queue;
    Cf(
      e,
      c,
      t,
      K,
      a === null ? Ay : function() {
        return Of(e), a(r);
      }
    );
  }
  function Mf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: K,
      baseState: K,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jn,
        lastRenderedState: K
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
        lastRenderedReducer: jn,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Of(e) {
    var t = Mf(e);
    t.next === null && (t = e.alternate.memoizedState), bi(
      e,
      t.next.queue,
      {},
      $t()
    );
  }
  function Tc() {
    return wt(Ui);
  }
  function jf() {
    return st().memoizedState;
  }
  function Rf() {
    return st().memoizedState;
  }
  function Cy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = $t();
          e = na(a);
          var r = aa(t, e, a);
          r !== null && (Ht(r, t, a), pi(r, t, a)), t = { cache: tc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function My(e, t, a) {
    var r = $t();
    a = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pr(e) ? Lf(t, a) : (a = Vs(e, t, a, r), a !== null && (Ht(a, e, r), Uf(a, t, r)));
  }
  function Df(e, t, a) {
    var r = $t();
    bi(e, t, a, r);
  }
  function bi(e, t, a, r) {
    var c = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pr(e)) Lf(t, c);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null))
        try {
          var h = t.lastRenderedState, y = d(h, a);
          if (c.hasEagerState = !0, c.eagerState = y, Bt(y, h))
            return Nr(e, t, c, 0), Ie === null && zr(), !1;
        } catch {
        }
      if (a = Vs(e, t, c, r), a !== null)
        return Ht(a, e, r), Uf(a, t, r), !0;
    }
    return !1;
  }
  function zc(e, t, a, r) {
    if (r = {
      lane: 2,
      revertLane: iu(),
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pr(e)) {
      if (t) throw Error(l(479));
    } else
      t = Vs(
        e,
        a,
        r,
        2
      ), t !== null && Ht(t, e, 2);
  }
  function Pr(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we;
  }
  function Lf(e, t) {
    wo = Br = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Uf(e, t, a) {
    if ((a & 4194048) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Bd(e, a);
    }
  }
  var xi = {
    readContext: wt,
    use: Vr,
    useCallback: nt,
    useContext: nt,
    useEffect: nt,
    useImperativeHandle: nt,
    useLayoutEffect: nt,
    useInsertionEffect: nt,
    useMemo: nt,
    useReducer: nt,
    useRef: nt,
    useState: nt,
    useDebugValue: nt,
    useDeferredValue: nt,
    useTransition: nt,
    useSyncExternalStore: nt,
    useId: nt,
    useHostTransitionStatus: nt,
    useFormState: nt,
    useActionState: nt,
    useOptimistic: nt,
    useMemoCache: nt,
    useCacheRefresh: nt
  };
  xi.useEffectEvent = nt;
  var Yf = {
    readContext: wt,
    use: Vr,
    useCallback: function(e, t) {
      return Ct().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: wt,
    useEffect: xf,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Xr(
        4194308,
        4,
        Ef.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Xr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Xr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ct();
      t = t === void 0 ? null : t;
      var r = e();
      if (Va) {
        dt(!0);
        try {
          e();
        } finally {
          dt(!1);
        }
      }
      return a.memoizedState = [r, t], r;
    },
    useReducer: function(e, t, a) {
      var r = Ct();
      if (a !== void 0) {
        var c = a(t);
        if (Va) {
          dt(!0);
          try {
            a(t);
          } finally {
            dt(!1);
          }
        }
      } else c = t;
      return r.memoizedState = r.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, r.queue = e, e = e.dispatch = My.bind(
        null,
        we,
        e
      ), [r.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ct();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bc(e);
      var t = e.queue, a = Df.bind(null, we, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Sc,
    useDeferredValue: function(e, t) {
      var a = Ct();
      return wc(a, e, t);
    },
    useTransition: function() {
      var e = bc(!1);
      return e = Cf.bind(
        null,
        we,
        e.queue,
        !0,
        !1
      ), Ct().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var r = we, c = Ct();
      if (je) {
        if (a === void 0)
          throw Error(l(407));
        a = a();
      } else {
        if (a = t(), Ie === null)
          throw Error(l(349));
        (Me & 127) !== 0 || of(r, t, a);
      }
      c.memoizedState = a;
      var d = { value: a, getSnapshot: t };
      return c.queue = d, xf(lf.bind(null, r, d, e), [
        e
      ]), r.flags |= 2048, To(
        9,
        { destroy: void 0 },
        rf.bind(
          null,
          r,
          d,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Ct(), t = Ie.identifierPrefix;
      if (je) {
        var a = xn, r = bn;
        a = (r & ~(1 << 32 - qe(r) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Gr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = wy++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Tc,
    useFormState: gf,
    useActionState: gf,
    useOptimistic: function(e) {
      var t = Ct();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = zc.bind(
        null,
        we,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: hc,
    useCacheRefresh: function() {
      return Ct().memoizedState = Cy.bind(
        null,
        we
      );
    },
    useEffectEvent: function(e) {
      var t = Ct(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((He & 2) !== 0)
          throw Error(l(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Nc = {
    readContext: wt,
    use: Vr,
    useCallback: zf,
    useContext: wt,
    useEffect: kc,
    useImperativeHandle: Tf,
    useInsertionEffect: Sf,
    useLayoutEffect: wf,
    useMemo: Nf,
    useReducer: qr,
    useRef: bf,
    useState: function() {
      return qr(jn);
    },
    useDebugValue: Sc,
    useDeferredValue: function(e, t) {
      var a = st();
      return Af(
        a,
        Xe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = qr(jn)[0], t = st().memoizedState;
      return [
        typeof e == "boolean" ? e : yi(e),
        t
      ];
    },
    useSyncExternalStore: af,
    useId: jf,
    useHostTransitionStatus: Tc,
    useFormState: hf,
    useActionState: hf,
    useOptimistic: function(e, t) {
      var a = st();
      return uf(a, Xe, e, t);
    },
    useMemoCache: hc,
    useCacheRefresh: Rf
  };
  Nc.useEffectEvent = kf;
  var Hf = {
    readContext: wt,
    use: Vr,
    useCallback: zf,
    useContext: wt,
    useEffect: kc,
    useImperativeHandle: Tf,
    useInsertionEffect: Sf,
    useLayoutEffect: wf,
    useMemo: Nf,
    useReducer: yc,
    useRef: bf,
    useState: function() {
      return yc(jn);
    },
    useDebugValue: Sc,
    useDeferredValue: function(e, t) {
      var a = st();
      return Xe === null ? wc(a, e, t) : Af(
        a,
        Xe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = yc(jn)[0], t = st().memoizedState;
      return [
        typeof e == "boolean" ? e : yi(e),
        t
      ];
    },
    useSyncExternalStore: af,
    useId: jf,
    useHostTransitionStatus: Tc,
    useFormState: yf,
    useActionState: yf,
    useOptimistic: function(e, t) {
      var a = st();
      return Xe !== null ? uf(a, Xe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: hc,
    useCacheRefresh: Rf
  };
  Hf.useEffectEvent = kf;
  function Ac(e, t, a, r) {
    t = e.memoizedState, a = a(r, t), a = a == null ? t : b({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Cc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var r = $t(), c = na(r);
      c.payload = t, a != null && (c.callback = a), t = aa(e, c, r), t !== null && (Ht(t, e, r), pi(t, e, r));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var r = $t(), c = na(r);
      c.tag = 1, c.payload = t, a != null && (c.callback = a), t = aa(e, c, r), t !== null && (Ht(t, e, r), pi(t, e, r));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = $t(), r = na(a);
      r.tag = 2, t != null && (r.callback = t), t = aa(e, r, a), t !== null && (Ht(t, e, a), pi(t, e, a));
    }
  };
  function Zf(e, t, a, r, c, d, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, d, h) : t.prototype && t.prototype.isPureReactComponent ? !li(a, r) || !li(c, d) : !0;
  }
  function Bf(e, t, a, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, r), t.state !== e && Cc.enqueueReplaceState(t, t.state, null);
  }
  function qa(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var r in t)
        r !== "ref" && (a[r] = t[r]);
    }
    if (e = e.defaultProps) {
      a === t && (a = b({}, a));
      for (var c in e)
        a[c] === void 0 && (a[c] = e[c]);
    }
    return a;
  }
  function Gf(e) {
    Tr(e);
  }
  function Kf(e) {
    console.error(e);
  }
  function Vf(e) {
    Tr(e);
  }
  function Ir(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function qf(e, t, a) {
    try {
      var r = e.onCaughtError;
      r(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function Mc(e, t, a) {
    return a = na(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ir(e, t);
    }, a;
  }
  function Xf(e) {
    return e = na(e), e.tag = 3, e;
  }
  function $f(e, t, a, r) {
    var c = a.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var d = r.value;
      e.payload = function() {
        return c(d);
      }, e.callback = function() {
        qf(t, a, r);
      };
    }
    var h = a.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      qf(t, a, r), typeof c != "function" && (ca === null ? ca = /* @__PURE__ */ new Set([this]) : ca.add(this));
      var y = r.stack;
      this.componentDidCatch(r.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function Oy(e, t, a, r, c) {
    if (a.flags |= 32768, r !== null && typeof r == "object" && typeof r.then == "function") {
      if (t = a.alternate, t !== null && vo(
        t,
        a,
        c,
        !0
      ), a = Kt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return an === null ? ll() : a.alternate === null && at === 0 && (at = 3), a.flags &= -257, a.flags |= 65536, a.lanes = c, r === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), nu(e, r, c)), !1;
          case 22:
            return a.flags |= 65536, r === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([r])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : a.add(r)), nu(e, r, c)), !1;
        }
        throw Error(l(435, a.tag));
      }
      return nu(e, r, c), ll(), !1;
    }
    if (je)
      return t = Kt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, r !== Fs && (e = Error(l(422), { cause: r }), ui(Jt(e, a)))) : (r !== Fs && (t = Error(l(423), {
        cause: r
      }), ui(
        Jt(t, a)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, r = Jt(r, a), c = Mc(
        e.stateNode,
        r,
        c
      ), lc(e, c), at !== 4 && (at = 2)), !1;
    var d = Error(l(520), { cause: r });
    if (d = Jt(d, a), Ai === null ? Ai = [d] : Ai.push(d), at !== 4 && (at = 2), t === null) return !0;
    r = Jt(r, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = c & -c, a.lanes |= e, e = Mc(a.stateNode, r, e), lc(a, e), !1;
        case 1:
          if (t = a.type, d = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (ca === null || !ca.has(d))))
            return a.flags |= 65536, c &= -c, a.lanes |= c, c = Xf(c), $f(
              c,
              e,
              a,
              r
            ), lc(a, c), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Oc = Error(l(461)), _t = !1;
  function Et(e, t, a, r) {
    t.child = e === null ? Fm(t, null, a, r) : Ka(
      t,
      e.child,
      a,
      r
    );
  }
  function Pf(e, t, a, r, c) {
    a = a.render;
    var d = t.ref;
    if ("ref" in r) {
      var h = {};
      for (var y in r)
        y !== "ref" && (h[y] = r[y]);
    } else h = r;
    return Ha(t), r = fc(
      e,
      t,
      a,
      h,
      d,
      c
    ), y = _c(), e !== null && !_t ? (pc(e, t, c), Rn(e, t, c)) : (je && y && Ps(t), t.flags |= 1, Et(e, t, r, c), t.child);
  }
  function If(e, t, a, r, c) {
    if (e === null) {
      var d = a.type;
      return typeof d == "function" && !qs(d) && d.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = d, Ff(
        e,
        t,
        d,
        r,
        c
      )) : (e = Cr(
        a.type,
        null,
        r,
        t,
        t.mode,
        c
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, !Zc(e, c)) {
      var h = d.memoizedProps;
      if (a = a.compare, a = a !== null ? a : li, a(h, r) && e.ref === t.ref)
        return Rn(e, t, c);
    }
    return t.flags |= 1, e = Nn(d, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ff(e, t, a, r, c) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (li(d, r) && e.ref === t.ref)
        if (_t = !1, t.pendingProps = r = d, Zc(e, c))
          (e.flags & 131072) !== 0 && (_t = !0);
        else
          return t.lanes = e.lanes, Rn(e, t, c);
    }
    return jc(
      e,
      t,
      a,
      r,
      c
    );
  }
  function Qf(e, t, a, r) {
    var c = r.children, d = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), r.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (d = d !== null ? d.baseLanes | a : a, e !== null) {
          for (r = t.child = e.child, c = 0; r !== null; )
            c = c | r.lanes | r.childLanes, r = r.sibling;
          r = c & ~d;
        } else r = 0, t.child = null;
        return Wf(
          e,
          t,
          d,
          a,
          r
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Rr(
          t,
          d !== null ? d.cachePool : null
        ), d !== null ? Jm(t, d) : cc(), ef(t);
      else
        return r = t.lanes = 536870912, Wf(
          e,
          t,
          d !== null ? d.baseLanes | a : a,
          a,
          r
        );
    } else
      d !== null ? (Rr(t, d.cachePool), Jm(t, d), ia(), t.memoizedState = null) : (e !== null && Rr(t, null), cc(), ia());
    return Et(e, t, c, a), t.child;
  }
  function ki(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Wf(e, t, a, r, c) {
    var d = ac();
    return d = d === null ? null : { parent: mt._currentValue, pool: d }, t.memoizedState = {
      baseLanes: a,
      cachePool: d
    }, e !== null && Rr(t, null), cc(), ef(t), e !== null && vo(e, t, r, !0), t.childLanes = c, null;
  }
  function Fr(e, t) {
    return t = Wr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Jf(e, t, a) {
    return Ka(t, e.child, null, a), e = Fr(t, t.pendingProps), e.flags |= 2, Vt(t), t.memoizedState = null, e;
  }
  function jy(e, t, a) {
    var r = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (je) {
        if (r.mode === "hidden")
          return e = Fr(t, r), t.lanes = 536870912, ki(null, e);
        if (dc(t), (e = Fe) ? (e = dp(
          e,
          nn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Qn !== null ? { id: bn, overflow: xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Dm(e), a.return = t, t.child = a, St = t, Fe = null)) : e = null, e === null) throw Jn(t);
        return t.lanes = 536870912, null;
      }
      return Fr(t, r);
    }
    var d = e.memoizedState;
    if (d !== null) {
      var h = d.dehydrated;
      if (dc(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = Jf(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(l(558));
      else if (_t || vo(e, t, a, !1), c = (a & e.childLanes) !== 0, _t || c) {
        if (r = Ie, r !== null && (h = Gd(r, a), h !== 0 && h !== d.retryLane))
          throw d.retryLane = h, Da(e, h), Ht(r, e, h), Oc;
        ll(), t = Jf(
          e,
          t,
          a
        );
      } else
        e = d.treeContext, Fe = on(h.nextSibling), St = t, je = !0, Wn = null, nn = !1, e !== null && Ym(t, e), t = Fr(t, r), t.flags |= 4096;
      return t;
    }
    return e = Nn(e.child, {
      mode: r.mode,
      children: r.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Qr(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(l(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function jc(e, t, a, r, c) {
    return Ha(t), a = fc(
      e,
      t,
      a,
      r,
      void 0,
      c
    ), r = _c(), e !== null && !_t ? (pc(e, t, c), Rn(e, t, c)) : (je && r && Ps(t), t.flags |= 1, Et(e, t, a, c), t.child);
  }
  function e_(e, t, a, r, c, d) {
    return Ha(t), t.updateQueue = null, a = nf(
      t,
      r,
      a,
      c
    ), tf(e), r = _c(), e !== null && !_t ? (pc(e, t, d), Rn(e, t, d)) : (je && r && Ps(t), t.flags |= 1, Et(e, t, a, d), t.child);
  }
  function t_(e, t, a, r, c) {
    if (Ha(t), t.stateNode === null) {
      var d = _o, h = a.contextType;
      typeof h == "object" && h !== null && (d = wt(h)), d = new a(r, d), t.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, d.updater = Cc, t.stateNode = d, d._reactInternals = t, d = t.stateNode, d.props = r, d.state = t.memoizedState, d.refs = {}, ic(t), h = a.contextType, d.context = typeof h == "object" && h !== null ? wt(h) : _o, d.state = t.memoizedState, h = a.getDerivedStateFromProps, typeof h == "function" && (Ac(
        t,
        a,
        h,
        r
      ), d.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (h = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), h !== d.state && Cc.enqueueReplaceState(d, d.state, null), hi(t, r, d, c), gi(), d.state = t.memoizedState), typeof d.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
    } else if (e === null) {
      d = t.stateNode;
      var y = t.memoizedProps, E = qa(a, y);
      d.props = E;
      var D = d.context, G = a.contextType;
      h = _o, typeof G == "object" && G !== null && (h = wt(G));
      var I = a.getDerivedStateFromProps;
      G = typeof I == "function" || typeof d.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, G || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (y || D !== h) && Bf(
        t,
        d,
        r,
        h
      ), ta = !1;
      var U = t.memoizedState;
      d.state = U, hi(t, r, d, c), gi(), D = t.memoizedState, y || U !== D || ta ? (typeof I == "function" && (Ac(
        t,
        a,
        I,
        r
      ), D = t.memoizedState), (E = ta || Zf(
        t,
        a,
        E,
        r,
        U,
        D,
        h
      )) ? (G || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = D), d.props = r, d.state = D, d.context = h, r = E) : (typeof d.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      d = t.stateNode, rc(e, t), h = t.memoizedProps, G = qa(a, h), d.props = G, I = t.pendingProps, U = d.context, D = a.contextType, E = _o, typeof D == "object" && D !== null && (E = wt(D)), y = a.getDerivedStateFromProps, (D = typeof y == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (h !== I || U !== E) && Bf(
        t,
        d,
        r,
        E
      ), ta = !1, U = t.memoizedState, d.state = U, hi(t, r, d, c), gi();
      var Z = t.memoizedState;
      h !== I || U !== Z || ta || e !== null && e.dependencies !== null && Or(e.dependencies) ? (typeof y == "function" && (Ac(
        t,
        a,
        y,
        r
      ), Z = t.memoizedState), (G = ta || Zf(
        t,
        a,
        G,
        r,
        U,
        Z,
        E
      ) || e !== null && e.dependencies !== null && Or(e.dependencies)) ? (D || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(r, Z, E), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(
        r,
        Z,
        E
      )), typeof d.componentDidUpdate == "function" && (t.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Z), d.props = r, d.state = Z, d.context = E, r = G) : (typeof d.componentDidUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return d = r, Qr(e, t), r = (t.flags & 128) !== 0, d || r ? (d = t.stateNode, a = r && typeof a.getDerivedStateFromError != "function" ? null : d.render(), t.flags |= 1, e !== null && r ? (t.child = Ka(
      t,
      e.child,
      null,
      c
    ), t.child = Ka(
      t,
      null,
      a,
      c
    )) : Et(e, t, a, c), t.memoizedState = d.state, e = t.child) : e = Rn(
      e,
      t,
      c
    ), e;
  }
  function n_(e, t, a, r) {
    return Ua(), t.flags |= 256, Et(e, t, a, r), t.child;
  }
  var Rc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Dc(e) {
    return { baseLanes: e, cachePool: Vm() };
  }
  function Lc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Xt), e;
  }
  function a_(e, t, a) {
    var r = t.pendingProps, c = !1, d = (t.flags & 128) !== 0, h;
    if ((h = d) || (h = e !== null && e.memoizedState === null ? !1 : (lt.current & 2) !== 0), h && (c = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (je) {
        if (c ? oa(t) : ia(), (e = Fe) ? (e = dp(
          e,
          nn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Qn !== null ? { id: bn, overflow: xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Dm(e), a.return = t, t.child = a, St = t, Fe = null)) : e = null, e === null) throw Jn(t);
        return vu(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var y = r.children;
      return r = r.fallback, c ? (ia(), c = t.mode, y = Wr(
        { mode: "hidden", children: y },
        c
      ), r = La(
        r,
        c,
        a,
        null
      ), y.return = t, r.return = t, y.sibling = r, t.child = y, r = t.child, r.memoizedState = Dc(a), r.childLanes = Lc(
        e,
        h,
        a
      ), t.memoizedState = Rc, ki(null, r)) : (oa(t), Uc(t, y));
    }
    var E = e.memoizedState;
    if (E !== null && (y = E.dehydrated, y !== null)) {
      if (d)
        t.flags & 256 ? (oa(t), t.flags &= -257, t = Yc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (ia(), t.child = e.child, t.flags |= 128, t = null) : (ia(), y = r.fallback, c = t.mode, r = Wr(
          { mode: "visible", children: r.children },
          c
        ), y = La(
          y,
          c,
          a,
          null
        ), y.flags |= 2, r.return = t, y.return = t, r.sibling = y, t.child = r, Ka(
          t,
          e.child,
          null,
          a
        ), r = t.child, r.memoizedState = Dc(a), r.childLanes = Lc(
          e,
          h,
          a
        ), t.memoizedState = Rc, t = ki(null, r));
      else if (oa(t), vu(y)) {
        if (h = y.nextSibling && y.nextSibling.dataset, h) var D = h.dgst;
        h = D, r = Error(l(419)), r.stack = "", r.digest = h, ui({ value: r, source: null, stack: null }), t = Yc(
          e,
          t,
          a
        );
      } else if (_t || vo(e, t, a, !1), h = (a & e.childLanes) !== 0, _t || h) {
        if (h = Ie, h !== null && (r = Gd(h, a), r !== 0 && r !== E.retryLane))
          throw E.retryLane = r, Da(e, r), Ht(h, e, r), Oc;
        hu(y) || ll(), t = Yc(
          e,
          t,
          a
        );
      } else
        hu(y) ? (t.flags |= 192, t.child = e.child, t = null) : (e = E.treeContext, Fe = on(
          y.nextSibling
        ), St = t, je = !0, Wn = null, nn = !1, e !== null && Ym(t, e), t = Uc(
          t,
          r.children
        ), t.flags |= 4096);
      return t;
    }
    return c ? (ia(), y = r.fallback, c = t.mode, E = e.child, D = E.sibling, r = Nn(E, {
      mode: "hidden",
      children: r.children
    }), r.subtreeFlags = E.subtreeFlags & 65011712, D !== null ? y = Nn(
      D,
      y
    ) : (y = La(
      y,
      c,
      a,
      null
    ), y.flags |= 2), y.return = t, r.return = t, r.sibling = y, t.child = r, ki(null, r), r = t.child, y = e.child.memoizedState, y === null ? y = Dc(a) : (c = y.cachePool, c !== null ? (E = mt._currentValue, c = c.parent !== E ? { parent: E, pool: E } : c) : c = Vm(), y = {
      baseLanes: y.baseLanes | a,
      cachePool: c
    }), r.memoizedState = y, r.childLanes = Lc(
      e,
      h,
      a
    ), t.memoizedState = Rc, ki(e.child, r)) : (oa(t), a = e.child, e = a.sibling, a = Nn(a, {
      mode: "visible",
      children: r.children
    }), a.return = t, a.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Uc(e, t) {
    return t = Wr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Wr(e, t) {
    return e = Gt(22, e, null, t), e.lanes = 0, e;
  }
  function Yc(e, t, a) {
    return Ka(t, e.child, null, a), e = Uc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function o_(e, t, a) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Js(e.return, t, a);
  }
  function Hc(e, t, a, r, c, d) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: a,
      tailMode: c,
      treeForkCount: d
    } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = r, h.tail = a, h.tailMode = c, h.treeForkCount = d);
  }
  function i_(e, t, a) {
    var r = t.pendingProps, c = r.revealOrder, d = r.tail;
    r = r.children;
    var h = lt.current, y = (h & 2) !== 0;
    if (y ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, Q(lt, h), Et(e, t, r, a), r = je ? ci : 0, !y && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && o_(e, a, t);
        else if (e.tag === 19)
          o_(e, a, t);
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
    switch (c) {
      case "forwards":
        for (a = t.child, c = null; a !== null; )
          e = a.alternate, e !== null && Zr(e) === null && (c = a), a = a.sibling;
        a = c, a === null ? (c = t.child, t.child = null) : (c = a.sibling, a.sibling = null), Hc(
          t,
          !1,
          c,
          a,
          d,
          r
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, c = t.child, t.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && Zr(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = a, a = c, c = e;
        }
        Hc(
          t,
          !0,
          a,
          null,
          d,
          r
        );
        break;
      case "together":
        Hc(
          t,
          !1,
          null,
          null,
          void 0,
          r
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Rn(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), sa |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (vo(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, a = Nn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Nn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Zc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Or(e)));
  }
  function Ry(e, t, a) {
    switch (t.tag) {
      case 3:
        Ee(t, t.stateNode.containerInfo), ea(t, mt, e.memoizedState.cache), Ua();
        break;
      case 27:
      case 5:
        ut(t);
        break;
      case 4:
        Ee(t, t.stateNode.containerInfo);
        break;
      case 10:
        ea(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, dc(t), null;
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null)
          return r.dehydrated !== null ? (oa(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? a_(e, t, a) : (oa(t), e = Rn(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        oa(t);
        break;
      case 19:
        var c = (e.flags & 128) !== 0;
        if (r = (a & t.childLanes) !== 0, r || (vo(
          e,
          t,
          a,
          !1
        ), r = (a & t.childLanes) !== 0), c) {
          if (r)
            return i_(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Q(lt, lt.current), r) break;
        return null;
      case 22:
        return t.lanes = 0, Qf(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ea(t, mt, e.memoizedState.cache);
    }
    return Rn(e, t, a);
  }
  function r_(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        _t = !0;
      else {
        if (!Zc(e, a) && (t.flags & 128) === 0)
          return _t = !1, Ry(
            e,
            t,
            a
          );
        _t = (e.flags & 131072) !== 0;
      }
    else
      _t = !1, je && (t.flags & 1048576) !== 0 && Um(t, ci, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var r = t.pendingProps;
          if (e = Ba(t.elementType), t.type = e, typeof e == "function")
            qs(e) ? (r = qa(e, r), t.tag = 1, t = t_(
              null,
              t,
              e,
              r,
              a
            )) : (t.tag = 0, t = jc(
              null,
              t,
              e,
              r,
              a
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === L) {
                t.tag = 11, t = Pf(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              } else if (c === V) {
                t.tag = 14, t = If(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              }
            }
            throw t = F(e) || e, Error(l(306, t, ""));
          }
        }
        return t;
      case 0:
        return jc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return r = t.type, c = qa(
          r,
          t.pendingProps
        ), t_(
          e,
          t,
          r,
          c,
          a
        );
      case 3:
        e: {
          if (Ee(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          r = t.pendingProps;
          var d = t.memoizedState;
          c = d.element, rc(e, t), hi(t, r, null, a);
          var h = t.memoizedState;
          if (r = h.cache, ea(t, mt, r), r !== d.cache && ec(
            t,
            [mt],
            a,
            !0
          ), gi(), r = h.element, d.isDehydrated)
            if (d = {
              element: r,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
              t = n_(
                e,
                t,
                r,
                a
              );
              break e;
            } else if (r !== c) {
              c = Jt(
                Error(l(424)),
                t
              ), ui(c), t = n_(
                e,
                t,
                r,
                a
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Fe = on(e.firstChild), St = t, je = !0, Wn = null, nn = !0, a = Fm(
                t,
                null,
                r,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (Ua(), r === c) {
              t = Rn(
                e,
                t,
                a
              );
              break e;
            }
            Et(e, t, r, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Qr(e, t), e === null ? (a = hp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : je || (a = t.type, e = t.pendingProps, r = _l(
          ye.current
        ).createElement(a), r[kt] = t, r[jt] = e, Tt(r, a, e), bt(r), t.stateNode = r) : t.memoizedState = hp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ut(t), e === null && je && (r = t.stateNode = _p(
          t.type,
          t.pendingProps,
          ye.current
        ), St = t, nn = !0, c = Fe, fa(t.type) ? (yu = c, Fe = on(r.firstChild)) : Fe = c), Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), Qr(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && je && ((c = r = Fe) && (r = ub(
          r,
          t.type,
          t.pendingProps,
          nn
        ), r !== null ? (t.stateNode = r, St = t, Fe = on(r.firstChild), nn = !1, c = !0) : c = !1), c || Jn(t)), ut(t), c = t.type, d = t.pendingProps, h = e !== null ? e.memoizedProps : null, r = d.children, _u(c, d) ? r = null : h !== null && _u(c, h) && (t.flags |= 32), t.memoizedState !== null && (c = fc(
          e,
          t,
          Ey,
          null,
          null,
          a
        ), Ui._currentValue = c), Qr(e, t), Et(e, t, r, a), t.child;
      case 6:
        return e === null && je && ((e = a = Fe) && (a = db(
          a,
          t.pendingProps,
          nn
        ), a !== null ? (t.stateNode = a, St = t, Fe = null, e = !0) : e = !1), e || Jn(t)), null;
      case 13:
        return a_(e, t, a);
      case 4:
        return Ee(
          t,
          t.stateNode.containerInfo
        ), r = t.pendingProps, e === null ? t.child = Ka(
          t,
          null,
          r,
          a
        ) : Et(e, t, r, a), t.child;
      case 11:
        return Pf(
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
        return r = t.pendingProps, ea(t, t.type, r.value), Et(e, t, r.children, a), t.child;
      case 9:
        return c = t.type._context, r = t.pendingProps.children, Ha(t), c = wt(c), r = r(c), t.flags |= 1, Et(e, t, r, a), t.child;
      case 14:
        return If(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Ff(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return i_(e, t, a);
      case 31:
        return jy(e, t, a);
      case 22:
        return Qf(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Ha(t), r = wt(mt), e === null ? (c = ac(), c === null && (c = Ie, d = tc(), c.pooledCache = d, d.refCount++, d !== null && (c.pooledCacheLanes |= a), c = d), t.memoizedState = { parent: r, cache: c }, ic(t), ea(t, mt, c)) : ((e.lanes & a) !== 0 && (rc(e, t), hi(t, null, null, a), gi()), c = e.memoizedState, d = t.memoizedState, c.parent !== r ? (c = { parent: r, cache: r }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), ea(t, mt, r)) : (r = d.cache, ea(t, mt, r), r !== c.cache && ec(
          t,
          [mt],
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
    throw Error(l(156, t.tag));
  }
  function Dn(e) {
    e.flags |= 4;
  }
  function Bc(e, t, a, r, c) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (j_()) e.flags |= 8192;
        else
          throw Ga = Lr, oc;
    } else e.flags &= -16777217;
  }
  function l_(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !kp(t))
      if (j_()) e.flags |= 8192;
      else
        throw Ga = Lr, oc;
  }
  function Jr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Hd() : 536870912, e.lanes |= t, Co |= t);
  }
  function Si(e, t) {
    if (!je)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var r = null; a !== null; )
            a.alternate !== null && (r = a), a = a.sibling;
          r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, r = 0;
    if (t)
      for (var c = e.child; c !== null; )
        a |= c.lanes | c.childLanes, r |= c.subtreeFlags & 65011712, r |= c.flags & 65011712, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        a |= c.lanes | c.childLanes, r |= c.subtreeFlags, r |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= r, e.childLanes = a, t;
  }
  function Dy(e, t, a) {
    var r = t.pendingProps;
    switch (Is(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return a = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Mn(mt), Ce(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ho(t) ? Dn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Qs())), Qe(t), null;
      case 26:
        var c = t.type, d = t.memoizedState;
        return e === null ? (Dn(t), d !== null ? (Qe(t), l_(t, d)) : (Qe(t), Bc(
          t,
          c,
          null,
          r,
          a
        ))) : d ? d !== e.memoizedState ? (Dn(t), Qe(t), l_(t, d)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== r && Dn(t), Qe(t), Bc(
          t,
          c,
          e,
          r,
          a
        )), null;
      case 27:
        if (re(t), a = ye.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Dn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(l(166));
            return Qe(t), null;
          }
          e = ae.current, ho(t) ? Hm(t) : (e = _p(c, r, a), t.stateNode = e, Dn(t));
        }
        return Qe(t), null;
      case 5:
        if (re(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Dn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(l(166));
            return Qe(t), null;
          }
          if (d = ae.current, ho(t))
            Hm(t);
          else {
            var h = _l(
              ye.current
            );
            switch (d) {
              case 1:
                d = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                d = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    d = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    d = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    d = h.createElement("div"), d.innerHTML = "<script><\/script>", d = d.removeChild(
                      d.firstChild
                    );
                    break;
                  case "select":
                    d = typeof r.is == "string" ? h.createElement("select", {
                      is: r.is
                    }) : h.createElement("select"), r.multiple ? d.multiple = !0 : r.size && (d.size = r.size);
                    break;
                  default:
                    d = typeof r.is == "string" ? h.createElement(c, { is: r.is }) : h.createElement(c);
                }
            }
            d[kt] = t, d[jt] = r;
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                d.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                h.child.return = h, h = h.child;
                continue;
              }
              if (h === t) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === t)
                  break e;
                h = h.return;
              }
              h.sibling.return = h.return, h = h.sibling;
            }
            t.stateNode = d;
            e: switch (Tt(d, c, r), c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
            r && Dn(t);
          }
        }
        return Qe(t), Bc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== r && Dn(t);
        else {
          if (typeof r != "string" && t.stateNode === null)
            throw Error(l(166));
          if (e = ye.current, ho(t)) {
            if (e = t.stateNode, a = t.memoizedProps, r = null, c = St, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  r = c.memoizedProps;
              }
            e[kt] = t, e = !!(e.nodeValue === a || r !== null && r.suppressHydrationWarning === !0 || ap(e.nodeValue, a)), e || Jn(t, !0);
          } else
            e = _l(e).createTextNode(
              r
            ), e[kt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (r = ho(t), a !== null) {
            if (e === null) {
              if (!r) throw Error(l(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[kt] = t;
            } else
              Ua(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            a = Qs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(l(558));
        }
        return Qe(t), null;
      case 13:
        if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = ho(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[kt] = t;
            } else
              Ua(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), c = !1;
          } else
            c = Qs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
        }
        return Vt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = r !== null, e = e !== null && e.memoizedState !== null, a && (r = t.child, c = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (c = r.alternate.memoizedState.cachePool.pool), d = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (d = r.memoizedState.cachePool.pool), d !== c && (r.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Jr(t, t.updateQueue), Qe(t), null);
      case 4:
        return Ce(), e === null && cu(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return Mn(t.type), Qe(t), null;
      case 19:
        if (Y(lt), r = t.memoizedState, r === null) return Qe(t), null;
        if (c = (t.flags & 128) !== 0, d = r.rendering, d === null)
          if (c) Si(r, !1);
          else {
            if (at !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (d = Zr(e), d !== null) {
                  for (t.flags |= 128, Si(r, !1), e = d.updateQueue, t.updateQueue = e, Jr(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Rm(a, e), a = a.sibling;
                  return Q(
                    lt,
                    lt.current & 1 | 2
                  ), je && An(t, r.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            r.tail !== null && At() > ol && (t.flags |= 128, c = !0, Si(r, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = Zr(d), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, Jr(t, e), Si(r, !0), r.tail === null && r.tailMode === "hidden" && !d.alternate && !je)
                return Qe(t), null;
            } else
              2 * At() - r.renderingStartTime > ol && a !== 536870912 && (t.flags |= 128, c = !0, Si(r, !1), t.lanes = 4194304);
          r.isBackwards ? (d.sibling = t.child, t.child = d) : (e = r.last, e !== null ? e.sibling = d : t.child = d, r.last = d);
        }
        return r.tail !== null ? (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = At(), e.sibling = null, a = lt.current, Q(
          lt,
          c ? a & 1 | 2 : a & 1
        ), je && An(t, r.treeForkCount), e) : (Qe(t), null);
      case 22:
      case 23:
        return Vt(t), uc(), r = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== r && (t.flags |= 8192) : r && (t.flags |= 8192), r ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), a = t.updateQueue, a !== null && Jr(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== a && (t.flags |= 2048), e !== null && Y(Za), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Mn(mt), Qe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Ly(e, t) {
    switch (Is(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Mn(mt), Ce(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return re(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Vt(t), t.alternate === null)
            throw Error(l(340));
          Ua();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Vt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(l(340));
          Ua();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Y(lt), null;
      case 4:
        return Ce(), null;
      case 10:
        return Mn(t.type), null;
      case 22:
      case 23:
        return Vt(t), uc(), e !== null && Y(Za), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Mn(mt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function s_(e, t) {
    switch (Is(t), t.tag) {
      case 3:
        Mn(mt), Ce();
        break;
      case 26:
      case 27:
      case 5:
        re(t);
        break;
      case 4:
        Ce();
        break;
      case 31:
        t.memoizedState !== null && Vt(t);
        break;
      case 13:
        Vt(t);
        break;
      case 19:
        Y(lt);
        break;
      case 10:
        Mn(t.type);
        break;
      case 22:
      case 23:
        Vt(t), uc(), e !== null && Y(Za);
        break;
      case 24:
        Mn(mt);
    }
  }
  function wi(e, t) {
    try {
      var a = t.updateQueue, r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var c = r.next;
        a = c;
        do {
          if ((a.tag & e) === e) {
            r = void 0;
            var d = a.create, h = a.inst;
            r = d(), h.destroy = r;
          }
          a = a.next;
        } while (a !== c);
      }
    } catch (y) {
      Ge(t, t.return, y);
    }
  }
  function ra(e, t, a) {
    try {
      var r = t.updateQueue, c = r !== null ? r.lastEffect : null;
      if (c !== null) {
        var d = c.next;
        r = d;
        do {
          if ((r.tag & e) === e) {
            var h = r.inst, y = h.destroy;
            if (y !== void 0) {
              h.destroy = void 0, c = t;
              var E = a, D = y;
              try {
                D();
              } catch (G) {
                Ge(
                  c,
                  E,
                  G
                );
              }
            }
          }
          r = r.next;
        } while (r !== d);
      }
    } catch (G) {
      Ge(t, t.return, G);
    }
  }
  function c_(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Wm(t, a);
      } catch (r) {
        Ge(e, e.return, r);
      }
    }
  }
  function u_(e, t, a) {
    a.props = qa(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (r) {
      Ge(e, t, r);
    }
  }
  function Ei(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var r = e.stateNode;
            break;
          case 30:
            r = e.stateNode;
            break;
          default:
            r = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(r) : a.current = r;
      }
    } catch (c) {
      Ge(e, t, c);
    }
  }
  function kn(e, t) {
    var a = e.ref, r = e.refCleanup;
    if (a !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (c) {
          Ge(e, t, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (c) {
          Ge(e, t, c);
        }
      else a.current = null;
  }
  function d_(e) {
    var t = e.type, a = e.memoizedProps, r = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && r.focus();
          break e;
        case "img":
          a.src ? r.src = a.src : a.srcSet && (r.srcset = a.srcSet);
      }
    } catch (c) {
      Ge(e, e.return, c);
    }
  }
  function Gc(e, t, a) {
    try {
      var r = e.stateNode;
      ob(r, e.type, a, t), r[jt] = t;
    } catch (c) {
      Ge(e, e.return, c);
    }
  }
  function m_(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && fa(e.type) || e.tag === 4;
  }
  function Kc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || m_(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && fa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Vc(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Tn));
    else if (r !== 4 && (r === 27 && fa(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Vc(e, t, a), e = e.sibling; e !== null; )
        Vc(e, t, a), e = e.sibling;
  }
  function el(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (r !== 4 && (r === 27 && fa(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (el(e, t, a), e = e.sibling; e !== null; )
        el(e, t, a), e = e.sibling;
  }
  function f_(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var r = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      Tt(t, r, a), t[kt] = e, t[jt] = a;
    } catch (d) {
      Ge(e, e.return, d);
    }
  }
  var Ln = !1, pt = !1, qc = !1, __ = typeof WeakSet == "function" ? WeakSet : Set, xt = null;
  function Uy(e, t) {
    if (e = e.containerInfo, mu = xl, e = Em(e), Ys(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var c = r.anchorOffset, d = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, d.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, y = -1, E = -1, D = 0, G = 0, I = e, U = null;
            t: for (; ; ) {
              for (var Z; I !== a || c !== 0 && I.nodeType !== 3 || (y = h + c), I !== d || r !== 0 && I.nodeType !== 3 || (E = h + r), I.nodeType === 3 && (h += I.nodeValue.length), (Z = I.firstChild) !== null; )
                U = I, I = Z;
              for (; ; ) {
                if (I === e) break t;
                if (U === a && ++D === c && (y = h), U === d && ++G === r && (E = h), (Z = I.nextSibling) !== null) break;
                I = U, U = I.parentNode;
              }
              I = Z;
            }
            a = y === -1 || E === -1 ? null : { start: y, end: E };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (fu = { focusedElem: e, selectionRange: a }, xl = !1, xt = t; xt !== null; )
      if (t = xt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, xt = e;
      else
        for (; xt !== null; ) {
          switch (t = xt, d = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  c = e[a], c.ref.impl = c.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && d !== null) {
                e = void 0, a = t, c = d.memoizedProps, d = d.memoizedState, r = a.stateNode;
                try {
                  var ce = qa(
                    a.type,
                    c
                  );
                  e = r.getSnapshotBeforeUpdate(
                    ce,
                    d
                  ), r.__reactInternalSnapshotBeforeUpdate = e;
                } catch (xe) {
                  Ge(
                    a,
                    a.return,
                    xe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  gu(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      gu(e);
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
              if ((e & 1024) !== 0) throw Error(l(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, xt = e;
            break;
          }
          xt = t.return;
        }
  }
  function p_(e, t, a) {
    var r = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Yn(e, a), r & 4 && wi(5, a);
        break;
      case 1:
        if (Yn(e, a), r & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ge(a, a.return, h);
            }
          else {
            var c = qa(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                c,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (h) {
              Ge(
                a,
                a.return,
                h
              );
            }
          }
        r & 64 && c_(a), r & 512 && Ei(a, a.return);
        break;
      case 3:
        if (Yn(e, a), r & 64 && (e = a.updateQueue, e !== null)) {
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
            Wm(e, t);
          } catch (h) {
            Ge(a, a.return, h);
          }
        }
        break;
      case 27:
        t === null && r & 4 && f_(a);
      case 26:
      case 5:
        Yn(e, a), t === null && r & 4 && d_(a), r & 512 && Ei(a, a.return);
        break;
      case 12:
        Yn(e, a);
        break;
      case 31:
        Yn(e, a), r & 4 && v_(e, a);
        break;
      case 13:
        Yn(e, a), r & 4 && y_(e, a), r & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Xy.bind(
          null,
          a
        ), mb(e, a))));
        break;
      case 22:
        if (r = a.memoizedState !== null || Ln, !r) {
          t = t !== null && t.memoizedState !== null || pt, c = Ln;
          var d = pt;
          Ln = r, (pt = t) && !d ? Hn(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Yn(e, a), Ln = c, pt = d;
        }
        break;
      case 30:
        break;
      default:
        Yn(e, a);
    }
  }
  function g_(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, g_(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Je = null, Dt = !1;
  function Un(e, t, a) {
    for (a = a.child; a !== null; )
      h_(e, t, a), a = a.sibling;
  }
  function h_(e, t, a) {
    if (We && typeof We.onCommitFiberUnmount == "function")
      try {
        We.onCommitFiberUnmount(Pn, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        pt || kn(a, t), Un(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        pt || kn(a, t);
        var r = Je, c = Dt;
        fa(a.type) && (Je = a.stateNode, Dt = !1), Un(
          e,
          t,
          a
        ), Ri(a.stateNode), Je = r, Dt = c;
        break;
      case 5:
        pt || kn(a, t);
      case 6:
        if (r = Je, c = Dt, Je = null, Un(
          e,
          t,
          a
        ), Je = r, Dt = c, Je !== null)
          if (Dt)
            try {
              (Je.nodeType === 9 ? Je.body : Je.nodeName === "HTML" ? Je.ownerDocument.body : Je).removeChild(a.stateNode);
            } catch (d) {
              Ge(
                a,
                t,
                d
              );
            }
          else
            try {
              Je.removeChild(a.stateNode);
            } catch (d) {
              Ge(
                a,
                t,
                d
              );
            }
        break;
      case 18:
        Je !== null && (Dt ? (e = Je, cp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Yo(e)) : cp(Je, a.stateNode));
        break;
      case 4:
        r = Je, c = Dt, Je = a.stateNode.containerInfo, Dt = !0, Un(
          e,
          t,
          a
        ), Je = r, Dt = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ra(2, a, t), pt || ra(4, a, t), Un(
          e,
          t,
          a
        );
        break;
      case 1:
        pt || (kn(a, t), r = a.stateNode, typeof r.componentWillUnmount == "function" && u_(
          a,
          t,
          r
        )), Un(
          e,
          t,
          a
        );
        break;
      case 21:
        Un(
          e,
          t,
          a
        );
        break;
      case 22:
        pt = (r = pt) || a.memoizedState !== null, Un(
          e,
          t,
          a
        ), pt = r;
        break;
      default:
        Un(
          e,
          t,
          a
        );
    }
  }
  function v_(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Yo(e);
      } catch (a) {
        Ge(t, t.return, a);
      }
    }
  }
  function y_(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Yo(e);
      } catch (a) {
        Ge(t, t.return, a);
      }
  }
  function Yy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new __()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new __()), t;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function tl(e, t) {
    var a = Yy(e);
    t.forEach(function(r) {
      if (!a.has(r)) {
        a.add(r);
        var c = $y.bind(null, e, r);
        r.then(c, c);
      }
    });
  }
  function Lt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var c = a[r], d = e, h = t, y = h;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (fa(y.type)) {
                Je = y.stateNode, Dt = !1;
                break e;
              }
              break;
            case 5:
              Je = y.stateNode, Dt = !1;
              break e;
            case 3:
            case 4:
              Je = y.stateNode.containerInfo, Dt = !0;
              break e;
          }
          y = y.return;
        }
        if (Je === null) throw Error(l(160));
        h_(d, h, c), Je = null, Dt = !1, d = c.alternate, d !== null && (d.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        b_(t, e), t = t.sibling;
  }
  var pn = null;
  function b_(e, t) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Lt(t, e), Ut(e), r & 4 && (ra(3, e, e.return), wi(3, e), ra(5, e, e.return));
        break;
      case 1:
        Lt(t, e), Ut(e), r & 512 && (pt || a === null || kn(a, a.return)), r & 64 && Ln && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? r : a.concat(r))));
        break;
      case 26:
        var c = pn;
        if (Lt(t, e), Ut(e), r & 512 && (pt || a === null || kn(a, a.return)), r & 4) {
          var d = a !== null ? a.memoizedState : null;
          if (r = e.memoizedState, a === null)
            if (r === null)
              if (e.stateNode === null) {
                e: {
                  r = e.type, a = e.memoizedProps, c = c.ownerDocument || c;
                  t: switch (r) {
                    case "title":
                      d = c.getElementsByTagName("title")[0], (!d || d[Wo] || d[kt] || d.namespaceURI === "http://www.w3.org/2000/svg" || d.hasAttribute("itemprop")) && (d = c.createElement(r), c.head.insertBefore(
                        d,
                        c.querySelector("head > title")
                      )), Tt(d, r, a), d[kt] = e, bt(d), r = d;
                      break e;
                    case "link":
                      var h = bp(
                        "link",
                        "href",
                        c
                      ).get(r + (a.href || ""));
                      if (h) {
                        for (var y = 0; y < h.length; y++)
                          if (d = h[y], d.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && d.getAttribute("rel") === (a.rel == null ? null : a.rel) && d.getAttribute("title") === (a.title == null ? null : a.title) && d.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            h.splice(y, 1);
                            break t;
                          }
                      }
                      d = c.createElement(r), Tt(d, r, a), c.head.appendChild(d);
                      break;
                    case "meta":
                      if (h = bp(
                        "meta",
                        "content",
                        c
                      ).get(r + (a.content || ""))) {
                        for (y = 0; y < h.length; y++)
                          if (d = h[y], d.getAttribute("content") === (a.content == null ? null : "" + a.content) && d.getAttribute("name") === (a.name == null ? null : a.name) && d.getAttribute("property") === (a.property == null ? null : a.property) && d.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && d.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            h.splice(y, 1);
                            break t;
                          }
                      }
                      d = c.createElement(r), Tt(d, r, a), c.head.appendChild(d);
                      break;
                    default:
                      throw Error(l(468, r));
                  }
                  d[kt] = e, bt(d), r = d;
                }
                e.stateNode = r;
              } else
                xp(
                  c,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = yp(
                c,
                r,
                e.memoizedProps
              );
          else
            d !== r ? (d === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : d.count--, r === null ? xp(
              c,
              e.type,
              e.stateNode
            ) : yp(
              c,
              r,
              e.memoizedProps
            )) : r === null && e.stateNode !== null && Gc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Lt(t, e), Ut(e), r & 512 && (pt || a === null || kn(a, a.return)), a !== null && r & 4 && Gc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Lt(t, e), Ut(e), r & 512 && (pt || a === null || kn(a, a.return)), e.flags & 32) {
          c = e.stateNode;
          try {
            ro(c, "");
          } catch (ce) {
            Ge(e, e.return, ce);
          }
        }
        r & 4 && e.stateNode != null && (c = e.memoizedProps, Gc(
          e,
          c,
          a !== null ? a.memoizedProps : c
        )), r & 1024 && (qc = !0);
        break;
      case 6:
        if (Lt(t, e), Ut(e), r & 4) {
          if (e.stateNode === null)
            throw Error(l(162));
          r = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = r;
          } catch (ce) {
            Ge(e, e.return, ce);
          }
        }
        break;
      case 3:
        if (hl = null, c = pn, pn = pl(t.containerInfo), Lt(t, e), pn = c, Ut(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Yo(t.containerInfo);
          } catch (ce) {
            Ge(e, e.return, ce);
          }
        qc && (qc = !1, x_(e));
        break;
      case 4:
        r = pn, pn = pl(
          e.stateNode.containerInfo
        ), Lt(t, e), Ut(e), pn = r;
        break;
      case 12:
        Lt(t, e), Ut(e);
        break;
      case 31:
        Lt(t, e), Ut(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 13:
        Lt(t, e), Ut(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (al = At()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 22:
        c = e.memoizedState !== null;
        var E = a !== null && a.memoizedState !== null, D = Ln, G = pt;
        if (Ln = D || c, pt = G || E, Lt(t, e), pt = G, Ln = D, Ut(e), r & 8192)
          e: for (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, c && (a === null || E || Ln || pt || Xa(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                E = a = t;
                try {
                  if (d = E.stateNode, c)
                    h = d.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                  else {
                    y = E.stateNode;
                    var I = E.memoizedProps.style, U = I != null && I.hasOwnProperty("display") ? I.display : null;
                    y.style.display = U == null || typeof U == "boolean" ? "" : ("" + U).trim();
                  }
                } catch (ce) {
                  Ge(E, E.return, ce);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                E = t;
                try {
                  E.stateNode.nodeValue = c ? "" : E.memoizedProps;
                } catch (ce) {
                  Ge(E, E.return, ce);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                E = t;
                try {
                  var Z = E.stateNode;
                  c ? up(Z, !0) : up(E.stateNode, !1);
                } catch (ce) {
                  Ge(E, E.return, ce);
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
        r & 4 && (r = e.updateQueue, r !== null && (a = r.retryQueue, a !== null && (r.retryQueue = null, tl(e, a))));
        break;
      case 19:
        Lt(t, e), Ut(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Lt(t, e), Ut(e);
    }
  }
  function Ut(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, r = e.return; r !== null; ) {
          if (m_(r)) {
            a = r;
            break;
          }
          r = r.return;
        }
        if (a == null) throw Error(l(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, d = Kc(e);
            el(e, d, c);
            break;
          case 5:
            var h = a.stateNode;
            a.flags & 32 && (ro(h, ""), a.flags &= -33);
            var y = Kc(e);
            el(e, y, h);
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, D = Kc(e);
            Vc(
              e,
              D,
              E
            );
            break;
          default:
            throw Error(l(161));
        }
      } catch (G) {
        Ge(e, e.return, G);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function x_(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        x_(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Yn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        p_(e, t.alternate, t), t = t.sibling;
  }
  function Xa(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ra(4, t, t.return), Xa(t);
          break;
        case 1:
          kn(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && u_(
            t,
            t.return,
            a
          ), Xa(t);
          break;
        case 27:
          Ri(t.stateNode);
        case 26:
        case 5:
          kn(t, t.return), Xa(t);
          break;
        case 22:
          t.memoizedState === null && Xa(t);
          break;
        case 30:
          Xa(t);
          break;
        default:
          Xa(t);
      }
      e = e.sibling;
    }
  }
  function Hn(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var r = t.alternate, c = e, d = t, h = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Hn(
            c,
            d,
            a
          ), wi(4, d);
          break;
        case 1:
          if (Hn(
            c,
            d,
            a
          ), r = d, c = r.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (D) {
              Ge(r, r.return, D);
            }
          if (r = d, c = r.updateQueue, c !== null) {
            var y = r.stateNode;
            try {
              var E = c.shared.hiddenCallbacks;
              if (E !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < E.length; c++)
                  Qm(E[c], y);
            } catch (D) {
              Ge(r, r.return, D);
            }
          }
          a && h & 64 && c_(d), Ei(d, d.return);
          break;
        case 27:
          f_(d);
        case 26:
        case 5:
          Hn(
            c,
            d,
            a
          ), a && r === null && h & 4 && d_(d), Ei(d, d.return);
          break;
        case 12:
          Hn(
            c,
            d,
            a
          );
          break;
        case 31:
          Hn(
            c,
            d,
            a
          ), a && h & 4 && v_(c, d);
          break;
        case 13:
          Hn(
            c,
            d,
            a
          ), a && h & 4 && y_(c, d);
          break;
        case 22:
          d.memoizedState === null && Hn(
            c,
            d,
            a
          ), Ei(d, d.return);
          break;
        case 30:
          break;
        default:
          Hn(
            c,
            d,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Xc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && di(a));
  }
  function $c(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && di(e));
  }
  function gn(e, t, a, r) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        k_(
          e,
          t,
          a,
          r
        ), t = t.sibling;
  }
  function k_(e, t, a, r) {
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        gn(
          e,
          t,
          a,
          r
        ), c & 2048 && wi(9, t);
        break;
      case 1:
        gn(
          e,
          t,
          a,
          r
        );
        break;
      case 3:
        gn(
          e,
          t,
          a,
          r
        ), c & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && di(e)));
        break;
      case 12:
        if (c & 2048) {
          gn(
            e,
            t,
            a,
            r
          ), e = t.stateNode;
          try {
            var d = t.memoizedProps, h = d.id, y = d.onPostCommit;
            typeof y == "function" && y(
              h,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (E) {
            Ge(t, t.return, E);
          }
        } else
          gn(
            e,
            t,
            a,
            r
          );
        break;
      case 31:
        gn(
          e,
          t,
          a,
          r
        );
        break;
      case 13:
        gn(
          e,
          t,
          a,
          r
        );
        break;
      case 23:
        break;
      case 22:
        d = t.stateNode, h = t.alternate, t.memoizedState !== null ? d._visibility & 2 ? gn(
          e,
          t,
          a,
          r
        ) : Ti(e, t) : d._visibility & 2 ? gn(
          e,
          t,
          a,
          r
        ) : (d._visibility |= 2, zo(
          e,
          t,
          a,
          r,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), c & 2048 && Xc(h, t);
        break;
      case 24:
        gn(
          e,
          t,
          a,
          r
        ), c & 2048 && $c(t.alternate, t);
        break;
      default:
        gn(
          e,
          t,
          a,
          r
        );
    }
  }
  function zo(e, t, a, r, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var d = e, h = t, y = a, E = r, D = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          zo(
            d,
            h,
            y,
            E,
            c
          ), wi(8, h);
          break;
        case 23:
          break;
        case 22:
          var G = h.stateNode;
          h.memoizedState !== null ? G._visibility & 2 ? zo(
            d,
            h,
            y,
            E,
            c
          ) : Ti(
            d,
            h
          ) : (G._visibility |= 2, zo(
            d,
            h,
            y,
            E,
            c
          )), c && D & 2048 && Xc(
            h.alternate,
            h
          );
          break;
        case 24:
          zo(
            d,
            h,
            y,
            E,
            c
          ), c && D & 2048 && $c(h.alternate, h);
          break;
        default:
          zo(
            d,
            h,
            y,
            E,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Ti(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, r = t, c = r.flags;
        switch (r.tag) {
          case 22:
            Ti(a, r), c & 2048 && Xc(
              r.alternate,
              r
            );
            break;
          case 24:
            Ti(a, r), c & 2048 && $c(r.alternate, r);
            break;
          default:
            Ti(a, r);
        }
        t = t.sibling;
      }
  }
  var zi = 8192;
  function No(e, t, a) {
    if (e.subtreeFlags & zi)
      for (e = e.child; e !== null; )
        S_(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function S_(e, t, a) {
    switch (e.tag) {
      case 26:
        No(
          e,
          t,
          a
        ), e.flags & zi && e.memoizedState !== null && wb(
          a,
          pn,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        No(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var r = pn;
        pn = pl(e.stateNode.containerInfo), No(
          e,
          t,
          a
        ), pn = r;
        break;
      case 22:
        e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = zi, zi = 16777216, No(
          e,
          t,
          a
        ), zi = r) : No(
          e,
          t,
          a
        ));
        break;
      default:
        No(
          e,
          t,
          a
        );
    }
  }
  function w_(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ni(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          xt = r, T_(
            r,
            e
          );
        }
      w_(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        E_(e), e = e.sibling;
  }
  function E_(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ni(e), e.flags & 2048 && ra(9, e, e.return);
        break;
      case 3:
        Ni(e);
        break;
      case 12:
        Ni(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, nl(e)) : Ni(e);
        break;
      default:
        Ni(e);
    }
  }
  function nl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          xt = r, T_(
            r,
            e
          );
        }
      w_(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ra(8, t, t.return), nl(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, nl(t));
          break;
        default:
          nl(t);
      }
      e = e.sibling;
    }
  }
  function T_(e, t) {
    for (; xt !== null; ) {
      var a = xt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ra(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var r = a.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          di(a.memoizedState.cache);
      }
      if (r = a.child, r !== null) r.return = a, xt = r;
      else
        e: for (a = e; xt !== null; ) {
          r = xt;
          var c = r.sibling, d = r.return;
          if (g_(r), r === a) {
            xt = null;
            break e;
          }
          if (c !== null) {
            c.return = d, xt = c;
            break e;
          }
          xt = d;
        }
    }
  }
  var Hy = {
    getCacheForType: function(e) {
      var t = wt(mt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return wt(mt).controller.signal;
    }
  }, Zy = typeof WeakMap == "function" ? WeakMap : Map, He = 0, Ie = null, Ne = null, Me = 0, Be = 0, qt = null, la = !1, Ao = !1, Pc = !1, Zn = 0, at = 0, sa = 0, $a = 0, Ic = 0, Xt = 0, Co = 0, Ai = null, Yt = null, Fc = !1, al = 0, z_ = 0, ol = 1 / 0, il = null, ca = null, vt = 0, ua = null, Mo = null, Bn = 0, Qc = 0, Wc = null, N_ = null, Ci = 0, Jc = null;
  function $t() {
    return (He & 2) !== 0 && Me !== 0 ? Me & -Me : T.T !== null ? iu() : Kd();
  }
  function A_() {
    if (Xt === 0)
      if ((Me & 536870912) === 0 || je) {
        var e = fr;
        fr <<= 1, (fr & 3932160) === 0 && (fr = 262144), Xt = e;
      } else Xt = 536870912;
    return e = Kt.current, e !== null && (e.flags |= 32), Xt;
  }
  function Ht(e, t, a) {
    (e === Ie && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Oo(e, 0), da(
      e,
      Me,
      Xt,
      !1
    )), Qo(e, a), ((He & 2) === 0 || e !== Ie) && (e === Ie && ((He & 2) === 0 && ($a |= a), at === 4 && da(
      e,
      Me,
      Xt,
      !1
    )), Sn(e));
  }
  function C_(e, t, a) {
    if ((He & 6) !== 0) throw Error(l(327));
    var r = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Fo(e, t), c = r ? Ky(e, t) : tu(e, t, !0), d = r;
    do {
      if (c === 0) {
        Ao && !r && da(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, d && !By(a)) {
          c = tu(e, t, !1), d = !1;
          continue;
        }
        if (c === 2) {
          if (d = t, e.errorRecoveryDisabledLanes & d)
            var h = 0;
          else
            h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
          if (h !== 0) {
            t = h;
            e: {
              var y = e;
              c = Ai;
              var E = y.current.memoizedState.isDehydrated;
              if (E && (Oo(y, h).flags |= 256), h = tu(
                y,
                h,
                !1
              ), h !== 2) {
                if (Pc && !E) {
                  y.errorRecoveryDisabledLanes |= d, $a |= d, c = 4;
                  break e;
                }
                d = Yt, Yt = c, d !== null && (Yt === null ? Yt = d : Yt.push.apply(
                  Yt,
                  d
                ));
              }
              c = h;
            }
            if (d = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Oo(e, 0), da(e, t, 0, !0);
          break;
        }
        e: {
          switch (r = e, d = c, d) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              da(
                r,
                t,
                Xt,
                !la
              );
              break e;
            case 2:
              Yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((t & 62914560) === t && (c = al + 300 - At(), 10 < c)) {
            if (da(
              r,
              t,
              Xt,
              !la
            ), pr(r, 0, !0) !== 0) break e;
            Bn = t, r.timeoutHandle = lp(
              M_.bind(
                null,
                r,
                a,
                Yt,
                il,
                Fc,
                t,
                Xt,
                $a,
                Co,
                la,
                d,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          M_(
            r,
            a,
            Yt,
            il,
            Fc,
            t,
            Xt,
            $a,
            Co,
            la,
            d,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sn(e);
  }
  function M_(e, t, a, r, c, d, h, y, E, D, G, I, U, Z) {
    if (e.timeoutHandle = -1, I = t.subtreeFlags, I & 8192 || (I & 16785408) === 16785408) {
      I = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Tn
      }, S_(
        t,
        d,
        I
      );
      var ce = (d & 62914560) === d ? al - At() : (d & 4194048) === d ? z_ - At() : 0;
      if (ce = Eb(
        I,
        ce
      ), ce !== null) {
        Bn = d, e.cancelPendingCommit = ce(
          H_.bind(
            null,
            e,
            t,
            d,
            a,
            r,
            c,
            h,
            y,
            E,
            G,
            I,
            null,
            U,
            Z
          )
        ), da(e, d, h, !D);
        return;
      }
    }
    H_(
      e,
      t,
      d,
      a,
      r,
      c,
      h,
      y,
      E
    );
  }
  function By(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var r = 0; r < a.length; r++) {
          var c = a[r], d = c.getSnapshot;
          c = c.value;
          try {
            if (!Bt(d(), c)) return !1;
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
  function da(e, t, a, r) {
    t &= ~Ic, t &= ~$a, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var d = 31 - qe(c), h = 1 << d;
      r[d] = -1, c &= ~h;
    }
    a !== 0 && Zd(e, a, t);
  }
  function rl() {
    return (He & 6) === 0 ? (Mi(0), !1) : !0;
  }
  function eu() {
    if (Ne !== null) {
      if (Be === 0)
        var e = Ne.return;
      else
        e = Ne, Cn = Ya = null, gc(e), ko = null, fi = 0, e = Ne;
      for (; e !== null; )
        s_(e.alternate, e), e = e.return;
      Ne = null;
    }
  }
  function Oo(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, lb(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), Bn = 0, eu(), Ie = e, Ne = a = Nn(e.current, null), Me = t, Be = 0, qt = null, la = !1, Ao = Fo(e, t), Pc = !1, Co = Xt = Ic = $a = sa = at = 0, Yt = Ai = null, Fc = !1, (t & 8) !== 0 && (t |= t & 32);
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r; ) {
        var c = 31 - qe(r), d = 1 << c;
        t |= e[c], r &= ~d;
      }
    return Zn = t, zr(), a;
  }
  function O_(e, t) {
    we = null, T.H = xi, t === xo || t === Dr ? (t = $m(), Be = 3) : t === oc ? (t = $m(), Be = 4) : Be = t === Oc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, qt = t, Ne === null && (at = 1, Ir(
      e,
      Jt(t, e.current)
    ));
  }
  function j_() {
    var e = Kt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? an === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === an : !1;
  }
  function R_() {
    var e = T.H;
    return T.H = xi, e === null ? xi : e;
  }
  function D_() {
    var e = T.A;
    return T.A = Hy, e;
  }
  function ll() {
    at = 4, la || (Me & 4194048) !== Me && Kt.current !== null || (Ao = !0), (sa & 134217727) === 0 && ($a & 134217727) === 0 || Ie === null || da(
      Ie,
      Me,
      Xt,
      !1
    );
  }
  function tu(e, t, a) {
    var r = He;
    He |= 2;
    var c = R_(), d = D_();
    (Ie !== e || Me !== t) && (il = null, Oo(e, t)), t = !1;
    var h = at;
    e: do
      try {
        if (Be !== 0 && Ne !== null) {
          var y = Ne, E = qt;
          switch (Be) {
            case 8:
              eu(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Kt.current === null && (t = !0);
              var D = Be;
              if (Be = 0, qt = null, jo(e, y, E, D), a && Ao) {
                h = 0;
                break e;
              }
              break;
            default:
              D = Be, Be = 0, qt = null, jo(e, y, E, D);
          }
        }
        Gy(), h = at;
        break;
      } catch (G) {
        O_(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Cn = Ya = null, He = r, T.H = c, T.A = d, Ne === null && (Ie = null, Me = 0, zr()), h;
  }
  function Gy() {
    for (; Ne !== null; ) L_(Ne);
  }
  function Ky(e, t) {
    var a = He;
    He |= 2;
    var r = R_(), c = D_();
    Ie !== e || Me !== t ? (il = null, ol = At() + 500, Oo(e, t)) : Ao = Fo(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Ne !== null) {
          t = Ne;
          var d = qt;
          t: switch (Be) {
            case 1:
              Be = 0, qt = null, jo(e, t, d, 1);
              break;
            case 2:
            case 9:
              if (qm(d)) {
                Be = 0, qt = null, U_(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Ie !== e || (Be = 7), Sn(e);
              }, d.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              qm(d) ? (Be = 0, qt = null, U_(t)) : (Be = 0, qt = null, jo(e, t, d, 7));
              break;
            case 5:
              var h = null;
              switch (Ne.tag) {
                case 26:
                  h = Ne.memoizedState;
                case 5:
                case 27:
                  var y = Ne;
                  if (h ? kp(h) : y.stateNode.complete) {
                    Be = 0, qt = null;
                    var E = y.sibling;
                    if (E !== null) Ne = E;
                    else {
                      var D = y.return;
                      D !== null ? (Ne = D, sl(D)) : Ne = null;
                    }
                    break t;
                  }
              }
              Be = 0, qt = null, jo(e, t, d, 5);
              break;
            case 6:
              Be = 0, qt = null, jo(e, t, d, 6);
              break;
            case 8:
              eu(), at = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        Vy();
        break;
      } catch (G) {
        O_(e, G);
      }
    while (!0);
    return Cn = Ya = null, T.H = r, T.A = c, He = a, Ne !== null ? 0 : (Ie = null, Me = 0, zr(), at);
  }
  function Vy() {
    for (; Ne !== null && !ds(); )
      L_(Ne);
  }
  function L_(e) {
    var t = r_(e.alternate, e, Zn);
    e.memoizedProps = e.pendingProps, t === null ? sl(e) : Ne = t;
  }
  function U_(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = e_(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = e_(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        gc(t);
      default:
        s_(a, t), t = Ne = Rm(t, Zn), t = r_(a, t, Zn);
    }
    e.memoizedProps = e.pendingProps, t === null ? sl(e) : Ne = t;
  }
  function jo(e, t, a, r) {
    Cn = Ya = null, gc(t), ko = null, fi = 0;
    var c = t.return;
    try {
      if (Oy(
        e,
        c,
        t,
        a,
        Me
      )) {
        at = 1, Ir(
          e,
          Jt(a, e.current)
        ), Ne = null;
        return;
      }
    } catch (d) {
      if (c !== null) throw Ne = c, d;
      at = 1, Ir(
        e,
        Jt(a, e.current)
      ), Ne = null;
      return;
    }
    t.flags & 32768 ? (je || r === 1 ? e = !0 : Ao || (Me & 536870912) !== 0 ? e = !1 : (la = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Kt.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Y_(t, e)) : sl(t);
  }
  function sl(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Y_(
          t,
          la
        );
        return;
      }
      e = t.return;
      var a = Dy(
        t.alternate,
        t,
        Zn
      );
      if (a !== null) {
        Ne = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ne = t;
        return;
      }
      Ne = t = e;
    } while (t !== null);
    at === 0 && (at = 5);
  }
  function Y_(e, t) {
    do {
      var a = Ly(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ne = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ne = e;
        return;
      }
      Ne = e = a;
    } while (e !== null);
    at = 6, Ne = null;
  }
  function H_(e, t, a, r, c, d, h, y, E) {
    e.cancelPendingCommit = null;
    do
      cl();
    while (vt !== 0);
    if ((He & 6) !== 0) throw Error(l(327));
    if (t !== null) {
      if (t === e.current) throw Error(l(177));
      if (d = t.lanes | t.childLanes, d |= Ks, Sv(
        e,
        a,
        d,
        h,
        y,
        E
      ), e === Ie && (Ne = Ie = null, Me = 0), Mo = t, ua = e, Bn = a, Qc = d, Wc = c, N_ = r, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Py(Ja, function() {
        return V_(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || r) {
        r = T.T, T.T = null, c = X.p, X.p = 2, h = He, He |= 4;
        try {
          Uy(e, t, a);
        } finally {
          He = h, X.p = c, T.T = r;
        }
      }
      vt = 1, Z_(), B_(), G_();
    }
  }
  function Z_() {
    if (vt === 1) {
      vt = 0;
      var e = ua, t = Mo, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = T.T, T.T = null;
        var r = X.p;
        X.p = 2;
        var c = He;
        He |= 4;
        try {
          b_(t, e);
          var d = fu, h = Em(e.containerInfo), y = d.focusedElem, E = d.selectionRange;
          if (h !== y && y && y.ownerDocument && wm(
            y.ownerDocument.documentElement,
            y
          )) {
            if (E !== null && Ys(y)) {
              var D = E.start, G = E.end;
              if (G === void 0 && (G = D), "selectionStart" in y)
                y.selectionStart = D, y.selectionEnd = Math.min(
                  G,
                  y.value.length
                );
              else {
                var I = y.ownerDocument || document, U = I && I.defaultView || window;
                if (U.getSelection) {
                  var Z = U.getSelection(), ce = y.textContent.length, xe = Math.min(E.start, ce), Pe = E.end === void 0 ? xe : Math.min(E.end, ce);
                  !Z.extend && xe > Pe && (h = Pe, Pe = xe, xe = h);
                  var O = Sm(
                    y,
                    xe
                  ), z = Sm(
                    y,
                    Pe
                  );
                  if (O && z && (Z.rangeCount !== 1 || Z.anchorNode !== O.node || Z.anchorOffset !== O.offset || Z.focusNode !== z.node || Z.focusOffset !== z.offset)) {
                    var R = I.createRange();
                    R.setStart(O.node, O.offset), Z.removeAllRanges(), xe > Pe ? (Z.addRange(R), Z.extend(z.node, z.offset)) : (R.setEnd(z.node, z.offset), Z.addRange(R));
                  }
                }
              }
            }
            for (I = [], Z = y; Z = Z.parentNode; )
              Z.nodeType === 1 && I.push({
                element: Z,
                left: Z.scrollLeft,
                top: Z.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < I.length; y++) {
              var q = I[y];
              q.element.scrollLeft = q.left, q.element.scrollTop = q.top;
            }
          }
          xl = !!mu, fu = mu = null;
        } finally {
          He = c, X.p = r, T.T = a;
        }
      }
      e.current = t, vt = 2;
    }
  }
  function B_() {
    if (vt === 2) {
      vt = 0;
      var e = ua, t = Mo, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = T.T, T.T = null;
        var r = X.p;
        X.p = 2;
        var c = He;
        He |= 4;
        try {
          p_(e, t.alternate, t);
        } finally {
          He = c, X.p = r, T.T = a;
        }
      }
      vt = 3;
    }
  }
  function G_() {
    if (vt === 4 || vt === 3) {
      vt = 0, ms();
      var e = ua, t = Mo, a = Bn, r = N_;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? vt = 5 : (vt = 0, Mo = ua = null, K_(e, e.pendingLanes));
      var c = e.pendingLanes;
      if (c === 0 && (ca = null), ys(a), t = t.stateNode, We && typeof We.onCommitFiberRoot == "function")
        try {
          We.onCommitFiberRoot(
            Pn,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        t = T.T, c = X.p, X.p = 2, T.T = null;
        try {
          for (var d = e.onRecoverableError, h = 0; h < r.length; h++) {
            var y = r[h];
            d(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          T.T = t, X.p = c;
        }
      }
      (Bn & 3) !== 0 && cl(), Sn(e), c = e.pendingLanes, (a & 261930) !== 0 && (c & 42) !== 0 ? e === Jc ? Ci++ : (Ci = 0, Jc = e) : Ci = 0, Mi(0);
    }
  }
  function K_(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, di(t)));
  }
  function cl() {
    return Z_(), B_(), G_(), V_();
  }
  function V_() {
    if (vt !== 5) return !1;
    var e = ua, t = Qc;
    Qc = 0;
    var a = ys(Bn), r = T.T, c = X.p;
    try {
      X.p = 32 > a ? 32 : a, T.T = null, a = Wc, Wc = null;
      var d = ua, h = Bn;
      if (vt = 0, Mo = ua = null, Bn = 0, (He & 6) !== 0) throw Error(l(331));
      var y = He;
      if (He |= 4, E_(d.current), k_(
        d,
        d.current,
        h,
        a
      ), He = y, Mi(0, !1), We && typeof We.onPostCommitFiberRoot == "function")
        try {
          We.onPostCommitFiberRoot(Pn, d);
        } catch {
        }
      return !0;
    } finally {
      X.p = c, T.T = r, K_(e, t);
    }
  }
  function q_(e, t, a) {
    t = Jt(a, t), t = Mc(e.stateNode, t, 2), e = aa(e, t, 2), e !== null && (Qo(e, 2), Sn(e));
  }
  function Ge(e, t, a) {
    if (e.tag === 3)
      q_(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          q_(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ca === null || !ca.has(r))) {
            e = Jt(a, e), a = Xf(2), r = aa(t, a, 2), r !== null && ($f(
              a,
              r,
              t,
              e
            ), Qo(r, 2), Sn(r));
            break;
          }
        }
        t = t.return;
      }
  }
  function nu(e, t, a) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Zy();
      var c = /* @__PURE__ */ new Set();
      r.set(t, c);
    } else
      c = r.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), r.set(t, c));
    c.has(a) || (Pc = !0, c.add(a), e = qy.bind(null, e, t, a), t.then(e, e));
  }
  function qy(e, t, a) {
    var r = e.pingCache;
    r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ie === e && (Me & a) === a && (at === 4 || at === 3 && (Me & 62914560) === Me && 300 > At() - al ? (He & 2) === 0 && Oo(e, 0) : Ic |= a, Co === Me && (Co = 0)), Sn(e);
  }
  function X_(e, t) {
    t === 0 && (t = Hd()), e = Da(e, t), e !== null && (Qo(e, t), Sn(e));
  }
  function Xy(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), X_(e, a);
  }
  function $y(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var r = e.stateNode, c = e.memoizedState;
        c !== null && (a = c.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      case 22:
        r = e.stateNode._retryCache;
        break;
      default:
        throw Error(l(314));
    }
    r !== null && r.delete(t), X_(e, a);
  }
  function Py(e, t) {
    return Na(e, t);
  }
  var ul = null, Ro = null, au = !1, dl = !1, ou = !1, ma = 0;
  function Sn(e) {
    e !== Ro && e.next === null && (Ro === null ? ul = Ro = e : Ro = Ro.next = e), dl = !0, au || (au = !0, Fy());
  }
  function Mi(e, t) {
    if (!ou && dl) {
      ou = !0;
      do
        for (var a = !1, r = ul; r !== null; ) {
          if (e !== 0) {
            var c = r.pendingLanes;
            if (c === 0) var d = 0;
            else {
              var h = r.suspendedLanes, y = r.pingedLanes;
              d = (1 << 31 - qe(42 | e) + 1) - 1, d &= c & ~(h & ~y), d = d & 201326741 ? d & 201326741 | 1 : d ? d | 2 : 0;
            }
            d !== 0 && (a = !0, F_(r, d));
          } else
            d = Me, d = pr(
              r,
              r === Ie ? d : 0,
              r.cancelPendingCommit !== null || r.timeoutHandle !== -1
            ), (d & 3) === 0 || Fo(r, d) || (a = !0, F_(r, d));
          r = r.next;
        }
      while (a);
      ou = !1;
    }
  }
  function Iy() {
    $_();
  }
  function $_() {
    dl = au = !1;
    var e = 0;
    ma !== 0 && rb() && (e = ma);
    for (var t = At(), a = null, r = ul; r !== null; ) {
      var c = r.next, d = P_(r, t);
      d === 0 ? (r.next = null, a === null ? ul = c : a.next = c, c === null && (Ro = a)) : (a = r, (e !== 0 || (d & 3) !== 0) && (dl = !0)), r = c;
    }
    vt !== 0 && vt !== 5 || Mi(e), ma !== 0 && (ma = 0);
  }
  function P_(e, t) {
    for (var a = e.suspendedLanes, r = e.pingedLanes, c = e.expirationTimes, d = e.pendingLanes & -62914561; 0 < d; ) {
      var h = 31 - qe(d), y = 1 << h, E = c[h];
      E === -1 ? ((y & a) === 0 || (y & r) !== 0) && (c[h] = kv(y, t)) : E <= t && (e.expiredLanes |= y), d &= ~y;
    }
    if (t = Ie, a = Me, a = pr(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r = e.callbackNode, a === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return r !== null && r !== null && Io(r), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Fo(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (r !== null && Io(r), ys(a)) {
        case 2:
        case 8:
          a = sr;
          break;
        case 32:
          a = Ja;
          break;
        case 268435456:
          a = cr;
          break;
        default:
          a = Ja;
      }
      return r = I_.bind(null, e), a = Na(a, r), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return r !== null && r !== null && Io(r), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function I_(e, t) {
    if (vt !== 0 && vt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (cl() && e.callbackNode !== a)
      return null;
    var r = Me;
    return r = pr(
      e,
      e === Ie ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r === 0 ? null : (C_(e, r, t), P_(e, At()), e.callbackNode != null && e.callbackNode === a ? I_.bind(null, e) : null);
  }
  function F_(e, t) {
    if (cl()) return null;
    C_(e, t, !0);
  }
  function Fy() {
    sb(function() {
      (He & 6) !== 0 ? Na(
        lr,
        Iy
      ) : $_();
    });
  }
  function iu() {
    if (ma === 0) {
      var e = yo;
      e === 0 && (e = mr, mr <<= 1, (mr & 261888) === 0 && (mr = 256)), ma = e;
    }
    return ma;
  }
  function Q_(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : yr("" + e);
  }
  function W_(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Qy(e, t, a, r, c) {
    if (t === "submit" && a && a.stateNode === c) {
      var d = Q_(
        (c[jt] || null).action
      ), h = r.submitter;
      h && (t = (t = h[jt] || null) ? Q_(t.formAction) : h.getAttribute("formAction"), t !== null && (d = t, h = null));
      var y = new Sr(
        "action",
        "action",
        null,
        r,
        c
      );
      e.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (r.defaultPrevented) {
                if (ma !== 0) {
                  var E = h ? W_(c, h) : new FormData(c);
                  Ec(
                    a,
                    {
                      pending: !0,
                      data: E,
                      method: c.method,
                      action: d
                    },
                    null,
                    E
                  );
                }
              } else
                typeof d == "function" && (y.preventDefault(), E = h ? W_(c, h) : new FormData(c), Ec(
                  a,
                  {
                    pending: !0,
                    data: E,
                    method: c.method,
                    action: d
                  },
                  d,
                  E
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var ru = 0; ru < Gs.length; ru++) {
    var lu = Gs[ru], Wy = lu.toLowerCase(), Jy = lu[0].toUpperCase() + lu.slice(1);
    _n(
      Wy,
      "on" + Jy
    );
  }
  _n(Nm, "onAnimationEnd"), _n(Am, "onAnimationIteration"), _n(Cm, "onAnimationStart"), _n("dblclick", "onDoubleClick"), _n("focusin", "onFocus"), _n("focusout", "onBlur"), _n(py, "onTransitionRun"), _n(gy, "onTransitionStart"), _n(hy, "onTransitionCancel"), _n(Mm, "onTransitionEnd"), oo("onMouseEnter", ["mouseout", "mouseover"]), oo("onMouseLeave", ["mouseout", "mouseover"]), oo("onPointerEnter", ["pointerout", "pointerover"]), oo("onPointerLeave", ["pointerout", "pointerover"]), Ma(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ma(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ma("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ma(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ma(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ma(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Oi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), eb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oi)
  );
  function J_(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var r = e[a], c = r.event;
      r = r.listeners;
      e: {
        var d = void 0;
        if (t)
          for (var h = r.length - 1; 0 <= h; h--) {
            var y = r[h], E = y.instance, D = y.currentTarget;
            if (y = y.listener, E !== d && c.isPropagationStopped())
              break e;
            d = y, c.currentTarget = D;
            try {
              d(c);
            } catch (G) {
              Tr(G);
            }
            c.currentTarget = null, d = E;
          }
        else
          for (h = 0; h < r.length; h++) {
            if (y = r[h], E = y.instance, D = y.currentTarget, y = y.listener, E !== d && c.isPropagationStopped())
              break e;
            d = y, c.currentTarget = D;
            try {
              d(c);
            } catch (G) {
              Tr(G);
            }
            c.currentTarget = null, d = E;
          }
      }
    }
  }
  function Ae(e, t) {
    var a = t[bs];
    a === void 0 && (a = t[bs] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    a.has(r) || (ep(t, e, 2, !1), a.add(r));
  }
  function su(e, t, a) {
    var r = 0;
    t && (r |= 4), ep(
      a,
      e,
      r,
      t
    );
  }
  var ml = "_reactListening" + Math.random().toString(36).slice(2);
  function cu(e) {
    if (!e[ml]) {
      e[ml] = !0, Xd.forEach(function(a) {
        a !== "selectionchange" && (eb.has(a) || su(a, !1, e), su(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ml] || (t[ml] = !0, su("selectionchange", !1, t));
    }
  }
  function ep(e, t, a, r) {
    switch (Ap(t)) {
      case 2:
        var c = Nb;
        break;
      case 8:
        c = Ab;
        break;
      default:
        c = wu;
    }
    a = c.bind(
      null,
      t,
      a,
      e
    ), c = void 0, !As || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), r ? c !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, a, !0) : c !== void 0 ? e.addEventListener(t, a, {
      passive: c
    }) : e.addEventListener(t, a, !1);
  }
  function uu(e, t, a, r, c) {
    var d = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (; ; ) {
        if (r === null) return;
        var h = r.tag;
        if (h === 3 || h === 4) {
          var y = r.stateNode.containerInfo;
          if (y === c) break;
          if (h === 4)
            for (h = r.return; h !== null; ) {
              var E = h.tag;
              if ((E === 3 || E === 4) && h.stateNode.containerInfo === c)
                return;
              h = h.return;
            }
          for (; y !== null; ) {
            if (h = to(y), h === null) return;
            if (E = h.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              r = d = h;
              continue e;
            }
            y = y.parentNode;
          }
        }
        r = r.return;
      }
    om(function() {
      var D = d, G = zs(a), I = [];
      e: {
        var U = Om.get(e);
        if (U !== void 0) {
          var Z = Sr, ce = e;
          switch (e) {
            case "keypress":
              if (xr(a) === 0) break e;
            case "keydown":
            case "keyup":
              Z = $v;
              break;
            case "focusin":
              ce = "focus", Z = js;
              break;
            case "focusout":
              ce = "blur", Z = js;
              break;
            case "beforeblur":
            case "afterblur":
              Z = js;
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
              Z = lm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Z = Dv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Z = Fv;
              break;
            case Nm:
            case Am:
            case Cm:
              Z = Yv;
              break;
            case Mm:
              Z = Wv;
              break;
            case "scroll":
            case "scrollend":
              Z = jv;
              break;
            case "wheel":
              Z = ey;
              break;
            case "copy":
            case "cut":
            case "paste":
              Z = Zv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Z = cm;
              break;
            case "toggle":
            case "beforetoggle":
              Z = ny;
          }
          var xe = (t & 4) !== 0, Pe = !xe && (e === "scroll" || e === "scrollend"), O = xe ? U !== null ? U + "Capture" : null : U;
          xe = [];
          for (var z = D, R; z !== null; ) {
            var q = z;
            if (R = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || R === null || O === null || (q = ei(z, O), q != null && xe.push(
              ji(z, q, R)
            )), Pe) break;
            z = z.return;
          }
          0 < xe.length && (U = new Z(
            U,
            ce,
            null,
            a,
            G
          ), I.push({ event: U, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (U = e === "mouseover" || e === "pointerover", Z = e === "mouseout" || e === "pointerout", U && a !== Ts && (ce = a.relatedTarget || a.fromElement) && (to(ce) || ce[eo]))
            break e;
          if ((Z || U) && (U = G.window === G ? G : (U = G.ownerDocument) ? U.defaultView || U.parentWindow : window, Z ? (ce = a.relatedTarget || a.toElement, Z = D, ce = ce ? to(ce) : null, ce !== null && (Pe = u(ce), xe = ce.tag, ce !== Pe || xe !== 5 && xe !== 27 && xe !== 6) && (ce = null)) : (Z = null, ce = D), Z !== ce)) {
            if (xe = lm, q = "onMouseLeave", O = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (xe = cm, q = "onPointerLeave", O = "onPointerEnter", z = "pointer"), Pe = Z == null ? U : Jo(Z), R = ce == null ? U : Jo(ce), U = new xe(
              q,
              z + "leave",
              Z,
              a,
              G
            ), U.target = Pe, U.relatedTarget = R, q = null, to(G) === D && (xe = new xe(
              O,
              z + "enter",
              ce,
              a,
              G
            ), xe.target = R, xe.relatedTarget = Pe, q = xe), Pe = q, Z && ce)
              t: {
                for (xe = tb, O = Z, z = ce, R = 0, q = O; q; q = xe(q))
                  R++;
                q = 0;
                for (var pe = z; pe; pe = xe(pe))
                  q++;
                for (; 0 < R - q; )
                  O = xe(O), R--;
                for (; 0 < q - R; )
                  z = xe(z), q--;
                for (; R--; ) {
                  if (O === z || z !== null && O === z.alternate) {
                    xe = O;
                    break t;
                  }
                  O = xe(O), z = xe(z);
                }
                xe = null;
              }
            else xe = null;
            Z !== null && tp(
              I,
              U,
              Z,
              xe,
              !1
            ), ce !== null && Pe !== null && tp(
              I,
              Pe,
              ce,
              xe,
              !0
            );
          }
        }
        e: {
          if (U = D ? Jo(D) : window, Z = U.nodeName && U.nodeName.toLowerCase(), Z === "select" || Z === "input" && U.type === "file")
            var Le = hm;
          else if (pm(U))
            if (vm)
              Le = my;
            else {
              Le = uy;
              var de = cy;
            }
          else
            Z = U.nodeName, !Z || Z.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? D && Es(D.elementType) && (Le = hm) : Le = dy;
          if (Le && (Le = Le(e, D))) {
            gm(
              I,
              Le,
              a,
              G
            );
            break e;
          }
          de && de(e, U, D), e === "focusout" && D && U.type === "number" && D.memoizedProps.value != null && ws(U, "number", U.value);
        }
        switch (de = D ? Jo(D) : window, e) {
          case "focusin":
            (pm(de) || de.contentEditable === "true") && (uo = de, Hs = D, si = null);
            break;
          case "focusout":
            si = Hs = uo = null;
            break;
          case "mousedown":
            Zs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Zs = !1, Tm(I, a, G);
            break;
          case "selectionchange":
            if (_y) break;
          case "keydown":
          case "keyup":
            Tm(I, a, G);
        }
        var Te;
        if (Ds)
          e: {
            switch (e) {
              case "compositionstart":
                var Oe = "onCompositionStart";
                break e;
              case "compositionend":
                Oe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Oe = "onCompositionUpdate";
                break e;
            }
            Oe = void 0;
          }
        else
          co ? fm(e, a) && (Oe = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (um && a.locale !== "ko" && (co || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && co && (Te = im()) : (Fn = G, Cs = "value" in Fn ? Fn.value : Fn.textContent, co = !0)), de = fl(D, Oe), 0 < de.length && (Oe = new sm(
          Oe,
          e,
          null,
          a,
          G
        ), I.push({ event: Oe, listeners: de }), Te ? Oe.data = Te : (Te = _m(a), Te !== null && (Oe.data = Te)))), (Te = oy ? iy(e, a) : ry(e, a)) && (Oe = fl(D, "onBeforeInput"), 0 < Oe.length && (de = new sm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          G
        ), I.push({
          event: de,
          listeners: Oe
        }), de.data = Te)), Qy(
          I,
          e,
          D,
          a,
          G
        );
      }
      J_(I, t);
    });
  }
  function ji(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function fl(e, t) {
    for (var a = t + "Capture", r = []; e !== null; ) {
      var c = e, d = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || d === null || (c = ei(e, a), c != null && r.unshift(
        ji(e, c, d)
      ), c = ei(e, t), c != null && r.push(
        ji(e, c, d)
      )), e.tag === 3) return r;
      e = e.return;
    }
    return [];
  }
  function tb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function tp(e, t, a, r, c) {
    for (var d = t._reactName, h = []; a !== null && a !== r; ) {
      var y = a, E = y.alternate, D = y.stateNode;
      if (y = y.tag, E !== null && E === r) break;
      y !== 5 && y !== 26 && y !== 27 || D === null || (E = D, c ? (D = ei(a, d), D != null && h.unshift(
        ji(a, D, E)
      )) : c || (D = ei(a, d), D != null && h.push(
        ji(a, D, E)
      ))), a = a.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var nb = /\r\n?/g, ab = /\u0000|\uFFFD/g;
  function np(e) {
    return (typeof e == "string" ? e : "" + e).replace(nb, `
`).replace(ab, "");
  }
  function ap(e, t) {
    return t = np(t), np(e) === t;
  }
  function $e(e, t, a, r, c, d) {
    switch (a) {
      case "children":
        typeof r == "string" ? t === "body" || t === "textarea" && r === "" || ro(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && ro(e, "" + r);
        break;
      case "className":
        hr(e, "class", r);
        break;
      case "tabIndex":
        hr(e, "tabindex", r);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        hr(e, a, r);
        break;
      case "style":
        nm(e, r, d);
        break;
      case "data":
        if (t !== "object") {
          hr(e, "data", r);
          break;
        }
      case "src":
      case "href":
        if (r === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = yr("" + r), e.setAttribute(a, r);
        break;
      case "action":
      case "formAction":
        if (typeof r == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof d == "function" && (a === "formAction" ? (t !== "input" && $e(e, t, "name", c.name, c, null), $e(
            e,
            t,
            "formEncType",
            c.formEncType,
            c,
            null
          ), $e(
            e,
            t,
            "formMethod",
            c.formMethod,
            c,
            null
          ), $e(
            e,
            t,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : ($e(e, t, "encType", c.encType, c, null), $e(e, t, "method", c.method, c, null), $e(e, t, "target", c.target, c, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = yr("" + r), e.setAttribute(a, r);
        break;
      case "onClick":
        r != null && (e.onclick = Tn);
        break;
      case "onScroll":
        r != null && Ae("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ae("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(l(61));
          if (a = r.__html, a != null) {
            if (c.children != null) throw Error(l(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "muted":
        e.muted = r && typeof r != "function" && typeof r != "symbol";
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
        if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = yr("" + r), e.setAttributeNS(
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
        r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, "" + r) : e.removeAttribute(a);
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
        r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        r === !0 ? e.setAttribute(a, "") : r !== !1 && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, r) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(a, r) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(a) : e.setAttribute(a, r);
        break;
      case "popover":
        Ae("beforetoggle", e), Ae("toggle", e), gr(e, "popover", r);
        break;
      case "xlinkActuate":
        En(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          r
        );
        break;
      case "xlinkArcrole":
        En(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          r
        );
        break;
      case "xlinkRole":
        En(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          r
        );
        break;
      case "xlinkShow":
        En(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          r
        );
        break;
      case "xlinkTitle":
        En(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          r
        );
        break;
      case "xlinkType":
        En(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          r
        );
        break;
      case "xmlBase":
        En(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          r
        );
        break;
      case "xmlLang":
        En(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          r
        );
        break;
      case "xmlSpace":
        En(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          r
        );
        break;
      case "is":
        gr(e, "is", r);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Mv.get(a) || a, gr(e, a, r));
    }
  }
  function du(e, t, a, r, c, d) {
    switch (a) {
      case "style":
        nm(e, r, d);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(l(61));
          if (a = r.__html, a != null) {
            if (c.children != null) throw Error(l(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof r == "string" ? ro(e, r) : (typeof r == "number" || typeof r == "bigint") && ro(e, "" + r);
        break;
      case "onScroll":
        r != null && Ae("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ae("scrollend", e);
        break;
      case "onClick":
        r != null && (e.onclick = Tn);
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
        if (!$d.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (c = a.endsWith("Capture"), t = a.slice(2, c ? a.length - 7 : void 0), d = e[jt] || null, d = d != null ? d[a] : null, typeof d == "function" && e.removeEventListener(t, d, c), typeof r == "function")) {
              typeof d != "function" && d !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, r, c);
              break e;
            }
            a in e ? e[a] = r : r === !0 ? e.setAttribute(a, "") : gr(e, a, r);
          }
    }
  }
  function Tt(e, t, a) {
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
        var r = !1, c = !1, d;
        for (d in a)
          if (a.hasOwnProperty(d)) {
            var h = a[d];
            if (h != null)
              switch (d) {
                case "src":
                  r = !0;
                  break;
                case "srcSet":
                  c = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(l(137, t));
                default:
                  $e(e, t, d, h, a, null);
              }
          }
        c && $e(e, t, "srcSet", a.srcSet, a, null), r && $e(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ae("invalid", e);
        var y = d = h = c = null, E = null, D = null;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var G = a[r];
            if (G != null)
              switch (r) {
                case "name":
                  c = G;
                  break;
                case "type":
                  h = G;
                  break;
                case "checked":
                  E = G;
                  break;
                case "defaultChecked":
                  D = G;
                  break;
                case "value":
                  d = G;
                  break;
                case "defaultValue":
                  y = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(l(137, t));
                  break;
                default:
                  $e(e, t, r, G, a, null);
              }
          }
        Wd(
          e,
          d,
          y,
          E,
          D,
          h,
          c,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), r = h = d = null;
        for (c in a)
          if (a.hasOwnProperty(c) && (y = a[c], y != null))
            switch (c) {
              case "value":
                d = y;
                break;
              case "defaultValue":
                h = y;
                break;
              case "multiple":
                r = y;
              default:
                $e(e, t, c, y, a, null);
            }
        t = d, a = h, e.multiple = !!r, t != null ? io(e, !!r, t, !1) : a != null && io(e, !!r, a, !0);
        return;
      case "textarea":
        Ae("invalid", e), d = c = r = null;
        for (h in a)
          if (a.hasOwnProperty(h) && (y = a[h], y != null))
            switch (h) {
              case "value":
                r = y;
                break;
              case "defaultValue":
                c = y;
                break;
              case "children":
                d = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(l(91));
                break;
              default:
                $e(e, t, h, y, a, null);
            }
        em(e, r, c, d);
        return;
      case "option":
        for (E in a)
          a.hasOwnProperty(E) && (r = a[E], r != null) && (E === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $e(e, t, E, r, a, null));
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
        for (r = 0; r < Oi.length; r++)
          Ae(Oi[r], e);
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
        for (D in a)
          if (a.hasOwnProperty(D) && (r = a[D], r != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, t));
              default:
                $e(e, t, D, r, a, null);
            }
        return;
      default:
        if (Es(t)) {
          for (G in a)
            a.hasOwnProperty(G) && (r = a[G], r !== void 0 && du(
              e,
              t,
              G,
              r,
              a,
              void 0
            ));
          return;
        }
    }
    for (y in a)
      a.hasOwnProperty(y) && (r = a[y], r != null && $e(e, t, y, r, a, null));
  }
  function ob(e, t, a, r) {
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
        var c = null, d = null, h = null, y = null, E = null, D = null, G = null;
        for (Z in a) {
          var I = a[Z];
          if (a.hasOwnProperty(Z) && I != null)
            switch (Z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = I;
              default:
                r.hasOwnProperty(Z) || $e(e, t, Z, null, r, I);
            }
        }
        for (var U in r) {
          var Z = r[U];
          if (I = a[U], r.hasOwnProperty(U) && (Z != null || I != null))
            switch (U) {
              case "type":
                d = Z;
                break;
              case "name":
                c = Z;
                break;
              case "checked":
                D = Z;
                break;
              case "defaultChecked":
                G = Z;
                break;
              case "value":
                h = Z;
                break;
              case "defaultValue":
                y = Z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Z != null)
                  throw Error(l(137, t));
                break;
              default:
                Z !== I && $e(
                  e,
                  t,
                  U,
                  Z,
                  r,
                  I
                );
            }
        }
        Ss(
          e,
          h,
          y,
          E,
          D,
          G,
          d,
          c
        );
        return;
      case "select":
        Z = h = y = U = null;
        for (d in a)
          if (E = a[d], a.hasOwnProperty(d) && E != null)
            switch (d) {
              case "value":
                break;
              case "multiple":
                Z = E;
              default:
                r.hasOwnProperty(d) || $e(
                  e,
                  t,
                  d,
                  null,
                  r,
                  E
                );
            }
        for (c in r)
          if (d = r[c], E = a[c], r.hasOwnProperty(c) && (d != null || E != null))
            switch (c) {
              case "value":
                U = d;
                break;
              case "defaultValue":
                y = d;
                break;
              case "multiple":
                h = d;
              default:
                d !== E && $e(
                  e,
                  t,
                  c,
                  d,
                  r,
                  E
                );
            }
        t = y, a = h, r = Z, U != null ? io(e, !!a, U, !1) : !!r != !!a && (t != null ? io(e, !!a, t, !0) : io(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        Z = U = null;
        for (y in a)
          if (c = a[y], a.hasOwnProperty(y) && c != null && !r.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                $e(e, t, y, null, r, c);
            }
        for (h in r)
          if (c = r[h], d = a[h], r.hasOwnProperty(h) && (c != null || d != null))
            switch (h) {
              case "value":
                U = c;
                break;
              case "defaultValue":
                Z = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(l(91));
                break;
              default:
                c !== d && $e(e, t, h, c, r, d);
            }
        Jd(e, U, Z);
        return;
      case "option":
        for (var ce in a)
          U = a[ce], a.hasOwnProperty(ce) && U != null && !r.hasOwnProperty(ce) && (ce === "selected" ? e.selected = !1 : $e(
            e,
            t,
            ce,
            null,
            r,
            U
          ));
        for (E in r)
          U = r[E], Z = a[E], r.hasOwnProperty(E) && U !== Z && (U != null || Z != null) && (E === "selected" ? e.selected = U && typeof U != "function" && typeof U != "symbol" : $e(
            e,
            t,
            E,
            U,
            r,
            Z
          ));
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
        for (var xe in a)
          U = a[xe], a.hasOwnProperty(xe) && U != null && !r.hasOwnProperty(xe) && $e(e, t, xe, null, r, U);
        for (D in r)
          if (U = r[D], Z = a[D], r.hasOwnProperty(D) && U !== Z && (U != null || Z != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(l(137, t));
                break;
              default:
                $e(
                  e,
                  t,
                  D,
                  U,
                  r,
                  Z
                );
            }
        return;
      default:
        if (Es(t)) {
          for (var Pe in a)
            U = a[Pe], a.hasOwnProperty(Pe) && U !== void 0 && !r.hasOwnProperty(Pe) && du(
              e,
              t,
              Pe,
              void 0,
              r,
              U
            );
          for (G in r)
            U = r[G], Z = a[G], !r.hasOwnProperty(G) || U === Z || U === void 0 && Z === void 0 || du(
              e,
              t,
              G,
              U,
              r,
              Z
            );
          return;
        }
    }
    for (var O in a)
      U = a[O], a.hasOwnProperty(O) && U != null && !r.hasOwnProperty(O) && $e(e, t, O, null, r, U);
    for (I in r)
      U = r[I], Z = a[I], !r.hasOwnProperty(I) || U === Z || U == null && Z == null || $e(e, t, I, U, r, Z);
  }
  function op(e) {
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
  function ib() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), r = 0; r < a.length; r++) {
        var c = a[r], d = c.transferSize, h = c.initiatorType, y = c.duration;
        if (d && y && op(h)) {
          for (h = 0, y = c.responseEnd, r += 1; r < a.length; r++) {
            var E = a[r], D = E.startTime;
            if (D > y) break;
            var G = E.transferSize, I = E.initiatorType;
            G && op(I) && (E = E.responseEnd, h += G * (E < y ? 1 : (y - D) / (E - D)));
          }
          if (--r, t += 8 * (d + h) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var mu = null, fu = null;
  function _l(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ip(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function rp(e, t) {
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
  function _u(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var pu = null;
  function rb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === pu ? !1 : (pu = e, !0) : (pu = null, !1);
  }
  var lp = typeof setTimeout == "function" ? setTimeout : void 0, lb = typeof clearTimeout == "function" ? clearTimeout : void 0, sp = typeof Promise == "function" ? Promise : void 0, sb = typeof queueMicrotask == "function" ? queueMicrotask : typeof sp < "u" ? function(e) {
    return sp.resolve(null).then(e).catch(cb);
  } : lp;
  function cb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function fa(e) {
    return e === "head";
  }
  function cp(e, t) {
    var a = t, r = 0;
    do {
      var c = a.nextSibling;
      if (e.removeChild(a), c && c.nodeType === 8)
        if (a = c.data, a === "/$" || a === "/&") {
          if (r === 0) {
            e.removeChild(c), Yo(t);
            return;
          }
          r--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          r++;
        else if (a === "html")
          Ri(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, Ri(a);
          for (var d = a.firstChild; d; ) {
            var h = d.nextSibling, y = d.nodeName;
            d[Wo] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && d.rel.toLowerCase() === "stylesheet" || a.removeChild(d), d = h;
          }
        } else
          a === "body" && Ri(e.ownerDocument.body);
      a = c;
    } while (a);
    Yo(t);
  }
  function up(e, t) {
    var a = e;
    e = 0;
    do {
      var r = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), r && r.nodeType === 8)
        if (a = r.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = r;
    } while (a);
  }
  function gu(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          gu(a), xs(a);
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
  function ub(e, t, a, r) {
    for (; e.nodeType === 1; ) {
      var c = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (r) {
        if (!e[Wo])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (d = e.getAttribute("rel"), d === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (d !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (d = e.getAttribute("src"), (d !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && d && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var d = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === d)
          return e;
      } else return e;
      if (e = on(e.nextSibling), e === null) break;
    }
    return null;
  }
  function db(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = on(e.nextSibling), e === null)) return null;
    return e;
  }
  function dp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = on(e.nextSibling), e === null)) return null;
    return e;
  }
  function hu(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function vu(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function mb(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var r = function() {
        t(), a.removeEventListener("DOMContentLoaded", r);
      };
      a.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
    }
  }
  function on(e) {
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
  var yu = null;
  function mp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return on(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function fp(e) {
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
  function _p(e, t, a) {
    switch (t = _l(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(l(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(l(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(l(454));
        return e;
      default:
        throw Error(l(451));
    }
  }
  function Ri(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    xs(e);
  }
  var rn = /* @__PURE__ */ new Map(), pp = /* @__PURE__ */ new Set();
  function pl(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Gn = X.d;
  X.d = {
    f: fb,
    r: _b,
    D: pb,
    C: gb,
    L: hb,
    m: vb,
    X: bb,
    S: yb,
    M: xb
  };
  function fb() {
    var e = Gn.f(), t = rl();
    return e || t;
  }
  function _b(e) {
    var t = no(e);
    t !== null && t.tag === 5 && t.type === "form" ? Of(t) : Gn.r(e);
  }
  var Do = typeof document > "u" ? null : document;
  function gp(e, t, a) {
    var r = Do;
    if (r && typeof t == "string" && t) {
      var c = Qt(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof a == "string" && (c += '[crossorigin="' + a + '"]'), pp.has(c) || (pp.add(c), e = { rel: e, crossOrigin: a, href: t }, r.querySelector(c) === null && (t = r.createElement("link"), Tt(t, "link", e), bt(t), r.head.appendChild(t)));
    }
  }
  function pb(e) {
    Gn.D(e), gp("dns-prefetch", e, null);
  }
  function gb(e, t) {
    Gn.C(e, t), gp("preconnect", e, t);
  }
  function hb(e, t, a) {
    Gn.L(e, t, a);
    var r = Do;
    if (r && e && t) {
      var c = 'link[rel="preload"][as="' + Qt(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (c += '[imagesrcset="' + Qt(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (c += '[imagesizes="' + Qt(
        a.imageSizes
      ) + '"]')) : c += '[href="' + Qt(e) + '"]';
      var d = c;
      switch (t) {
        case "style":
          d = Lo(e);
          break;
        case "script":
          d = Uo(e);
      }
      rn.has(d) || (e = b(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), rn.set(d, e), r.querySelector(c) !== null || t === "style" && r.querySelector(Di(d)) || t === "script" && r.querySelector(Li(d)) || (t = r.createElement("link"), Tt(t, "link", e), bt(t), r.head.appendChild(t)));
    }
  }
  function vb(e, t) {
    Gn.m(e, t);
    var a = Do;
    if (a && e) {
      var r = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + Qt(r) + '"][href="' + Qt(e) + '"]', d = c;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          d = Uo(e);
      }
      if (!rn.has(d) && (e = b({ rel: "modulepreload", href: e }, t), rn.set(d, e), a.querySelector(c) === null)) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Li(d)))
              return;
        }
        r = a.createElement("link"), Tt(r, "link", e), bt(r), a.head.appendChild(r);
      }
    }
  }
  function yb(e, t, a) {
    Gn.S(e, t, a);
    var r = Do;
    if (r && e) {
      var c = ao(r).hoistableStyles, d = Lo(e);
      t = t || "default";
      var h = c.get(d);
      if (!h) {
        var y = { loading: 0, preload: null };
        if (h = r.querySelector(
          Di(d)
        ))
          y.loading = 5;
        else {
          e = b(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = rn.get(d)) && bu(e, a);
          var E = h = r.createElement("link");
          bt(E), Tt(E, "link", e), E._p = new Promise(function(D, G) {
            E.onload = D, E.onerror = G;
          }), E.addEventListener("load", function() {
            y.loading |= 1;
          }), E.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, gl(h, t, r);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: y
        }, c.set(d, h);
      }
    }
  }
  function bb(e, t) {
    Gn.X(e, t);
    var a = Do;
    if (a && e) {
      var r = ao(a).hoistableScripts, c = Uo(e), d = r.get(c);
      d || (d = a.querySelector(Li(c)), d || (e = b({ src: e, async: !0 }, t), (t = rn.get(c)) && xu(e, t), d = a.createElement("script"), bt(d), Tt(d, "link", e), a.head.appendChild(d)), d = {
        type: "script",
        instance: d,
        count: 1,
        state: null
      }, r.set(c, d));
    }
  }
  function xb(e, t) {
    Gn.M(e, t);
    var a = Do;
    if (a && e) {
      var r = ao(a).hoistableScripts, c = Uo(e), d = r.get(c);
      d || (d = a.querySelector(Li(c)), d || (e = b({ src: e, async: !0, type: "module" }, t), (t = rn.get(c)) && xu(e, t), d = a.createElement("script"), bt(d), Tt(d, "link", e), a.head.appendChild(d)), d = {
        type: "script",
        instance: d,
        count: 1,
        state: null
      }, r.set(c, d));
    }
  }
  function hp(e, t, a, r) {
    var c = (c = ye.current) ? pl(c) : null;
    if (!c) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Lo(a.href), a = ao(
          c
        ).hoistableStyles, r = a.get(t), r || (r = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Lo(a.href);
          var d = ao(
            c
          ).hoistableStyles, h = d.get(e);
          if (h || (c = c.ownerDocument || c, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, d.set(e, h), (d = c.querySelector(
            Di(e)
          )) && !d._p && (h.instance = d, h.state.loading = 5), rn.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, rn.set(e, a), d || kb(
            c,
            e,
            a,
            h.state
          ))), t && r === null)
            throw Error(l(528, ""));
          return h;
        }
        if (t && r !== null)
          throw Error(l(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Uo(a), a = ao(
          c
        ).hoistableScripts, r = a.get(t), r || (r = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(l(444, e));
    }
  }
  function Lo(e) {
    return 'href="' + Qt(e) + '"';
  }
  function Di(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function vp(e) {
    return b({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function kb(e, t, a, r) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
      return r.loading |= 1;
    }), t.addEventListener("error", function() {
      return r.loading |= 2;
    }), Tt(t, "link", a), bt(t), e.head.appendChild(t));
  }
  function Uo(e) {
    return '[src="' + Qt(e) + '"]';
  }
  function Li(e) {
    return "script[async]" + e;
  }
  function yp(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var r = e.querySelector(
            'style[data-href~="' + Qt(a.href) + '"]'
          );
          if (r)
            return t.instance = r, bt(r), r;
          var c = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return r = (e.ownerDocument || e).createElement(
            "style"
          ), bt(r), Tt(r, "style", c), gl(r, a.precedence, e), t.instance = r;
        case "stylesheet":
          c = Lo(a.href);
          var d = e.querySelector(
            Di(c)
          );
          if (d)
            return t.state.loading |= 4, t.instance = d, bt(d), d;
          r = vp(a), (c = rn.get(c)) && bu(r, c), d = (e.ownerDocument || e).createElement("link"), bt(d);
          var h = d;
          return h._p = new Promise(function(y, E) {
            h.onload = y, h.onerror = E;
          }), Tt(d, "link", r), t.state.loading |= 4, gl(d, a.precedence, e), t.instance = d;
        case "script":
          return d = Uo(a.src), (c = e.querySelector(
            Li(d)
          )) ? (t.instance = c, bt(c), c) : (r = a, (c = rn.get(d)) && (r = b({}, a), xu(r, c)), e = e.ownerDocument || e, c = e.createElement("script"), bt(c), Tt(c, "link", r), e.head.appendChild(c), t.instance = c);
        case "void":
          return null;
        default:
          throw Error(l(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (r = t.instance, t.state.loading |= 4, gl(r, a.precedence, e));
    return t.instance;
  }
  function gl(e, t, a) {
    for (var r = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = r.length ? r[r.length - 1] : null, d = c, h = 0; h < r.length; h++) {
      var y = r[h];
      if (y.dataset.precedence === t) d = y;
      else if (d !== c) break;
    }
    d ? d.parentNode.insertBefore(e, d.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function bu(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function xu(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var hl = null;
  function bp(e, t, a) {
    if (hl === null) {
      var r = /* @__PURE__ */ new Map(), c = hl = /* @__PURE__ */ new Map();
      c.set(a, r);
    } else
      c = hl, r = c.get(a), r || (r = /* @__PURE__ */ new Map(), c.set(a, r));
    if (r.has(e)) return r;
    for (r.set(e, null), a = a.getElementsByTagName(e), c = 0; c < a.length; c++) {
      var d = a[c];
      if (!(d[Wo] || d[kt] || e === "link" && d.getAttribute("rel") === "stylesheet") && d.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = d.getAttribute(t) || "";
        h = e + h;
        var y = r.get(h);
        y ? y.push(d) : r.set(h, [d]);
      }
    }
    return r;
  }
  function xp(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Sb(e, t, a) {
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
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function kp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function wb(e, t, a, r) {
    if (a.type === "stylesheet" && (typeof r.media != "string" || matchMedia(r.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var c = Lo(r.href), d = t.querySelector(
          Di(c)
        );
        if (d) {
          t = d._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = vl.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = d, bt(d);
          return;
        }
        d = t.ownerDocument || t, r = vp(r), (c = rn.get(c)) && bu(r, c), d = d.createElement("link"), bt(d);
        var h = d;
        h._p = new Promise(function(y, E) {
          h.onload = y, h.onerror = E;
        }), Tt(d, "link", r), a.instance = d;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = vl.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var ku = 0;
  function Eb(e, t) {
    return e.stylesheets && e.count === 0 && bl(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var r = setTimeout(function() {
        if (e.stylesheets && bl(e, e.stylesheets), e.unsuspend) {
          var d = e.unsuspend;
          e.unsuspend = null, d();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ku === 0 && (ku = 62500 * ib());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && bl(e, e.stylesheets), e.unsuspend)) {
            var d = e.unsuspend;
            e.unsuspend = null, d();
          }
        },
        (e.imgBytes > ku ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(r), clearTimeout(c);
      };
    } : null;
  }
  function vl() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) bl(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var yl = null;
  function bl(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, yl = /* @__PURE__ */ new Map(), t.forEach(Tb, e), yl = null, vl.call(e));
  }
  function Tb(e, t) {
    if (!(t.state.loading & 4)) {
      var a = yl.get(e);
      if (a) var r = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), yl.set(e, a);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), d = 0; d < c.length; d++) {
          var h = c[d];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (a.set(h.dataset.precedence, h), r = h);
        }
        r && a.set(null, r);
      }
      c = t.instance, h = c.getAttribute("data-precedence"), d = a.get(h) || r, d === r && a.set(null, c), a.set(h, c), this.count++, r = vl.bind(this), c.addEventListener("load", r), c.addEventListener("error", r), d ? d.parentNode.insertBefore(c, d.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ui = {
    $$typeof: j,
    Provider: null,
    Consumer: null,
    _currentValue: K,
    _currentValue2: K,
    _threadCount: 0
  };
  function zb(e, t, a, r, c, d, h, y, E) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = hs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = hs(0), this.hiddenUpdates = hs(null), this.identifierPrefix = r, this.onUncaughtError = c, this.onCaughtError = d, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sp(e, t, a, r, c, d, h, y, E, D, G, I) {
    return e = new zb(
      e,
      t,
      a,
      h,
      E,
      D,
      G,
      I,
      y
    ), t = 1, d === !0 && (t |= 24), d = Gt(3, null, null, t), e.current = d, d.stateNode = e, t = tc(), t.refCount++, e.pooledCache = t, t.refCount++, d.memoizedState = {
      element: r,
      isDehydrated: a,
      cache: t
    }, ic(d), e;
  }
  function wp(e) {
    return e ? (e = _o, e) : _o;
  }
  function Ep(e, t, a, r, c, d) {
    c = wp(c), r.context === null ? r.context = c : r.pendingContext = c, r = na(t), r.payload = { element: a }, d = d === void 0 ? null : d, d !== null && (r.callback = d), a = aa(e, r, t), a !== null && (Ht(a, e, t), pi(a, e, t));
  }
  function Tp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Su(e, t) {
    Tp(e, t), (e = e.alternate) && Tp(e, t);
  }
  function zp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Da(e, 67108864);
      t !== null && Ht(t, e, 67108864), Su(e, 67108864);
    }
  }
  function Np(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = $t();
      t = vs(t);
      var a = Da(e, t);
      a !== null && Ht(a, e, t), Su(e, t);
    }
  }
  var xl = !0;
  function Nb(e, t, a, r) {
    var c = T.T;
    T.T = null;
    var d = X.p;
    try {
      X.p = 2, wu(e, t, a, r);
    } finally {
      X.p = d, T.T = c;
    }
  }
  function Ab(e, t, a, r) {
    var c = T.T;
    T.T = null;
    var d = X.p;
    try {
      X.p = 8, wu(e, t, a, r);
    } finally {
      X.p = d, T.T = c;
    }
  }
  function wu(e, t, a, r) {
    if (xl) {
      var c = Eu(r);
      if (c === null)
        uu(
          e,
          t,
          r,
          kl,
          a
        ), Cp(e, r);
      else if (Mb(
        c,
        e,
        t,
        a,
        r
      ))
        r.stopPropagation();
      else if (Cp(e, r), t & 4 && -1 < Cb.indexOf(e)) {
        for (; c !== null; ) {
          var d = no(c);
          if (d !== null)
            switch (d.tag) {
              case 3:
                if (d = d.stateNode, d.current.memoizedState.isDehydrated) {
                  var h = Ca(d.pendingLanes);
                  if (h !== 0) {
                    var y = d;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; h; ) {
                      var E = 1 << 31 - qe(h);
                      y.entanglements[1] |= E, h &= ~E;
                    }
                    Sn(d), (He & 6) === 0 && (ol = At() + 500, Mi(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = Da(d, 2), y !== null && Ht(y, d, 2), rl(), Su(d, 2);
            }
          if (d = Eu(r), d === null && uu(
            e,
            t,
            r,
            kl,
            a
          ), d === c) break;
          c = d;
        }
        c !== null && r.stopPropagation();
      } else
        uu(
          e,
          t,
          r,
          null,
          a
        );
    }
  }
  function Eu(e) {
    return e = zs(e), Tu(e);
  }
  var kl = null;
  function Tu(e) {
    if (kl = null, e = to(e), e !== null) {
      var t = u(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = _(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return kl = e, null;
  }
  function Ap(e) {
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
        switch (fs()) {
          case lr:
            return 2;
          case sr:
            return 8;
          case Ja:
          case _s:
            return 32;
          case cr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var zu = !1, _a = null, pa = null, ga = null, Yi = /* @__PURE__ */ new Map(), Hi = /* @__PURE__ */ new Map(), ha = [], Cb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Cp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        pa = null;
        break;
      case "mouseover":
      case "mouseout":
        ga = null;
        break;
      case "pointerover":
      case "pointerout":
        Yi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hi.delete(t.pointerId);
    }
  }
  function Zi(e, t, a, r, c, d) {
    return e === null || e.nativeEvent !== d ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: r,
      nativeEvent: d,
      targetContainers: [c]
    }, t !== null && (t = no(t), t !== null && zp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function Mb(e, t, a, r, c) {
    switch (t) {
      case "focusin":
        return _a = Zi(
          _a,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "dragenter":
        return pa = Zi(
          pa,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "mouseover":
        return ga = Zi(
          ga,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "pointerover":
        var d = c.pointerId;
        return Yi.set(
          d,
          Zi(
            Yi.get(d) || null,
            e,
            t,
            a,
            r,
            c
          )
        ), !0;
      case "gotpointercapture":
        return d = c.pointerId, Hi.set(
          d,
          Zi(
            Hi.get(d) || null,
            e,
            t,
            a,
            r,
            c
          )
        ), !0;
    }
    return !1;
  }
  function Mp(e) {
    var t = to(e.target);
    if (t !== null) {
      var a = u(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Vd(e.priority, function() {
              Np(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = _(a), t !== null) {
            e.blockedOn = t, Vd(e.priority, function() {
              Np(a);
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
  function Sl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Eu(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var r = new a.constructor(
          a.type,
          a
        );
        Ts = r, a.target.dispatchEvent(r), Ts = null;
      } else
        return t = no(a), t !== null && zp(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Op(e, t, a) {
    Sl(e) && a.delete(t);
  }
  function Ob() {
    zu = !1, _a !== null && Sl(_a) && (_a = null), pa !== null && Sl(pa) && (pa = null), ga !== null && Sl(ga) && (ga = null), Yi.forEach(Op), Hi.forEach(Op);
  }
  function wl(e, t) {
    e.blockedOn === t && (e.blockedOn = null, zu || (zu = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      Ob
    )));
  }
  var El = null;
  function jp(e) {
    El !== e && (El = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        El === e && (El = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], r = e[t + 1], c = e[t + 2];
          if (typeof r != "function") {
            if (Tu(r || a) === null)
              continue;
            break;
          }
          var d = no(a);
          d !== null && (e.splice(t, 3), t -= 3, Ec(
            d,
            {
              pending: !0,
              data: c,
              method: a.method,
              action: r
            },
            r,
            c
          ));
        }
      }
    ));
  }
  function Yo(e) {
    function t(E) {
      return wl(E, e);
    }
    _a !== null && wl(_a, e), pa !== null && wl(pa, e), ga !== null && wl(ga, e), Yi.forEach(t), Hi.forEach(t);
    for (var a = 0; a < ha.length; a++) {
      var r = ha[a];
      r.blockedOn === e && (r.blockedOn = null);
    }
    for (; 0 < ha.length && (a = ha[0], a.blockedOn === null); )
      Mp(a), a.blockedOn === null && ha.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (r = 0; r < a.length; r += 3) {
        var c = a[r], d = a[r + 1], h = c[jt] || null;
        if (typeof d == "function")
          h || jp(a);
        else if (h) {
          var y = null;
          if (d && d.hasAttribute("formAction")) {
            if (c = d, h = d[jt] || null)
              y = h.formAction;
            else if (Tu(c) !== null) continue;
          } else y = h.action;
          typeof y == "function" ? a[r + 1] = y : (a.splice(r, 3), r -= 3), jp(a);
        }
      }
  }
  function Rp() {
    function e(d) {
      d.canIntercept && d.info === "react-transition" && d.intercept({
        handler: function() {
          return new Promise(function(h) {
            return c = h;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      c !== null && (c(), c = null), r || setTimeout(a, 20);
    }
    function a() {
      if (!r && !navigation.transition) {
        var d = navigation.currentEntry;
        d && d.url != null && navigation.navigate(d.url, {
          state: d.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var r = !1, c = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), c !== null && (c(), c = null);
      };
    }
  }
  function Nu(e) {
    this._internalRoot = e;
  }
  Tl.prototype.render = Nu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    var a = t.current, r = $t();
    Ep(a, r, e, t, null, null);
  }, Tl.prototype.unmount = Nu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ep(e.current, 2, null, e, null, null), rl(), t[eo] = null;
    }
  };
  function Tl(e) {
    this._internalRoot = e;
  }
  Tl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Kd();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < ha.length && t !== 0 && t < ha[a].priority; a++) ;
      ha.splice(a, 0, e), a === 0 && Mp(e);
    }
  };
  var Dp = o.version;
  if (Dp !== "19.2.3")
    throw Error(
      l(
        527,
        Dp,
        "19.2.3"
      )
    );
  X.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = g(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var jb = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: T,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zl.isDisabled && zl.supportsFiber)
      try {
        Pn = zl.inject(
          jb
        ), We = zl;
      } catch {
      }
  }
  return Gi.createRoot = function(e, t) {
    if (!s(e)) throw Error(l(299));
    var a = !1, r = "", c = Gf, d = Kf, h = Vf;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (d = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = Sp(
      e,
      1,
      !1,
      null,
      null,
      a,
      r,
      null,
      c,
      d,
      h,
      Rp
    ), e[eo] = t.current, cu(e), new Nu(t);
  }, Gi.hydrateRoot = function(e, t, a) {
    if (!s(e)) throw Error(l(299));
    var r = !1, c = "", d = Gf, h = Kf, y = Vf, E = null;
    return a != null && (a.unstable_strictMode === !0 && (r = !0), a.identifierPrefix !== void 0 && (c = a.identifierPrefix), a.onUncaughtError !== void 0 && (d = a.onUncaughtError), a.onCaughtError !== void 0 && (h = a.onCaughtError), a.onRecoverableError !== void 0 && (y = a.onRecoverableError), a.formState !== void 0 && (E = a.formState)), t = Sp(
      e,
      1,
      !0,
      t,
      a ?? null,
      r,
      c,
      E,
      d,
      h,
      y,
      Rp
    ), t.context = wp(null), a = t.current, r = $t(), r = vs(r), c = na(r), c.callback = null, aa(a, c, r), a = r, t.current.lanes = a, Qo(t, a), Sn(t), e[eo] = t.current, cu(e), new Tl(t);
  }, Gi.version = "19.2.3", Gi;
}
var qp;
function Kb() {
  if (qp) return Mu.exports;
  qp = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Mu.exports = Gb(), Mu.exports;
}
var Vb = Kb();
const qb = /* @__PURE__ */ Ig(Vb);
const Fg = (...n) => n.filter((o, i, l) => !!o && o.trim() !== "" && l.indexOf(o) === i).join(" ").trim();
const Xb = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const $b = (n) => n.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (o, i, l) => l ? l.toUpperCase() : i.toLowerCase()
);
const Xp = (n) => {
  const o = $b(n);
  return o.charAt(0).toUpperCase() + o.slice(1);
};
var Pb = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const Ib = (n) => {
  for (const o in n)
    if (o.startsWith("aria-") || o === "role" || o === "title")
      return !0;
  return !1;
};
const Fb = N.forwardRef(
  ({
    color: n = "currentColor",
    size: o = 24,
    strokeWidth: i = 2,
    absoluteStrokeWidth: l,
    className: s = "",
    children: u,
    iconNode: m,
    ..._
  }, p) => N.createElement(
    "svg",
    {
      ref: p,
      ...Pb,
      width: o,
      height: o,
      stroke: n,
      strokeWidth: l ? Number(i) * 24 / Number(o) : i,
      className: Fg("lucide", s),
      ...!u && !Ib(_) && { "aria-hidden": "true" },
      ..._
    },
    [
      ...m.map(([g, v]) => N.createElement(g, v)),
      ...Array.isArray(u) ? u : [u]
    ]
  )
);
const _e = (n, o) => {
  const i = N.forwardRef(
    ({ className: l, ...s }, u) => N.createElement(Fb, {
      ref: u,
      iconNode: o,
      className: Fg(
        `lucide-${Xb(Xp(n))}`,
        `lucide-${n}`,
        l
      ),
      ...s
    })
  );
  return i.displayName = Xp(n), i;
};
const Qb = [
  [
    "path",
    {
      d: "M11 9a1 1 0 0 0 1-1V5.061a1 1 0 0 1 1.811-.75l6.836 6.836a1.207 1.207 0 0 1 0 1.707l-6.836 6.835a1 1 0 0 1-1.811-.75V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
      key: "67vhrh"
    }
  ],
  ["path", { d: "M4 9v6", key: "bns7oa" }]
], Wb = _e("arrow-big-right-dash", Qb);
const Jb = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], Qg = _e("arrow-left", Jb);
const e0 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
], t0 = _e("arrow-right", e0);
const n0 = [
  ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
  ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935", key: "lre1cr" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936", key: "13q5k0" }]
];
_e("battery-charging", n0);
const a0 = [
  ["path", { d: "M10 10v4", key: "1mb2ec" }],
  ["path", { d: "M14 10v4", key: "1nt88p" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 10v4", key: "1n77qd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], o0 = _e("battery-full", a0);
const i0 = [
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 14v-4", key: "14a6bd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], r0 = _e("battery-low", i0);
const l0 = [
  ["path", { d: "M10 14v-4", key: "suye4c" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 14v-4", key: "14a6bd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], s0 = _e("battery-medium", l0);
const c0 = [
  ["path", { d: "M 22 14 L 22 10", key: "nqc4tb" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], u0 = _e("battery", c0);
const d0 = [
  [
    "path",
    {
      d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
      key: "oz39mx"
    }
  ]
];
_e("bookmark", d0);
const m0 = [
  ["path", { d: "M12 18V5", key: "adv99a" }],
  ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
  ["path", { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" }],
  ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }],
  ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }],
  ["path", { d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517", key: "1gq6am" }],
  ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }],
  ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }]
], f0 = _e("brain", m0);
const _0 = [
  ["path", { d: "m16 22-1-4", key: "1ow2iv" }],
  [
    "path",
    {
      d: "M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1",
      key: "11gii7"
    }
  ],
  ["path", { d: "M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z", key: "bju7h4" }],
  ["path", { d: "m8 22 1-4", key: "s3unb" }]
], ld = _e("brush-cleaning", _0);
const p0 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Iu = _e("check", p0);
const g0 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], sd = _e("chevron-down", g0);
const h0 = [
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
], v0 = _e("clock", h0);
const y0 = [
  ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
  ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
], b0 = _e("corner-down-right", y0);
const x0 = [
  ["path", { d: "M2 8h20", key: "d11cs7" }],
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "M6 16h12", key: "u522kt" }]
], k0 = _e("dock", x0);
const S0 = [
  [
    "path",
    {
      d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
      key: "c7niix"
    }
  ]
], ns = _e("droplet", S0);
const w0 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
], E0 = _e("droplets", w0);
const T0 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
], z0 = _e("ellipsis-vertical", T0);
const N0 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], A0 = _e("ellipsis", N0);
const C0 = [
  [
    "path",
    {
      d: "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",
      key: "1dudjm"
    }
  ],
  [
    "path",
    {
      d: "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",
      key: "l2t8xc"
    }
  ],
  ["path", { d: "M16 17h4", key: "1dejxt" }],
  ["path", { d: "M4 13h4", key: "1bwh8b" }]
], M0 = _e("footprints", C0);
const O0 = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], j0 = _e("gauge", O0);
const R0 = [
  [
    "path",
    {
      d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3",
      key: "11za1p"
    }
  ],
  ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
], D0 = _e("grid-2x2-check", R0);
const L0 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], U0 = _e("history", L0);
const Y0 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], H0 = _e("info", Y0);
const Z0 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
], B0 = _e("layers", Z0);
const G0 = [
  ["path", { d: "M11 5h10", key: "1cz7ny" }],
  ["path", { d: "M11 12h10", key: "1438ji" }],
  ["path", { d: "M11 19h10", key: "11t30w" }],
  ["path", { d: "M4 4h1v5", key: "10yrso" }],
  ["path", { d: "M4 9h2", key: "r1h2o0" }],
  ["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02", key: "xtkcd5" }]
], K0 = _e("list-ordered", G0);
const V0 = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
], q0 = _e("list", V0);
const X0 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Fu = _e("loader-circle", X0);
const $0 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
], P0 = _e("lock-open", $0);
const I0 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], F0 = _e("lock", I0);
const Q0 = [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
], Pi = _e("map", Q0);
const W0 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], J0 = _e("maximize-2", W0);
const e1 = [["path", { d: "M5 12h14", key: "1ays0h" }]], t1 = _e("minus", e1);
const n1 = [
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  [
    "path",
    {
      d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
      key: "2d38gg"
    }
  ],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], a1 = _e("octagon-x", n1);
const o1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "m15 8-3 3-3-3", key: "1oxy1z" }]
], i1 = _e("panel-bottom-close", o1);
const r1 = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
], l1 = _e("pause", r1);
const s1 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], c1 = _e("pencil", s1);
const u1 = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
], Qu = _e("play", u1);
const d1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Wg = _e("plus", d1);
const m1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], f1 = _e("refresh-cw", m1);
const _1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], p1 = _e("rotate-ccw", _1);
const g1 = [
  ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
  ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", key: "1d8sl" }],
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
], h1 = _e("route", g1);
const v1 = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
], Jg = _e("scan", v1);
const y1 = [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
], b1 = _e("settings-2", y1);
const x1 = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], k1 = _e("settings", x1);
const S1 = [
  [
    "path",
    {
      d: "M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44",
      key: "1cn552"
    }
  ]
], w1 = _e("shell", S1);
const E1 = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
], T1 = _e("sliders-horizontal", E1);
const z1 = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
], N1 = _e("sparkles", z1);
const A1 = [
  [
    "path",
    {
      d: "M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
      key: "1ystz2"
    }
  ],
  ["path", { d: "M3 4v16", key: "1ph11n" }]
], C1 = _e("step-forward", A1);
const M1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
], O1 = _e("sun", M1);
const j1 = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
], R1 = _e("timer", j1);
const D1 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], Xl = _e("trash-2", D1);
const L1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
], U1 = _e("volume-2", L1);
const Y1 = [
  ["path", { d: "M12 10L12 2", key: "jvb0aw" }],
  ["path", { d: "M16 6L12 10L8 6", key: "9j6vje" }],
  [
    "path",
    {
      d: "M2 15C2.6 15.5 3.2 16 4.5 16C7 16 7 14 9.5 14C12.1 14 11.9 16 14.5 16C17 16 17 14 19.5 14C20.8 14 21.4 14.5 22 15",
      key: "s2zepw"
    }
  ],
  [
    "path",
    {
      d: "M2 21C2.6 21.5 3.2 22 4.5 22C7 22 7 20 9.5 20C12.1 20 11.9 22 14.5 22C17 22 17 20 19.5 20C20.8 20 21.4 20.5 22 21",
      key: "u68omc"
    }
  ]
], H1 = _e("waves-arrow-down", Y1);
const Z1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ko = _e("x", Z1);
const B1 = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], G1 = _e("zap", B1), Re = {
  STATE: { key: "state" },
  MAIN_BRUSH_LEFT: { key: "main_brush_left" },
  MAIN_BRUSH_TIME_LEFT: {
    key: "main_brush_time_left"
  },
  SIDE_BRUSH_LEFT: { key: "side_brush_left" },
  SIDE_BRUSH_TIME_LEFT: {
    key: "side_brush_time_left"
  },
  FILTER_LEFT: { key: "filter_left" },
  FILTER_TIME_LEFT: { key: "filter_time_left" },
  SENSOR_DIRTY_LEFT: { key: "sensor_dirty_left" },
  SENSOR_DIRTY_TIME_LEFT: {
    key: "sensor_dirty_time_left"
  },
  TANK_FILTER_LEFT: { key: "tank_filter_left" },
  TANK_FILTER_TIME_LEFT: {
    key: "tank_filter_time_left"
  },
  MOP_PAD_LEFT: { key: "mop_pad_left" },
  MOP_PAD_TIME_LEFT: { key: "mop_pad_time_left" },
  SILVER_ION_LEFT: { key: "silver_ion_left" },
  SILVER_ION_TIME_LEFT: {
    key: "silver_ion_time_left"
  },
  DETERGENT_LEFT: { key: "detergent_left" },
  DETERGENT_TIME_LEFT: {
    key: "detergent_time_left"
  },
  SQUEEGEE_LEFT: { key: "squeegee_left" },
  SQUEEGEE_TIME_LEFT: { key: "squeegee_time_left" },
  ONBOARD_DIRTY_WATER_TANK_LEFT: {
    key: "onboard_dirty_water_tank_left"
  },
  ONBOARD_DIRTY_WATER_TANK_TIME_LEFT: {
    key: "onboard_dirty_water_tank_time_left"
  },
  DIRTY_WATER_CHANNEL_DIRTY_LEFT: {
    key: "dirty_water_channel_dirty_left"
  },
  DIRTY_WATER_CHANNEL_DIRTY_TIME_LEFT: {
    key: "dirty_water_channel_dirty_time_left"
  },
  DEODORIZER_LEFT: { key: "deodorizer_left" },
  DEODORIZER_TIME_LEFT: { key: "deodorizer_time_left" },
  WHEEL_DIRTY_LEFT: { key: "wheel_dirty_left" },
  WHEEL_DIRTY_TIME_LEFT: { key: "wheel_dirty_time_left" },
  SCALE_INHIBITOR_LEFT: { key: "scale_inhibitor_left" },
  SCALE_INHIBITOR_TIME_LEFT: {
    key: "scale_inhibitor_time_left"
  },
  FLUFFING_ROLLER_DIRTY_LEFT: {
    key: "fluffing_roller_dirty_left"
  },
  FLUFFING_ROLLER_DIRTY_TIME_LEFT: {
    key: "fluffing_roller_dirty_time_left"
  },
  ROLLER_MOP_FILTER_DIRTY_LEFT: {
    key: "roller_mop_filter_dirty_left"
  },
  ROLLER_MOP_FILTER_DIRTY_TIME_LEFT: {
    key: "roller_mop_filter_dirty_time_left"
  },
  WATER_OUTLET_FILTER_DIRTY_LEFT: {
    key: "water_outlet_filter_dirty_left"
  },
  WATER_OUTLET_FILTER_DIRTY_TIME_LEFT: {
    key: "water_outlet_filter_dirty_time_left"
  }
}, Wu = {
  RESUME_CLEANING: { key: "resume_cleaning", platform: "switch" },
  CARPET_BOOST: { key: "carpet_boost", platform: "switch", category: "config" },
  OBSTACLE_AVOIDANCE: { key: "obstacle_avoidance", platform: "switch", category: "config" },
  CUSTOMIZED_CLEANING: { key: "customized_cleaning", platform: "switch", icon: "mdi:home-search" },
  CHILD_LOCK: { key: "child_lock", platform: "switch", category: "config" },
  TIGHT_MOPPING: { key: "tight_mopping", platform: "switch", icon: "mdi:heating-coil", category: "config" },
  DND: { key: "dnd", platform: "switch", category: "config", name: "DnD" },
  DND_DISABLE_RESUME_CLEANING: {
    key: "dnd_disable_resume_cleaning",
    platform: "switch",
    icon: "mdi:pause-box",
    category: "config"
  },
  DND_DISABLE_AUTO_EMPTY: {
    key: "dnd_disable_auto_empty",
    platform: "switch",
    icon: "mdi:delete-off",
    category: "config"
  },
  DND_REDUCE_VOLUME: { key: "dnd_reduce_volume", platform: "switch", icon: "mdi:volume-minus", category: "config" },
  MULTI_FLOOR_MAP: { key: "multi_floor_map", platform: "switch", category: "config" },
  AUTO_DUST_COLLECTING: { key: "auto_dust_collecting", platform: "switch" },
  CARPET_RECOGNITION: { key: "carpet_recognition", platform: "switch", icon: "mdi:rug", category: "config" },
  SELF_CLEAN: { key: "self_clean", platform: "switch" },
  WATER_ELECTROLYSIS: { key: "water_electrolysis", platform: "switch", category: "config" },
  AUTO_WATER_REFILLING: { key: "auto_water_refilling", platform: "switch", category: "config" },
  INTELLIGENT_RECOGNITION: { key: "intelligent_recognition", platform: "switch", category: "config" },
  AUTO_DRYING: { key: "auto_drying", platform: "switch" },
  CARPET_AVOIDANCE: { key: "carpet_avoidance", platform: "switch", icon: "mdi:close-box-outline", category: "config" },
  AUTO_ADD_DETERGENT: { key: "auto_add_detergent", platform: "switch", icon: "mdi:chart-bubble", category: "config" },
  MOP_WASHING_WITH_DETERGENT: {
    key: "mop_washing_with_detergent",
    platform: "switch",
    icon: "mdi:hand-wash",
    category: "config",
    name: "Mop Washing With Detergent"
  },
  MOPPING_WITH_DETERGENT: {
    key: "mopping_with_detergent",
    platform: "switch",
    icon: "mdi:hand-wash",
    category: "config"
  },
  MAP_SAVING: { key: "map_saving", platform: "switch", icon: "mdi:map-legend", category: "config" },
  AUTO_MOUNT_MOP: { key: "auto_mount_mop", platform: "switch", icon: "mdi:google-circles-group", category: "config" },
  AUTO_CHANGE_MOP: { key: "auto_change_mop", platform: "switch", icon: "mdi:domain-switch", category: "config" },
  VOICE_ASSISTANT: { key: "voice_assistant", platform: "switch", category: "config" },
  CLEANING_SEQUENCE: { key: "cleaning_sequence", platform: "switch", icon: "mdi:order-numeric-ascending" },
  SELF_CLEAN_BY_ZONE: { key: "self_clean_by_zone", platform: "switch" },
  AI_OBSTACLE_DETECTION: { key: "ai_obstacle_detection", platform: "switch", category: "config" },
  AI_OBSTACLE_IMAGE_UPLOAD: {
    key: "ai_obstacle_image_upload",
    platform: "switch",
    icon: "mdi:cloud-upload",
    category: "config"
  },
  AI_OBSTACLE_PICTURE: { key: "ai_obstacle_picture", platform: "switch", category: "config" },
  AI_PET_DETECTION: { key: "ai_pet_detection", platform: "switch", category: "config" },
  AI_HUMAN_DETECTION: { key: "ai_human_detection", platform: "switch", category: "config" },
  AI_FURNITURE_DETECTION: {
    key: "ai_furniture_detection",
    platform: "switch",
    icon: "mdi:table-furniture",
    category: "config"
  },
  AI_FLUID_DETECTION: { key: "ai_fluid_detection", platform: "switch" },
  FUZZY_OBSTACLE_DETECTION: {
    key: "fuzzy_obstacle_detection",
    platform: "switch",
    icon: "mdi:blur-linear",
    category: "config"
  },
  AI_PET_AVOIDANCE: { key: "ai_pet_avoidance", platform: "switch", icon: "mdi:dog-service" },
  PET_PICTURE: { key: "pet_picture", platform: "switch", icon: "mdi:cat", category: "config" },
  PET_FOCUSED_DETECTION: { key: "pet_focused_detection", platform: "switch", icon: "mdi:dog" },
  LARGE_PARTICLES_BOOST: { key: "large_particles_boost", platform: "switch", icon: "mdi:weather-dust" },
  FILL_LIGHT: { key: "fill_light", platform: "switch" },
  COLLISION_AVOIDANCE: { key: "collision_avoidance", platform: "switch", category: "config" },
  STAIN_AVOIDANCE: { key: "stain_avoidance", platform: "switch", icon: "mdi:liquid-spot" },
  FLOOR_DIRECTION_CLEANING: {
    key: "floor_direction_cleaning",
    platform: "switch",
    icon: "mdi:arrow-decision-auto",
    category: "config"
  },
  PET_FOCUSED_CLEANING: { key: "pet_focused_cleaning", platform: "switch", icon: "mdi:paw", category: "config" },
  INTENSIVE_CARPET_CLEANING: {
    key: "intensive_carpet_cleaning",
    platform: "switch",
    icon: "mdi:creation",
    category: "config"
  },
  SIDE_REACH: { key: "side_reach", platform: "switch", icon: "mdi:selection-ellipse-arrow-inside", category: "config" },
  MOP_EXTEND: { key: "mop_extend", platform: "switch", icon: "mdi:waves-arrow-right" },
  GAP_CLEANING_EXTENSION: {
    key: "gap_cleaning_extension",
    platform: "switch",
    icon: "mdi:plus-circle-multiple",
    category: "config"
  },
  MOPPING_UNDER_FURNITURES: {
    key: "mopping_under_furnitures",
    platform: "switch",
    icon: "mdi:table-picnic",
    category: "config"
  },
  OFF_PEAK_CHARGING: { key: "off_peak_charging", platform: "switch", icon: "mdi:battery-clock", category: "config" },
  AUTO_CHARGING: { key: "auto_charging", platform: "switch", icon: "mdi:battery-sync" },
  HUMAN_FOLLOW: { key: "human_follow", platform: "switch" },
  MAX_SUCTION_POWER: { key: "max_suction_power", platform: "switch", icon: "mdi:weather-windy" },
  SMART_DRYING: { key: "smart_drying", platform: "switch", icon: "mdi:clock-fast" },
  HOT_WASHING: { key: "hot_washing", platform: "switch", icon: "mdi:sun-thermometer" },
  UV_STERILIZATION: { key: "uv_sterilization", platform: "switch", icon: "mdi:sun-wireless" },
  ULTRA_CLEAN_MODE: { key: "ultra_clean_mode", platform: "switch", icon: "mdi:silverware-clean" },
  STREAMING_VOICE_PROMPT: { key: "streaming_voice_prompt", platform: "switch" },
  CLEAN_CARPETS_FIRST: {
    key: "clean_carpets_first",
    platform: "switch",
    icon: "mdi:order-bool-descending-variant",
    category: "config"
  },
  SMART_MOP_WASHING: { key: "smart_mop_washing", platform: "switch", icon: "mdi:hand-water", category: "config" },
  SILENT_DRYING: { key: "silent_drying", platform: "switch", icon: "mdi:volume-mute" },
  HAIR_COMPRESSION: {
    key: "hair_compression",
    platform: "switch",
    icon: "mdi:arrow-collapse-vertical",
    category: "config"
  },
  SIDE_BRUSH_CARPET_ROTATE: {
    key: "side_brush_carpet_rotate",
    platform: "switch",
    icon: "mdi:format-rotate-90",
    category: "config"
  },
  LIFT_CHASSIS_ON_CARPET: {
    key: "lift_chassis_on_carpet",
    platform: "switch",
    icon: "mdi:weather-moonset-up",
    category: "config"
  },
  CLOSE_ROLLER_COVER_ON_CARPET: {
    key: "close_roller_cover_on_carpet",
    platform: "switch",
    icon: "mdi:circle-off-outline",
    category: "config"
  },
  DUST_BAG_DRYING: { key: "dust_bag_drying", platform: "switch", icon: "mdi:fire-circle", category: "config" },
  RING_LIGHT_ALWAYS_ON: {
    key: "ring_light_always_on",
    platform: "switch",
    icon: "mdi:light-recessed",
    category: "config"
  },
  OBSTACLE_CROSSING: {
    key: "obstacle_crossing",
    platform: "switch",
    icon: "mdi:boom-gate-arrow-up",
    category: "config",
    name: "Synchronized Obstacle Crossing"
  },
  ACTIVE_SUSPENSION_CROSSING: {
    key: "active_suspension_crossing",
    platform: "switch",
    icon: "mdi:weather-moonset-up",
    category: "config"
  },
  DYNAMIC_OBSTACLE_CLEANING: {
    key: "dynamic_obstacle_cleaning",
    platform: "switch",
    icon: "mdi:map-marker-circle",
    category: "config"
  },
  PRESSURIZED_CLEANING: {
    key: "pressurized_cleaning",
    platform: "switch",
    icon: "mdi:car-brake-low-pressure",
    category: "config"
  },
  LDS_STATE: { key: "lds_state", platform: "switch", name: "LDS State" },
  CAMERA_LIGHT_BRIGHTNESS_AUTO: { key: "camera_light_brightness_auto", platform: "switch" }
}, hn = {
  SUCTION_LEVEL: { key: "suction_level", platform: "select" },
  WATER_VOLUME: { key: "water_volume", platform: "select" },
  CLEANING_MODE: { key: "cleaning_mode", platform: "select" },
  CARPET_SENSITIVITY: { key: "carpet_sensitivity", platform: "select", icon: "mdi:rug" },
  CARPET_CLEANING: { key: "carpet_cleaning", platform: "select", icon: "mdi:close-box-outline" },
  AUTO_EMPTY_FREQUENCY: { key: "auto_empty_frequency", platform: "select" },
  DRYING_TIME: { key: "drying_time", platform: "select", icon: "mdi:sun-clock" },
  MOP_WASH_LEVEL: { key: "mop_wash_level", platform: "select", icon: "mdi:water-opacity" },
  VOICE_ASSISTANT_LANGUAGE: {
    key: "voice_assistant_language",
    platform: "select",
    icon: "mdi:translate-variant",
    category: "config"
  },
  MOP_PRESSURE: { key: "mop_pressure", platform: "select", icon: "mdi:car-brake-low-pressure" },
  MOP_TEMPERATURE: { key: "mop_temperature", platform: "select", icon: "mdi:thermometer-water" },
  LOW_LYING_AREA_FREQUENCY: {
    key: "low_lying_area_frequency",
    platform: "select",
    icon: "mdi:priority-high",
    category: "config"
  },
  SCRAPER_FREQUENCY: { key: "scraper_frequency", platform: "select", icon: "mdi:squeegee", category: "config" },
  MOP_PAD_HUMIDITY: { key: "mop_pad_humidity", platform: "select" },
  MOPPING_TYPE: { key: "mopping_type", platform: "select", icon: "mdi:spray-bottle", category: "config" },
  CUSTOM_MOPPING_ROUTE: { key: "custom_mopping_route", platform: "select" },
  WIDER_CORNER_COVERAGE: {
    key: "wider_corner_coverage",
    platform: "select",
    icon: "mdi:rounded-corner",
    category: "config"
  },
  MOP_PAD_SWING: { key: "mop_pad_swing", platform: "select", icon: "mdi:arrow-split-vertical", category: "config" },
  MOP_EXTEND_FREQUENCY: {
    key: "mop_extend_frequency",
    platform: "select",
    icon: "mdi:waves-arrow-right",
    category: "config"
  },
  SELF_CLEAN_FREQUENCY: { key: "self_clean_frequency", platform: "select" },
  AUTO_RECLEANING: { key: "auto_recleaning", platform: "select", icon: "mdi:repeat-variant" },
  AUTO_REWASHING: { key: "auto_rewashing", platform: "select" },
  CLEANING_ROUTE: { key: "cleaning_route", platform: "select" },
  BATTERY_CHARGE_LEVEL: {
    key: "battery_charge_level",
    platform: "select",
    icon: "mdi:battery-heart-variant",
    category: "config"
  },
  CLEANGENIUS: { key: "cleangenius", platform: "select", icon: "mdi:atom" },
  CLEANGENIUS_MODE: { key: "cleangenius_mode", platform: "select", icon: "mdi:atom" },
  WATER_TEMPERATURE: { key: "water_temperature", platform: "select", icon: "mdi:water-thermometer" },
  AUTO_LDS_COVERAGE: { key: "auto_lds_coverage", platform: "select", icon: "mdi:elevator", category: "config" },
  AUTO_EMPTY_MODE: { key: "auto_empty_mode", platform: "select" },
  MOP_CLEAN_FREQUENCY: { key: "mop_clean_frequency", platform: "select" },
  WASHING_MODE: { key: "washing_mode", platform: "select", icon: "mdi:water-opacity" },
  MAP_ROTATION: { key: "map_rotation", platform: "select", icon: "mdi:crop-rotate", category: "config" },
  SELECTED_MAP: { key: "selected_map", platform: "select", icon: "mdi:map-check" },
  CLEANING_TIMES: { key: "cleaning_times", platform: "select" },
  MOP_TYPE: { key: "mop_type", platform: "select", category: "config" },
  ORDER: { key: "order", platform: "select" },
  FLOOR_MATERIAL: { key: "floor_material", platform: "select" },
  FLOOR_MATERIAL_DIRECTION: { key: "floor_material_direction", platform: "select" },
  VISIBILITY: { key: "visibility", platform: "select" },
  NAME: { key: "name", platform: "select", category: "config" }
}, K1 = {
  RESET_MAIN_BRUSH: {
    key: "reset_main_brush",
    platform: "button",
    icon: "mdi:car-turbocharger",
    category: "diagnostic"
  },
  RESET_SIDE_BRUSH: {
    key: "reset_side_brush",
    platform: "button",
    icon: "mdi:pinwheel-outline",
    category: "diagnostic"
  },
  RESET_FILTER: { key: "reset_filter", platform: "button", icon: "mdi:air-filter", category: "diagnostic" },
  RESET_SENSOR: { key: "reset_sensor", platform: "button", icon: "mdi:radar", category: "diagnostic" },
  RESET_MOP_PAD: { key: "reset_mop_pad", platform: "button", icon: "mdi:hydro-power", category: "diagnostic" },
  RESET_SILVER_ION: { key: "reset_silver_ion", platform: "button", icon: "mdi:shimmer", category: "diagnostic" },
  RESET_DETERGENT: { key: "reset_detergent", platform: "button", icon: "mdi:chart-bubble", category: "diagnostic" },
  RESET_SQUEEGEE: { key: "reset_squeegee", platform: "button", icon: "mdi:squeegee", category: "diagnostic" },
  RESET_ONBOARD_DIRTY_WATER_TANK: {
    key: "reset_onboard_dirty_water_tank",
    platform: "button",
    icon: "mdi:train-car-tank",
    category: "diagnostic"
  },
  RESET_DIRTY_WATER_CHANNEL: {
    key: "reset_dirty_water_channel",
    platform: "button",
    icon: "mdi:cup",
    category: "diagnostic"
  },
  RESET_DEODORIZER: { key: "reset_deodorizer", platform: "button", icon: "mdi:scent", category: "diagnostic" },
  RESET_SCALE_INHIBITOR: { key: "reset_scale_inhibitor", platform: "button", icon: "mdi:pipe", category: "diagnostic" },
  RESET_WHEEL: { key: "reset_wheel", platform: "button", icon: "mdi:tire", category: "diagnostic" },
  RESET_FLUFFING_ROLLER: {
    key: "reset_fluffing_roller",
    platform: "button",
    icon: "mdi:blinds-open",
    category: "diagnostic"
  },
  RESET_ROLLER_MOP_FILTER: {
    key: "reset_roller_mop_filter",
    platform: "button",
    icon: "mdi:filter-settings",
    category: "diagnostic"
  },
  RESET_WATER_OUTLET_FILTER: {
    key: "reset_water_outlet_filter",
    platform: "button",
    icon: "mdi:filter-settings",
    category: "diagnostic"
  },
  START_AUTO_EMPTY: { key: "start_auto_empty", platform: "button" },
  CLEAR_WARNING: {
    key: "clear_warning",
    platform: "button",
    icon: "mdi:clipboard-check-outline",
    category: "diagnostic"
  },
  START_FAST_MAPPING: { key: "start_fast_mapping", platform: "button", icon: "mdi:map-plus", category: "config" },
  START_MAPPING: { key: "start_mapping", platform: "button", icon: "mdi:broom", category: "config" },
  SELF_CLEAN: { key: "self_clean", platform: "button" },
  MANUAL_DRYING: { key: "manual_drying", platform: "button" },
  MANUAL_DUST_BAG_DRYING: { key: "manual_dust_bag_drying", platform: "button" },
  WATER_TANK_DRAINING: { key: "water_tank_draining", platform: "button", icon: "mdi:pump", category: "diagnostic" },
  EMPTY_WATER_TANK: { key: "empty_water_tank", platform: "button", icon: "mdi:waves-arrow-up", category: "diagnostic" },
  BASE_STATION_SELF_REPAIR: { key: "base_station_self_repair", platform: "button", category: "diagnostic" },
  BASE_STATION_CLEANING: {
    key: "base_station_cleaning",
    platform: "button",
    icon: "mdi:car-wash",
    category: "diagnostic"
  },
  START_RECLEANING: {
    key: "start_recleaning",
    platform: "button",
    icon: "mdi:refresh-circle",
    name: "Start Re-Cleaning"
  },
  RELOAD_SHORTCUTS: {
    key: "reload_shortcuts",
    platform: "button",
    icon: "mdi:motion-play-outline",
    category: "diagnostic"
  },
  BACKUP_SAVED_MAP: { key: "backup_saved_map", platform: "button", icon: "mdi:cloud-upload", category: "diagnostic" },
  SHORTCUT: { key: "shortcut", platform: "button", icon: "mdi:play-speed" }
}, Bl = {
  VOLUME: { key: "volume", platform: "number" },
  MOP_CLEANING_REMAINDER: {
    key: "mop_cleaning_remainder",
    platform: "number",
    icon: "mdi:alarm-check",
    category: "config"
  },
  SELF_CLEAN_AREA: { key: "self_clean_area", platform: "number" },
  SELF_CLEAN_TIME: { key: "self_clean_time", platform: "number", icon: "mdi:table-clock" },
  CAMERA_LIGHT_BRIGHTNESS: {
    key: "camera_light_brightness",
    platform: "number",
    icon: "mdi:brightness-percent",
    category: "config"
  },
  WETNESS_LEVEL: { key: "wetness_level", platform: "number" },
  DRYING_TIME: { key: "drying_time", platform: "number", icon: "mdi:sun-clock" },
  AUTO_EMPTY_AREA: { key: "auto_empty_area", platform: "number", icon: "mdi:recycle" }
}, V1 = {
  DND_START: { key: "dnd_start", platform: "time", icon: "mdi:clock-start", category: "config", name: "DnD Start" },
  DND_END: { key: "dnd_end", platform: "time", icon: "mdi:clock-end", category: "config", name: "DnD End" },
  OFF_PEAK_CHARGING_START: {
    key: "off_peak_charging_start",
    platform: "time",
    icon: "mdi:battery-lock-open",
    category: "config",
    name: "Off-Peak Charging Start"
  },
  OFF_PEAK_CHARGING_END: {
    key: "off_peak_charging_end",
    platform: "time",
    icon: "mdi:battery-lock",
    category: "config",
    name: "Off-Peak Charging End"
  }
};
function ve(n, o, i, l) {
  return {
    key: Wu[n].key,
    platform: "switch",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function Ot(n, o, i, l) {
  return {
    key: hn[n].key,
    platform: "select",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function eh(n, o, i, l) {
  return {
    key: Bl[n].key,
    platform: "number",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function cn(n, o, i, l) {
  return {
    key: K1[n].key,
    platform: "button",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function $l(n, o, i, l) {
  return {
    key: V1[n].key,
    platform: "time",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
const cd = {
  key: "quick_settings",
  titleKey: "settings.quick_settings.title",
  order: 1,
  entities: [
    ve("CHILD_LOCK", "settings.quick_settings.child_lock", "settings.quick_settings.child_lock_desc"),
    ve("RESUME_CLEANING", "settings.quick_settings.resume_cleaning", "settings.quick_settings.resume_cleaning_desc"),
    ve("DND", "settings.quick_settings.dnd", "settings.quick_settings.dnd_desc"),
    $l("DND_START", "settings.quick_settings.dnd_start", void 0, { parentKey: "dnd" }),
    $l("DND_END", "settings.quick_settings.dnd_end", void 0, { parentKey: "dnd" }),
    ve(
      "DND_DISABLE_RESUME_CLEANING",
      "settings.quick_settings.dnd_disable_resume",
      "settings.quick_settings.dnd_disable_resume_desc",
      { parentKey: "dnd" }
    ),
    ve(
      "DND_DISABLE_AUTO_EMPTY",
      "settings.quick_settings.dnd_disable_auto_empty",
      "settings.quick_settings.dnd_disable_auto_empty_desc",
      { parentKey: "dnd" }
    ),
    ve(
      "DND_REDUCE_VOLUME",
      "settings.quick_settings.dnd_reduce_volume",
      "settings.quick_settings.dnd_reduce_volume_desc",
      { parentKey: "dnd" }
    )
  ]
}, ud = {
  key: "quick_actions",
  titleKey: "settings.station_controls.title",
  order: 2,
  entities: [
    cn("SELF_CLEAN", "settings.station_controls.self_clean", "settings.station_controls.self_clean_desc"),
    cn("MANUAL_DRYING", "settings.station_controls.manual_drying", "settings.station_controls.manual_drying_desc"),
    cn(
      "WATER_TANK_DRAINING",
      "settings.station_controls.water_tank_draining",
      "settings.station_controls.water_tank_draining_desc"
    ),
    cn(
      "BASE_STATION_CLEANING",
      "settings.station_controls.base_station_cleaning",
      "settings.station_controls.base_station_cleaning_desc"
    ),
    cn(
      "EMPTY_WATER_TANK",
      "settings.station_controls.empty_water_tank",
      "settings.station_controls.empty_water_tank_desc"
    ),
    cn(
      "START_AUTO_EMPTY",
      "settings.station_controls.start_auto_empty",
      "settings.station_controls.start_auto_empty_desc"
    ),
    cn(
      "START_RECLEANING",
      "settings.station_controls.start_recleaning",
      "settings.station_controls.start_recleaning_desc"
    ),
    cn("CLEAR_WARNING", "settings.station_controls.clear_warning", "settings.station_controls.clear_warning_desc")
  ]
}, dd = {
  key: "carpet_settings",
  titleKey: "settings.carpet.title",
  order: 3,
  entities: [
    ve("CARPET_RECOGNITION", "settings.carpet.carpet_recognition", "settings.carpet.carpet_recognition_desc"),
    ve("CARPET_AVOIDANCE", "settings.carpet.carpet_avoidance", "settings.carpet.carpet_avoidance_desc"),
    Ot("CARPET_CLEANING", "settings.carpet.cleaning_mode", "settings.carpet.cleaning_mode_desc"),
    ve("CLEAN_CARPETS_FIRST", "settings.carpet.clean_carpets_first", "settings.carpet.clean_carpets_first_desc"),
    ve("CARPET_BOOST", "settings.carpet.carpet_boost", "settings.carpet.carpet_boost_desc"),
    ve("INTENSIVE_CARPET_CLEANING", "settings.carpet.intensive_cleaning", "settings.carpet.intensive_cleaning_desc"),
    ve("SIDE_BRUSH_CARPET_ROTATE", "settings.carpet.side_brush_rotate", "settings.carpet.side_brush_rotate_desc"),
    Ot("CARPET_SENSITIVITY", "settings.carpet.sensitivity", "settings.carpet.sensitivity_desc")
  ]
}, md = {
  key: "floor_settings",
  titleKey: "settings.floor.title",
  order: 4,
  entities: [
    ve("OBSTACLE_AVOIDANCE", "settings.floor.obstacle_avoidance", "settings.floor.obstacle_avoidance_desc"),
    ve("COLLISION_AVOIDANCE", "settings.floor.collision_avoidance", "settings.floor.collision_avoidance_desc"),
    ve("AUTO_MOUNT_MOP", "settings.floor.auto_mount_mop", "settings.floor.auto_mount_mop_desc"),
    ve("TIGHT_MOPPING", "settings.floor.tight_mopping", "settings.floor.tight_mopping_desc"),
    ve("STAIN_AVOIDANCE", "settings.floor.stain_avoidance", "settings.floor.stain_avoidance_desc"),
    ve(
      "FLOOR_DIRECTION_CLEANING",
      "settings.floor.floor_direction_cleaning",
      "settings.floor.floor_direction_cleaning_desc"
    ),
    ve("LARGE_PARTICLES_BOOST", "settings.floor.large_particles_boost", "settings.floor.large_particles_boost_desc"),
    ve("PET_FOCUSED_CLEANING", "settings.floor.pet_focused_cleaning", "settings.floor.pet_focused_cleaning_desc"),
    Ot("AUTO_RECLEANING", "settings.floor.auto_recleaning", "settings.floor.auto_recleaning_desc"),
    Ot(
      "LOW_LYING_AREA_FREQUENCY",
      "settings.floor.low_lying_area_frequency",
      "settings.floor.low_lying_area_frequency_desc"
    )
  ]
}, fd = {
  key: "edge_corner",
  titleKey: "settings.edge_corner.title",
  order: 5,
  entities: [
    ve("SIDE_REACH", "settings.edge_corner.side_reach", "settings.edge_corner.side_reach_desc"),
    ve("MOP_EXTEND", "settings.edge_corner.mop_extend", "settings.edge_corner.mop_extend_desc"),
    ve("GAP_CLEANING_EXTENSION", "settings.edge_corner.gap_cleaning", "settings.edge_corner.gap_cleaning_desc", {
      parentKey: "mop_extend"
    }),
    ve("MOPPING_UNDER_FURNITURES", "settings.edge_corner.mopping_under", "settings.edge_corner.mopping_under_desc", {
      parentKey: "mop_extend"
    }),
    Ot("MOP_EXTEND_FREQUENCY", "settings.edge_corner.extend_frequency", "settings.edge_corner.extend_frequency_desc")
  ]
}, _d = {
  key: "volume",
  titleKey: "settings.volume.title",
  order: 6,
  entities: [
    eh("VOLUME", "settings.volume.volume", void 0, { renderHint: "volume", min: 0, max: 100 }),
    ve("VOICE_ASSISTANT", "settings.volume.voice_assistant", "settings.volume.voice_assistant_desc"),
    Ot("VOICE_ASSISTANT_LANGUAGE", "settings.volume.voice_language", "settings.volume.voice_language_desc", {
      parentKey: "voice_assistant"
    }),
    ve(
      "STREAMING_VOICE_PROMPT",
      "settings.volume.streaming_voice_prompt",
      "settings.volume.streaming_voice_prompt_desc"
    )
  ]
}, pd = {
  key: "dock_settings",
  titleKey: "settings.dock.title",
  order: 7,
  entities: [
    ve("SELF_CLEAN", "settings.dock.self_clean", "settings.dock.self_clean_desc"),
    ve("AUTO_DUST_COLLECTING", "settings.dock.auto_dust_collecting", "settings.dock.auto_dust_collecting_desc"),
    Ot("AUTO_EMPTY_MODE", "settings.dock.auto_empty_mode", "settings.dock.auto_empty_mode_desc"),
    Ot("AUTO_EMPTY_FREQUENCY", "settings.dock.auto_empty_frequency", "settings.dock.auto_empty_frequency_desc"),
    ve("AUTO_ADD_DETERGENT", "settings.dock.auto_detergent", "settings.dock.auto_detergent_desc"),
    ve(
      "MOP_WASHING_WITH_DETERGENT",
      "settings.dock.mop_washing_with_detergent",
      "settings.dock.mop_washing_with_detergent_desc"
    ),
    ve("MOPPING_WITH_DETERGENT", "settings.dock.mopping_with_detergent", "settings.dock.mopping_with_detergent_desc"),
    ve("WATER_ELECTROLYSIS", "settings.dock.water_electrolysis", "settings.dock.water_electrolysis_desc"),
    ve("AUTO_WATER_REFILLING", "settings.dock.auto_water_refilling", "settings.dock.auto_water_refilling_desc"),
    ve("SMART_MOP_WASHING", "settings.dock.smart_washing", "settings.dock.smart_washing_desc"),
    Ot("MOP_WASH_LEVEL", "settings.dock.mop_wash_level", "settings.dock.mop_wash_level_desc"),
    Ot("WASHING_MODE", "settings.dock.washing_mode", "settings.dock.washing_mode_desc"),
    Ot("WATER_TEMPERATURE", "settings.dock.water_temperature", "settings.dock.water_temperature_desc"),
    ve("AUTO_DRYING", "settings.dock.auto_drying", "settings.dock.auto_drying_desc"),
    Ot("DRYING_TIME", "settings.dock.drying_time", "settings.dock.drying_time_desc", { useSegmentedControl: !0 }),
    Ot("AUTO_REWASHING", "settings.dock.auto_rewashing", "settings.dock.auto_rewashing_desc"),
    ve("OFF_PEAK_CHARGING", "settings.dock.off_peak_charging", "settings.dock.off_peak_charging_desc"),
    $l("OFF_PEAK_CHARGING_START", "settings.dock.off_peak_charging_start", void 0, {
      parentKey: "off_peak_charging"
    }),
    $l("OFF_PEAK_CHARGING_END", "settings.dock.off_peak_charging_end", void 0, {
      parentKey: "off_peak_charging"
    }),
    cn("BASE_STATION_CLEANING", "settings.dock.station_cleaning", "settings.dock.station_cleaning_desc"),
    cn("BASE_STATION_SELF_REPAIR", "settings.dock.self_repair", "settings.dock.self_repair_desc"),
    Ot("SCRAPER_FREQUENCY", "settings.dock.scraper_frequency", "settings.dock.scraper_frequency_desc")
  ]
}, gd = {
  key: "ai_detection",
  titleKey: "settings.ai_detection.title",
  order: 8,
  entities: [
    ve(
      "INTELLIGENT_RECOGNITION",
      "settings.ai_detection.intelligent_recognition",
      "settings.ai_detection.intelligent_recognition_desc"
    ),
    ve(
      "AI_OBSTACLE_DETECTION",
      "settings.ai_detection.ai_obstacle_detection",
      "settings.ai_detection.ai_obstacle_detection_desc"
    ),
    ve(
      "FUZZY_OBSTACLE_DETECTION",
      "settings.ai_detection.fuzzy_obstacle_detection",
      "settings.ai_detection.fuzzy_obstacle_detection_desc"
    ),
    ve(
      "AI_OBSTACLE_IMAGE_UPLOAD",
      "settings.ai_detection.ai_obstacle_image_upload",
      "settings.ai_detection.ai_obstacle_image_upload_desc"
    ),
    ve(
      "AI_OBSTACLE_PICTURE",
      "settings.ai_detection.ai_obstacle_picture",
      "settings.ai_detection.ai_obstacle_picture_desc"
    ),
    ve("AI_PET_DETECTION", "settings.ai_detection.ai_pet_detection", "settings.ai_detection.ai_pet_detection_desc"),
    ve("AI_PET_AVOIDANCE", "settings.ai_detection.ai_pet_avoidance", "settings.ai_detection.ai_pet_avoidance_desc"),
    ve(
      "PET_FOCUSED_DETECTION",
      "settings.ai_detection.pet_focused_detection",
      "settings.ai_detection.pet_focused_detection_desc"
    ),
    ve("PET_PICTURE", "settings.ai_detection.pet_picture", "settings.ai_detection.pet_picture_desc"),
    ve(
      "AI_HUMAN_DETECTION",
      "settings.ai_detection.ai_human_detection",
      "settings.ai_detection.ai_human_detection_desc"
    ),
    ve("HUMAN_FOLLOW", "settings.ai_detection.human_follow", "settings.ai_detection.human_follow_desc"),
    ve(
      "AI_FURNITURE_DETECTION",
      "settings.ai_detection.ai_furniture_detection",
      "settings.ai_detection.ai_furniture_detection_desc"
    ),
    ve(
      "AI_FLUID_DETECTION",
      "settings.ai_detection.ai_fluid_detection",
      "settings.ai_detection.ai_fluid_detection_desc"
    ),
    ve("FILL_LIGHT", "settings.ai_detection.fill_light", "settings.ai_detection.fill_light_desc"),
    ve(
      "CAMERA_LIGHT_BRIGHTNESS_AUTO",
      "settings.ai_detection.camera_light_auto",
      "settings.ai_detection.camera_light_auto_desc"
    ),
    eh(
      "CAMERA_LIGHT_BRIGHTNESS",
      "settings.ai_detection.camera_light_brightness",
      "settings.ai_detection.camera_light_brightness_desc",
      {
        renderHint: "brightness",
        parentKey: "camera_light_brightness_auto",
        parentOff: !0
      }
    )
  ]
}, hd = {
  key: "map_settings",
  titleKey: "settings.map.title",
  order: 9,
  entities: [
    ve("MULTI_FLOOR_MAP", "settings.map.multi_floor", "settings.map.multi_floor_desc"),
    Ot("MAP_ROTATION", "settings.map.rotation", "settings.map.rotation_desc"),
    cn("START_MAPPING", "settings.map.start_mapping", void 0, { confirm: !0 }),
    cn("START_FAST_MAPPING", "settings.map.start_fast_mapping", void 0, { confirm: !0 })
  ]
}, q1 = [
  cd,
  ud,
  dd,
  md,
  fd,
  _d,
  pd,
  gd,
  hd
].sort((n, o) => n.order - o.order), Pl = {
  cleaningMode: { platform: "select", key: hn.CLEANING_MODE.key },
  cleangeniusMode: { platform: "select", key: hn.CLEANGENIUS_MODE.key },
  cleangenius: { platform: "select", key: hn.CLEANGENIUS.key },
  suctionLevel: { platform: "select", key: hn.SUCTION_LEVEL.key },
  waterVolume: { platform: "select", key: hn.WATER_VOLUME.key },
  mopPadHumidity: { platform: "select", key: hn.MOP_PAD_HUMIDITY.key },
  cleaningRoute: { platform: "select", key: hn.CLEANING_ROUTE.key },
  maxSuctionPower: { platform: "switch", key: Wu.MAX_SUCTION_POWER.key },
  wetnessLevel: { platform: "number", key: Bl.WETNESS_LEVEL.key },
  selfCleanFrequency: { platform: "select", key: hn.SELF_CLEAN_FREQUENCY.key },
  selfCleanArea: { platform: "number", key: Bl.SELF_CLEAN_AREA.key },
  selfCleanTime: { platform: "number", key: Bl.SELF_CLEAN_TIME.key },
  stateSensor: { platform: "sensor", key: Re.STATE.key },
  errorCodeSensor: { platform: "sensor", key: "error_code" },
  customizedCleaning: { platform: "switch", key: Wu.CUSTOMIZED_CLEANING.key },
  selectedMap: { platform: "select", key: hn.SELECTED_MAP.key }
};
function X1() {
  const n = [
    ...q1.flatMap((i) => i.entities),
    ...Object.values(Pl)
  ], o = /* @__PURE__ */ new Set();
  for (const { platform: i, key: l } of n)
    i !== "attribute" && o.add(`${i}:${l}`);
  return o;
}
function as({ level: n }) {
  const o = [
    { x: 5, y2: 15 },
    { x: 9.67, y2: 12 },
    { x: 14.33, y2: 9 },
    { x: 19, y2: 5.5 }
  ];
  return /* @__PURE__ */ f.jsx(
    "svg",
    {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      "aria-hidden": "true",
      children: o.map((i, l) => /* @__PURE__ */ f.jsx("line", { x1: i.x, y1: 19, x2: i.x, y2: i.y2, opacity: l < n ? 1 : 0.22 }, i.x))
    }
  );
}
function vd({ level: n }) {
  const o = [
    { cx: 4.6, cy: 14.5, scale: 0.3 },
    { cx: 11.3, cy: 13.5, scale: 0.37 },
    { cx: 18.8, cy: 12.4, scale: 0.44 }
  ];
  return /* @__PURE__ */ f.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: o.map((i, l) => {
    const s = l < n;
    return /* @__PURE__ */ f.jsx(
      "g",
      {
        transform: `translate(${i.cx}, ${i.cy}) scale(${i.scale}) translate(-12, -12)`,
        opacity: s ? 1 : 0.22,
        children: /* @__PURE__ */ f.jsx("path", { d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" })
      },
      i.cx
    );
  }) });
}
const $1 = /* @__PURE__ */ f.jsx(u0, {}), P1 = /* @__PURE__ */ f.jsx(r0, {}), I1 = /* @__PURE__ */ f.jsx(s0, {}), F1 = /* @__PURE__ */ f.jsx(o0, {}), Q1 = /* @__PURE__ */ f.jsx(U0, {}), W1 = /* @__PURE__ */ f.jsx(Jg, {}), J1 = /* @__PURE__ */ f.jsx(Qu, {}), ex = /* @__PURE__ */ f.jsx(l1, {}), tx = /* @__PURE__ */ f.jsx(C1, {}), nx = /* @__PURE__ */ f.jsx(a1, {}), ax = /* @__PURE__ */ f.jsx(i1, {}), ox = /* @__PURE__ */ f.jsx(ld, {}), ix = /* @__PURE__ */ f.jsx(ns, {}), Ju = /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
  /* @__PURE__ */ f.jsx(ld, {}),
  /* @__PURE__ */ f.jsx(Wg, {}),
  /* @__PURE__ */ f.jsx(ns, {})
] }), rx = /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
  /* @__PURE__ */ f.jsx(ld, {}),
  /* @__PURE__ */ f.jsx(Wb, {}),
  /* @__PURE__ */ f.jsx(ns, {})
] }), lx = /* @__PURE__ */ f.jsx(as, { level: 1 }), $p = /* @__PURE__ */ f.jsx(as, { level: 2 }), sx = /* @__PURE__ */ f.jsx(as, { level: 3 }), cx = /* @__PURE__ */ f.jsx(as, { level: 4 }), Pp = /* @__PURE__ */ f.jsx(Jg, {}), ux = /* @__PURE__ */ f.jsx(R1, {}), dx = /* @__PURE__ */ f.jsx(D0, {}), mx = /* @__PURE__ */ f.jsx(G1, {}), Ip = /* @__PURE__ */ f.jsx(h1, {}), fx = /* @__PURE__ */ f.jsx(w1, {}), _x = /* @__PURE__ */ f.jsx(H1, {}), th = /* @__PURE__ */ f.jsx(T1, {}), px = /* @__PURE__ */ f.jsx(ns, {}), gx = /* @__PURE__ */ f.jsx(vd, { level: 1 }), hx = /* @__PURE__ */ f.jsx(vd, { level: 2 }), vx = /* @__PURE__ */ f.jsx(vd, { level: 3 }), yx = {
  // Idle states
  idle: "idle",
  charging: "idle",
  charging_completed: "idle",
  // Cleaning states
  sweeping: "cleaning",
  mopping: "cleaning",
  sweeping_and_mopping: "cleaning",
  second_cleaning: "cleaning",
  spot_cleaning: "cleaning",
  extra_cleaning: "cleaning",
  initial_deep_cleaning: "cleaning",
  floor_maintaining: "cleaning",
  // Paused states
  paused: "paused",
  washing_paused: "paused",
  monitoring_paused: "paused",
  dust_bag_drying_paused: "paused",
  finding_pet_paused: "paused",
  initial_deep_cleaning_paused: "paused",
  changing_mop_paused: "paused",
  floor_maintaining_paused: "paused",
  // Returning states
  returning: "returning",
  returning_to_wash: "returning",
  returning_install_mop: "returning",
  returning_remove_mop: "returning",
  returning_auto_empty: "returning",
  returning_to_drain: "returning",
  heading_to_extra_cleaning: "returning",
  // Maintenance states
  washing: "maintenance",
  drying: "maintenance",
  auto_emptying: "maintenance",
  station_cleaning: "maintenance",
  draining: "maintenance",
  auto_water_draining: "maintenance",
  emptying: "maintenance",
  dust_bag_drying: "maintenance",
  water_check: "maintenance",
  clean_add_water: "maintenance",
  sanitizing: "maintenance",
  sanitizing_with_dry: "maintenance",
  changing_mop: "maintenance",
  // Error state
  error: "error",
  // Other states. `unknown` is deliberately unmapped so the vacuum entity's state decides the phase.
  building: "other",
  upgrading: "other",
  remote_control: "other",
  monitoring: "other",
  shortcut: "other",
  human_following: "other",
  finding_pet: "other",
  waiting_for_task: "other",
  smart_charging: "other",
  station_reset: "other",
  clean_summon: "other"
}, Fp = {
  sweeping: "vacuuming",
  spot_cleaning: "vacuuming",
  mopping: "mopping",
  second_cleaning: "mopping",
  // Mopping phase of "mop after vac"
  sweeping_and_mopping: "vacuuming_and_mopping",
  extra_cleaning: "vacuuming",
  initial_deep_cleaning: "vacuuming_and_mopping",
  floor_maintaining: "mopping"
}, bx = {
  cleaning: "cleaning",
  docked: "idle",
  idle: "idle",
  paused: "paused",
  returning: "returning",
  error: "error"
}, xx = "idle", kx = /* @__PURE__ */ new Set(["cleaning", "paused", "returning"]);
function nh(n, o) {
  return n === "cleaning" || n === "paused" || n === "returning" ? !0 : kx.has(o ?? "");
}
const Sx = "none", wx = {
  SHORTCUTS: "shortcuts"
}, Ex = {
  WETNESS: {
    MIN: 1,
    MAX: 32
  }
}, Nl = {
  SELECT: "select",
  SWITCH: "switch",
  NUMBER: "number",
  VACUUM: "vacuum"
}, Ki = {
  SELECT_OPTION: "select_option",
  TURN_ON: "turn_on",
  TURN_OFF: "turn_off",
  SET_VALUE: "set_value",
  SET_FAN_SPEED: "set_fan_speed"
}, Tx = {
  ALL: "all"
}, Qp = "Customize", Gl = {
  MAP_LOCKED: "dreame-vacuum-map-locked",
  AREA_SELECTION_MODE: "dreame-vacuum-card:area_selection_mode",
  REPEAT_COUNT: "dreame-vacuum-card:repeat_count",
  CLEAN_IN_ORDER: "dreame-vacuum-card:clean_in_order"
};
function Kl(n, o) {
  return `${n}:${o}`;
}
const Vn = {
  MODE: Tx.ALL,
  WETNESS_LEVEL: 20,
  MAX_SUCTION_POWER: !1,
  SELF_CLEAN_AREA: 20,
  SELF_CLEAN_AREA_MIN: 10,
  SELF_CLEAN_AREA_MAX: 35,
  SELF_CLEAN_TIME: 25,
  SELF_CLEAN_TIME_MIN: 10,
  SELF_CLEAN_TIME_MAX: 50
};
let Du = !1;
const ge = {
  /** Enable or disable debug logging */
  setDebug: (n) => {
    Du = n;
  },
  /** Check if debug logging is enabled */
  isDebugEnabled: () => Du,
  /** Log debug message (only when debug is enabled) */
  debug: (n, ...o) => {
    Du && console.debug(`[Dreame][${n}]`, ...o);
  },
  /** Log info message (always logged) */
  info: (...n) => {
    console.info("[Dreame]", ...n);
  },
  /** Log warning message (always logged) */
  warn: (...n) => {
    console.warn("[Dreame]", ...n);
  },
  /** Log error message (always logged) */
  error: (...n) => {
    console.error("[Dreame]", ...n);
  }
};
function zx() {
  const n = {
    enableDebug: () => {
      ge.setDebug(!0), ge.info("Debug logging enabled");
    },
    disableDebug: () => {
      ge.setDebug(!1), ge.info("Debug logging disabled");
    },
    isDebugEnabled: () => ge.isDebugEnabled()
  };
  window.dreameVacuum = n;
}
function Nx(n) {
  const o = N.useCallback(
    (m, _, p) => {
      ge.debug("HA", "Service call:", m, _, p), n.callService(m, _, p);
    },
    [n]
  ), i = N.useCallback(
    (m, _) => {
      ge.debug("HA", "Select:", m, "→", _);
      const p = {
        entity_id: m,
        option: _
      };
      o(Nl.SELECT, Ki.SELECT_OPTION, p);
    },
    [o]
  ), l = N.useCallback(
    (m, _) => {
      ge.debug("HA", "Switch:", m, "→", _ ? "ON" : "OFF");
      const p = _ ? Ki.TURN_ON : Ki.TURN_OFF;
      o(Nl.SWITCH, p, { entity_id: m });
    },
    [o]
  ), s = N.useCallback(
    (m, _) => {
      ge.debug("HA", "Number:", m, "→", _);
      const p = {
        entity_id: m,
        value: _
      };
      o(Nl.NUMBER, Ki.SET_VALUE, p);
    },
    [o]
  ), u = N.useCallback(
    (m, _) => {
      ge.debug("HA", "Vacuum Set fan speed:", m, "→", _), o(Nl.VACUUM, Ki.SET_FAN_SPEED, {
        entity_id: m,
        fan_speed: _
      });
    },
    [o]
  );
  return {
    setSelectOption: i,
    setSwitch: l,
    setNumber: s,
    setFanSpeed: u,
    callService: o
  };
}
const Ax = /* @__PURE__ */ new Set(["switch", "select", "number", "button", "time"]), Cx = /* @__PURE__ */ new Set(["saved_map", "wifi_map"]), Mx = /_room_(\d+)_/;
function yd(n, o) {
  return `${n}:${o}`;
}
function ah(n, o, i) {
  return `${n}:${yd(o, i)}`;
}
function Ox(n, o, i) {
  const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), u = [];
  for (const m of n) {
    if (m.device_id !== o || m.disabled_by || !m.translation_key || Cx.has(m.translation_key) || m.unique_id.includes("_shortcut_"))
      continue;
    const _ = m.entity_id.split(".")[0];
    if (!_)
      continue;
    const p = m.unique_id.match(Mx);
    if (p) {
      s.set(ah(Number(p[1]), _, m.translation_key), m.entity_id);
      continue;
    }
    const g = yd(_, m.translation_key);
    if (l.has(g)) {
      ge.warn("Duplicate companion entity ignored:", g, m.entity_id);
      continue;
    }
    l.set(g, m.entity_id);
    const v = m.entity_category ?? null;
    Ax.has(_) && (v === null || v === "config") && !i.has(g) && u.push({ entityId: m.entity_id, domain: _, translationKey: m.translation_key });
  }
  return { entities: l, rooms: s, extras: u };
}
const Lu = { entities: /* @__PURE__ */ new Map(), rooms: /* @__PURE__ */ new Map(), extras: [] };
function jx(n, o) {
  const i = n?.attributes.friendly_name;
  return typeof i == "string" && i.length > 0 ? i : o.replaceAll("_", " ");
}
function Rx(n, o) {
  const [i, l] = N.useState(() => ({
    vacuumEntityId: o,
    status: "loading",
    index: Lu
  })), s = N.useRef(n), u = N.useRef(!1);
  N.useEffect(() => {
    s.current = n;
  }), N.useEffect(() => {
    let g = !0, v;
    u.current = !1;
    async function b() {
      const x = s.current;
      try {
        const k = await x.callWS({
          type: "config/entity_registry/get",
          entity_id: o
        });
        if (!k.device_id)
          throw new Error(`Vacuum ${o} is not attached to a device`);
        const w = await x.callWS({ type: "config/entity_registry/list" });
        if (!g) return;
        l({
          vacuumEntityId: o,
          status: "ready",
          index: Ox(w, k.device_id, X1())
        }), u.current = !1;
      } catch (k) {
        if (!g) return;
        u.current || (ge.error(
          "Entity discovery failed. Companion controls stay hidden until the entity registry can be read.",
          k
        ), u.current = !0), l({
          vacuumEntityId: o,
          status: "error",
          index: Lu
        });
      }
    }
    return b().then(async () => {
      const x = s.current.connection;
      !g || !x || (v = await x.subscribeEvents(() => {
        b();
      }, "entity_registry_updated"), g || v());
    }), () => {
      g = !1, v?.();
    };
  }, [o]);
  const m = i.vacuumEntityId === o, _ = m ? i.status : "loading", p = m ? i.index : Lu;
  return N.useMemo(() => {
    const g = _ === "ready";
    return {
      status: _,
      get: (v, b) => g ? p.entities.get(yd(v, b)) : void 0,
      getRoom: (v, b, x) => g ? p.rooms.get(ah(v, b, x)) : void 0,
      extras: g ? p.extras.flatMap((v) => {
        const b = n.states[v.entityId];
        return b ? [{ ...v, friendlyName: jx(b, v.translationKey) }] : [];
      }) : []
    };
  }, [n.states, p, _]);
}
const bd = N.createContext(null);
function $o() {
  const n = N.useContext(bd);
  if (!n)
    throw new Error("useVacuumCardContext must be used within VacuumCardProvider");
  return n;
}
function ht() {
  return $o().hass;
}
function Pt() {
  return $o().entity;
}
function os() {
  return $o().config;
}
function xd() {
  return ht().config?.unit_system?.area ?? "m²";
}
function kd() {
  return $o().isRtl;
}
function $n() {
  return $o().machineState;
}
function It() {
  return $o().deviceEntities;
}
function Sd() {
  const { get: n } = It();
  return N.useMemo(() => {
    const o = {};
    for (const [i, { platform: l, key: s }] of Object.entries(Pl))
      o[i] = n(l, s);
    return o;
  }, [n]);
}
function Dx(n) {
  return n === "no_go" || n === "no_mop" ? n : "zone";
}
function Lx(n) {
  try {
    return Dx(localStorage.getItem(n));
  } catch {
    return "zone";
  }
}
function Ux(n, o) {
  try {
    localStorage.setItem(n, o);
  } catch {
  }
}
function Yx(n) {
  try {
    const o = localStorage.getItem(n);
    if (o) {
      const i = parseInt(o, 10);
      if (i >= 1 && i <= 3)
        return i;
    }
  } catch {
  }
  return 1;
}
function Hx(n, o) {
  try {
    localStorage.setItem(n, String(o));
  } catch {
  }
}
function Zx(n) {
  try {
    localStorage.removeItem(n);
  } catch {
  }
}
function Bx(n) {
  try {
    const o = localStorage.getItem(n);
    if (o === "false") return !1;
    if (o === "true") return !0;
  } catch {
  }
  return !0;
}
function Wp(n, o) {
  try {
    localStorage.setItem(n, String(o));
  } catch {
  }
}
function Gx({ vacuumEntityId: n, defaultMode: o = Vn.MODE }) {
  const i = Kl(Gl.AREA_SELECTION_MODE, n), l = Kl(Gl.REPEAT_COUNT, n), s = Kl(Gl.CLEAN_IN_ORDER, n), [u, m] = N.useState(o), [_, p] = N.useState(
    () => Lx(i)
  ), [g, v] = N.useState(/* @__PURE__ */ new Map()), [b, x] = N.useState([]), [k, w] = N.useState(!1), [C, M] = N.useState(!1), [A, H] = N.useState(!1), [j, L] = N.useState(() => Yx(l)), [B, J] = N.useState(() => Bx(s)), V = N.useCallback((K) => {
    ge.debug("UI", "Mode changed:", K), m(K), v(/* @__PURE__ */ new Map()), x([]);
  }, []), te = N.useCallback(
    (K) => {
      ge.debug("UI", "Area selection mode changed:", K), p(K), Ux(i, K), x([]);
    },
    [i]
  ), oe = N.useCallback((K, se) => {
    v((ne) => {
      const S = new Map(ne);
      return ne.has(K) ? (ge.debug("UI", "Room deselected:", { roomId: K, roomName: se }), S.delete(K)) : (ge.debug("UI", "Room selected:", { roomId: K, roomName: se }), S.set(K, se)), S;
    });
  }, []), me = N.useCallback((K) => {
    ge.debug("UI", "Cleaning mode modal:", K ? "opened" : "closed"), w(K);
  }, []), ie = N.useCallback((K) => {
    ge.debug("UI", "Shortcuts modal:", K ? "opened" : "closed"), M(K);
  }, []), P = N.useCallback((K) => {
    ge.debug("UI", "Settings panel:", K ? "opened" : "closed"), H(K);
  }, []), ee = N.useCallback((K) => {
    ge.debug("UI", "Zones changed:", K), x(K);
  }, []), F = N.useCallback(() => {
    L((K) => {
      const se = K % 3 + 1;
      return Hx(l, se), ge.debug("UI", "Repeat count cycled to", se), se;
    });
  }, [l]), W = N.useCallback(() => {
    L(1), Zx(l), ge.debug("UI", "Repeat count reset to 1");
  }, [l]), T = N.useCallback(
    (K) => {
      J(K), Wp(s, K), ge.debug("UI", "Clean in order set to", K);
    },
    [s]
  ), X = N.useCallback(() => {
    J((K) => {
      const se = !K;
      return Wp(s, se), ge.debug("UI", "Clean in order toggled to", se), se;
    });
  }, [s]);
  return {
    selectedMode: u,
    areaSelectionMode: _,
    selectedRooms: g,
    selectedZones: b,
    modalOpened: k,
    shortcutsModalOpened: C,
    settingsPanelOpened: A,
    repeatCount: j,
    cleanInOrder: B,
    setSelectedMode: m,
    setSelectedRooms: v,
    setSelectedZones: ee,
    setModalOpened: me,
    setShortcutsModalOpened: ie,
    setSettingsPanelOpened: P,
    setCleanInOrder: T,
    toggleCleanInOrder: X,
    handleModeChange: V,
    handleAreaSelectionModeChange: te,
    handleRoomToggle: oe,
    cycleRepeatCount: F,
    resetRepeatCount: W
  };
}
const Kx = {
  // Common
  common: {
    run: "Run",
    start: "Start",
    stop: "Return to Dock",
    cancel: "Cancel",
    save: "Save",
    apply: "Apply",
    reset: "Reset",
    confirm_tap: "Tap again to confirm"
  },
  // Room Selector
  room_selector: {
    title: "Select Rooms",
    selected_count: "{{count}} selected"
  },
  // Map Selector
  map_selector: {
    title: "Floor Maps",
    unknown: "Unknown Map",
    sync_map: "Sync map",
    switching: "Switching…",
    floors_count: "{{count}} floors",
    active: "Active",
    saved: "Saved",
    rooms_count: "{{count}} rooms",
    preview_loading: "Loading preview…",
    preview_expired: "Cloud preview expired",
    preview_unavailable: "Preview unavailable",
    inspect_map: "Inspect map preview",
    switch_to_map: "Switch to this map",
    currently_active: "Currently active",
    back: "Back",
    close: "Close",
    no_rooms_named: "No named rooms"
  },
  // Vacuum Map
  vacuum_map: {
    no_map: "No map available",
    diagnostic_no_camera: "Map camera is missing",
    diagnostic_no_rooms: "This map has no rooms",
    diagnostic_bad_calibration: "Map calibration is missing",
    diagnostic_image_failed: "The map image failed to load",
    looking_for: "Looking for: {{entity}}",
    room_overlay: "Click on room numbers to select rooms for cleaning",
    zone_overlay_create: "Drag on the map to draw a cleaning zone, or tap to place one",
    zone_overlay_resize: "Drag to move, use corners or edges to resize, or draw another zone",
    nogo_overlay_create: "Drag on the map to draw a forbidden zone, or tap to place one",
    nogo_overlay_resize: "Drag to move or resize the forbidden zone, then save",
    nomop_overlay_create: "Drag on the map to draw a no-mop zone, or tap to place one",
    nomop_overlay_resize: "Drag to move or resize the no-mop zone, then save",
    clear_zone: "Remove zone",
    clear_all_zones: "Clear all",
    zones_selected: "{{count}} zone",
    zones_selected_plural: "{{count}} zones",
    max_zones_reached: "Maximum {{count}} zones reached",
    switch_to_list: "Switch to list view",
    switch_to_map: "Switch to map view",
    room_list_overlay: "Tap rooms to select for cleaning",
    no_rooms: "No rooms available",
    zoom_in: "Zoom in",
    zoom_out: "Zoom out",
    zoom_reset: "Reset zoom",
    lock_map: "Lock map",
    unlock_map: "Unlock map",
    no_go: "No-Go",
    no_mop: "No-Mop",
    virtual_wall: "Virtual Wall",
    delete_zone: "Delete Restricted Zone",
    switching_floor: "Loading floor map…"
  },
  // Mode Tabs
  modes: {
    room: "Room",
    all: "All",
    zone: "Zone",
    no_go: "No-Go Zone",
    no_mop: "No-Mop Zone"
  },
  // Action Buttons
  actions: {
    clean: "Clean",
    clean_all: "Clean All",
    clean_rooms: "Clean {{count}} Room",
    clean_rooms_plural: "Clean {{count}} Rooms",
    select_rooms: "Select Rooms",
    select_zone: "Select Zone",
    zone_clean: "Zone Clean",
    clean_zones: "Clean {{count}} Zone",
    clean_zones_plural: "Clean {{count}} Zones",
    save_no_go: "Save No-Go Zone",
    save_no_go_plural: "Save {{count}} No-Go Zones",
    save_no_mop: "Save No-Mop Zone",
    save_no_mop_plural: "Save {{count}} No-Mop Zones",
    pause: "Pause",
    resume: "Resume",
    stop: "Return to Dock",
    stop_and_dock: "Return to Dock",
    dock: "Dock"
  },
  // Toast Messages
  toast: {
    selected_room: "Selected {{name}}",
    deselected_room: "Deselected {{name}}",
    paused: "Paused cleaning",
    stopped: "Stopped cleaning",
    docked: "Returning to dock",
    cleaning_started: "Cleaning started",
    resuming: "Resuming cleaning",
    starting_full_clean: "Starting full house cleaning",
    pausing_vacuum: "Pausing vacuum",
    stopping_vacuum: "Stopping vacuum",
    stopping_and_docking: "Stopping and returning to dock",
    vacuum_docking: "Vacuum returning to dock",
    starting_room_clean: "Starting cleaning for {{count}} selected room",
    starting_room_clean_plural: "Starting cleaning for {{count}} selected rooms",
    starting_zone_clean: "Starting zone cleaning",
    select_rooms_first: "Please select rooms to clean first",
    cannot_determine_map: "Cannot determine map dimensions",
    select_zone_first: "Please select a zone on the map",
    zone_saved: "Restricted zone saved",
    no_mop_zone_saved: "No-mop zone saved",
    wall_saved: "Virtual wall saved",
    zone_deleted: "Restricted zone deleted",
    syncing_map: "Syncing map from vacuum…",
    switching_map: "Switching map to {{name}}…",
    map_switch_failed: "Could not switch map",
    map_sync_failed: "Could not sync map",
    operation_failed: "Operation failed: {{error}}"
  },
  // Room Selection Display
  room_display: {
    selected_rooms: "Selected Rooms:",
    selected_label: "Selected:",
    cleaning_order_label: "Cleaning order:",
    clean_in_order: "Clean in order",
    auto_order: "Auto order",
    clean_in_order_hint: "Rooms will be cleaned in the exact numbered order you tap them",
    auto_order_hint: "Robot will choose the shortest route automatically",
    remove_room: "Remove {{name}}"
  },
  // Cleaning Mode Button
  cleaning_mode_button: {
    prefix_custom: "Custom: ",
    prefix_cleangenius: "CleanGenius: ",
    view_shortcuts: "View shortcuts",
    repeats_tooltip: "Cleaning passes",
    vac_and_mop: "Vac & Mop",
    mop_after_vac: "Mop after Vac",
    vacuum: "Vacuum",
    mop: "Mop"
  },
  // Cleaning Mode Modal
  cleaning_mode: {
    title: "Cleaning Mode",
    clean_genius: "CleanGenius",
    custom: "Custom"
  },
  // Shortcuts Modal
  shortcuts: {
    title: "Shortcuts",
    no_shortcuts: "No shortcuts available",
    create_hint: "Create shortcuts in the Dreame app to quickly start your favorite cleaning routines",
    count: "{{count}} shortcuts",
    start: "Start",
    manage: "Manage {{name}}",
    rename: "Rename",
    delete: "Delete",
    name: "Shortcut name",
    cancel: "Cancel",
    save: "Save",
    working: "Working…",
    action_failed: "The shortcut action failed. Please try again.",
    delete_confirmation: "Delete “{{name}}”? This cannot be undone.",
    unavailable: "Shortcuts are unavailable while the vacuum is offline."
  },
  dock_popup: {
    information: "Dock Information",
    tasks: "Dock Tasks",
    clean_water_tank: "Clean Water Tank",
    used_water_tank: "Used Water Tank",
    dust_bag: "Dust Bag",
    detergent: "Detergent"
  },
  // Custom Mode
  custom_mode: {
    cleaning_mode_title: "Cleaning Mode",
    suction_power_title: "Suction Power",
    max_plus_description: "The suction power will be increased to the highest level, which is a single-use mode.",
    wetness_title: "Wetness",
    mop_pad_humidity_title: "Mop Pad Humidity",
    slightly_dry: "Slightly dry",
    moist: "Moist",
    wet: "Wet",
    water_volume_title: "Water Volume",
    water_low: "Low",
    water_medium: "Medium",
    water_high: "High",
    mop_washing_frequency_title: "Mop-washing frequency",
    route_title: "Route",
    mop_pressure_title: "Mop Pressure",
    mop_temperature_title: "Water Temperature"
  },
  // Mop pressure levels
  mop_pressure: {
    light: "Light",
    normal: "Normal"
  },
  // Mop temperature levels
  mop_temperature: {
    normal: "Normal",
    warm: "Warm"
  },
  // Customize Cleaning Mode
  customize: {
    title: "Customize",
    description: "Set personalized suction and mopping preferences for each area.",
    set_button: "Set",
    vacuum: "Vacuum",
    mop: "Mop",
    vac_and_mop: "Vac & Mop",
    cycles: "Cycles",
    apply_to_all: "Apply to All Rooms",
    click_room_hint: "Click the single area to change the mode.",
    intelligent_recommendation: "Intelligent Recommendation",
    select_room: "Select Room",
    settings_for: "{{room}} Settings",
    no_rooms: "No rooms available"
  },
  // CleanGenius Mode
  cleangenius_mode: {
    cleaning_mode_title: "Cleaning Mode",
    deep_cleaning: "Deep Cleaning"
  },
  // Header
  header: {
    battery: "Battery",
    status: "Status",
    area: "Area",
    time: "Time"
  },
  // Units
  units: {
    square_meters: "m²",
    minutes: "min",
    minutes_short: "m",
    percent: "%",
    decibels: "dBm"
  },
  // Suction Levels (friendly names)
  suction_levels: {
    quiet: "Quiet",
    standard: "Standard",
    medium: "Medium",
    powerful: "Powerful",
    strong: "Turbo",
    turbo: "Max",
    max: "Max"
  },
  // Mop Washing Frequency
  mop_washing_frequency: {
    by_room: "By room",
    by_area: "By area",
    by_time: "By time"
  },
  // Cleaning Routes
  cleaning_routes: {
    quick: "Quick",
    standard: "Standard",
    intensive: "Intensive",
    deep: "Deep"
  },
  // Errors
  errors: {
    entity_not_found: "Entity not found: {{entity}}",
    failed_to_load: "Failed to load entity data",
    service_call_failed: "Failed to send command to vacuum",
    map_transform_unavailable: "Map coordinates are unavailable. Zone cleaning was not started.",
    entity_unavailable: "Vacuum is unavailable",
    entity_discovery_failed: "Couldn't load this vacuum's entities from Home Assistant. Some controls are hidden."
  },
  // Settings Panel
  settings: {
    title: "Settings",
    consumables: {
      title: "Consumables",
      main_brush: "Main Brush",
      side_brush: "Side Brush",
      filter: "Filter",
      sensor: "Sensor",
      mop_pad: "Mop Pad",
      silver_ion: "Silver Ion",
      detergent: "Detergent",
      squeegee: "Squeegee",
      tank_filter: "Tank Filter",
      onboard_dirty_water_tank: "Onboard Dirty Water Tank",
      dirty_water_channel: "Dirty Water Channel",
      deodorizer: "Deodorizer",
      wheel: "Wheel",
      scale_inhibitor: "Scale Inhibitor",
      fluffing_roller: "Fluffing Roller",
      roller_mop_filter: "Roller Mop Filter",
      water_outlet_filter: "Water Outlet Filter",
      remaining: "remaining",
      reset: "Reset"
    },
    more: {
      title: "More"
    },
    device_info: {
      title: "Device Info",
      firmware: "Firmware",
      total_area: "Total Cleaned Area",
      total_time: "Total Cleaning Time",
      total_cleans: "Total Cleanings",
      wifi_ssid: "Wi-Fi Network",
      wifi_signal: "Signal Strength",
      ip_address: "IP Address"
    },
    quick_settings: {
      title: "Quick Settings",
      child_lock: "Child Lock",
      child_lock_desc: "Disable physical buttons on device",
      resume_cleaning: "Resume Cleaning",
      resume_cleaning_desc: "Automatically resume cleaning after charging",
      dnd: "Do Not Disturb",
      dnd_desc: "Quiet hours with reduced activity",
      dnd_start: "Start Time",
      dnd_end: "End Time",
      dnd_disable_resume: "Disable Resume",
      dnd_disable_resume_desc: "Do not resume cleaning during DND",
      dnd_disable_auto_empty: "Disable Auto Empty",
      dnd_disable_auto_empty_desc: "Do not auto empty during DND",
      dnd_reduce_volume: "Reduce Volume",
      dnd_reduce_volume_desc: "Lower device volume during DND"
    },
    volume: {
      title: "Volume & Sound",
      volume: "Volume",
      test_sound: "Locate",
      muted: "Muted",
      voice_assistant: "Voice Assistant",
      voice_assistant_desc: "Enable voice announcements and feedback",
      voice_language: "Voice Language",
      voice_language_desc: "Language for voice announcements",
      streaming_voice_prompt: "Streaming Voice Prompt",
      streaming_voice_prompt_desc: "Real-time voice feedback during cleaning"
    },
    carpet: {
      title: "Carpet Settings",
      carpet_recognition: "Carpet Recognition",
      carpet_recognition_desc: "Detect carpets automatically",
      carpet_avoidance: "Carpet Avoidance",
      carpet_avoidance_desc: "Avoid carpets while mopping",
      clean_carpets_first: "Clean Carpets First",
      clean_carpets_first_desc: "Vacuum carpets before mopping floors",
      carpet_boost: "Carpet Boost",
      carpet_boost_desc: "Increase suction power on carpets",
      intensive_cleaning: "Intensive Cleaning",
      intensive_cleaning_desc: "Deep clean carpets with extra passes",
      side_brush_rotate: "Side Brush Rotate",
      side_brush_rotate_desc: "Rotate side brush on carpets",
      sensitivity: "Carpet Sensitivity",
      sensitivity_desc: "Detection sensitivity level",
      sensitivity_low: "Low",
      sensitivity_medium: "Medium",
      sensitivity_high: "High",
      cleaning_mode: "Carpet Cleaning",
      cleaning_mode_desc: "How to handle carpets during cleaning",
      mode_vacuum: "Vacuum",
      mode_vacuum_and_mop: "Vac & Mop",
      mode_avoidance: "Avoid",
      mode_ignore: "Ignore",
      vacuum_mode: "Vacuum Mode",
      vacuum_adaptation: "Mop Lift",
      vacuum_remove_mop: "Remove Mop"
    },
    floor: {
      title: "Floor Settings",
      obstacle_avoidance: "Obstacle Avoidance",
      obstacle_avoidance_desc: "Use sensors to avoid obstacles",
      collision_avoidance: "Collision Avoidance",
      collision_avoidance_desc: "Slow down near walls and furniture",
      auto_mount_mop: "Auto Mount Mop",
      auto_mount_mop_desc: "Automatically attach mop pad when needed",
      auto_recleaning: "Auto Re-Cleaning",
      auto_recleaning_desc: "Automatically re-clean missed areas",
      recleaning_off: "Off",
      recleaning_in_deep_mode: "In Deep Mode",
      recleaning_in_all_modes: "In All Modes",
      stain_avoidance: "Stain Avoidance",
      stain_avoidance_desc: "Avoid detected stains",
      tight_mopping: "Tight Mopping",
      tight_mopping_desc: "Mop closer to walls and edges",
      floor_direction_cleaning: "Floor Direction Cleaning",
      floor_direction_cleaning_desc: "Clean along the floor grain direction",
      large_particles_boost: "Large Particles Boost",
      large_particles_boost_desc: "Increase suction for large debris",
      pet_focused_cleaning: "Pet Focused Cleaning",
      pet_focused_cleaning_desc: "Extra cleaning in pet areas",
      low_lying_area_frequency: "Low-Lying Area Frequency",
      low_lying_area_frequency_desc: "How often to clean low-lying areas under furniture"
    },
    edge_corner: {
      title: "Edge & Corner",
      side_reach: "Side Reach",
      side_reach_desc: "Extend side brush to reach edges",
      mop_extend: "Mop Extend",
      mop_extend_desc: "Extend mop pad to clean edges and corners",
      gap_cleaning: "Gap Cleaning",
      gap_cleaning_desc: "Clean narrow gaps between furniture",
      mopping_under: "Mop Under Furniture",
      mopping_under_desc: "Extend mop to clean under low furniture",
      extend_frequency: "Extend Frequency",
      extend_frequency_desc: "How often to extend mop for edge cleaning",
      frequency_standard: "Standard",
      frequency_intelligent: "Intelligent",
      frequency_high: "High"
    },
    dock: {
      title: "Dock Settings",
      self_clean: "Self Clean",
      self_clean_desc: "Auto wash mop after cleaning",
      auto_empty_mode: "Auto Empty Mode",
      auto_empty_mode_desc: "When to automatically empty the dustbin",
      auto_empty_frequency: "Auto Empty Frequency",
      auto_empty_frequency_desc: "How many cleanings before auto-emptying",
      empty_off: "Off",
      empty_standard: "Standard",
      empty_high_frequency: "High Frequency",
      empty_low_frequency: "Low Frequency",
      auto_detergent: "Auto Add Detergent",
      auto_detergent_desc: "Automatically add detergent when washing",
      mop_washing_with_detergent: "Mop Washing With Detergent",
      mop_washing_with_detergent_desc: "Use detergent when washing mop pad",
      mopping_with_detergent: "Mopping With Detergent",
      mopping_with_detergent_desc: "Use detergent while mopping floors",
      water_electrolysis: "Water Electrolysis",
      water_electrolysis_desc: "Sterilize water using electrolysis",
      auto_water_refilling: "Auto Water Refilling",
      auto_water_refilling_desc: "Automatically refill clean water tank",
      auto_dust_collecting: "Auto Dust Collecting",
      auto_dust_collecting_desc: "Automatically empty dustbin after cleaning",
      smart_washing: "Smart Mop Washing",
      smart_washing_desc: "Intelligently adjust washing based on dirt level",
      mop_wash_level: "Mop Wash Level",
      mop_wash_level_desc: "Intensity of mop pad washing",
      washing_mode: "Washing Mode",
      washing_mode_desc: "Intensity of mop pad washing",
      washing_light: "Light",
      washing_standard: "Standard",
      washing_deep: "Deep",
      water_temperature: "Water Temperature",
      water_temperature_desc: "Temperature for mop washing",
      temp_normal: "Normal",
      temp_mild: "Mild",
      temp_warm: "Warm",
      temp_hot: "Hot",
      auto_drying: "Auto Drying",
      auto_drying_desc: "Automatically dry mop pad after cleaning",
      drying_time: "Drying Time",
      drying_time_desc: "Duration for mop pad drying",
      auto_rewashing: "Auto Rewashing",
      auto_rewashing_desc: "Automatically rewash mop when dirty",
      rewashing_off: "Off",
      rewashing_in_deep_mode: "In Deep Mode",
      rewashing_in_all_modes: "In All Modes",
      off_peak_charging: "Off-Peak Charging",
      off_peak_charging_desc: "Charge during off-peak hours to save energy",
      off_peak_charging_start: "Start Time",
      off_peak_charging_end: "End Time",
      station_cleaning: "Station Cleaning",
      station_cleaning_desc: "Clean the base station",
      clean_now: "Clean Now",
      self_repair: "Self Repair",
      self_repair_desc: "Run station self-repair diagnostics",
      repair_now: "Repair",
      scraper_frequency: "Scraper Frequency",
      scraper_frequency_desc: "How often to clean the rubber scraper"
    },
    ai_detection: {
      title: "AI & Detection",
      intelligent_recognition: "Intelligent Recognition",
      intelligent_recognition_desc: "AI-powered environment recognition",
      ai_obstacle_detection: "AI Obstacle Detection",
      ai_obstacle_detection_desc: "Use AI to identify and avoid obstacles",
      fuzzy_obstacle_detection: "Fuzzy Obstacle Detection",
      fuzzy_obstacle_detection_desc: "Detect soft or unclear obstacles",
      ai_obstacle_image_upload: "Obstacle Image Upload",
      ai_obstacle_image_upload_desc: "Upload obstacle images for analysis",
      ai_obstacle_picture: "Obstacle Picture",
      ai_obstacle_picture_desc: "Take pictures of detected obstacles",
      ai_pet_detection: "Pet Detection",
      ai_pet_detection_desc: "Detect and avoid pets",
      ai_pet_avoidance: "Pet Avoidance",
      ai_pet_avoidance_desc: "Actively avoid detected pets",
      pet_focused_detection: "Pet Focused Detection",
      pet_focused_detection_desc: "Enhanced detection for pet areas",
      pet_picture: "Pet Picture",
      pet_picture_desc: "Take pictures of detected pets",
      ai_human_detection: "Human Detection",
      ai_human_detection_desc: "Detect and avoid humans",
      human_follow: "Human Follow",
      human_follow_desc: "Follow humans for interactive cleaning",
      ai_furniture_detection: "Furniture Detection",
      ai_furniture_detection_desc: "Detect and navigate around furniture",
      ai_fluid_detection: "Fluid Detection",
      ai_fluid_detection_desc: "Detect and avoid liquids",
      fill_light: "Fill Light",
      fill_light_desc: "Use fill light for better detection",
      camera_light_auto: "Auto Camera Brightness",
      camera_light_auto_desc: "Automatically adjust camera light brightness",
      camera_light_brightness: "Camera Light Brightness",
      camera_light_brightness_desc: "Manual camera light brightness level"
    },
    station_controls: {
      title: "Station Controls",
      self_clean: "Self Clean",
      self_clean_desc: "Start mop pad washing cycle",
      manual_drying: "Manual Drying",
      manual_drying_desc: "Start mop pad drying cycle",
      water_tank_draining: "Drain Water Tank",
      water_tank_draining_desc: "Drain dirty water from tank",
      base_station_cleaning: "Clean Station",
      base_station_cleaning_desc: "Clean the base station",
      empty_water_tank: "Empty Water Tank",
      empty_water_tank_desc: "Empty the water collection tank",
      start_auto_empty: "Auto Empty",
      start_auto_empty_desc: "Start automatic dustbin emptying",
      start_recleaning: "Reclean",
      start_recleaning_desc: "Start recleaning missed areas",
      clear_warning: "Clear Warning",
      clear_warning_desc: "Clear current warning messages"
    },
    map: {
      title: "Map Settings",
      multi_floor: "Multi-Floor Map",
      multi_floor_desc: "Enable support for multiple floor maps",
      rotation: "Map Rotation",
      rotation_desc: "Rotate map orientation",
      mapping_actions: "Mapping Actions",
      start_mapping: "Start Mapping",
      start_fast_mapping: "Fast Mapping"
    }
  }
}, Vx = {
  // Common
  common: {
    run: "Çalıştır",
    start: "Başlat",
    stop: "Şarja Dön",
    cancel: "İptal",
    save: "Kaydet",
    apply: "Uygula",
    reset: "Sıfırla",
    confirm_tap: "Onaylamak için tekrar dokunun"
  },
  // Room Selector
  room_selector: {
    title: "Oda Seçimi",
    selected_count: "{{count}} seçildi"
  },
  // Map Selector
  map_selector: {
    title: "Kat Haritaları",
    unknown: "Bilinmeyen Harita",
    sync_map: "Haritayı yenile",
    switching: "Değiştiriliyor…",
    floors_count: "{{count}} kat",
    active: "Aktif",
    saved: "Kayıtlı",
    rooms_count: "{{count}} oda",
    preview_loading: "Önizleme yükleniyor…",
    preview_expired: "Bulut kaydı süresi doldu",
    preview_unavailable: "Önizleme yok",
    inspect_map: "Haritayı büyüt",
    switch_to_map: "Bu Haritaya Geç",
    currently_active: "Şu an aktif",
    back: "Geri",
    close: "Kapat",
    no_rooms_named: "İsimli oda yok"
  },
  // Vacuum Map
  vacuum_map: {
    no_map: "Harita bulunamadı",
    diagnostic_no_camera: "Harita kamerası eksik",
    diagnostic_no_rooms: "Bu haritada oda bulunmuyor",
    diagnostic_bad_calibration: "Harita kalibrasyonu eksik",
    diagnostic_image_failed: "Harita görseli yüklenemedi",
    looking_for: "Aranan: {{entity}}",
    room_overlay: "Temizlenecek odaları seçmek için oda numaralarına dokunun",
    zone_overlay_create: "Temizlik bölgesi çizmek için haritada sürükleyin veya dokunun",
    zone_overlay_resize: "Taşımak için sürükleyin, köşe veya kenarlardan boyutlandırın",
    nogo_overlay_create: "Yasak alan çizmek için haritada sürükleyin veya dokunun",
    nogo_overlay_resize: "Yasak alanı taşıyın veya boyutlandırın, ardından kaydedin",
    nomop_overlay_create: "Paspas yasak alanı çizmek için sürükleyin veya dokunun",
    nomop_overlay_resize: "Paspas yasak alanı taşıyın veya boyutlandırın, ardından kaydedin",
    clear_zone: "Bölgeyi kaldır",
    clear_all_zones: "Tümünü temizle",
    zones_selected: "{{count}} bölge",
    zones_selected_plural: "{{count}} bölge",
    max_zones_reached: "En fazla {{count}} bölge seçilebilir",
    switch_to_list: "Liste görünümüne geç",
    switch_to_map: "Harita görünümüne geç",
    room_list_overlay: "Temizlenecek odaları seçmek için dokunun",
    no_rooms: "Kullanılabilir oda yok",
    zoom_in: "Yakınlaştır",
    zoom_out: "Uzaklaştır",
    zoom_reset: "Yakınlaştırmayı sıfırla",
    lock_map: "Haritayı kilitle",
    unlock_map: "Harita kilidini aç",
    no_go: "Yasak Alan",
    no_mop: "Paspas Yasak",
    virtual_wall: "Sanal Duvar",
    delete_zone: "Yasak Alanı Sil",
    switching_floor: "Kat haritası yükleniyor…"
  },
  // Mode Tabs
  modes: {
    room: "Oda",
    all: "Tümü",
    zone: "Bölge",
    no_go: "Yasak Alan",
    no_mop: "Paspas Yasak"
  },
  // Action Buttons
  actions: {
    clean: "Temizle",
    clean_all: "Tümünü Temizle",
    clean_rooms: "{{count}} Odayı Temizle",
    clean_rooms_plural: "{{count}} Odayı Temizle",
    select_rooms: "Oda Seç",
    select_zone: "Bölge Seç",
    zone_clean: "Bölge Temizliği",
    clean_zones: "{{count}} Bölgeyi Temizle",
    clean_zones_plural: "{{count}} Bölgeyi Temizle",
    save_no_go: "Yasak Alanı Kaydet",
    save_no_go_plural: "{{count}} Yasak Alanı Kaydet",
    save_no_mop: "Paspas Yasak Alanı Kaydet",
    save_no_mop_plural: "{{count}} Paspas Yasak Alanı Kaydet",
    pause: "Duraklat",
    resume: "Devam Et",
    stop: "Şarja Dön",
    stop_and_dock: "Şarja Dön",
    dock: "Şarja Dön"
  },
  // Toast Messages
  toast: {
    selected_room: "{{name}} seçildi",
    deselected_room: "{{name}} seçimi kaldırıldı",
    paused: "Temizlik duraklatıldı",
    stopped: "Temizlik durduruldu",
    docked: "Şarj istasyonuna dönülüyor",
    cleaning_started: "Temizlik başladı",
    resuming: "Temizliğe devam ediliyor",
    starting_full_clean: "Tüm ev temizliği başlatılıyor",
    pausing_vacuum: "Süpürge duraklatılıyor",
    stopping_vacuum: "Süpürge durduruluyor",
    stopping_and_docking: "Durduruluyor ve şarj istasyonuna dönülüyor",
    vacuum_docking: "Süpürge şarj istasyonuna dönüyor",
    starting_room_clean: "Seçili {{count}} oda için temizlik başlatılıyor",
    starting_room_clean_plural: "Seçili {{count}} oda için temizlik başlatılıyor",
    starting_zone_clean: "Bölge temizliği başlatılıyor",
    select_rooms_first: "Lütfen önce temizlenecek odaları seçin",
    cannot_determine_map: "Harita boyutları belirlenemedi",
    select_zone_first: "Lütfen önce haritadan bir bölge seçin",
    zone_saved: "Yasaklı alan kaydedildi",
    no_mop_zone_saved: "Paspas yasak alanı kaydedildi",
    wall_saved: "Sanal duvar kaydedildi",
    zone_deleted: "Yasaklı alan silindi",
    syncing_map: "Harita süpürgeden güncelleniyor…",
    switching_map: "Harita {{name}} olarak değiştiriliyor…",
    map_switch_failed: "Harita değiştirilemedi",
    map_sync_failed: "Harita güncellenemedi",
    operation_failed: "İşlem başarısız: {{error}}"
  },
  // Room Selection Display
  room_display: {
    selected_rooms: "Seçili Odalar:",
    selected_label: "Seçili:",
    cleaning_order_label: "Temizlik sırası:",
    clean_in_order: "Sırayla temizle",
    auto_order: "Otomatik sıra",
    clean_in_order_hint: "Odalar dokunduğunuz numara sırasına göre temizlenir",
    auto_order_hint: "Robot en kısa rotayı otomatik seçer",
    remove_room: "{{name}} seçimini kaldır"
  },
  // Cleaning Mode Button
  cleaning_mode_button: {
    prefix_custom: "Özel: ",
    prefix_cleangenius: "Özel: ",
    view_shortcuts: "Kısayolları görüntüle",
    repeats_tooltip: "Temizlik tur sayısı",
    vac_and_mop: "Süpür & Paspasla",
    mop_after_vac: "Süpürdükten sonra Paspasla",
    vacuum: "Süpür",
    mop: "Paspasla"
  },
  // Cleaning Mode Modal
  cleaning_mode: {
    title: "Temizlik Modu",
    clean_genius: "Standart",
    custom: "Oda Ayarları"
  },
  // Shortcuts Modal
  shortcuts: {
    title: "Kısayollar",
    no_shortcuts: "Kısayol bulunamadı",
    create_hint: "Botslab uygulamasında favori temizlik rutinleriniz için kısayollar oluşturun",
    count: "{{count}} kısayol",
    start: "Başlat",
    manage: "{{name}} Yönet",
    rename: "Yeniden Adlandır",
    delete: "Sil",
    name: "Kısayol adı",
    cancel: "İptal",
    save: "Kaydet",
    working: "İşleniyor…",
    action_failed: "Kısayol işlemi başarısız oldu. Lütfen tekrar deneyin.",
    delete_confirmation: "“{{name}}” silinsin mi? Bu işlem geri alınamaz.",
    unavailable: "Süpürge çevrimdışıyken kısayollar kullanılamaz."
  },
  dock_popup: {
    information: "İstasyon Bilgisi",
    tasks: "İstasyon Görevleri",
    clean_water_tank: "Temiz Su Deposu",
    used_water_tank: "Kirli Su Deposu",
    dust_bag: "Toz Torbası",
    detergent: "Deterjan"
  },
  // Custom Mode
  custom_mode: {
    cleaning_mode_title: "Temizlik Modu",
    suction_power_title: "Emiş Gücü",
    max_plus_description: "Emiş gücü en yüksek seviyeye çıkarılacaktır.",
    wetness_title: "Su Seviyesi",
    mop_pad_humidity_title: "Paspas Nem Seviyesi",
    slightly_dry: "Hafif Kuru",
    moist: "Nemli",
    wet: "Islak",
    water_volume_title: "Su Miktarı",
    water_low: "Düşük",
    water_medium: "Orta",
    water_high: "Yüksek",
    mop_washing_frequency_title: "Paspas yıkama sıklığı",
    route_title: "Rota",
    mop_pressure_title: "Paspas Basıncı",
    mop_temperature_title: "Su Sıcaklığı"
  },
  // Mop pressure levels
  mop_pressure: {
    light: "Hafif",
    normal: "Normal"
  },
  // Mop temperature levels
  mop_temperature: {
    normal: "Normal",
    warm: "Ilık"
  },
  // Customize Cleaning Mode
  customize: {
    title: "Özelleştir",
    description: "Her oda için emiş gücü, su seviyesi ve tur sayısını özelleştirin.",
    set_button: "Ayarla",
    vacuum: "Süpür",
    mop: "Paspas",
    vac_and_mop: "Süpür & Paspas",
    cycles: "Tur",
    apply_to_all: "Tüm Odalara Uygula",
    click_room_hint: "Ayarları değiştirmek için odaya dokunun.",
    intelligent_recommendation: "Akıllı Öneri",
    select_room: "Oda Seç",
    settings_for: "{{room}} Ayarları",
    no_rooms: "Kullanılabilir oda yok"
  },
  // CleanGenius Mode
  cleangenius_mode: {
    cleaning_mode_title: "Temizlik Modu",
    deep_cleaning: "Derinlemesine Temizlik"
  },
  // Header
  header: {
    battery: "Pil",
    status: "Durum",
    area: "Alan",
    time: "Süre"
  },
  // Units
  units: {
    square_meters: "m²",
    minutes: "dk",
    minutes_short: "d",
    percent: "%",
    decibels: "dBm"
  },
  // Suction Levels
  suction_levels: {
    quiet: "Sessiz",
    standard: "Standart",
    medium: "Orta",
    powerful: "Güçlü",
    strong: "Güçlü",
    turbo: "Maksimum",
    max: "Maksimum"
  },
  // Mop Washing Frequency
  mop_washing_frequency: {
    by_room: "Oda başına",
    by_area: "Alana göre",
    by_time: "Süreye göre"
  },
  // Cleaning Routes
  cleaning_routes: {
    quick: "Hızlı",
    standard: "Standart",
    intensive: "Yoğun",
    deep: "Derin"
  },
  // Errors
  errors: {
    entity_not_found: "Varlık bulunamadı: {{entity}}",
    failed_to_load: "Varlık verileri yüklenemedi",
    service_call_failed: "Süpürgeye komut gönderilemedi",
    map_transform_unavailable: "Harita koordinatları kullanılamıyor. Bölge temizliği başlatılamadı.",
    entity_unavailable: "Süpürge kullanılamıyor",
    entity_discovery_failed: "Bu süpürgenin Home Assistant varlıkları yüklenemedi. Bazı kontroller gizlendi."
  },
  // Settings Panel
  settings: {
    title: "Ayarlar",
    consumables: {
      title: "Sarf Malzemeleri",
      main_brush: "Ana Fırça",
      side_brush: "Yan Fırça",
      filter: "Filtre",
      sensor: "Sensör",
      mop_pad: "Paspas Bezi",
      silver_ion: "Gümüş İyon",
      detergent: "Deterjan",
      squeegee: "Silecek",
      tank_filter: "Depo Filtresi",
      onboard_dirty_water_tank: "Dahili Kirli Su Deposu",
      dirty_water_channel: "Kirli Su Kanalı",
      deodorizer: "Koku Giderici",
      wheel: "Tekerlek",
      scale_inhibitor: "Kireç Önleyici",
      fluffing_roller: "Kabarık Silindir",
      roller_mop_filter: "Silindir Paspas Filtresi",
      water_outlet_filter: "Su Çıkış Filtresi",
      remaining: "kaldı",
      reset: "Sıfırla"
    },
    more: {
      title: "Daha Fazla"
    },
    device_info: {
      title: "Cihaz Bilgisi",
      firmware: "Yazılım Sürümü",
      total_area: "Toplam Temizlenen Alan",
      total_time: "Toplam Temizlik Süresi",
      total_cleans: "Toplam Temizlik Sayısı",
      wifi_ssid: "Wi-Fi Ağı",
      wifi_signal: "Sinyal Gücü",
      ip_address: "IP Adresi"
    },
    quick_settings: {
      title: "Hızlı Ayarlar",
      child_lock: "Çocuk Kilidi",
      child_lock_desc: "Cihaz üzerindeki fiziksel tuşları devre dışı bırakır",
      resume_cleaning: "Temizliğe Devam Et",
      resume_cleaning_desc: "Şarj olduktan sonra temizliğe otomatik devam eder",
      dnd: "Rahatsız Etmeyin (DND)",
      dnd_desc: "Belirli saatlerde ses ve ışığı kısar",
      dnd_start: "Başlangıç Saati",
      dnd_end: "Bitiş Saati",
      dnd_disable_resume: "Devam Etmeyi Engelle",
      dnd_disable_resume_desc: "DND sırasında temizliğe devam etmez",
      dnd_disable_auto_empty: "Otomatik Boşaltmayı Engelle",
      dnd_disable_auto_empty_desc: "DND sırasında otomatik toz boşaltmaz",
      dnd_reduce_volume: "Sesi Azalt",
      dnd_reduce_volume_desc: "DND sırasında cihaz sesini düşürür"
    },
    volume: {
      title: "Ses & Bildirim",
      volume: "Ses Seviyesi",
      test_sound: "Konum Bul",
      muted: "Sessiz",
      voice_assistant: "Sesli Bildirim",
      voice_assistant_desc: "Sesli uyarı ve bildirimleri etkinleştir",
      voice_language: "Ses Dili",
      voice_language_desc: "Sesli uyarıların dili",
      streaming_voice_prompt: "Canlı Sesli Bildirim",
      streaming_voice_prompt_desc: "Temizlik sırasında anlık sesli geri bildirim"
    },
    carpet: {
      title: "Halı Ayarları",
      carpet_recognition: "Halı Algılama",
      carpet_recognition_desc: "Halıları otomatik olarak algılar",
      carpet_avoidance: "Halıdan Kaçınma",
      carpet_avoidance_desc: "Paspas yaparken halılardan uzak durur",
      clean_carpets_first: "Önce Halıları Temizle",
      clean_carpets_first_desc: "Paspaslamadan önce halıları süpürür",
      carpet_boost: "Halı Güçlendirici",
      carpet_boost_desc: "Halılarda emiş gücünü otomatik artırır",
      intensive_cleaning: "Yoğun Temizlik",
      intensive_cleaning_desc: "Halılarda ekstra tur ile derinlemesine temizlik",
      side_brush_rotate: "Yan Fırça Dönüşü",
      side_brush_rotate_desc: "Halılarda yan fırçayı döndürür",
      sensitivity: "Halı Algılama Hassasiyeti",
      sensitivity_desc: "Halı algılama hassasiyet düzeyi",
      sensitivity_low: "Düşük",
      sensitivity_medium: "Orta",
      sensitivity_high: "Yüksek",
      cleaning_mode: "Halı Temizlik Modu",
      cleaning_mode_desc: "Temizlik sırasında halılara uygulanacak işlem",
      mode_vacuum: "Süpür",
      mode_vacuum_and_mop: "Süpür & Paspas",
      mode_avoidance: "Kaçın",
      mode_ignore: "Yok Say",
      vacuum_mode: "Süpürme Modu",
      vacuum_adaptation: "Paspası Kaldır",
      vacuum_remove_mop: "Paspası Çıkar"
    },
    floor: {
      title: "Zemin Ayarları",
      obstacle_avoidance: "Engel Kaçınma",
      obstacle_avoidance_desc: "Engellerden kaçınmak için sensörleri kullanır",
      collision_avoidance: "Çarpışma Önleme",
      collision_avoidance_desc: "Duvar ve mobilyaların yakınında yavaşlar",
      auto_mount_mop: "Otomatik Paspas Takma",
      auto_mount_mop_desc: "Gerektiğinde paspas aparatını otomatik takar",
      auto_recleaning: "Otomatik Yeniden Temizleme",
      auto_recleaning_desc: "Gerektiğinde kaçırılan bölgeleri tekrar temizler",
      recleaning_off: "Kapalı",
      recleaning_in_deep_mode: "Derin Modda",
      recleaning_in_all_modes: "Tüm Modlarda",
      stain_avoidance: "Leke Kaçınma",
      stain_avoidance_desc: "Algılanan lekelerden kaçınır",
      tight_mopping: "Kenar Paspaslama",
      tight_mopping_desc: "Duvar ve kenarlara daha yakın paspaslar",
      floor_direction_cleaning: "Zemin Yönünde Temizlik",
      floor_direction_cleaning_desc: "Parke çizgileri boyunca temizler",
      large_particles_boost: "Büyük Parçacık Güçlendirici",
      large_particles_boost_desc: "Büyük kırıntılar için emişi artırır",
      pet_focused_cleaning: "Evcil Hayvan Odaklı Temizlik",
      pet_focused_cleaning_desc: "Evcil hayvan alanlarında ekstra temizlik",
      low_lying_area_frequency: "Alçak Alan Sıklığı",
      low_lying_area_frequency_desc: "Mobilya altı gibi alçak alanları temizleme sıklığı"
    },
    edge_corner: {
      title: "Kenar & Köşe",
      side_reach: "Kenara Ulaşma",
      side_reach_desc: "Kenarlara ulaşmak için yan fırçayı uzatır",
      mop_extend: "Paspas Uzatma",
      mop_extend_desc: "Kenar ve köşeleri temizlemek için paspası dışa uzatır",
      gap_cleaning: "Boşluk Temizliği",
      gap_cleaning_desc: "Mobilyalar arasındaki dar boşlukları temizler",
      mopping_under: "Mobilya Altı Paspaslama",
      mopping_under_desc: "Alçak mobilyaların altını temizlemek için paspası uzatır",
      extend_frequency: "Uzatma Sıklığı",
      extend_frequency_desc: "Kenar temizliği için paspasın ne sıklıkla uzatılacağı",
      frequency_standard: "Standart",
      frequency_intelligent: "Akıllı",
      frequency_high: "Yüksek"
    },
    dock: {
      title: "İstasyon Ayarları",
      self_clean: "Kendi Kendini Temizleme",
      self_clean_desc: "Temizlik sonrası paspası otomatik yıkar",
      auto_empty_mode: "Otomatik Boşaltma Modu",
      auto_empty_mode_desc: "Toz haznesinin ne zaman otomatik boşaltılacağı",
      auto_empty_frequency: "Otomatik Boşaltma Sıklığı",
      auto_empty_frequency_desc: "Kaç temizlikte bir boşaltılacağı",
      empty_off: "Kapalı",
      empty_standard: "Standart",
      empty_high_frequency: "Yüksek Sıklık",
      empty_low_frequency: "Düşük Sıklık",
      auto_detergent: "Otomatik Deterjan Ekleme",
      auto_detergent_desc: "Yıkama sırasında otomatik deterjan ekler",
      mop_washing_with_detergent: "Deterjanlı Paspas Yıkama",
      mop_washing_with_detergent_desc: "Paspası yıkarken deterjan kullanır",
      mopping_with_detergent: "Deterjanlı Paspaslama",
      mopping_with_detergent_desc: "Paspas yaparken deterjan kullanır",
      water_electrolysis: "Su Elektrolizi",
      water_electrolysis_desc: "Elektroliz ile suyu sterilize eder",
      auto_water_refilling: "Otomatik Su Doldurma",
      auto_water_refilling_desc: "Temiz su tankını otomatik doldurur",
      auto_dust_collecting: "Otomatik Toz Toplama",
      auto_dust_collecting_desc: "Temizlikten sonra toz haznesini otomatik boşaltır",
      smart_washing: "Akıllı Paspas Yıkama",
      smart_washing_desc: "Kirlilik seviyesine göre yıkamayı ayarlar",
      mop_wash_level: "Paspas Yıkama Seviyesi",
      mop_wash_level_desc: "Paspas bezi yıkama yoğunluğu",
      washing_mode: "Yıkama Modu",
      washing_mode_desc: "Paspas bezi yıkama yoğunluğu",
      washing_light: "Hafif",
      washing_standard: "Standart",
      washing_deep: "Derin",
      water_temperature: "Su Sıcaklığı",
      water_temperature_desc: "Paspas yıkama suyu sıcaklığı",
      temp_normal: "Normal",
      temp_mild: "Ilık",
      temp_warm: "Sıcak",
      temp_hot: "Çok Sıcak",
      auto_drying: "Otomatik Kurutma",
      auto_drying_desc: "Temizlik sonrasında paspası otomatik kurutur",
      drying_time: "Kurutma Süresi",
      drying_time_desc: "Paspas kurutma süresi",
      auto_rewashing: "Otomatik Yeniden Yıkama",
      auto_rewashing_desc: "Paspas kirliyse otomatik olarak tekrar yıkar",
      rewashing_off: "Kapalı",
      rewashing_in_deep_mode: "Derin Modda",
      rewashing_in_all_modes: "Tüm Modlarda",
      off_peak_charging: "Yoğun Olmayan Saatlerde Şarj",
      off_peak_charging_desc: "Enerji tasarrufu için yoğun olmayan saatlerde şarj eder",
      off_peak_charging_start: "Başlangıç Saati",
      off_peak_charging_end: "Bitiş Saati",
      station_cleaning: "İstasyon Temizliği",
      station_cleaning_desc: "Ana istasyonu temizler",
      clean_now: "Şimdi Temizle",
      self_repair: "Kendi Kendini Onarma",
      self_repair_desc: "İstasyon arıza tespitini çalıştırır",
      repair_now: "Onar",
      scraper_frequency: "Sıyırıcı Sıklığı",
      scraper_frequency_desc: "Kauçuk sıyırıcının ne sıklıkla temizleneceği"
    },
    ai_detection: {
      title: "Yapay Zeka & Algılama",
      intelligent_recognition: "Akıllı Tanıma",
      intelligent_recognition_desc: "Yapay zeka destekli ortam algılama",
      ai_obstacle_detection: "Yapay Zeka Engel Algılama",
      ai_obstacle_detection_desc: "Engelleri tanımak ve kaçınmak için yapay zeka kullanır",
      fuzzy_obstacle_detection: "Belirsiz Engel Algılama",
      fuzzy_obstacle_detection_desc: "Yumuşak veya net olmayan engelleri algılar",
      ai_obstacle_image_upload: "Engel Görseli Yükleme",
      ai_obstacle_image_upload_desc: "Analiz için engel görselleri yükler",
      ai_obstacle_picture: "Engel Fotoğrafı",
      ai_obstacle_picture_desc: "Algılanan engellerin fotoğrafını çeker",
      ai_pet_detection: "Evcil Hayvan Algılama",
      ai_pet_detection_desc: "Evcil hayvanları algılar ve onlardan kaçınır",
      ai_pet_avoidance: "Evcil Hayvandan Kaçınma",
      ai_pet_avoidance_desc: "Algılanan evcil hayvanlardan aktif olarak kaçınır",
      pet_focused_detection: "Evcil Hayvan Odaklı Algılama",
      pet_focused_detection_desc: "Evcil hayvan alanları için gelişmiş algılama",
      pet_picture: "Evcil Hayvan Fotoğrafı",
      pet_picture_desc: "Algılanan evcil hayvanların fotoğrafını çeker",
      ai_human_detection: "İnsan Algılama",
      ai_human_detection_desc: "İnsanları algılar ve onlardan kaçınır",
      human_follow: "İnsan Takibi",
      human_follow_desc: "İnteraktif temizlik için insanları takip eder",
      ai_furniture_detection: "Mobilya Algılama",
      ai_furniture_detection_desc: "Mobilyaları algılar ve etrafında dolaşır",
      ai_fluid_detection: "Sıvı Algılama",
      ai_fluid_detection_desc: "Sıvıları algılar ve onlardan kaçınır",
      fill_light: "Dolgu Işığı",
      fill_light_desc: "Daha iyi algılama için dolgu ışığı kullanır",
      camera_light_auto: "Otomatik Kamera Işığı",
      camera_light_auto_desc: "Kamera ışığı parlaklığını otomatik ayarlar",
      camera_light_brightness: "Kamera Işığı Parlaklığı",
      camera_light_brightness_desc: "Manuel kamera ışığı parlaklık seviyesi"
    },
    station_controls: {
      title: "İstasyon Kontrolleri",
      self_clean: "Kendi Kendini Temizleme",
      self_clean_desc: "Paspas yıkama döngüsünü başlat",
      manual_drying: "Manuel Kurutma",
      manual_drying_desc: "Paspas kurutma döngüsünü başlat",
      water_tank_draining: "Su Deposunu Boşalt",
      water_tank_draining_desc: "Kirli suyu depodan tahliye et",
      base_station_cleaning: "İstasyonu Temizle",
      base_station_cleaning_desc: "Ana istasyonu temizle",
      empty_water_tank: "Su Tankını Boşalt",
      empty_water_tank_desc: "Su toplama tankını boşalt",
      start_auto_empty: "Otomatik Boşalt",
      start_auto_empty_desc: "Otomatik toz boşaltmayı başlat",
      start_recleaning: "Yeniden Temizle",
      start_recleaning_desc: "Kaçırılan alanları yeniden temizlemeyi başlat",
      clear_warning: "Uyarıyı Temizle",
      clear_warning_desc: "Mevcut uyarı mesajlarını temizle"
    },
    map: {
      title: "Harita Ayarları",
      multi_floor: "Çok Katlı Harita",
      multi_floor_desc: "Çoklu kat harita desteğini etkinleştir",
      rotation: "Harita Döndürme",
      rotation_desc: "Harita yönünü döndür",
      mapping_actions: "Haritalama İşlemleri",
      start_mapping: "Haritalamayı Başlat",
      start_fast_mapping: "Hızlı Haritalama"
    }
  }
}, Vl = {
  en: Kx,
  tr: Vx
}, Jp = new Set(Object.keys(Vl)), qx = {
  en: "en",
  tr: "tr"
};
function Xx(n) {
  return n.trim().toLowerCase().replace(/_/g, "-");
}
function ed(n) {
  if (!n) return "en";
  const o = Xx(n);
  if (Jp.has(o)) return o;
  const i = o.split("-")[0];
  return Jp.has(i) ? i : "en";
}
function $x(n, o) {
  return ed(n && n !== "auto" ? n : o);
}
function Px(n, o) {
  return !n || n === "auto" ? o?.trim() ? o : "en" : qx[ed(n)];
}
const is = "botslab_vacuum";
function Ix(n) {
  return `component.${is}.entity.sensor.state.state.${n}`;
}
function eg(n) {
  return `component.${is}.entity.sensor.error_code.state.${n}`;
}
function Fx(n, o) {
  return `component.${is}.entity.${n}.${o}.name`;
}
function oh(n) {
  return n ? n.charAt(0).toUpperCase() + n.slice(1).replace(/_/g, " ") : "";
}
function Il(n, o) {
  const i = n[o];
  return typeof i == "string" && i.length > 0 ? i : null;
}
function Qx(n, o) {
  return Il(n, Ix(o)) ?? oh(o);
}
function Wx(n, o, i) {
  if (o && o !== "0" && o !== "unknown") {
    const l = Il(n, eg(o));
    if (l) return l;
  }
  return typeof i == "string" && i.trim() && i !== "Normal" ? i.trim() : o && o !== "0" ? Il(n, eg(o)) ?? oh(o) : null;
}
function Jx({
  resources: n,
  platform: o,
  key: i,
  friendlyName: l,
  chromeLabel: s
}) {
  const u = o === "attribute" ? null : Il(n, Fx(o, i)), m = l?.trim() ? l : null;
  return u ?? m ?? s;
}
async function ek(n, o) {
  return (await n({
    type: "frontend/get_translations",
    language: o,
    category: "entity",
    integration: [is]
  })).resources ?? {};
}
function tk(n, o) {
  return o ? Object.entries(o).reduce((i, [l, s]) => i.replace(new RegExp(`{{${l}}}`, "g"), String(s)), n) : n;
}
function tg(n, o) {
  return o.split(".").reduce((i, l) => {
    if (i && typeof i == "object" && l in i)
      return i[l];
  }, n);
}
function nk(n = "en") {
  const o = Vl[n] || Vl.en, i = Vl.en;
  return function(s, u) {
    let m = tg(o, s);
    return typeof m != "string" && (m = tg(i, s)), typeof m != "string" ? (ge.warn(`Translation key not found: ${s}`), s) : tk(m, u);
  };
}
function ak(n, o) {
  return o === 0 ? n("actions.select_rooms") : n(o === 1 ? "actions.clean_rooms" : "actions.clean_rooms_plural", { count: String(o) });
}
const ok = [];
function ih(n) {
  return ok.includes(n);
}
function Ze(n) {
  const o = N.useContext(bd), i = n ?? o?.language ?? "en", l = N.useMemo(() => nk(i), [i]);
  return {
    t: l,
    getRoomCountTranslation: (s) => ak(l, s)
  };
}
function ik(n, o, i, l) {
  if (![n, o, i, l].every((_) => Number.isFinite(_) && _ > 0))
    return null;
  const s = Math.min(n / i, o / l), u = i * s, m = l * s;
  return { left: (n - u) / 2, top: (o - m) / 2, width: u, height: m };
}
const ng = 5e4;
function wd(n, o, i, l) {
  if (!o)
    return { ok: !1, reason: "no_transform" };
  if (!o.commandSafe)
    return { ok: !1, reason: "estimated_transform" };
  if (!Number.isFinite(i) || !Number.isFinite(l) || i <= 0 || l <= 0)
    return { ok: !1, reason: "invalid_coordinates" };
  const s = Math.min(n.x1, n.x2) / 100 * i, u = Math.max(n.x1, n.x2) / 100 * i, m = Math.min(n.y1, n.y2) / 100 * l, _ = Math.max(n.y1, n.y2) / 100 * l, p = [
    o.mapToVacuum({ x: s, y: m }),
    o.mapToVacuum({ x: u, y: m }),
    o.mapToVacuum({ x: u, y: _ }),
    o.mapToVacuum({ x: s, y: _ })
  ];
  if (p.some((C) => !Number.isFinite(C.x) || !Number.isFinite(C.y)))
    return { ok: !1, reason: "invalid_coordinates" };
  const g = Math.round(Math.min(...p.map((C) => C.x))), v = Math.round(Math.min(...p.map((C) => C.y))), b = Math.round(Math.max(...p.map((C) => C.x))), x = Math.round(Math.max(...p.map((C) => C.y))), k = b - g, w = x - v;
  return k <= 0 || w <= 0 || k > ng || w > ng ? { ok: !1, reason: "unsafe_zone" } : { ok: !0, zone: { x1: g, y1: v, x2: b, y2: x } };
}
function rk(n, o, i, l) {
  const s = [];
  for (const u of n) {
    const m = wd(u, o, i, l);
    if (!m.ok) return m;
    s.push([m.zone.x1, m.zone.y1, m.zone.x2, m.zone.y2]);
  }
  return { ok: !0, zones: s };
}
async function ya(n, o, i, l, s, u) {
  try {
    return await n.callService(o, i, l), !0;
  } catch (m) {
    return ge.error(`Service call failed: ${o}.${i}`, m), s && u && s(u), !1;
  }
}
function lk({
  hass: n,
  entityId: o,
  mapEntityId: i,
  mapTransform: l,
  onSuccess: s,
  onError: u
}) {
  const { t: m } = Ze(), _ = N.useCallback(async () => {
    ge.debug("Vacuum", "Start full clean", o), await ya(
      n,
      "vacuum",
      "start",
      { entity_id: o },
      u,
      m("errors.service_call_failed")
    ) && s?.(m("toast.starting_full_clean"));
  }, [n, o, s, u, m]), p = N.useCallback(async () => {
    ge.debug("Vacuum", "Resume", o), await ya(
      n,
      "vacuum",
      "start",
      { entity_id: o },
      u,
      m("errors.service_call_failed")
    ) && s?.(m("toast.resuming"));
  }, [n, o, s, u, m]), g = N.useCallback(async () => {
    ge.debug("Vacuum", "Pause", o), await ya(
      n,
      "vacuum",
      "pause",
      { entity_id: o },
      u,
      m("errors.service_call_failed")
    ) && s?.(m("toast.pausing_vacuum"));
  }, [n, o, s, u, m]), v = N.useCallback(
    async (M = "stop_and_dock") => {
      ge.debug("Vacuum", "Stop & Return to dock", { entityId: o }), await ya(
        n,
        "vacuum",
        "return_to_base",
        { entity_id: o },
        u,
        m("errors.service_call_failed")
      ) && s?.(m("toast.stopping_and_docking"));
    },
    [n, o, s, u, m]
  ), b = N.useCallback(async () => {
    ge.debug("Vacuum", "Return to dock", o), await ya(
      n,
      "vacuum",
      "return_to_base",
      { entity_id: o },
      u,
      m("errors.service_call_failed")
    ) && s?.(m("toast.vacuum_docking"));
  }, [n, o, s, u, m]), x = N.useCallback(
    async (M, A, H = 1, j, L = !0) => {
      ge.debug("Vacuum", "Clean segments", { entityId: o, segments: M, count: A, repeats: H, roomsConfig: j, cleanInOrder: L });
      const B = {
        entity_id: o,
        room_ids: M,
        repeat_times: H,
        auto_order: !L
      };
      j && Object.keys(j).length > 0 && (B.rooms_config = j), await ya(
        n,
        "botslab_vacuum",
        "clean_rooms",
        B,
        u,
        m("errors.service_call_failed")
      ) && s?.(m(A === 1 ? "toast.starting_room_clean" : "toast.starting_room_clean_plural", { count: String(A) }));
    },
    [n, o, s, u, m]
  ), k = N.useCallback(
    async (M, A, H, j = 1) => {
      ge.debug("Vacuum", "Clean zones - input:", {
        uiZones: M,
        imageWidth: A,
        imageHeight: H,
        mapEntityId: i,
        repeats: j,
        transformSource: l?.source
      });
      const L = rk(M, l, A, H);
      if (!L.ok) {
        ge.warn("Vacuum", "Zone conversion blocked", {
          reason: L.reason,
          mapEntityId: i,
          transformSource: l?.source
        }), u?.(m("errors.map_transform_unavailable"));
        return;
      }
      ge.debug("Vacuum", "Clean zones - converted:", L.zones), await ya(
        n,
        "botslab_vacuum",
        "clean_zone",
        {
          entity_id: o,
          zones: L.zones,
          repeat_times: j
        },
        u,
        m("errors.service_call_failed")
      ) && s?.(m("toast.starting_zone_clean"));
    },
    [n, o, i, l, s, u, m]
  ), w = N.useCallback(
    async (M, A, H, j) => {
      if (M.length === 0)
        return u?.(m("toast.select_zone_first")), !1;
      for (const L of M) {
        const B = wd(L, l, A, H);
        if (!B.ok)
          return u?.(m("errors.map_transform_unavailable")), !1;
        if (!await ya(
          n,
          "botslab_vacuum",
          "add_no_go_zone",
          {
            entity_id: o,
            zone_type: j,
            x1: B.zone.x1,
            y1: B.zone.y1,
            x2: B.zone.x2,
            y2: B.zone.y2
          },
          u,
          m("errors.service_call_failed")
        )) return !1;
      }
      return s?.(m(j === "mop" ? "toast.no_mop_zone_saved" : "toast.zone_saved")), !0;
    },
    [n, o, l, s, u, m]
  ), C = N.useCallback(
    async (M, A, H, j, L, B = 1, J, V = !0) => {
      switch (ge.debug("Vacuum", "Handle clean", {
        mode: M,
        selectedRooms: Array.from(A.entries()),
        selectedZones: H,
        imageWidth: j,
        imageHeight: L,
        repeats: B,
        roomsConfig: J,
        cleanInOrder: V
      }), M) {
        case "all":
          await _();
          break;
        case "room":
          A.size > 0 ? await x(
            Array.from(A.keys()),
            A.size,
            B,
            J,
            V
          ) : (ge.debug("Vacuum", "No rooms selected"), s?.(m("toast.select_rooms_first")));
          break;
        case "zone":
          H.length > 0 && j && L ? await k(H, j, L, B) : H.length > 0 ? (ge.debug("Vacuum", "Zones selected but no image dimensions"), s?.(m("toast.cannot_determine_map"))) : (ge.debug("Vacuum", "No zone selected"), s?.(m("toast.select_zone_first")));
          break;
      }
    },
    [_, x, k, s, m]
  );
  return {
    handleStart: _,
    handleResume: p,
    handlePause: g,
    handleStop: v,
    handleDock: b,
    handleCleanSegments: x,
    handleCleanZone: k,
    handleSaveNoGoZone: w,
    handleClean: C
  };
}
function sk(n = 3e3) {
  const [o, i] = N.useState(null);
  N.useEffect(() => {
    if (o) {
      const u = setTimeout(() => i(null), n);
      return () => clearTimeout(u);
    }
  }, [o, n]);
  const l = N.useCallback((u) => {
    i(u);
  }, []), s = N.useCallback(() => {
    i(null);
  }, []);
  return {
    toast: o,
    showToast: l,
    hideToast: s
  };
}
const ck = /* @__PURE__ */ new Set(["unknown", "unavailable", "none"]);
function rh(n) {
  return ck.has(n.trim().toLowerCase());
}
function wn(n) {
  return Array.isArray(n) ? n.filter((o) => typeof o == "string" && !rh(o)) : [];
}
function lh(n, o) {
  return n.length === o.length && n.every((i, l) => i === o[l]);
}
function sh(n) {
  const o = wn(n.selectOptions);
  if (o.length > 0)
    return { options: o, clicksEnabled: !0, rememberedOptions: o };
  const i = n.rememberedOptions.length > 0 ? [...n.rememberedOptions] : wn(n.attributeList);
  return { options: i, clicksEnabled: !1, rememberedOptions: i };
}
function uk(n) {
  const o = sh(n);
  if (n.cleaning) {
    const i = wn(n.fanSpeedList);
    return {
      options: i,
      clicksEnabled: i.length > 0,
      rememberedOptions: o.rememberedOptions,
      highlight: n.fanSpeed,
      sendFanSpeed: !0
    };
  }
  return {
    ...o,
    highlight: n.maxSuctionPower ? "" : n.suctionLevel,
    sendFanSpeed: !1
  };
}
function er(n) {
  return n ? {
    value: rh(n.state) ? null : n.state,
    options: wn(n.attributes.options)
  } : { value: null, options: [] };
}
function dn(n, o) {
  const i = o ? n.states[o] : void 0, l = !!i, s = i ? i.state !== "unavailable" : !1, u = l && !s;
  return {
    entity: i,
    exists: l,
    available: s,
    state: i?.state,
    isOn: i?.state === "on",
    disabled: !l || !s,
    unavailable: u,
    attributes: i?.attributes ?? {}
  };
}
function Nt(n) {
  return n.trim().toLowerCase().replace(/[\s-]+/g, "_");
}
function qn(n) {
  return n.trim().split(/[_\s-]+/).filter(Boolean).map((o) => o.charAt(0).toUpperCase() + o.slice(1).toLowerCase()).join(" ");
}
const ag = {
  sweeping_and_mopping: "cleaning_mode_button.vac_and_mop",
  vacuum_and_mop: "cleaning_mode_button.vac_and_mop",
  mopping_after_sweeping: "cleaning_mode_button.mop_after_vac",
  mop_after_vacuum: "cleaning_mode_button.mop_after_vac",
  sweeping: "cleaning_mode_button.vacuum",
  vacuum_only: "cleaning_mode_button.vacuum",
  vacuum: "cleaning_mode_button.vacuum",
  mopping: "cleaning_mode_button.mop",
  mop_only: "cleaning_mode_button.mop",
  mop: "cleaning_mode_button.mop",
  customize: "customize.title"
}, dk = {
  sweeping_and_mopping: "Vac & Mop",
  vacuum_and_mop: "Vac & Mop",
  mopping_after_sweeping: "Mop after Vac",
  mop_after_vacuum: "Mop after Vac",
  sweeping: "Vac",
  vacuum_only: "Vac",
  vacuum: "Vac",
  mopping: "Mop",
  mop_only: "Mop",
  mop: "Mop",
  customize: "Customize"
};
function ch(n, o) {
  const i = Nt(n);
  return o && ag[i] ? o(ag[i]) : dk[i] ?? qn(n);
}
const mk = {
  quiet: { key: "suction_levels.quiet", fallback: "Quiet" },
  silent: { key: "suction_levels.quiet", fallback: "Quiet" },
  standard: { key: "suction_levels.standard", fallback: "Standard" },
  medium: { key: "suction_levels.medium", fallback: "Medium" },
  powerful: { key: "suction_levels.powerful", fallback: "Powerful" },
  strong: { key: "suction_levels.strong", fallback: "Turbo" },
  turbo: { key: "suction_levels.turbo", fallback: "Max" },
  max: { key: "suction_levels.max", fallback: "Max" }
};
function uh(n, o) {
  const i = mk[Nt(n)];
  return i ? o ? o(i.key) : i.fallback : qn(n);
}
function dh(n) {
  switch (Nt(n)) {
    case "sweeping":
    case "vacuum_only":
    case "vacuum":
      return ox;
    case "mopping":
    case "mop_only":
    case "mop":
      return ix;
    case "sweeping_and_mopping":
    case "vacuum_and_mop":
      return Ju;
    case "mopping_after_sweeping":
    case "mop_after_vacuum":
      return rx;
    case "customize":
      return th;
    default:
      return Ju;
  }
}
function mh(n) {
  switch (Nt(n)) {
    case "quiet":
    case "silent":
    case "gentle":
    case "low":
      return lx;
    case "standard":
    case "normal":
    case "auto":
      return $p;
    case "medium":
    case "strong":
    case "powerful":
    case "high":
      return sx;
    case "turbo":
    case "max":
    case "max_plus":
      return cx;
    default:
      return $p;
  }
}
function fk(n) {
  switch (Nt(n)) {
    case "quick":
      return mx;
    case "standard":
      return Ip;
    case "intensive":
      return fx;
    case "deep":
      return _x;
    default:
      return Ip;
  }
}
function _k(n) {
  switch (Nt(n)) {
    case "by_area":
      return Pp;
    case "by_time":
      return ux;
    case "by_room":
      return dx;
    default:
      return Pp;
  }
}
function fh(n) {
  switch (Nt(n)) {
    case "low":
    case "slightly_dry":
      return gx;
    case "medium":
    case "moist":
      return hx;
    case "high":
    case "wet":
      return vx;
    default:
      return px;
  }
}
function pk(n, o) {
  const i = Nt(n);
  if (o)
    switch (i) {
      case "low":
        return o("custom_mode.water_low");
      case "medium":
        return o("custom_mode.water_medium");
      case "high":
        return o("custom_mode.water_high");
    }
  return qn(n);
}
function gk(n) {
  return fh(n);
}
function hk(n, o) {
  const i = Nt(n);
  if (o)
    switch (i) {
      case "slightly_dry":
        return o("custom_mode.slightly_dry");
      case "moist":
        return o("custom_mode.moist");
      case "wet":
        return o("custom_mode.wet");
    }
  return qn(n);
}
function $(n, o, i) {
  function l(_, p) {
    if (_._zod || Object.defineProperty(_, "_zod", {
      value: {
        def: p,
        constr: m,
        traits: /* @__PURE__ */ new Set()
      },
      enumerable: !1
    }), _._zod.traits.has(n))
      return;
    _._zod.traits.add(n), o(_, p);
    const g = m.prototype, v = Object.keys(g);
    for (let b = 0; b < v.length; b++) {
      const x = v[b];
      x in _ || (_[x] = g[x].bind(_));
    }
  }
  const s = i?.Parent ?? Object;
  class u extends s {
  }
  Object.defineProperty(u, "name", { value: n });
  function m(_) {
    var p;
    const g = i?.Parent ? new u() : this;
    l(g, _), (p = g._zod).deferred ?? (p.deferred = []);
    for (const v of g._zod.deferred)
      v();
    return g;
  }
  return Object.defineProperty(m, "init", { value: l }), Object.defineProperty(m, Symbol.hasInstance, {
    value: (_) => i?.Parent && _ instanceof i.Parent ? !0 : _?._zod?.traits?.has(n)
  }), Object.defineProperty(m, "name", { value: n }), m;
}
class Go extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class _h extends Error {
  constructor(o) {
    super(`Encountered unidirectional transform during encode: ${o}`), this.name = "ZodEncodeError";
  }
}
const ph = {};
function ka(n) {
  return ph;
}
function gh(n) {
  const o = Object.values(n).filter((l) => typeof l == "number");
  return Object.entries(n).filter(([l, s]) => o.indexOf(+l) === -1).map(([l, s]) => s);
}
function td(n, o) {
  return typeof o == "bigint" ? o.toString() : o;
}
function Ed(n) {
  return {
    get value() {
      {
        const o = n();
        return Object.defineProperty(this, "value", { value: o }), o;
      }
    }
  };
}
function Td(n) {
  return n == null;
}
function zd(n) {
  const o = n.startsWith("^") ? 1 : 0, i = n.endsWith("$") ? n.length - 1 : n.length;
  return n.slice(o, i);
}
function vk(n, o) {
  const i = (n.toString().split(".")[1] || "").length, l = o.toString();
  let s = (l.split(".")[1] || "").length;
  if (s === 0 && /\d?e-\d?/.test(l)) {
    const p = l.match(/\d?e-(\d?)/);
    p?.[1] && (s = Number.parseInt(p[1]));
  }
  const u = i > s ? i : s, m = Number.parseInt(n.toFixed(u).replace(".", "")), _ = Number.parseInt(o.toFixed(u).replace(".", ""));
  return m % _ / 10 ** u;
}
const og = /* @__PURE__ */ Symbol("evaluating");
function Ke(n, o, i) {
  let l;
  Object.defineProperty(n, o, {
    get() {
      if (l !== og)
        return l === void 0 && (l = og, l = i()), l;
    },
    set(s) {
      Object.defineProperty(n, o, {
        value: s
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function Qa(n, o, i) {
  Object.defineProperty(n, o, {
    value: i,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Ea(...n) {
  const o = {};
  for (const i of n) {
    const l = Object.getOwnPropertyDescriptors(i);
    Object.assign(o, l);
  }
  return Object.defineProperties({}, o);
}
function ig(n) {
  return JSON.stringify(n);
}
function yk(n) {
  return n.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const hh = "captureStackTrace" in Error ? Error.captureStackTrace : (...n) => {
};
function Fl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
const bk = Ed(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const n = Function;
    return new n(""), !0;
  } catch {
    return !1;
  }
});
function Vo(n) {
  if (Fl(n) === !1)
    return !1;
  const o = n.constructor;
  if (o === void 0 || typeof o != "function")
    return !0;
  const i = o.prototype;
  return !(Fl(i) === !1 || Object.prototype.hasOwnProperty.call(i, "isPrototypeOf") === !1);
}
function vh(n) {
  return Vo(n) ? { ...n } : Array.isArray(n) ? [...n] : n;
}
const xk = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function qo(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ta(n, o, i) {
  const l = new n._zod.constr(o ?? n._zod.def);
  return (!o || i?.parent) && (l._zod.parent = n), l;
}
function he(n) {
  const o = n;
  if (!o)
    return {};
  if (typeof o == "string")
    return { error: () => o };
  if (o?.message !== void 0) {
    if (o?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    o.error = o.message;
  }
  return delete o.message, typeof o.error == "string" ? { ...o, error: () => o.error } : o;
}
function kk(n) {
  return Object.keys(n).filter((o) => n[o]._zod.optin === "optional" && n[o]._zod.optout === "optional");
}
const Sk = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function wk(n, o) {
  const i = n._zod.def, l = i.checks;
  if (l && l.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const u = Ea(n._zod.def, {
    get shape() {
      const m = {};
      for (const _ in o) {
        if (!(_ in i.shape))
          throw new Error(`Unrecognized key: "${_}"`);
        o[_] && (m[_] = i.shape[_]);
      }
      return Qa(this, "shape", m), m;
    },
    checks: []
  });
  return Ta(n, u);
}
function Ek(n, o) {
  const i = n._zod.def, l = i.checks;
  if (l && l.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const u = Ea(n._zod.def, {
    get shape() {
      const m = { ...n._zod.def.shape };
      for (const _ in o) {
        if (!(_ in i.shape))
          throw new Error(`Unrecognized key: "${_}"`);
        o[_] && delete m[_];
      }
      return Qa(this, "shape", m), m;
    },
    checks: []
  });
  return Ta(n, u);
}
function Tk(n, o) {
  if (!Vo(o))
    throw new Error("Invalid input to extend: expected a plain object");
  const i = n._zod.def.checks;
  if (i && i.length > 0) {
    const u = n._zod.def.shape;
    for (const m in o)
      if (Object.getOwnPropertyDescriptor(u, m) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const s = Ea(n._zod.def, {
    get shape() {
      const u = { ...n._zod.def.shape, ...o };
      return Qa(this, "shape", u), u;
    }
  });
  return Ta(n, s);
}
function zk(n, o) {
  if (!Vo(o))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const i = Ea(n._zod.def, {
    get shape() {
      const l = { ...n._zod.def.shape, ...o };
      return Qa(this, "shape", l), l;
    }
  });
  return Ta(n, i);
}
function Nk(n, o) {
  const i = Ea(n._zod.def, {
    get shape() {
      const l = { ...n._zod.def.shape, ...o._zod.def.shape };
      return Qa(this, "shape", l), l;
    },
    get catchall() {
      return o._zod.def.catchall;
    },
    checks: []
    // delete existing checks
  });
  return Ta(n, i);
}
function Ak(n, o, i) {
  const s = o._zod.def.checks;
  if (s && s.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  const m = Ea(o._zod.def, {
    get shape() {
      const _ = o._zod.def.shape, p = { ..._ };
      if (i)
        for (const g in i) {
          if (!(g in _))
            throw new Error(`Unrecognized key: "${g}"`);
          i[g] && (p[g] = n ? new n({
            type: "optional",
            innerType: _[g]
          }) : _[g]);
        }
      else
        for (const g in _)
          p[g] = n ? new n({
            type: "optional",
            innerType: _[g]
          }) : _[g];
      return Qa(this, "shape", p), p;
    },
    checks: []
  });
  return Ta(o, m);
}
function Ck(n, o, i) {
  const l = Ea(o._zod.def, {
    get shape() {
      const s = o._zod.def.shape, u = { ...s };
      if (i)
        for (const m in i) {
          if (!(m in u))
            throw new Error(`Unrecognized key: "${m}"`);
          i[m] && (u[m] = new n({
            type: "nonoptional",
            innerType: s[m]
          }));
        }
      else
        for (const m in s)
          u[m] = new n({
            type: "nonoptional",
            innerType: s[m]
          });
      return Qa(this, "shape", u), u;
    }
  });
  return Ta(o, l);
}
function Zo(n, o = 0) {
  if (n.aborted === !0)
    return !0;
  for (let i = o; i < n.issues.length; i++)
    if (n.issues[i]?.continue !== !0)
      return !0;
  return !1;
}
function Bo(n, o) {
  return o.map((i) => {
    var l;
    return (l = i).path ?? (l.path = []), i.path.unshift(n), i;
  });
}
function Al(n) {
  return typeof n == "string" ? n : n?.message;
}
function Sa(n, o, i) {
  const l = { ...n, path: n.path ?? [] };
  if (!n.message) {
    const s = Al(n.inst?._zod.def?.error?.(n)) ?? Al(o?.error?.(n)) ?? Al(i.customError?.(n)) ?? Al(i.localeError?.(n)) ?? "Invalid input";
    l.message = s;
  }
  return delete l.inst, delete l.continue, o?.reportInput || delete l.input, l;
}
function Nd(n) {
  return Array.isArray(n) ? "array" : typeof n == "string" ? "string" : "unknown";
}
function Ii(...n) {
  const [o, i, l] = n;
  return typeof o == "string" ? {
    message: o,
    code: "custom",
    input: i,
    inst: l
  } : { ...o };
}
const yh = (n, o) => {
  n.name = "$ZodError", Object.defineProperty(n, "_zod", {
    value: n._zod,
    enumerable: !1
  }), Object.defineProperty(n, "issues", {
    value: o,
    enumerable: !1
  }), n.message = JSON.stringify(o, td, 2), Object.defineProperty(n, "toString", {
    value: () => n.message,
    enumerable: !1
  });
}, bh = $("$ZodError", yh), xh = $("$ZodError", yh, { Parent: Error });
function Mk(n, o = (i) => i.message) {
  const i = {}, l = [];
  for (const s of n.issues)
    s.path.length > 0 ? (i[s.path[0]] = i[s.path[0]] || [], i[s.path[0]].push(o(s))) : l.push(o(s));
  return { formErrors: l, fieldErrors: i };
}
function Ok(n, o = (i) => i.message) {
  const i = { _errors: [] }, l = (s) => {
    for (const u of s.issues)
      if (u.code === "invalid_union" && u.errors.length)
        u.errors.map((m) => l({ issues: m }));
      else if (u.code === "invalid_key")
        l({ issues: u.issues });
      else if (u.code === "invalid_element")
        l({ issues: u.issues });
      else if (u.path.length === 0)
        i._errors.push(o(u));
      else {
        let m = i, _ = 0;
        for (; _ < u.path.length; ) {
          const p = u.path[_];
          _ === u.path.length - 1 ? (m[p] = m[p] || { _errors: [] }, m[p]._errors.push(o(u))) : m[p] = m[p] || { _errors: [] }, m = m[p], _++;
        }
      }
  };
  return l(n), i;
}
const Ad = (n) => (o, i, l, s) => {
  const u = l ? Object.assign(l, { async: !1 }) : { async: !1 }, m = o._zod.run({ value: i, issues: [] }, u);
  if (m instanceof Promise)
    throw new Go();
  if (m.issues.length) {
    const _ = new (s?.Err ?? n)(m.issues.map((p) => Sa(p, u, ka())));
    throw hh(_, s?.callee), _;
  }
  return m.value;
}, Cd = (n) => async (o, i, l, s) => {
  const u = l ? Object.assign(l, { async: !0 }) : { async: !0 };
  let m = o._zod.run({ value: i, issues: [] }, u);
  if (m instanceof Promise && (m = await m), m.issues.length) {
    const _ = new (s?.Err ?? n)(m.issues.map((p) => Sa(p, u, ka())));
    throw hh(_, s?.callee), _;
  }
  return m.value;
}, rs = (n) => (o, i, l) => {
  const s = l ? { ...l, async: !1 } : { async: !1 }, u = o._zod.run({ value: i, issues: [] }, s);
  if (u instanceof Promise)
    throw new Go();
  return u.issues.length ? {
    success: !1,
    error: new (n ?? bh)(u.issues.map((m) => Sa(m, s, ka())))
  } : { success: !0, data: u.value };
}, jk = /* @__PURE__ */ rs(xh), ls = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { async: !0 }) : { async: !0 };
  let u = o._zod.run({ value: i, issues: [] }, s);
  return u instanceof Promise && (u = await u), u.issues.length ? {
    success: !1,
    error: new n(u.issues.map((m) => Sa(m, s, ka())))
  } : { success: !0, data: u.value };
}, Rk = /* @__PURE__ */ ls(xh), Dk = (n) => (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return Ad(n)(o, i, s);
}, Lk = (n) => (o, i, l) => Ad(n)(o, i, l), Uk = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return Cd(n)(o, i, s);
}, Yk = (n) => async (o, i, l) => Cd(n)(o, i, l), Hk = (n) => (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return rs(n)(o, i, s);
}, Zk = (n) => (o, i, l) => rs(n)(o, i, l), Bk = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return ls(n)(o, i, s);
}, Gk = (n) => async (o, i, l) => ls(n)(o, i, l), Kk = /^[cC][^\s-]{8,}$/, Vk = /^[0-9a-z]+$/, qk = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Xk = /^[0-9a-vA-V]{20}$/, $k = /^[A-Za-z0-9]{27}$/, Pk = /^[a-zA-Z0-9_-]{21}$/, Ik = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Fk = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, rg = (n) => n ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Qk = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Wk = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Jk() {
  return new RegExp(Wk, "u");
}
const eS = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, tS = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, nS = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, aS = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, oS = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, kh = /^[A-Za-z0-9_-]*$/, iS = /^\+[1-9]\d{6,14}$/, Sh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", rS = /* @__PURE__ */ new RegExp(`^${Sh}$`);
function wh(n) {
  const o = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof n.precision == "number" ? n.precision === -1 ? `${o}` : n.precision === 0 ? `${o}:[0-5]\\d` : `${o}:[0-5]\\d\\.\\d{${n.precision}}` : `${o}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function lS(n) {
  return new RegExp(`^${wh(n)}$`);
}
function sS(n) {
  const o = wh({ precision: n.precision }), i = ["Z"];
  n.local && i.push(""), n.offset && i.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const l = `${o}(?:${i.join("|")})`;
  return new RegExp(`^${Sh}T(?:${l})$`);
}
const cS = (n) => {
  const o = n ? `[\\s\\S]{${n?.minimum ?? 0},${n?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${o}$`);
}, uS = /^-?\d+$/, Eh = /^-?\d+(?:\.\d+)?$/, dS = /^[^A-Z]*$/, mS = /^[^a-z]*$/, Zt = /* @__PURE__ */ $("$ZodCheck", (n, o) => {
  var i;
  n._zod ?? (n._zod = {}), n._zod.def = o, (i = n._zod).onattach ?? (i.onattach = []);
}), Th = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, zh = /* @__PURE__ */ $("$ZodCheckLessThan", (n, o) => {
  Zt.init(n, o);
  const i = Th[typeof o.value];
  n._zod.onattach.push((l) => {
    const s = l._zod.bag, u = (o.inclusive ? s.maximum : s.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    o.value < u && (o.inclusive ? s.maximum = o.value : s.exclusiveMaximum = o.value);
  }), n._zod.check = (l) => {
    (o.inclusive ? l.value <= o.value : l.value < o.value) || l.issues.push({
      origin: i,
      code: "too_big",
      maximum: typeof o.value == "object" ? o.value.getTime() : o.value,
      input: l.value,
      inclusive: o.inclusive,
      inst: n,
      continue: !o.abort
    });
  };
}), Nh = /* @__PURE__ */ $("$ZodCheckGreaterThan", (n, o) => {
  Zt.init(n, o);
  const i = Th[typeof o.value];
  n._zod.onattach.push((l) => {
    const s = l._zod.bag, u = (o.inclusive ? s.minimum : s.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    o.value > u && (o.inclusive ? s.minimum = o.value : s.exclusiveMinimum = o.value);
  }), n._zod.check = (l) => {
    (o.inclusive ? l.value >= o.value : l.value > o.value) || l.issues.push({
      origin: i,
      code: "too_small",
      minimum: typeof o.value == "object" ? o.value.getTime() : o.value,
      input: l.value,
      inclusive: o.inclusive,
      inst: n,
      continue: !o.abort
    });
  };
}), fS = /* @__PURE__ */ $("$ZodCheckMultipleOf", (n, o) => {
  Zt.init(n, o), n._zod.onattach.push((i) => {
    var l;
    (l = i._zod.bag).multipleOf ?? (l.multipleOf = o.value);
  }), n._zod.check = (i) => {
    if (typeof i.value != typeof o.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof i.value == "bigint" ? i.value % o.value === BigInt(0) : vk(i.value, o.value) === 0) || i.issues.push({
      origin: typeof i.value,
      code: "not_multiple_of",
      divisor: o.value,
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), _S = /* @__PURE__ */ $("$ZodCheckNumberFormat", (n, o) => {
  Zt.init(n, o), o.format = o.format || "float64";
  const i = o.format?.includes("int"), l = i ? "int" : "number", [s, u] = Sk[o.format];
  n._zod.onattach.push((m) => {
    const _ = m._zod.bag;
    _.format = o.format, _.minimum = s, _.maximum = u, i && (_.pattern = uS);
  }), n._zod.check = (m) => {
    const _ = m.value;
    if (i) {
      if (!Number.isInteger(_)) {
        m.issues.push({
          expected: l,
          format: o.format,
          code: "invalid_type",
          continue: !1,
          input: _,
          inst: n
        });
        return;
      }
      if (!Number.isSafeInteger(_)) {
        _ > 0 ? m.issues.push({
          input: _,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: n,
          origin: l,
          inclusive: !0,
          continue: !o.abort
        }) : m.issues.push({
          input: _,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: n,
          origin: l,
          inclusive: !0,
          continue: !o.abort
        });
        return;
      }
    }
    _ < s && m.issues.push({
      origin: "number",
      input: _,
      code: "too_small",
      minimum: s,
      inclusive: !0,
      inst: n,
      continue: !o.abort
    }), _ > u && m.issues.push({
      origin: "number",
      input: _,
      code: "too_big",
      maximum: u,
      inclusive: !0,
      inst: n,
      continue: !o.abort
    });
  };
}), pS = /* @__PURE__ */ $("$ZodCheckMaxLength", (n, o) => {
  var i;
  Zt.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !Td(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    o.maximum < s && (l._zod.bag.maximum = o.maximum);
  }), n._zod.check = (l) => {
    const s = l.value;
    if (s.length <= o.maximum)
      return;
    const m = Nd(s);
    l.issues.push({
      origin: m,
      code: "too_big",
      maximum: o.maximum,
      inclusive: !0,
      input: s,
      inst: n,
      continue: !o.abort
    });
  };
}), gS = /* @__PURE__ */ $("$ZodCheckMinLength", (n, o) => {
  var i;
  Zt.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !Td(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    o.minimum > s && (l._zod.bag.minimum = o.minimum);
  }), n._zod.check = (l) => {
    const s = l.value;
    if (s.length >= o.minimum)
      return;
    const m = Nd(s);
    l.issues.push({
      origin: m,
      code: "too_small",
      minimum: o.minimum,
      inclusive: !0,
      input: s,
      inst: n,
      continue: !o.abort
    });
  };
}), hS = /* @__PURE__ */ $("$ZodCheckLengthEquals", (n, o) => {
  var i;
  Zt.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !Td(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag;
    s.minimum = o.length, s.maximum = o.length, s.length = o.length;
  }), n._zod.check = (l) => {
    const s = l.value, u = s.length;
    if (u === o.length)
      return;
    const m = Nd(s), _ = u > o.length;
    l.issues.push({
      origin: m,
      ..._ ? { code: "too_big", maximum: o.length } : { code: "too_small", minimum: o.length },
      inclusive: !0,
      exact: !0,
      input: l.value,
      inst: n,
      continue: !o.abort
    });
  };
}), ss = /* @__PURE__ */ $("$ZodCheckStringFormat", (n, o) => {
  var i, l;
  Zt.init(n, o), n._zod.onattach.push((s) => {
    const u = s._zod.bag;
    u.format = o.format, o.pattern && (u.patterns ?? (u.patterns = /* @__PURE__ */ new Set()), u.patterns.add(o.pattern));
  }), o.pattern ? (i = n._zod).check ?? (i.check = (s) => {
    o.pattern.lastIndex = 0, !o.pattern.test(s.value) && s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: o.format,
      input: s.value,
      ...o.pattern ? { pattern: o.pattern.toString() } : {},
      inst: n,
      continue: !o.abort
    });
  }) : (l = n._zod).check ?? (l.check = () => {
  });
}), vS = /* @__PURE__ */ $("$ZodCheckRegex", (n, o) => {
  ss.init(n, o), n._zod.check = (i) => {
    o.pattern.lastIndex = 0, !o.pattern.test(i.value) && i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: i.value,
      pattern: o.pattern.toString(),
      inst: n,
      continue: !o.abort
    });
  };
}), yS = /* @__PURE__ */ $("$ZodCheckLowerCase", (n, o) => {
  o.pattern ?? (o.pattern = dS), ss.init(n, o);
}), bS = /* @__PURE__ */ $("$ZodCheckUpperCase", (n, o) => {
  o.pattern ?? (o.pattern = mS), ss.init(n, o);
}), xS = /* @__PURE__ */ $("$ZodCheckIncludes", (n, o) => {
  Zt.init(n, o);
  const i = qo(o.includes), l = new RegExp(typeof o.position == "number" ? `^.{${o.position}}${i}` : i);
  o.pattern = l, n._zod.onattach.push((s) => {
    const u = s._zod.bag;
    u.patterns ?? (u.patterns = /* @__PURE__ */ new Set()), u.patterns.add(l);
  }), n._zod.check = (s) => {
    s.value.includes(o.includes, o.position) || s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: o.includes,
      input: s.value,
      inst: n,
      continue: !o.abort
    });
  };
}), kS = /* @__PURE__ */ $("$ZodCheckStartsWith", (n, o) => {
  Zt.init(n, o);
  const i = new RegExp(`^${qo(o.prefix)}.*`);
  o.pattern ?? (o.pattern = i), n._zod.onattach.push((l) => {
    const s = l._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(i);
  }), n._zod.check = (l) => {
    l.value.startsWith(o.prefix) || l.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: o.prefix,
      input: l.value,
      inst: n,
      continue: !o.abort
    });
  };
}), SS = /* @__PURE__ */ $("$ZodCheckEndsWith", (n, o) => {
  Zt.init(n, o);
  const i = new RegExp(`.*${qo(o.suffix)}$`);
  o.pattern ?? (o.pattern = i), n._zod.onattach.push((l) => {
    const s = l._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(i);
  }), n._zod.check = (l) => {
    l.value.endsWith(o.suffix) || l.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: o.suffix,
      input: l.value,
      inst: n,
      continue: !o.abort
    });
  };
}), wS = /* @__PURE__ */ $("$ZodCheckOverwrite", (n, o) => {
  Zt.init(n, o), n._zod.check = (i) => {
    i.value = o.tx(i.value);
  };
});
class ES {
  constructor(o = []) {
    this.content = [], this.indent = 0, this && (this.args = o);
  }
  indented(o) {
    this.indent += 1, o(this), this.indent -= 1;
  }
  write(o) {
    if (typeof o == "function") {
      o(this, { execution: "sync" }), o(this, { execution: "async" });
      return;
    }
    const l = o.split(`
`).filter((m) => m), s = Math.min(...l.map((m) => m.length - m.trimStart().length)), u = l.map((m) => m.slice(s)).map((m) => " ".repeat(this.indent * 2) + m);
    for (const m of u)
      this.content.push(m);
  }
  compile() {
    const o = Function, i = this?.args, s = [...(this?.content ?? [""]).map((u) => `  ${u}`)];
    return new o(...i, s.join(`
`));
  }
}
const TS = {
  major: 4,
  minor: 3,
  patch: 6
}, ot = /* @__PURE__ */ $("$ZodType", (n, o) => {
  var i;
  n ?? (n = {}), n._zod.def = o, n._zod.bag = n._zod.bag || {}, n._zod.version = TS;
  const l = [...n._zod.def.checks ?? []];
  n._zod.traits.has("$ZodCheck") && l.unshift(n);
  for (const s of l)
    for (const u of s._zod.onattach)
      u(n);
  if (l.length === 0)
    (i = n._zod).deferred ?? (i.deferred = []), n._zod.deferred?.push(() => {
      n._zod.run = n._zod.parse;
    });
  else {
    const s = (m, _, p) => {
      let g = Zo(m), v;
      for (const b of _) {
        if (b._zod.def.when) {
          if (!b._zod.def.when(m))
            continue;
        } else if (g)
          continue;
        const x = m.issues.length, k = b._zod.check(m);
        if (k instanceof Promise && p?.async === !1)
          throw new Go();
        if (v || k instanceof Promise)
          v = (v ?? Promise.resolve()).then(async () => {
            await k, m.issues.length !== x && (g || (g = Zo(m, x)));
          });
        else {
          if (m.issues.length === x)
            continue;
          g || (g = Zo(m, x));
        }
      }
      return v ? v.then(() => m) : m;
    }, u = (m, _, p) => {
      if (Zo(m))
        return m.aborted = !0, m;
      const g = s(_, l, p);
      if (g instanceof Promise) {
        if (p.async === !1)
          throw new Go();
        return g.then((v) => n._zod.parse(v, p));
      }
      return n._zod.parse(g, p);
    };
    n._zod.run = (m, _) => {
      if (_.skipChecks)
        return n._zod.parse(m, _);
      if (_.direction === "backward") {
        const g = n._zod.parse({ value: m.value, issues: [] }, { ..._, skipChecks: !0 });
        return g instanceof Promise ? g.then((v) => u(v, m, _)) : u(g, m, _);
      }
      const p = n._zod.parse(m, _);
      if (p instanceof Promise) {
        if (_.async === !1)
          throw new Go();
        return p.then((g) => s(g, l, _));
      }
      return s(p, l, _);
    };
  }
  Ke(n, "~standard", () => ({
    validate: (s) => {
      try {
        const u = jk(n, s);
        return u.success ? { value: u.data } : { issues: u.error?.issues };
      } catch {
        return Rk(n, s).then((m) => m.success ? { value: m.data } : { issues: m.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), Md = /* @__PURE__ */ $("$ZodString", (n, o) => {
  ot.init(n, o), n._zod.pattern = [...n?._zod.bag?.patterns ?? []].pop() ?? cS(n._zod.bag), n._zod.parse = (i, l) => {
    if (o.coerce)
      try {
        i.value = String(i.value);
      } catch {
      }
    return typeof i.value == "string" || i.issues.push({
      expected: "string",
      code: "invalid_type",
      input: i.value,
      inst: n
    }), i;
  };
}), et = /* @__PURE__ */ $("$ZodStringFormat", (n, o) => {
  ss.init(n, o), Md.init(n, o);
}), zS = /* @__PURE__ */ $("$ZodGUID", (n, o) => {
  o.pattern ?? (o.pattern = Fk), et.init(n, o);
}), NS = /* @__PURE__ */ $("$ZodUUID", (n, o) => {
  if (o.version) {
    const l = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[o.version];
    if (l === void 0)
      throw new Error(`Invalid UUID version: "${o.version}"`);
    o.pattern ?? (o.pattern = rg(l));
  } else
    o.pattern ?? (o.pattern = rg());
  et.init(n, o);
}), AS = /* @__PURE__ */ $("$ZodEmail", (n, o) => {
  o.pattern ?? (o.pattern = Qk), et.init(n, o);
}), CS = /* @__PURE__ */ $("$ZodURL", (n, o) => {
  et.init(n, o), n._zod.check = (i) => {
    try {
      const l = i.value.trim(), s = new URL(l);
      o.hostname && (o.hostname.lastIndex = 0, o.hostname.test(s.hostname) || i.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: o.hostname.source,
        input: i.value,
        inst: n,
        continue: !o.abort
      })), o.protocol && (o.protocol.lastIndex = 0, o.protocol.test(s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol) || i.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: o.protocol.source,
        input: i.value,
        inst: n,
        continue: !o.abort
      })), o.normalize ? i.value = s.href : i.value = l;
      return;
    } catch {
      i.issues.push({
        code: "invalid_format",
        format: "url",
        input: i.value,
        inst: n,
        continue: !o.abort
      });
    }
  };
}), MS = /* @__PURE__ */ $("$ZodEmoji", (n, o) => {
  o.pattern ?? (o.pattern = Jk()), et.init(n, o);
}), OS = /* @__PURE__ */ $("$ZodNanoID", (n, o) => {
  o.pattern ?? (o.pattern = Pk), et.init(n, o);
}), jS = /* @__PURE__ */ $("$ZodCUID", (n, o) => {
  o.pattern ?? (o.pattern = Kk), et.init(n, o);
}), RS = /* @__PURE__ */ $("$ZodCUID2", (n, o) => {
  o.pattern ?? (o.pattern = Vk), et.init(n, o);
}), DS = /* @__PURE__ */ $("$ZodULID", (n, o) => {
  o.pattern ?? (o.pattern = qk), et.init(n, o);
}), LS = /* @__PURE__ */ $("$ZodXID", (n, o) => {
  o.pattern ?? (o.pattern = Xk), et.init(n, o);
}), US = /* @__PURE__ */ $("$ZodKSUID", (n, o) => {
  o.pattern ?? (o.pattern = $k), et.init(n, o);
}), YS = /* @__PURE__ */ $("$ZodISODateTime", (n, o) => {
  o.pattern ?? (o.pattern = sS(o)), et.init(n, o);
}), HS = /* @__PURE__ */ $("$ZodISODate", (n, o) => {
  o.pattern ?? (o.pattern = rS), et.init(n, o);
}), ZS = /* @__PURE__ */ $("$ZodISOTime", (n, o) => {
  o.pattern ?? (o.pattern = lS(o)), et.init(n, o);
}), BS = /* @__PURE__ */ $("$ZodISODuration", (n, o) => {
  o.pattern ?? (o.pattern = Ik), et.init(n, o);
}), GS = /* @__PURE__ */ $("$ZodIPv4", (n, o) => {
  o.pattern ?? (o.pattern = eS), et.init(n, o), n._zod.bag.format = "ipv4";
}), KS = /* @__PURE__ */ $("$ZodIPv6", (n, o) => {
  o.pattern ?? (o.pattern = tS), et.init(n, o), n._zod.bag.format = "ipv6", n._zod.check = (i) => {
    try {
      new URL(`http://[${i.value}]`);
    } catch {
      i.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: i.value,
        inst: n,
        continue: !o.abort
      });
    }
  };
}), VS = /* @__PURE__ */ $("$ZodCIDRv4", (n, o) => {
  o.pattern ?? (o.pattern = nS), et.init(n, o);
}), qS = /* @__PURE__ */ $("$ZodCIDRv6", (n, o) => {
  o.pattern ?? (o.pattern = aS), et.init(n, o), n._zod.check = (i) => {
    const l = i.value.split("/");
    try {
      if (l.length !== 2)
        throw new Error();
      const [s, u] = l;
      if (!u)
        throw new Error();
      const m = Number(u);
      if (`${m}` !== u)
        throw new Error();
      if (m < 0 || m > 128)
        throw new Error();
      new URL(`http://[${s}]`);
    } catch {
      i.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: i.value,
        inst: n,
        continue: !o.abort
      });
    }
  };
});
function Ah(n) {
  if (n === "")
    return !0;
  if (n.length % 4 !== 0)
    return !1;
  try {
    return atob(n), !0;
  } catch {
    return !1;
  }
}
const XS = /* @__PURE__ */ $("$ZodBase64", (n, o) => {
  o.pattern ?? (o.pattern = oS), et.init(n, o), n._zod.bag.contentEncoding = "base64", n._zod.check = (i) => {
    Ah(i.value) || i.issues.push({
      code: "invalid_format",
      format: "base64",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
});
function $S(n) {
  if (!kh.test(n))
    return !1;
  const o = n.replace(/[-_]/g, (l) => l === "-" ? "+" : "/"), i = o.padEnd(Math.ceil(o.length / 4) * 4, "=");
  return Ah(i);
}
const PS = /* @__PURE__ */ $("$ZodBase64URL", (n, o) => {
  o.pattern ?? (o.pattern = kh), et.init(n, o), n._zod.bag.contentEncoding = "base64url", n._zod.check = (i) => {
    $S(i.value) || i.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), IS = /* @__PURE__ */ $("$ZodE164", (n, o) => {
  o.pattern ?? (o.pattern = iS), et.init(n, o);
});
function FS(n, o = null) {
  try {
    const i = n.split(".");
    if (i.length !== 3)
      return !1;
    const [l] = i;
    if (!l)
      return !1;
    const s = JSON.parse(atob(l));
    return !("typ" in s && s?.typ !== "JWT" || !s.alg || o && (!("alg" in s) || s.alg !== o));
  } catch {
    return !1;
  }
}
const QS = /* @__PURE__ */ $("$ZodJWT", (n, o) => {
  et.init(n, o), n._zod.check = (i) => {
    FS(i.value, o.alg) || i.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), Ch = /* @__PURE__ */ $("$ZodNumber", (n, o) => {
  ot.init(n, o), n._zod.pattern = n._zod.bag.pattern ?? Eh, n._zod.parse = (i, l) => {
    if (o.coerce)
      try {
        i.value = Number(i.value);
      } catch {
      }
    const s = i.value;
    if (typeof s == "number" && !Number.isNaN(s) && Number.isFinite(s))
      return i;
    const u = typeof s == "number" ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : "Infinity" : void 0;
    return i.issues.push({
      expected: "number",
      code: "invalid_type",
      input: s,
      inst: n,
      ...u ? { received: u } : {}
    }), i;
  };
}), WS = /* @__PURE__ */ $("$ZodNumberFormat", (n, o) => {
  _S.init(n, o), Ch.init(n, o);
}), JS = /* @__PURE__ */ $("$ZodUnknown", (n, o) => {
  ot.init(n, o), n._zod.parse = (i) => i;
}), e2 = /* @__PURE__ */ $("$ZodNever", (n, o) => {
  ot.init(n, o), n._zod.parse = (i, l) => (i.issues.push({
    expected: "never",
    code: "invalid_type",
    input: i.value,
    inst: n
  }), i);
});
function lg(n, o, i) {
  n.issues.length && o.issues.push(...Bo(i, n.issues)), o.value[i] = n.value;
}
const t2 = /* @__PURE__ */ $("$ZodArray", (n, o) => {
  ot.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value;
    if (!Array.isArray(s))
      return i.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: n
      }), i;
    i.value = Array(s.length);
    const u = [];
    for (let m = 0; m < s.length; m++) {
      const _ = s[m], p = o.element._zod.run({
        value: _,
        issues: []
      }, l);
      p instanceof Promise ? u.push(p.then((g) => lg(g, i, m))) : lg(p, i, m);
    }
    return u.length ? Promise.all(u).then(() => i) : i;
  };
});
function Ql(n, o, i, l, s) {
  if (n.issues.length) {
    if (s && !(i in l))
      return;
    o.issues.push(...Bo(i, n.issues));
  }
  n.value === void 0 ? i in l && (o.value[i] = void 0) : o.value[i] = n.value;
}
function Mh(n) {
  const o = Object.keys(n.shape);
  for (const l of o)
    if (!n.shape?.[l]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${l}": expected a Zod schema`);
  const i = kk(n.shape);
  return {
    ...n,
    keys: o,
    keySet: new Set(o),
    numKeys: o.length,
    optionalKeys: new Set(i)
  };
}
function Oh(n, o, i, l, s, u) {
  const m = [], _ = s.keySet, p = s.catchall._zod, g = p.def.type, v = p.optout === "optional";
  for (const b in o) {
    if (_.has(b))
      continue;
    if (g === "never") {
      m.push(b);
      continue;
    }
    const x = p.run({ value: o[b], issues: [] }, l);
    x instanceof Promise ? n.push(x.then((k) => Ql(k, i, b, o, v))) : Ql(x, i, b, o, v);
  }
  return m.length && i.issues.push({
    code: "unrecognized_keys",
    keys: m,
    input: o,
    inst: u
  }), n.length ? Promise.all(n).then(() => i) : i;
}
const n2 = /* @__PURE__ */ $("$ZodObject", (n, o) => {
  if (ot.init(n, o), !Object.getOwnPropertyDescriptor(o, "shape")?.get) {
    const _ = o.shape;
    Object.defineProperty(o, "shape", {
      get: () => {
        const p = { ..._ };
        return Object.defineProperty(o, "shape", {
          value: p
        }), p;
      }
    });
  }
  const l = Ed(() => Mh(o));
  Ke(n._zod, "propValues", () => {
    const _ = o.shape, p = {};
    for (const g in _) {
      const v = _[g]._zod;
      if (v.values) {
        p[g] ?? (p[g] = /* @__PURE__ */ new Set());
        for (const b of v.values)
          p[g].add(b);
      }
    }
    return p;
  });
  const s = Fl, u = o.catchall;
  let m;
  n._zod.parse = (_, p) => {
    m ?? (m = l.value);
    const g = _.value;
    if (!s(g))
      return _.issues.push({
        expected: "object",
        code: "invalid_type",
        input: g,
        inst: n
      }), _;
    _.value = {};
    const v = [], b = m.shape;
    for (const x of m.keys) {
      const k = b[x], w = k._zod.optout === "optional", C = k._zod.run({ value: g[x], issues: [] }, p);
      C instanceof Promise ? v.push(C.then((M) => Ql(M, _, x, g, w))) : Ql(C, _, x, g, w);
    }
    return u ? Oh(v, g, _, p, l.value, n) : v.length ? Promise.all(v).then(() => _) : _;
  };
}), a2 = /* @__PURE__ */ $("$ZodObjectJIT", (n, o) => {
  n2.init(n, o);
  const i = n._zod.parse, l = Ed(() => Mh(o)), s = (x) => {
    const k = new ES(["shape", "payload", "ctx"]), w = l.value, C = (j) => {
      const L = ig(j);
      return `shape[${L}]._zod.run({ value: input[${L}], issues: [] }, ctx)`;
    };
    k.write("const input = payload.value;");
    const M = /* @__PURE__ */ Object.create(null);
    let A = 0;
    for (const j of w.keys)
      M[j] = `key_${A++}`;
    k.write("const newResult = {};");
    for (const j of w.keys) {
      const L = M[j], B = ig(j), V = x[j]?._zod?.optout === "optional";
      k.write(`const ${L} = ${C(j)};`), V ? k.write(`
        if (${L}.issues.length) {
          if (${B} in input) {
            payload.issues = payload.issues.concat(${L}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${B}, ...iss.path] : [${B}]
            })));
          }
        }
        
        if (${L}.value === undefined) {
          if (${B} in input) {
            newResult[${B}] = undefined;
          }
        } else {
          newResult[${B}] = ${L}.value;
        }
        
      `) : k.write(`
        if (${L}.issues.length) {
          payload.issues = payload.issues.concat(${L}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${B}, ...iss.path] : [${B}]
          })));
        }
        
        if (${L}.value === undefined) {
          if (${B} in input) {
            newResult[${B}] = undefined;
          }
        } else {
          newResult[${B}] = ${L}.value;
        }
        
      `);
    }
    k.write("payload.value = newResult;"), k.write("return payload;");
    const H = k.compile();
    return (j, L) => H(x, j, L);
  };
  let u;
  const m = Fl, _ = !ph.jitless, g = _ && bk.value, v = o.catchall;
  let b;
  n._zod.parse = (x, k) => {
    b ?? (b = l.value);
    const w = x.value;
    return m(w) ? _ && g && k?.async === !1 && k.jitless !== !0 ? (u || (u = s(o.shape)), x = u(x, k), v ? Oh([], w, x, k, b, n) : x) : i(x, k) : (x.issues.push({
      expected: "object",
      code: "invalid_type",
      input: w,
      inst: n
    }), x);
  };
});
function sg(n, o, i, l) {
  for (const u of n)
    if (u.issues.length === 0)
      return o.value = u.value, o;
  const s = n.filter((u) => !Zo(u));
  return s.length === 1 ? (o.value = s[0].value, s[0]) : (o.issues.push({
    code: "invalid_union",
    input: o.value,
    inst: i,
    errors: n.map((u) => u.issues.map((m) => Sa(m, l, ka())))
  }), o);
}
const o2 = /* @__PURE__ */ $("$ZodUnion", (n, o) => {
  ot.init(n, o), Ke(n._zod, "optin", () => o.options.some((s) => s._zod.optin === "optional") ? "optional" : void 0), Ke(n._zod, "optout", () => o.options.some((s) => s._zod.optout === "optional") ? "optional" : void 0), Ke(n._zod, "values", () => {
    if (o.options.every((s) => s._zod.values))
      return new Set(o.options.flatMap((s) => Array.from(s._zod.values)));
  }), Ke(n._zod, "pattern", () => {
    if (o.options.every((s) => s._zod.pattern)) {
      const s = o.options.map((u) => u._zod.pattern);
      return new RegExp(`^(${s.map((u) => zd(u.source)).join("|")})$`);
    }
  });
  const i = o.options.length === 1, l = o.options[0]._zod.run;
  n._zod.parse = (s, u) => {
    if (i)
      return l(s, u);
    let m = !1;
    const _ = [];
    for (const p of o.options) {
      const g = p._zod.run({
        value: s.value,
        issues: []
      }, u);
      if (g instanceof Promise)
        _.push(g), m = !0;
      else {
        if (g.issues.length === 0)
          return g;
        _.push(g);
      }
    }
    return m ? Promise.all(_).then((p) => sg(p, s, n, u)) : sg(_, s, n, u);
  };
}), i2 = /* @__PURE__ */ $("$ZodIntersection", (n, o) => {
  ot.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value, u = o.left._zod.run({ value: s, issues: [] }, l), m = o.right._zod.run({ value: s, issues: [] }, l);
    return u instanceof Promise || m instanceof Promise ? Promise.all([u, m]).then(([p, g]) => cg(i, p, g)) : cg(i, u, m);
  };
});
function nd(n, o) {
  if (n === o)
    return { valid: !0, data: n };
  if (n instanceof Date && o instanceof Date && +n == +o)
    return { valid: !0, data: n };
  if (Vo(n) && Vo(o)) {
    const i = Object.keys(o), l = Object.keys(n).filter((u) => i.indexOf(u) !== -1), s = { ...n, ...o };
    for (const u of l) {
      const m = nd(n[u], o[u]);
      if (!m.valid)
        return {
          valid: !1,
          mergeErrorPath: [u, ...m.mergeErrorPath]
        };
      s[u] = m.data;
    }
    return { valid: !0, data: s };
  }
  if (Array.isArray(n) && Array.isArray(o)) {
    if (n.length !== o.length)
      return { valid: !1, mergeErrorPath: [] };
    const i = [];
    for (let l = 0; l < n.length; l++) {
      const s = n[l], u = o[l], m = nd(s, u);
      if (!m.valid)
        return {
          valid: !1,
          mergeErrorPath: [l, ...m.mergeErrorPath]
        };
      i.push(m.data);
    }
    return { valid: !0, data: i };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function cg(n, o, i) {
  const l = /* @__PURE__ */ new Map();
  let s;
  for (const _ of o.issues)
    if (_.code === "unrecognized_keys") {
      s ?? (s = _);
      for (const p of _.keys)
        l.has(p) || l.set(p, {}), l.get(p).l = !0;
    } else
      n.issues.push(_);
  for (const _ of i.issues)
    if (_.code === "unrecognized_keys")
      for (const p of _.keys)
        l.has(p) || l.set(p, {}), l.get(p).r = !0;
    else
      n.issues.push(_);
  const u = [...l].filter(([, _]) => _.l && _.r).map(([_]) => _);
  if (u.length && s && n.issues.push({ ...s, keys: u }), Zo(n))
    return n;
  const m = nd(o.value, i.value);
  if (!m.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(m.mergeErrorPath)}`);
  return n.value = m.data, n;
}
const r2 = /* @__PURE__ */ $("$ZodRecord", (n, o) => {
  ot.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value;
    if (!Vo(s))
      return i.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: n
      }), i;
    const u = [], m = o.keyType._zod.values;
    if (m) {
      i.value = {};
      const _ = /* @__PURE__ */ new Set();
      for (const g of m)
        if (typeof g == "string" || typeof g == "number" || typeof g == "symbol") {
          _.add(typeof g == "number" ? g.toString() : g);
          const v = o.valueType._zod.run({ value: s[g], issues: [] }, l);
          v instanceof Promise ? u.push(v.then((b) => {
            b.issues.length && i.issues.push(...Bo(g, b.issues)), i.value[g] = b.value;
          })) : (v.issues.length && i.issues.push(...Bo(g, v.issues)), i.value[g] = v.value);
        }
      let p;
      for (const g in s)
        _.has(g) || (p = p ?? [], p.push(g));
      p && p.length > 0 && i.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: n,
        keys: p
      });
    } else {
      i.value = {};
      for (const _ of Reflect.ownKeys(s)) {
        if (_ === "__proto__")
          continue;
        let p = o.keyType._zod.run({ value: _, issues: [] }, l);
        if (p instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof _ == "string" && Eh.test(_) && p.issues.length) {
          const b = o.keyType._zod.run({ value: Number(_), issues: [] }, l);
          if (b instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          b.issues.length === 0 && (p = b);
        }
        if (p.issues.length) {
          o.mode === "loose" ? i.value[_] = s[_] : i.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: p.issues.map((b) => Sa(b, l, ka())),
            input: _,
            path: [_],
            inst: n
          });
          continue;
        }
        const v = o.valueType._zod.run({ value: s[_], issues: [] }, l);
        v instanceof Promise ? u.push(v.then((b) => {
          b.issues.length && i.issues.push(...Bo(_, b.issues)), i.value[p.value] = b.value;
        })) : (v.issues.length && i.issues.push(...Bo(_, v.issues)), i.value[p.value] = v.value);
      }
    }
    return u.length ? Promise.all(u).then(() => i) : i;
  };
}), l2 = /* @__PURE__ */ $("$ZodEnum", (n, o) => {
  ot.init(n, o);
  const i = gh(o.entries), l = new Set(i);
  n._zod.values = l, n._zod.pattern = new RegExp(`^(${i.filter((s) => xk.has(typeof s)).map((s) => typeof s == "string" ? qo(s) : s.toString()).join("|")})$`), n._zod.parse = (s, u) => {
    const m = s.value;
    return l.has(m) || s.issues.push({
      code: "invalid_value",
      values: i,
      input: m,
      inst: n
    }), s;
  };
}), s2 = /* @__PURE__ */ $("$ZodLiteral", (n, o) => {
  if (ot.init(n, o), o.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const i = new Set(o.values);
  n._zod.values = i, n._zod.pattern = new RegExp(`^(${o.values.map((l) => typeof l == "string" ? qo(l) : l ? qo(l.toString()) : String(l)).join("|")})$`), n._zod.parse = (l, s) => {
    const u = l.value;
    return i.has(u) || l.issues.push({
      code: "invalid_value",
      values: o.values,
      input: u,
      inst: n
    }), l;
  };
}), c2 = /* @__PURE__ */ $("$ZodTransform", (n, o) => {
  ot.init(n, o), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      throw new _h(n.constructor.name);
    const s = o.transform(i.value, i);
    if (l.async)
      return (s instanceof Promise ? s : Promise.resolve(s)).then((m) => (i.value = m, i));
    if (s instanceof Promise)
      throw new Go();
    return i.value = s, i;
  };
});
function ug(n, o) {
  return n.issues.length && o === void 0 ? { issues: [], value: void 0 } : n;
}
const jh = /* @__PURE__ */ $("$ZodOptional", (n, o) => {
  ot.init(n, o), n._zod.optin = "optional", n._zod.optout = "optional", Ke(n._zod, "values", () => o.innerType._zod.values ? /* @__PURE__ */ new Set([...o.innerType._zod.values, void 0]) : void 0), Ke(n._zod, "pattern", () => {
    const i = o.innerType._zod.pattern;
    return i ? new RegExp(`^(${zd(i.source)})?$`) : void 0;
  }), n._zod.parse = (i, l) => {
    if (o.innerType._zod.optin === "optional") {
      const s = o.innerType._zod.run(i, l);
      return s instanceof Promise ? s.then((u) => ug(u, i.value)) : ug(s, i.value);
    }
    return i.value === void 0 ? i : o.innerType._zod.run(i, l);
  };
}), u2 = /* @__PURE__ */ $("$ZodExactOptional", (n, o) => {
  jh.init(n, o), Ke(n._zod, "values", () => o.innerType._zod.values), Ke(n._zod, "pattern", () => o.innerType._zod.pattern), n._zod.parse = (i, l) => o.innerType._zod.run(i, l);
}), d2 = /* @__PURE__ */ $("$ZodNullable", (n, o) => {
  ot.init(n, o), Ke(n._zod, "optin", () => o.innerType._zod.optin), Ke(n._zod, "optout", () => o.innerType._zod.optout), Ke(n._zod, "pattern", () => {
    const i = o.innerType._zod.pattern;
    return i ? new RegExp(`^(${zd(i.source)}|null)$`) : void 0;
  }), Ke(n._zod, "values", () => o.innerType._zod.values ? /* @__PURE__ */ new Set([...o.innerType._zod.values, null]) : void 0), n._zod.parse = (i, l) => i.value === null ? i : o.innerType._zod.run(i, l);
}), m2 = /* @__PURE__ */ $("$ZodDefault", (n, o) => {
  ot.init(n, o), n._zod.optin = "optional", Ke(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    if (i.value === void 0)
      return i.value = o.defaultValue, i;
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((u) => dg(u, o)) : dg(s, o);
  };
});
function dg(n, o) {
  return n.value === void 0 && (n.value = o.defaultValue), n;
}
const f2 = /* @__PURE__ */ $("$ZodPrefault", (n, o) => {
  ot.init(n, o), n._zod.optin = "optional", Ke(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => (l.direction === "backward" || i.value === void 0 && (i.value = o.defaultValue), o.innerType._zod.run(i, l));
}), _2 = /* @__PURE__ */ $("$ZodNonOptional", (n, o) => {
  ot.init(n, o), Ke(n._zod, "values", () => {
    const i = o.innerType._zod.values;
    return i ? new Set([...i].filter((l) => l !== void 0)) : void 0;
  }), n._zod.parse = (i, l) => {
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((u) => mg(u, n)) : mg(s, n);
  };
});
function mg(n, o) {
  return !n.issues.length && n.value === void 0 && n.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: n.value,
    inst: o
  }), n;
}
const p2 = /* @__PURE__ */ $("$ZodCatch", (n, o) => {
  ot.init(n, o), Ke(n._zod, "optin", () => o.innerType._zod.optin), Ke(n._zod, "optout", () => o.innerType._zod.optout), Ke(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((u) => (i.value = u.value, u.issues.length && (i.value = o.catchValue({
      ...i,
      error: {
        issues: u.issues.map((m) => Sa(m, l, ka()))
      },
      input: i.value
    }), i.issues = []), i)) : (i.value = s.value, s.issues.length && (i.value = o.catchValue({
      ...i,
      error: {
        issues: s.issues.map((u) => Sa(u, l, ka()))
      },
      input: i.value
    }), i.issues = []), i);
  };
}), g2 = /* @__PURE__ */ $("$ZodPipe", (n, o) => {
  ot.init(n, o), Ke(n._zod, "values", () => o.in._zod.values), Ke(n._zod, "optin", () => o.in._zod.optin), Ke(n._zod, "optout", () => o.out._zod.optout), Ke(n._zod, "propValues", () => o.in._zod.propValues), n._zod.parse = (i, l) => {
    if (l.direction === "backward") {
      const u = o.out._zod.run(i, l);
      return u instanceof Promise ? u.then((m) => Cl(m, o.in, l)) : Cl(u, o.in, l);
    }
    const s = o.in._zod.run(i, l);
    return s instanceof Promise ? s.then((u) => Cl(u, o.out, l)) : Cl(s, o.out, l);
  };
});
function Cl(n, o, i) {
  return n.issues.length ? (n.aborted = !0, n) : o._zod.run({ value: n.value, issues: n.issues }, i);
}
const h2 = /* @__PURE__ */ $("$ZodReadonly", (n, o) => {
  ot.init(n, o), Ke(n._zod, "propValues", () => o.innerType._zod.propValues), Ke(n._zod, "values", () => o.innerType._zod.values), Ke(n._zod, "optin", () => o.innerType?._zod?.optin), Ke(n._zod, "optout", () => o.innerType?._zod?.optout), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then(fg) : fg(s);
  };
});
function fg(n) {
  return n.value = Object.freeze(n.value), n;
}
const v2 = /* @__PURE__ */ $("$ZodCustom", (n, o) => {
  Zt.init(n, o), ot.init(n, o), n._zod.parse = (i, l) => i, n._zod.check = (i) => {
    const l = i.value, s = o.fn(l);
    if (s instanceof Promise)
      return s.then((u) => _g(u, i, l, n));
    _g(s, i, l, n);
  };
});
function _g(n, o, i, l) {
  if (!n) {
    const s = {
      code: "custom",
      input: i,
      inst: l,
      // incorporates params.error into issue reporting
      path: [...l._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !l._zod.def.abort
      // params: inst._zod.def.params,
    };
    l._zod.def.params && (s.params = l._zod.def.params), o.issues.push(Ii(s));
  }
}
var pg;
class y2 {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(o, ...i) {
    const l = i[0];
    return this._map.set(o, l), l && typeof l == "object" && "id" in l && this._idmap.set(l.id, o), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(o) {
    const i = this._map.get(o);
    return i && typeof i == "object" && "id" in i && this._idmap.delete(i.id), this._map.delete(o), this;
  }
  get(o) {
    const i = o._zod.parent;
    if (i) {
      const l = { ...this.get(i) ?? {} };
      delete l.id;
      const s = { ...l, ...this._map.get(o) };
      return Object.keys(s).length ? s : void 0;
    }
    return this._map.get(o);
  }
  has(o) {
    return this._map.has(o);
  }
}
function b2() {
  return new y2();
}
(pg = globalThis).__zod_globalRegistry ?? (pg.__zod_globalRegistry = b2());
const qi = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function x2(n, o) {
  return new n({
    type: "string",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function k2(n, o) {
  return new n({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function gg(n, o) {
  return new n({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function S2(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function w2(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function E2(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function T2(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function z2(n, o) {
  return new n({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function N2(n, o) {
  return new n({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function A2(n, o) {
  return new n({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function C2(n, o) {
  return new n({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function M2(n, o) {
  return new n({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function O2(n, o) {
  return new n({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function j2(n, o) {
  return new n({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function R2(n, o) {
  return new n({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function D2(n, o) {
  return new n({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function L2(n, o) {
  return new n({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function U2(n, o) {
  return new n({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Y2(n, o) {
  return new n({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function H2(n, o) {
  return new n({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Z2(n, o) {
  return new n({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function B2(n, o) {
  return new n({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function G2(n, o) {
  return new n({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function K2(n, o) {
  return new n({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function V2(n, o) {
  return new n({
    type: "string",
    format: "date",
    check: "string_format",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function q2(n, o) {
  return new n({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function X2(n, o) {
  return new n({
    type: "string",
    format: "duration",
    check: "string_format",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function $2(n, o) {
  return new n({
    type: "number",
    checks: [],
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function P2(n, o) {
  return new n({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function I2(n) {
  return new n({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function F2(n, o) {
  return new n({
    type: "never",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function hg(n, o) {
  return new zh({
    check: "less_than",
    ...he(o),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Uu(n, o) {
  return new zh({
    check: "less_than",
    ...he(o),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function vg(n, o) {
  return new Nh({
    check: "greater_than",
    ...he(o),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Yu(n, o) {
  return new Nh({
    check: "greater_than",
    ...he(o),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function yg(n, o) {
  return new fS({
    check: "multiple_of",
    ...he(o),
    value: n
  });
}
// @__NO_SIDE_EFFECTS__
function Rh(n, o) {
  return new pS({
    check: "max_length",
    ...he(o),
    maximum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Wl(n, o) {
  return new gS({
    check: "min_length",
    ...he(o),
    minimum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Dh(n, o) {
  return new hS({
    check: "length_equals",
    ...he(o),
    length: n
  });
}
// @__NO_SIDE_EFFECTS__
function Q2(n, o) {
  return new vS({
    check: "string_format",
    format: "regex",
    ...he(o),
    pattern: n
  });
}
// @__NO_SIDE_EFFECTS__
function W2(n) {
  return new yS({
    check: "string_format",
    format: "lowercase",
    ...he(n)
  });
}
// @__NO_SIDE_EFFECTS__
function J2(n) {
  return new bS({
    check: "string_format",
    format: "uppercase",
    ...he(n)
  });
}
// @__NO_SIDE_EFFECTS__
function ew(n, o) {
  return new xS({
    check: "string_format",
    format: "includes",
    ...he(o),
    includes: n
  });
}
// @__NO_SIDE_EFFECTS__
function tw(n, o) {
  return new kS({
    check: "string_format",
    format: "starts_with",
    ...he(o),
    prefix: n
  });
}
// @__NO_SIDE_EFFECTS__
function nw(n, o) {
  return new SS({
    check: "string_format",
    format: "ends_with",
    ...he(o),
    suffix: n
  });
}
// @__NO_SIDE_EFFECTS__
function Po(n) {
  return new wS({
    check: "overwrite",
    tx: n
  });
}
// @__NO_SIDE_EFFECTS__
function aw(n) {
  return /* @__PURE__ */ Po((o) => o.normalize(n));
}
// @__NO_SIDE_EFFECTS__
function ow() {
  return /* @__PURE__ */ Po((n) => n.trim());
}
// @__NO_SIDE_EFFECTS__
function iw() {
  return /* @__PURE__ */ Po((n) => n.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function rw() {
  return /* @__PURE__ */ Po((n) => n.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function lw() {
  return /* @__PURE__ */ Po((n) => yk(n));
}
// @__NO_SIDE_EFFECTS__
function sw(n, o, i) {
  return new n({
    type: "array",
    element: o,
    // get element() {
    //   return element;
    // },
    ...he(i)
  });
}
// @__NO_SIDE_EFFECTS__
function cw(n, o, i) {
  return new n({
    type: "custom",
    check: "custom",
    fn: o,
    ...he(i)
  });
}
// @__NO_SIDE_EFFECTS__
function uw(n) {
  const o = /* @__PURE__ */ dw((i) => (i.addIssue = (l) => {
    if (typeof l == "string")
      i.issues.push(Ii(l, i.value, o._zod.def));
    else {
      const s = l;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = i.value), s.inst ?? (s.inst = o), s.continue ?? (s.continue = !o._zod.def.abort), i.issues.push(Ii(s));
    }
  }, n(i.value, i)));
  return o;
}
// @__NO_SIDE_EFFECTS__
function dw(n, o) {
  const i = new Zt({
    check: "custom",
    ...he(o)
  });
  return i._zod.check = n, i;
}
function Lh(n) {
  let o = n?.target ?? "draft-2020-12";
  return o === "draft-4" && (o = "draft-04"), o === "draft-7" && (o = "draft-07"), {
    processors: n.processors ?? {},
    metadataRegistry: n?.metadata ?? qi,
    target: o,
    unrepresentable: n?.unrepresentable ?? "throw",
    override: n?.override ?? (() => {
    }),
    io: n?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    cycles: n?.cycles ?? "ref",
    reused: n?.reused ?? "inline",
    external: n?.external ?? void 0
  };
}
function gt(n, o, i = { path: [], schemaPath: [] }) {
  var l;
  const s = n._zod.def, u = o.seen.get(n);
  if (u)
    return u.count++, i.schemaPath.includes(n) && (u.cycle = i.path), u.schema;
  const m = { schema: {}, count: 1, cycle: void 0, path: i.path };
  o.seen.set(n, m);
  const _ = n._zod.toJSONSchema?.();
  if (_)
    m.schema = _;
  else {
    const v = {
      ...i,
      schemaPath: [...i.schemaPath, n],
      path: i.path
    };
    if (n._zod.processJSONSchema)
      n._zod.processJSONSchema(o, m.schema, v);
    else {
      const x = m.schema, k = o.processors[s.type];
      if (!k)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
      k(n, o, x, v);
    }
    const b = n._zod.parent;
    b && (m.ref || (m.ref = b), gt(b, o, v), o.seen.get(b).isParent = !0);
  }
  const p = o.metadataRegistry.get(n);
  return p && Object.assign(m.schema, p), o.io === "input" && Mt(n) && (delete m.schema.examples, delete m.schema.default), o.io === "input" && m.schema._prefault && ((l = m.schema).default ?? (l.default = m.schema._prefault)), delete m.schema._prefault, o.seen.get(n).schema;
}
function Uh(n, o) {
  const i = n.seen.get(o);
  if (!i)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const l = /* @__PURE__ */ new Map();
  for (const m of n.seen.entries()) {
    const _ = n.metadataRegistry.get(m[0])?.id;
    if (_) {
      const p = l.get(_);
      if (p && p !== m[0])
        throw new Error(`Duplicate schema id "${_}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      l.set(_, m[0]);
    }
  }
  const s = (m) => {
    const _ = n.target === "draft-2020-12" ? "$defs" : "definitions";
    if (n.external) {
      const b = n.external.registry.get(m[0])?.id, x = n.external.uri ?? ((w) => w);
      if (b)
        return { ref: x(b) };
      const k = m[1].defId ?? m[1].schema.id ?? `schema${n.counter++}`;
      return m[1].defId = k, { defId: k, ref: `${x("__shared")}#/${_}/${k}` };
    }
    if (m[1] === i)
      return { ref: "#" };
    const g = `#/${_}/`, v = m[1].schema.id ?? `__schema${n.counter++}`;
    return { defId: v, ref: g + v };
  }, u = (m) => {
    if (m[1].schema.$ref)
      return;
    const _ = m[1], { ref: p, defId: g } = s(m);
    _.def = { ..._.schema }, g && (_.defId = g);
    const v = _.schema;
    for (const b in v)
      delete v[b];
    v.$ref = p;
  };
  if (n.cycles === "throw")
    for (const m of n.seen.entries()) {
      const _ = m[1];
      if (_.cycle)
        throw new Error(`Cycle detected: #/${_.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const m of n.seen.entries()) {
    const _ = m[1];
    if (o === m[0]) {
      u(m);
      continue;
    }
    if (n.external) {
      const g = n.external.registry.get(m[0])?.id;
      if (o !== m[0] && g) {
        u(m);
        continue;
      }
    }
    if (n.metadataRegistry.get(m[0])?.id) {
      u(m);
      continue;
    }
    if (_.cycle) {
      u(m);
      continue;
    }
    if (_.count > 1 && n.reused === "ref") {
      u(m);
      continue;
    }
  }
}
function Yh(n, o) {
  const i = n.seen.get(o);
  if (!i)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const l = (m) => {
    const _ = n.seen.get(m);
    if (_.ref === null)
      return;
    const p = _.def ?? _.schema, g = { ...p }, v = _.ref;
    if (_.ref = null, v) {
      l(v);
      const x = n.seen.get(v), k = x.schema;
      if (k.$ref && (n.target === "draft-07" || n.target === "draft-04" || n.target === "openapi-3.0") ? (p.allOf = p.allOf ?? [], p.allOf.push(k)) : Object.assign(p, k), Object.assign(p, g), m._zod.parent === v)
        for (const C in p)
          C === "$ref" || C === "allOf" || C in g || delete p[C];
      if (k.$ref && x.def)
        for (const C in p)
          C === "$ref" || C === "allOf" || C in x.def && JSON.stringify(p[C]) === JSON.stringify(x.def[C]) && delete p[C];
    }
    const b = m._zod.parent;
    if (b && b !== v) {
      l(b);
      const x = n.seen.get(b);
      if (x?.schema.$ref && (p.$ref = x.schema.$ref, x.def))
        for (const k in p)
          k === "$ref" || k === "allOf" || k in x.def && JSON.stringify(p[k]) === JSON.stringify(x.def[k]) && delete p[k];
    }
    n.override({
      zodSchema: m,
      jsonSchema: p,
      path: _.path ?? []
    });
  };
  for (const m of [...n.seen.entries()].reverse())
    l(m[0]);
  const s = {};
  if (n.target === "draft-2020-12" ? s.$schema = "https://json-schema.org/draft/2020-12/schema" : n.target === "draft-07" ? s.$schema = "http://json-schema.org/draft-07/schema#" : n.target === "draft-04" ? s.$schema = "http://json-schema.org/draft-04/schema#" : n.target, n.external?.uri) {
    const m = n.external.registry.get(o)?.id;
    if (!m)
      throw new Error("Schema is missing an `id` property");
    s.$id = n.external.uri(m);
  }
  Object.assign(s, i.def ?? i.schema);
  const u = n.external?.defs ?? {};
  for (const m of n.seen.entries()) {
    const _ = m[1];
    _.def && _.defId && (u[_.defId] = _.def);
  }
  n.external || Object.keys(u).length > 0 && (n.target === "draft-2020-12" ? s.$defs = u : s.definitions = u);
  try {
    const m = JSON.parse(JSON.stringify(s));
    return Object.defineProperty(m, "~standard", {
      value: {
        ...o["~standard"],
        jsonSchema: {
          input: Jl(o, "input", n.processors),
          output: Jl(o, "output", n.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), m;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Mt(n, o) {
  const i = o ?? { seen: /* @__PURE__ */ new Set() };
  if (i.seen.has(n))
    return !1;
  i.seen.add(n);
  const l = n._zod.def;
  if (l.type === "transform")
    return !0;
  if (l.type === "array")
    return Mt(l.element, i);
  if (l.type === "set")
    return Mt(l.valueType, i);
  if (l.type === "lazy")
    return Mt(l.getter(), i);
  if (l.type === "promise" || l.type === "optional" || l.type === "nonoptional" || l.type === "nullable" || l.type === "readonly" || l.type === "default" || l.type === "prefault")
    return Mt(l.innerType, i);
  if (l.type === "intersection")
    return Mt(l.left, i) || Mt(l.right, i);
  if (l.type === "record" || l.type === "map")
    return Mt(l.keyType, i) || Mt(l.valueType, i);
  if (l.type === "pipe")
    return Mt(l.in, i) || Mt(l.out, i);
  if (l.type === "object") {
    for (const s in l.shape)
      if (Mt(l.shape[s], i))
        return !0;
    return !1;
  }
  if (l.type === "union") {
    for (const s of l.options)
      if (Mt(s, i))
        return !0;
    return !1;
  }
  if (l.type === "tuple") {
    for (const s of l.items)
      if (Mt(s, i))
        return !0;
    return !!(l.rest && Mt(l.rest, i));
  }
  return !1;
}
const mw = (n, o = {}) => (i) => {
  const l = Lh({ ...i, processors: o });
  return gt(n, l), Uh(l, n), Yh(l, n);
}, Jl = (n, o, i = {}) => (l) => {
  const { libraryOptions: s, target: u } = l ?? {}, m = Lh({ ...s ?? {}, target: u, io: o, processors: i });
  return gt(n, m), Uh(m, n), Yh(m, n);
}, fw = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, _w = (n, o, i, l) => {
  const s = i;
  s.type = "string";
  const { minimum: u, maximum: m, format: _, patterns: p, contentEncoding: g } = n._zod.bag;
  if (typeof u == "number" && (s.minLength = u), typeof m == "number" && (s.maxLength = m), _ && (s.format = fw[_] ?? _, s.format === "" && delete s.format, _ === "time" && delete s.format), g && (s.contentEncoding = g), p && p.size > 0) {
    const v = [...p];
    v.length === 1 ? s.pattern = v[0].source : v.length > 1 && (s.allOf = [
      ...v.map((b) => ({
        ...o.target === "draft-07" || o.target === "draft-04" || o.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: b.source
      }))
    ]);
  }
}, pw = (n, o, i, l) => {
  const s = i, { minimum: u, maximum: m, format: _, multipleOf: p, exclusiveMaximum: g, exclusiveMinimum: v } = n._zod.bag;
  typeof _ == "string" && _.includes("int") ? s.type = "integer" : s.type = "number", typeof v == "number" && (o.target === "draft-04" || o.target === "openapi-3.0" ? (s.minimum = v, s.exclusiveMinimum = !0) : s.exclusiveMinimum = v), typeof u == "number" && (s.minimum = u, typeof v == "number" && o.target !== "draft-04" && (v >= u ? delete s.minimum : delete s.exclusiveMinimum)), typeof g == "number" && (o.target === "draft-04" || o.target === "openapi-3.0" ? (s.maximum = g, s.exclusiveMaximum = !0) : s.exclusiveMaximum = g), typeof m == "number" && (s.maximum = m, typeof g == "number" && o.target !== "draft-04" && (g <= m ? delete s.maximum : delete s.exclusiveMaximum)), typeof p == "number" && (s.multipleOf = p);
}, gw = (n, o, i, l) => {
  i.not = {};
}, hw = (n, o, i, l) => {
}, vw = (n, o, i, l) => {
  const s = n._zod.def, u = gh(s.entries);
  u.every((m) => typeof m == "number") && (i.type = "number"), u.every((m) => typeof m == "string") && (i.type = "string"), i.enum = u;
}, yw = (n, o, i, l) => {
  const s = n._zod.def, u = [];
  for (const m of s.values)
    if (m === void 0) {
      if (o.unrepresentable === "throw")
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if (typeof m == "bigint") {
      if (o.unrepresentable === "throw")
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      u.push(Number(m));
    } else
      u.push(m);
  if (u.length !== 0) if (u.length === 1) {
    const m = u[0];
    i.type = m === null ? "null" : typeof m, o.target === "draft-04" || o.target === "openapi-3.0" ? i.enum = [m] : i.const = m;
  } else
    u.every((m) => typeof m == "number") && (i.type = "number"), u.every((m) => typeof m == "string") && (i.type = "string"), u.every((m) => typeof m == "boolean") && (i.type = "boolean"), u.every((m) => m === null) && (i.type = "null"), i.enum = u;
}, bw = (n, o, i, l) => {
  if (o.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, xw = (n, o, i, l) => {
  if (o.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, kw = (n, o, i, l) => {
  const s = i, u = n._zod.def, { minimum: m, maximum: _ } = n._zod.bag;
  typeof m == "number" && (s.minItems = m), typeof _ == "number" && (s.maxItems = _), s.type = "array", s.items = gt(u.element, o, { ...l, path: [...l.path, "items"] });
}, Sw = (n, o, i, l) => {
  const s = i, u = n._zod.def;
  s.type = "object", s.properties = {};
  const m = u.shape;
  for (const g in m)
    s.properties[g] = gt(m[g], o, {
      ...l,
      path: [...l.path, "properties", g]
    });
  const _ = new Set(Object.keys(m)), p = new Set([..._].filter((g) => {
    const v = u.shape[g]._zod;
    return o.io === "input" ? v.optin === void 0 : v.optout === void 0;
  }));
  p.size > 0 && (s.required = Array.from(p)), u.catchall?._zod.def.type === "never" ? s.additionalProperties = !1 : u.catchall ? u.catchall && (s.additionalProperties = gt(u.catchall, o, {
    ...l,
    path: [...l.path, "additionalProperties"]
  })) : o.io === "output" && (s.additionalProperties = !1);
}, ww = (n, o, i, l) => {
  const s = n._zod.def, u = s.inclusive === !1, m = s.options.map((_, p) => gt(_, o, {
    ...l,
    path: [...l.path, u ? "oneOf" : "anyOf", p]
  }));
  u ? i.oneOf = m : i.anyOf = m;
}, Ew = (n, o, i, l) => {
  const s = n._zod.def, u = gt(s.left, o, {
    ...l,
    path: [...l.path, "allOf", 0]
  }), m = gt(s.right, o, {
    ...l,
    path: [...l.path, "allOf", 1]
  }), _ = (g) => "allOf" in g && Object.keys(g).length === 1, p = [
    ..._(u) ? u.allOf : [u],
    ..._(m) ? m.allOf : [m]
  ];
  i.allOf = p;
}, Tw = (n, o, i, l) => {
  const s = i, u = n._zod.def;
  s.type = "object";
  const m = u.keyType, p = m._zod.bag?.patterns;
  if (u.mode === "loose" && p && p.size > 0) {
    const v = gt(u.valueType, o, {
      ...l,
      path: [...l.path, "patternProperties", "*"]
    });
    s.patternProperties = {};
    for (const b of p)
      s.patternProperties[b.source] = v;
  } else
    (o.target === "draft-07" || o.target === "draft-2020-12") && (s.propertyNames = gt(u.keyType, o, {
      ...l,
      path: [...l.path, "propertyNames"]
    })), s.additionalProperties = gt(u.valueType, o, {
      ...l,
      path: [...l.path, "additionalProperties"]
    });
  const g = m._zod.values;
  if (g) {
    const v = [...g].filter((b) => typeof b == "string" || typeof b == "number");
    v.length > 0 && (s.required = v);
  }
}, zw = (n, o, i, l) => {
  const s = n._zod.def, u = gt(s.innerType, o, l), m = o.seen.get(n);
  o.target === "openapi-3.0" ? (m.ref = s.innerType, i.nullable = !0) : i.anyOf = [u, { type: "null" }];
}, Nw = (n, o, i, l) => {
  const s = n._zod.def;
  gt(s.innerType, o, l);
  const u = o.seen.get(n);
  u.ref = s.innerType;
}, Aw = (n, o, i, l) => {
  const s = n._zod.def;
  gt(s.innerType, o, l);
  const u = o.seen.get(n);
  u.ref = s.innerType, i.default = JSON.parse(JSON.stringify(s.defaultValue));
}, Cw = (n, o, i, l) => {
  const s = n._zod.def;
  gt(s.innerType, o, l);
  const u = o.seen.get(n);
  u.ref = s.innerType, o.io === "input" && (i._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
}, Mw = (n, o, i, l) => {
  const s = n._zod.def;
  gt(s.innerType, o, l);
  const u = o.seen.get(n);
  u.ref = s.innerType;
  let m;
  try {
    m = s.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  i.default = m;
}, Ow = (n, o, i, l) => {
  const s = n._zod.def, u = o.io === "input" ? s.in._zod.def.type === "transform" ? s.out : s.in : s.out;
  gt(u, o, l);
  const m = o.seen.get(n);
  m.ref = u;
}, jw = (n, o, i, l) => {
  const s = n._zod.def;
  gt(s.innerType, o, l);
  const u = o.seen.get(n);
  u.ref = s.innerType, i.readOnly = !0;
}, Hh = (n, o, i, l) => {
  const s = n._zod.def;
  gt(s.innerType, o, l);
  const u = o.seen.get(n);
  u.ref = s.innerType;
}, Rw = /* @__PURE__ */ $("ZodISODateTime", (n, o) => {
  YS.init(n, o), tt.init(n, o);
});
function Dw(n) {
  return /* @__PURE__ */ K2(Rw, n);
}
const Lw = /* @__PURE__ */ $("ZodISODate", (n, o) => {
  HS.init(n, o), tt.init(n, o);
});
function Uw(n) {
  return /* @__PURE__ */ V2(Lw, n);
}
const Yw = /* @__PURE__ */ $("ZodISOTime", (n, o) => {
  ZS.init(n, o), tt.init(n, o);
});
function Hw(n) {
  return /* @__PURE__ */ q2(Yw, n);
}
const Zw = /* @__PURE__ */ $("ZodISODuration", (n, o) => {
  BS.init(n, o), tt.init(n, o);
});
function Bw(n) {
  return /* @__PURE__ */ X2(Zw, n);
}
const Gw = (n, o) => {
  bh.init(n, o), n.name = "ZodError", Object.defineProperties(n, {
    format: {
      value: (i) => Ok(n, i)
      // enumerable: false,
    },
    flatten: {
      value: (i) => Mk(n, i)
      // enumerable: false,
    },
    addIssue: {
      value: (i) => {
        n.issues.push(i), n.message = JSON.stringify(n.issues, td, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (i) => {
        n.issues.push(...i), n.message = JSON.stringify(n.issues, td, 2);
      }
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return n.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, mn = $("ZodError", Gw, {
  Parent: Error
}), Kw = /* @__PURE__ */ Ad(mn), Vw = /* @__PURE__ */ Cd(mn), qw = /* @__PURE__ */ rs(mn), Xw = /* @__PURE__ */ ls(mn), $w = /* @__PURE__ */ Dk(mn), Pw = /* @__PURE__ */ Lk(mn), Iw = /* @__PURE__ */ Uk(mn), Fw = /* @__PURE__ */ Yk(mn), Qw = /* @__PURE__ */ Hk(mn), Ww = /* @__PURE__ */ Zk(mn), Jw = /* @__PURE__ */ Bk(mn), e5 = /* @__PURE__ */ Gk(mn), it = /* @__PURE__ */ $("ZodType", (n, o) => (ot.init(n, o), Object.assign(n["~standard"], {
  jsonSchema: {
    input: Jl(n, "input"),
    output: Jl(n, "output")
  }
}), n.toJSONSchema = mw(n, {}), n.def = o, n.type = o.type, Object.defineProperty(n, "_def", { value: o }), n.check = (...i) => n.clone(Ea(o, {
  checks: [
    ...o.checks ?? [],
    ...i.map((l) => typeof l == "function" ? { _zod: { check: l, def: { check: "custom" }, onattach: [] } } : l)
  ]
}), {
  parent: !0
}), n.with = n.check, n.clone = (i, l) => Ta(n, i, l), n.brand = () => n, n.register = ((i, l) => (i.add(n, l), n)), n.parse = (i, l) => Kw(n, i, l, { callee: n.parse }), n.safeParse = (i, l) => qw(n, i, l), n.parseAsync = async (i, l) => Vw(n, i, l, { callee: n.parseAsync }), n.safeParseAsync = async (i, l) => Xw(n, i, l), n.spa = n.safeParseAsync, n.encode = (i, l) => $w(n, i, l), n.decode = (i, l) => Pw(n, i, l), n.encodeAsync = async (i, l) => Iw(n, i, l), n.decodeAsync = async (i, l) => Fw(n, i, l), n.safeEncode = (i, l) => Qw(n, i, l), n.safeDecode = (i, l) => Ww(n, i, l), n.safeEncodeAsync = async (i, l) => Jw(n, i, l), n.safeDecodeAsync = async (i, l) => e5(n, i, l), n.refine = (i, l) => n.check(P5(i, l)), n.superRefine = (i) => n.check(I5(i)), n.overwrite = (i) => n.check(/* @__PURE__ */ Po(i)), n.optional = () => wg(n), n.exactOptional = () => D5(n), n.nullable = () => Eg(n), n.nullish = () => wg(Eg(n)), n.nonoptional = (i) => B5(n, i), n.array = () => ad(n), n.or = (i) => Kh([n, i]), n.and = (i) => z5(n, i), n.transform = (i) => Tg(n, j5(i)), n.default = (i) => Y5(n, i), n.prefault = (i) => Z5(n, i), n.catch = (i) => K5(n, i), n.pipe = (i) => Tg(n, i), n.readonly = () => X5(n), n.describe = (i) => {
  const l = n.clone();
  return qi.add(l, { description: i }), l;
}, Object.defineProperty(n, "description", {
  get() {
    return qi.get(n)?.description;
  },
  configurable: !0
}), n.meta = (...i) => {
  if (i.length === 0)
    return qi.get(n);
  const l = n.clone();
  return qi.add(l, i[0]), l;
}, n.isOptional = () => n.safeParse(void 0).success, n.isNullable = () => n.safeParse(null).success, n.apply = (i) => i(n), n)), Zh = /* @__PURE__ */ $("_ZodString", (n, o) => {
  Md.init(n, o), it.init(n, o), n._zod.processJSONSchema = (l, s, u) => _w(n, l, s);
  const i = n._zod.bag;
  n.format = i.format ?? null, n.minLength = i.minimum ?? null, n.maxLength = i.maximum ?? null, n.regex = (...l) => n.check(/* @__PURE__ */ Q2(...l)), n.includes = (...l) => n.check(/* @__PURE__ */ ew(...l)), n.startsWith = (...l) => n.check(/* @__PURE__ */ tw(...l)), n.endsWith = (...l) => n.check(/* @__PURE__ */ nw(...l)), n.min = (...l) => n.check(/* @__PURE__ */ Wl(...l)), n.max = (...l) => n.check(/* @__PURE__ */ Rh(...l)), n.length = (...l) => n.check(/* @__PURE__ */ Dh(...l)), n.nonempty = (...l) => n.check(/* @__PURE__ */ Wl(1, ...l)), n.lowercase = (l) => n.check(/* @__PURE__ */ W2(l)), n.uppercase = (l) => n.check(/* @__PURE__ */ J2(l)), n.trim = () => n.check(/* @__PURE__ */ ow()), n.normalize = (...l) => n.check(/* @__PURE__ */ aw(...l)), n.toLowerCase = () => n.check(/* @__PURE__ */ iw()), n.toUpperCase = () => n.check(/* @__PURE__ */ rw()), n.slugify = () => n.check(/* @__PURE__ */ lw());
}), t5 = /* @__PURE__ */ $("ZodString", (n, o) => {
  Md.init(n, o), Zh.init(n, o), n.email = (i) => n.check(/* @__PURE__ */ k2(n5, i)), n.url = (i) => n.check(/* @__PURE__ */ z2(a5, i)), n.jwt = (i) => n.check(/* @__PURE__ */ G2(v5, i)), n.emoji = (i) => n.check(/* @__PURE__ */ N2(o5, i)), n.guid = (i) => n.check(/* @__PURE__ */ gg(bg, i)), n.uuid = (i) => n.check(/* @__PURE__ */ S2(Ml, i)), n.uuidv4 = (i) => n.check(/* @__PURE__ */ w2(Ml, i)), n.uuidv6 = (i) => n.check(/* @__PURE__ */ E2(Ml, i)), n.uuidv7 = (i) => n.check(/* @__PURE__ */ T2(Ml, i)), n.nanoid = (i) => n.check(/* @__PURE__ */ A2(i5, i)), n.guid = (i) => n.check(/* @__PURE__ */ gg(bg, i)), n.cuid = (i) => n.check(/* @__PURE__ */ C2(r5, i)), n.cuid2 = (i) => n.check(/* @__PURE__ */ M2(l5, i)), n.ulid = (i) => n.check(/* @__PURE__ */ O2(s5, i)), n.base64 = (i) => n.check(/* @__PURE__ */ H2(p5, i)), n.base64url = (i) => n.check(/* @__PURE__ */ Z2(g5, i)), n.xid = (i) => n.check(/* @__PURE__ */ j2(c5, i)), n.ksuid = (i) => n.check(/* @__PURE__ */ R2(u5, i)), n.ipv4 = (i) => n.check(/* @__PURE__ */ D2(d5, i)), n.ipv6 = (i) => n.check(/* @__PURE__ */ L2(m5, i)), n.cidrv4 = (i) => n.check(/* @__PURE__ */ U2(f5, i)), n.cidrv6 = (i) => n.check(/* @__PURE__ */ Y2(_5, i)), n.e164 = (i) => n.check(/* @__PURE__ */ B2(h5, i)), n.datetime = (i) => n.check(Dw(i)), n.date = (i) => n.check(Uw(i)), n.time = (i) => n.check(Hw(i)), n.duration = (i) => n.check(Bw(i));
});
function Pa(n) {
  return /* @__PURE__ */ x2(t5, n);
}
const tt = /* @__PURE__ */ $("ZodStringFormat", (n, o) => {
  et.init(n, o), Zh.init(n, o);
}), n5 = /* @__PURE__ */ $("ZodEmail", (n, o) => {
  AS.init(n, o), tt.init(n, o);
}), bg = /* @__PURE__ */ $("ZodGUID", (n, o) => {
  zS.init(n, o), tt.init(n, o);
}), Ml = /* @__PURE__ */ $("ZodUUID", (n, o) => {
  NS.init(n, o), tt.init(n, o);
}), a5 = /* @__PURE__ */ $("ZodURL", (n, o) => {
  CS.init(n, o), tt.init(n, o);
}), o5 = /* @__PURE__ */ $("ZodEmoji", (n, o) => {
  MS.init(n, o), tt.init(n, o);
}), i5 = /* @__PURE__ */ $("ZodNanoID", (n, o) => {
  OS.init(n, o), tt.init(n, o);
}), r5 = /* @__PURE__ */ $("ZodCUID", (n, o) => {
  jS.init(n, o), tt.init(n, o);
}), l5 = /* @__PURE__ */ $("ZodCUID2", (n, o) => {
  RS.init(n, o), tt.init(n, o);
}), s5 = /* @__PURE__ */ $("ZodULID", (n, o) => {
  DS.init(n, o), tt.init(n, o);
}), c5 = /* @__PURE__ */ $("ZodXID", (n, o) => {
  LS.init(n, o), tt.init(n, o);
}), u5 = /* @__PURE__ */ $("ZodKSUID", (n, o) => {
  US.init(n, o), tt.init(n, o);
}), d5 = /* @__PURE__ */ $("ZodIPv4", (n, o) => {
  GS.init(n, o), tt.init(n, o);
}), m5 = /* @__PURE__ */ $("ZodIPv6", (n, o) => {
  KS.init(n, o), tt.init(n, o);
}), f5 = /* @__PURE__ */ $("ZodCIDRv4", (n, o) => {
  VS.init(n, o), tt.init(n, o);
}), _5 = /* @__PURE__ */ $("ZodCIDRv6", (n, o) => {
  qS.init(n, o), tt.init(n, o);
}), p5 = /* @__PURE__ */ $("ZodBase64", (n, o) => {
  XS.init(n, o), tt.init(n, o);
}), g5 = /* @__PURE__ */ $("ZodBase64URL", (n, o) => {
  PS.init(n, o), tt.init(n, o);
}), h5 = /* @__PURE__ */ $("ZodE164", (n, o) => {
  IS.init(n, o), tt.init(n, o);
}), v5 = /* @__PURE__ */ $("ZodJWT", (n, o) => {
  QS.init(n, o), tt.init(n, o);
}), Bh = /* @__PURE__ */ $("ZodNumber", (n, o) => {
  Ch.init(n, o), it.init(n, o), n._zod.processJSONSchema = (l, s, u) => pw(n, l, s), n.gt = (l, s) => n.check(/* @__PURE__ */ vg(l, s)), n.gte = (l, s) => n.check(/* @__PURE__ */ Yu(l, s)), n.min = (l, s) => n.check(/* @__PURE__ */ Yu(l, s)), n.lt = (l, s) => n.check(/* @__PURE__ */ hg(l, s)), n.lte = (l, s) => n.check(/* @__PURE__ */ Uu(l, s)), n.max = (l, s) => n.check(/* @__PURE__ */ Uu(l, s)), n.int = (l) => n.check(kg(l)), n.safe = (l) => n.check(kg(l)), n.positive = (l) => n.check(/* @__PURE__ */ vg(0, l)), n.nonnegative = (l) => n.check(/* @__PURE__ */ Yu(0, l)), n.negative = (l) => n.check(/* @__PURE__ */ hg(0, l)), n.nonpositive = (l) => n.check(/* @__PURE__ */ Uu(0, l)), n.multipleOf = (l, s) => n.check(/* @__PURE__ */ yg(l, s)), n.step = (l, s) => n.check(/* @__PURE__ */ yg(l, s)), n.finite = () => n;
  const i = n._zod.bag;
  n.minValue = Math.max(i.minimum ?? Number.NEGATIVE_INFINITY, i.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, n.maxValue = Math.min(i.maximum ?? Number.POSITIVE_INFINITY, i.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, n.isInt = (i.format ?? "").includes("int") || Number.isSafeInteger(i.multipleOf ?? 0.5), n.isFinite = !0, n.format = i.format ?? null;
});
function xg(n) {
  return /* @__PURE__ */ $2(Bh, n);
}
const y5 = /* @__PURE__ */ $("ZodNumberFormat", (n, o) => {
  WS.init(n, o), Bh.init(n, o);
});
function kg(n) {
  return /* @__PURE__ */ P2(y5, n);
}
const b5 = /* @__PURE__ */ $("ZodUnknown", (n, o) => {
  JS.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => hw();
});
function Sg() {
  return /* @__PURE__ */ I2(b5);
}
const x5 = /* @__PURE__ */ $("ZodNever", (n, o) => {
  e2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => gw(n, i, l);
});
function k5(n) {
  return /* @__PURE__ */ F2(x5, n);
}
const S5 = /* @__PURE__ */ $("ZodArray", (n, o) => {
  t2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => kw(n, i, l, s), n.element = o.element, n.min = (i, l) => n.check(/* @__PURE__ */ Wl(i, l)), n.nonempty = (i) => n.check(/* @__PURE__ */ Wl(1, i)), n.max = (i, l) => n.check(/* @__PURE__ */ Rh(i, l)), n.length = (i, l) => n.check(/* @__PURE__ */ Dh(i, l)), n.unwrap = () => n.element;
});
function ad(n, o) {
  return /* @__PURE__ */ sw(S5, n, o);
}
const w5 = /* @__PURE__ */ $("ZodObject", (n, o) => {
  a2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Sw(n, i, l, s), Ke(n, "shape", () => o.shape), n.keyof = () => $i(Object.keys(n._zod.def.shape)), n.catchall = (i) => n.clone({ ...n._zod.def, catchall: i }), n.passthrough = () => n.clone({ ...n._zod.def, catchall: Sg() }), n.loose = () => n.clone({ ...n._zod.def, catchall: Sg() }), n.strict = () => n.clone({ ...n._zod.def, catchall: k5() }), n.strip = () => n.clone({ ...n._zod.def, catchall: void 0 }), n.extend = (i) => Tk(n, i), n.safeExtend = (i) => zk(n, i), n.merge = (i) => Nk(n, i), n.pick = (i) => wk(n, i), n.omit = (i) => Ek(n, i), n.partial = (...i) => Ak(Vh, n, i[0]), n.required = (...i) => Ck(qh, n, i[0]);
});
function Gh(n, o) {
  const i = {
    type: "object",
    shape: n ?? {},
    ...he(o)
  };
  return new w5(i);
}
const E5 = /* @__PURE__ */ $("ZodUnion", (n, o) => {
  o2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => ww(n, i, l, s), n.options = o.options;
});
function Kh(n, o) {
  return new E5({
    type: "union",
    options: n,
    ...he(o)
  });
}
const T5 = /* @__PURE__ */ $("ZodIntersection", (n, o) => {
  i2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Ew(n, i, l, s);
});
function z5(n, o) {
  return new T5({
    type: "intersection",
    left: n,
    right: o
  });
}
const N5 = /* @__PURE__ */ $("ZodRecord", (n, o) => {
  r2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Tw(n, i, l, s), n.keyType = o.keyType, n.valueType = o.valueType;
});
function A5(n, o, i) {
  return new N5({
    type: "record",
    keyType: n,
    valueType: o,
    ...he(i)
  });
}
const od = /* @__PURE__ */ $("ZodEnum", (n, o) => {
  l2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (l, s, u) => vw(n, l, s), n.enum = o.entries, n.options = Object.values(o.entries);
  const i = new Set(Object.keys(o.entries));
  n.extract = (l, s) => {
    const u = {};
    for (const m of l)
      if (i.has(m))
        u[m] = o.entries[m];
      else
        throw new Error(`Key ${m} not found in enum`);
    return new od({
      ...o,
      checks: [],
      ...he(s),
      entries: u
    });
  }, n.exclude = (l, s) => {
    const u = { ...o.entries };
    for (const m of l)
      if (i.has(m))
        delete u[m];
      else
        throw new Error(`Key ${m} not found in enum`);
    return new od({
      ...o,
      checks: [],
      ...he(s),
      entries: u
    });
  };
});
function $i(n, o) {
  const i = Array.isArray(n) ? Object.fromEntries(n.map((l) => [l, l])) : n;
  return new od({
    type: "enum",
    entries: i,
    ...he(o)
  });
}
const C5 = /* @__PURE__ */ $("ZodLiteral", (n, o) => {
  s2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => yw(n, i, l), n.values = new Set(o.values), Object.defineProperty(n, "value", {
    get() {
      if (o.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return o.values[0];
    }
  });
});
function M5(n, o) {
  return new C5({
    type: "literal",
    values: Array.isArray(n) ? n : [n],
    ...he(o)
  });
}
const O5 = /* @__PURE__ */ $("ZodTransform", (n, o) => {
  c2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => xw(n, i), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      throw new _h(n.constructor.name);
    i.addIssue = (u) => {
      if (typeof u == "string")
        i.issues.push(Ii(u, i.value, o));
      else {
        const m = u;
        m.fatal && (m.continue = !1), m.code ?? (m.code = "custom"), m.input ?? (m.input = i.value), m.inst ?? (m.inst = n), i.issues.push(Ii(m));
      }
    };
    const s = o.transform(i.value, i);
    return s instanceof Promise ? s.then((u) => (i.value = u, i)) : (i.value = s, i);
  };
});
function j5(n) {
  return new O5({
    type: "transform",
    transform: n
  });
}
const Vh = /* @__PURE__ */ $("ZodOptional", (n, o) => {
  jh.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Hh(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function wg(n) {
  return new Vh({
    type: "optional",
    innerType: n
  });
}
const R5 = /* @__PURE__ */ $("ZodExactOptional", (n, o) => {
  u2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Hh(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function D5(n) {
  return new R5({
    type: "optional",
    innerType: n
  });
}
const L5 = /* @__PURE__ */ $("ZodNullable", (n, o) => {
  d2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => zw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function Eg(n) {
  return new L5({
    type: "nullable",
    innerType: n
  });
}
const U5 = /* @__PURE__ */ $("ZodDefault", (n, o) => {
  m2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Aw(n, i, l, s), n.unwrap = () => n._zod.def.innerType, n.removeDefault = n.unwrap;
});
function Y5(n, o) {
  return new U5({
    type: "default",
    innerType: n,
    get defaultValue() {
      return typeof o == "function" ? o() : vh(o);
    }
  });
}
const H5 = /* @__PURE__ */ $("ZodPrefault", (n, o) => {
  f2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Cw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function Z5(n, o) {
  return new H5({
    type: "prefault",
    innerType: n,
    get defaultValue() {
      return typeof o == "function" ? o() : vh(o);
    }
  });
}
const qh = /* @__PURE__ */ $("ZodNonOptional", (n, o) => {
  _2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Nw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function B5(n, o) {
  return new qh({
    type: "nonoptional",
    innerType: n,
    ...he(o)
  });
}
const G5 = /* @__PURE__ */ $("ZodCatch", (n, o) => {
  p2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Mw(n, i, l, s), n.unwrap = () => n._zod.def.innerType, n.removeCatch = n.unwrap;
});
function K5(n, o) {
  return new G5({
    type: "catch",
    innerType: n,
    catchValue: typeof o == "function" ? o : () => o
  });
}
const V5 = /* @__PURE__ */ $("ZodPipe", (n, o) => {
  g2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => Ow(n, i, l, s), n.in = o.in, n.out = o.out;
});
function Tg(n, o) {
  return new V5({
    type: "pipe",
    in: n,
    out: o
    // ...util.normalizeParams(params),
  });
}
const q5 = /* @__PURE__ */ $("ZodReadonly", (n, o) => {
  h2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => jw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function X5(n) {
  return new q5({
    type: "readonly",
    innerType: n
  });
}
const $5 = /* @__PURE__ */ $("ZodCustom", (n, o) => {
  v2.init(n, o), it.init(n, o), n._zod.processJSONSchema = (i, l, s) => bw(n, i);
});
function P5(n, o = {}) {
  return /* @__PURE__ */ cw($5, n, o);
}
function I5(n) {
  return /* @__PURE__ */ uw(n);
}
function ct(n, o) {
  return typeof n == typeof o ? n : o;
}
function Ol(n) {
  return typeof n == "string";
}
function Xi(n) {
  return typeof n == "number";
}
const F5 = /^[a-z][a-z0-9_]*\.[a-z0-9][a-z0-9_]*$/, Xh = Pa().regex(F5, "Invalid entity ID format. Expected: domain.object_id"), Q5 = Xh.refine((n) => n.startsWith("vacuum."), {
  message: "Expected vacuum.* entity"
}), W5 = Xh.refine((n) => n.startsWith("camera."), {
  message: "Expected camera.* entity"
}), J5 = Gh({
  type: M5("stop"),
  action: $i(["stop", "stop_and_dock"])
}), eE = ["theme", "custom_theme"], tE = Gh({
  type: Pa(),
  entity: Q5,
  map_entity: W5.optional(),
  title: Pa().optional(),
  language: Pa().optional(),
  default_mode: $i(["room", "all", "zone"]).optional(),
  default_room_view: $i(["map", "list"]).optional(),
  buttons: ad(J5).optional(),
  map_overlays: ad($i(["vacuum", "charger", "room_labels"])).optional(),
  room_names: A5(Pa(), Pa()).optional(),
  room_label_scale: xg().positive().optional(),
  map_height: Kh([Pa(), xg().positive()]).optional()
}).passthrough();
function nE(n) {
  const o = tE.safeParse(n);
  return o.success ? {
    valid: !0,
    errors: [],
    warnings: eE.filter((l) => l in o.data).map(
      (l) => `${l} is ignored; the card follows the active Home Assistant theme`
    ),
    data: o.data
  } : {
    valid: !1,
    errors: o.error.issues.map((l) => {
      const s = l.path.join(".");
      return s ? `${s}: ${l.message}` : l.message;
    }),
    warnings: []
  };
}
function zg(n) {
  if (typeof n == "string") return n;
  if (n && typeof n == "object" && typeof n.name == "string") return n.name;
}
const aE = 1e-6;
function Ng(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function es(n) {
  if (!Array.isArray(n))
    return null;
  const o = n.flatMap((i) => !Array.isArray(i) || i.length !== 2 || !Ng(i[0]) || !Ng(i[1]) ? [] : [{ x: i[0], y: i[1] }]);
  return o.length >= 3 ? o : null;
}
function oE(n) {
  if (Array.isArray(n.outlines)) {
    const i = n.outlines.flatMap((l) => {
      const s = es(l);
      return s ? [s] : [];
    });
    if (i.length > 0)
      return i;
  }
  const o = es(n.outline);
  return o ? [o] : void 0;
}
function iE(n) {
  return Math.abs(
    n.reduce((o, i, l) => {
      const s = n[(l + 1) % n.length];
      return o + i.x * s.y - s.x * i.y;
    }, 0) / 2
  );
}
function Hu(n, o) {
  const i = n.map(({ x: l, y: s }) => o.vacuumToMap({ x: l, y: s }));
  return i.every(({ x: l, y: s }) => Number.isFinite(l) && Number.isFinite(s)) && iE(i) > aE ? i : null;
}
function Zu(n) {
  return n.map(
    (o) => `M ${o[0].x} ${o[0].y} ${o.slice(1).map(({ x: i, y: l }) => `L ${i} ${l}`).join(" ")} Z`
  ).join(" ");
}
function Ag(n, o, i) {
  return i ? i[String(n)] ?? i[o] ?? o : o;
}
function Od(n, o) {
  return n ? Array.isArray(n) ? n.map((i) => {
    const l = Number(i.id ?? i.room_id ?? 0), s = Ag(l, i.name ?? `Room ${l}`, o), u = i.outline ?? i.vertexs, m = es(u), _ = m && m.length >= 3 ? [m] : void 0;
    return {
      id: l,
      name: s,
      icon: zg(i.icon),
      visibility: i.visibility,
      rings: _,
      outline: u,
      x: i.label?.x ?? i.centroid?.[0] ?? i.x,
      y: i.label?.y ?? i.centroid?.[1] ?? i.y,
      x0: i.x0,
      y0: i.y0,
      x1: i.x1,
      y1: i.y1
    };
  }) : typeof n == "object" ? Object.values(n).map((l) => {
    const s = Number(l.room_id ?? l.id ?? 0);
    return {
      id: s,
      name: Ag(s, l.name ?? `Room ${s}`, o),
      icon: zg(l.icon),
      visibility: l.visibility,
      rings: oE(l),
      outline: l.outline,
      x0: l.x0,
      y0: l.y0,
      x1: l.x1,
      y1: l.y1,
      x: l.x,
      y: l.y
    };
  }) : [] : [];
}
function rE(n, o, i) {
  const l = n.states[o];
  return l?.attributes?.rooms ? Od(l.attributes.rooms, i) : (ge.debug("RoomParser", "No rooms found in camera entity:", o), []);
}
function lE(n, o) {
  if (n.rings?.length) {
    const s = n.rings.flatMap((u) => {
      const m = Hu(u, o);
      return m ? [m] : [];
    });
    return s.length > 0 ? Zu(s) : "";
  }
  const i = n.outline;
  if (i && Array.isArray(i) && i.length >= 3) {
    const s = es(i);
    if (s) {
      const u = Hu(s, o);
      if (u) return Zu([u]);
    }
  }
  if (n.x0 === void 0 || n.y0 === void 0 || n.x1 === void 0 || n.y1 === void 0)
    return ge.warn("Room missing coordinates:", n), "";
  const l = Hu(
    [
      { x: n.x0, y: n.y0 },
      { x: n.x1, y: n.y0 },
      { x: n.x1, y: n.y1 },
      { x: n.x0, y: n.y1 }
    ],
    o
  );
  return l ? Zu([l]) : "";
}
function $h(n, o, i, l) {
  if (n) return n;
  if (o) return o;
  if (!i || !l) return "";
  const s = l.replace(/^vacuum\./, "");
  return Object.keys(i.states).find(
    (m) => m.startsWith("camera.") && (m.includes(s) || m.includes("cleaning_map") || m.includes("map"))
  ) || "";
}
function sE(n, o) {
  const i = ct(n.attributes.status, ""), l = n.attributes.segment_cleaning || !1, s = n.attributes.zone_cleaning || !1;
  if (n.attributes.started) {
    if (l || i.toLowerCase().includes("room"))
      return "room";
    if (s || i.toLowerCase().includes("zone"))
      return "zone";
  }
  return o;
}
function cE(n, o, i, l) {
  const s = n.states[o], u = n.states[i], m = /* @__PURE__ */ new Map();
  if (!s) return m;
  const _ = s.attributes.segment_cleaning === !0, p = s.attributes.active_segments;
  if (!_ || !p || !Array.isArray(p))
    return m;
  const g = /* @__PURE__ */ new Map();
  if (u?.attributes?.rooms) {
    const v = Od(u.attributes.rooms, l);
    for (const b of v)
      g.set(b.id, b.name);
  }
  return p.forEach((v) => {
    const b = g.get(v) || `Room ${v}`;
    m.set(v, b);
  }), m;
}
const Ph = 1e-9, Cg = 1e-6, jl = 0.05;
function Mg(n) {
  return Number.isFinite(n.x) && Number.isFinite(n.y);
}
function jd(n, o, i, l) {
  return n * l - i * o;
}
function Og(n, o, i, l) {
  const s = Math.abs(jd(n, o, i, l)), u = Math.max(Math.hypot(n, o) * Math.hypot(i, l), 1);
  return s <= Ph * u;
}
function Rl(n, o) {
  return {
    x: n.a * o.x + n.b * o.y + n.c,
    y: n.d * o.x + n.e * o.y + n.f
  };
}
function uE(n) {
  const o = jd(n.a, n.d, n.b, n.e), i = Math.max(Math.hypot(n.a, n.d) * Math.hypot(n.b, n.e), 1);
  if (Math.abs(o) <= Ph * i)
    return null;
  const l = n.e / o, s = -n.b / o, u = -n.d / o, m = n.a / o;
  return {
    a: l,
    b: s,
    c: -(l * n.c + s * n.f),
    d: u,
    e: m,
    f: -(u * n.c + m * n.f)
  };
}
function jg(n, o) {
  return Math.hypot(n.x - o.x, n.y - o.y);
}
function Rd(n, o, i) {
  const l = n.filter((s) => Mg(s.vacuum) && Mg(s.map));
  if (l.length < 3)
    return null;
  for (let s = 0; s < l.length - 2; s += 1)
    for (let u = s + 1; u < l.length - 1; u += 1)
      for (let m = u + 1; m < l.length; m += 1) {
        const _ = l[s], p = l[u], g = l[m], v = p.vacuum.x - _.vacuum.x, b = p.vacuum.y - _.vacuum.y, x = g.vacuum.x - _.vacuum.x, k = g.vacuum.y - _.vacuum.y, w = p.map.x - _.map.x, C = p.map.y - _.map.y, M = g.map.x - _.map.x, A = g.map.y - _.map.y;
        if (Og(v, b, x, k) || Og(w, C, M, A))
          continue;
        const H = jd(v, b, x, k), j = {
          a: k / H,
          b: -x / H,
          d: -b / H,
          e: v / H
        }, L = {
          a: w * j.a + M * j.d,
          b: w * j.b + M * j.e,
          c: 0,
          d: C * j.a + A * j.d,
          e: C * j.b + A * j.e,
          f: 0
        };
        L.c = _.map.x - L.a * _.vacuum.x - L.b * _.vacuum.y, L.f = _.map.y - L.d * _.vacuum.x - L.e * _.vacuum.y;
        const B = uE(L);
        if (!(!B || l.some((V) => {
          const te = Rl(L, V.vacuum), oe = Rl(B, te);
          return jg(te, V.map) > Cg || jg(oe, V.vacuum) > Cg;
        })))
          return {
            source: o,
            commandSafe: i,
            vacuumToMap: (V) => Rl(L, V),
            mapToVacuum: (V) => Rl(B, V)
          };
      }
  return null;
}
function dE(n) {
  return Rd(n, "calibration", !0);
}
function mE(n, o, i) {
  let l = Math.trunc(
    o.width * o.scale + o.padding[0] + o.padding[2] - o.crop[0] - o.crop[2]
  ), s = Math.trunc(
    o.height * o.scale + o.padding[1] + o.padding[3] - o.crop[1] - o.crop[3]
  ), { x: u, y: m } = n;
  for (let _ = i; _ > 0; _ -= 90) {
    const p = m, g = l - u;
    u = p, m = g, [l, s] = [s, l];
  }
  return { x: u, y: m };
}
function fE(n, o, i) {
  const l = {
    x: (n.x - o.left) / o.gridSize * o.scale + o.padding[0] - o.crop[0],
    y: (o.height * o.gridSize - 1 - (n.y - o.top)) / o.gridSize * o.scale + o.padding[1] - o.crop[1]
  };
  return mE(l, o, i);
}
function _E(n, o) {
  const l = [
    { x: 0, y: 0 },
    { x: 1e3, y: 0 },
    { x: 0, y: 1e3 }
  ].map((s) => ({
    vacuum: s,
    map: fE(s, n, o)
  }));
  return Rd(l, "dimensions", !0);
}
function pE(n, o, i, l) {
  const s = n.flatMap((C) => C.x0 === void 0 || C.y0 === void 0 || C.x1 === void 0 || C.y1 === void 0 ? [] : [
    { x: C.x0, y: C.y0 },
    { x: C.x1, y: C.y1 }
  ]);
  if (s.length === 0 || o <= 0 || i <= 0)
    return null;
  const u = Math.min(...s.map((C) => C.x)), m = Math.max(...s.map((C) => C.x)), _ = Math.min(...s.map((C) => C.y)), p = Math.max(...s.map((C) => C.y));
  if (u === m || _ === p)
    return null;
  const g = o * jl, v = o * (1 - jl), b = i * jl, x = i * (1 - jl), k = [
    { x: u, y: _ },
    { x: m, y: _ },
    { x: u, y: p }
  ], w = {
    0: [
      { x: g, y: x },
      { x: v, y: x },
      { x: g, y: b }
    ],
    90: [
      { x: g, y: b },
      { x: g, y: x },
      { x: v, y: b }
    ],
    180: [
      { x: v, y: b },
      { x: g, y: b },
      { x: v, y: x }
    ],
    270: [
      { x: v, y: x },
      { x: v, y: b },
      { x: g, y: x }
    ]
  };
  return Rd(
    k.map((C, M) => ({ vacuum: C, map: w[l][M] })),
    "room_estimate",
    !1
  );
}
function gE({
  calibrationPoints: n,
  dimensions: o,
  rooms: i,
  rotation: l,
  imageWidth: s,
  imageHeight: u
}) {
  if (n) {
    const m = dE(n);
    if (m)
      return m;
  }
  if (o) {
    const m = _E(o, l);
    if (m)
      return m;
  }
  return pE(i, s, u, l);
}
function Bu(n) {
  if (n == null) return null;
  const o = String(n).trim();
  return o.length > 0 && o !== "0" && o !== "null" && o !== "undefined" ? o : null;
}
function hE(n, o, i = null) {
  const l = Bu(n), s = Bu(o?.map_id), u = Bu(o?.saved_map_id), m = o?.entity_picture, _ = typeof m == "string" && m.length > 0 ? m : null, p = _ === null ? null : `${s || "live"}:${u || "live"}`, g = !!(l === null || s === null || u === l || s === l || s && l && String(s) === String(l));
  return {
    floorId: l === null ? null : Number.isFinite(Number(l)) ? Number(l) : l,
    floorReady: g,
    imageToken: _,
    imageKey: p,
    // A picture only counts as ready when it was loaded for this exact map key.
    // Comparing the cache-busting token instead would mark a previous floor's picture
    // as ready; comparing the key keeps same-map token refreshes ready.
    imageReady: p !== null && p === i
  };
}
function vE(n, o) {
  if (n.size !== o.size) return !1;
  const i = [...n.keys()], l = [...o.keys()];
  return i.every((s, u) => s === l[u]);
}
function yE({
  floorChanged: n,
  mapReady: o,
  isSegmentCleaning: i,
  selectedRooms: l,
  activeSegments: s
}) {
  if (!o || !i || s.size === 0)
    return { rooms: n ? /* @__PURE__ */ new Map() : null, clearZone: n, selectRoomMode: !1 };
  const u = n || !vE(l, s);
  return {
    rooms: u ? s : null,
    clearZone: n,
    selectRoomMode: u
  };
}
function bE({
  hasCamera: n,
  imageFailed: o,
  floorReady: i,
  imageReady: l,
  roomCount: s,
  hasTransform: u
}) {
  return n ? o ? "image_failed" : !i || !l ? null : s === 0 ? "no_rooms" : u ? null : "bad_calibration" : "no_camera";
}
const xE = [
  { key: "start_auto_empty", labelKey: "settings.station_controls.start_auto_empty" },
  { key: "self_clean", labelKey: "settings.station_controls.self_clean" },
  { key: "manual_drying", labelKey: "settings.station_controls.manual_drying" }
];
function kE(n, o) {
  return !1;
}
function SE(n, o = !1) {
  return "good";
}
const wE = /* @__PURE__ */ new Set([
  "normal",
  "depth",
  "normal_circle",
  "depth_circle",
  "normal_poly",
  "depth_poly"
]), EE = /* @__PURE__ */ new Set(["normal", "depth", "clean", "zone"]);
function TE(n) {
  const o = String(n.type ?? "").trim().toLowerCase(), i = String(n.active ?? "").trim().toLowerCase();
  return wE.has(i) || EE.has(o) ? null : o === "line" || o === "wall" || o === "virtual_wall" || i === "line" ? "wall" : o === "mop" || o === "no_mop" || o === "nomop" ? "nomop" : o === "forbid" || o === "no_go" || o === "nogo" || o === "sweep" ? "nogo" : String(n.forbidType ?? "").trim().toLowerCase() === "mop" ? "nomop" : "nogo";
}
function zE(n, o) {
  const i = Number(o), l = Number.isFinite(i) && i >= 1 ? Math.floor(i) : 1, s = Number(n), u = Number.isFinite(s) && s >= 1 ? Math.floor(s) : 1;
  return u > 1 ? Math.max(u, l) : l;
}
function NE(n, o) {
  return n && !o;
}
function AE(n, o) {
  const i = n ? yx[n] : void 0, l = o ? bx[o] : void 0;
  return i && i !== "other" ? i : l === "cleaning" || l === "paused" || l === "returning" ? l : i ?? l ?? xx;
}
function CE(n) {
  return n && Fp[n] ? Fp[n] : Sx;
}
function ME(n, o, i) {
  const l = n === "cleaning", s = n === "paused", u = l || s, m = Nt(o), _ = m === "mopping", p = m === "sweeping", g = m === "mopping_after_sweeping";
  return {
    canChangeCleaningMode: n === "idle" || u && !g,
    canChangeSuctionPower: !_ && !i,
    canChangeWetness: !p && !i,
    canChangeRoute: !u,
    canChangeMopFrequency: !u,
    canToggleMaxPower: (p || g) && !i,
    canStartCleaning: !u && n !== "returning" && n !== "error",
    canPause: l,
    canResume: s,
    canStop: u,
    canDock: n !== "returning" && n !== "maintenance"
  };
}
function OE(n, o) {
  return n || (typeof o == "string" ? o : "");
}
function jE(n, o, i, l) {
  return N.useMemo(() => {
    const s = dn(n, i), u = s.state ?? o.state ?? "unknown", m = AE(s.state, o.state), _ = CE(s.state), p = o.attributes.customized_cleaning === !0, g = ME(m, l, p);
    return {
      phase: m,
      task: _,
      rawState: u,
      cleaningMode: l,
      isCustomizedCleaning: p,
      controls: g
    };
  }, [n, o, i, l]);
}
function RE({
  hass: n,
  entity: o,
  config: i,
  language: l,
  deviceEntities: s,
  children: u
}) {
  const m = N.useMemo(() => ih(l), [l]), _ = s.get("select", hn.CLEANING_MODE.key), p = OE(
    er(_ ? n.states[_] : void 0).value,
    o.attributes.cleaning_mode
  ), g = jE(n, o, s.get("sensor", "state"), p), v = N.useMemo(
    () => ({ hass: n, entity: o, config: i, language: l, isRtl: m, machineState: g, deviceEntities: s }),
    [n, o, i, l, m, g, s]
  );
  return /* @__PURE__ */ f.jsx(bd.Provider, { value: v, children: u });
}
function DE() {
  const n = os();
  return { getStopAction: N.useCallback(() => n.buttons?.find((l) => l.type === "stop")?.action ?? "stop_and_dock", [n.buttons]) };
}
const Rg = "standard", Dg = 2, Lg = "1", LE = ["quiet", "standard", "powerful", "max"], UE = ["1", "2"];
function Ih(n) {
  return `botslab_room_settings_${n}`;
}
function ql(n) {
  try {
    const o = localStorage.getItem(Ih(n));
    return o ? JSON.parse(o) : {};
  } catch {
    return {};
  }
}
function YE(n, o) {
  try {
    localStorage.setItem(Ih(n), JSON.stringify(o));
  } catch {
  }
}
function HE({
  hass: n,
  vacuumEntityId: o,
  rooms: i
}) {
  const [l, s] = N.useState(() => ({
    entityId: o,
    configs: ql(o)
  })), u = l.entityId === o ? l.configs : ql(o), m = N.useCallback(
    (k, w) => {
      s((C) => {
        const M = C.entityId === o ? C.configs : ql(o), A = M[k] || {
          suctionLevel: Rg,
          wetnessLevel: Dg,
          cleaningTimes: Lg
        }, H = { ...M, [k]: { ...A, ...w } };
        return YE(o, H), ge.debug("RoomSettings", "Updated room config:", k, w), { entityId: o, configs: H };
      });
    },
    [o]
  ), _ = N.useCallback(
    (k, w) => {
      m(k, { suctionLevel: w });
    },
    [m]
  ), p = N.useCallback(
    (k, w) => {
      m(k, { wetnessLevel: w });
    },
    [m]
  ), g = N.useCallback(
    (k, w) => {
      m(k, { cleaningTimes: w });
    },
    [m]
  ), v = N.useCallback((k, w) => {
  }, []), b = N.useCallback((k, w) => {
  }, []), x = /* @__PURE__ */ new Map();
  for (const k of i) {
    const w = u[k.id] || {
      suctionLevel: Rg,
      wetnessLevel: Dg,
      cleaningTimes: Lg
    };
    x.set(k.id, {
      roomId: k.id,
      roomName: k.name,
      suctionLevel: w.suctionLevel,
      suctionLevelOptions: LE,
      wetnessLevel: w.wetnessLevel,
      wetnessMin: 1,
      wetnessMax: 3,
      cleaningTimes: w.cleaningTimes,
      cleaningTimesOptions: UE,
      mopPressure: null,
      mopPressureOptions: [],
      mopTemperature: null,
      mopTemperatureOptions: [],
      hasEntities: !0
    });
  }
  return {
    roomSettings: x,
    setSuctionLevel: _,
    setWetnessLevel: p,
    setCleaningTimes: g,
    setMopPressure: v,
    setMopTemperature: b
  };
}
const ZE = 4e3;
function Fh() {
  const [n, o] = N.useState(null);
  return N.useEffect(() => {
    if (n === null) return;
    const l = window.setTimeout(() => o(null), ZE);
    return () => window.clearTimeout(l);
  }, [n]), { armedKey: n, tap: (l, s) => {
    if (n !== l) {
      o(l);
      return;
    }
    o(null), s();
  } };
}
function Dl(n, o = []) {
  const [i, l] = N.useState([]), s = sh({ selectOptions: n, attributeList: o, rememberedOptions: i });
  return lh(i, s.rememberedOptions) || l(s.rememberedOptions), s;
}
function vn(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function Ug(n) {
  return !Array.isArray(n) || n.length !== 4 || !n.every(vn) ? null : [n[0], n[1], n[2], n[3]];
}
function BE(n) {
  if (!Array.isArray(n))
    return null;
  const o = [];
  for (const i of n) {
    if (typeof i != "object" || i === null)
      return null;
    const l = i;
    if (!vn(l.vacuum?.x) || !vn(l.vacuum.y) || !vn(l.map?.x) || !vn(l.map.y))
      return null;
    o.push({
      vacuum: { x: l.vacuum.x, y: l.vacuum.y },
      map: { x: l.map.x, y: l.map.y }
    });
  }
  return o.length >= 3 ? o : null;
}
function GE(n) {
  const { top: o, left: i, height: l, width: s, grid_size: u } = n;
  if (!vn(o) || !vn(i) || !vn(l) || !vn(s) || !vn(u) || l <= 0 || s <= 0 || u <= 0)
    return null;
  const m = n.scale === void 0 ? 1 : n.scale;
  if (!vn(m) || m <= 0)
    return null;
  const _ = n.padding === void 0 ? [0, 0, 0, 0] : Ug(n.padding), p = n.crop === void 0 ? [0, 0, 0, 0] : Ug(n.crop);
  return !_ || !p ? null : { top: o, left: i, height: l, width: s, gridSize: u, scale: m, padding: _, crop: p };
}
function KE(n) {
  return n === 90 || n === 180 || n === 270 ? n : 0;
}
function VE({
  hass: n,
  mapEntityId: o,
  imageWidth: i,
  imageHeight: l,
  roomNames: s
}) {
  const m = n.states[o]?.attributes;
  return N.useMemo(() => {
    const _ = Od(m?.rooms, s), p = KE(m?.rotation), g = gE({
      calibrationPoints: BE(m?.calibration_points),
      dimensions: GE(m ?? {}),
      rooms: _,
      rotation: p,
      imageWidth: i,
      imageHeight: l
    });
    return { rooms: _, rotation: p, transform: g };
  }, [m, i, l, s]);
}
const Ll = /* @__PURE__ */ new Map(), Ul = /* @__PURE__ */ new Map();
function Qh() {
  const n = ht(), o = os(), i = Px(o.language, n.language), l = Ll.get(i), [s, u] = N.useState(l ?? {}), [m, _] = N.useState(l ? i : null);
  return l && m !== i && (_(i), u(l)), N.useEffect(() => {
    if (Ll.has(i)) return;
    let p = !0;
    const g = Ul.get(i) ?? ek((v) => n.callWS(v), i);
    return Ul.set(i, g), g.then((v) => {
      Ll.set(i, v), Ul.delete(i), p && (_(i), u(v));
    }).catch(() => {
      Ll.set(i, {}), Ul.delete(i), p && (_(i), u({}));
    }), () => {
      p = !1;
    };
  }, [i, n]), s;
}
function tr(n, o) {
  const { t: i } = Ze(), l = ht(), { get: s } = It(), u = Qh();
  if (o) return o;
  const m = n.platform === "attribute" ? void 0 : s(n.platform, n.key), _ = m ? l.states[m]?.attributes.friendly_name : void 0;
  return Jx({
    resources: u,
    platform: n.platform,
    key: n.key,
    friendlyName: _,
    chromeLabel: i(n.labelKey)
  });
}
function qE({ deviceName: n, onSettingsClick: o }) {
  const { t: i } = Ze(), l = xd(), s = ht(), u = Pt(), { get: m } = It(), { phase: _, rawState: p } = $n(), g = Qh(), v = Qx(g, p), b = m("sensor", "error_code"), x = b ? s.states[b]?.state : void 0, k = u.attributes.error_code, w = typeof k == "number" && k > 0 ? String(k) : _ === "error" ? "in_trouble" : void 0, C = _ === "error" || p === "error" ? Wx(g, x ?? w, u.attributes.error_type) : null, M = C ? `${v} — ${C}` : v, A = ct(u.attributes.cleaned_area ?? u.attributes.cleaning_area ?? u.attributes.cleaned_area_sqm, 0), H = ct(u.attributes.cleaning_time ?? u.attributes.cleaning_time_minutes, 0), j = u.attributes.battery ?? u.attributes.battery_level, L = ct(j, 0), B = () => {
    const V = j;
    return Xi(V) ? V >= 80 ? F1 : V >= 60 ? I1 : V >= 20 ? P1 : $1 : null;
  }, J = ct(u.attributes.cleaning_progress, 0) || ct(u.attributes.drying_progress, 0);
  return /* @__PURE__ */ f.jsxs("div", { className: "header", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "header__top", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "header__title-wrapper", children: [
        /* @__PURE__ */ f.jsx("h2", { className: "header__title", children: n }),
        /* @__PURE__ */ f.jsx("p", { className: `header__status ${C ? "header__status--error" : ""}`, children: M })
      ] }),
      o && /* @__PURE__ */ f.jsx("button", { className: "header__settings-btn", onClick: o, type: "button", "aria-label": "Settings", children: /* @__PURE__ */ f.jsx(k1, {}) })
    ] }),
    p !== "sleeping" && J > 0 && /* @__PURE__ */ f.jsx("div", { className: "header__progress", children: /* @__PURE__ */ f.jsx("div", { className: "header__progress-bar", children: /* @__PURE__ */ f.jsx("div", { className: "header__progress-fill", style: { width: `${J}%` } }) }) }),
    /* @__PURE__ */ f.jsxs("div", { className: "header__stats", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ f.jsx("span", { className: "header__stat-icon", children: W1 }),
        /* @__PURE__ */ f.jsxs("span", { className: "header__stat-value", children: [
          A,
          " ",
          l
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ f.jsx("span", { className: "header__stat-icon", children: Q1 }),
        /* @__PURE__ */ f.jsxs("span", { className: "header__stat-value header__stat-value--cleaning-time", children: [
          H,
          " ",
          i("units.minutes")
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ f.jsx("span", { className: "header__stat-icon", children: B() }),
        /* @__PURE__ */ f.jsxs("span", { className: "header__stat-value", children: [
          L,
          " ",
          i("units.percent")
        ] })
      ] })
    ] })
  ] });
}
function sn({ title: n, icon: o, defaultOpen: i = !1, children: l }) {
  const [s, u] = N.useState(i), m = N.useCallback(() => {
    u((_) => !_);
  }, []);
  return /* @__PURE__ */ f.jsxs("div", { className: `accordion ${s ? "accordion--open" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("button", { className: "accordion__header", onClick: m, type: "button", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "accordion__title-wrapper", children: [
        o && /* @__PURE__ */ f.jsx("span", { className: "accordion__icon", children: o }),
        /* @__PURE__ */ f.jsx("span", { className: "accordion__title", children: n })
      ] }),
      /* @__PURE__ */ f.jsx(sd, { className: "accordion__chevron" })
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "accordion__content", children: /* @__PURE__ */ f.jsx("div", { className: "accordion__content-inner", children: l }) })
  ] });
}
function Wh({ checked: n = !1, onChange: o, disabled: i = !1 }) {
  const l = (s) => {
    o && !i && o(s.target.checked);
  };
  return /* @__PURE__ */ f.jsxs("label", { className: `toggle ${i ? "toggle--disabled" : ""}`, children: [
    /* @__PURE__ */ f.jsx("input", { type: "checkbox", className: "toggle__input", checked: n, onChange: l, disabled: i }),
    /* @__PURE__ */ f.jsx("span", { className: "toggle__slider", children: /* @__PURE__ */ f.jsx("span", { className: "toggle__knob" }) })
  ] });
}
function Wa({
  icon: n,
  label: o,
  selected: i = !1,
  onClick: l,
  size: s = "medium",
  iconStyle: u,
  disabled: m = !1
}) {
  return /* @__PURE__ */ f.jsxs("div", { className: `circular-button ${m ? "circular-button--disabled" : ""}`, children: [
    /* @__PURE__ */ f.jsx(
      "button",
      {
        className: `circular-button__circle circular-button__circle--${s} ${i ? "circular-button__circle--selected" : ""}`,
        onClick: l,
        disabled: m,
        children: typeof n == "string" ? /* @__PURE__ */ f.jsx("span", { className: "circular-button__icon", style: u, children: n }) : n
      }
    ),
    o && /* @__PURE__ */ f.jsx("span", { className: "circular-button__label", children: o })
  ] });
}
function nr({ opened: n, onClose: o, children: i, className: l }) {
  return N.useEffect(() => {
    if (!n) return;
    const s = (u) => {
      u.key === "Escape" && !u.defaultPrevented && o();
    };
    return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
  }, [n, o]), n ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("div", { className: `modal__backdrop${l ? ` ${l}__backdrop` : ""}`, onClick: o }),
    /* @__PURE__ */ f.jsxs("div", { className: `modal${l ? ` ${l}` : ""}`, role: "dialog", "aria-modal": "true", children: [
      /* @__PURE__ */ f.jsx("div", { className: "modal__handle" }),
      /* @__PURE__ */ f.jsx("div", { className: "modal__content", children: i })
    ] })
  ] }) : null;
}
function Jh({ options: n, value: o, onChange: i, disabled: l = !1 }) {
  return /* @__PURE__ */ f.jsx("div", { className: `segmented-control ${l ? "segmented-control--disabled" : ""}`, children: n.map((s) => /* @__PURE__ */ f.jsx(
    "button",
    {
      className: `segmented-control__button ${o === s.value ? "segmented-control__button--active" : ""}`,
      onClick: () => !l && i(s.value),
      disabled: l,
      children: s.label
    },
    s.value
  )) });
}
function XE({ message: n, onClose: o }) {
  return /* @__PURE__ */ f.jsxs("div", { className: "toast", children: [
    /* @__PURE__ */ f.jsx("span", { className: "toast__message", children: n }),
    /* @__PURE__ */ f.jsx("button", { className: "toast__close", onClick: o, "aria-label": "Close", children: "×" })
  ] });
}
class $E extends N.Component {
  constructor(o) {
    super(o), this.state = { hasError: !1, error: null };
  }
  static getDerivedStateFromError(o) {
    return { hasError: !0, error: o };
  }
  componentDidCatch(o, i) {
    ge.error("Caught error:", o), ge.error("Component stack:", i.componentStack);
  }
  handleRetry = () => {
    this.setState({ hasError: !1, error: null });
  };
  render() {
    return this.state.hasError ? this.props.fallback ? this.props.fallback : /* @__PURE__ */ f.jsx("div", { className: "error-boundary", children: /* @__PURE__ */ f.jsxs("div", { className: "error-boundary__content", children: [
      /* @__PURE__ */ f.jsx("div", { className: "error-boundary__icon", children: "!" }),
      /* @__PURE__ */ f.jsx("h3", { className: "error-boundary__title", children: "Something went wrong" }),
      /* @__PURE__ */ f.jsx("p", { className: "error-boundary__message", children: "The card encountered an error. Try refreshing the page." }),
      /* @__PURE__ */ f.jsx("button", { className: "error-boundary__retry", onClick: this.handleRetry, children: "Try Again" })
    ] }) }) : this.props.children;
  }
}
function PE(n, o) {
  if (n.custom_name && o.includes(n.custom_name)) return n.custom_name;
  if (o.includes(n.name)) return n.name;
  const i = `Map ${n.id}`;
  if (o.includes(i)) return i;
  const l = o.find((s) => s.startsWith(`${n.name} (`) || s.startsWith(`${i} (`));
  return l || (o.length === 1 ? o[0] : n.custom_name || n.name);
}
function ba(n, o) {
  if (n == null || o === void 0 || o === null) return !1;
  const i = String(n).trim(), l = String(o).trim();
  return i.length > 0 && i === l;
}
function Yg(n) {
  if (!n) return [];
  if (Array.isArray(n))
    return n.map((o) => o && typeof o == "object" ? String(o.name ?? "").trim() : "").filter((o) => o.length > 0);
  if (typeof n == "object") {
    const o = [];
    for (const i of Object.values(n))
      if (Array.isArray(i)) {
        for (const l of i)
          if (l && typeof l == "object") {
            const s = String(l.name ?? "").trim();
            s && o.push(s);
          }
      } else if (i && typeof i == "object") {
        const l = String(i.name ?? "").trim();
        l && o.push(l);
      }
    return o;
  }
  return [];
}
function IE(n) {
  if (!n || typeof n != "object") return !1;
  const o = String(n.code ?? "").toLowerCase(), i = String(n.message ?? "").toLowerCase();
  return o === "unknown_command" || i.includes("unknown command");
}
function FE({ onToast: n, isSwitchingFloor: o = !1, mapEntityId: i }) {
  const { t: l } = Ze(), s = Pt(), u = ht(), [m, _] = N.useState(!1), [p, g] = N.useState(!1), [v, b] = N.useState(!1), [x, k] = N.useState({}), [w, C] = N.useState(!0), [M, A] = N.useState(null), [H, j] = N.useState({}), [L, B] = N.useState(0), J = N.useRef(/* @__PURE__ */ new Set()), { get: V } = It(), te = s.attributes, oe = N.useMemo(() => {
    const re = V(Pl.selectedMap.platform, Pl.selectedMap.key) ?? V("select", "active_floor");
    if (re) return re;
    const ue = s.entity_id.replace(/^vacuum\./, "");
    return Object.keys(u.states).find(
      (fe) => fe.startsWith("select.") && (fe.includes(ue) || ue.length === 0) && (fe.endsWith("_selected_map") || fe.endsWith("_active_floor") || fe.includes("selected_map"))
    );
  }, [s.entity_id, V, u.states]), me = N.useMemo(() => {
    const re = V("button", "sync_map");
    if (re) return re;
    const ue = s.entity_id.replace(/^vacuum\./, "");
    return Object.keys(u.states).find(
      (fe) => fe.startsWith("button.") && fe.includes(ue) && fe.includes("sync_map")
    );
  }, [s.entity_id, V, u.states]), ie = dn(u, oe), P = N.useMemo(() => er(ie.entity), [ie.entity]), ee = i ? u.states[i] : void 0, F = N.useMemo(() => {
    const re = ee?.attributes?.entity_picture;
    return typeof re != "string" || !re.trim() ? null : re.startsWith("data:") || re.startsWith("http://") || re.startsWith("https://") ? re : u.hassUrl ? u.hassUrl(re) : re;
  }, [u, ee?.attributes?.entity_picture]), W = N.useMemo(() => {
    const re = Yg(ee?.attributes?.rooms);
    return re.length > 0 ? re : Yg(te.available_rooms ?? te.rooms);
  }, [te.available_rooms, te.rooms, ee?.attributes?.rooms]), T = N.useMemo(() => {
    const re = te.maps;
    return Array.isArray(re) && re.length > 0 ? re.map((ue, fe) => {
      const be = ue.id ?? ue.map_id ?? ue.clean_id ?? fe, ze = String(ue.custom_name || ue.name || `Map ${be}`), rt = typeof ue.custom_name == "string" && ue.custom_name.trim() ? ue.custom_name : null;
      return { id: be, name: ze, custom_name: rt };
    }).filter((ue) => String(ue.id).trim().length > 0) : P.options.length > 0 ? P.options.map((ue) => ({
      id: ue,
      name: ue
    })) : [];
  }, [te.maps, P.options]), X = te.selected_map_id ?? te.selected_map, K = p || o, se = ie.unavailable && T.length === 0, ne = T.length > 1, S = N.useMemo(() => {
    const re = T.find((ue) => ba(ue.id, X));
    if (re) return re;
    if (P.value)
      return T.find((ue) => ue.name === P.value || ue.custom_name === P.value);
  }, [T, X, P.value]), Y = S?.custom_name || S?.name || P.value || typeof te.selected_map == "string" && te.selected_map || l("map_selector.unknown"), Q = N.useCallback(() => {
    _(!1), A(null);
  }, []), ae = w && typeof u.callWS == "function";
  N.useEffect(() => {
    if (!m || !ne || !ae) return;
    let re = !1;
    for (const ue of T) {
      const fe = String(ue.id), be = S ? ba(ue.id, S.id) : ba(ue.id, X);
      be && F || J.current.has(fe) || (J.current.add(fe), u.callWS({
        type: "botslab_vacuum/map_preview",
        entity_id: s.entity_id,
        map_id: fe
      }).then((ze) => {
        if (re) {
          J.current.delete(fe);
          return;
        }
        const rt = ze?.status === "ok" || ze?.status === "expired" || ze?.status === "unavailable" ? ze.status : ze?.image ? "ok" : "unavailable", fn = Array.isArray(ze?.rooms) ? ze.rooms.filter((Ve) => typeof Ve == "string") : [];
        k((Ve) => ({
          ...Ve,
          [fe]: {
            status: rt,
            image: typeof ze?.image == "string" && ze.image ? ze.image : null,
            rooms: fn,
            room_count: typeof ze?.room_count == "number" ? ze.room_count : fn.length,
            date: typeof ze?.date == "string" ? ze.date : "",
            bookmark: !!ze?.bookmark,
            is_current: !!ze?.is_current
          }
        }));
      }).catch((ze) => {
        if (re) {
          J.current.delete(fe);
          return;
        }
        IE(ze) && C(!1), k((rt) => ({
          ...rt,
          [fe]: {
            status: "unavailable",
            image: null,
            rooms: [],
            room_count: 0,
            date: "",
            bookmark: !1,
            is_current: be
          }
        }));
      }));
    }
    return () => {
      re = !0;
    };
  }, [ae, s.entity_id, ne, u, m, F, T, S, X, L]);
  const le = N.useCallback(
    (re, ue) => {
      const fe = String(re.id), be = x[fe];
      if (ue && F)
        return {
          status: "ok",
          image: F,
          rooms: W,
          room_count: W.length,
          date: be?.date ?? "",
          bookmark: be?.bookmark ?? !1,
          is_current: !0
        };
      if (be) return be;
      if (!ae)
        return {
          status: "unavailable",
          image: null,
          rooms: [],
          room_count: 0,
          date: "",
          bookmark: !1,
          is_current: ue
        };
      if (m)
        return {
          status: "loading",
          image: null,
          rooms: [],
          room_count: 0,
          date: "",
          bookmark: !1,
          is_current: ue
        };
    },
    [ae, m, F, W, x]
  ), ye = N.useCallback(
    async (re) => {
      if (Q(), S && ba(S.id, re.id))
        return;
      const ue = re.custom_name || re.name;
      g(!0), n?.(l("toast.switching_map", { name: ue }));
      try {
        oe && u.states[oe] && P.options.length > 0 ? await u.callService("select", "select_option", {
          entity_id: oe,
          option: PE(re, P.options)
        }) : await u.callService("botslab_vacuum", "switch_floor_map", {
          entity_id: s.entity_id,
          map_id: String(re.id)
        });
      } catch (fe) {
        ge.error("MapSelector", "Failed to switch floor map", fe), n?.(l("toast.map_switch_failed"));
      } finally {
        g(!1);
      }
    },
    [s.entity_id, Q, u, n, P.options, oe, S, l]
  ), ke = N.useCallback(async () => {
    if (!v) {
      b(!0), k({}), j({}), J.current.clear(), B((re) => re + 1), n?.(l("toast.syncing_map"));
      try {
        me && u.states[me] ? await u.callService("button", "press", { entity_id: me }) : await u.callService("botslab_vacuum", "sync_map", { entity_id: s.entity_id });
      } catch (re) {
        ge.error("MapSelector", "Failed to sync map", re), n?.(l("toast.map_sync_failed"));
      } finally {
        window.setTimeout(() => b(!1), 900);
      }
    }
  }, [s.entity_id, u, v, n, me, l]), Ee = N.useMemo(
    () => M ? T.find((re) => String(re.id) === M) ?? null : null,
    [M, T]
  ), Ce = N.useCallback(
    (re, ue) => {
      const fe = [];
      return re ? fe.push(l("map_selector.active")) : ue?.bookmark && fe.push(l("map_selector.saved")), ue?.date && fe.push(ue.date), ue?.status === "ok" && ue.room_count > 0 ? fe.push(l("map_selector.rooms_count", { count: ue.room_count })) : ue?.status === "loading" ? fe.push(l("map_selector.preview_loading")) : ue?.status === "expired" && fe.push(l("map_selector.preview_expired")), fe;
    },
    [l]
  ), ut = (re, ue, fe, be = !1) => {
    const ze = fe?.status === "ok" && fe.image && !H[re] ? fe.image : null;
    return ze ? /* @__PURE__ */ f.jsx(
      "img",
      {
        src: ze,
        alt: ue,
        className: be ? "map-selector-modal__stage-img" : "map-selector-modal__thumb-img",
        referrerPolicy: "no-referrer",
        loading: "lazy",
        onError: () => j((rt) => ({ ...rt, [re]: !0 }))
      }
    ) : fe?.status === "loading" ? /* @__PURE__ */ f.jsx(
      "div",
      {
        className: `map-selector-modal__thumb-fallback ${be ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: /* @__PURE__ */ f.jsx(Fu, { size: be ? 22 : 16, className: "map-selector__spinner" })
      }
    ) : fe?.status === "expired" ? /* @__PURE__ */ f.jsxs(
      "div",
      {
        className: `map-selector-modal__thumb-fallback map-selector-modal__thumb-fallback--expired ${be ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ f.jsx(v0, { size: be ? 24 : 16 }),
          be && /* @__PURE__ */ f.jsx("span", { children: l("map_selector.preview_expired") })
        ]
      }
    ) : /* @__PURE__ */ f.jsxs(
      "div",
      {
        className: `map-selector-modal__thumb-fallback ${be ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ f.jsx(Pi, { size: be ? 24 : 16 }),
          be && /* @__PURE__ */ f.jsx("span", { children: l("map_selector.preview_unavailable") })
        ]
      }
    );
  };
  return /* @__PURE__ */ f.jsxs("div", { className: "map-selector", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "map-selector__bar", children: [
      /* @__PURE__ */ f.jsx("div", { className: "map-selector__picker", children: /* @__PURE__ */ f.jsxs(
        "button",
        {
          className: `map-selector__button ${m ? "map-selector__button--open" : ""} ${se ? "map-selector__button--disabled" : ""} ${ne ? "" : "map-selector__button--static"}`,
          onClick: () => ne && !se && !p && _((re) => !re),
          type: "button",
          disabled: se || !ne,
          "aria-expanded": ne ? m : void 0,
          "aria-haspopup": ne ? "dialog" : void 0,
          children: [
            /* @__PURE__ */ f.jsx("span", { className: "map-selector__icon", children: K ? /* @__PURE__ */ f.jsx(Fu, { size: 15, className: "map-selector__spinner" }) : /* @__PURE__ */ f.jsx(Pi, { size: 15 }) }),
            /* @__PURE__ */ f.jsx("span", { className: "map-selector__label", children: p ? l("map_selector.switching") : Y }),
            ne && /* @__PURE__ */ f.jsx(
              sd,
              {
                size: 15,
                className: `map-selector__chevron ${m ? "map-selector__chevron--open" : ""}`
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: `map-selector__sync-btn ${v ? "map-selector__sync-btn--syncing" : ""}`,
          onClick: () => {
            ke();
          },
          type: "button",
          disabled: v,
          "aria-label": l("map_selector.sync_map"),
          title: l("map_selector.sync_map"),
          children: /* @__PURE__ */ f.jsx(f1, { size: 15, className: v ? "map-selector__spinner" : void 0 })
        }
      )
    ] }),
    ne && /* @__PURE__ */ f.jsx(nr, { opened: m, onClose: Q, className: "map-selector-modal", children: Ee ? (() => {
      const re = String(Ee.id), ue = Ee.custom_name || Ee.name, fe = S ? ba(Ee.id, S.id) : ba(Ee.id, X), be = le(Ee, fe), ze = Ce(fe, be);
      return /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__body", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__header", children: [
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "map-selector-modal__icon-btn",
              onClick: () => A(null),
              "aria-label": l("map_selector.back"),
              children: /* @__PURE__ */ f.jsx(Qg, { size: 18 })
            }
          ),
          /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__title-wrap", children: [
            /* @__PURE__ */ f.jsx("h3", { className: "map-selector-modal__title", children: ue }),
            ze.length > 0 && /* @__PURE__ */ f.jsx("p", { className: "map-selector-modal__subtitle", children: ze.join(" · ") })
          ] }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "map-selector-modal__icon-btn",
              onClick: Q,
              "aria-label": l("map_selector.close"),
              children: /* @__PURE__ */ f.jsx(Ko, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__inspect", children: [
          /* @__PURE__ */ f.jsx("div", { className: "map-selector-modal__stage", children: ut(re, ue, be, !0) }),
          /* @__PURE__ */ f.jsx("div", { className: "map-selector-modal__rooms-line", children: be?.rooms && be.rooms.length > 0 ? be.rooms.join(" · ") : be?.status === "expired" ? l("map_selector.preview_expired") : l("map_selector.no_rooms_named") }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: `map-selector-modal__primary-cta ${fe ? "map-selector-modal__primary-cta--active" : ""}`,
              disabled: fe || p,
              onClick: () => {
                ye(Ee);
              },
              children: fe ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                /* @__PURE__ */ f.jsx(Iu, { size: 16 }),
                /* @__PURE__ */ f.jsx("span", { children: l("map_selector.currently_active") })
              ] }) : /* @__PURE__ */ f.jsx("span", { children: l("map_selector.switch_to_map") })
            }
          )
        ] })
      ] });
    })() : /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__body", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__header", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__title-wrap", children: [
          /* @__PURE__ */ f.jsx("h3", { className: "map-selector-modal__title", children: l("map_selector.title") }),
          /* @__PURE__ */ f.jsx("p", { className: "map-selector-modal__subtitle", children: l("map_selector.floors_count", { count: T.length }) })
        ] }),
        /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            className: "map-selector-modal__icon-btn",
            onClick: Q,
            "aria-label": l("map_selector.close"),
            children: /* @__PURE__ */ f.jsx(Ko, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "map-selector-modal__list", role: "listbox", "aria-label": l("map_selector.title"), children: T.map((re) => {
        const ue = String(re.id), fe = S ? ba(re.id, S.id) : ba(re.id, X), be = re.custom_name || re.name, ze = le(re, fe), rt = Ce(fe, ze), fn = ze?.status === "expired";
        return /* @__PURE__ */ f.jsxs(
          "div",
          {
            className: `map-selector-modal__item ${fe ? "map-selector-modal__item--selected" : ""} ${fn ? "map-selector-modal__item--expired" : ""}`,
            children: [
              /* @__PURE__ */ f.jsx(
                "button",
                {
                  type: "button",
                  className: "map-selector-modal__thumb-btn",
                  onClick: () => A(ue),
                  "aria-label": `${l("map_selector.inspect_map")}: ${be}`,
                  children: ut(ue, be, ze, !1)
                }
              ),
              /* @__PURE__ */ f.jsxs(
                "button",
                {
                  type: "button",
                  className: "map-selector-modal__select-btn",
                  onClick: () => {
                    ye(re);
                  },
                  role: "option",
                  "aria-selected": fe,
                  children: [
                    /* @__PURE__ */ f.jsx("span", { className: "map-selector-modal__item-name", children: be }),
                    rt.length > 0 && /* @__PURE__ */ f.jsx("span", { className: "map-selector-modal__item-meta", children: rt.join(" · ") })
                  ]
                }
              ),
              /* @__PURE__ */ f.jsxs("div", { className: "map-selector-modal__item-actions", children: [
                fe && /* @__PURE__ */ f.jsx(Iu, { size: 16, className: "map-selector-modal__item-check" }),
                /* @__PURE__ */ f.jsx(
                  "button",
                  {
                    type: "button",
                    className: "map-selector-modal__inspect-btn",
                    onClick: () => A(ue),
                    "aria-label": `${l("map_selector.inspect_map")}: ${be}`,
                    title: l("map_selector.inspect_map"),
                    children: /* @__PURE__ */ f.jsx(J0, { size: 15 })
                  }
                )
              ] })
            ]
          },
          ue
        );
      }) })
    ] }) })
  ] });
}
function QE({
  cleaningMode: n,
  onClick: o,
  onRepeatClick: i,
  repeatCount: l = 1
}) {
  const { t: s } = Ze(), { phase: u, isCustomizedCleaning: m } = $n(), p = u === "cleaning" || u === "paused", g = (x) => m ? th : dh(x) || Ju, v = (x) => m ? s("customize.title") : ch(x, s) || s("cleaning_mode.custom"), b = (x) => {
    x.stopPropagation(), i?.();
  };
  return /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-button-wrapper", children: [
    /* @__PURE__ */ f.jsxs("button", { onClick: o, className: "cleaning-mode-button", type: "button", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-button__content", children: [
        /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-button__icon", children: g(n) }),
        /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-button__text", children: v(n) })
      ] }),
      /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-button__arrow", children: "›" })
    ] }),
    i && /* @__PURE__ */ f.jsxs(
      "button",
      {
        type: "button",
        className: `cleaning-mode-button-wrapper__repeats ${p ? "cleaning-mode-button-wrapper__repeats--disabled" : ""}`,
        onClick: b,
        title: s("cleaning_mode_button.repeats_tooltip"),
        disabled: p,
        children: [
          "x",
          l
        ]
      }
    )
  ] });
}
var Fa = function(n, o) {
  return Number(n.toFixed(o));
}, WE = function(n, o) {
  return o;
}, Ye = function(n, o, i) {
  i && typeof i == "function" && i(n, o);
}, JE = function(n) {
  return -Math.cos(n * Math.PI) / 2 + 0.5;
}, eT = function(n) {
  return n;
}, tT = function(n) {
  return n * n;
}, nT = function(n) {
  return n * (2 - n);
}, aT = function(n) {
  return n < 0.5 ? 2 * n * n : -1 + (4 - 2 * n) * n;
}, oT = function(n) {
  return n * n * n;
}, iT = function(n) {
  return --n * n * n + 1;
}, rT = function(n) {
  return n < 0.5 ? 4 * n * n * n : (n - 1) * (2 * n - 2) * (2 * n - 2) + 1;
}, lT = function(n) {
  return n * n * n * n;
}, sT = function(n) {
  return 1 - --n * n * n * n;
}, cT = function(n) {
  return n < 0.5 ? 8 * n * n * n * n : 1 - 8 * --n * n * n * n;
}, uT = function(n) {
  return n * n * n * n * n;
}, dT = function(n) {
  return 1 + --n * n * n * n * n;
}, mT = function(n) {
  return n < 0.5 ? 16 * n * n * n * n * n : 1 + 16 * --n * n * n * n * n;
}, ev = {
  easeOut: JE,
  linear: eT,
  easeInQuad: tT,
  easeOutQuad: nT,
  easeInOutQuad: aT,
  easeInCubic: oT,
  easeOutCubic: iT,
  easeInOutCubic: rT,
  easeInQuart: lT,
  easeOutQuart: sT,
  easeInOutQuart: cT,
  easeInQuint: uT,
  easeOutQuint: dT,
  easeInOutQuint: mT
}, tv = function(n) {
  typeof n == "number" && cancelAnimationFrame(n);
}, yn = function(n) {
  n.mounted && (tv(n.animation), n.isAnimating = !1, n.animation = null, n.velocity = null);
};
function nv(n, o, i, l) {
  if (n.mounted) {
    var s = (/* @__PURE__ */ new Date()).getTime(), u = 1;
    yn(n), n.animation = function() {
      if (!n.mounted)
        return tv(n.animation);
      var m = (/* @__PURE__ */ new Date()).getTime() - s, _ = m / i, p = ev[o], g = p(_);
      m >= i ? (l(u), n.animation = null) : n.animation && (l(g), requestAnimationFrame(n.animation));
    }, requestAnimationFrame(n.animation);
  }
}
function fT(n) {
  var o = n.scale, i = n.positionX, l = n.positionY;
  return !(Number.isNaN(o) || Number.isNaN(i) || Number.isNaN(l));
}
function za(n, o, i, l) {
  var s = fT(o);
  if (!(!n.mounted || !s)) {
    var u = n.setState, m = n.state, _ = m.scale, p = m.positionX, g = m.positionY, v = o.scale - _, b = o.positionX - p, x = o.positionY - g;
    i === 0 ? u(o.scale, o.positionX, o.positionY) : nv(n, l, i, function(k) {
      k !== 1 ? n.isAnimating = !0 : n.isAnimating = !1;
      var w = _ + v * k, C = p + b * k, M = g + x * k;
      u(w, C, M);
    });
  }
}
function _T(n, o, i) {
  var l = n.offsetWidth, s = n.offsetHeight, u = o.offsetWidth, m = o.offsetHeight, _ = u * i, p = m * i, g = l - _, v = s - p;
  return {
    wrapperWidth: l,
    wrapperHeight: s,
    newContentWidth: _,
    newDiffWidth: g,
    newContentHeight: p,
    newDiffHeight: v
  };
}
var pT = function(n, o, i, l, s, u, m) {
  var _ = n > o ? i * (m ? 0.5 : 1) : 0, p = l > s ? u * (m ? 0.5 : 1) : 0, g = n - o - _, v = _, b = l - s - p, x = p;
  return {
    minPositionX: g,
    maxPositionX: v,
    minPositionY: b,
    maxPositionY: x,
    scaleWidthFactor: _,
    scaleHeightFactor: p
  };
}, Dd = function(n, o) {
  var i = n.wrapperComponent, l = n.contentComponent, s = n.setup, u = s.centerZoomedOut, m = s.disablePadding;
  if (!i || !l)
    throw new Error("Components are not mounted");
  var _ = _T(i, l, o), p = _.wrapperWidth, g = _.wrapperHeight, v = _.newContentWidth, b = _.newContentHeight, x = _.newDiffWidth, k = _.newDiffHeight, w = pT(p, v, x, g, b, k, !!u), C = p >= v && g >= b;
  m && C && !u && (w.minPositionX = 0, w.maxPositionX = 0, w.minPositionY = 0, w.maxPositionY = 0);
  var M = n.setup, A = M.minPositionX, H = M.maxPositionX, j = M.minPositionY, L = M.maxPositionY;
  return A != null && (w.minPositionX = p * (1 - o) + A * o), H != null && (w.maxPositionX = H * o), j != null && (w.minPositionY = g * (1 - o) + j * o), L != null && (w.maxPositionY = L * o), w;
}, Fi = function(n, o, i, l) {
  return l ? n < o ? Fa(o, 2) : n > i ? Fa(i, 2) : Fa(n, 2) : Fa(n, 2);
}, Xo = function(n, o) {
  var i = Dd(n, o);
  return n.bounds = i, i;
};
function ar(n, o, i, l, s, u, m) {
  var _ = i.minPositionX, p = i.minPositionY, g = i.maxPositionX, v = i.maxPositionY, b = 0, x = 0;
  m && (b = s, x = u);
  var k = Fi(n, _ - b, g + b, l), w = Fi(o, p - x, v + x, l);
  return { x: k, y: w };
}
function cs(n, o, i, l, s, u) {
  var m = n.state, _ = m.scale, p = m.positionX, g = m.positionY, v = l - _;
  if (typeof o != "number" || typeof i != "number")
    return console.error("Mouse X and Y position were not provided!"), { x: p, y: g };
  var b = p - o * v, x = g - i * v, k = ar(b, x, s, u, 0, 0, null);
  return k;
}
var Hg = 1e-7;
function or(n, o, i, l, s) {
  var u = s ? l : 0, m = Math.max(o - u, Hg), _ = i + u;
  return !Number.isNaN(i) && n >= _ ? _ : !Number.isNaN(o) && n <= m ? m : Math.max(n, Hg);
}
var Zg = function(n, o) {
  var i = n.setup.panning.excluded, l = n.isInitialized, s = n.wrapperComponent, u = o.target, m = "shadowRoot" in u && "composedPath" in o, _ = m ? o.composedPath().some(function(v) {
    return v instanceof Element ? s?.contains(v) : !1;
  }) : s?.contains(u), p = l && u && _;
  if (!p)
    return !1;
  var g = ir(u, i);
  return !(g || u.getAttribute("draggable") === "true" || u.getAttribute("contenteditable") === "true" || u.isContentEditable);
}, Bg = function(n) {
  var o = n.isInitialized, i = n.isPanning, l = n.setup, s = l.panning.disabled, u = o && i && !s;
  return !!u;
}, gT = function(n, o) {
  var i = n.state, l = i.positionX, s = i.positionY;
  n.isPanning = !0;
  var u = o.clientX, m = o.clientY;
  n.startCoords = { x: u - l, y: m - s };
}, hT = function(n, o) {
  var i = o.touches, l = n.state, s = l.positionX, u = l.positionY;
  n.isPanning = !0;
  var m = i.length === 1;
  if (m) {
    var _ = i[0].clientX, p = i[0].clientY;
    n.startCoords = { x: _ - s, y: p - u };
  }
};
function vT(n) {
  var o = n.state, i = o.positionX, l = o.positionY, s = o.scale, u = n.setup, m = u.disabled, _ = u.limitToBounds, p = u.centerZoomedOut, g = n.wrapperComponent;
  if (!(m || !g || !n.bounds)) {
    var v = n.bounds, b = v.maxPositionX, x = v.minPositionX, k = v.maxPositionY, w = v.minPositionY, C = i > b || i < x, M = l > k || l < w, A = i > b ? g.offsetWidth : n.setup.minPositionX || 0, H = l > k ? g.offsetHeight : n.setup.minPositionY || 0, j = cs(n, A, H, s, n.bounds, _ || p), L = j.x, B = j.y;
    return {
      scale: s,
      positionX: C ? L : i,
      positionY: M ? B : l
    };
  }
}
function av(n, o, i, l, s) {
  var u = n.setup.limitToBounds, m = n.wrapperComponent, _ = n.bounds, p = n.state, g = p.scale, v = p.positionX, b = p.positionY;
  if (!(m === null || _ === null || o === v && i === b)) {
    var x = ar(o, i, _, u, l, s, m), k = x.x, w = x.y;
    n.setState(g, k, w);
  }
}
var yT = function(n, o, i) {
  var l = n.startCoords, s = n.state, u = n.setup.panning, m = u.lockAxisX, _ = u.lockAxisY, p = s.positionX, g = s.positionY;
  if (!l)
    return { x: p, y: g };
  var v = o - l.x, b = i - l.y, x = m ? p : v, k = _ ? g : b;
  return { x, y: k };
}, wa = function(n, o, i) {
  var l = n.setup, s = n.state, u = l.minScale, m = l.disablePadding, _ = l.centerZoomedOut, p = i ?? s.scale;
  return o > 0 && p >= u && !m && !_ ? o : 0;
}, xa;
(function(n) {
  n.TRACK_PAD = "track_pad", n.MOUSE = "mouse", n.TOUCH = "touch";
})(xa || (xa = {}));
var bT = function(n) {
  var o = n.mounted, i = n.wrapperComponent, l = n.contentComponent, s = n.setup, u = s.disabled, m = s.velocityAnimation, _ = s.limitToBounds, p = n.state.scale, g = m.disabled;
  if (g || u || !o || !i || !l)
    return !1;
  if (!_)
    return !0;
  var v = i.offsetWidth < l.offsetWidth * p || i.offsetHeight < l.offsetHeight * p;
  return v;
}, xT = function(n) {
  var o = n.mounted, i = n.velocity, l = n.bounds, s = n.setup, u = s.disabled, m = s.velocityAnimation, _ = m.disabled, p = !_ && !u && o;
  return !(!p || !i || !l);
};
function kT(n, o) {
  var i = n.setup.velocityAnimation, l = i.animationTime, s = i.maxAnimationTime, u = i.inertia;
  return Math.min(l * Math.max(1, Math.abs(o / u)), s);
}
function Gg(n, o, i, l, s, u, m, _, p, g) {
  if (s) {
    if (o > m && i > m) {
      var v = m + (n - m) * g;
      return v > p ? p : v < m ? m : v;
    }
    if (o < u && i < u) {
      var v = u + (n - u) * g;
      return v < _ ? _ : v > u ? u : v;
    }
  }
  return l ? o : Fi(n, u, m, s);
}
function ST(n) {
  var o = 1, i = n.offsetWidth / window.innerWidth;
  return Number.isNaN(i) ? o : Math.min(o, i);
}
var Gu = function(n, o, i) {
  var l = 0, s = n * i;
  return Number.isNaN(s) ? l : n < 0 ? Math.max(s, -o) : Math.min(s, o);
};
function wT(n, o, i) {
  var l, s, u = bT(n);
  if (u) {
    var m = n.lastMousePosition, _ = n.velocityTime, p = n.setup, g = n.wrapperComponent, v = p.velocityAnimation, b = v.maxStrengthMouse, x = v.maxStrengthTouch, k = v.sensitivityTouch, w = v.sensitivityMouse, C = Date.now();
    if (m && _ && g) {
      var M = ST(g), A = (l = {}, l[xa.TOUCH] = k, l[xa.MOUSE] = w, l)[i], H = (s = {}, s[xa.TOUCH] = x, s[xa.MOUSE] = b, s)[i], j = o.x - m.x, L = o.y - m.y, B = Gu(j / M, H, A), J = Gu(L / M, H, A), V = C - _, te = j * j + L * L, oe = Gu(Math.sqrt(te) / V, H, A);
      n.velocity = { velocityX: B, velocityY: J, total: oe };
    }
    n.lastMousePosition = o, n.velocityTime = C;
  }
}
function ET(n) {
  var o = n.velocity, i = n.bounds, l = n.setup, s = n.wrapperComponent, u = xT(n);
  if (!(!u || !o || !i || !s)) {
    var m = o.velocityX, _ = o.velocityY, p = o.total, g = i.maxPositionX, v = i.minPositionX, b = i.maxPositionY, x = i.minPositionY, k = l.limitToBounds, w = l.autoAlignment, C = l.zoomAnimation, M = l.panning, A = M.lockAxisY, H = M.lockAxisX, j = C.animationType, L = w.sizeX, B = w.sizeY, J = w.velocityAlignmentTime, V = J, te = kT(n, p), oe = Math.max(te, V), me = wa(n, L), ie = wa(n, B), P = me * s.offsetWidth / 100, ee = ie * s.offsetHeight / 100, F = g + P, W = v - P, T = b + ee, X = x - ee, K = n.state, se = (/* @__PURE__ */ new Date()).getTime();
    nv(n, j, oe, function(ne) {
      var S = n.state, Y = S.scale, Q = S.positionX, ae = S.positionY, le = (/* @__PURE__ */ new Date()).getTime() - se, ye = le / V, ke = ev[w.animationType], Ee = 1 - ke(Math.min(1, ye)), Ce = 1 - ne, ut = Q + m * Ce, re = ae + _ * Ce, ue = Gg(ut, K.positionX, Q, H, k, v, g, W, F, Ee), fe = Gg(re, K.positionY, ae, A, k, x, b, X, T, Ee);
      if (Q !== ut || ae !== re) {
        n.setState(Y, ue, fe);
        var be = n.props.onPanning;
        be && be(De(n), {});
      }
    });
  }
}
function Kg(n, o) {
  var i = n.state, l = i.scale, s = i.positionX, u = i.positionY;
  n.panStartPosition = { x: s, y: u }, yn(n), Xo(n, l), window.TouchEvent !== void 0 && o instanceof TouchEvent ? hT(n, o) : gT(n, o);
}
function ov(n, o) {
  var i = n.state.scale, l = n.setup, s = l.minScale, u = l.autoAlignment, m = u.disabled, _ = u.sizeX, p = u.sizeY, g = u.animationTime, v = u.animationType, b = m || i < s || !_ && !p;
  if (!b) {
    var x = vT(n);
    x && za(n, x, g, v);
  }
}
function Vg(n, o, i, l) {
  var s = n.startCoords, u = n.setup, m = u.autoAlignment, _ = m.sizeX, p = m.sizeY;
  if (s) {
    var g = yT(n, o, i), v = g.x, b = g.y, x = wa(n, _), k = wa(n, p);
    wT(n, { x: v, y: b }, l), av(n, v, b, x, k);
  }
}
function TT(n, o) {
  if (n.isPanning) {
    var i = n.velocity, l = n.wrapperComponent, s = n.contentComponent;
    n.isPanning = !1;
    var u = n.state, m = u.positionX, _ = u.positionY, p = u.scale, g = n.panStartPosition;
    if (n.panStartPosition = null, g) {
      var v = m - g.x, b = _ - g.y;
      if (v * v + b * b <= 25)
        return;
    }
    n.isAnimating = !1, n.animation = null;
    var x = l?.offsetWidth || 0, k = l?.offsetHeight || 0, w = (s?.offsetWidth || 0) * p, C = (s?.offsetHeight || 0) * p, M = !n.setup.limitToBounds || x < w || k < C, A = !o && i && i.total > 0.1 && M;
    A ? ET(n) : ov(n);
  }
}
function Ld(n, o, i, l) {
  var s = n.setup, u = s.minScale, m = s.maxScale, _ = s.limitToBounds, p = or(Fa(o, 2), u, m, 0, !1), g = Xo(n, p), v = cs(n, i, l, p, g, _), b = v.x, x = v.y;
  return { scale: p, positionX: b, positionY: x };
}
function Ud(n, o, i) {
  var l = n.state.scale, s = n.wrapperComponent, u = n.setup, m = u.minScale, _ = u.maxScale, p = u.limitToBounds, g = u.zoomAnimation, v = g.disabled, b = g.animationTime, x = g.animationType, k = l >= m && l <= _, w = v || k;
  if ((l >= 1 || p) && ov(n), !(w || !s || !n.mounted)) {
    var C = o || s.offsetWidth / 2, M = i || s.offsetHeight / 2, A = l < m ? m : _, H = Ld(n, A, C, M);
    H && za(n, H, b, x);
  }
}
var un = function() {
  return un = Object.assign || function(o) {
    for (var i, l = 1, s = arguments.length; l < s; l++) {
      i = arguments[l];
      for (var u in i) Object.prototype.hasOwnProperty.call(i, u) && (o[u] = i[u]);
    }
    return o;
  }, un.apply(this, arguments);
};
function qg(n, o, i) {
  for (var l = 0, s = o.length, u; l < s; l++)
    (u || !(l in o)) && (u || (u = Array.prototype.slice.call(o, 0, l)), u[l] = o[l]);
  return n.concat(u || Array.prototype.slice.call(o));
}
var Ku = {
  scale: 1,
  positionX: 0,
  positionY: 0
}, Ia = {
  disabled: !1,
  minPositionX: null,
  maxPositionX: null,
  minPositionY: null,
  maxPositionY: null,
  minScale: 1,
  maxScale: 8,
  limitToBounds: !0,
  centerZoomedOut: !1,
  centerOnInit: !1,
  disablePadding: !1,
  smooth: !0,
  detached: !1,
  wheel: {
    step: 0.015,
    disabled: !1,
    wheelDisabled: !1,
    touchPadDisabled: !1,
    activationKeys: [],
    excluded: []
  },
  trackPadPanning: {
    disabled: !0,
    velocityDisabled: !1,
    lockAxisX: !1,
    lockAxisY: !1,
    activationKeys: [],
    excluded: []
  },
  panning: {
    disabled: !1,
    velocityDisabled: !1,
    lockAxisX: !1,
    lockAxisY: !1,
    allowLeftClickPan: !0,
    allowMiddleClickPan: !0,
    allowRightClickPan: !0,
    activationKeys: [],
    excluded: []
  },
  pinch: {
    step: 5,
    disabled: !1,
    allowPanning: !0,
    excluded: []
  },
  doubleClick: {
    disabled: !1,
    step: 0.7,
    mode: "zoomIn",
    animationType: "easeOut",
    animationTime: 200,
    excluded: []
  },
  zoomAnimation: {
    disabled: !1,
    size: 0.4,
    animationTime: 200,
    animationType: "easeOut"
  },
  autoAlignment: {
    disabled: !1,
    sizeX: 100,
    sizeY: 100,
    animationTime: 200,
    velocityAlignmentTime: 400,
    animationType: "easeOut"
  },
  velocityAnimation: {
    disabled: !1,
    sensitivityMouse: 1,
    sensitivityTouch: 1.2,
    maxStrengthMouse: 20,
    maxStrengthTouch: 40,
    inertia: 1,
    animationTime: 300,
    maxAnimationTime: 800,
    animationType: "easeOut"
  }
}, id = {
  wrapperClass: "react-transform-wrapper",
  contentClass: "react-transform-component"
}, iv = function(n) {
  var o, i, l, s, u, m, _, p, g, v = Math.max((o = n.minScale) !== null && o !== void 0 ? o : Ia.minScale, 1e-7), b = (i = n.maxScale) !== null && i !== void 0 ? i : Ia.maxScale, x = (l = n.initialScale) !== null && l !== void 0 ? l : Ku.scale, k = Math.min(Math.max(x, v), b), w = Fi((s = n.initialPositionX) !== null && s !== void 0 ? s : Ku.positionX, (u = n.minPositionX) !== null && u !== void 0 ? u : -1 / 0, (m = n.maxPositionX) !== null && m !== void 0 ? m : 1 / 0, n.minPositionX != null || n.maxPositionX != null), C = Fi((_ = n.initialPositionY) !== null && _ !== void 0 ? _ : Ku.positionY, (p = n.minPositionY) !== null && p !== void 0 ? p : -1 / 0, (g = n.maxPositionY) !== null && g !== void 0 ? g : 1 / 0, n.minPositionY != null || n.maxPositionY != null);
  return {
    previousScale: k,
    scale: k,
    positionX: w,
    positionY: C
  };
}, Xg = function(n) {
  var o = un({}, Ia);
  return Object.keys(n).forEach(function(i) {
    var l = i, s = typeof n[l] < "u", u = typeof Ia[l] < "u";
    if (u && s) {
      var m = Object.prototype.toString.call(Ia[l]), _ = m === "[object Object]", p = m === "[object Array]";
      _ ? o[l] = un(un({}, Ia[l]), n[l]) : p ? o[l] = qg(qg([], Ia[l], !0), n[l]) : o[l] = n[l];
    }
  }), o.minScale <= 0 && (o.minScale = 1e-7), o;
}, rv = function(n, o, i) {
  var l = n.state.scale, s = n.wrapperComponent, u = n.setup, m = u.maxScale, _ = u.minScale, p = u.zoomAnimation, g = u.smooth, v = p.size;
  if (!s)
    throw new Error("Wrapper is not mounted");
  var b = g ? l * Math.exp(o * i) : l + o * i, x = or(Fa(b, 3), _, m, v, !1);
  return x;
};
function lv(n, o, i, l, s) {
  var u, m, _ = n.wrapperComponent, p = n.state, g = p.scale, v = p.positionX, b = p.positionY, x = n.setup.zoomAnimation;
  if (!_)
    return console.error("No WrapperComponent found");
  var k = x.disabled ? 0 : l, w = _.offsetWidth, C = _.offsetHeight, M = (w / 2 - v) / g, A = (C / 2 - b) / g, H = rv(n, o, i), j = Ld(n, H, M, A);
  if (!j)
    return console.error("Error during zoom event. New transformation state was not calculated.");
  var L = n.props, B = L.onZoomStart, J = L.onZoom, V = L.onZoomStop, te = new MouseEvent("mousemove", { bubbles: !0 }), oe = De(n);
  Ye(oe, te, B), Ye(oe, te, J), za(n, j, k, s);
  var me = (m = (u = _.ownerDocument) === null || u === void 0 ? void 0 : u.defaultView) !== null && m !== void 0 ? m : typeof window < "u" ? window : null;
  me && me.setTimeout(function() {
    n.mounted && Ye(De(n), te, V);
  }, k);
}
function sv(n, o, i, l) {
  var s, u, m = n.setup, _ = n.wrapperComponent, p = n.contentComponent, g = m.limitToBounds, v = m.centerOnInit, b = iv(n.props), x = n.state, k = x.scale, w = x.positionX, C = x.positionY;
  if (_) {
    var M = b.positionX, A = b.positionY;
    if (v && p) {
      var H = Yd(b.scale, _, p);
      M = H.positionX, A = H.positionY;
    }
    var j = Dd(n, b.scale), L = ar(M, A, j, g, 0, 0, _), B = {
      scale: b.scale,
      positionX: L.x,
      positionY: L.y
    };
    if (!(k === b.scale && w === b.positionX && C === b.positionY)) {
      l?.();
      var J = n.props, V = J.onZoomStart, te = J.onZoom, oe = J.onZoomStop, me = new MouseEvent("mousemove", { bubbles: !0 }), ie = De(n);
      Ye(ie, me, V), Ye(ie, me, te), za(n, B, o, i);
      var P = (u = (s = _.ownerDocument) === null || s === void 0 ? void 0 : s.defaultView) !== null && u !== void 0 ? u : typeof window < "u" ? window : null;
      P && P.setTimeout(function() {
        n.mounted && Ye(De(n), me, oe);
      }, o);
    }
  }
}
function zT(n, o, i, l) {
  var s = n.getBoundingClientRect(), u = o.getBoundingClientRect(), m = i.getBoundingClientRect(), _ = u.x * l.scale, p = u.y * l.scale;
  return {
    x: (s.x - m.x + _) / l.scale,
    y: (s.y - m.y + p) / l.scale
  };
}
function NT(n, o, i, l, s) {
  l === void 0 && (l = 0), s === void 0 && (s = 0);
  var u = n.wrapperComponent, m = n.contentComponent, _ = n.state, p = n.setup, g = p.limitToBounds, v = p.minScale, b = p.maxScale;
  if (!u || !m)
    return _;
  var x = u.getBoundingClientRect(), k = o.getBoundingClientRect(), w = zT(o, u, m, _), C = w.x, M = w.y, A = k.width / _.scale, H = k.height / _.scale, j = u.offsetWidth / A, L = u.offsetHeight / H, B = or(i || Math.min(j, L), v, b, 0, !1), J = (x.width - A * B) / 2, V = (x.height - H * B) / 2, te = (x.left - C) * B + J + l, oe = (x.top - M) * B + V + s, me = Dd(n, B), ie = ar(te, oe, me, g, 0, 0, u), P = ie.x, ee = ie.y;
  return { positionX: P, positionY: ee, scale: B };
}
var AT = function(n) {
  return function(o, i, l) {
    o === void 0 && (o = 0.5), i === void 0 && (i = 300), l === void 0 && (l = "easeOut"), lv(n, 1, o, i, l);
  };
}, CT = function(n) {
  return function(o, i, l) {
    o === void 0 && (o = 0.5), i === void 0 && (i = 300), l === void 0 && (l = "easeOut"), lv(n, -1, o, i, l);
  };
}, MT = function(n) {
  return function(o, i, l, s, u) {
    s === void 0 && (s = 300), u === void 0 && (u = "easeOut");
    var m = n.state, _ = m.positionX, p = m.positionY, g = m.scale, v = n.wrapperComponent, b = n.contentComponent, x = n.setup.disabled;
    if (!(x || !v || !b)) {
      var k = {
        positionX: Number.isNaN(o) ? _ : o,
        positionY: Number.isNaN(i) ? p : i,
        scale: Number.isNaN(l) ? g : l
      };
      za(n, k, s, u);
    }
  };
}, OT = function(n) {
  return function(o, i) {
    o === void 0 && (o = 200), i === void 0 && (i = "easeOut"), sv(n, o, i);
  };
}, jT = function(n) {
  return function(o, i, l) {
    i === void 0 && (i = 200), l === void 0 && (l = "easeOut");
    var s = n.state, u = n.wrapperComponent, m = n.contentComponent;
    if (u && m) {
      var _ = Yd(o || s.scale, u, m);
      za(n, _, i, l);
    }
  };
}, RT = function(n) {
  return function(o, i, l, s, u, m) {
    l === void 0 && (l = 600), s === void 0 && (s = "easeOut"), u === void 0 && (u = 0), m === void 0 && (m = 0), yn(n);
    var _ = n.wrapperComponent, p = typeof o == "string" ? document.getElementById(o) : o;
    if (_ && p && _.contains(p)) {
      var g = NT(n, p, i, u, m);
      za(n, g, l, s);
    }
  };
}, ts = function(n) {
  return {
    instance: n,
    state: n.state,
    zoomIn: AT(n),
    zoomOut: CT(n),
    setTransform: MT(n),
    resetTransform: OT(n),
    centerView: jT(n),
    zoomToElement: RT(n)
  };
}, cv = function(n) {
  return {
    instance: n,
    state: n.state
  };
}, De = function(n) {
  var o = {};
  return Object.assign(o, cv(n)), Object.assign(o, ts(n)), o;
}, Vu = !1;
function qu() {
  try {
    var n = {
      get passive() {
        return Vu = !0, !1;
      }
    };
    return n;
  } catch {
    return Vu = !1, Vu;
  }
}
var Yl = ".".concat(id.wrapperClass), ir = function(n, o) {
  return o.some(function(i) {
    return n.matches("".concat(Yl, " ").concat(i, ", ").concat(Yl, " .").concat(i, ", ").concat(Yl, " ").concat(i, " *, ").concat(Yl, " .").concat(i, " *"));
  });
}, Qi = function(n) {
  n && clearTimeout(n);
}, DT = function(n) {
  return Number.parseFloat(n.toFixed(8));
}, uv = function(n, o, i) {
  var l = DT(i);
  return "translate(".concat(n, "px, ").concat(o, "px) scale(").concat(l, ")");
}, Yd = function(n, o, i) {
  var l = i.offsetWidth * n, s = i.offsetHeight * n, u = (o.offsetWidth - l) / 2, m = (o.offsetHeight - s) / 2;
  return {
    scale: n,
    positionX: u,
    positionY: m
  };
};
function LT(n, o) {
  n != null && (typeof n == "function" ? n(o) : n.current = o);
}
function UT(n) {
  return function(o) {
    n.forEach(function(i) {
      typeof i == "function" ? i(o) : i != null && (i.current = o);
    });
  };
}
var dv = function(n, o) {
  var i = n.setup.wheel, l = i.disabled, s = i.wheelDisabled, u = i.touchPadDisabled, m = i.excluded, _ = n.isInitialized, p = n.isPanning, g = o.target, v = _ && !p && !l && g;
  if (!v || s && !o.ctrlKey || u && o.ctrlKey)
    return !1;
  var b = ir(g, m);
  if (b)
    return !1;
  var x = n.isPressingKeys(n.setup.wheel.activationKeys);
  return !!x;
}, YT = function(n, o) {
  var i = n.setup, l = i.disabled, s = i.trackPadPanning, u = s.activationKeys, m = s.excluded;
  if (!n.wrapperComponent || !n.contentComponent || l || s.disabled || o.ctrlKey)
    return !1;
  var _ = dv(n, o);
  if (_)
    return !1;
  var p = o.target, g = ir(p, m);
  if (g)
    return !1;
  var v = n.isPressingKeys(u);
  return !!v;
}, HT = function(n) {
  return n ? n.deltaY < 0 ? 1 : -1 : 0;
};
function ZT(n, o) {
  var i = HT(n), l = WE(o, i);
  return l;
}
function mv(n, o, i) {
  var l = o.getBoundingClientRect(), s = 0, u = 0;
  if ("clientX" in n)
    s = (n.clientX - l.left) / i, u = (n.clientY - l.top) / i;
  else {
    var m = n.touches[0];
    s = (m.clientX - l.left) / i, u = (m.clientY - l.top) / i;
  }
  return (Number.isNaN(s) || Number.isNaN(u)) && console.error("No mouse or touch offset found"), {
    x: s,
    y: u
  };
}
var BT = function(n, o, i, l, s) {
  var u = n.state.scale, m = n.wrapperComponent, _ = n.setup, p = _.maxScale, g = _.minScale, v = _.zoomAnimation, b = _.disablePadding, x = v.size, k = v.disabled;
  if (!m)
    throw new Error("Wrapper is not mounted");
  var w = u + o * i, C = l ? !1 : !k, M = or(w, g, p, x, C && !b);
  return M;
}, fv = function(n, o) {
  var i = n.previousWheelEvent, l = n.state.scale, s = n.setup, u = s.maxScale, m = s.minScale;
  return i ? l < u || l > m || Math.sign(i.deltaY) !== Math.sign(o.deltaY) || i.deltaY > 0 && i.deltaY < o.deltaY || i.deltaY < 0 && i.deltaY > o.deltaY || Math.sign(i.deltaY) !== Math.sign(o.deltaY) : !1;
}, GT = function(n, o) {
  var i = n.setup.pinch, l = i.disabled, s = i.excluded, u = n.isInitialized, m = o.target, _ = u && !l && m;
  if (!_)
    return !1;
  var p = ir(m, s);
  return !p;
}, KT = function(n) {
  var o = n.setup.pinch.disabled, i = n.isInitialized, l = n.pinchStartDistance, s = i && !o && l !== null;
  return !!s;
}, VT = function(n, o, i) {
  var l = i.getBoundingClientRect(), s = n.touches, u = s[0].clientX - l.left, m = s[0].clientY - l.top, _ = s[1].clientX - l.left, p = s[1].clientY - l.top;
  return {
    x: (u + _) / 2 / o,
    y: (m + p) / 2 / o
  };
}, _v = function(n) {
  return Math.sqrt(Math.pow(n.touches[0].pageX - n.touches[1].pageX, 2) + Math.pow(n.touches[0].pageY - n.touches[1].pageY, 2));
}, qT = 5, XT = function(n, o) {
  var i = n.pinchStartScale, l = n.pinchStartDistance, s = n.setup, u = s.maxScale, m = s.minScale, _ = s.zoomAnimation, p = s.disablePadding, g = s.pinch, v = _.size, b = _.disabled, x = g.step;
  if (!i || l === null)
    throw new Error("Pinch touches distance was not provided");
  if (o < 0)
    return n.state.scale;
  var k = o / l, w = k * i, C = (w - i) * (x / qT), M = i + C, A = M === 1 / 0 ? 0 : Fa(M, 10);
  return or(A, m, u, v, !b && !p);
}, pv = 160, gv = 100, $T = function(n, o) {
  var i = n.props, l = i.onWheelStart, s = i.onZoomStart;
  n.wheelStopEventTimer || (yn(n), Ye(De(n), o, l), Ye(De(n), o, s));
}, PT = function(n, o) {
  var i = n.props, l = i.onWheel, s = i.onZoom, u = n.contentComponent, m = n.setup, _ = n.state, p = _.scale, g = m.limitToBounds, v = m.centerZoomedOut, b = m.zoomAnimation, x = m.wheel, k = m.disablePadding, w = m.smooth, C = b.size, M = b.disabled, A = x.step;
  if (!u)
    throw new Error("Component not mounted");
  o.preventDefault(), o.stopPropagation();
  var H = ZT(o, null), j = w ? A * Math.abs(o.deltaY) : A, L = BT(n, H, j, !o.ctrlKey);
  if (p !== L) {
    var B = Xo(n, L), J = mv(o, u, p), V = M || C === 0 || v || k, te = g && V, oe = cs(n, J.x, J.y, L, B, te), me = oe.x, ie = oe.y;
    n.previousWheelEvent = o, n.setState(L, me, ie), Ye(De(n), o, l), Ye(De(n), o, s);
  }
}, IT = function(n, o) {
  var i = n.props, l = i.onWheelStop, s = i.onZoomStop;
  Qi(n.wheelAnimationTimer), n.wheelAnimationTimer = setTimeout(function() {
    n.mounted && (Ud(n, o.x, o.y), n.wheelAnimationTimer = null);
  }, gv);
  var u = fv(n, o);
  u && (Qi(n.wheelStopEventTimer), n.wheelStopEventTimer = setTimeout(function() {
    n.mounted && (n.wheelStopEventTimer = null, Ye(De(n), o, l), Ye(De(n), o, s));
  }, pv));
}, FT = function(n, o) {
  var i = n.props, l = i.onWheelStart, s = i.onPanningStart;
  n.wheelStopEventTimer || (yn(n), Ye(De(n), o, l), Ye(De(n), o, s));
}, QT = function(n, o) {
  var i = n.props, l = i.onWheelStop, s = i.onPanningStop;
  Qi(n.wheelAnimationTimer), n.wheelAnimationTimer = setTimeout(function() {
    n.mounted && (Ud(n, o.x, o.y), n.wheelAnimationTimer = null);
  }, gv);
  var u = fv(n, o);
  u && (Qi(n.wheelStopEventTimer), n.wheelStopEventTimer = setTimeout(function() {
    n.mounted && (n.wheelStopEventTimer = null, Ye(De(n), o, l), Ye(De(n), o, s));
  }, pv));
}, hv = function(n) {
  for (var o = 0, i = 0, l = 0; l < 2; l += 1)
    o += n.touches[l].clientX, i += n.touches[l].clientY;
  var s = o / 2, u = i / 2;
  return { x: s, y: u };
}, WT = function(n, o) {
  var i = _v(o);
  n.pinchStartDistance = i, n.lastDistance = i, n.pinchStartScale = n.state.scale, n.isPanning = !1, n.isPinching = !0, n.pinchPreviousCenter = hv(o), yn(n);
}, JT = function(n, o) {
  var i = n.contentComponent, l = n.pinchStartDistance, s = n.wrapperComponent, u = n.pinchPreviousCenter, m = n.state.scale, _ = n.setup, p = _.limitToBounds, g = _.centerZoomedOut, v = _.zoomAnimation, b = _.autoAlignment, x = _.pinch, k = _.panning, w = v.disabled, C = v.size, M = x.allowPanning;
  if (!(l === null || !i)) {
    var A = VT(o, m, i);
    if (!(!Number.isFinite(A.x) || !Number.isFinite(A.y))) {
      var H = _v(o), j = XT(n, H), L = hv(o), B = m / j, J = (L.x - (u?.x || 0)) * B, V = (L.y - (u?.y || 0)) * B;
      if (!(j === m && J === 0 && V === 0)) {
        n.pinchPreviousCenter = L;
        var te = Xo(n, j), oe = w || C === 0 || g, me = p && oe, ie = cs(n, A.x, A.y, j, te, me), P = ie.x, ee = ie.y;
        if (n.pinchMidpoint = A, n.lastDistance = H, k.disabled || !M)
          n.setState(j, P, ee);
        else {
          var F = b.sizeX, W = b.sizeY, T = wa(n, F, j), X = wa(n, W, j), K = P + J, se = ee + V, ne = ar(K, se, te, p, T, X, s), S = ne.x, Y = ne.y;
          n.setState(j, S, Y);
        }
      }
    }
  }
}, ez = function(n) {
  var o = n.pinchMidpoint;
  n.velocity = null, n.lastDistance = null, n.pinchMidpoint = null, n.pinchStartScale = null, n.pinchStartDistance = null, n.isPinching = !1, Ud(n, o?.x, o?.y);
}, vv = function(n, o) {
  var i = n.props.onZoomStop, l = n.setup.doubleClick.animationTime;
  Qi(n.doubleClickStopEventTimer), n.doubleClickStopEventTimer = setTimeout(function() {
    n.doubleClickStopEventTimer = null, Ye(De(n), o, i);
  }, l);
}, tz = function(n, o) {
  var i = n.props, l = i.onZoomStart, s = i.onZoom, u = n.setup.doubleClick, m = u.animationTime, _ = u.animationType;
  Ye(De(n), o, l), sv(n, m, _, function() {
    return Ye(De(n), o, s);
  }), vv(n, o);
};
function nz(n, o) {
  return n === "toggle" ? o === 1 ? 1 : -1 : n === "zoomOut" ? -1 : 1;
}
function az(n, o) {
  var i = n.setup, l = n.doubleClickStopEventTimer, s = n.state, u = n.contentComponent, m = s.scale, _ = n.props, p = _.onZoomStart, g = _.onZoom, v = i.doubleClick, b = v.disabled, x = v.mode, k = v.step, w = v.animationTime, C = v.animationType;
  if (!b && !l) {
    if (x === "reset")
      return tz(n, o);
    if (!u)
      return console.error("No ContentComponent found");
    var M = nz(x, n.state.scale), A = rv(n, M, k);
    if (m !== A) {
      Ye(De(n), o, p);
      var H = mv(o, u, m), j = Ld(n, A, H.x, H.y);
      if (!j)
        return console.error("Error during zoom event. New transformation state was not calculated.");
      Ye(De(n), o, g), za(n, j, w, C), vv(n, o);
    }
  }
}
var oz = function(n, o) {
  var i = n.isInitialized, l = n.setup, s = n.wrapperComponent, u = l.doubleClick, m = u.disabled, _ = u.excluded, p = o.target, g = s?.contains(p), v = i && p && g && !m;
  if (!v)
    return !1;
  var b = ir(p, _);
  return !b;
}, iz = (
  /** @class */
  /* @__PURE__ */ (function() {
    function n(o) {
      var i = this;
      this.mounted = !0, this.onChangeCallbacks = /* @__PURE__ */ new Set(), this.onInitCallbacks = /* @__PURE__ */ new Set(), this.onTransformCallbacks = /* @__PURE__ */ new Set(), this.wrapperComponent = null, this.contentComponent = null, this.isInitialized = !1, this.bounds = null, this.previousWheelEvent = null, this.wheelStopEventTimer = null, this.wheelAnimationTimer = null, this.isPanning = !1, this.isWheelPanning = !1, this.startCoords = null, this.panStartPosition = null, this.lastTouch = null, this.isPinching = !1, this.distance = null, this.lastDistance = null, this.pinchStartDistance = null, this.pinchStartScale = null, this.pinchMidpoint = null, this.pinchPreviousCenter = null, this.doubleClickStopEventTimer = null, this.velocity = null, this.velocityTime = null, this.lastMousePosition = null, this.isAnimating = !1, this.animation = null, this.pressedKeys = {}, this.mount = function() {
        i.initializeWindowEvents();
      }, this.unmount = function() {
        i.cleanupWindowEvents();
      }, this.update = function(l) {
        i.props = l, i.wrapperComponent && i.contentComponent && Xo(i, i.state.scale), i.setup = Xg(l);
      }, this.initializeWindowEvents = function() {
        var l, s, u, m, _ = qu(), p = (l = i.wrapperComponent) === null || l === void 0 ? void 0 : l.ownerDocument, g = p?.defaultView;
        (s = i.wrapperComponent) === null || s === void 0 || s.addEventListener("wheel", i.onWheelPanning, _), (u = i.wrapperComponent) === null || u === void 0 || u.addEventListener("keyup", i.setKeyUnPressed, _), (m = i.wrapperComponent) === null || m === void 0 || m.addEventListener("keydown", i.setKeyPressed, _), g?.addEventListener("mousedown", i.onPanningStart, _), g?.addEventListener("mousemove", i.onPanning, _), g?.addEventListener("mouseup", i.onPanningStop, _), p?.addEventListener("mouseleave", i.clearPanning, _), g?.addEventListener("keyup", i.setKeyUnPressed, _), g?.addEventListener("keydown", i.setKeyPressed, _), g?.addEventListener("blur", i.handleWindowBlur);
      }, this.cleanupWindowEvents = function() {
        var l, s, u, m, _, p = qu(), g = (l = i.wrapperComponent) === null || l === void 0 ? void 0 : l.ownerDocument, v = g?.defaultView;
        v?.removeEventListener("mousedown", i.onPanningStart, p), v?.removeEventListener("mousemove", i.onPanning, p), v?.removeEventListener("mouseup", i.onPanningStop, p), g?.removeEventListener("mouseleave", i.clearPanning, p), v?.removeEventListener("keyup", i.setKeyUnPressed, p), v?.removeEventListener("keydown", i.setKeyPressed, p), v?.removeEventListener("blur", i.handleWindowBlur), document.removeEventListener("mouseleave", i.clearPanning, p), (s = i.wrapperComponent) === null || s === void 0 || s.removeEventListener("wheel", i.onWheelPanning, p), (u = i.wrapperComponent) === null || u === void 0 || u.removeEventListener("keyup", i.setKeyUnPressed, p), (m = i.wrapperComponent) === null || m === void 0 || m.removeEventListener("keydown", i.setKeyPressed, p), yn(i), (_ = i.observer) === null || _ === void 0 || _.disconnect();
      }, this.handleInitializeWrapperEvents = function(l) {
        var s = qu();
        l.addEventListener("wheel", i.onWheelZoom, s), l.addEventListener("dblclick", i.onDoubleClick, s), l.addEventListener("touchstart", i.onTouchPanningStart, s), l.addEventListener("touchmove", i.onTouchPanning, s), l.addEventListener("touchend", i.onTouchPanningStop, s);
      }, this.handleInitialize = function(l) {
        var s = i.setup.centerOnInit;
        i.applyTransformation(), i.onInitCallbacks.forEach(function(u) {
          return u(De(i));
        }), s && (i.setCenter(), i.observer = new ResizeObserver(function() {
          var u, m = l.offsetWidth, _ = l.offsetHeight;
          (m > 0 || _ > 0) && (i.onInitCallbacks.forEach(function(p) {
            return p(De(i));
          }), i.setCenter(), (u = i.observer) === null || u === void 0 || u.disconnect());
        }), setTimeout(function() {
          var u;
          (u = i.observer) === null || u === void 0 || u.disconnect();
        }, 5e3), i.observer.observe(l));
      }, this.onWheelZoom = function(l) {
        var s = i.setup.disabled;
        if (!s) {
          i.syncModifierKeys(l);
          var u = dv(i, l);
          u && ($T(i, l), PT(i, l), IT(i, l));
        }
      }, this.onWheelPanning = function(l) {
        var s = i.props.onPanning, u = i.setup.trackPadPanning, m = u.lockAxisX, _ = u.lockAxisY;
        i.syncModifierKeys(l);
        var p = YT(i, l);
        if (p) {
          l.preventDefault(), l.stopPropagation();
          var g = i.state, v = g.positionX, b = g.positionY, x = v - l.deltaX, k = b - l.deltaY, w = m ? v : x, C = _ ? b : k, M = i.setup.autoAlignment, A = M.sizeX, H = M.sizeY, j = wa(i, A), L = wa(i, H);
          w === v && C === b || (FT(i, l), av(i, w, C, j, L), Ye(De(i), l, s), QT(i, l));
        }
      }, this.onPanningStart = function(l) {
        var s = i.setup.disabled, u = i.props.onPanningStart;
        if (!s) {
          i.syncModifierKeys(l);
          var m = Zg(i, l);
          if (m) {
            var _ = i.isPressingKeys(i.setup.panning.activationKeys);
            _ && (l.button === 0 && !i.setup.panning.allowLeftClickPan || l.button === 1 && !i.setup.panning.allowMiddleClickPan || l.button === 2 && !i.setup.panning.allowRightClickPan || (l.preventDefault(), l.stopPropagation(), yn(i), Kg(i, l), Ye(De(i), l, u)));
          }
        }
      }, this.onPanning = function(l) {
        var s = i.setup.disabled, u = i.props.onPanning;
        if (!s) {
          if (i.syncModifierKeys(l), i.isPanning && l.buttons === 0) {
            i.clearPanning(l);
            return;
          }
          var m = Bg(i);
          if (m) {
            var _ = i.isPressingKeys(i.setup.panning.activationKeys);
            _ && (l.preventDefault(), l.stopPropagation(), Vg(i, l.clientX, l.clientY, xa.MOUSE), Ye(De(i), l, u));
          }
        }
      }, this.onPanningStop = function(l) {
        var s = i.setup.panning.velocityDisabled, u = i.props.onPanningStop;
        i.isPanning && (TT(i, s), Ye(De(i), l, u));
      }, this.onPinchStart = function(l) {
        var s = i.setup.disabled, u = i.props.onPinchStart;
        if (!s) {
          var m = GT(i, l);
          m && (WT(i, l), yn(i), Ye(De(i), l, u));
        }
      }, this.onPinch = function(l) {
        var s = i.setup.disabled, u = i.props.onPinch;
        if (!s) {
          var m = KT(i);
          m && (l.preventDefault(), l.stopPropagation(), JT(i, l), Ye(De(i), l, u));
        }
      }, this.onPinchStop = function(l) {
        var s = i.props.onPinchStop;
        i.pinchStartScale && (ez(i), Ye(De(i), l, s));
      }, this.onTouchPanningStart = function(l) {
        var s = i.setup, u = s.disabled, m = s.doubleClick, _ = i.props.onPanningStart;
        if (!u) {
          var p = !m?.disabled, g = i.lastTouch && +/* @__PURE__ */ new Date() - i.lastTouch < 200;
          if (p && g && l.touches.length === 1)
            i.onDoubleClick(l);
          else {
            i.lastTouch = +/* @__PURE__ */ new Date(), yn(i);
            var v = l.touches, b = v.length === 1, x = v.length === 2, k = Zg(i, l);
            if (b) {
              if (!k)
                return;
              yn(i), Kg(i, l), Ye(De(i), l, _);
            }
            x && i.onPinchStart(l);
          }
        }
      }, this.onTouchPanning = function(l) {
        var s = i.setup.disabled, u = i.props.onPanning;
        if (i.isPanning && l.touches.length === 1) {
          if (s)
            return;
          var m = Bg(i);
          if (!m)
            return;
          l.cancelable && l.preventDefault(), l.stopPropagation();
          var _ = l.touches[0];
          Vg(i, _.clientX, _.clientY, xa.TOUCH), Ye(De(i), l, u);
        } else l.touches.length > 1 && i.onPinch(l);
      }, this.onTouchPanningStop = function(l) {
        i.onPanningStop(l), i.onPinchStop(l);
      }, this.onDoubleClick = function(l) {
        var s = i.setup.disabled;
        if (!s) {
          var u = oz(i, l);
          u && az(i, l);
        }
      }, this.clearPanning = function(l) {
        i.isPanning && i.onPanningStop(l);
      }, this.handleWindowBlur = function() {
        i.pressedKeys = {}, i.isPanning && (i.isPanning = !1, i.startCoords = null);
      }, this.syncModifierKeys = function(l) {
        var s = l.ctrlKey, u = l.metaKey, m = l.shiftKey, _ = l.altKey;
        typeof s == "boolean" && (i.pressedKeys.Control = s), typeof u == "boolean" && (i.pressedKeys.Meta = u), typeof m == "boolean" && (i.pressedKeys.Shift = m), typeof _ == "boolean" && (i.pressedKeys.Alt = _);
      }, this.setKeyPressed = function(l) {
        i.pressedKeys[l.key] = !0;
      }, this.setKeyUnPressed = function(l) {
        i.pressedKeys[l.key] = !1;
      }, this.isPressingKeys = function(l) {
        return typeof l == "function" ? l(Object.entries(i.pressedKeys).filter(function(s) {
          var u = s[1];
          return u;
        }).map(function(s) {
          var u = s[0];
          return u;
        })) : l.length ? !!l.every(function(s) {
          return i.pressedKeys[s];
        }) : !0;
      }, this.setCenter = function() {
        if (i.wrapperComponent && i.contentComponent) {
          var l = Yd(i.state.scale, i.wrapperComponent, i.contentComponent);
          i.setState(l.scale, l.positionX, l.positionY);
        }
      }, this.handleTransformStyles = function(l, s, u) {
        return i.props.customTransform ? i.props.customTransform(l, s, u) : uv(l, s, u);
      }, this.getContext = function() {
        return De(i);
      }, this.applyTransformation = function() {
        if (!(!i.mounted || !i.contentComponent)) {
          var l = i.state, s = l.scale, u = l.positionX, m = l.positionY, _ = i.handleTransformStyles(u, m, s);
          i.props.detached || (i.contentComponent.style.transform = _), i.onTransformCallbacks.forEach(function(p) {
            return p({
              scale: s,
              positionX: u,
              positionY: m,
              previousScale: i.state.previousScale,
              ref: De(i)
            });
          });
        }
      }, this.setState = function(l, s, u) {
        var m = i.props.onTransform;
        if (!Number.isNaN(l) && !Number.isNaN(s) && !Number.isNaN(u)) {
          var _ = Math.max(l, 1e-7);
          _ !== i.state.scale && (i.state.previousScale = i.state.scale, i.state.scale = _), i.state.positionX = s, i.state.positionY = u, i.applyTransformation();
          var p = De(i);
          i.onChangeCallbacks.forEach(function(g) {
            return g(p);
          }), Ye(p, { scale: i.state.scale, positionX: s, positionY: u }, m);
        } else
          console.error("Detected NaN set state values");
      }, this.onTransform = function(l) {
        return i.onTransformCallbacks.has(l) || i.onTransformCallbacks.add(l), function() {
          i.onTransformCallbacks.delete(l);
        };
      }, this.onChange = function(l) {
        return i.onChangeCallbacks.has(l) || i.onChangeCallbacks.add(l), function() {
          i.onChangeCallbacks.delete(l);
        };
      }, this.onInit = function(l) {
        return i.onInitCallbacks.has(l) || i.onInitCallbacks.add(l), function() {
          i.onInitCallbacks.delete(l);
        };
      }, this.init = function(l, s) {
        i.cleanupWindowEvents(), i.wrapperComponent = l, i.contentComponent = s, Xo(i, i.state.scale), i.handleInitializeWrapperEvents(l), i.handleInitialize(s), i.initializeWindowEvents(), i.isInitialized = !0;
        var u = De(i);
        Ye(u, void 0, i.props.onInit), LT(i.props.ref, u);
      }, this.props = o, this.setup = Xg(this.props), this.state = iv(this.props);
    }
    return n;
  })()
), rr = Ji.createContext(null), rz = function(n, o) {
  return typeof n == "function" ? n(o) : n;
}, lz = Ji.forwardRef(function(n, o) {
  var i = N.useRef(new iz(n)).current, l = rz(n.children, ts(i));
  return N.useImperativeHandle(o, function() {
    return ts(i);
  }, [i]), N.useEffect(function() {
    i.update(n);
  }, [i, n]), f.jsx(rr.Provider, un({ value: i }, { children: l }));
});
Ji.forwardRef(function(n, o) {
  var i = N.useRef(null), l = N.useContext(rr);
  return N.useEffect(function() {
    return l.onChange(function(s) {
      if (i.current) {
        var u = 0, m = 0;
        i.current.style.transform = l.handleTransformStyles(u, m, 1 / s.instance.state.scale);
      }
    });
  }, [l]), f.jsx("div", un({}, n, { ref: UT([i, o]) }));
});
function sz(n, o) {
  o === void 0 && (o = {});
  var i = o.insertAt;
  if (!(typeof document > "u")) {
    var l = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
    s.type = "text/css", i === "top" && l.firstChild ? l.insertBefore(s, l.firstChild) : l.appendChild(s), s.styleSheet ? s.styleSheet.cssText = n : s.appendChild(document.createTextNode(n));
  }
}
var cz = `.transform-component-module_wrapper__SPB86 {
  position: relative;
  width: -moz-fit-content;
  width: fit-content;
  height: -moz-fit-content;
  height: fit-content;
  overflow: hidden;
  -webkit-touch-callout: none; /* iOS Safari */
  -webkit-user-select: none; /* Safari */
  -khtml-user-select: none; /* Konqueror HTML */
  -moz-user-select: none; /* Firefox */
  -ms-user-select: none; /* Internet Explorer/Edge */
  user-select: none;
  margin: 0;
  padding: 0;
  transform: translate3d(0, 0, 0);
}
.transform-component-module_content__FBWxo {
  display: flex;
  flex-wrap: wrap;
  width: -moz-fit-content;
  width: fit-content;
  height: -moz-fit-content;
  height: fit-content;
  margin: 0;
  padding: 0;
  transform-origin: 0% 0%;
}
.transform-component-module_content__FBWxo img {
  pointer-events: none;
}
.transform-component-module_infiniteGrid__Z-aP3 {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(
    circle,
    rgba(0, 0, 0, 0.12) 1px,
    transparent 1px
  );
  background-size: 20px 20px;
  background-position: 0 0;
}
`, Xu = { wrapper: "transform-component-module_wrapper__SPB86", content: "transform-component-module_content__FBWxo", infiniteGrid: "transform-component-module_infiniteGrid__Z-aP3" };
sz(cz);
var uz = function(n) {
  var o = n.children, i = n.wrapperClass, l = i === void 0 ? "" : i, s = n.contentClass, u = s === void 0 ? "" : s, m = n.wrapperStyle, _ = n.contentStyle, p = n.wrapperProps, g = p === void 0 ? {} : p, v = n.contentProps, b = v === void 0 ? {} : v, x = n.infinite, k = x === void 0 ? !1 : x, w = N.useContext(rr), C = w.init, M = w.cleanupWindowEvents, A = N.useRef(null), H = N.useRef(null), j = N.useRef(null);
  return N.useEffect(function() {
    var L = A.current, B = H.current;
    return L !== null && B !== null && C && C?.(L, B), function() {
      M?.();
    };
  }, []), N.useEffect(function() {
    if (k) {
      var L = j.current;
      if (L) {
        var B = function() {
          var J = w.state, V = J.positionX, te = J.positionY;
          L.style.backgroundPosition = "".concat(V, "px ").concat(te, "px");
        };
        return B(), w.onChange(B);
      }
    }
  }, [k, w]), f.jsxs("div", un({}, g, { ref: A, className: "".concat(id.wrapperClass, " ").concat(Xu.wrapper, " ").concat(l), style: m }, { children: [k && f.jsx("div", { ref: j, className: Xu.infiniteGrid, "aria-hidden": !0 }), f.jsx("div", un({}, b, { ref: H, className: "".concat(id.contentClass, " ").concat(Xu.content, " ").concat(u), style: un(un({}, _), { transform: uv(w.state.positionX, w.state.positionY, w.state.scale) }) }, { children: o }))] }));
};
function dz(n, o) {
  var i = Math.max(0, Math.min(n.x + n.width, o.x + o.width) - Math.max(n.x, o.x)), l = Math.max(0, Math.min(n.y + n.height, o.y + o.height) - Math.max(n.y, o.y));
  return i * l;
}
function mz(n) {
  var o = n.elementX, i = n.elementY, l = n.elementWidth, s = n.elementHeight, u = n.scale, m = n.positionX, _ = n.positionY, p = n.viewportWidth, g = n.viewportHeight, v = n.margin, b = v === void 0 ? 0 : v, x = n.threshold, k = x === void 0 ? 0 : x, w = {
    x: -b,
    y: -b,
    width: p + 2 * b,
    height: g + 2 * b
  }, C = {
    x: o * u + m,
    y: i * u + _,
    width: l * u,
    height: s * u
  };
  if (k <= 0) {
    var M = C.x < w.x + w.width && C.x + C.width > w.x, A = C.y < w.y + w.height && C.y + C.height > w.y;
    return M && A;
  }
  var H = C.width * C.height;
  if (H <= 0)
    return !1;
  var j = dz(w, C);
  return j / H >= k;
}
Ji.forwardRef(function(n, o) {
  var i = n.x, l = n.y, s = n.width, u = n.height, m = n.margin, _ = m === void 0 ? 0 : m, p = n.threshold, g = p === void 0 ? 0 : p, v = n.placeholder, b = v === void 0 ? null : v, x = n.onShow, k = n.onHide, w = n.children, C = n.className, M = n.style, A = N.useContext(rr), H = N.useState(!1), j = H[0], L = H[1], B = N.useRef(!1), J = N.useRef(x), V = N.useRef(k);
  return J.current = x, V.current = k, N.useEffect(function() {
    var te = function() {
      var ie, P, ee = A.wrapperComponent;
      if (ee) {
        var F = mz({
          elementX: i,
          elementY: l,
          elementWidth: s,
          elementHeight: u,
          scale: A.state.scale,
          positionX: A.state.positionX,
          positionY: A.state.positionY,
          viewportWidth: ee.offsetWidth,
          viewportHeight: ee.offsetHeight,
          margin: _,
          threshold: g
        });
        F !== B.current && (B.current = F, L(F), F ? (ie = J.current) === null || ie === void 0 || ie.call(J) : (P = V.current) === null || P === void 0 || P.call(V));
      }
    };
    te();
    var oe = A.onChange(te), me;
    return A.wrapperComponent || (me = A.onInit(function() {
      return te();
    })), function() {
      oe(), me?.();
    };
  }, [A, i, l, s, u, _, g]), j ? f.jsx("div", un({ ref: o, className: C, style: M }, { children: w })) : b ? f.jsx(f.Fragment, { children: b }) : null;
});
var us = function() {
  var n = N.useContext(rr);
  if (!n)
    throw new Error("Transform context must be placed inside TransformWrapper");
  return n;
}, fz = function() {
  var n = us();
  return ts(n);
}, yv = function(n) {
  var o = us();
  N.useEffect(function() {
    var i, l = o.onChange(function(s) {
      i = n(cv(s.instance));
    });
    return function() {
      l(), i?.();
    };
  }, [n, o]);
};
const _z = 10;
function pz({ room: n, path: o, isSelected: i, isBusy: l, onRoomToggle: s }) {
  const u = N.useRef(null), m = (b, x) => {
    u.current = null, b.hasPointerCapture(x) && b.releasePointerCapture(x);
  }, _ = (b) => {
    !b.isPrimary || b.pointerType === "mouse" && b.button !== 0 || (u.current = { id: b.pointerId, x: b.clientX, y: b.clientY }, b.currentTarget.setPointerCapture(b.pointerId));
  }, p = (b) => {
    const x = u.current;
    if (!x || x.id !== b.pointerId)
      return;
    const k = Math.hypot(b.clientX - x.x, b.clientY - x.y) < _z;
    m(b.currentTarget, b.pointerId), k && !l && (ge.debug("RoomSegments", "Tap on room:", n.id, n.name), s(n.id, n.name));
  }, g = (b) => {
    u.current?.id === b.pointerId && m(b.currentTarget, b.pointerId);
  }, v = (b) => {
    u.current?.id === b.pointerId && (u.current = null);
  };
  return /* @__PURE__ */ f.jsx(
    "path",
    {
      d: o,
      className: `vacuum-map__room-segment ${i ? "vacuum-map__room-segment--selected" : ""}`,
      fill: i ? "var(--accent-bg, rgba(212, 175, 55, 0.3))" : "transparent",
      fillRule: "evenodd",
      clipRule: "evenodd",
      stroke: !l && i ? "var(--accent-color, #D4AF37)" : "rgba(255, 255, 255, 0.2)",
      strokeWidth: "2",
      style: { cursor: l ? "default" : "pointer", pointerEvents: l ? "none" : "auto" },
      "data-room-id": n.id,
      "data-room-name": n.name,
      onPointerDown: _,
      onPointerUp: p,
      onPointerCancel: g,
      onLostPointerCapture: v,
      children: /* @__PURE__ */ f.jsx("title", { children: n.name })
    }
  );
}
function gz({
  rooms: n,
  selectedRooms: o,
  onRoomToggle: i,
  transform: l,
  imageWidth: s,
  imageHeight: u
}) {
  const { phase: m } = $n(), _ = Pt(), p = nh(m, _.state);
  ge.debug("RoomSegments", "Render, selectedRooms:", Array.from(o.keys()));
  const g = N.useMemo(() => n.filter((v) => v.visibility !== "Hidden").sort((v, b) => {
    const x = Math.abs(((v.x1 ?? 0) - (v.x0 ?? 0)) * ((v.y1 ?? 0) - (v.y0 ?? 0)));
    return Math.abs(((b.x1 ?? 0) - (b.x0 ?? 0)) * ((b.y1 ?? 0) - (b.y0 ?? 0))) - x;
  }).map((v) => ({
    room: v,
    path: lE(v, l)
  })), [n, l]);
  return !s || !u ? null : /* @__PURE__ */ f.jsx(
    "svg",
    {
      className: "vacuum-map__room-segments",
      viewBox: `0 0 ${s} ${u}`,
      preserveAspectRatio: "xMidYMid meet",
      children: g.map(({ room: v, path: b }) => {
        const x = o.has(v.id);
        return b ? /* @__PURE__ */ f.jsx(
          pz,
          {
            room: v,
            path: b,
            isSelected: x,
            isBusy: p,
            onRoomToggle: i
          },
          v.id
        ) : (ge.warn("No path for room:", v.id, v.name), null);
      })
    }
  );
}
const hz = N.memo(gz);
function vz({
  viewMode: n,
  onViewToggle: o,
  onZoomIn: i,
  onZoomOut: l,
  onZoomReset: s,
  showViewToggle: u = !1,
  showZoomControls: m = !0,
  isMapLocked: _,
  onToggleLock: p
}) {
  const { t: g } = Ze(), v = n === "map", b = n === "list", x = g(v ? "vacuum_map.switch_to_list" : "vacuum_map.switch_to_map"), k = v ? q0 : Pi, w = g(_ ? "vacuum_map.unlock_map" : "vacuum_map.lock_map"), C = _ ? F0 : P0;
  return /* @__PURE__ */ f.jsxs("div", { className: "map-controls", children: [
    u && o && /* @__PURE__ */ f.jsx("button", { className: "map-controls__button", onClick: o, "aria-label": x, title: x, children: /* @__PURE__ */ f.jsx(k, { size: 18 }) }),
    m && !_ && !b && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: i,
          "aria-label": g("vacuum_map.zoom_in"),
          title: g("vacuum_map.zoom_in"),
          children: /* @__PURE__ */ f.jsx(Wg, { size: 18 })
        }
      ),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: l,
          "aria-label": g("vacuum_map.zoom_out"),
          title: g("vacuum_map.zoom_out"),
          children: /* @__PURE__ */ f.jsx(t1, { size: 18 })
        }
      ),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: s,
          "aria-label": g("vacuum_map.zoom_reset"),
          title: g("vacuum_map.zoom_reset"),
          children: /* @__PURE__ */ f.jsx(p1, { size: 16 })
        }
      )
    ] }),
    !b && /* @__PURE__ */ f.jsx(
      "button",
      {
        className: `map-controls__button map-controls__button--lock${_ ? " map-controls__button--locked" : ""}`,
        onClick: p,
        "aria-label": w,
        title: w,
        children: /* @__PURE__ */ f.jsx(C, { size: 16 })
      }
    )
  ] });
}
function yz({ rooms: n, selectedRooms: o, onRoomToggle: i, cleanInOrder: l = !0 }) {
  const { t: s } = Ze(), u = N.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    let _ = 1;
    for (const p of o.keys())
      m.set(p, _++);
    return m;
  }, [o]);
  return n.length === 0 ? /* @__PURE__ */ f.jsx("div", { className: "room-list-view", children: /* @__PURE__ */ f.jsx("div", { className: "room-list-view__empty", children: s("vacuum_map.no_rooms") }) }) : /* @__PURE__ */ f.jsxs("div", { className: "room-list-view", children: [
    /* @__PURE__ */ f.jsx("div", { className: "room-list-view__header", children: s("vacuum_map.room_list_overlay") }),
    /* @__PURE__ */ f.jsx("div", { className: "room-list-view__list", children: n.map((m) => {
      const _ = u.get(m.id) ?? null, p = _ !== null;
      return /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: `room-list-view__item ${p ? "room-list-view__item--selected" : ""}`,
          onClick: () => i(m.id, m.name),
          children: [
            /* @__PURE__ */ f.jsx("span", { className: "room-list-view__item-name", children: m.name }),
            /* @__PURE__ */ f.jsx("span", { className: "room-list-view__item-check", children: p && (l ? /* @__PURE__ */ f.jsx("span", { className: "room-list-view__item-order", children: _ }) : /* @__PURE__ */ f.jsx(Iu, { size: 18 })) })
          ]
        },
        m.id
      );
    }) })
  ] });
}
const Ho = 5, Vi = 18, Hl = 2.5, bz = 5;
function ln(n, o, i) {
  return Math.max(o, Math.min(i, n));
}
function $u(n, o, i, l) {
  if (!o || !i || !l) return null;
  const s = wd(n, o, i, l);
  if (!s.ok) return null;
  const u = Math.abs(s.zone.x2 - s.zone.x1) / 1e3, m = Math.abs(s.zone.y2 - s.zone.y1) / 1e3;
  return !Number.isFinite(u) || !Number.isFinite(m) || u <= 0 || m <= 0 ? null : `${u.toFixed(1)}×${m.toFixed(1)}m`;
}
function xz({
  zones: n,
  onZonesChange: o,
  clearZoneLabel: i,
  mode: l = "zone",
  transform: s = null,
  imageWidth: u = 0,
  imageHeight: m = 0,
  maxZones: _ = bz
}) {
  const p = us(), g = N.useRef(null), { phase: v } = $n(), b = v !== "cleaning" && v !== "paused", [x, k] = N.useState(null), w = N.useRef(null), [C, M] = N.useState(p.state.scale);
  yv(
    N.useCallback((P) => {
      M(P.state.scale);
    }, [])
  );
  const A = 1 / C, H = N.useCallback((P) => {
    w.current = P, k(P);
  }, []), j = N.useCallback((P, ee) => {
    const F = g.current;
    if (!F) return null;
    const W = F.getBoundingClientRect();
    return W.width <= 0 || W.height <= 0 ? null : {
      x: ln((P - W.left) / W.width * 100, 0, 100),
      y: ln((ee - W.top) / W.height * 100, 0, 100)
    };
  }, []), L = N.useCallback(
    (P) => {
      if (!b || P.button !== 0 || n.length >= _) return;
      const ee = j(P.clientX, P.clientY);
      ee && (P.stopPropagation(), P.currentTarget.setPointerCapture(P.pointerId), H({
        kind: "draw",
        pointerId: P.pointerId,
        startX: ee.x,
        startY: ee.y,
        currentX: ee.x,
        currentY: ee.y
      }));
    },
    [j, b, _, H, n.length]
  ), B = N.useCallback(
    (P, ee) => {
      if (!b || P.button !== 0) return;
      const F = n[ee], W = j(P.clientX, P.clientY);
      !F || !W || (P.stopPropagation(), g.current?.setPointerCapture(P.pointerId), H({
        kind: "move",
        pointerId: P.pointerId,
        index: ee,
        startX: W.x,
        startY: W.y,
        originZone: F
      }));
    },
    [j, b, H, n]
  ), J = N.useCallback(
    (P, ee, F) => {
      if (!b || P.button !== 0) return;
      const W = n[ee];
      W && (P.stopPropagation(), P.preventDefault(), g.current?.setPointerCapture(P.pointerId), H({
        kind: "resize",
        pointerId: P.pointerId,
        index: ee,
        handle: F,
        originZone: W
      }));
    },
    [b, H, n]
  ), V = N.useCallback(
    (P) => {
      const ee = w.current;
      if (!ee || ee.pointerId !== P.pointerId) return;
      const F = j(P.clientX, P.clientY);
      if (F) {
        if (ee.kind === "draw") {
          H({
            ...ee,
            currentX: F.x,
            currentY: F.y
          });
          return;
        }
        if (ee.kind === "move") {
          const W = ee.originZone.x2 - ee.originZone.x1, T = ee.originZone.y2 - ee.originZone.y1, X = F.x - ee.startX, K = F.y - ee.startY, se = ln(ee.originZone.x1 + X, 0, 100 - W), ne = ln(ee.originZone.y1 + K, 0, 100 - T), S = {
            x1: se,
            y1: ne,
            x2: se + W,
            y2: ne + T
          };
          o(n.map((Y, Q) => Q === ee.index ? S : Y));
          return;
        }
        if (ee.kind === "resize") {
          const W = { ...ee.originZone }, { handle: T } = ee;
          (T === "top" || T === "nw" || T === "ne") && (W.y1 = ln(F.y, 0, ee.originZone.y2 - Ho)), (T === "bottom" || T === "sw" || T === "se") && (W.y2 = ln(F.y, ee.originZone.y1 + Ho, 100)), (T === "left" || T === "nw" || T === "sw") && (W.x1 = ln(F.x, 0, ee.originZone.x2 - Ho)), (T === "right" || T === "ne" || T === "se") && (W.x2 = ln(F.x, ee.originZone.x1 + Ho, 100)), o(n.map((X, K) => K === ee.index ? W : X));
        }
      }
    },
    [j, o, H, n]
  ), te = N.useCallback(
    (P, ee) => {
      const F = w.current;
      if (!(!F || F.pointerId !== P.pointerId)) {
        if (P.currentTarget.hasPointerCapture(P.pointerId) && P.currentTarget.releasePointerCapture(P.pointerId), !ee && F.kind === "draw" && n.length < _) {
          const W = Math.abs(F.currentX - F.startX), T = Math.abs(F.currentY - F.startY);
          let X;
          if (W >= Hl || T >= Hl) {
            const K = Math.min(F.startX, F.currentX), se = Math.max(F.startX, F.currentX), ne = Math.min(F.startY, F.currentY), S = Math.max(F.startY, F.currentY), Y = Math.max(Ho, se - K), Q = Math.max(Ho, S - ne), ae = ln(K, 0, 100 - Y), le = ln(ne, 0, 100 - Q);
            X = {
              x1: ae,
              y1: le,
              x2: ae + Y,
              y2: le + Q
            };
          } else {
            const K = Vi / 2, se = ln(F.startX - K, 0, 100 - Vi), ne = ln(F.startY - K, 0, 100 - Vi);
            X = {
              x1: se,
              y1: ne,
              x2: se + Vi,
              y2: ne + Vi
            };
          }
          ge.debug("Zone", "Created zone:", X), o([...n, X]);
        }
        H(null);
      }
    },
    [_, o, H, n]
  ), oe = (P, ee) => {
    P.stopPropagation(), o(n.filter((F, W) => W !== ee)), H(null);
  }, me = l === "no_go" ? "vacuum-map__zone--nogo" : l === "no_mop" ? "vacuum-map__zone--nomop" : "", ie = x?.kind === "draw" && (Math.abs(x.currentX - x.startX) >= Hl || Math.abs(x.currentY - x.startY) >= Hl) ? {
    x1: Math.min(x.startX, x.currentX),
    y1: Math.min(x.startY, x.currentY),
    x2: Math.max(x.startX, x.currentX),
    y2: Math.max(x.startY, x.currentY)
  } : null;
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: g,
      className: `vacuum-map__zone-container ${b && n.length < _ ? "vacuum-map__zone-container--drawable" : ""}`,
      onPointerDown: L,
      onPointerMove: V,
      onPointerUp: (P) => te(P, !1),
      onPointerCancel: (P) => te(P, !0),
      children: [
        n.map((P, ee) => {
          const F = (x?.kind === "move" || x?.kind === "resize") && x.index === ee, W = $u(P, s, u, m);
          return /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: `vacuum-map__zone ${me} ${F ? "vacuum-map__zone--active" : ""} ${b ? "vacuum-map__zone--movable" : ""}`,
              style: {
                left: `${P.x1}%`,
                top: `${P.y1}%`,
                width: `${P.x2 - P.x1}%`,
                height: `${P.y2 - P.y1}%`
              },
              onPointerDown: (T) => B(T, ee),
              onClick: (T) => T.stopPropagation(),
              children: [
                /* @__PURE__ */ f.jsxs(
                  "div",
                  {
                    className: "vacuum-map__zone-badge",
                    style: { transform: `scale(${A})` },
                    children: [
                      /* @__PURE__ */ f.jsxs("span", { className: "vacuum-map__zone-badge-index", children: [
                        "#",
                        ee + 1
                      ] }),
                      W && /* @__PURE__ */ f.jsx("span", { className: "vacuum-map__zone-badge-size", children: W })
                    ]
                  }
                ),
                b && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--top",
                      style: { transform: `translateX(-50%) scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "top")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--right",
                      style: { transform: `translateY(-50%) scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "right")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--bottom",
                      style: { transform: `translateX(-50%) scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "bottom")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--left",
                      style: { transform: `translateY(-50%) scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "left")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--nw",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "nw")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--sw",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "sw")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--se",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (T) => J(T, ee, "se")
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "button",
                    {
                      type: "button",
                      className: "vacuum-map__zone-clear",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (T) => T.stopPropagation(),
                      onClick: (T) => oe(T, ee),
                      title: i,
                      "aria-label": i,
                      children: /* @__PURE__ */ f.jsx(Ko, { size: 13, strokeWidth: 2.5 })
                    }
                  )
                ] })
              ]
            },
            `zone-${ee}`
          );
        }),
        ie && /* @__PURE__ */ f.jsx(
          "div",
          {
            className: `vacuum-map__zone vacuum-map__zone--draft ${me}`,
            style: {
              left: `${ie.x1}%`,
              top: `${ie.y1}%`,
              width: `${ie.x2 - ie.x1}%`,
              height: `${ie.y2 - ie.y1}%`
            },
            children: $u(ie, s, u, m) && /* @__PURE__ */ f.jsx("div", { className: "vacuum-map__zone-badge", style: { transform: `scale(${A})` }, children: /* @__PURE__ */ f.jsx("span", { className: "vacuum-map__zone-badge-size", children: $u(ie, s, u, m) }) })
          }
        )
      ]
    }
  );
}
const kz = "M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";
function Sz({
  position: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  isCleaning: s = !1
}) {
  const u = N.useMemo(() => o.vacuumToMap({ x: n.x, y: n.y }), [n.x, n.y, o]), m = Math.max(i, l) * 0.05, _ = m / 2;
  return /* @__PURE__ */ f.jsx(
    "svg",
    {
      className: `vacuum-position-marker${s ? " vacuum-position-marker--cleaning" : ""}`,
      viewBox: `0 0 ${i} ${l}`,
      preserveAspectRatio: "xMidYMid meet",
      children: /* @__PURE__ */ f.jsxs("g", { transform: `translate(${u.x - _}, ${u.y - _})`, children: [
        /* @__PURE__ */ f.jsx("circle", { cx: _, cy: _, r: _ * 0.9, className: "vacuum-position-marker__bg" }),
        /* @__PURE__ */ f.jsx("g", { transform: `scale(${m / 24})`, children: /* @__PURE__ */ f.jsx("path", { d: kz, className: "vacuum-position-marker__icon" }) })
      ] })
    }
  );
}
const wz = "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";
function Ez({ position: n, transform: o, imageWidth: i, imageHeight: l }) {
  const s = N.useMemo(() => o.vacuumToMap({ x: n.x, y: n.y }), [n.x, n.y, o]), u = Math.max(i, l) * 0.04, m = u / 2;
  return /* @__PURE__ */ f.jsx("svg", { className: "charger-marker", viewBox: `0 0 ${i} ${l}`, preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ f.jsxs("g", { transform: `translate(${s.x - m}, ${s.y - m})`, children: [
    /* @__PURE__ */ f.jsx("circle", { cx: m, cy: m, r: m * 0.9, className: "charger-marker__bg" }),
    /* @__PURE__ */ f.jsx("g", { transform: `scale(${u / 24})`, children: /* @__PURE__ */ f.jsx("path", { d: wz, className: "charger-marker__icon" }) })
  ] }) });
}
const Tz = 0.025, zz = 0.2, Nz = 3;
function Az({
  rooms: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  scale: s = 1,
  selectedRooms: u,
  cleanInOrder: m = !0,
  onlySelected: _ = !1
}) {
  const p = Number.isFinite(s) ? Math.min(Math.max(s, zz), Nz) : 1, g = Math.max(i, l) * Tz * p, v = g * 0.6, b = g * 0.4, x = g * 0.62, k = x * 2, w = g * 0.42, C = N.useMemo(() => {
    const A = /* @__PURE__ */ new Map();
    if (!u) return A;
    let H = 1;
    for (const j of u.keys())
      A.set(j, H++);
    return A;
  }, [u]), M = N.useMemo(() => n.filter((A) => A.visibility !== "Hidden").filter((A) => !_ || C.has(A.id)).filter((A) => {
    const H = A.x !== void 0 && A.y !== void 0, j = A.x0 !== void 0 && A.y0 !== void 0 && A.x1 !== void 0 && A.y1 !== void 0;
    return H || j;
  }).map((A) => {
    const H = A.x ?? (A.x0 + A.x1) / 2, j = A.y ?? (A.y0 + A.y1) / 2, L = o.vacuumToMap({ x: H, y: j });
    return {
      id: A.id,
      name: A.name,
      x: L.x,
      y: L.y,
      order: C.get(A.id) ?? null
    };
  }), [n, o, _, C]);
  return M.length === 0 ? null : /* @__PURE__ */ f.jsx("svg", { className: "room-labels", viewBox: `0 0 ${i} ${l}`, preserveAspectRatio: "xMidYMid meet", children: M.map((A) => {
    const j = A.order !== null, L = Math.max(A.name.length * g * 0.58, g * 1.4), B = Math.max(g + b * 2, k + b * 0.9), J = B / 2;
    if (!j) {
      const F = L + v * 2;
      return /* @__PURE__ */ f.jsxs("g", { transform: `translate(${A.x}, ${A.y})`, children: [
        /* @__PURE__ */ f.jsx(
          "rect",
          {
            className: "room-labels__bg",
            x: -F / 2,
            y: -B / 2,
            width: F,
            height: B,
            rx: J
          }
        ),
        /* @__PURE__ */ f.jsx("text", { className: "room-labels__text", textAnchor: "middle", dominantBaseline: "central", fontSize: g, children: A.name })
      ] }, A.id);
    }
    const V = b * 0.55, te = v * 1.05, oe = V + k + w + L + te, me = -oe / 2, ie = me + V + x, P = me + V + k + w, ee = A.order >= 10 ? g * 0.78 : g * 0.88;
    return /* @__PURE__ */ f.jsxs(
      "g",
      {
        className: "room-labels__group room-labels__group--selected",
        transform: `translate(${A.x}, ${A.y})`,
        children: [
          /* @__PURE__ */ f.jsx(
            "rect",
            {
              className: "room-labels__bg room-labels__bg--selected",
              x: me,
              y: -B / 2,
              width: oe,
              height: B,
              rx: J,
              strokeWidth: Math.max(1.2, g * 0.08)
            }
          ),
          /* @__PURE__ */ f.jsx("circle", { className: "room-labels__badge", cx: ie, cy: 0, r: x }),
          m ? /* @__PURE__ */ f.jsx(
            "text",
            {
              className: "room-labels__badge-text",
              x: ie,
              y: 0,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontSize: ee,
              children: A.order
            }
          ) : /* @__PURE__ */ f.jsx(
            "path",
            {
              className: "room-labels__badge-check",
              d: `M ${ie - x * 0.38} ${x * 0.02} L ${ie - x * 0.1} ${x * 0.32} L ${ie + x * 0.4} ${-x * 0.28}`,
              strokeWidth: Math.max(1.4, g * 0.12)
            }
          ),
          /* @__PURE__ */ f.jsx(
            "text",
            {
              className: "room-labels__text room-labels__text--selected",
              x: P,
              y: 0,
              textAnchor: "start",
              dominantBaseline: "central",
              fontSize: g,
              children: A.name
            }
          )
        ]
      },
      A.id
    );
  }) });
}
function Cz({
  noGoZones: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  editable: s,
  onZoneDeleted: u
}) {
  const m = ht(), _ = Pt(), { t: p } = Ze(), g = us(), [v, b] = N.useState(null), [x, k] = N.useState(g.state.scale);
  yv(
    N.useCallback((M) => {
      k(M.state.scale);
    }, [])
  );
  const w = 1 / x, C = N.useCallback(
    async (M, A, H) => {
      if (H.stopPropagation(), H.preventDefault(), v !== null) return;
      const j = Array.isArray(M.points) && M.points.length >= 4 ? M.points : M.x1 !== void 0 && M.y1 !== void 0 && M.x2 !== void 0 && M.y2 !== void 0 ? [Number(M.x1), Number(M.y1), Number(M.x2), Number(M.y2)] : void 0, L = {
        entity_id: _.entity_id,
        zone_type: M.type,
        index: A
      };
      j && (L.points = j), b(A);
      try {
        await m.callService("botslab_vacuum", "delete_no_go_zone", L), u?.(p("toast.zone_deleted"));
      } catch (B) {
        ge.error("Failed to delete no-go zone", B);
        const J = B instanceof Error ? B.message : String(B);
        u?.(p("toast.operation_failed", { error: J }));
      } finally {
        b(null);
      }
    },
    [v, m, _.entity_id, u, p]
  );
  return !o || !i || !l || !Array.isArray(n) || n.length === 0 ? null : /* @__PURE__ */ f.jsx("div", { className: "vacuum-map__saved-zones-layer", children: n.map((M, A) => {
    const H = TE(M);
    if (!H) return null;
    const j = H === "wall";
    let L = 0, B = 0, J = 0, V = 0;
    if (Array.isArray(M.points) && M.points.length >= 4)
      L = M.points[0], B = M.points[1], J = M.points[2], V = M.points[3];
    else if (Array.isArray(M.vertexs) && M.vertexs.length >= 2) {
      const ne = M.vertexs.map((Y) => Array.isArray(Y) ? Y[0] : 0), S = M.vertexs.map((Y) => Array.isArray(Y) ? Y[1] : 0);
      L = Math.min(...ne), B = Math.min(...S), J = Math.max(...ne), V = Math.max(...S);
    } else if (M.x1 !== void 0 && M.y1 !== void 0)
      L = Number(M.x1), B = Number(M.y1), J = Number(M.x2 ?? L), V = Number(M.y2 ?? B);
    else
      return null;
    if (j && Array.isArray(M.vertexs) && M.vertexs.length >= 2) {
      const ne = M.vertexs[0], S = M.vertexs[1];
      Array.isArray(ne) && Array.isArray(S) && (L = Number(ne[0]), B = Number(ne[1]), J = Number(S[0]), V = Number(S[1]));
    }
    const te = o.vacuumToMap({ x: L, y: B }), oe = o.vacuumToMap({ x: J, y: V });
    if (!Number.isFinite(te.x) || !Number.isFinite(te.y) || !Number.isFinite(oe.x) || !Number.isFinite(oe.y))
      return null;
    if (j) {
      const ne = Math.hypot(oe.x - te.x, oe.y - te.y);
      if (!Number.isFinite(ne) || ne <= 0)
        return null;
      const S = Math.atan2(oe.y - te.y, oe.x - te.x) * 180 / Math.PI;
      return /* @__PURE__ */ f.jsx(
        "div",
        {
          className: "vacuum-map__saved-zone vacuum-map__saved-zone--wall",
          style: {
            left: `${te.x / i * 100}%`,
            top: `${te.y / l * 100}%`,
            width: `${ne / i * 100}%`,
            transform: `rotate(${S}deg)`,
            // Used by the badge to cancel the line rotation so the text stays flat.
            "--wall-angle": `${S}deg`
          },
          children: s && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx(
              "span",
              {
                className: "vacuum-map__saved-zone-badge",
                style: { transform: `translateX(-50%) rotate(calc(-1 * var(--wall-angle, 0deg))) scale(${w})` },
                children: p("vacuum_map.virtual_wall")
              }
            ),
            /* @__PURE__ */ f.jsx(
              "button",
              {
                type: "button",
                className: "vacuum-map__saved-zone-delete",
                style: { transform: `translate(-50%, -50%) scale(${w})` },
                disabled: v === A,
                onPointerDown: (Y) => Y.stopPropagation(),
                onClick: (Y) => C(M, A, Y),
                title: p("vacuum_map.delete_zone"),
                "aria-label": p("vacuum_map.delete_zone"),
                children: /* @__PURE__ */ f.jsx(Ko, { size: 12, strokeWidth: 2.5 })
              }
            )
          ] })
        },
        `saved-wall-${A}-${L}-${B}`
      );
    }
    const me = Math.min(te.x, oe.x), ie = Math.max(te.x, oe.x), P = Math.min(te.y, oe.y), ee = Math.max(te.y, oe.y), F = me / i * 100, W = P / l * 100, T = (ie - me) / i * 100, X = (ee - P) / l * 100, K = H === "nomop", se = p(K ? "vacuum_map.no_mop" : "vacuum_map.no_go");
    return /* @__PURE__ */ f.jsx(
      "div",
      {
        className: `vacuum-map__saved-zone ${K ? "vacuum-map__saved-zone--nomop" : "vacuum-map__saved-zone--nogo"}`,
        style: {
          left: `${F}%`,
          top: `${W}%`,
          width: `${Math.max(T, 2)}%`,
          height: `${Math.max(X, 2)}%`
        },
        children: s && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            "span",
            {
              className: "vacuum-map__saved-zone-badge",
              style: { transform: `scale(${w})`, transformOrigin: "top left" },
              children: se
            }
          ),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "vacuum-map__saved-zone-delete",
              style: { transform: `scale(${w})`, transformOrigin: "top right" },
              disabled: v === A,
              onPointerDown: (ne) => ne.stopPropagation(),
              onClick: (ne) => C(M, A, ne),
              title: p("vacuum_map.delete_zone"),
              "aria-label": p("vacuum_map.delete_zone"),
              children: /* @__PURE__ */ f.jsx(Ko, { size: 12, strokeWidth: 2.5 })
            }
          )
        ] })
      },
      `saved-nogo-${A}-${F}-${W}`
    );
  }) });
}
function $g(n) {
  const o = ik(n.offsetWidth, n.offsetHeight, n.naturalWidth, n.naturalHeight);
  return o && { ...o, left: n.offsetLeft + o.left, top: n.offsetTop + o.top };
}
function Mz({
  showViewToggle: n,
  showZoomControls: o,
  viewMode: i,
  onViewToggle: l,
  isMapLocked: s,
  onToggleLock: u,
  onResetTransformReady: m
}) {
  const { zoomIn: _, zoomOut: p, resetTransform: g } = fz();
  return N.useEffect(() => {
    m(g);
  }, [g, m]), /* @__PURE__ */ f.jsx(
    vz,
    {
      showViewToggle: n,
      showZoomControls: o,
      viewMode: i,
      onViewToggle: l,
      onZoomIn: () => _(),
      onZoomOut: () => p(),
      onZoomReset: () => g(),
      isMapLocked: s,
      onToggleLock: u
    }
  );
}
function Oz({
  mapEntityId: n,
  geometry: o,
  selectedMode: i,
  areaSelectionMode: l,
  selectedRooms: s,
  onRoomToggle: u,
  zone: m,
  onZoneChange: _,
  onImageDimensionsChange: p,
  onImageError: g,
  defaultRoomView: v = "map",
  onZoneDeleted: b,
  isFloorSwitching: x = !1,
  cleanInOrder: k = !0
}) {
  const { t: w } = Ze(), C = ht(), M = os(), { phase: A } = $n(), H = Pt(), j = !nh(A, H.state), L = C.states[n], B = L?.attributes?.entity_picture, J = typeof B == "string" ? B : void 0, V = N.useRef(null), te = N.useRef(null), [oe, me] = N.useState({ width: 0, height: 0 }), [ie, P] = N.useState(null), ee = N.useCallback((Ve) => {
    if (!Ve) return;
    const yt = new ResizeObserver(() => P($g(Ve)));
    return yt.observe(Ve), Ve.parentElement && yt.observe(Ve.parentElement), () => yt.disconnect();
  }, []), [F, W] = N.useState(v), T = Kl(Gl.MAP_LOCKED, M.entity), [X, K] = N.useState(() => {
    try {
      const Ve = localStorage.getItem(T);
      return Ve === null ? !0 : Ve === "true";
    } catch {
      return !0;
    }
  }), se = N.useCallback((Ve) => {
    te.current = Ve;
  }, []), ne = N.useCallback(() => {
    const Ve = !X;
    Ve && te.current && te.current(), K(Ve);
    try {
      localStorage.setItem(T, String(Ve));
    } catch {
    }
  }, [X, T]), S = i === "room" ? F : v, { rooms: Y, transform: Q } = o, ae = L?.attributes?.vacuum_position, le = L?.attributes?.charger_position, ye = A === "cleaning", ke = M.map_overlays ?? [], Ee = oe.width > 0 && oe.height > 0, Ce = ke.includes("vacuum") && ae && Ee && Q, ut = ke.includes("charger") && le && Ee && Q, re = ke.includes("room_labels") && Ee && Q, ue = s.size > 0 && (i === "room" || H.attributes.segment_cleaning === !0) && Ee && Q, fe = !!(re || ue), be = N.useCallback(
    (Ve) => {
      const yt = Ve.currentTarget;
      !J || !yt.naturalWidth || !yt.naturalHeight || (me({ width: yt.naturalWidth, height: yt.naturalHeight }), P($g(yt)), p?.(yt.naturalWidth, yt.naturalHeight, J));
    },
    [J, p]
  ), ze = N.useCallback(() => {
    J && g?.(J);
  }, [J, g]), rt = !X && i !== "zone", fn = `vacuum-map${X ? " vacuum-map--locked" : ""}`;
  return /* @__PURE__ */ f.jsxs("div", { className: fn, ref: V, children: [
    L && J ? /* @__PURE__ */ f.jsxs(
      lz,
      {
        initialScale: 1,
        minScale: 0.5,
        maxScale: 4,
        centerOnInit: !0,
        centerZoomedOut: !1,
        limitToBounds: !1,
        wheel: {
          step: 0.05,
          disabled: X
        },
        pinch: {
          step: 0.5,
          disabled: X
        },
        panning: {
          disabled: !rt,
          velocityDisabled: !0
        },
        doubleClick: { disabled: !0 },
        children: [
          /* @__PURE__ */ f.jsx(
            Mz,
            {
              showViewToggle: i === "room",
              showZoomControls: i !== "room" || S === "map",
              viewMode: S,
              onViewToggle: () => W((Ve) => Ve === "map" ? "list" : "map"),
              isMapLocked: X,
              onToggleLock: ne,
              onResetTransformReady: se
            }
          ),
          /* @__PURE__ */ f.jsx(
            uz,
            {
              wrapperStyle: {
                width: "100%",
                height: "100%"
              },
              contentStyle: {
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              children: /* @__PURE__ */ f.jsxs("div", { className: "vacuum-map__content", children: [
                /* @__PURE__ */ f.jsx(
                  "img",
                  {
                    ref: ee,
                    src: C.hassUrl(J),
                    alt: "Vacuum Map",
                    className: `vacuum-map__image ${x ? "vacuum-map__image--switching" : ""}`,
                    onLoad: be,
                    onError: ze,
                    draggable: !1
                  }
                ),
                ie && /* @__PURE__ */ f.jsxs("div", { className: "vacuum-map__picture-frame", style: ie, children: [
                  ut && /* @__PURE__ */ f.jsx(
                    Ez,
                    {
                      position: le,
                      transform: Q,
                      imageWidth: oe.width,
                      imageHeight: oe.height
                    }
                  ),
                  Ce && /* @__PURE__ */ f.jsx(
                    Sz,
                    {
                      position: ae,
                      transform: Q,
                      imageWidth: oe.width,
                      imageHeight: oe.height,
                      isCleaning: ye
                    }
                  ),
                  fe && Q && /* @__PURE__ */ f.jsx(
                    Az,
                    {
                      rooms: Y,
                      transform: Q,
                      imageWidth: oe.width,
                      imageHeight: oe.height,
                      scale: M.room_label_scale,
                      selectedRooms: s,
                      cleanInOrder: k,
                      onlySelected: !re
                    }
                  ),
                  i === "room" && S === "map" && (j || s.size > 0) && oe.width > 0 && oe.height > 0 && Q && /* @__PURE__ */ f.jsx(
                    hz,
                    {
                      rooms: Y,
                      selectedRooms: s,
                      onRoomToggle: u,
                      transform: Q,
                      imageWidth: oe.width,
                      imageHeight: oe.height
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    Cz,
                    {
                      noGoZones: L?.attributes?.no_go_zones || H?.attributes?.no_go_zones || [],
                      transform: Q,
                      imageWidth: oe.width,
                      imageHeight: oe.height,
                      editable: i === "zone" && (l === "no_go" || l === "no_mop"),
                      onZoneDeleted: b
                    }
                  ),
                  i === "zone" && /* @__PURE__ */ f.jsx(
                    xz,
                    {
                      zones: m,
                      onZonesChange: _,
                      clearZoneLabel: w("vacuum_map.clear_zone"),
                      mode: l,
                      transform: Q,
                      imageWidth: oe.width,
                      imageHeight: oe.height
                    }
                  )
                ] })
              ] })
            }
          )
        ]
      }
    ) : /* @__PURE__ */ f.jsxs("div", { className: "vacuum-map__placeholder", children: [
      /* @__PURE__ */ f.jsx(Pi, { size: 32, className: "vacuum-map__placeholder-icon" }),
      /* @__PURE__ */ f.jsx("p", { className: "vacuum-map__placeholder-title", children: w("vacuum_map.no_map") }),
      n && /* @__PURE__ */ f.jsx("small", { children: w("vacuum_map.looking_for", { entity: n }) })
    ] }),
    x && L && J && /* @__PURE__ */ f.jsxs("div", { className: "vacuum-map__switching", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ f.jsx(Fu, { size: 16, className: "vacuum-map__switching-spinner" }),
      /* @__PURE__ */ f.jsx("span", { children: w("vacuum_map.switching_floor") })
    ] }),
    i === "room" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      S === "map" && j && /* @__PURE__ */ f.jsx("div", { className: "vacuum-map__overlay", children: w("vacuum_map.room_overlay") }),
      S === "list" && j && /* @__PURE__ */ f.jsx(
        yz,
        {
          rooms: Y,
          selectedRooms: s,
          onRoomToggle: u,
          cleanInOrder: k
        }
      )
    ] }),
    i === "zone" && /* @__PURE__ */ f.jsxs("div", { className: "vacuum-map__zone-bar", children: [
      /* @__PURE__ */ f.jsx("span", { className: "vacuum-map__zone-bar-hint", children: l === "no_go" ? m.length > 0 ? w("vacuum_map.nogo_overlay_resize") : w("vacuum_map.nogo_overlay_create") : l === "no_mop" ? m.length > 0 ? w("vacuum_map.nomop_overlay_resize") : w("vacuum_map.nomop_overlay_create") : m.length > 0 ? w("vacuum_map.zone_overlay_resize") : w("vacuum_map.zone_overlay_create") }),
      m.length > 0 && j && /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: "vacuum-map__zone-bar-clear",
          onClick: () => _([]),
          title: w("vacuum_map.clear_all_zones"),
          children: [
            /* @__PURE__ */ f.jsx(Xl, { size: 13 }),
            /* @__PURE__ */ f.jsx("span", { children: w("vacuum_map.clear_all_zones") })
          ]
        }
      )
    ] })
  ] });
}
function jz({ selectedMode: n, areaSelectionMode: o = "zone", onModeChange: i, onAreaSelectionModeChange: l }) {
  const { t: s } = Ze(), { phase: u } = $n(), [m, _] = N.useState(!1), p = N.useRef(null), g = u === "cleaning" || u === "paused", v = [
    { value: "room", label: s("modes.room") },
    { value: "all", label: s("modes.all") }
  ];
  N.useEffect(() => {
    if (!m) return;
    const k = (C) => {
      (!p.current || !C.composedPath().includes(p.current)) && _(!1);
    }, w = (C) => {
      C.key === "Escape" && _(!1);
    };
    return document.addEventListener("mousedown", k), document.addEventListener("keydown", w), () => {
      document.removeEventListener("mousedown", k), document.removeEventListener("keydown", w);
    };
  }, [m]);
  const b = (k) => {
    l && k !== o && l(k), n !== "zone" && i("zone"), _(!1);
  }, x = (k) => s(k === "no_go" ? "modes.no_go" : k === "no_mop" ? "modes.no_mop" : "modes.zone");
  return /* @__PURE__ */ f.jsxs("div", { className: `mode-tabs ${g ? "mode-tabs--disabled" : ""}`, children: [
    v.map((k) => /* @__PURE__ */ f.jsx(
      "button",
      {
        onClick: () => i(k.value),
        className: `mode-tabs__button ${n === k.value ? "mode-tabs__button--active" : ""}`,
        disabled: g,
        children: k.label
      },
      k.value
    )),
    /* @__PURE__ */ f.jsxs("div", { className: "mode-tabs__area-select", ref: p, children: [
      /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          onClick: () => _((k) => !k),
          className: `mode-tabs__button ${n === "zone" ? "mode-tabs__button--active" : ""}`,
          disabled: g,
          "aria-haspopup": "menu",
          "aria-expanded": m,
          children: [
            x(o),
            /* @__PURE__ */ f.jsx(sd, { className: `mode-tabs__chevron ${m ? "mode-tabs__chevron--open" : ""}` })
          ]
        }
      ),
      m && /* @__PURE__ */ f.jsx("div", { className: "mode-tabs__menu", role: "menu", children: ["zone", "no_go", "no_mop"].map((k) => /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          role: "menuitemradio",
          "aria-checked": o === k,
          className: `mode-tabs__menu-item ${o === k ? "mode-tabs__menu-item--active" : ""}`,
          onClick: () => b(k),
          children: x(k)
        },
        k
      )) })
    ] })
  ] });
}
const Rz = {
  start_auto_empty: Xl,
  self_clean: E0,
  manual_drying: O1
}, Dz = [
  { key: "clean_water_tank_status", labelKey: "dock_popup.clean_water_tank", warnWhenLow: !0 },
  { key: "dirty_water_tank_status", labelKey: "dock_popup.used_water_tank", warnWhenLow: !1 },
  { key: "dust_bag_status", labelKey: "dock_popup.dust_bag", warnWhenLow: !1 },
  { key: "detergent_status", labelKey: "dock_popup.detergent", warnWhenLow: !1 }
];
function Lz({ opened: n, onClose: o }) {
  const i = ht(), { get: l } = It(), { t: s } = Ze(), u = xE.flatMap((_) => {
    const p = l("button", _.key);
    return p ? [{ ..._, entityId: p, state: dn(i, p) }] : [];
  }), m = (_) => {
    i.callService("button", "press", { entity_id: _ }), o();
  };
  return /* @__PURE__ */ f.jsx(nr, { opened: n, onClose: o, className: "dock-popup-modal", children: /* @__PURE__ */ f.jsxs("section", { className: "dock-popup", children: [
    /* @__PURE__ */ f.jsx("h2", { className: "dock-popup__title", children: s("dock_popup.information") }),
    /* @__PURE__ */ f.jsx("div", { className: "dock-popup__status-grid", children: Dz.map((_) => {
      const p = l("sensor", _.key), g = dn(i, p).state, v = SE(g, _.warnWhenLow);
      return /* @__PURE__ */ f.jsxs("div", { className: "dock-popup__status", children: [
        /* @__PURE__ */ f.jsx("span", { className: `dock-popup__status-dot dock-popup__status-dot--${v}` }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("span", { className: "dock-popup__status-label", children: s(_.labelKey) }),
          /* @__PURE__ */ f.jsx("span", { className: `dock-popup__status-value dock-popup__status-value--${v}`, children: g })
        ] })
      ] }, _.key);
    }) }),
    u.length > 0 && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("div", { className: "dock-popup__divider" }),
      /* @__PURE__ */ f.jsx("h2", { className: "dock-popup__title", children: s("dock_popup.tasks") }),
      /* @__PURE__ */ f.jsx("div", { className: "dock-popup__tasks", children: u.map((_) => {
        const p = Rz[_.key];
        return /* @__PURE__ */ f.jsxs(
          "button",
          {
            className: "dock-popup__task",
            disabled: _.state.unavailable,
            onClick: () => m(_.entityId),
            children: [
              /* @__PURE__ */ f.jsx(p, { className: "dock-popup__task-icon", "aria-hidden": "true" }),
              /* @__PURE__ */ f.jsx("span", { children: s(_.labelKey) })
            ]
          },
          _.key
        );
      }) })
    ] })
  ] }) });
}
function Uz({ onClick: n, text: o, disabled: i = !1 }) {
  return /* @__PURE__ */ f.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__clean ${i ? "action-buttons__clean--disabled" : ""}`,
      disabled: i,
      children: [
        /* @__PURE__ */ f.jsx("span", { className: "action-buttons__icon", children: J1 }),
        /* @__PURE__ */ f.jsx("span", { children: o })
      ]
    }
  );
}
function Yz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Ze();
  return /* @__PURE__ */ f.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__pause ${o ? "action-buttons__pause--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ f.jsx("span", { className: "action-buttons__icon", children: ex }),
        /* @__PURE__ */ f.jsx("span", { children: i("actions.pause") })
      ]
    }
  );
}
function Hz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Ze();
  return /* @__PURE__ */ f.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__resume ${o ? "action-buttons__resume--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ f.jsx("span", { className: "action-buttons__icon", children: tx }),
        /* @__PURE__ */ f.jsx("span", { children: i("actions.resume") })
      ]
    }
  );
}
function Pg({ onClick: n, action: o, disabled: i = !1 }) {
  const { t: l } = Ze(), s = l(o === "stop_and_dock" ? "actions.stop_and_dock" : "actions.stop");
  return /* @__PURE__ */ f.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__stop ${i ? "action-buttons__stop--disabled" : ""}`,
      disabled: i,
      children: [
        /* @__PURE__ */ f.jsx("span", { className: "action-buttons__icon", children: nx }),
        /* @__PURE__ */ f.jsx("span", { children: s })
      ]
    }
  );
}
function Zz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Ze();
  return /* @__PURE__ */ f.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__dock ${o ? "action-buttons__dock--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ f.jsx("span", { className: "action-buttons__icon", children: ax }),
        /* @__PURE__ */ f.jsx("span", { children: i("actions.dock") })
      ]
    }
  );
}
function Bz({
  selectedMode: n,
  areaSelectionMode: o,
  selectedRoomsCount: i,
  selectedZonesCount: l = 0,
  onClean: s,
  onPause: u,
  onResume: m,
  onStop: _,
  onDock: p
}) {
  const { t: g, getRoomCountTranslation: v } = Ze(), { getStopAction: b } = DE(), x = Pt(), { phase: k, controls: w } = $n(), [C, M] = N.useState(!1), A = b();
  kE(k, x.state);
  const H = () => {
    switch (n) {
      case "room":
        return v(i);
      case "all":
        return g("actions.clean_all");
      case "zone":
        return o === "no_go" ? l > 1 ? g("actions.save_no_go_plural", { count: String(l) }) : g("actions.save_no_go") : o === "no_mop" ? l > 1 ? g("actions.save_no_mop_plural", { count: String(l) }) : g("actions.save_no_mop") : l === 0 ? g("actions.select_zone") : l === 1 ? g("actions.clean_zones", { count: "1" }) : g("actions.clean_zones_plural", { count: String(l) });
      default:
        return g("actions.clean");
    }
  }, j = () => _(A), L = n !== "zone" || l > 0, B = () => {
    p();
  };
  return k === "cleaning" ? /* @__PURE__ */ f.jsxs("div", { className: "action-buttons", children: [
    /* @__PURE__ */ f.jsx(Yz, { onClick: u, disabled: !w.canPause }),
    /* @__PURE__ */ f.jsx(Pg, { onClick: j, action: A, disabled: !w.canStop })
  ] }) : k === "paused" ? /* @__PURE__ */ f.jsxs("div", { className: "action-buttons", children: [
    /* @__PURE__ */ f.jsx(Hz, { onClick: m, disabled: !w.canResume }),
    /* @__PURE__ */ f.jsx(Pg, { onClick: j, action: A, disabled: !w.canStop })
  ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: "action-buttons", children: [
      /* @__PURE__ */ f.jsx(
        Uz,
        {
          onClick: s,
          text: H(),
          disabled: !w.canStartCleaning || !L
        }
      ),
      /* @__PURE__ */ f.jsx(Zz, { onClick: B, disabled: !w.canDock && !0 })
    ] }),
    /* @__PURE__ */ f.jsx(Lz, { opened: C, onClose: () => M(!1) })
  ] });
}
function Gz({
  cleaningMode: n,
  cleaningModeList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: u = !1,
  customizeSelected: m = !1,
  hideCustomize: _ = !1
}) {
  const p = _ ? o.filter((g) => g !== Qp) : o;
  return /* @__PURE__ */ f.jsx("div", { className: `cleaning-mode-modal__power-grid ${u ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: p.map((g) => {
    const v = g === Qp ? m : g === n && !m;
    return /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__mode-option", children: [
      /* @__PURE__ */ f.jsx(
        Wa,
        {
          size: "small",
          selected: v,
          onClick: () => {
            u || i(l, g);
          },
          icon: dh(g)
        }
      ),
      /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__mode-option-label", children: ch(g, s) })
    ] }, g);
  }) });
}
function Kz({
  suctionLevel: n,
  suctionLevelList: o,
  attributeList: i,
  fanSpeedList: l,
  fanSpeed: s,
  cleaning: u,
  maxSuctionPower: m,
  onSelectSuctionLevel: _,
  onToggleMaxPower: p,
  suctionLevelEntityId: g,
  maxSuctionPowerEntityId: v,
  maxPlusDescription: b,
  t: x,
  suctionLevelDisabled: k = !1,
  maxPowerDisabled: w = !1,
  hideMaxPower: C = !1
}) {
  const [M, A] = N.useState([]), H = uk({
    cleaning: u,
    selectOptions: o,
    attributeList: i,
    rememberedOptions: M,
    fanSpeedList: l,
    fanSpeed: s,
    suctionLevel: n,
    maxSuctionPower: !C && m
  });
  lh(M, H.rememberedOptions) || A(H.rememberedOptions);
  const j = !H.clicksEnabled || k || !H.sendFanSpeed && !C && m;
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(
      "div",
      {
        className: `cleaning-mode-modal__power-grid ${j ? "cleaning-mode-modal__power-grid--disabled" : ""}`,
        children: H.options.map((L) => /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
          /* @__PURE__ */ f.jsx(
            Wa,
            {
              size: "small",
              selected: L === H.highlight,
              onClick: () => !j && _(g, L),
              icon: mh(L),
              disabled: j
            }
          ),
          /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__power-label", children: uh(L, x) })
        ] }, L))
      }
    ),
    !C && /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__max-plus", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__max-plus-header", children: [
        /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__max-plus-title", children: "Max+" }),
        /* @__PURE__ */ f.jsx(
          Wh,
          {
            checked: m,
            disabled: w,
            onChange: (L) => p(v, L)
          }
        )
      ] }),
      /* @__PURE__ */ f.jsx("p", { className: "cleaning-mode-modal__max-plus-description", children: b })
    ] })
  ] });
}
function Vz({
  wetnessLevel: n,
  mopPadHumidity: o,
  onChangeWetness: i,
  entityId: l,
  slightlyDryLabel: s,
  moistLabel: u,
  wetLabel: m,
  disabled: _ = !1
}) {
  const [p, g] = N.useState(null), v = p ?? n, b = kd(), { MIN: x, MAX: k } = Ex.WETNESS, w = (v - x) / (k - x) * 100, C = 20, M = `calc(${w}% + ${C / 2 - w * C / 100}px)`, A = (B) => {
    _ || g(parseInt(B.target.value, 10));
  }, H = () => {
    !_ && p !== null && p !== n && i(l, p), g(null);
  }, j = b ? "to left" : "to right", L = [
    { humidity: "slightly_dry", text: s },
    { humidity: "moist", text: u },
    { humidity: "wet", text: m }
  ];
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(
      "div",
      {
        className: `cleaning-mode-modal__slider-container ${_ ? "cleaning-mode-modal__slider-container--disabled" : ""}`,
        children: /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
          /* @__PURE__ */ f.jsx(
            "input",
            {
              type: "range",
              min: x,
              max: k,
              value: v,
              onChange: A,
              onMouseUp: H,
              onTouchEnd: H,
              onBlur: H,
              disabled: _,
              className: "cleaning-mode-modal__slider",
              style: {
                background: `linear-gradient(${j}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${w}%, var(--accent-bg-secondary-hover) ${w}%, var(--accent-bg-secondary-hover) 100%)`
              }
            }
          ),
          /* @__PURE__ */ f.jsx(
            "div",
            {
              className: "cleaning-mode-modal__slider-tooltip",
              style: b ? { right: M } : { left: M },
              children: v
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ f.jsx("div", { className: "cleaning-mode-modal__slider-labels", children: L.map(({ humidity: B, text: J }) => /* @__PURE__ */ f.jsx(
      "span",
      {
        className: `cleaning-mode-modal__slider-label cleaning-mode-modal__slider-label--${Nt(o) === B ? "active" : "inactive"}`,
        children: J
      },
      B
    )) })
  ] });
}
function qz({
  waterVolume: n,
  waterVolumeList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: u = !1
}) {
  return /* @__PURE__ */ f.jsx("div", { className: `cleaning-mode-modal__power-grid ${u ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
    /* @__PURE__ */ f.jsx(
      Wa,
      {
        size: "small",
        selected: m === n,
        onClick: () => !u && i(l, m),
        icon: fh(m),
        disabled: u
      }
    ),
    /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__power-label", children: pk(m, s) })
  ] }, m)) });
}
function Xz({
  mopPadHumidity: n,
  mopPadHumidityList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: u = !1
}) {
  return /* @__PURE__ */ f.jsx("div", { className: `cleaning-mode-modal__power-grid ${u ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
    /* @__PURE__ */ f.jsx(
      Wa,
      {
        size: "small",
        selected: m === n,
        onClick: () => !u && i(l, m),
        icon: gk(m),
        disabled: u
      }
    ),
    /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__power-label", children: hk(m, s) })
  ] }, m)) });
}
function $z(n, o) {
  if (!o) return qn(n);
  const i = `mop_washing_frequency.${Nt(n)}`, l = o(i);
  return l === i ? qn(n) : l;
}
function Pz({
  selfCleanFrequency: n,
  selfCleanFrequencyList: o,
  selfCleanArea: i,
  selfCleanAreaMin: l,
  selfCleanAreaMax: s,
  selfCleanTime: u,
  selfCleanTimeMin: m,
  selfCleanTimeMax: _,
  onSelectFrequency: p,
  onChangeArea: g,
  onChangeTime: v,
  frequencyEntityId: b,
  areaEntityId: x,
  timeEntityId: k,
  t: w,
  frequencyDisabled: C = !1,
  areaDisabled: M = !1,
  timeDisabled: A = !1
}) {
  const [H, j] = N.useState(null), [L, B] = N.useState(null), J = H ?? i, V = L ?? u, te = xd(), oe = kd(), me = Nt(n), ie = me === "by_area", P = me === "by_time", ee = ie || P, F = ie ? J : V, W = ie ? l : m, T = ie ? s : _, X = (F - W) / (T - W) * 100, K = 20, se = `calc(${X}% + ${K / 2 - X * K / 100}px)`, ne = w ? w("units.minutes_short") : "m", S = oe ? "to left" : "to right", Y = ie ? M : A, Q = (le) => {
    if (Y) return;
    const ye = parseInt(le.target.value, 10);
    ie ? j(ye) : B(ye);
  }, ae = () => {
    Y || (ie ? (H !== null && H !== i && g(x, H), j(null)) : P && (L !== null && L !== u && v(k, L), B(null)));
  };
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(
      "div",
      {
        className: `cleaning-mode-modal__horizontal-scroll ${C ? "cleaning-mode-modal__horizontal-scroll--disabled" : ""}`,
        children: o.map((le) => /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__mode-option", children: [
          /* @__PURE__ */ f.jsx(
            Wa,
            {
              size: "small",
              selected: le === n,
              onClick: () => !C && p(b, le),
              icon: _k(le),
              disabled: C
            }
          ),
          /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__mode-option-label", children: $z(le, w) })
        ] }, le))
      }
    ),
    ee && /* @__PURE__ */ f.jsx(
      "div",
      {
        className: `cleaning-mode-modal__slider-container ${Y ? "cleaning-mode-modal__slider-container--disabled" : ""}`,
        style: { marginTop: "1rem" },
        children: /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
          /* @__PURE__ */ f.jsx(
            "input",
            {
              type: "range",
              min: W,
              max: T,
              value: F,
              onChange: Q,
              onMouseUp: ae,
              onTouchEnd: ae,
              onBlur: ae,
              disabled: Y,
              className: "cleaning-mode-modal__slider",
              style: {
                background: `linear-gradient(${S}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${X}%, var(--accent-bg-secondary-hover) ${X}%, var(--accent-bg-secondary-hover) 100%)`
              }
            }
          ),
          /* @__PURE__ */ f.jsx(
            "div",
            {
              className: "cleaning-mode-modal__slider-tooltip",
              style: oe ? { right: se } : { left: se },
              children: ie ? `${J}${te}` : `${V}${ne}`
            }
          )
        ] })
      }
    )
  ] });
}
function Iz(n, o) {
  const i = `cleaning_routes.${Nt(n)}`, l = o(i);
  return l === i ? qn(n) : l;
}
function Fz({
  cleaningRoute: n,
  cleaningRouteList: o,
  onSelect: i,
  entityId: l,
  disabled: s = !1
}) {
  const { t: u } = Ze();
  return /* @__PURE__ */ f.jsx("div", { className: `cleaning-mode-modal__route-grid ${s ? "cleaning-mode-modal__route-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__route-option", children: [
    /* @__PURE__ */ f.jsx(
      Wa,
      {
        size: "small",
        selected: m === n,
        onClick: () => !s && i(l, m),
        icon: fk(m),
        disabled: s
      }
    ),
    /* @__PURE__ */ f.jsx("span", { className: "cleaning-mode-modal__route-label", children: Iz(m, u) })
  ] }, m)) });
}
function Qz({
  cleaningMode: n,
  cleaningModeList: o,
  suctionLevel: i,
  suctionLevelList: l,
  wetnessLevel: s,
  mopPadHumidity: u,
  mopPadHumidityList: m,
  waterVolume: _,
  waterVolumeList: p,
  cleaningRoute: g,
  cleaningRouteList: v,
  maxSuctionPower: b,
  selfCleanArea: x,
  selfCleanFrequency: k,
  selfCleanFrequencyList: w,
  selfCleanAreaMin: C,
  selfCleanAreaMax: M,
  selfCleanTime: A,
  selfCleanTimeMin: H,
  selfCleanTimeMax: j,
  onCleaningModeSelect: L,
  showOnlyCleaningModeSelector: B = !1
}) {
  const J = ht(), V = Pt(), { controls: te, phase: oe, isCustomizedCleaning: me } = $n(), { setSelectOption: ie, setSwitch: P, setNumber: ee, setFanSpeed: F } = Nx(J), W = Sd(), { t: T } = Ze(), X = !!W.wetnessLevel, K = !!W.mopPadHumidity, se = !!W.waterVolume && !X && !K, ne = !!W.selfCleanFrequency, S = !!W.cleaningRoute, Y = dn(J, W.cleaningMode), Q = oe === "cleaning" || oe === "paused", ae = wn(V.attributes.suction_level_list), le = wn(V.attributes.fan_speed_list), ye = typeof V.attributes.fan_speed == "string" ? V.attributes.fan_speed : "", ke = Dl(p, wn(V.attributes.water_volume_list)), Ee = Dl(
    m,
    wn(V.attributes.mop_pad_humidity_list)
  ), Ce = Dl(
    v,
    wn(V.attributes.cleaning_route_list)
  ), ut = Dl(
    w,
    wn(V.attributes.self_clean_frequency_list)
  ), re = L ?? ie, ue = N.useCallback(
    (ze, rt) => {
      Q && !me ? F(V.entity_id, rt) : !Q && W.suctionLevel && ie(W.suctionLevel, rt);
    },
    [Q, me, F, ie, V.entity_id, W.suctionLevel]
  ), fe = Q || !B && Y.unavailable, be = Nt(n) === "sweeping";
  return /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__content", children: [
    /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
      /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.cleaning_mode_title") }),
      W.cleaningMode && /* @__PURE__ */ f.jsx(
        Gz,
        {
          cleaningMode: n,
          cleaningModeList: o,
          onSelect: re,
          entityId: W.cleaningMode,
          t: T,
          customizeSelected: B,
          hideCustomize: Q,
          disabled: fe
        }
      )
    ] }),
    !B && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      W.suctionLevel && /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.suction_power_title") }),
        /* @__PURE__ */ f.jsx(
          Kz,
          {
            suctionLevel: i,
            suctionLevelList: l,
            attributeList: ae,
            fanSpeedList: le,
            fanSpeed: ye,
            cleaning: Q,
            maxSuctionPower: b,
            onSelectSuctionLevel: ue,
            onToggleMaxPower: P,
            suctionLevelEntityId: W.suctionLevel,
            maxSuctionPowerEntityId: W.maxSuctionPower ?? W.suctionLevel,
            maxPlusDescription: T("custom_mode.max_plus_description"),
            t: T,
            suctionLevelDisabled: !te.canChangeSuctionPower,
            maxPowerDisabled: !te.canToggleMaxPower,
            hideMaxPower: !W.maxSuctionPower
          }
        )
      ] }),
      se && W.waterVolume && !be && ke.options.length > 0 && /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.water_volume_title") }),
        /* @__PURE__ */ f.jsx(
          qz,
          {
            waterVolume: _,
            waterVolumeList: ke.options,
            onSelect: ie,
            entityId: W.waterVolume,
            t: T,
            disabled: !ke.clicksEnabled || !te.canChangeWetness
          }
        )
      ] }),
      X && W.wetnessLevel && !be && /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.wetness_title") }),
        /* @__PURE__ */ f.jsx(
          Vz,
          {
            wetnessLevel: s,
            mopPadHumidity: u,
            onChangeWetness: ee,
            entityId: W.wetnessLevel,
            slightlyDryLabel: T("custom_mode.slightly_dry"),
            moistLabel: T("custom_mode.moist"),
            wetLabel: T("custom_mode.wet"),
            disabled: !te.canChangeWetness
          }
        )
      ] }),
      K && W.mopPadHumidity && !be && Ee.options.length > 0 && /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.mop_pad_humidity_title") }),
        /* @__PURE__ */ f.jsx(
          Xz,
          {
            mopPadHumidity: u,
            mopPadHumidityList: Ee.options,
            onSelect: ie,
            entityId: W.mopPadHumidity,
            t: T,
            disabled: !Ee.clicksEnabled || !te.canChangeWetness
          }
        )
      ] }),
      ne && W.selfCleanFrequency && W.selfCleanArea && W.selfCleanTime && ut.options.length > 0 && /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.mop_washing_frequency_title") }),
        /* @__PURE__ */ f.jsx(
          Pz,
          {
            selfCleanFrequency: k,
            selfCleanFrequencyList: ut.options,
            selfCleanArea: x,
            selfCleanAreaMin: C,
            selfCleanAreaMax: M,
            selfCleanTime: A,
            selfCleanTimeMin: H,
            selfCleanTimeMax: j,
            onSelectFrequency: ie,
            onChangeArea: ee,
            onChangeTime: ee,
            frequencyEntityId: W.selfCleanFrequency,
            areaEntityId: W.selfCleanArea,
            timeEntityId: W.selfCleanTime,
            t: T,
            frequencyDisabled: !ut.clicksEnabled || !te.canChangeMopFrequency,
            areaDisabled: !1,
            timeDisabled: !1
          }
        )
      ] }),
      S && W.cleaningRoute && Ce.options.length > 0 && /* @__PURE__ */ f.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ f.jsx("div", { className: "cleaning-mode-modal__section-header", children: /* @__PURE__ */ f.jsx("h3", { className: "cleaning-mode-modal__section-title", children: T("custom_mode.route_title") }) }),
        /* @__PURE__ */ f.jsx(
          Fz,
          {
            cleaningRoute: g,
            cleaningRouteList: Ce.options,
            onSelect: ie,
            entityId: W.cleaningRoute,
            disabled: !Ce.clicksEnabled || !te.canChangeRoute
          }
        )
      ] })
    ] })
  ] });
}
const Wz = {
  quiet: "Q",
  silent: "Q",
  standard: "S",
  medium: "M",
  strong: "P",
  powerful: "P",
  turbo: "P",
  max: "M"
};
function Jz(n) {
  return n ? Wz[Nt(n)] ?? n.charAt(0).toUpperCase() : "-";
}
function eN(n) {
  return n === null || !Number.isFinite(n) ? "-" : n <= 1 ? "L" : n === 2 ? "M" : "H";
}
function tN({
  value: n,
  min: o,
  max: i,
  onChange: l,
  slightlyDryLabel: s,
  moistLabel: u,
  wetLabel: m,
  disabled: _ = !1
}) {
  const [p, g] = N.useState(null), v = p ?? n, b = kd(), x = (v - o) / (i - o) * 100, k = 20, w = `calc(${x}% + ${k / 2 - x * k / 100}px)`, C = (j) => {
    _ || g(parseInt(j.target.value, 10));
  }, M = () => {
    !_ && p !== null && p !== n && l(p), g(null);
  }, A = b ? "to left" : "to right", H = [
    { key: 1, text: s },
    { key: 2, text: u },
    { key: 3, text: m }
  ];
  return /* @__PURE__ */ f.jsxs("div", { className: `customize-mode__wetness-slider ${_ ? "customize-mode__wetness-slider--disabled" : ""}`, children: [
    /* @__PURE__ */ f.jsx("div", { className: "cleaning-mode-modal__slider-container", children: /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          type: "range",
          min: o,
          max: i,
          step: 1,
          value: v,
          onChange: C,
          onMouseUp: M,
          onTouchEnd: M,
          onBlur: M,
          disabled: _,
          className: "cleaning-mode-modal__slider",
          style: {
            background: `linear-gradient(${A}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${x}%, var(--accent-bg-secondary-hover) ${x}%, var(--accent-bg-secondary-hover) 100%)`
          }
        }
      ),
      /* @__PURE__ */ f.jsx(
        "div",
        {
          className: "cleaning-mode-modal__slider-tooltip",
          style: b ? { right: w } : { left: w },
          children: v
        }
      )
    ] }) }),
    /* @__PURE__ */ f.jsx("div", { className: "cleaning-mode-modal__slider-labels", children: H.map(({ key: j, text: L }) => /* @__PURE__ */ f.jsx(
      "span",
      {
        className: `cleaning-mode-modal__slider-label cleaning-mode-modal__slider-label--${v === j ? "active" : "inactive"}`,
        onClick: () => !_ && l(j),
        style: { cursor: _ ? "default" : "pointer" },
        children: L
      },
      j
    )) })
  ] });
}
function nN({
  setting: n,
  setSuctionLevel: o,
  setWetnessLevel: i,
  setCleaningTimes: l,
  t: s
}) {
  return /* @__PURE__ */ f.jsxs("div", { className: "customize-mode__room-settings-content", children: [
    n.suctionLevelOptions.length > 0 && /* @__PURE__ */ f.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ f.jsx("span", { className: "customize-mode__setting-label", children: s("custom_mode.suction_power_title") }),
      /* @__PURE__ */ f.jsx("div", { className: "customize-mode__options", children: n.suctionLevelOptions.map((u) => /* @__PURE__ */ f.jsxs("div", { className: "customize-mode__option", children: [
        /* @__PURE__ */ f.jsx(
          Wa,
          {
            size: "small",
            selected: n.suctionLevel === u,
            onClick: () => o(n.roomId, u),
            icon: mh(u)
          }
        ),
        /* @__PURE__ */ f.jsx("span", { className: "customize-mode__option-label", children: uh(u, s) })
      ] }, u)) })
    ] }),
    n.wetnessLevel !== null && Number.isFinite(n.wetnessLevel) && /* @__PURE__ */ f.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ f.jsx("span", { className: "customize-mode__setting-label", children: s("custom_mode.wetness_title") }),
      /* @__PURE__ */ f.jsx(
        tN,
        {
          value: n.wetnessLevel,
          min: n.wetnessMin,
          max: n.wetnessMax,
          onChange: (u) => i(n.roomId, u),
          slightlyDryLabel: s("custom_mode.slightly_dry"),
          moistLabel: s("custom_mode.moist"),
          wetLabel: s("custom_mode.wet")
        }
      )
    ] }),
    n.cleaningTimesOptions.length > 0 && /* @__PURE__ */ f.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ f.jsx("span", { className: "customize-mode__setting-label", children: s("customize.cycles") }),
      /* @__PURE__ */ f.jsx("div", { className: "customize-mode__options customize-mode__options--pills", children: n.cleaningTimesOptions.map((u) => /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          className: `customize-mode__pill customize-mode__pill--cycle ${n.cleaningTimes === u ? "customize-mode__pill--selected" : ""}`,
          onClick: () => l(n.roomId, u),
          children: u
        },
        u
      )) })
    ] })
  ] });
}
function aN() {
  const { t: n } = Ze(), o = ht(), i = os(), { get: l } = It(), s = $h(
    i.map_entity,
    l("camera", "cleaning_map") ?? l("camera", "map"),
    o,
    i.entity
  ), u = s ? rE(o, s, i.room_names) : [], { roomSettings: m, setSuctionLevel: _, setWetnessLevel: p, setCleaningTimes: g } = HE({
    hass: o,
    vacuumEntityId: i.entity,
    rooms: u.map((v) => ({ id: v.id, name: v.name }))
  });
  return u.length === 0 ? /* @__PURE__ */ f.jsx("div", { className: "customize-mode", children: /* @__PURE__ */ f.jsx("div", { className: "customize-mode__empty", children: /* @__PURE__ */ f.jsx("p", { children: n("customize.no_rooms") }) }) }) : /* @__PURE__ */ f.jsx("div", { className: "customize-mode", children: /* @__PURE__ */ f.jsx("div", { className: "customize-mode__room-accordions", children: u.map((v) => {
    const b = m.get(v.id);
    if (!b) return null;
    const x = [];
    return b.suctionLevel && x.push(Jz(b.suctionLevel)), b.wetnessLevel !== null && Number.isFinite(b.wetnessLevel) && x.push(eN(b.wetnessLevel)), b.cleaningTimes && x.push(`${b.cleaningTimes}x`), /* @__PURE__ */ f.jsx(
      sn,
      {
        title: v.name,
        icon: /* @__PURE__ */ f.jsx("span", { className: "customize-mode__badges", children: x.map((k, w) => /* @__PURE__ */ f.jsx("span", { className: "customize-mode__badge", children: k }, w)) }),
        children: /* @__PURE__ */ f.jsx(
          nN,
          {
            setting: b,
            setSuctionLevel: _,
            setWetnessLevel: p,
            setCleaningTimes: g,
            t: n
          }
        )
      },
      v.id
    );
  }) }) });
}
function oN({ opened: n, onClose: o }) {
  const { t: i } = Ze(), l = Pt(), s = ht(), { phase: u } = $n(), m = Sd(), _ = u === "cleaning" || u === "paused", p = (T) => er(T ? s.states[T] : void 0), g = p(m.cleaningMode), v = p(m.suctionLevel), b = p(m.waterVolume), x = p(m.mopPadHumidity), k = p(m.cleaningRoute), w = p(m.selfCleanFrequency), C = g.value ?? ct(l.attributes.cleaning_mode, ""), M = v.value ?? "", A = ct(l.attributes.wetness_level, Vn.WETNESS_LEVEL), H = b.value ?? "", j = k.value ?? "", L = ct(l.attributes.max_suction_power, Vn.MAX_SUCTION_POWER), B = ct(l.attributes.self_clean_area, Vn.SELF_CLEAN_AREA), J = w.value ?? "", V = x.value ?? "", te = ct(l.attributes.self_clean_area_min, Vn.SELF_CLEAN_AREA_MIN), oe = ct(l.attributes.self_clean_area_max, Vn.SELF_CLEAN_AREA_MAX), me = ct(l.attributes.previous_self_clean_time, Vn.SELF_CLEAN_TIME), ie = ct(l.attributes.self_clean_time_min, Vn.SELF_CLEAN_TIME_MIN), P = ct(l.attributes.self_clean_time_max, Vn.SELF_CLEAN_TIME_MAX), [ee, F] = N.useState("standard"), W = [
    { value: "standard", label: i("cleaning_mode.custom") || "Standard" },
    { value: "room", label: i("customize.title") || "Room Customized" }
  ];
  return /* @__PURE__ */ f.jsx(nr, { opened: n, onClose: o, children: /* @__PURE__ */ f.jsxs("div", { className: "cleaning-mode-modal", children: [
    /* @__PURE__ */ f.jsx("div", { className: "cleaning-mode-modal__header", children: /* @__PURE__ */ f.jsx(
      Jh,
      {
        value: ee,
        onChange: (T) => F(T),
        options: W,
        disabled: _
      }
    ) }),
    /* @__PURE__ */ f.jsx("div", { className: "cleaning-mode-modal__content-wrapper", children: ee === "standard" ? /* @__PURE__ */ f.jsx(
      Qz,
      {
        cleaningMode: C,
        cleaningModeList: g.options,
        suctionLevel: M,
        suctionLevelList: v.options,
        wetnessLevel: A,
        mopPadHumidity: V,
        mopPadHumidityList: x.options,
        waterVolume: H,
        waterVolumeList: b.options,
        cleaningRoute: j,
        cleaningRouteList: k.options,
        maxSuctionPower: L,
        selfCleanArea: B,
        selfCleanFrequency: J,
        selfCleanFrequencyList: w.options,
        selfCleanAreaMin: te,
        selfCleanAreaMax: oe,
        selfCleanTime: me,
        selfCleanTimeMin: ie,
        selfCleanTimeMax: P
      }
    ) : /* @__PURE__ */ f.jsx(aN, {}) })
  ] }) });
}
function iN(n) {
  return !n || typeof n != "object" || Array.isArray(n) ? [] : Object.entries(n).flatMap(([o, i]) => {
    const l = Number(o);
    if (!Number.isSafeInteger(l) || l <= 0 || !i || typeof i != "object") return [];
    const s = "name" in i && typeof i.name == "string" ? i.name.trim() : "";
    return s ? [{ id: l, name: s }] : [];
  });
}
function rN({ opened: n, onClose: o }) {
  const { t: i } = Ze(), l = Pt(), s = ht(), u = iN(l.attributes.shortcuts), [m, _] = N.useState("list"), [p, g] = N.useState(null), [v, b] = N.useState(null), [x, k] = N.useState(""), [w, C] = N.useState(!1), [M, A] = N.useState(null), H = N.useRef(null), j = dn(s, l.entity_id).disabled;
  N.useEffect(() => {
    if (v === null) return;
    const F = (T) => {
      (!H.current || !T.composedPath().includes(H.current)) && b(null);
    }, W = (T) => {
      T.key === "Escape" && (T.preventDefault(), b(null));
    };
    return document.addEventListener("mousedown", F), document.addEventListener("keydown", W, !0), () => {
      document.removeEventListener("mousedown", F), document.removeEventListener("keydown", W, !0);
    };
  }, [v]);
  const L = () => {
    _("list"), g(null), b(null), k(""), C(!1), A(null), o();
  }, B = () => {
    w || (_("list"), g(null), k(""), A(null));
  }, J = async (F) => {
    if (!(j || w)) {
      g(F), C(!0), A(null);
      try {
        await s.callService("dreame_vacuum", "vacuum_start_shortcut", {
          entity_id: l.entity_id,
          shortcut_id: F.id
        }), L();
      } catch {
        A(i("shortcuts.action_failed")), C(!1);
      }
    }
  }, V = (F) => {
    g(F), k(F.name), b(null), A(null), _("rename");
  }, te = (F) => {
    g(F), b(null), A(null), _("delete");
  }, oe = async (F) => {
    F.preventDefault();
    const W = x.trim();
    if (!(!p || !W || W === p.name || w)) {
      C(!0), A(null);
      try {
        await s.callService("dreame_vacuum", "vacuum_rename_shortcut", {
          entity_id: l.entity_id,
          shortcut_id: p.id,
          shortcut_name: W
        }), C(!1), B();
      } catch {
        A(i("shortcuts.action_failed")), C(!1);
      }
    }
  }, me = async () => {
    if (!(!p || w)) {
      C(!0), A(null);
      try {
        await s.callService("dreame_vacuum", "vacuum_delete_shortcut", {
          entity_id: l.entity_id,
          shortcut_id: p.id
        }), C(!1), B();
      } catch {
        A(i("shortcuts.action_failed")), C(!1);
      }
    }
  }, ie = i(m === "list" ? "shortcuts.title" : `shortcuts.${m}`), P = x.trim(), ee = w || !P || !p || P === p.name || j;
  return /* @__PURE__ */ f.jsx(nr, { opened: n, onClose: w ? () => {
  } : L, className: "shortcuts-modal-sheet", children: /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal", children: [
    /* @__PURE__ */ f.jsxs("header", { className: "shortcuts-modal__header", children: [
      m !== "list" && /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          className: "shortcuts-modal__back",
          onClick: B,
          disabled: w,
          "aria-label": i("shortcuts.cancel"),
          children: /* @__PURE__ */ f.jsx(Qg, {})
        }
      ),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("h2", { className: "shortcuts-modal__title", children: ie }),
        m === "list" && u.length > 0 && /* @__PURE__ */ f.jsx("p", { className: "shortcuts-modal__count", children: i("shortcuts.count", { count: u.length }) })
      ] })
    ] }),
    m === "list" && u.length === 0 ? /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal__empty", children: [
      /* @__PURE__ */ f.jsx("p", { children: i("shortcuts.no_shortcuts") }),
      /* @__PURE__ */ f.jsx("p", { className: "shortcuts-modal__empty-hint", children: i("shortcuts.create_hint") })
    ] }) : m === "list" ? /* @__PURE__ */ f.jsx("div", { className: "shortcuts-modal__grid", children: u.map((F) => /* @__PURE__ */ f.jsxs("article", { className: "shortcuts-modal__card", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal__menu-wrapper", ref: v === F.id ? H : void 0, children: [
        /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            className: "shortcuts-modal__menu-toggle",
            onClick: () => b((W) => W === F.id ? null : F.id),
            disabled: j || w,
            "aria-label": i("shortcuts.manage", { name: F.name }),
            "aria-expanded": v === F.id,
            children: /* @__PURE__ */ f.jsx(z0, {})
          }
        ),
        v === F.id && /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal__menu", role: "menu", children: [
          /* @__PURE__ */ f.jsxs("button", { type: "button", role: "menuitem", onClick: () => V(F), children: [
            /* @__PURE__ */ f.jsx(c1, {}),
            i("shortcuts.rename")
          ] }),
          /* @__PURE__ */ f.jsxs(
            "button",
            {
              type: "button",
              role: "menuitem",
              className: "shortcuts-modal__menu-delete",
              onClick: () => te(F),
              children: [
                /* @__PURE__ */ f.jsx(Xl, {}),
                i("shortcuts.delete")
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("span", { className: "shortcuts-modal__card-icon", children: /* @__PURE__ */ f.jsx(Qu, {}) }),
      /* @__PURE__ */ f.jsx("h3", { className: "shortcuts-modal__card-name", children: F.name }),
      /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: "shortcuts-modal__start",
          onClick: () => {
            J(F);
          },
          disabled: j || w,
          children: [
            /* @__PURE__ */ f.jsx(Qu, {}),
            w && p?.id === F.id ? i("shortcuts.working") : i("shortcuts.start")
          ]
        }
      )
    ] }, F.id)) }) : m === "rename" && p ? /* @__PURE__ */ f.jsxs("form", { className: "shortcuts-modal__form", onSubmit: (F) => {
      oe(F);
    }, children: [
      /* @__PURE__ */ f.jsx("label", { htmlFor: "shortcut-name", children: i("shortcuts.name") }),
      /* @__PURE__ */ f.jsx(
        "input",
        {
          id: "shortcut-name",
          value: x,
          onChange: (F) => k(F.target.value),
          disabled: w,
          autoFocus: !0,
          maxLength: 100
        }
      ),
      M && /* @__PURE__ */ f.jsx("p", { className: "shortcuts-modal__error", children: M }),
      /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal__form-actions", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: B, disabled: w, children: i("shortcuts.cancel") }),
        /* @__PURE__ */ f.jsx("button", { type: "submit", className: "shortcuts-modal__primary", disabled: ee, children: i(w ? "shortcuts.working" : "shortcuts.save") })
      ] })
    ] }) : p ? /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal__confirmation", children: [
      /* @__PURE__ */ f.jsx("span", { className: "shortcuts-modal__confirmation-icon", children: /* @__PURE__ */ f.jsx(Xl, {}) }),
      /* @__PURE__ */ f.jsx("p", { children: i("shortcuts.delete_confirmation", { name: p.name }) }),
      M && /* @__PURE__ */ f.jsx("p", { className: "shortcuts-modal__error", children: M }),
      /* @__PURE__ */ f.jsxs("div", { className: "shortcuts-modal__form-actions", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: B, disabled: w, children: i("shortcuts.cancel") }),
        /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            className: "shortcuts-modal__danger",
            onClick: () => {
              me();
            },
            disabled: w || j,
            children: i(w ? "shortcuts.working" : "shortcuts.delete")
          }
        )
      ] })
    ] }) : null,
    m === "list" && M && /* @__PURE__ */ f.jsx("p", { className: "shortcuts-modal__error", children: M }),
    m === "list" && j && /* @__PURE__ */ f.jsx("p", { className: "shortcuts-modal__disabled", children: i("shortcuts.unavailable") })
  ] }) });
}
function lN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Ze(), s = tr(n, i), u = ht(), { get: m } = It(), _ = m(n.platform, n.key), p = dn(u, _), g = N.useCallback(
    (v) => {
      _ && u.callService("switch", v ? "turn_on" : "turn_off", {
        entity_id: _
      });
    },
    [_, u]
  );
  return !_ || p.disabled ? null : /* @__PURE__ */ f.jsxs("div", { className: `entity-item ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ f.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ f.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ f.jsx(Wh, { checked: p.isOn, disabled: p.unavailable, onChange: g })
  ] });
}
function sN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Ze(), s = tr(n, i), u = ht(), { get: m } = It(), _ = m(n.platform, n.key), p = dn(u, _), { value: g, options: v } = er(p.entity);
  function b(k) {
    _ && u.callService("select", "select_option", {
      entity_id: _,
      option: k
    });
  }
  if (!_ || p.disabled || v.length === 0) return null;
  const x = g ?? "";
  if (n.useSegmentedControl) {
    const k = v.map((w) => ({
      value: w,
      label: qn(w)
    }));
    return /* @__PURE__ */ f.jsxs("div", { className: `entity-item entity-item--segmented ${o ? "entity-item--child" : ""}`, children: [
      /* @__PURE__ */ f.jsxs("div", { className: "entity-item__info", children: [
        /* @__PURE__ */ f.jsx("span", { className: "entity-item__label", children: s }),
        n.descriptionKey && /* @__PURE__ */ f.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
      ] }),
      /* @__PURE__ */ f.jsx(
        Jh,
        {
          options: k,
          value: x,
          onChange: b,
          disabled: p.unavailable
        }
      )
    ] });
  }
  return /* @__PURE__ */ f.jsxs("div", { className: `entity-item entity-item--select ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ f.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ f.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ f.jsx(
      "select",
      {
        className: "entity-item__select",
        value: x,
        disabled: p.unavailable,
        onChange: (k) => b(k.target.value),
        children: v.map((k) => /* @__PURE__ */ f.jsx("option", { value: k, children: qn(k) }, k))
      }
    )
  ] });
}
function Zl(n) {
  if (typeof n == "number") return Number.isFinite(n) ? n : null;
  if (typeof n != "string" || n.trim() === "") return null;
  const o = Number(n);
  return Number.isFinite(o) ? o : null;
}
function cN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Ze(), s = tr(n, i), u = ht(), { get: m } = It(), _ = m(n.platform, n.key), p = dn(u, _), g = Zl(p.state), v = n.min ?? Zl(p.attributes.min) ?? 0, b = n.max ?? Zl(p.attributes.max) ?? 100, x = n.step ?? Zl(p.attributes.step) ?? 1, [k, w] = N.useState(g ?? v), [C, M] = N.useState(g);
  Object.is(g, C) || (M(g), w(g ?? v));
  const A = N.useCallback(() => {
    !_ || g === null || k === g || u.callService("number", "set_value", {
      entity_id: _,
      value: k
    });
  }, [_, u, k, g]);
  if (!_ || p.disabled) return null;
  const H = n.renderHint ?? "slider", j = H === "volume" ? "entity-item__slider--volume" : H === "brightness" ? "entity-item__slider--brightness" : "";
  return /* @__PURE__ */ f.jsxs("div", { className: `entity-item entity-item--slider ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ f.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ f.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: `entity-item__slider-container ${j}`, children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          type: "range",
          className: "entity-item__slider",
          min: v,
          max: b,
          step: x,
          value: k,
          disabled: p.unavailable || g === null,
          onChange: (L) => w(Number(L.target.value)),
          onMouseUp: A,
          onTouchEnd: A,
          onKeyUp: A,
          onBlur: A
        }
      ),
      /* @__PURE__ */ f.jsxs("span", { className: "entity-item__slider-value", children: [
        Math.round(k),
        H === "volume" || H === "brightness" ? "%" : ""
      ] })
    ] })
  ] });
}
function uN({ definition: n, isChild: o = !1, buttonLabel: i, label: l }) {
  const { t: s } = Ze(), u = tr(n, l), m = ht(), { get: _ } = It(), { armedKey: p, tap: g } = Fh(), v = _(n.platform, n.key), b = dn(m, v), x = N.useCallback(() => {
    v && m.callService("button", "press", {
      entity_id: v
    });
  }, [v, m]);
  if (!v || b.disabled) return null;
  const k = p === v, w = n.confirm ? () => g(v, x) : x;
  return /* @__PURE__ */ f.jsxs("div", { className: `entity-item ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ f.jsx("span", { className: "entity-item__label", children: u }),
      n.descriptionKey && /* @__PURE__ */ f.jsx("span", { className: "entity-item__description", children: s(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ f.jsx(
      "button",
      {
        className: `entity-item__button ${k ? "entity-item__button--armed" : ""}`,
        disabled: b.unavailable,
        onClick: w,
        children: k ? s("common.confirm_tap") : i ?? s("common.run")
      }
    )
  ] });
}
const dN = /^\d{2}:\d{2}/;
function mN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Ze(), s = tr(n, i), u = ht(), { get: m } = It(), _ = m(n.platform, n.key), p = dn(u, _), g = p.state?.match(dN)?.[0] ?? "", v = N.useCallback(
    (b) => {
      _ && u.callService("time", "set_value", {
        entity_id: _,
        time: b
      });
    },
    [_, u]
  );
  return !_ || p.disabled ? null : /* @__PURE__ */ f.jsxs("div", { className: `entity-item entity-item--time ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ f.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ f.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ f.jsx(
      "input",
      {
        type: "time",
        className: "entity-item__time-input",
        value: g,
        disabled: p.unavailable,
        onChange: (b) => v(b.target.value)
      }
    )
  ] });
}
function bv({ definition: n, isChild: o = !1, label: i }) {
  const l = ht(), { get: s } = It();
  if (n.parentKey && dn(l, s("switch", n.parentKey)).isOn === !!n.parentOff)
    return null;
  const u = o || !!n.parentKey;
  switch (n.platform) {
    case "switch":
      return /* @__PURE__ */ f.jsx(lN, { definition: n, isChild: u, label: i });
    case "select":
      return /* @__PURE__ */ f.jsx(sN, { definition: n, isChild: u, label: i });
    case "number":
      return /* @__PURE__ */ f.jsx(cN, { definition: n, isChild: u, label: i });
    case "button":
      return /* @__PURE__ */ f.jsx(uN, { definition: n, isChild: u, label: i });
    case "time":
      return /* @__PURE__ */ f.jsx(mN, { definition: n, isChild: u, label: i });
    default:
      return null;
  }
}
function Xn({ section: n, className: o }) {
  return /* @__PURE__ */ f.jsx("div", { className: `data-driven-section ${o ?? ""}`, children: n.entities.map((i) => /* @__PURE__ */ f.jsx(bv, { definition: i }, i.key)) });
}
function fN() {
  return /* @__PURE__ */ f.jsx(Xn, { section: gd, className: "ai-detection-section" });
}
function _N() {
  return /* @__PURE__ */ f.jsx(Xn, { section: dd, className: "carpet-settings-section" });
}
const pN = [
  {
    key: "main_brush",
    labelKey: "settings.consumables.main_brush",
    percentKey: Re.MAIN_BRUSH_LEFT.key,
    hoursKey: Re.MAIN_BRUSH_TIME_LEFT.key,
    consumableKey: "main_brush"
  },
  {
    key: "side_brush",
    labelKey: "settings.consumables.side_brush",
    percentKey: Re.SIDE_BRUSH_LEFT.key,
    hoursKey: Re.SIDE_BRUSH_TIME_LEFT.key,
    consumableKey: "side_brush"
  },
  {
    key: "filter",
    labelKey: "settings.consumables.filter",
    percentKey: Re.FILTER_LEFT.key,
    hoursKey: Re.FILTER_TIME_LEFT.key,
    consumableKey: "filter"
  },
  {
    key: "sensor",
    labelKey: "settings.consumables.sensor",
    percentKey: Re.SENSOR_DIRTY_LEFT.key,
    hoursKey: Re.SENSOR_DIRTY_TIME_LEFT.key,
    consumableKey: "sensor"
  },
  {
    key: "mop_pad",
    labelKey: "settings.consumables.mop_pad",
    percentKey: Re.MOP_PAD_LEFT.key,
    hoursKey: Re.MOP_PAD_TIME_LEFT.key,
    consumableKey: "mop_pad"
  },
  {
    key: "silver_ion",
    labelKey: "settings.consumables.silver_ion",
    percentKey: Re.SILVER_ION_LEFT.key,
    hoursKey: Re.SILVER_ION_TIME_LEFT.key,
    consumableKey: "silver_ion"
  },
  {
    key: "detergent",
    labelKey: "settings.consumables.detergent",
    percentKey: Re.DETERGENT_LEFT.key,
    hoursKey: Re.DETERGENT_TIME_LEFT.key,
    consumableKey: "detergent"
  },
  {
    key: "squeegee",
    labelKey: "settings.consumables.squeegee",
    percentKey: Re.SQUEEGEE_LEFT.key,
    hoursKey: Re.SQUEEGEE_TIME_LEFT.key,
    consumableKey: "squeegee"
  },
  {
    key: "tank_filter",
    labelKey: "settings.consumables.tank_filter",
    percentKey: Re.TANK_FILTER_LEFT.key,
    hoursKey: Re.TANK_FILTER_TIME_LEFT.key,
    consumableKey: "tank_filter"
  },
  {
    key: "onboard_dirty_water_tank",
    labelKey: "settings.consumables.onboard_dirty_water_tank",
    percentKey: Re.ONBOARD_DIRTY_WATER_TANK_LEFT.key,
    hoursKey: Re.ONBOARD_DIRTY_WATER_TANK_TIME_LEFT.key,
    consumableKey: "onboard_dirty_water_tank"
  },
  {
    key: "dirty_water_channel",
    labelKey: "settings.consumables.dirty_water_channel",
    percentKey: Re.DIRTY_WATER_CHANNEL_DIRTY_LEFT.key,
    hoursKey: Re.DIRTY_WATER_CHANNEL_DIRTY_TIME_LEFT.key,
    consumableKey: "dirty_water_channel"
  },
  {
    key: "deodorizer",
    labelKey: "settings.consumables.deodorizer",
    percentKey: Re.DEODORIZER_LEFT.key,
    hoursKey: Re.DEODORIZER_TIME_LEFT.key,
    consumableKey: "deodorizer"
  },
  {
    key: "wheel",
    labelKey: "settings.consumables.wheel",
    percentKey: Re.WHEEL_DIRTY_LEFT.key,
    hoursKey: Re.WHEEL_DIRTY_TIME_LEFT.key,
    consumableKey: "wheel"
  },
  {
    key: "scale_inhibitor",
    labelKey: "settings.consumables.scale_inhibitor",
    percentKey: Re.SCALE_INHIBITOR_LEFT.key,
    hoursKey: Re.SCALE_INHIBITOR_TIME_LEFT.key,
    consumableKey: "scale_inhibitor"
  },
  {
    key: "fluffing_roller",
    labelKey: "settings.consumables.fluffing_roller",
    percentKey: Re.FLUFFING_ROLLER_DIRTY_LEFT.key,
    hoursKey: Re.FLUFFING_ROLLER_DIRTY_TIME_LEFT.key,
    consumableKey: "fluffing_roller"
  },
  {
    key: "roller_mop_filter",
    labelKey: "settings.consumables.roller_mop_filter",
    percentKey: Re.ROLLER_MOP_FILTER_DIRTY_LEFT.key,
    hoursKey: Re.ROLLER_MOP_FILTER_DIRTY_TIME_LEFT.key,
    consumableKey: "roller_mop_filter"
  },
  {
    key: "water_outlet_filter",
    labelKey: "settings.consumables.water_outlet_filter",
    percentKey: Re.WATER_OUTLET_FILTER_DIRTY_LEFT.key,
    hoursKey: Re.WATER_OUTLET_FILTER_DIRTY_TIME_LEFT.key,
    consumableKey: "water_outlet_filter"
  }
];
function xv(n) {
  return pN.filter((o) => {
    const i = n[o.percentKey];
    return i != null;
  });
}
function gN() {
  const { t: n } = Ze(), o = Pt(), i = ht(), { armedKey: l, tap: s } = Fh(), u = o.attributes, m = N.useCallback(
    (p) => {
      i.callService("botslab_vacuum", "reset_consumable", {
        entity_id: o.entity_id,
        consumable_type: p,
        consumable: p
      });
    },
    [i, o.entity_id]
  ), _ = (p) => p >= 50 ? "var(--consumable-good, #34c759)" : p >= 20 ? "var(--consumable-warning, #ff9500)" : "var(--consumable-critical, #ff3b30)";
  return /* @__PURE__ */ f.jsx("div", { className: "consumables-section", children: xv(u).map((p) => {
    const g = ct(u[p.percentKey] ?? u[`${p.key}_life_pct`], 0), v = Math.min(100, Math.max(0, g)), b = ct(
      u[p.hoursKey] ?? u[`${p.key}_left_hours`] ?? u[`${p.key}_time_left`],
      0
    ), x = _(v), k = l === p.key;
    return /* @__PURE__ */ f.jsxs("div", { className: "consumables-section__item", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "consumables-section__info", children: [
        /* @__PURE__ */ f.jsx("span", { className: "consumables-section__label", children: n(p.labelKey) }),
        /* @__PURE__ */ f.jsxs("span", { className: "consumables-section__stats", children: [
          v,
          "% · ",
          b,
          "h ",
          n("settings.consumables.remaining")
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "consumables-section__progress", children: /* @__PURE__ */ f.jsx(
        "div",
        {
          className: "consumables-section__progress-bar",
          style: {
            width: `${v}%`,
            backgroundColor: x
          }
        }
      ) }),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: `consumables-section__reset ${k ? "consumables-section__reset--armed" : ""}`,
          onClick: () => s(p.key, () => m(p.consumableKey)),
          type: "button",
          children: n(k ? "common.confirm_tap" : "settings.consumables.reset")
        }
      )
    ] }, p.key);
  }) });
}
function hN() {
  const { t: n } = Ze(), o = xd(), l = Pt().attributes, s = l.firmware_version ?? l.sw_version ?? l.version, u = Ol(s) || Xi(s) ? s : "-", m = ct(l.total_cleaned_area ?? l.total_cleaning_area_sqm, 0), _ = ct(l.total_cleaning_time ?? l.total_cleaning_time_minutes, 0), p = ct(l.cleaning_count ?? l.tasks_total_count, 0), g = l.ap && typeof l.ap == "object" ? l.ap : void 0, v = g?.ssid && g.ssid !== "-" ? g.ssid : l.wifi_ssid ?? l.ssid ?? "-", b = Ol(v) || Xi(v) ? v : "-", x = g?.rssi !== void 0 && g.rssi !== "-" ? g.rssi : l.wifi_rssi ?? l.rssi ?? "-", k = Ol(x) || Xi(x) ? x : "-", w = g?.ip && g.ip !== "-" ? g.ip : l.ip_address ?? l.ip ?? "-", C = Ol(w) || Xi(w) ? w : "-", M = k !== "-" && k !== "" && k !== void 0 && k !== null, A = [
    { labelKey: "settings.device_info.firmware", value: u },
    { labelKey: "settings.device_info.total_area", value: m, unit: o },
    { labelKey: "settings.device_info.total_time", value: _, unit: n("units.minutes") },
    { labelKey: "settings.device_info.total_cleans", value: p },
    { labelKey: "settings.device_info.wifi_ssid", value: b },
    { labelKey: "settings.device_info.wifi_signal", value: k, unit: M ? n("units.decibels") : void 0 },
    { labelKey: "settings.device_info.ip_address", value: C }
  ];
  return /* @__PURE__ */ f.jsx("div", { className: "device-info-section", children: A.map((H) => /* @__PURE__ */ f.jsxs("div", { className: "device-info-section__item", children: [
    /* @__PURE__ */ f.jsx("span", { className: "device-info-section__label", children: n(H.labelKey) }),
    /* @__PURE__ */ f.jsxs("span", { className: "device-info-section__value", children: [
      H.value,
      H.unit && ` ${H.unit}`
    ] })
  ] }, H.labelKey)) });
}
function vN() {
  return /* @__PURE__ */ f.jsx(Xn, { section: pd, className: "dock-settings-section" });
}
function yN() {
  return /* @__PURE__ */ f.jsx(Xn, { section: fd, className: "edge-corner-section" });
}
function bN() {
  return /* @__PURE__ */ f.jsx(Xn, { section: md, className: "floor-settings-section" });
}
function xN() {
  return /* @__PURE__ */ f.jsx(Xn, { section: hd, className: "map-settings-section" });
}
function kN() {
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(Xn, { section: cd, className: "quick-settings-section" }),
    /* @__PURE__ */ f.jsx(
      Xn,
      {
        section: ud,
        className: "quick-settings-section quick-settings-section--actions"
      }
    )
  ] });
}
function SN() {
  return /* @__PURE__ */ f.jsx(Xn, { section: _d, className: "volume-section" });
}
function Kn(n, o) {
  return n.entities.some((i) => o(i.platform, i.key));
}
function wN({ opened: n, onClose: o }) {
  const { t: i } = Ze(), l = Pt(), { status: s, get: u, extras: m } = It(), _ = s === "ready";
  return /* @__PURE__ */ f.jsx(nr, { opened: n, onClose: o, children: /* @__PURE__ */ f.jsxs("div", { className: "settings-panel", children: [
    /* @__PURE__ */ f.jsx("h2", { className: "settings-panel__title", children: i("settings.title") }),
    /* @__PURE__ */ f.jsx("div", { className: "settings-panel__scroll-wrapper", children: /* @__PURE__ */ f.jsxs("div", { className: "settings-panel__sections", children: [
      xv(l.attributes).length > 0 && /* @__PURE__ */ f.jsx(sn, { title: i("settings.consumables.title"), icon: /* @__PURE__ */ f.jsx(j0, {}), children: /* @__PURE__ */ f.jsx(gN, {}) }),
      _ && (Kn(cd, u) || Kn(ud, u)) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.quick_settings.title"), icon: /* @__PURE__ */ f.jsx(b1, {}), children: /* @__PURE__ */ f.jsx(kN, {}) }),
      _ && Kn(dd, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.carpet.title"), icon: /* @__PURE__ */ f.jsx(B0, {}), children: /* @__PURE__ */ f.jsx(_N, {}) }),
      _ && Kn(md, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.floor.title"), icon: /* @__PURE__ */ f.jsx(M0, {}), children: /* @__PURE__ */ f.jsx(bN, {}) }),
      _ && Kn(fd, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.edge_corner.title"), icon: /* @__PURE__ */ f.jsx(b0, {}), children: /* @__PURE__ */ f.jsx(yN, {}) }),
      _ && Kn(_d, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.volume.title"), icon: /* @__PURE__ */ f.jsx(U1, {}), children: /* @__PURE__ */ f.jsx(SN, {}) }),
      _ && Kn(pd, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.dock.title"), icon: /* @__PURE__ */ f.jsx(k0, {}), children: /* @__PURE__ */ f.jsx(vN, {}) }),
      _ && Kn(gd, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.ai_detection.title"), icon: /* @__PURE__ */ f.jsx(f0, {}), children: /* @__PURE__ */ f.jsx(fN, {}) }),
      _ && Kn(hd, u) && /* @__PURE__ */ f.jsx(sn, { title: i("settings.map.title"), icon: /* @__PURE__ */ f.jsx(Pi, {}), children: /* @__PURE__ */ f.jsx(xN, {}) }),
      m.length > 0 && /* @__PURE__ */ f.jsx(sn, { title: i("settings.more.title"), icon: /* @__PURE__ */ f.jsx(A0, {}), children: m.map((p) => /* @__PURE__ */ f.jsx(
        bv,
        {
          label: p.friendlyName,
          definition: {
            key: p.translationKey,
            platform: p.domain,
            labelKey: "settings.more.title"
          }
        },
        p.entityId
      )) }),
      /* @__PURE__ */ f.jsx(sn, { title: i("settings.device_info.title"), icon: /* @__PURE__ */ f.jsx(H0, {}), children: /* @__PURE__ */ f.jsx(hN, {}) })
    ] }) })
  ] }) });
}
function EN({
  selectedRooms: n,
  cleanInOrder: o,
  onToggleCleanInOrder: i,
  onRemoveRoom: l,
  disabled: s = !1
}) {
  const { t: u } = Ze(), m = Array.from(n.entries());
  return /* @__PURE__ */ f.jsxs("div", { className: "room-selection-display", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "room-selection-display__top", children: [
      /* @__PURE__ */ f.jsx("span", { className: "room-selection-display__label", children: m.length > 0 ? u(o ? "room_display.cleaning_order_label" : "room_display.selected_label") : u(o ? "room_display.clean_in_order_hint" : "room_display.auto_order_hint") }),
      /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: `room-selection-display__order-toggle ${o ? "room-selection-display__order-toggle--active" : ""}`,
          onClick: i,
          disabled: s,
          "aria-pressed": o,
          title: u(o ? "room_display.clean_in_order_hint" : "room_display.auto_order_hint"),
          children: [
            o ? /* @__PURE__ */ f.jsx(K0, { size: 15 }) : /* @__PURE__ */ f.jsx(N1, { size: 15 }),
            /* @__PURE__ */ f.jsx("span", { children: u(o ? "room_display.clean_in_order" : "room_display.auto_order") })
          ]
        }
      )
    ] }),
    m.length > 0 && /* @__PURE__ */ f.jsx("div", { className: "room-selection-display__sequence", children: m.map(([_, p], g) => /* @__PURE__ */ f.jsxs(N.Fragment, { children: [
      o && g > 0 && /* @__PURE__ */ f.jsx(t0, { size: 13, className: "room-selection-display__arrow", "aria-hidden": "true" }),
      l && !s ? /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: "room-selection-display__chip room-selection-display__chip--interactive",
          onClick: () => l(_, p),
          "aria-label": u("room_display.remove_room", { name: p }),
          title: u("room_display.remove_room", { name: p }),
          children: [
            o && /* @__PURE__ */ f.jsx("span", { className: "room-selection-display__badge", children: g + 1 }),
            /* @__PURE__ */ f.jsx("span", { className: "room-selection-display__chip-name", children: p }),
            /* @__PURE__ */ f.jsx(Ko, { size: 12, className: "room-selection-display__chip-remove", "aria-hidden": "true" })
          ]
        }
      ) : /* @__PURE__ */ f.jsxs("span", { className: "room-selection-display__chip", children: [
        o && /* @__PURE__ */ f.jsx("span", { className: "room-selection-display__badge", children: g + 1 }),
        /* @__PURE__ */ f.jsx("span", { className: "room-selection-display__chip-name", children: p })
      ] })
    ] }, _)) })
  ] });
}
function Pu(n, o, i) {
  const l = er(o ? n.states[o] : void 0).value;
  return l || (typeof i == "string" ? i : "");
}
function TN({
  onClick: n,
  onShortcutsClick: o,
  onRepeatClick: i,
  repeatCount: l
}) {
  const s = ht(), u = Pt(), m = Sd();
  return /* @__PURE__ */ f.jsx(
    QE,
    {
      cleanGeniusMode: Pu(s, m.cleangeniusMode, u.attributes.cleangenius_mode),
      cleaningMode: Pu(s, m.cleaningMode, u.attributes.cleaning_mode),
      cleangenius: Pu(s, m.cleangenius, u.attributes.cleangenius),
      onClick: n,
      onShortcutsClick: o,
      onRepeatClick: i,
      repeatCount: l
    }
  );
}
function zN({ hass: n, config: o }) {
  const i = n.states[o.entity], l = Rx(n, o.entity);
  ge.debug("DreameVacuumCard", "Loaded entity", i);
  const s = $x(o.language, n.language), u = ih(s), { t: m } = Ze(s), [_, p] = N.useState(null), [g, v] = N.useState(null), [b, x] = N.useState(null), {
    selectedMode: k,
    areaSelectionMode: w,
    selectedRooms: C,
    selectedZones: M,
    modalOpened: A,
    shortcutsModalOpened: H,
    settingsPanelOpened: j,
    repeatCount: L,
    cleanInOrder: B,
    setSelectedMode: J,
    setSelectedRooms: V,
    setSelectedZones: te,
    setModalOpened: oe,
    setShortcutsModalOpened: me,
    setSettingsPanelOpened: ie,
    toggleCleanInOrder: P,
    handleModeChange: ee,
    handleAreaSelectionModeChange: F,
    handleRoomToggle: W,
    cycleRepeatCount: T,
    resetRepeatCount: X
  } = Gx({ vacuumEntityId: o.entity, defaultMode: o.default_mode }), K = $h(
    o.map_entity,
    l.get("camera", "cleaning_map") ?? l.get("camera", "map"),
    n,
    o.entity
  ), se = K ? n.states[K]?.attributes : void 0, ne = hE(i?.attributes.selected_map_id, se, g), S = ne.floorReady && ne.imageReady, Y = ne.imageKey === g ? _ : null, Q = VE({
    hass: n,
    mapEntityId: K,
    imageWidth: Y?.width ?? 0,
    imageHeight: Y?.height ?? 0,
    roomNames: o.room_names
  }), ae = S ? Q : { rooms: [], rotation: Q.rotation, transform: null }, le = i ? i.state === "cleaning" || ct(i.attributes.started, !1) : !1, ye = le || i?.state === "paused" || i?.state === "returning", ke = i ? i.attributes.segment_cleaning === !0 : !1, Ee = N.useRef(void 0);
  N.useEffect(() => {
    const We = Ee.current !== void 0 && Ee.current !== ne.floorId;
    (Ee.current === void 0 || We) && (Ee.current = ne.floorId);
    const dt = cE(n, o.entity, K, o.room_names), qe = yE({
      floorChanged: We,
      mapReady: S,
      isSegmentCleaning: ke,
      selectedRooms: C,
      activeSegments: dt
    });
    qe.clearZone && te([]), qe.rooms && (ge.debug("DreameVacuumCard", "Updating room selection for the current floor", [...qe.rooms.keys()]), V(qe.rooms)), qe.selectRoomMode && J("room");
  }, [
    ne.floorId,
    S,
    ke,
    n,
    o.entity,
    o.room_names,
    K,
    C,
    V,
    te,
    J
  ]);
  const Ce = N.useRef(le);
  N.useEffect(() => {
    NE(Ce.current, le) && X(), Ce.current = le;
  }, [le, X]);
  const { toast: ut, showToast: re, hideToast: ue } = sk(), { handlePause: fe, handleResume: be, handleStop: ze, handleDock: rt, handleClean: fn, handleSaveNoGoZone: Ve } = lk({
    hass: n,
    entityId: o.entity,
    mapEntityId: K,
    mapTransform: ae.transform,
    onSuccess: re,
    onError: re
  }), yt = N.useCallback(
    (We, dt) => {
      const qe = C.has(We);
      W(We, dt), re(
        qe ? m("toast.deselected_room", { name: dt }) : m("toast.selected_room", { name: dt })
      );
    },
    [C, W, re, m]
  ), Na = N.useRef(!1), Io = N.useCallback(async () => {
    if (!Na.current) {
      Na.current = !0;
      try {
        if (k === "zone" && (w === "no_go" || w === "no_mop")) {
          const dt = w === "no_mop" ? "mop" : "forbid";
          await Ve(
            M,
            Y?.width ?? 0,
            Y?.height ?? 0,
            dt
          ) && te([]);
          return;
        }
        let We;
        if (k === "room") {
          const dt = ql(o.entity), qe = {};
          for (const dr of C.keys()) {
            const Aa = dt[dr];
            if (Aa) {
              const gs = zE(L, Aa.cleaningTimes);
              qe[String(dr)] = {
                fan_speed: Aa.suctionLevel,
                water_level: Aa.wetnessLevel === 1 ? "low" : Aa.wetnessLevel === 2 ? "medium" : "high",
                repeat_times: gs
              };
            }
          }
          Object.keys(qe).length > 0 && (We = qe);
        }
        await fn(
          k,
          C,
          M,
          Y?.width,
          Y?.height,
          L,
          We,
          B
        );
      } finally {
        Na.current = !1;
      }
    }
  }, [
    k,
    w,
    C,
    M,
    Y,
    L,
    B,
    o.entity,
    fn,
    Ve,
    te
  ]), ds = N.useCallback(() => ie(!0), [ie]), ms = N.useCallback(() => ie(!1), [ie]), At = N.useCallback(() => oe(!0), [oe]), fs = N.useCallback(() => oe(!1), [oe]), lr = N.useCallback(() => me(!0), [me]), sr = N.useCallback(() => me(!1), [me]), Ja = N.useCallback(
    (We, dt, qe) => {
      qe === ne.imageToken && (v(ne.imageKey), p({ width: We, height: dt }));
    },
    [ne.imageToken, ne.imageKey]
  );
  if (!i)
    return /* @__PURE__ */ f.jsx("div", { className: "dreame-vacuum-card__error", children: m("errors.entity_not_found", { entity: o.entity }) });
  if (i.state === "unavailable" || i.state === "unknown")
    return /* @__PURE__ */ f.jsx("div", { className: "dreame-vacuum-card__error dreame-vacuum-card__error--unavailable", children: m("errors.entity_unavailable") });
  const _s = o.title || i.attributes.friendly_name || "Dreame Vacuum", cr = sE(i, k), ur = typeof o.map_height == "number" ? `${o.map_height}px` : o.map_height, ps = (i.attributes.capabilities ?? []).includes(wx.SHORTCUTS), Pn = bE({
    hasCamera: !!(K && n.states[K]),
    imageFailed: ne.imageToken !== null && b === ne.imageToken,
    floorReady: ne.floorReady,
    imageReady: ne.imageReady,
    roomCount: ae.rooms.length,
    hasTransform: ae.transform !== null
  });
  return /* @__PURE__ */ f.jsx(RE, { hass: n, entity: i, config: o, language: s, deviceEntities: l, children: /* @__PURE__ */ f.jsxs(
    "div",
    {
      className: "dreame-vacuum-card",
      dir: u ? "rtl" : "ltr",
      style: ur ? { "--map-max-height": ur } : void 0,
      children: [
        /* @__PURE__ */ f.jsxs("div", { className: "dreame-vacuum-card__container", children: [
          /* @__PURE__ */ f.jsxs("div", { className: "dreame-vacuum-card__header", children: [
            /* @__PURE__ */ f.jsx(qE, { deviceName: _s, onSettingsClick: ds }),
            /* @__PURE__ */ f.jsx(FE, { onToast: re, isSwitchingFloor: !ne.floorReady, mapEntityId: K }),
            l.status === "error" && /* @__PURE__ */ f.jsx("p", { className: "dreame-vacuum-card__diagnostic", children: m("errors.entity_discovery_failed") }),
            Pn && /* @__PURE__ */ f.jsx("p", { className: "dreame-vacuum-card__diagnostic", children: m(`vacuum_map.diagnostic_${Pn}`) })
          ] }),
          /* @__PURE__ */ f.jsx("div", { className: "dreame-vacuum-card__map", children: /* @__PURE__ */ f.jsx(
            Oz,
            {
              mapEntityId: K,
              geometry: ae,
              selectedMode: k,
              areaSelectionMode: w,
              selectedRooms: C,
              onRoomToggle: yt,
              zone: S ? M : [],
              onZoneChange: te,
              onImageDimensionsChange: Ja,
              onImageError: x,
              defaultRoomView: o.default_room_view,
              onZoneDeleted: re,
              isFloorSwitching: !ne.floorReady,
              cleanInOrder: B
            }
          ) }),
          /* @__PURE__ */ f.jsxs("div", { className: "dreame-vacuum-card__footer", children: [
            /* @__PURE__ */ f.jsx(
              TN,
              {
                onClick: At,
                onShortcutsClick: ps ? lr : void 0,
                onRepeatClick: T,
                repeatCount: L
              }
            ),
            /* @__PURE__ */ f.jsxs("div", { className: "dreame-vacuum-card__controls", children: [
              k === "room" && /* @__PURE__ */ f.jsx(
                EN,
                {
                  selectedRooms: C,
                  cleanInOrder: B,
                  onToggleCleanInOrder: P,
                  onRemoveRoom: yt,
                  disabled: ye
                }
              ),
              /* @__PURE__ */ f.jsx(
                jz,
                {
                  selectedMode: cr,
                  areaSelectionMode: w,
                  onModeChange: ee,
                  onAreaSelectionModeChange: F
                }
              ),
              /* @__PURE__ */ f.jsx(
                Bz,
                {
                  selectedMode: k,
                  areaSelectionMode: w,
                  selectedRoomsCount: C.size,
                  selectedZonesCount: M.length,
                  onClean: Io,
                  onPause: fe,
                  onResume: be,
                  onStop: ze,
                  onDock: rt
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ f.jsx(oN, { opened: A, onClose: fs }),
        /* @__PURE__ */ f.jsx(rN, { opened: H, onClose: sr }),
        /* @__PURE__ */ f.jsx(wN, { opened: j, onClose: ms }),
        ut && /* @__PURE__ */ f.jsx(XE, { message: ut, onClose: ue })
      ]
    }
  ) });
}
const NN = `.accordion{border-radius:.75rem;background:var(--card-bg, rgba(255, 255, 255, .8));overflow:hidden;margin-bottom:.5rem}.accordion__header{display:flex;align-items:center;justify-content:space-between;width:100%;padding:.875rem 1rem;background:none;border:none;cursor:pointer;color:var(--text-primary, #000);font-size:.9375rem;font-weight:500;text-align:left}[dir=rtl] .accordion__header{text-align:right}.accordion__header{transition:background-color .2s ease}.accordion__header:hover{background:var(--hover-bg, rgba(0, 0, 0, .03))}.accordion__header:active{background:var(--active-bg, rgba(0, 0, 0, .06))}.accordion__title-wrapper{display:flex;align-items:center;gap:.625rem}.accordion__icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.accordion__icon svg{width:1.25rem;height:1.25rem}.accordion__title{font-weight:500}.accordion__chevron{width:1.25rem;height:1.25rem;color:var(--text-secondary, #666);transition:transform .3s ease}.accordion__content{max-height:0;overflow:hidden;transition:max-height .3s ease}.accordion__content-inner{padding:0 1rem 1rem}.accordion--open .accordion__chevron{transform:rotate(180deg)}.accordion--open .accordion__content{max-height:1000px}.toggle{position:relative;display:inline-block;width:3.1875rem;height:1.9375rem}.toggle__input{opacity:0;width:0;height:0}.toggle__slider{position:absolute;cursor:pointer;inset:0;background-color:var(--surface-tertiary, #e0e0e0);transition:.4s;border-radius:1.9375rem}.toggle__knob{position:absolute;height:1.6875rem;width:1.6875rem;left:.125rem}[dir=rtl] .toggle__knob{left:auto;right:.125rem}.toggle__knob{bottom:.125rem;background-color:var(--surface-bg, white);transition:.4s;border-radius:50%;box-shadow:0 .125rem .25rem var(--card-shadow, rgba(0, 0, 0, .2))}.toggle__input:checked+.toggle__slider{background-color:var(--toggle-active);border:.125rem solid var(--toggle-active-border);box-shadow:0 0 0 .25rem var(--toggle-active-shadow-color)}.toggle__input:checked+.toggle__slider .toggle__knob{transform:translate(1.25rem)}[dir=rtl] .toggle__input:checked+.toggle__slider .toggle__knob{transform:translate(-1.25rem)}.toggle--disabled{opacity:.5;pointer-events:none}.circular-button{display:flex;flex-direction:column;align-items:center;gap:.5rem}.circular-button:hover:not(.circular-button--disabled){transform:translateY(-.125rem)}.circular-button--disabled{opacity:.5;pointer-events:none}.circular-button__circle{border-radius:50%;background:var(--surface-secondary, #f5f5f5);display:flex;align-items:center;justify-content:center;cursor:pointer;border:.0625rem solid var(--text-primary, black);transition:all .2s ease;color:var(--text-primary)}[dir=rtl] .circular-button__circle>:nth-child(2):not(:last-child){rotate:180deg}.circular-button__circle--small{width:3.5rem;height:3.5rem;font-size:1.5rem}.circular-button__circle--medium{width:4.5rem;height:4.5rem;font-size:1.75rem}.circular-button__circle--large{width:5.5rem;height:5.5rem;font-size:2rem}.circular-button__circle--selected{background:var(--toggle-active);border:.1875rem solid var(--toggle-active-border);box-shadow:0 0 0 .25rem var(--toggle-active-shadow-color);color:var(--text-primary)}.circular-button__circle:hover:not(.circular-button__circle--selected){background:var(--surface-tertiary, #ebebeb)}.circular-button__circle:active{transform:scale(.95)}.circular-button__icon{display:flex;align-items:center;justify-content:center}.circular-button__icon--svg{width:100%;height:100%;color:var(--text-primary, #1a1a1a)}.circular-button__icon--svg svg{width:100%;height:100%;display:block}.circular-button__circle--selected .circular-button__icon--svg{color:var(--text-primary-invert)}.circular-button__label{font-size:.8125rem;color:var(--text-primary, #1a1a1a);text-align:center;line-height:1.2}.modal{position:absolute;inset:20% 0 0;background:var(--surface-bg);border-top:1px solid var(--border-color);border-radius:1.125rem 1.125rem 0 0;padding:0 1.25rem 1.25rem;z-index:1000;max-height:80vh;overflow-y:hidden;color:var(--text-primary);box-shadow:0 -.5rem 1.5rem var(--card-shadow)}.modal::-webkit-scrollbar{display:none}.modal__backdrop{position:absolute;inset:0;background:var(--backdrop-bg);z-index:999;border-radius:var(--ha-card-border-radius, 1rem)}.modal__handle{width:2.25rem;height:.25rem;background:var(--handle-bg);border-radius:.125rem;margin:.75rem auto 1.125rem}.modal__content{height:90%}.segmented-control{display:flex;gap:.5rem;background:var(--surface-tertiary, #e8e8e8);border-radius:.75rem;padding:.25rem}.segmented-control--disabled{opacity:.5;pointer-events:none}.segmented-control__button{flex:1;border:none;border-radius:.625rem;padding:.75rem;font-size:.9375rem;font-weight:500;cursor:pointer;background-color:transparent;color:var(--text-primary, #1a1a1a);transition:all .2s}.segmented-control__button--active{background-color:var(--surface-bg, white);box-shadow:0 .125rem .25rem var(--card-shadow, rgba(0, 0, 0, .08))}.segmented-control__button:hover:not(.segmented-control__button--active){background-color:var(--surface-bg-hover, rgba(255, 255, 255, .5))}.toast{position:absolute;top:1rem;left:50%;transform:translate(-50%);background:var(--surface-bg);border:1px solid var(--border-color);border-radius:.625rem;padding:.625rem .875rem;display:flex;align-items:center;gap:.75rem;box-shadow:0 .25rem .75rem var(--card-shadow-hover);animation:toast-slide-down .18s ease-out;z-index:1000;max-width:90%}@keyframes toast-slide-down{0%{transform:translate(-50%) translateY(-.75rem);opacity:0}to{transform:translate(-50%) translateY(0);opacity:1}}.toast__message{color:var(--text-primary);font-size:.875rem;line-height:1.35}.toast__close{background:none;border:none;border-radius:.375rem;color:var(--text-secondary);font-size:1.25rem;cursor:pointer;padding:0;width:1.75rem;height:1.75rem;display:flex;align-items:center;justify-content:center;line-height:1;transition:color .16s ease,background-color .16s ease}.toast__close:hover{color:var(--text-primary);background:var(--surface-secondary)}.toast__close:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.error-boundary{display:flex;align-items:center;justify-content:center;min-height:200px;padding:1.5rem;background:var(--surface-bg, #f5f5f5);border-radius:.75rem}.error-boundary__content{text-align:center;max-width:300px}.error-boundary__icon{width:48px;height:48px;margin:0 auto 1rem;background:var(--error-color, #ff3b30);color:var(--text-primary-invert, #fff);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700}.error-boundary__title{margin:0 0 .5rem;font-size:1.125rem;font-weight:600;color:var(--text-primary, #1a1a1a)}.error-boundary__message{margin:0 0 1rem;font-size:.875rem;color:var(--text-secondary, #666);line-height:1.4}.error-boundary__retry{padding:.5rem 1rem;background:var(--accent-color, #007aff);color:var(--text-primary-invert, #fff);border:none;border-radius:.5rem;font-size:.875rem;font-weight:500;cursor:pointer;transition:background .2s ease}.error-boundary__retry:hover{background:var(--accent-color-hover, #0056b3)}.header{padding:1.125rem 1.25rem 0;text-align:center}.header__top{display:flex;justify-content:space-between;align-items:center;gap:.5rem}.header__title-wrapper{flex:1;min-width:0;text-align:center;padding-left:2.5rem}[dir=rtl] .header__title-wrapper{padding-left:0;padding-right:2.5rem}.header__settings-btn{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;flex-shrink:0;padding:0;background:transparent;border:1px solid transparent;color:var(--text-secondary, #64748b);cursor:pointer;border-radius:.625rem;transition:background .15s ease,border-color .15s ease,color .15s ease}.header__settings-btn svg{width:1.1875rem;height:1.1875rem}.header__settings-btn:hover{background:var(--surface-bg-hover);color:var(--text-primary, #111827)}.header__settings-btn:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.header__settings-btn:active{background:var(--surface-tertiary)}.header__title{margin:0;font-size:1.0625rem;font-weight:600;letter-spacing:-.015em;line-height:1.3;color:var(--text-primary, #111827);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.header__status{margin:.125rem 0 0;font-size:.8125rem;font-weight:500;line-height:1.3;color:var(--text-secondary, #64748b)}.header__status--error{color:var(--error-color, #ef4444)}.header__progress{margin:.625rem auto 0;max-width:13.5rem}.header__progress-bar{width:100%;height:.25rem;background-color:var(--surface-tertiary, #e8e8e8);border-radius:.25rem;overflow:hidden}.header__progress-fill{height:100%;background-color:var(--accent-color, #03a9f4);transition:width .25s ease}.header__progress-text{margin:.25rem 0 0;font-size:.75rem;color:var(--text-tertiary, #94a3b8);font-variant-numeric:tabular-nums}.header__stats{display:flex;justify-content:center;align-items:center;gap:1rem;padding:.5rem .75rem;margin-top:.75rem;border-radius:.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);font-size:.875rem;color:var(--text-primary, #111827)}.header__stat{display:flex;align-items:center;gap:.3125rem;white-space:nowrap}.header__stat-icon{display:flex;align-items:center;color:var(--accent-color)}.header__stat-icon svg{width:1.125rem;height:1.125rem}.header__stat-icon--cleaning-time,.header__stat-icon--area{display:flex}.header__stat-value{display:flex;font-weight:600;font-variant-numeric:tabular-nums;unicode-bidi:plaintext}.header__stat-value--cleaning-time{unicode-bidi:unset}.map-selector{display:flex;justify-content:center;padding:0 1.25rem}.map-selector__bar{display:inline-flex;align-items:center;gap:.375rem;max-width:100%}.map-selector__picker{min-width:0}.map-selector__button{display:inline-flex;align-items:center;gap:.4375rem;min-height:2.75rem;padding:.4375rem .875rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;color:var(--text-primary);font-size:.875rem;font-weight:500;white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease}.map-selector__button:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.map-selector__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-selector__button--open{background:var(--surface-bg-hover);border-color:var(--accent-color)}.map-selector__button--static{cursor:default;opacity:1}.map-selector__button--disabled{opacity:.55;cursor:not-allowed}.map-selector__sync-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;padding:0;flex-shrink:0;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,border-color .15s ease,color .15s ease}.map-selector__sync-btn:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color));color:var(--accent-color)}.map-selector__sync-btn:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-selector__sync-btn--syncing,.map-selector__sync-btn:disabled{color:var(--accent-color);cursor:default}.map-selector__icon{display:flex;align-items:center;color:var(--accent-color);flex-shrink:0}.map-selector__spinner{animation:map-selector-spin .85s linear infinite}.map-selector__label{max-width:11.5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector__chevron{color:var(--text-secondary);flex-shrink:0;transition:transform .15s ease}.map-selector__chevron--open{transform:rotate(180deg)}.modal.map-selector-modal{top:auto;max-height:86%;height:auto;display:flex;flex-direction:column;padding:0 1rem max(1rem,env(safe-area-inset-bottom));animation:map-selector-sheet-in .2s cubic-bezier(.16,1,.3,1)}.modal.map-selector-modal .modal__handle{flex-shrink:0;margin:.625rem auto .75rem}.modal.map-selector-modal .modal__content{height:auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.map-selector-modal__body{display:flex;flex-direction:column;min-height:0;max-height:100%;gap:.75rem}.map-selector-modal__header{display:flex;align-items:center;gap:.5rem;flex-shrink:0;padding-bottom:.5rem;border-bottom:1px solid var(--border-color)}.map-selector-modal__title-wrap{flex:1;min-width:0}.map-selector-modal__title{margin:0;font-size:1rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__subtitle{margin:.125rem 0 0;font-size:.75rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__icon-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;flex-shrink:0;padding:0;border:none;border-radius:.625rem;background:transparent;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease}.map-selector-modal__icon-btn:hover{background:var(--surface-bg-hover);color:var(--text-primary)}.map-selector-modal__icon-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__list{display:flex;flex-direction:column;gap:.5rem;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:.125rem 0 .25rem;max-height:24rem}.map-selector-modal__item{display:flex;align-items:center;gap:.75rem;min-height:4.75rem;padding:.5rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);transition:background .15s ease,border-color .15s ease}.map-selector-modal__item:hover{background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 40%,var(--border-color))}.map-selector-modal__item--selected{background:var(--accent-bg-secondary);border-color:var(--accent-color)}.map-selector-modal__item--expired{opacity:.74}.map-selector-modal__thumb-btn{position:relative;display:flex;align-items:center;justify-content:center;width:5.25rem;height:3.75rem;flex-shrink:0;padding:.25rem;border:1px solid color-mix(in srgb,var(--border-color) 80%,transparent);border-radius:.5rem;background:#12161e;overflow:hidden;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:border-color .15s ease,transform .15s ease}.map-selector-modal__thumb-btn:hover{border-color:var(--accent-color)}.map-selector-modal__thumb-btn:active{transform:scale(.97)}.map-selector-modal__thumb-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__thumb-img{width:100%;height:100%;object-fit:contain;display:block}.map-selector-modal__thumb-fallback{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.375rem;width:100%;height:100%;color:#94a3b8;font-size:.75rem;text-align:center;padding:.25rem}.map-selector-modal__thumb-fallback--expired{color:#94a3b8}.map-selector-modal__thumb-fallback--large{min-height:11rem;font-size:.8125rem}.map-selector-modal__select-btn{flex:1;min-width:0;min-height:3.25rem;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:.25rem;padding:.25rem 0;border:none;background:transparent;color:inherit;text-align:start;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.map-selector-modal__select-btn:focus-visible{outline:none;border-radius:.375rem;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__item-name{width:100%;font-size:.9375rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__item-meta{width:100%;font-size:.75rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__item-actions{display:flex;align-items:center;gap:.25rem;flex-shrink:0}.map-selector-modal__item-check{color:var(--accent-color);flex-shrink:0}.map-selector-modal__inspect-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;padding:0;border:none;border-radius:.5rem;background:transparent;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease}.map-selector-modal__inspect-btn:hover{background:var(--surface-bg-hover);color:var(--accent-color)}.map-selector-modal__inspect-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__inspect{display:flex;flex-direction:column;gap:.75rem;min-height:0;overflow-y:auto;overscroll-behavior:contain}.map-selector-modal__stage{display:flex;align-items:center;justify-content:center;width:100%;min-height:11.5rem;max-height:20rem;padding:.75rem;border:1px solid var(--border-color);border-radius:.75rem;background:#12161e;overflow:hidden;box-sizing:border-box}.map-selector-modal__stage-img{max-width:100%;max-height:18rem;width:auto;height:auto;object-fit:contain;display:block}.map-selector-modal__rooms-line{font-size:.8125rem;line-height:1.45;color:var(--text-secondary);text-align:center;padding:0 .25rem}.map-selector-modal__primary-cta{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;width:100%;min-height:3rem;padding:.625rem 1.25rem;border:none;border-radius:.75rem;background:var(--accent-color);color:var(--text-primary-invert);font-size:.9375rem;font-weight:600;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,transform .12s ease,opacity .15s ease}.map-selector-modal__primary-cta:hover:not(:disabled){background:var(--accent-color-hover)}.map-selector-modal__primary-cta:active:not(:disabled){transform:scale(.985)}.map-selector-modal__primary-cta:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__primary-cta--active,.map-selector-modal__primary-cta:disabled{background:var(--surface-secondary);color:var(--text-secondary);border:1px solid var(--border-color);cursor:default}@container dreame-card (min-width: 40rem){.modal.map-selector-modal{left:50%;right:auto;transform:translate(-50%);width:min(38rem,100% - 2rem);bottom:1rem;border:1px solid var(--border-color);border-radius:1rem;box-shadow:0 12px 32px var(--card-shadow-hover)}.map-selector-modal__list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.625rem}}@media(prefers-reduced-motion:reduce){.modal.map-selector-modal{animation:none}}@keyframes map-selector-sheet-in{0%{opacity:0;transform:translateY(1rem)}to{opacity:1;transform:translateY(0)}}@keyframes map-selector-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.mode-tabs{display:flex;gap:.25rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.25rem;margin-bottom:.75rem}.mode-tabs--disabled{opacity:.5;pointer-events:none}.mode-tabs__button{flex:1;display:flex;align-items:center;justify-content:center;min-height:2.375rem;border:1px solid transparent;border-radius:.5625rem;padding:.5rem .625rem;font-weight:500;font-size:.875rem;white-space:nowrap;cursor:pointer;transition:background-color .15s ease,color .15s ease,border-color .15s ease,box-shadow .15s ease;background-color:transparent;color:var(--text-secondary)}.mode-tabs__button-icon svg{scale:.5;color:var(--text-secondary)}.mode-tabs__button--active{background-color:var(--surface-bg);border-color:var(--border-color);color:var(--text-primary);font-weight:600;box-shadow:0 1px 3px var(--card-shadow)}.mode-tabs__button:hover:not(.mode-tabs__button--active):not(:disabled){background-color:var(--surface-bg-hover);color:var(--text-primary)}.mode-tabs__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.mode-tabs__button:disabled{cursor:not-allowed}.mode-tabs__area-select{position:relative;flex:1}.mode-tabs__area-select .mode-tabs__button{width:100%;gap:.25rem}.mode-tabs__chevron{width:.9375rem;height:.9375rem;transition:transform .15s ease}.mode-tabs__chevron--open{transform:rotate(180deg)}.mode-tabs__menu{position:absolute;inset-block-end:calc(100% + .375rem);inset-inline-end:0;z-index:20;min-width:9rem;padding:.25rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-bg);box-shadow:0 8px 24px var(--card-shadow-hover)}.mode-tabs__menu-item{width:100%;padding:.5625rem .75rem;border:0;border-radius:.5rem;background:transparent;color:var(--text-primary);font:inherit;font-size:.875rem;text-align:start;white-space:nowrap;cursor:pointer;transition:background .14s ease}.mode-tabs__menu-item:hover{background:var(--surface-bg-hover)}.mode-tabs__menu-item--active{background:var(--accent-bg-secondary);color:var(--accent-color);font-weight:600}.action-buttons{display:flex;gap:.625rem;margin-top:.75rem}.action-buttons__clean,.action-buttons__dock,.action-buttons__pause,.action-buttons__resume,.action-buttons__stop{flex:1;min-height:2.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.625rem .875rem;font-size:.9375rem;font-weight:600;white-space:nowrap;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.4375rem;transition:background .15s ease,border-color .15s ease,transform .15s ease,box-shadow .15s ease;color:var(--text-primary)}.action-buttons__clean:hover:not(:disabled),.action-buttons__dock:hover:not(:disabled),.action-buttons__pause:hover:not(:disabled),.action-buttons__resume:hover:not(:disabled),.action-buttons__stop:hover:not(:disabled){transform:translateY(-1px)}.action-buttons__clean:active:not(:disabled),.action-buttons__dock:active:not(:disabled),.action-buttons__pause:active:not(:disabled),.action-buttons__resume:active:not(:disabled),.action-buttons__stop:active:not(:disabled){transform:translateY(0)}.action-buttons__clean:focus-visible,.action-buttons__dock:focus-visible,.action-buttons__pause:focus-visible,.action-buttons__resume:focus-visible,.action-buttons__stop:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.action-buttons__clean:disabled,.action-buttons__dock:disabled,.action-buttons__pause:disabled,.action-buttons__resume:disabled,.action-buttons__stop:disabled{opacity:.5;cursor:not-allowed}.action-buttons__clean--selected,.action-buttons__dock--selected,.action-buttons__pause--selected,.action-buttons__resume--selected,.action-buttons__stop--selected{border-color:var(--toggle-active-border);box-shadow:0 4px 12px var(--accent-color-shadow-color)}.action-buttons__clean{color:var(--text-primary-invert);background:var(--accent-color);border-color:var(--accent-color)}.action-buttons__clean:hover:not(:disabled){background:var(--accent-color-hover);border-color:var(--accent-color-hover)}.action-buttons__pause{background:var(--accent-bg-secondary);color:var(--accent-color);border-color:color-mix(in srgb,var(--accent-color) 40%,transparent)}.action-buttons__pause:hover:not(:disabled){background:var(--accent-bg)}.action-buttons__resume{background:color-mix(in srgb,var(--success-color, #22c55e) 12%,transparent);color:var(--success-color, #22c55e);border-color:color-mix(in srgb,var(--success-color, #22c55e) 40%,transparent)}.action-buttons__resume:hover:not(:disabled){background:color-mix(in srgb,var(--success-color, #22c55e) 20%,transparent)}.action-buttons__stop{background:color-mix(in srgb,var(--error-color, #ef4444) 10%,transparent);color:var(--error-color, #ef4444);border-color:color-mix(in srgb,var(--error-color, #ef4444) 38%,transparent)}.action-buttons__stop:hover:not(:disabled){background:color-mix(in srgb,var(--error-color, #ef4444) 18%,transparent)}.action-buttons__dock{background:var(--surface-secondary);color:var(--text-primary);border-color:var(--border-color)}.action-buttons__dock:hover:not(:disabled){background:var(--surface-bg-hover)}.cleaning-mode-button-wrapper{margin:.25rem 1.25rem 0;width:calc(100% - 2.5rem);display:flex;align-items:center;gap:.5rem}.cleaning-mode-button-wrapper__repeats,.cleaning-mode-button-wrapper__shortcuts{background:var(--surface-secondary);color:var(--accent-color);border:1px solid var(--border-color);border-radius:.75rem;width:2.75rem;height:2.75rem;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.875rem;font-weight:600;font-variant-numeric:tabular-nums;flex-shrink:0;transition:background .15s ease,border-color .15s ease,transform .15s ease}.cleaning-mode-button-wrapper__repeats:hover:not(:disabled),.cleaning-mode-button-wrapper__shortcuts:hover:not(:disabled){background:var(--accent-bg-secondary);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.cleaning-mode-button-wrapper__repeats:focus-visible,.cleaning-mode-button-wrapper__shortcuts:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.cleaning-mode-button-wrapper__repeats:active:not(:disabled),.cleaning-mode-button-wrapper__shortcuts:active:not(:disabled){transform:scale(.96)}.cleaning-mode-button-wrapper__repeats:disabled,.cleaning-mode-button-wrapper__shortcuts:disabled{opacity:.5;cursor:not-allowed}.cleaning-mode-button-wrapper__shortcuts{font-size:1rem}.cleaning-mode-button-wrapper__shortcuts svg{scale:.8}.cleaning-mode-button{flex:1;min-width:0;min-height:2.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.5rem .875rem .5rem .5rem;color:var(--text-primary);font-weight:500;font-size:.875rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:.5rem;transition:background .15s ease,border-color .15s ease,transform .15s ease}.cleaning-mode-button:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 40%,var(--border-color))}.cleaning-mode-button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.cleaning-mode-button:active:not(:disabled){transform:scale(.99)}.cleaning-mode-button--disabled,.cleaning-mode-button:disabled{opacity:.5;cursor:not-allowed;pointer-events:none}.cleaning-mode-button__content{display:flex;align-items:center;min-width:0}.cleaning-mode-button__icon{scale:.7;display:flex;flex-shrink:0}.cleaning-mode-button__text{font-weight:500;font-size:.8125rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cleaning-mode-button__arrow{font-size:1.125rem;color:var(--text-tertiary);flex-shrink:0}.vacuum-position-marker{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:10}.vacuum-position-marker__bg{fill:var(--vacuum-marker-bg, rgba(255, 255, 255, .9));stroke:var(--vacuum-marker-stroke, #4caf50);stroke-width:2;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}.vacuum-position-marker__icon{fill:var(--vacuum-marker-color, #4caf50)}.vacuum-position-marker--cleaning .vacuum-position-marker__bg{animation:vacuum-pulse 1.5s ease-in-out infinite}.charger-marker{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5}.charger-marker__bg{fill:var(--charger-marker-bg, rgba(255, 255, 255, .9));stroke:var(--charger-marker-stroke, #ffc107);stroke-width:2;filter:drop-shadow(0 1px 3px rgba(0,0,0,.25))}.charger-marker__icon{fill:var(--charger-marker-color, #ffc107)}@keyframes vacuum-pulse{0%{opacity:1}50%{opacity:.7}to{opacity:1}}.vacuum-map{position:relative;margin:0 1.25rem;border-radius:.875rem;overflow:hidden;background:var(--surface-secondary);border:1px solid var(--border-color);min-height:18.75rem;display:flex;align-items:center;justify-content:center;--map-max-height-fallback: none}.vacuum-map--locked .react-transform-wrapper{touch-action:pan-y}.vacuum-map__content{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.vacuum-map__image{display:block;width:100%;height:auto;max-height:var(--map-max-height, var(--map-max-height-fallback, none));object-fit:contain;border-radius:.875rem;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;transition:opacity .18s ease}.vacuum-map__image--switching{opacity:.45}.vacuum-map__placeholder{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:2rem 1.25rem;color:var(--text-secondary);text-align:center;font-size:.875rem}.vacuum-map__placeholder-icon{color:var(--text-tertiary)}.vacuum-map__placeholder-title{margin:0;font-weight:500;color:var(--text-primary)}.vacuum-map__placeholder small{font-size:.75rem;color:var(--text-tertiary)}.vacuum-map__switching{position:absolute;inset-inline-start:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:.5rem;padding:.5rem .875rem;border-radius:.625rem;background:color-mix(in srgb,var(--surface-bg) 92%,transparent);border:1px solid var(--border-color);box-shadow:0 4px 16px var(--card-shadow-hover);color:var(--text-primary);font-size:.8125rem;font-weight:500;white-space:nowrap;pointer-events:none;z-index:12}.vacuum-map__switching-spinner{color:var(--accent-color);animation:vacuum-map-spin .85s linear infinite}.vacuum-map__overlay{position:absolute;inset-inline:.75rem;bottom:.75rem;background:color-mix(in srgb,var(--surface-bg) 88%,transparent);border:1px solid var(--border-color);border-radius:.625rem;padding:.375rem .75rem;width:fit-content;max-width:calc(100% - 1.5rem);margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:500;color:var(--text-secondary);text-align:center;pointer-events:none;z-index:4}.vacuum-map__zone-bar{position:absolute;inset-inline:.75rem;bottom:.75rem;background:color-mix(in srgb,var(--surface-bg) 92%,transparent);border:1px solid var(--border-color);border-radius:.625rem;padding:.375rem .625rem;width:fit-content;max-width:calc(100% - 1.5rem);margin:0 auto;display:flex;align-items:center;justify-content:center;gap:.625rem;box-shadow:0 2px 10px var(--card-shadow);z-index:12}.vacuum-map__zone-bar-hint{font-size:.75rem;font-weight:500;color:var(--text-secondary);text-align:center;line-height:1.3}.vacuum-map__zone-bar-clear{display:inline-flex;align-items:center;gap:.25rem;padding:.25rem .5rem;border-radius:.375rem;border:1px solid color-mix(in srgb,var(--error-color, #ef4444) 35%,transparent);background:color-mix(in srgb,var(--error-color, #ef4444) 10%,transparent);color:var(--error-color, #ef4444);font-size:.75rem;font-weight:600;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease}.vacuum-map__zone-bar-clear:hover{background:color-mix(in srgb,var(--error-color, #ef4444) 18%,transparent);border-color:color-mix(in srgb,var(--error-color, #ef4444) 55%,transparent)}.vacuum-map__zone-bar-clear:focus-visible{outline:2px solid var(--error-color, #ef4444);outline-offset:2px}.vacuum-map__cycles{position:absolute;right:1rem}[dir=rtl] .vacuum-map__cycles{right:auto;left:1rem}.vacuum-map__cycles{bottom:1rem;width:2.5rem;height:2.5rem;border-radius:.375rem}.vacuum-map__zone{position:absolute;border:2px solid var(--accent-color);background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--accent-color) 20%,transparent),color-mix(in srgb,var(--accent-color) 20%,transparent) .5rem,color-mix(in srgb,var(--accent-color) 6%,transparent) .5rem 1rem);pointer-events:auto;border-radius:.5rem;box-shadow:0 2px 10px var(--accent-shadow);touch-action:none;-webkit-user-select:none;user-select:none;box-sizing:border-box}.vacuum-map__zone--movable{cursor:grab}.vacuum-map__zone--active{cursor:grabbing;border-width:2.5px;box-shadow:0 4px 16px var(--accent-shadow);z-index:6}.vacuum-map__zone--draft{border-style:dashed;pointer-events:none;opacity:.9}.vacuum-map__zone--nogo{border-color:var(--error-color, #ef4444);background:repeating-linear-gradient(45deg,#ef444438,#ef444438 .5rem,#ef44440f .5rem 1rem);box-shadow:0 2px 10px #ef44444d}.vacuum-map__zone--nogo .vacuum-map__zone-handle,.vacuum-map__zone--nogo .vacuum-map__zone-corner{background:var(--error-color, #ef4444)}.vacuum-map__zone--nogo .vacuum-map__zone-badge{background:color-mix(in srgb,var(--error-color, #ef4444) 88%,#000)}.vacuum-map__zone--nomop{border-color:var(--warning-color, #f59e0b);background:repeating-linear-gradient(45deg,#f59e0b38,#f59e0b38 .5rem,#f59e0b0f .5rem 1rem);box-shadow:0 2px 10px #f59e0b4d}.vacuum-map__zone--nomop .vacuum-map__zone-handle,.vacuum-map__zone--nomop .vacuum-map__zone-corner{background:var(--warning-color, #f59e0b)}.vacuum-map__zone--nomop .vacuum-map__zone-badge{background:color-mix(in srgb,var(--warning-color, #f59e0b) 88%,#000)}.vacuum-map__zone-badge{position:absolute;top:.375rem;left:.375rem}[dir=rtl] .vacuum-map__zone-badge{left:auto;right:.375rem}.vacuum-map__zone-badge{transform-origin:top left;display:inline-flex;align-items:center;gap:.3125rem;padding:.125rem .4375rem;border-radius:.3125rem;background:color-mix(in srgb,var(--accent-color) 90%,#000);color:var(--text-primary-invert);font-size:.6875rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.25;white-space:nowrap;pointer-events:none;box-shadow:0 1px 4px #00000040}.vacuum-map__zone-badge-index{font-weight:700}.vacuum-map__zone-badge-size{opacity:.92;font-weight:500}.vacuum-map__picture-frame{position:absolute;pointer-events:none}.vacuum-map__zone-container{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:auto;touch-action:none}.vacuum-map__zone-container--drawable{cursor:crosshair}.vacuum-map__zone-handle{position:absolute;background:var(--accent-color);border:2px solid var(--text-primary-invert);border-radius:.25rem;pointer-events:auto;box-shadow:0 1px 4px var(--handle-shadow);transition:background .15s ease;z-index:10;touch-action:none}.vacuum-map__zone-handle:before{content:"";position:absolute;inset:-.625rem}.vacuum-map__zone-handle:hover,.vacuum-map__zone-handle:active{background:var(--accent-color-hover)}.vacuum-map__zone-handle--top,.vacuum-map__zone-handle--bottom{width:2rem;height:.4375rem;left:50%;cursor:ns-resize}.vacuum-map__zone-handle--top{top:-.25rem}.vacuum-map__zone-handle--bottom{bottom:-.25rem}.vacuum-map__zone-handle--left,.vacuum-map__zone-handle--right{width:.4375rem;height:2rem;top:50%;cursor:ew-resize}.vacuum-map__zone-handle--left{left:-.25rem}[dir=rtl] .vacuum-map__zone-handle--left{left:auto;right:-.25rem}.vacuum-map__zone-handle--right{right:-.25rem}[dir=rtl] .vacuum-map__zone-handle--right{right:auto;left:-.25rem}.vacuum-map__zone-corner{position:absolute;width:.75rem;height:.75rem;border-radius:50%;background:var(--accent-color);border:2px solid var(--text-primary-invert);box-shadow:0 1px 4px var(--handle-shadow);pointer-events:auto;touch-action:none;z-index:11;transition:background .15s ease}.vacuum-map__zone-corner:before{content:"";position:absolute;inset:-.625rem}.vacuum-map__zone-corner:hover,.vacuum-map__zone-corner:active{background:var(--accent-color-hover)}.vacuum-map__zone-corner--nw{top:-.4375rem;left:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--nw{left:auto;right:-.4375rem}.vacuum-map__zone-corner--nw{cursor:nwse-resize}.vacuum-map__zone-corner--sw{bottom:-.4375rem;left:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--sw{left:auto;right:-.4375rem}.vacuum-map__zone-corner--sw{cursor:nesw-resize}.vacuum-map__zone-corner--se{bottom:-.4375rem;right:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--se{right:auto;left:-.4375rem}.vacuum-map__zone-corner--se{cursor:nwse-resize}.vacuum-map__zone-clear{position:absolute;top:-.75rem;right:-.75rem}[dir=rtl] .vacuum-map__zone-clear{right:auto;left:-.75rem}.vacuum-map__zone-clear{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--error-color, #ef4444);color:var(--text-primary-invert);border:2px solid var(--text-primary-invert);cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px var(--error-shadow);transition:background .15s ease;line-height:1;padding:0;z-index:12}.vacuum-map__zone-clear:before{content:"";position:absolute;inset:-.5rem}.vacuum-map__zone-clear:hover,.vacuum-map__zone-clear:active{background:var(--error-color-hover)}.vacuum-map__zone-clear:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.vacuum-map__room-segments{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}.vacuum-map__room-segments path{pointer-events:auto}.vacuum-map__room-segment{cursor:pointer;transition:fill .15s ease,stroke .15s ease}.vacuum-map__room-segment:hover:not(.vacuum-map__room-segment--selected){fill:#ffffff2e;stroke:#ffffffe6;stroke-width:3}.vacuum-map__room-segment--selected{fill:var(--accent-bg);stroke:var(--accent-color);stroke-width:3}.vacuum-map__room-segment--selected:hover{fill:var(--accent-bg-hover)}.vacuum-map__rooms{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}.vacuum-map__room{position:absolute;transform:translate(-50%,-50%);width:2rem;height:2rem;border-radius:50%;background:var(--surface-bg);border:2px solid var(--border-color);display:flex;align-items:center;justify-content:center;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--text-primary);cursor:pointer;pointer-events:auto;transition:transform .15s ease,background .15s ease,border-color .15s ease;box-shadow:0 2px 6px var(--card-shadow);z-index:2}.vacuum-map__room:hover{transform:translate(-50%,-50%) scale(1.08);border-color:var(--accent-color)}.vacuum-map__room--selected{background:var(--accent-color);color:var(--text-primary-invert);border-color:var(--accent-color);box-shadow:0 2px 8px var(--accent-shadow)}.vacuum-map__room--selected:hover{transform:translate(-50%,-50%) scale(1.08)}.vacuum-map__saved-zones-layer{position:absolute;inset:0;pointer-events:none;z-index:9}.vacuum-map__saved-zone{position:absolute;border-radius:.375rem;pointer-events:none;display:flex;align-items:flex-start;justify-content:space-between;padding:.25rem;box-sizing:border-box}.vacuum-map__saved-zone--nogo{border:2px dashed var(--error-color, #ef4444);background:repeating-linear-gradient(45deg,#ef44442e,#ef44442e .5rem,#ef44440a .5rem 1rem)}.vacuum-map__saved-zone--nomop{border:2px dashed var(--warning-color, #f59e0b);background:repeating-linear-gradient(45deg,#f59e0b2e,#f59e0b2e .5rem,#f59e0b0a .5rem 1rem)}.vacuum-map__saved-zone--wall{height:0;padding:0;border:0;border-top:3px dashed #3b82f6;border-radius:0;background:none;transform-origin:0 50%;justify-content:center}.vacuum-map__saved-zone--wall .vacuum-map__saved-zone-badge{position:absolute;left:50%;bottom:.25rem;pointer-events:none}.vacuum-map__saved-zone--wall .vacuum-map__saved-zone-delete{position:absolute;left:50%;top:0}.vacuum-map__saved-zone-badge{font-size:.6875rem;font-weight:700;padding:.125rem .375rem;border-radius:.25rem;background:#0f172ac7;color:#fff;-webkit-user-select:none;user-select:none;line-height:1.25;white-space:nowrap}.vacuum-map__saved-zone-delete{position:relative;width:1.375rem;height:1.375rem;border-radius:50%;background:var(--error-color, #ef4444);color:#fff;border:1.5px solid #fff;cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;line-height:1;padding:0;transition:background .15s ease,opacity .15s ease;box-shadow:0 1px 4px #00000059}.vacuum-map__saved-zone-delete:before{content:"";position:absolute;inset:-.5rem}.vacuum-map__saved-zone-delete:hover{background:var(--error-color-hover, #dc2626)}.vacuum-map__saved-zone-delete:disabled{opacity:.5;cursor:wait}.vacuum-map__saved-zone-delete:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}@keyframes vacuum-map-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.room-list-view{position:absolute;inset:0;background:var(--surface-bg);border-radius:.75rem;display:flex;flex-direction:column;overflow:hidden}.room-list-view__header{padding:.75rem 3.5rem .75rem 1rem}[dir=rtl] .room-list-view__header{padding-right:0;padding-left:3.5rem}.room-list-view__header{padding-left:1rem}[dir=rtl] .room-list-view__header{padding-left:0;padding-right:1rem}.room-list-view__header{font-size:.8125rem;font-weight:500;color:var(--text-secondary);background:var(--surface-secondary);border-bottom:1px solid var(--border-color);flex-shrink:0}.room-list-view__list{flex:1;overflow-y:auto;padding:.5rem;display:flex;flex-direction:column;gap:.375rem}.room-list-view__list::-webkit-scrollbar{width:.25rem}.room-list-view__list::-webkit-scrollbar-track{background:transparent}.room-list-view__list::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:.125rem}.room-list-view__empty{flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-tertiary);font-size:.875rem}.room-list-view__item{display:flex;align-items:center;gap:.75rem;min-height:2.75rem;padding:.625rem .875rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .12s ease;width:100%;text-align:left}[dir=rtl] .room-list-view__item{text-align:right}.room-list-view__item:hover{background:var(--surface-tertiary);border-color:var(--text-tertiary)}.room-list-view__item:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-list-view__item:active{transform:scale(.99)}.room-list-view__item--selected,.room-list-view__item--selected:hover{background:var(--accent-bg-transparent);border-color:var(--accent-color)}.room-list-view__item-name{flex:1;font-size:.875rem;font-weight:500;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.room-list-view__item-check{width:1.5rem;height:1.5rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--accent-color)}.room-list-view__item-order{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--accent-color);color:#fff;font-size:.75rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1}.map-controls{position:absolute;top:.625rem;right:.625rem}[dir=rtl] .map-controls{right:auto;left:.625rem}.map-controls{display:flex;flex-direction:column;gap:.3125rem;z-index:3}.map-controls__button{width:2.375rem;height:2.375rem;border-radius:.625rem;background:color-mix(in srgb,var(--surface-bg, #fff) 94%,transparent);border:1px solid var(--border-color);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text-primary);box-shadow:0 2px 8px var(--card-shadow);transition:background .15s ease,border-color .15s ease,color .15s ease,transform .15s ease}.map-controls__button:hover{background:var(--surface-secondary);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.map-controls__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-controls__button:active{transform:scale(.95)}.map-controls__button svg{transition:transform .15s ease}.map-controls__button--lock{margin-top:.1875rem}.map-controls__button--locked{background:var(--accent-color);border-color:var(--accent-color);color:var(--text-primary-invert)}.map-controls__button--locked:hover{background:var(--accent-color-hover);border-color:var(--accent-color-hover)}.room-labels{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}.room-labels__group--selected{filter:drop-shadow(0 2px 5px rgba(15,23,42,.25))}.room-labels__bg{fill:var(--room-label-bg, rgba(15, 23, 42, .78))}.room-labels__bg--selected{fill:var(--surface-bg, #ffffff);stroke:var(--accent-color, #4f46e5)}.room-labels__text{fill:var(--room-label-color, #ffffff);font-weight:600;font-family:inherit}.room-labels__text--selected{fill:var(--text-primary, #0f172a)}.room-labels__badge{fill:var(--accent-color, #4f46e5)}.room-labels__badge-text{fill:#fff;font-weight:700;font-family:inherit}.room-labels__badge-check{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round}.cleaning-mode-modal{height:100%}.cleaning-mode-modal__header{margin-bottom:1.25rem}.cleaning-mode-modal__content-wrapper{height:calc(100% - 4rem);overflow-y:auto;width:100%;overflow-x:hidden}.cleaning-mode-modal__content-wrapper::-webkit-scrollbar{display:none}.cleaning-mode-modal__section{margin-bottom:1.375rem}.cleaning-mode-modal__section-title{font-size:.9375rem;color:var(--text-primary);font-weight:600;margin:0 0 .75rem}.cleaning-mode-modal__section-header{display:flex;align-items:center;gap:.375rem;margin-bottom:.75rem}.cleaning-mode-modal__help-icon{display:inline-flex;align-items:center;justify-content:center;width:1rem;height:1rem;border-radius:50%;border:1px solid var(--text-tertiary);font-size:.6875rem;color:var(--text-tertiary);font-weight:600}.cleaning-mode-modal__room-map{background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:1rem;display:flex;align-items:center;justify-content:center;min-height:7.5rem}.cleaning-mode-modal__placeholder{font-size:.8125rem;color:var(--text-tertiary)}.cleaning-mode-modal__mode-grid{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}.cleaning-mode-modal__mode-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__mode-card{position:relative;border:1px solid var(--border-color);border-radius:.75rem;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;background:var(--surface-secondary);padding:1.25rem .875rem;transition:border-color .16s ease,background-color .16s ease,box-shadow .16s ease}.cleaning-mode-modal__mode-card:hover:not(.cleaning-mode-modal__mode-card--disabled){border-color:var(--text-tertiary);background:var(--surface-tertiary)}.cleaning-mode-modal__mode-card:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.cleaning-mode-modal__mode-card--selected{border:2px solid var(--accent-color);background:var(--accent-bg-transparent);box-shadow:0 0 0 2px var(--accent-color-shadow-color)}.cleaning-mode-modal__mode-card--selected:hover:not(.cleaning-mode-modal__mode-card--disabled){border-color:var(--accent-color);background:var(--accent-bg-transparent)}.cleaning-mode-modal__mode-card--disabled{cursor:not-allowed;opacity:.5}.cleaning-mode-modal__mode-icon{border-radius:50%;margin-bottom:.625rem;display:flex;align-items:center;justify-content:center;font-size:1.625rem}[dir=rtl] .cleaning-mode-modal__mode-icon--mop-after>:nth-child(2),[dir=rtl] .cleaning-mode-modal__mode-icon--vac-mop>:nth-child(2){rotate:180deg}.cleaning-mode-modal__mode-label{font-size:.875rem;font-weight:500;color:var(--text-primary)}.cleaning-mode-modal__mode-checkmark{position:absolute;top:.625rem;right:.625rem}[dir=rtl] .cleaning-mode-modal__mode-checkmark{right:auto;left:.625rem}.cleaning-mode-modal__mode-checkmark{width:1.375rem;height:1.375rem;border-radius:50%;background:var(--accent-color);display:flex;align-items:center;justify-content:center;box-shadow:0 .125rem .25rem var(--handle-shadow);color:var(--text-primary-invert);font-size:.8125rem}.cleaning-mode-modal__horizontal-scroll{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:1.5rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar{height:.25rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-track{background:var(--surface-secondary);border-radius:.125rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:.125rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-thumb:hover{background:var(--border-color)}.cleaning-mode-modal__mode-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__mode-option-label{font-size:.75rem;color:var(--text-secondary);text-align:center;line-height:1.2}.cleaning-mode-modal__power-grid{display:flex;justify-content:flex-start;gap:1.5rem;overflow-x:auto;padding:.5rem .375rem}.cleaning-mode-modal__power-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__power-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__power-label{font-size:.8125rem;color:var(--text-primary);text-align:center}.cleaning-mode-modal__max-plus{background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.875rem 1rem}.cleaning-mode-modal__max-plus-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:.375rem}.cleaning-mode-modal__max-plus-title{font-size:.9375rem;color:var(--text-primary);font-weight:500}.cleaning-mode-modal__max-plus-description{font-size:.8125rem;color:var(--text-tertiary);margin:0;line-height:1.4}.cleaning-mode-modal__slider-container{position:relative;padding:0 .5rem;margin-bottom:.75rem}.cleaning-mode-modal__slider-container--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__slider-wrapper{position:relative;padding-top:2rem}.cleaning-mode-modal__slider{width:100%;height:.375rem;border-radius:.1875rem;outline:none;-webkit-appearance:none;appearance:none;cursor:pointer}.cleaning-mode-modal__slider:focus-visible{outline:2px solid var(--accent-color);outline-offset:4px}.cleaning-mode-modal__slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent-color);cursor:pointer;box-shadow:0 .125rem .25rem var(--handle-shadow)}.cleaning-mode-modal__slider::-moz-range-thumb{width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent-color);cursor:pointer;border:none;box-shadow:0 .125rem .25rem var(--handle-shadow)}.cleaning-mode-modal__slider-tooltip{position:absolute;top:-.5rem;transform:translate(-50%);background:var(--accent-color);color:var(--text-primary-invert);padding:.25rem .5rem;border-radius:.375rem;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;box-shadow:0 .125rem .375rem var(--handle-shadow)}[dir=rtl] .cleaning-mode-modal__slider-tooltip{transform:translate(50%)}.cleaning-mode-modal__slider-tooltip:after{content:"";position:absolute;top:100%;left:50%;transform:translate(-50%);width:0;height:0;border-left:.3125rem solid transparent;border-right:.3125rem solid transparent;border-top:.3125rem solid var(--accent-color)}.cleaning-mode-modal__slider-value{position:absolute;top:-2rem;transform:translate(-50%);background:var(--accent-color);border-radius:50%;width:2.25rem;height:2.25rem;display:flex;align-items:center;justify-content:center;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--text-primary-invert);box-shadow:0 .125rem .375rem var(--accent-color-shadow-color);pointer-events:none}.cleaning-mode-modal__slider-labels{display:flex;justify-content:space-between;padding:0 .5rem;margin-top:1.25rem}.cleaning-mode-modal__slider-label{font-size:.8125rem}.cleaning-mode-modal__slider-label--inactive{color:var(--text-tertiary)}.cleaning-mode-modal__slider-label--active{color:var(--text-primary);font-weight:500}.cleaning-mode-modal__setting{display:flex;align-items:center;justify-content:space-between;padding:.875rem 1rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;margin-bottom:.75rem}.cleaning-mode-modal__setting--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__setting--clickable{cursor:pointer;transition:background-color .16s ease,border-color .16s ease}.cleaning-mode-modal__setting--clickable:hover{background:var(--surface-tertiary)}.cleaning-mode-modal__setting--clickable:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.cleaning-mode-modal__setting--clickable:active{background:var(--surface-tertiary)}.cleaning-mode-modal__setting-label{font-size:.9375rem;color:var(--text-primary)}.cleaning-mode-modal__setting-value{display:flex;align-items:center;gap:.5rem;font-size:.875rem;color:var(--text-secondary)}.cleaning-mode-modal__setting-arrow{font-size:1.125rem;color:var(--text-tertiary)}.cleaning-mode-modal__route-grid{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:1.5rem}.cleaning-mode-modal__route-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__route-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__route-label{font-size:.8125rem;color:var(--text-primary);text-align:center}.customize-mode{display:flex;flex-direction:column;gap:.5rem}.customize-mode__empty{display:flex;align-items:center;justify-content:center;padding:2rem;color:var(--text-secondary);font-size:.875rem}.customize-mode__empty p{margin:0}.customize-mode__room-accordions{display:flex;flex-direction:column;gap:.25rem}.customize-mode__badges{display:flex;gap:.25rem}.customize-mode__badge{display:inline-flex;align-items:center;justify-content:center;min-width:1.25rem;padding:.125rem .25rem;border-radius:.25rem;background:var(--accent-bg);font-size:.8rem;font-weight:600;color:var(--accent-color);text-transform:uppercase}.customize-mode__badge:nth-child(3){text-transform:unset}.customize-mode__room-settings-content{display:flex;flex-direction:column;gap:1rem}.customize-mode__setting-group{display:flex;flex-direction:column;gap:.5rem}.customize-mode__setting-label{font-size:.75rem;font-weight:500;color:var(--text-secondary)}.customize-mode__options{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:2rem}.customize-mode__options--pills{gap:1rem}.customize-mode__option{display:flex;flex-direction:column;align-items:center;gap:2rem}.customize-mode__option-label{font-size:.8rem;color:var(--text-secondary);text-align:center}.customize-mode__pill{padding:.375rem .75rem;border:1.5px solid var(--surface-border);border-radius:1.25rem;background:var(--surface-bg);color:var(--text-secondary);font-size:1rem;font-weight:500;cursor:pointer;transition:all .15s ease;min-width:3.5rem}.customize-mode__pill:hover{border-color:var(--accent-color);background:var(--accent-bg-secondary)}.customize-mode__pill--selected{border-color:var(--accent-color);background:var(--accent-color);color:var(--text-primary-invert)}.customize-mode__pill--cycle{font-weight:600}.customize-mode__wetness-slider{display:flex;flex-direction:column;gap:.25rem}.room-selection-display{display:flex;flex-direction:column;gap:.5rem;padding:.625rem .75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;margin-bottom:.75rem;font-size:.8125rem;line-height:1.35;color:var(--text-primary)}.room-selection-display__top{display:flex;align-items:center;justify-content:space-between;gap:.625rem;flex-wrap:wrap}.room-selection-display__label{flex:1;min-width:8rem;font-size:.75rem;font-weight:500;color:var(--text-secondary)}.room-selection-display__order-toggle{display:inline-flex;align-items:center;gap:.375rem;min-height:2.25rem;padding:.375rem .75rem;border-radius:.5rem;border:1px solid var(--border-color);background:var(--surface-bg);color:var(--text-secondary);font-size:.75rem;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:background-color .16s ease,border-color .16s ease,color .16s ease}.room-selection-display__order-toggle:hover:not(:disabled){border-color:var(--accent-color);color:var(--text-primary)}.room-selection-display__order-toggle:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-selection-display__order-toggle:disabled{opacity:.55;cursor:default}.room-selection-display__order-toggle--active{background:var(--accent-bg-transparent);border-color:var(--accent-color);color:var(--accent-color)}.room-selection-display__order-toggle--active:hover:not(:disabled){color:var(--accent-color)}.room-selection-display__sequence{display:flex;align-items:center;flex-wrap:wrap;gap:.375rem}.room-selection-display__arrow{color:var(--text-tertiary);flex-shrink:0}.room-selection-display__chip{display:inline-flex;align-items:center;gap:.375rem;min-height:1.875rem;padding:.25rem .5rem;border-radius:.5rem;background:var(--accent-bg-transparent);border:1px solid color-mix(in srgb,var(--accent-color) 32%,transparent);color:var(--text-primary);font-size:.75rem;font-weight:500;font-family:inherit}.room-selection-display__chip--interactive{cursor:pointer;transition:background-color .14s ease,border-color .14s ease}.room-selection-display__chip--interactive:hover{border-color:var(--accent-color)}.room-selection-display__chip--interactive:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-selection-display__badge{width:1.1875rem;height:1.1875rem;border-radius:50%;background:var(--accent-color);color:#fff;font-size:.6875rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1;flex-shrink:0}.room-selection-display__chip-name{max-width:10rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.room-selection-display__chip-remove{color:var(--text-tertiary);flex-shrink:0}.shortcuts-modal{display:flex;flex-direction:column;min-height:0;height:100%}.shortcuts-modal-sheet{top:auto;height:min(80vh,34rem);min-height:22rem}.shortcuts-modal-sheet .modal__content{min-height:0}.shortcuts-modal__header{display:flex;align-items:center;gap:.75rem;margin-bottom:1rem}.shortcuts-modal__title,.shortcuts-modal__count{margin:0}.shortcuts-modal__title{color:var(--text-primary);font-size:1.25rem;font-weight:650}.shortcuts-modal__count{margin-top:.125rem;color:var(--text-tertiary);font-size:.75rem}.shortcuts-modal__back,.shortcuts-modal__menu-toggle{display:grid;place-items:center;padding:0;border:0;background:transparent;color:var(--text-secondary);cursor:pointer}.shortcuts-modal__back:hover:not(:disabled),.shortcuts-modal__menu-toggle:hover:not(:disabled){color:var(--text-primary);background:var(--surface-bg-hover)}.shortcuts-modal__back:disabled,.shortcuts-modal__menu-toggle:disabled{cursor:not-allowed;opacity:.45}.shortcuts-modal__back svg,.shortcuts-modal__menu-toggle svg{width:1.125rem;height:1.125rem}.shortcuts-modal__back{width:2rem;height:2rem;border-radius:50%}[dir=rtl] .shortcuts-modal__back svg{transform:rotate(180deg)}.shortcuts-modal__empty{display:grid;place-items:center;min-height:12rem;padding:2rem 1.5rem;text-align:center;color:var(--text-secondary)}.shortcuts-modal__empty p{margin:0;color:var(--text-primary)}.shortcuts-modal__empty-hint{max-width:24rem;font-size:.8125rem;color:var(--text-tertiary)}.shortcuts-modal__grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.75rem;min-height:0;padding:.125rem;overflow-y:auto}.shortcuts-modal__card{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:.75rem;min-width:0;padding:1rem;border:.0625rem solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);transition:border-color .2s ease,transform .2s ease,box-shadow .2s ease}.shortcuts-modal__card:hover{border-color:var(--accent-color);transform:translateY(-.0625rem);box-shadow:0 .25rem .75rem var(--card-shadow)}.shortcuts-modal__card-icon{display:grid;place-items:center;width:2.5rem;height:2.5rem;border-radius:.75rem;background:var(--accent-bg);color:var(--accent-color)}.shortcuts-modal__card-icon svg{width:1.25rem;height:1.25rem;fill:currentcolor}.shortcuts-modal__card-name{min-height:2.5em;margin:0;overflow-wrap:anywhere;color:var(--text-primary);font-size:.9375rem;font-weight:600;line-height:1.25}.shortcuts-modal__start{display:flex;align-items:center;justify-content:center;gap:.375rem;width:100%;margin-top:auto;padding:.5rem .75rem;border:0;border-radius:.625rem;background:var(--accent-color);color:var(--text-primary-invert);font:inherit;font-size:.8125rem;font-weight:600;cursor:pointer}.shortcuts-modal__start:hover:not(:disabled){background:var(--accent-color-hover)}.shortcuts-modal__start:disabled{cursor:not-allowed;opacity:.5}.shortcuts-modal__start svg{width:.875rem;height:.875rem;fill:currentcolor}.shortcuts-modal__menu-wrapper{position:absolute;inset-block-start:.625rem;inset-inline-end:.625rem}.shortcuts-modal__menu-toggle{width:1.875rem;height:1.875rem;border-radius:50%}.shortcuts-modal__menu{position:absolute;inset-block-start:calc(100% + .25rem);inset-inline-end:0;z-index:2;min-width:8.5rem;padding:.25rem;border:.0625rem solid var(--border-color);border-radius:.625rem;background:var(--surface-bg);box-shadow:0 .375rem 1rem var(--card-shadow-hover)}.shortcuts-modal__menu button{display:flex;align-items:center;gap:.5rem;width:100%;padding:.5rem .625rem;border:0;border-radius:.375rem;background:transparent;color:var(--text-primary);font:inherit;font-size:.8125rem;text-align:start;cursor:pointer}.shortcuts-modal__menu button:hover{background:var(--surface-bg-hover)}.shortcuts-modal__menu button svg{width:.875rem;height:.875rem}.shortcuts-modal__menu .shortcuts-modal__menu-delete{color:var(--error-color)}.shortcuts-modal__form,.shortcuts-modal__confirmation{max-width:28rem;margin:auto;padding:1.25rem 0}.shortcuts-modal__form label{display:block;margin-bottom:.5rem;color:var(--text-secondary);font-size:.8125rem;font-weight:500}.shortcuts-modal__form input{box-sizing:border-box;width:100%;padding:.7rem .75rem;border:.0625rem solid var(--border-color);border-radius:.625rem;outline:none;background:var(--surface-secondary);color:var(--text-primary);font:inherit}.shortcuts-modal__form input:focus{border-color:var(--accent-color);box-shadow:0 0 0 .1875rem var(--accent-bg)}.shortcuts-modal__confirmation{text-align:center}.shortcuts-modal__confirmation p{color:var(--text-primary);line-height:1.45}.shortcuts-modal__confirmation-icon{display:grid;place-items:center;width:3rem;height:3rem;margin:0 auto;border-radius:50%;background:color-mix(in srgb,var(--error-color) 15%,transparent);color:var(--error-color)}.shortcuts-modal__form-actions{display:flex;justify-content:flex-end;gap:.5rem;margin-top:1.25rem}.shortcuts-modal__form-actions button{padding:.575rem .875rem;border:0;border-radius:.625rem;background:var(--surface-secondary);color:var(--text-primary);font:inherit;font-size:.8125rem;font-weight:600;cursor:pointer}.shortcuts-modal__form-actions button:disabled{cursor:not-allowed;opacity:.5}.shortcuts-modal__form-actions .shortcuts-modal__primary{background:var(--accent-color);color:var(--text-primary-invert)}.shortcuts-modal__form-actions .shortcuts-modal__danger{background:var(--error-color);color:var(--text-primary-invert)}.shortcuts-modal__error,.shortcuts-modal__disabled{margin:.75rem 0 0;font-size:.75rem;text-align:center}.shortcuts-modal__error{color:var(--error-color)}.shortcuts-modal__disabled{color:var(--text-tertiary)}.dock-popup-modal{top:auto;height:fit-content}.dock-popup-modal .modal__content{height:auto}.dock-popup__title{margin:0 0 1rem;color:var(--text-primary);font-size:1.0625rem;font-weight:600;letter-spacing:-.015em}.dock-popup__status-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.875rem}.dock-popup__status{display:flex;align-items:flex-start;gap:.625rem;min-width:0}.dock-popup__status-dot{width:.5625rem;height:.5625rem;margin-top:.25rem;border-radius:50%;flex:0 0 auto;background:var(--text-tertiary)}.dock-popup__status-dot--good{background:var(--success-color, #43a047)}.dock-popup__status-dot--warning{background:var(--warning-color, #ffa600)}.dock-popup__status-dot--bad{background:var(--error-color, #db4437)}.dock-popup__status-label,.dock-popup__status-value{display:block}.dock-popup__status-label{color:var(--text-primary);font-size:.8125rem;font-weight:500}.dock-popup__status-value{margin-top:.125rem;color:var(--text-secondary);font-size:.75rem;text-transform:capitalize}.dock-popup__status-value--good{color:var(--success-color, #43a047)}.dock-popup__status-value--warning{color:var(--warning-color, #ffa600)}.dock-popup__status-value--bad{color:var(--error-color, #db4437)}.dock-popup__divider{height:1px;margin:1.125rem 0;background:var(--border-color)}.dock-popup__tasks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.625rem}.dock-popup__task{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:.5rem;min-width:0;min-height:4.75rem;padding:.75rem .5rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);color:var(--text-primary);font:inherit;font-size:.75rem;font-weight:500;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .12s ease}.dock-popup__task:hover:not(:disabled){background:var(--surface-tertiary);border-color:var(--text-tertiary)}.dock-popup__task:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.dock-popup__task:active:not(:disabled){transform:scale(.98)}.dock-popup__task:disabled{cursor:not-allowed;opacity:.5}.dock-popup__task-icon{width:1.625rem;height:1.625rem;stroke-width:1.75}.entity-item{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--divider-color, rgba(0, 0, 0, .1));gap:16px}.entity-item:last-child{border-bottom:none}.entity-item--child{padding-left:16px;opacity:.9}.entity-item__info{display:flex;flex-direction:column;flex:1;min-width:0}.entity-item__label{font-size:14px;font-weight:500;color:var(--text-primary, #000)}.entity-item__description{font-size:12px;color:var(--text-secondary, #666);margin-top:2px}.entity-item--select{flex-direction:column;align-items:stretch;gap:8px}.entity-item--select .entity-item__info{flex:none}.entity-item--segmented{flex-direction:column;align-items:stretch;gap:8px}.entity-item--segmented .entity-item__info{flex:none}.entity-item--slider{flex-direction:column;align-items:stretch;gap:8px}.entity-item--slider .entity-item__info{flex:none}.entity-item__select{padding:8px 12px;border-radius:8px;border:1px solid var(--divider-color, rgba(0, 0, 0, .2));background:var(--surface-bg, #fff);color:var(--text-primary, #000);font-size:14px;cursor:pointer;min-width:120px}.entity-item__select:disabled{opacity:.5;cursor:not-allowed}.entity-item__button{padding:8px 16px;border-radius:8px;border:none;background:var(--accent-color, #007aff);color:var(--text-primary-invert);font-size:14px;font-weight:500;cursor:pointer;transition:opacity .2s ease}.entity-item__button:hover:not(:disabled){opacity:.9}.entity-item__button:active:not(:disabled){opacity:.8}.entity-item__button:disabled{opacity:.5;cursor:not-allowed}.entity-item__button--armed{background:var(--error-color, #db4437)}.entity-item__slider-container{display:flex;align-items:center;gap:12px}.entity-item__slider{flex:1;height:6px;border-radius:3px;appearance:none;background:var(--divider-color, rgba(0, 0, 0, .2));cursor:pointer}.entity-item__slider::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer}.entity-item__slider::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--accent-color, #007aff);border:none;cursor:pointer}.entity-item__slider:disabled{opacity:.5;cursor:not-allowed}.entity-item__slider:disabled::-webkit-slider-thumb{cursor:not-allowed}.entity-item__slider:disabled::-moz-range-thumb{cursor:not-allowed}.entity-item__slider-value{font-size:14px;font-weight:500;color:var(--text-primary, #000);min-width:40px;text-align:right}.entity-item__slider--volume .entity-item__slider::-webkit-slider-thumb,.entity-item__slider--brightness .entity-item__slider::-webkit-slider-thumb{background:var(--accent-color, #007aff)}.entity-item__time-input{padding:8px 12px;border-radius:8px;border:1px solid var(--divider-color, rgba(0, 0, 0, .2));background:var(--surface-bg, #fff);color:var(--text-primary, #000);font-size:14px;font-family:inherit;cursor:pointer;min-width:100px}.entity-item__time-input:disabled{opacity:.5;cursor:not-allowed}.entity-item__time-input::-webkit-calendar-picker-indicator{cursor:pointer;filter:var(--time-picker-filter, none)}.ai-detection-section{display:flex;flex-direction:column;gap:.75rem}.ai-detection-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.ai-detection-section__item--slider{flex-direction:column;align-items:stretch;gap:.5rem}.ai-detection-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.ai-detection-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.ai-detection-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.ai-detection-section__slider-container{display:flex;align-items:center;gap:.75rem}.ai-detection-section__slider{flex:1;height:4px;appearance:none;background:var(--surface-secondary, #e0e0e0);border-radius:2px;cursor:pointer}.ai-detection-section__slider::-webkit-slider-thumb{appearance:none;width:16px;height:16px;background:var(--accent-color, #007aff);border-radius:50%;cursor:pointer}.ai-detection-section__slider:disabled{opacity:.5;cursor:not-allowed}.ai-detection-section__slider-value{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);min-width:36px;text-align:right}.carpet-settings-section{display:flex;flex-direction:column;gap:.75rem}.carpet-settings-section__mode-selector{display:flex;flex-direction:column;gap:.75rem;padding-bottom:.5rem;border-bottom:1px solid var(--border-color, #e0e0e0);margin-bottom:.25rem}.carpet-settings-section__sub-options{display:flex;flex-direction:column;gap:.5rem;padding-left:.25rem}.carpet-settings-section__sub-label{font-size:.75rem;color:var(--text-secondary, #666);font-weight:500}.carpet-settings-section__sub-buttons{display:flex;gap:.5rem}.carpet-settings-section__sub-button{flex:1;padding:.5rem .75rem;font-size:.8125rem;font-weight:500;border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;background:var(--surface-secondary, #f5f5f5);color:var(--text-primary, #333);cursor:pointer;transition:all .2s ease}.carpet-settings-section__sub-button:hover:not(.carpet-settings-section__sub-button--active){background:var(--surface-tertiary, #eee)}.carpet-settings-section__sub-button--active{background:var(--accent-color, #007aff);border-color:var(--accent-color, #007aff);color:var(--text-primary-invert)}.carpet-settings-section__sub-button:disabled{opacity:.5;cursor:not-allowed}.carpet-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.carpet-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.carpet-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.carpet-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.carpet-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.carpet-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.carpet-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.carpet-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.carpet-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.consumables-section{display:flex;flex-direction:column;gap:1rem}.consumables-section__item{display:flex;flex-direction:column;gap:.375rem}.consumables-section__info{display:flex;justify-content:space-between;align-items:center}.consumables-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #000)}.consumables-section__stats{font-size:.75rem;color:var(--text-secondary, #666)}.consumables-section__progress{height:.375rem;background:var(--progress-bg, rgba(0, 0, 0, .1));border-radius:.1875rem;overflow:hidden}.consumables-section__progress-bar{height:100%;border-radius:.1875rem;transition:width .3s ease}.consumables-section__reset{align-self:flex-end;padding:.25rem .75rem;font-size:.75rem;font-weight:500;color:var(--accent-color, #007aff);background:none;border:1px solid var(--accent-color, #007aff);border-radius:.375rem;cursor:pointer;transition:all .2s ease}.consumables-section__reset:hover{background:var(--accent-color, #007aff);color:var(--text-primary-invert)}.consumables-section__reset:active{opacity:.8}.consumables-section__reset--armed,.consumables-section__reset--armed:hover{color:var(--text-primary-invert);background:var(--error-color, #db4437);border-color:var(--error-color, #db4437)}.device-info-section{display:flex;flex-direction:column;gap:.75rem}.device-info-section__item{display:flex;justify-content:space-between;align-items:center;padding:.25rem 0;border-bottom:1px solid var(--divider-color, rgba(0, 0, 0, .06))}.device-info-section__item:last-child{border-bottom:none}.device-info-section__label{font-size:.875rem;color:var(--text-secondary, #666)}.device-info-section__value{font-size:.875rem;font-weight:500;color:var(--text-primary, #000);unicode-bidi:plaintext}.quick-settings-section{display:flex;flex-direction:column;gap:.75rem}.quick-settings-section__item{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.5rem 0}.quick-settings-section__item--child{margin-left:1rem;padding-left:.75rem;border-left:2px solid var(--accent-color, #007aff)}.quick-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.quick-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.quick-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.quick-settings-section__actions{display:flex;flex-direction:column;gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.quick-settings-section__actions-label{font-size:.75rem;font-weight:500;color:var(--text-secondary, #666);text-transform:uppercase;letter-spacing:.5px}.quick-settings-section__actions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:.5rem}.quick-settings-section__action-button{display:flex;flex-direction:column;align-items:center;gap:.375rem;padding:.75rem .5rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;transition:all .2s ease}.quick-settings-section__action-button:hover{background:var(--surface-tertiary, #eee);border-color:var(--accent-color, #007aff)}.quick-settings-section__action-button:active{transform:scale(.98)}.quick-settings-section__action-icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.quick-settings-section__action-label{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);text-align:center;line-height:1.2}.volume-section{display:flex;flex-direction:column;gap:.75rem}.volume-section__row{display:flex;flex-direction:row;gap:1rem}.volume-section__item{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.5rem 0}.volume-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.volume-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.volume-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.volume-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.volume-section__select{width:100%;padding:.5rem 2.5rem .5rem .75rem;font-size:.875rem;font-weight:500;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;appearance:none;background-image:url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");background-repeat:no-repeat;background-position:right .75rem center;background-size:1rem}.volume-section__select:hover{border-color:var(--accent-color, #007aff)}.volume-section__select:focus{outline:none;border-color:var(--accent-color, #007aff);box-shadow:0 0 0 2px #007aff33}.volume-section__select:disabled{opacity:.5;cursor:not-allowed}.volume-section__control{display:flex;align-items:center;gap:.75rem;flex:1}.volume-section__icon{display:flex;align-items:center;justify-content:center;color:var(--text-secondary, #666);flex-shrink:0}.volume-section__slider-container{flex:1;padding-top:1.5rem;margin-top:1rem}.volume-section__slider-wrapper{position:relative;width:100%}.volume-section__slider{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;outline:none;cursor:pointer}.volume-section__slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer;box-shadow:0 2px 4px #0003;transition:transform .1s ease}.volume-section__slider::-webkit-slider-thumb:hover{transform:scale(1.1)}.volume-section__slider::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer;border:none;box-shadow:0 2px 4px #0003;transition:transform .1s ease}.volume-section__slider::-moz-range-thumb:hover{transform:scale(1.1)}.volume-section__tooltip{position:absolute;top:-1.75rem;transform:translate(-50%);background:var(--accent-color, #007aff);color:var(--text-primary-invert);padding:.25rem .5rem;border-radius:4px;font-size:.75rem;font-weight:500;white-space:nowrap;pointer-events:none}[dir=rtl] .volume-section__tooltip{transform:translate(50%)}.volume-section__tooltip:after{content:"";position:absolute;top:100%;left:50%;transform:translate(-50%);border:4px solid transparent;border-top-color:var(--accent-color, #007aff)}.volume-section__test-button{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.625rem 1rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;color:var(--text-primary, #333);font-size:.875rem;font-weight:500;cursor:pointer;transition:all .2s ease}.volume-section__test-button:hover{background:var(--surface-tertiary, #eee)}.volume-section__test-button:active{transform:scale(.98)}.volume-section__test-button svg{color:var(--accent-color, #007aff)}.floor-settings-section{display:flex;flex-direction:column;gap:.75rem}.floor-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.floor-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.floor-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.floor-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.floor-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.floor-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.floor-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.floor-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.floor-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.edge-corner-section{display:flex;flex-direction:column;gap:.75rem}.edge-corner-section__sub-settings{display:flex;flex-direction:column;gap:.5rem;margin-top:-.25rem}.edge-corner-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.edge-corner-section__item--indented{padding-left:1rem;border-left:2px solid var(--border-color, #e0e0e0);margin-left:.5rem}.edge-corner-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.edge-corner-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.edge-corner-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.edge-corner-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.edge-corner-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.edge-corner-section__select:focus{border-color:var(--accent-color, #007aff)}.edge-corner-section__select:hover{background:var(--surface-tertiary, #eee)}.edge-corner-section__select:disabled{opacity:.5;cursor:not-allowed}.dock-settings-section{display:flex;flex-direction:column;gap:.75rem}.dock-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.dock-settings-section__item--select,.dock-settings-section__item--segmented{flex-direction:column;align-items:stretch;gap:.5rem}.dock-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.dock-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.dock-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.dock-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.dock-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.dock-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.dock-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.dock-settings-section__button{padding:.5rem 1rem;font-size:.8125rem;font-weight:500;border:1px solid var(--accent-color, #007aff);border-radius:.5rem;background:var(--accent-color, #007aff);color:var(--text-primary-invert);cursor:pointer;transition:all .2s ease;white-space:nowrap}.dock-settings-section__button:hover:not(:disabled){background:var(--accent-color-hover, #0056b3)}.dock-settings-section__button:disabled{opacity:.5;cursor:not-allowed}.map-settings-section{display:flex;flex-direction:column;gap:.75rem}.map-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.map-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.map-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.map-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.map-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.map-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.map-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.map-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.map-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.map-settings-section__actions{display:flex;flex-direction:column;gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.map-settings-section__actions-label{font-size:.75rem;font-weight:500;color:var(--text-secondary, #666);text-transform:uppercase;letter-spacing:.5px}.map-settings-section__actions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:.5rem}.map-settings-section__action-button{display:flex;flex-direction:column;align-items:center;gap:.375rem;padding:.75rem .5rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;transition:all .2s ease}.map-settings-section__action-button:hover{background:var(--surface-tertiary, #eee);border-color:var(--accent-color, #007aff)}.map-settings-section__action-button:active{transform:scale(.98)}.map-settings-section__action-button:disabled{opacity:.5;cursor:not-allowed}.map-settings-section__action-icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.map-settings-section__action-label{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);text-align:center;line-height:1.2}.settings-panel{height:100%}.settings-panel__title{font-size:1.125rem;font-weight:600;letter-spacing:-.015em;margin:0 0 1rem;text-align:center;color:var(--text-primary)}.settings-panel__scroll-wrapper{height:90%;overflow-y:auto}.settings-panel__sections{display:flex;flex-direction:column;gap:.25rem;padding-right:.25rem}[dir=rtl] .settings-panel__sections{padding-right:0;padding-left:.25rem}.settings-panel__sections::-webkit-scrollbar{width:4px}.settings-panel__sections::-webkit-scrollbar-track{background:transparent}.settings-panel__sections::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:2px}.dreame-vacuum-card{--card-bg: var(--ha-card-background, var(--card-background-color, #fff));--surface-bg: var(--card-background-color, #fff);--surface-elevated: color-mix(in srgb, var(--card-background-color, #fff) 96%, var(--primary-text-color, #000));--surface-secondary: var(--secondary-background-color, #f4f5f7);--surface-tertiary: color-mix(in srgb, var(--primary-text-color, #000) 6%, var(--card-background-color, #fff));--surface-bg-hover: color-mix(in srgb, var(--primary-text-color, #000) 7%, transparent);--text-primary: var(--primary-text-color, #111827);--text-primary-invert: var(--text-primary-color, #fff);--text-secondary: var(--secondary-text-color, #64748b);--text-tertiary: var(--disabled-text-color, #94a3b8);--accent-color: var(--primary-color, #03a9f4);--accent-color-hover: color-mix(in srgb, var(--accent-color) 86%, var(--primary-text-color, #000));--accent-bg: color-mix(in srgb, var(--accent-color) 16%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent-color) 26%, transparent);--accent-bg-secondary: color-mix(in srgb, var(--accent-color) 10%, transparent);--accent-bg-secondary-hover: color-mix(in srgb, var(--accent-color) 18%, transparent);--accent-bg-transparent: color-mix(in srgb, var(--accent-color) 16%, transparent);--accent-shadow: color-mix(in srgb, var(--accent-color) 32%, transparent);--accent-color-shadow-color: color-mix(in srgb, var(--accent-color) 22%, transparent);--warning-shadow: color-mix(in srgb, var(--warning-color, #f59e0b) 35%, transparent);--error-color-hover: color-mix(in srgb, var(--error-color, #ef4444) 85%, var(--primary-text-color, #000));--error-shadow: color-mix(in srgb, var(--error-color, #ef4444) 35%, transparent);--border-color: color-mix(in srgb, var(--divider-color, #cbd5e1) 75%, transparent);--focus-ring: color-mix(in srgb, var(--accent-color) 45%, transparent);--overlay-bg: transparent;--card-shadow: rgba(0, 0, 0, .09);--card-shadow-hover: rgba(0, 0, 0, .15);--handle-shadow: rgba(0, 0, 0, .2);--handle-bg: color-mix(in srgb, var(--primary-text-color, #000) 15%, transparent);--backdrop-bg: rgba(0, 0, 0, .5);--toggle-active: color-mix(in srgb, var(--accent-color) 22%, transparent);--toggle-active-border: var(--accent-color);--toggle-active-shadow-color: var(--accent-color-shadow-color);position:relative;container-name:dreame-card;container-type:inline-size;background:var(--card-bg);color:var(--text-primary);border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--border-color));border-radius:var(--ha-card-border-radius, 1rem);overflow:hidden;box-shadow:var(--ha-card-box-shadow, 0 1px 2px rgba(0, 0, 0, .04));font-family:inherit;-webkit-font-smoothing:antialiased}.dreame-vacuum-card__error{padding:1.5rem 1.25rem;color:var(--error-color, #ef4444);text-align:center;font-size:.875rem;font-weight:500}.dreame-vacuum-card__diagnostic{margin:0 1.25rem;padding:.5rem .75rem;border-radius:.625rem;background:var(--surface-secondary);border:1px solid var(--border-color);color:var(--text-secondary);font-size:.8125rem;line-height:1.35;text-align:center}.dreame-vacuum-card__container{display:flex;flex-direction:column;gap:.875rem}.dreame-vacuum-card__header,.dreame-vacuum-card__footer{display:flex;flex-direction:column;gap:.75rem;min-width:0}.dreame-vacuum-card__map{min-width:0}.dreame-vacuum-card__controls{padding:0 1.25rem 1.25rem}@container dreame-card (min-width: 48rem){.dreame-vacuum-card__container{--wide-max-height: calc(100dvh - var(--header-height, 56px) - 1rem);display:grid;grid-template-columns:minmax(19rem,26rem) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);grid-template-areas:"header map" "footer map";align-items:stretch;max-height:var(--wide-max-height)}.dreame-vacuum-card__header{grid-area:header;align-self:start}.dreame-vacuum-card__footer{grid-area:footer;justify-content:safe flex-end;min-height:0;overflow-y:auto}.dreame-vacuum-card__map{display:flex;grid-area:map;padding-block:1.25rem;padding-inline-end:1.25rem}.dreame-vacuum-card__map .vacuum-map{flex:1;margin:0}.dreame-vacuum-card__map .vacuum-map__image{max-height:min(var(--map-max-height, 100dvh),var(--wide-max-height) - 2.5rem)}}`;
zx();
const Wi = "botslab-vacuum-map-card", AN = [
  { name: "entity", required: !0, selector: { entity: { domain: "vacuum" } } },
  { name: "map_entity", selector: { entity: { domain: "camera" } } },
  { name: "title", selector: { text: {} } },
  {
    name: "default_mode",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "all", label: "All" },
          { value: "room", label: "Rooms" },
          { value: "zone", label: "Zone" }
        ]
      }
    }
  },
  {
    name: "default_room_view",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "map", label: "Map" },
          { value: "list", label: "List" }
        ]
      }
    }
  },
  {
    name: "map_overlays",
    selector: {
      select: {
        multiple: !0,
        options: [
          { value: "vacuum", label: "Vacuum position" },
          { value: "charger", label: "Charger" },
          { value: "room_labels", label: "Room labels" }
        ]
      }
    }
  },
  { name: "room_label_scale", selector: { number: { min: 0.1, max: 3, step: 0.1, mode: "box" } } },
  { name: "map_height", selector: { text: {} } },
  { name: "language", selector: { text: {} } }
], CN = {
  entity: "Vacuum",
  map_entity: "Map camera (found automatically when empty)",
  title: "Title",
  default_mode: "Default cleaning mode",
  default_room_view: "Default room view",
  map_overlays: "Map overlays",
  room_label_scale: "Room label scale",
  map_height: "Map height (CSS length or pixels)",
  language: "Language (auto follows Home Assistant)"
};
class MN extends HTMLElement {
  _root = null;
  _unmountTimer;
  _hass;
  _config;
  constructor() {
    super(), this.attachShadow({ mode: "open" });
    const o = document.createElement("style");
    o.textContent = NN, this.shadowRoot.appendChild(o);
  }
  setConfig(o) {
    const i = nE(o);
    if (!i.valid)
      throw new Error(`Invalid configuration: ${i.errors.join("; ")}`);
    i.warnings.length > 0 && ge.warn("Configuration warnings:", i.warnings), this._config = o, this.render();
  }
  set hass(o) {
    this._hass = o, this.render();
  }
  connectedCallback() {
    window.clearTimeout(this._unmountTimer), this.render();
  }
  disconnectedCallback() {
    this._unmountTimer = window.setTimeout(() => {
      this._root?.unmount(), this._root = null;
    });
  }
  render() {
    if (!this._hass || !this._config || !this.shadowRoot || !this.isConnected) return;
    let o = this.shadowRoot.querySelector("#react-root");
    o || (o = document.createElement("div"), o.id = "react-root", this.shadowRoot.appendChild(o)), this._root || (this._root = qb.createRoot(o)), this._root.render(
      /* @__PURE__ */ f.jsx(Ji.StrictMode, { children: /* @__PURE__ */ f.jsx($E, { children: /* @__PURE__ */ f.jsx(zN, { hass: this._hass, config: this._config }, this._config.entity) }) })
    );
  }
  getCardSize() {
    return 4;
  }
  static getStubConfig(o) {
    const i = Object.keys(o?.states ?? {}).find((l) => l.startsWith("vacuum."));
    return {
      type: `custom:${Wi}`,
      entity: i ?? "vacuum.botslab_vacuum",
      title: "Botslab Vacuum"
    };
  }
  static getConfigForm() {
    return {
      schema: AN,
      computeLabel: (o) => CN[o.name]
    };
  }
}
customElements.get(Wi) || customElements.define(Wi, MN);
window.customCards = window.customCards || [];
window.customCards.some((n) => n.type === Wi) || window.customCards.push({
  type: Wi,
  name: "Botslab Vacuum Map Card",
  description: "Interactive map card for Botslab & 360 robot vacuums with room and zone cleaning"
});
ge.info("Botslab Vacuum Map Card (React) loaded");
export {
  MN as default
};

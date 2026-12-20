function Vg(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Tu = { exports: {} }, Vi = {};
var Op;
function jb() {
  if (Op) return Vi;
  Op = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function i(l, s, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), s.key !== void 0 && (m = "" + s.key), "key" in s) {
      d = {};
      for (var f in s)
        f !== "key" && (d[f] = s[f]);
    } else d = s;
    return s = d.ref, {
      $$typeof: n,
      type: l,
      key: m,
      ref: s !== void 0 ? s : null,
      props: d
    };
  }
  return Vi.Fragment = o, Vi.jsx = i, Vi.jsxs = i, Vi;
}
var Rp;
function Db() {
  return Rp || (Rp = 1, Tu.exports = jb()), Tu.exports;
}
var _ = Db(), zu = { exports: {} }, we = {};
var jp;
function Lb() {
  if (jp) return we;
  jp = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), i = /* @__PURE__ */ Symbol.for("react.fragment"), l = /* @__PURE__ */ Symbol.for("react.strict_mode"), s = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), f = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), k = Symbol.iterator;
  function S(x) {
    return x === null || typeof x != "object" ? null : (x = k && x[k] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, O = {};
  function A(x, Y, F) {
    this.props = x, this.context = Y, this.refs = O, this.updater = F || T;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(x, Y) {
    if (typeof x != "object" && typeof x != "function" && x != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, x, Y, "setState");
  }, A.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function H() {
  }
  H.prototype = A.prototype;
  function R(x, Y, F) {
    this.props = x, this.context = Y, this.refs = O, this.updater = F || T;
  }
  var U = R.prototype = new H();
  U.constructor = R, C(U, A.prototype), U.isPureReactComponent = !0;
  var B = Array.isArray;
  function Q() {
  }
  var q = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function ne(x, Y, F) {
    var te = F.ref;
    return {
      $$typeof: n,
      type: x,
      key: Y,
      ref: te !== void 0 ? te : null,
      props: F
    };
  }
  function _e(x, Y) {
    return ne(x.type, Y, x.props);
  }
  function re(x) {
    return typeof x == "object" && x !== null && x.$$typeof === n;
  }
  function I(x) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(F) {
      return Y[F];
    });
  }
  var W = /\/+/g;
  function oe(x, Y) {
    return typeof x == "object" && x !== null && x.key != null ? I("" + x.key) : Y.toString(36);
  }
  function J(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (typeof x.status == "string" ? x.then(Q, Q) : (x.status = "pending", x.then(
          function(Y) {
            x.status === "pending" && (x.status = "fulfilled", x.value = Y);
          },
          function(Y) {
            x.status === "pending" && (x.status = "rejected", x.reason = Y);
          }
        )), x.status) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function E(x, Y, F, te, se) {
    var ve = typeof x;
    (ve === "undefined" || ve === "boolean") && (x = null);
    var xe = !1;
    if (x === null) xe = !0;
    else
      switch (ve) {
        case "bigint":
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case n:
            case o:
              xe = !0;
              break;
            case v:
              return xe = x._init, E(
                xe(x._payload),
                Y,
                F,
                te,
                se
              );
          }
      }
    if (xe)
      return se = se(x), xe = te === "" ? "." + oe(x, 0) : te, B(se) ? (F = "", xe != null && (F = xe.replace(W, "$&/") + "/"), E(se, Y, F, "", function(ft) {
        return ft;
      })) : se != null && (re(se) && (se = _e(
        se,
        F + (se.key == null || x && x.key === se.key ? "" : ("" + se.key).replace(
          W,
          "$&/"
        ) + "/") + xe
      )), Y.push(se)), 1;
    xe = 0;
    var Ne = te === "" ? "." : te + ":";
    if (B(x))
      for (var ze = 0; ze < x.length; ze++)
        te = x[ze], ve = Ne + oe(te, ze), xe += E(
          te,
          Y,
          F,
          ve,
          se
        );
    else if (ze = S(x), typeof ze == "function")
      for (x = ze.call(x), ze = 0; !(te = x.next()).done; )
        te = te.value, ve = Ne + oe(te, ze++), xe += E(
          te,
          Y,
          F,
          ve,
          se
        );
    else if (ve === "object") {
      if (typeof x.then == "function")
        return E(
          J(x),
          Y,
          F,
          te,
          se
        );
      throw Y = String(x), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function X(x, Y, F) {
    if (x == null) return x;
    var te = [], se = 0;
    return E(x, te, "", "", function(ve) {
      return Y.call(F, ve, se++);
    }), te;
  }
  function G(x) {
    if (x._status === -1) {
      var Y = x._result;
      Y = Y(), Y.then(
        function(F) {
          (x._status === 0 || x._status === -1) && (x._status = 1, x._result = F);
        },
        function(F) {
          (x._status === 0 || x._status === -1) && (x._status = 2, x._result = F);
        }
      ), x._status === -1 && (x._status = 0, x._result = Y);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var le = typeof reportError == "function" ? reportError : function(x) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
        error: x
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", x);
      return;
    }
    console.error(x);
  }, ae = {
    map: X,
    forEach: function(x, Y, F) {
      X(
        x,
        function() {
          Y.apply(this, arguments);
        },
        F
      );
    },
    count: function(x) {
      var Y = 0;
      return X(x, function() {
        Y++;
      }), Y;
    },
    toArray: function(x) {
      return X(x, function(Y) {
        return Y;
      }) || [];
    },
    only: function(x) {
      if (!re(x))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return x;
    }
  };
  return we.Activity = b, we.Children = ae, we.Component = A, we.Fragment = i, we.Profiler = s, we.PureComponent = R, we.StrictMode = l, we.Suspense = p, we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, we.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(x) {
      return q.H.useMemoCache(x);
    }
  }, we.cache = function(x) {
    return function() {
      return x.apply(null, arguments);
    };
  }, we.cacheSignal = function() {
    return null;
  }, we.cloneElement = function(x, Y, F) {
    if (x == null)
      throw Error(
        "The argument must be a React element, but you passed " + x + "."
      );
    var te = C({}, x.props), se = x.key;
    if (Y != null)
      for (ve in Y.key !== void 0 && (se = "" + Y.key), Y)
        !ee.call(Y, ve) || ve === "key" || ve === "__self" || ve === "__source" || ve === "ref" && Y.ref === void 0 || (te[ve] = Y[ve]);
    var ve = arguments.length - 2;
    if (ve === 1) te.children = F;
    else if (1 < ve) {
      for (var xe = Array(ve), Ne = 0; Ne < ve; Ne++)
        xe[Ne] = arguments[Ne + 2];
      te.children = xe;
    }
    return ne(x.type, se, te);
  }, we.createContext = function(x) {
    return x = {
      $$typeof: m,
      _currentValue: x,
      _currentValue2: x,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, x.Provider = x, x.Consumer = {
      $$typeof: d,
      _context: x
    }, x;
  }, we.createElement = function(x, Y, F) {
    var te, se = {}, ve = null;
    if (Y != null)
      for (te in Y.key !== void 0 && (ve = "" + Y.key), Y)
        ee.call(Y, te) && te !== "key" && te !== "__self" && te !== "__source" && (se[te] = Y[te]);
    var xe = arguments.length - 2;
    if (xe === 1) se.children = F;
    else if (1 < xe) {
      for (var Ne = Array(xe), ze = 0; ze < xe; ze++)
        Ne[ze] = arguments[ze + 2];
      se.children = Ne;
    }
    if (x && x.defaultProps)
      for (te in xe = x.defaultProps, xe)
        se[te] === void 0 && (se[te] = xe[te]);
    return ne(x, ve, se);
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(x) {
    return { $$typeof: f, render: x };
  }, we.isValidElement = re, we.lazy = function(x) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: x },
      _init: G
    };
  }, we.memo = function(x, Y) {
    return {
      $$typeof: g,
      type: x,
      compare: Y === void 0 ? null : Y
    };
  }, we.startTransition = function(x) {
    var Y = q.T, F = {};
    q.T = F;
    try {
      var te = x(), se = q.S;
      se !== null && se(F, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(Q, le);
    } catch (ve) {
      le(ve);
    } finally {
      Y !== null && F.types !== null && (Y.types = F.types), q.T = Y;
    }
  }, we.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, we.use = function(x) {
    return q.H.use(x);
  }, we.useActionState = function(x, Y, F) {
    return q.H.useActionState(x, Y, F);
  }, we.useCallback = function(x, Y) {
    return q.H.useCallback(x, Y);
  }, we.useContext = function(x) {
    return q.H.useContext(x);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(x, Y) {
    return q.H.useDeferredValue(x, Y);
  }, we.useEffect = function(x, Y) {
    return q.H.useEffect(x, Y);
  }, we.useEffectEvent = function(x) {
    return q.H.useEffectEvent(x);
  }, we.useId = function() {
    return q.H.useId();
  }, we.useImperativeHandle = function(x, Y, F) {
    return q.H.useImperativeHandle(x, Y, F);
  }, we.useInsertionEffect = function(x, Y) {
    return q.H.useInsertionEffect(x, Y);
  }, we.useLayoutEffect = function(x, Y) {
    return q.H.useLayoutEffect(x, Y);
  }, we.useMemo = function(x, Y) {
    return q.H.useMemo(x, Y);
  }, we.useOptimistic = function(x, Y) {
    return q.H.useOptimistic(x, Y);
  }, we.useReducer = function(x, Y, F) {
    return q.H.useReducer(x, Y, F);
  }, we.useRef = function(x) {
    return q.H.useRef(x);
  }, we.useState = function(x) {
    return q.H.useState(x);
  }, we.useSyncExternalStore = function(x, Y, F) {
    return q.H.useSyncExternalStore(
      x,
      Y,
      F
    );
  }, we.useTransition = function() {
    return q.H.useTransition();
  }, we.version = "19.2.3", we;
}
var Dp;
function nd() {
  return Dp || (Dp = 1, zu.exports = Lb()), zu.exports;
}
var N = nd();
const ar = /* @__PURE__ */ Vg(N);
var Nu = { exports: {} }, Xi = {}, Au = { exports: {} }, Cu = {};
var Lp;
function Ub() {
  return Lp || (Lp = 1, (function(n) {
    function o(E, X) {
      var G = E.length;
      E.push(X);
      e: for (; 0 < G; ) {
        var le = G - 1 >>> 1, ae = E[le];
        if (0 < s(ae, X))
          E[le] = X, E[G] = ae, G = le;
        else break e;
      }
    }
    function i(E) {
      return E.length === 0 ? null : E[0];
    }
    function l(E) {
      if (E.length === 0) return null;
      var X = E[0], G = E.pop();
      if (G !== X) {
        E[0] = G;
        e: for (var le = 0, ae = E.length, x = ae >>> 1; le < x; ) {
          var Y = 2 * (le + 1) - 1, F = E[Y], te = Y + 1, se = E[te];
          if (0 > s(F, G))
            te < ae && 0 > s(se, F) ? (E[le] = se, E[te] = G, le = te) : (E[le] = F, E[Y] = G, le = Y);
          else if (te < ae && 0 > s(se, G))
            E[le] = se, E[te] = G, le = te;
          else break e;
        }
      }
      return X;
    }
    function s(E, X) {
      var G = E.sortIndex - X.sortIndex;
      return G !== 0 ? G : E.id - X.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      n.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, f = m.now();
      n.unstable_now = function() {
        return m.now() - f;
      };
    }
    var p = [], g = [], v = 1, b = null, k = 3, S = !1, T = !1, C = !1, O = !1, A = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, R = typeof setImmediate < "u" ? setImmediate : null;
    function U(E) {
      for (var X = i(g); X !== null; ) {
        if (X.callback === null) l(g);
        else if (X.startTime <= E)
          l(g), X.sortIndex = X.expirationTime, o(p, X);
        else break;
        X = i(g);
      }
    }
    function B(E) {
      if (C = !1, U(E), !T)
        if (i(p) !== null)
          T = !0, Q || (Q = !0, I());
        else {
          var X = i(g);
          X !== null && J(B, X.startTime - E);
        }
    }
    var Q = !1, q = -1, ee = 5, ne = -1;
    function _e() {
      return O ? !0 : !(n.unstable_now() - ne < ee);
    }
    function re() {
      if (O = !1, Q) {
        var E = n.unstable_now();
        ne = E;
        var X = !0;
        try {
          e: {
            T = !1, C && (C = !1, H(q), q = -1), S = !0;
            var G = k;
            try {
              t: {
                for (U(E), b = i(p); b !== null && !(b.expirationTime > E && _e()); ) {
                  var le = b.callback;
                  if (typeof le == "function") {
                    b.callback = null, k = b.priorityLevel;
                    var ae = le(
                      b.expirationTime <= E
                    );
                    if (E = n.unstable_now(), typeof ae == "function") {
                      b.callback = ae, U(E), X = !0;
                      break t;
                    }
                    b === i(p) && l(p), U(E);
                  } else l(p);
                  b = i(p);
                }
                if (b !== null) X = !0;
                else {
                  var x = i(g);
                  x !== null && J(
                    B,
                    x.startTime - E
                  ), X = !1;
                }
              }
              break e;
            } finally {
              b = null, k = G, S = !1;
            }
            X = void 0;
          }
        } finally {
          X ? I() : Q = !1;
        }
      }
    }
    var I;
    if (typeof R == "function")
      I = function() {
        R(re);
      };
    else if (typeof MessageChannel < "u") {
      var W = new MessageChannel(), oe = W.port2;
      W.port1.onmessage = re, I = function() {
        oe.postMessage(null);
      };
    } else
      I = function() {
        A(re, 0);
      };
    function J(E, X) {
      q = A(function() {
        E(n.unstable_now());
      }, X);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(E) {
      E.callback = null;
    }, n.unstable_forceFrameRate = function(E) {
      0 > E || 125 < E ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ee = 0 < E ? Math.floor(1e3 / E) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, n.unstable_next = function(E) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = k;
      }
      var G = k;
      k = X;
      try {
        return E();
      } finally {
        k = G;
      }
    }, n.unstable_requestPaint = function() {
      O = !0;
    }, n.unstable_runWithPriority = function(E, X) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var G = k;
      k = E;
      try {
        return X();
      } finally {
        k = G;
      }
    }, n.unstable_scheduleCallback = function(E, X, G) {
      var le = n.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? le + G : le) : G = le, E) {
        case 1:
          var ae = -1;
          break;
        case 2:
          ae = 250;
          break;
        case 5:
          ae = 1073741823;
          break;
        case 4:
          ae = 1e4;
          break;
        default:
          ae = 5e3;
      }
      return ae = G + ae, E = {
        id: v++,
        callback: X,
        priorityLevel: E,
        startTime: G,
        expirationTime: ae,
        sortIndex: -1
      }, G > le ? (E.sortIndex = G, o(g, E), i(p) === null && E === i(g) && (C ? (H(q), q = -1) : C = !0, J(B, G - le))) : (E.sortIndex = ae, o(p, E), T || S || (T = !0, Q || (Q = !0, I()))), E;
    }, n.unstable_shouldYield = _e, n.unstable_wrapCallback = function(E) {
      var X = k;
      return function() {
        var G = k;
        k = X;
        try {
          return E.apply(this, arguments);
        } finally {
          k = G;
        }
      };
    };
  })(Cu)), Cu;
}
var Up;
function Yb() {
  return Up || (Up = 1, Au.exports = Ub()), Au.exports;
}
var Mu = { exports: {} }, Et = {};
var Yp;
function Hb() {
  if (Yp) return Et;
  Yp = 1;
  var n = nd();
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
  function d(p, g, v) {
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
  function f(p, g) {
    if (p === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, Et.createPortal = function(p, g) {
    var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(o(299));
    return d(p, g, null, v);
  }, Et.flushSync = function(p) {
    var g = m.T, v = l.p;
    try {
      if (m.T = null, l.p = 2, p) return p();
    } finally {
      m.T = g, l.p = v, l.d.f();
    }
  }, Et.preconnect = function(p, g) {
    typeof p == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, l.d.C(p, g));
  }, Et.prefetchDNS = function(p) {
    typeof p == "string" && l.d.D(p);
  }, Et.preinit = function(p, g) {
    if (typeof p == "string" && g && typeof g.as == "string") {
      var v = g.as, b = f(v, g.crossOrigin), k = typeof g.integrity == "string" ? g.integrity : void 0, S = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      v === "style" ? l.d.S(
        p,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: b,
          integrity: k,
          fetchPriority: S
        }
      ) : v === "script" && l.d.X(p, {
        crossOrigin: b,
        integrity: k,
        fetchPriority: S,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Et.preinitModule = function(p, g) {
    if (typeof p == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var v = f(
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
  }, Et.preload = function(p, g) {
    if (typeof p == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var v = g.as, b = f(v, g.crossOrigin);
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
  }, Et.preloadModule = function(p, g) {
    if (typeof p == "string")
      if (g) {
        var v = f(g.as, g.crossOrigin);
        l.d.m(p, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: v,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else l.d.m(p);
  }, Et.requestFormReset = function(p) {
    l.d.r(p);
  }, Et.unstable_batchedUpdates = function(p, g) {
    return p(g);
  }, Et.useFormState = function(p, g, v) {
    return m.H.useFormState(p, g, v);
  }, Et.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, Et.version = "19.2.3", Et;
}
var Hp;
function Zb() {
  if (Hp) return Mu.exports;
  Hp = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Mu.exports = Hb(), Mu.exports;
}
var Zp;
function Bb() {
  if (Zp) return Xi;
  Zp = 1;
  var n = Yb(), o = nd(), i = Zb();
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
  function d(e) {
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
  function f(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (d(e) !== e)
      throw Error(l(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var a = e, r = t; ; ) {
      var c = a.return;
      if (c === null) break;
      var u = c.alternate;
      if (u === null) {
        if (r = c.return, r !== null) {
          a = r;
          continue;
        }
        break;
      }
      if (c.child === u.child) {
        for (u = c.child; u; ) {
          if (u === a) return p(c), e;
          if (u === r) return p(c), t;
          u = u.sibling;
        }
        throw Error(l(188));
      }
      if (a.return !== r.return) a = c, r = u;
      else {
        for (var h = !1, y = c.child; y; ) {
          if (y === a) {
            h = !0, a = c, r = u;
            break;
          }
          if (y === r) {
            h = !0, r = c, a = u;
            break;
          }
          y = y.sibling;
        }
        if (!h) {
          for (y = u.child; y; ) {
            if (y === a) {
              h = !0, a = u, r = c;
              break;
            }
            if (y === r) {
              h = !0, r = u, a = c;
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
  var b = Object.assign, k = /* @__PURE__ */ Symbol.for("react.element"), S = /* @__PURE__ */ Symbol.for("react.transitional.element"), T = /* @__PURE__ */ Symbol.for("react.portal"), C = /* @__PURE__ */ Symbol.for("react.fragment"), O = /* @__PURE__ */ Symbol.for("react.strict_mode"), A = /* @__PURE__ */ Symbol.for("react.profiler"), H = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), U = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.suspense_list"), q = /* @__PURE__ */ Symbol.for("react.memo"), ee = /* @__PURE__ */ Symbol.for("react.lazy"), ne = /* @__PURE__ */ Symbol.for("react.activity"), _e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), re = Symbol.iterator;
  function I(e) {
    return e === null || typeof e != "object" ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var W = /* @__PURE__ */ Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === W ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case A:
        return "Profiler";
      case O:
        return "StrictMode";
      case B:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case ne:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case T:
          return "Portal";
        case R:
          return e.displayName || "Context";
        case H:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case q:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case ee:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var J = Array.isArray, E = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, le = [], ae = -1;
  function x(e) {
    return { current: e };
  }
  function Y(e) {
    0 > ae || (e.current = le[ae], le[ae] = null, ae--);
  }
  function F(e, t) {
    ae++, le[ae] = e.current, e.current = t;
  }
  var te = x(null), se = x(null), ve = x(null), xe = x(null);
  function Ne(e, t) {
    switch (F(ve, t), F(se, e), F(te, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? tp(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = tp(t), e = np(t, e);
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
    Y(te), F(te, e);
  }
  function ze() {
    Y(te), Y(se), Y(ve);
  }
  function ft(e) {
    e.memoizedState !== null && F(xe, e);
    var t = te.current, a = np(t, e.type);
    t !== a && (F(se, e), F(te, a));
  }
  function ie(e) {
    se.current === e && (Y(te), Y(se)), xe.current === e && (Y(xe), Bi._currentValue = G);
  }
  var ce, ue;
  function ye(e) {
    if (ce === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ce = t && t[1] || "", ue = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ce + e + ue;
  }
  var Se = !1;
  function ot(e, t) {
    if (!e || Se) return "";
    Se = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var P = function() {
                throw Error();
              };
              if (Object.defineProperty(P.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(P, []);
                } catch (Z) {
                  var L = Z;
                }
                Reflect.construct(e, [], P);
              } else {
                try {
                  P.call();
                } catch (Z) {
                  L = Z;
                }
                e.call(P.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (Z) {
                L = Z;
              }
              (P = e()) && typeof P.catch == "function" && P.catch(function() {
              });
            }
          } catch (Z) {
            if (Z && L && typeof Z.stack == "string")
              return [Z.stack, L.stack];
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
      var u = r.DetermineComponentFrameRoot(), h = u[0], y = u[1];
      if (h && y) {
        var w = h.split(`
`), D = y.split(`
`);
        for (c = r = 0; r < w.length && !w[r].includes("DetermineComponentFrameRoot"); )
          r++;
        for (; c < D.length && !D[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (r === w.length || c === D.length)
          for (r = w.length - 1, c = D.length - 1; 1 <= r && 0 <= c && w[r] !== D[c]; )
            c--;
        for (; 1 <= r && 0 <= c; r--, c--)
          if (w[r] !== D[c]) {
            if (r !== 1 || c !== 1)
              do
                if (r--, c--, 0 > c || w[r] !== D[c]) {
                  var K = `
` + w[r].replace(" at new ", " at ");
                  return e.displayName && K.includes("<anonymous>") && (K = K.replace("<anonymous>", e.displayName)), K;
                }
              while (1 <= r && 0 <= c);
            break;
          }
      }
    } finally {
      Se = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? ye(a) : "";
  }
  function zt(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ye(e.type);
      case 16:
        return ye("Lazy");
      case 13:
        return e.child !== t && t !== null ? ye("Suspense Fallback") : ye("Suspense");
      case 19:
        return ye("SuspenseList");
      case 0:
      case 15:
        return ot(e.type, !1);
      case 11:
        return ot(e.type.render, !1);
      case 1:
        return ot(e.type, !0);
      case 31:
        return ye("Activity");
      default:
        return "";
    }
  }
  function Le(e) {
    try {
      var t = "", a = null;
      do
        t += zt(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (r) {
      return `
Error generating stack: ` + r.message + `
` + r.stack;
    }
  }
  var gt = Object.prototype.hasOwnProperty, Wn = n.unstable_scheduleCallback, Wo = n.unstable_cancelCallback, ds = n.unstable_shouldYield, ms = n.unstable_requestPaint, Nt = n.unstable_now, fs = n.unstable_getCurrentPriorityLevel, ur = n.unstable_ImmediatePriority, Jo = n.unstable_UserBlockingPriority, Ra = n.unstable_NormalPriority, Qt = n.unstable_LowPriority, Rt = n.unstable_IdlePriority, wt = n.log, dr = n.unstable_setDisableYieldValue, gn = null, At = null;
  function Jn(e) {
    if (typeof wt == "function" && dr(e), At && typeof At.setStrictMode == "function")
      try {
        At.setStrictMode(gn, e);
      } catch {
      }
  }
  var Gt = Math.clz32 ? Math.clz32 : bv, vv = Math.log, yv = Math.LN2;
  function bv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vv(e) / yv | 0) | 0;
  }
  var mr = 256, fr = 262144, _r = 4194304;
  function ja(e) {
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
    var c = 0, u = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var y = r & 134217727;
    return y !== 0 ? (r = y & ~u, r !== 0 ? c = ja(r) : (h &= y, h !== 0 ? c = ja(h) : a || (a = y & ~e, a !== 0 && (c = ja(a))))) : (y = r & ~u, y !== 0 ? c = ja(y) : h !== 0 ? c = ja(h) : a || (a = r & ~e, a !== 0 && (c = ja(a)))), c === 0 ? 0 : t !== 0 && t !== c && (t & u) === 0 && (u = c & -c, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : c;
  }
  function ei(e, t) {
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
  function Dd() {
    var e = _r;
    return _r <<= 1, (_r & 62914560) === 0 && (_r = 4194304), e;
  }
  function _s(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function ti(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Sv(e, t, a, r, c, u) {
    var h = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var y = e.entanglements, w = e.expirationTimes, D = e.hiddenUpdates;
    for (a = h & ~a; 0 < a; ) {
      var K = 31 - Gt(a), P = 1 << K;
      y[K] = 0, w[K] = -1;
      var L = D[K];
      if (L !== null)
        for (D[K] = null, K = 0; K < L.length; K++) {
          var Z = L[K];
          Z !== null && (Z.lane &= -536870913);
        }
      a &= ~P;
    }
    r !== 0 && Ld(e, r, 0), u !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function Ld(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var r = 31 - Gt(t);
    e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | a & 261930;
  }
  function Ud(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var r = 31 - Gt(a), c = 1 << r;
      c & t | e[r] & t && (e[r] |= t), a &= ~c;
    }
  }
  function Yd(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : ps(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function ps(e) {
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
  function gs(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Hd() {
    var e = X.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ep(e.type));
  }
  function Zd(e, t) {
    var a = X.p;
    try {
      return X.p = e, t();
    } finally {
      X.p = a;
    }
  }
  var ea = Math.random().toString(36).slice(2), yt = "__reactFiber$" + ea, jt = "__reactProps$" + ea, ao = "__reactContainer$" + ea, hs = "__reactEvents$" + ea, xv = "__reactListeners$" + ea, wv = "__reactHandles$" + ea, Bd = "__reactResources$" + ea, ni = "__reactMarker$" + ea;
  function vs(e) {
    delete e[yt], delete e[jt], delete e[hs], delete e[xv], delete e[wv];
  }
  function oo(e) {
    var t = e[yt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[ao] || a[yt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = cp(e); e !== null; ) {
            if (a = e[yt]) return a;
            e = cp(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function io(e) {
    if (e = e[yt] || e[ao]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ai(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(l(33));
  }
  function ro(e) {
    var t = e[Bd];
    return t || (t = e[Bd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[ni] = !0;
  }
  var Gd = /* @__PURE__ */ new Set(), Kd = {};
  function Da(e, t) {
    lo(e, t), lo(e + "Capture", t);
  }
  function lo(e, t) {
    for (Kd[e] = t, e = 0; e < t.length; e++)
      Gd.add(t[e]);
  }
  var Ev = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), qd = {}, Vd = {};
  function Tv(e) {
    return gt.call(Vd, e) ? !0 : gt.call(qd, e) ? !1 : Ev.test(e) ? Vd[e] = !0 : (qd[e] = !0, !1);
  }
  function gr(e, t, a) {
    if (Tv(t))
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
  function An(e, t, a, r) {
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
  function Wt(e) {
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
  function Xd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function zv(e, t, a) {
    var r = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var c = r.get, u = r.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(h) {
          a = "" + h, u.call(this, h);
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
  function ys(e) {
    if (!e._valueTracker) {
      var t = Xd(e) ? "checked" : "value";
      e._valueTracker = zv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function $d(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), r = "";
    return e && (r = Xd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== a ? (t.setValue(e), !0) : !1;
  }
  function vr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Nv = /[\n"\\]/g;
  function Jt(e) {
    return e.replace(
      Nv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function bs(e, t, a, r, c, u, h, y) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Wt(t)) : e.value !== "" + Wt(t) && (e.value = "" + Wt(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? ks(e, h, Wt(t)) : a != null ? ks(e, h, Wt(a)) : r != null && e.removeAttribute("value"), c == null && u != null && (e.defaultChecked = !!u), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + Wt(y) : e.removeAttribute("name");
  }
  function Pd(e, t, a, r, c, u, h, y) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        ys(e);
        return;
      }
      a = a != null ? "" + Wt(a) : "", t = t != null ? "" + Wt(t) : a, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    r = r ?? c, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = y ? e.checked : !!r, e.defaultChecked = !!r, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), ys(e);
  }
  function ks(e, t, a) {
    t === "number" && vr(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function so(e, t, a, r) {
    if (e = e.options, t) {
      t = {};
      for (var c = 0; c < a.length; c++)
        t["$" + a[c]] = !0;
      for (a = 0; a < e.length; a++)
        c = t.hasOwnProperty("$" + e[a].value), e[a].selected !== c && (e[a].selected = c), c && r && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Wt(a), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === a) {
          e[c].selected = !0, r && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Id(e, t, a) {
    if (t != null && (t = "" + Wt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Wt(a) : "";
  }
  function Fd(e, t, a, r) {
    if (t == null) {
      if (r != null) {
        if (a != null) throw Error(l(92));
        if (J(r)) {
          if (1 < r.length) throw Error(l(93));
          r = r[0];
        }
        a = r;
      }
      a == null && (a = ""), t = a;
    }
    a = Wt(t), e.defaultValue = a, r = e.textContent, r === a && r !== "" && r !== null && (e.value = r), ys(e);
  }
  function co(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Av = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Qd(e, t, a) {
    var r = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Av.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Wd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(l(62));
    if (e = e.style, a != null) {
      for (var r in a)
        !a.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
      for (var c in t)
        r = t[c], t.hasOwnProperty(c) && a[c] !== r && Qd(e, c, r);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Qd(e, u, t[u]);
  }
  function Ss(e) {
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
  var Cv = /* @__PURE__ */ new Map([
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
  ]), Mv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function yr(e) {
    return Mv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Cn() {
  }
  var xs = null;
  function ws(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var uo = null, mo = null;
  function Jd(e) {
    var t = io(e);
    if (t && (e = t.stateNode)) {
      var a = e[jt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (bs(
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
              'input[name="' + Jt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var r = a[t];
              if (r !== e && r.form === e.form) {
                var c = r[jt] || null;
                if (!c) throw Error(l(90));
                bs(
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
              r = a[t], r.form === e.form && $d(r);
          }
          break e;
        case "textarea":
          Id(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && so(e, !!a.multiple, t, !1);
      }
    }
  }
  var Es = !1;
  function em(e, t, a) {
    if (Es) return e(t, a);
    Es = !0;
    try {
      var r = e(t);
      return r;
    } finally {
      if (Es = !1, (uo !== null || mo !== null) && (rl(), uo && (t = uo, e = mo, mo = uo = null, Jd(t), e)))
        for (t = 0; t < e.length; t++) Jd(e[t]);
    }
  }
  function oi(e, t) {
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
  var Mn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ts = !1;
  if (Mn)
    try {
      var ii = {};
      Object.defineProperty(ii, "passive", {
        get: function() {
          Ts = !0;
        }
      }), window.addEventListener("test", ii, ii), window.removeEventListener("test", ii, ii);
    } catch {
      Ts = !1;
    }
  var ta = null, zs = null, br = null;
  function tm() {
    if (br) return br;
    var e, t = zs, a = t.length, r, c = "value" in ta ? ta.value : ta.textContent, u = c.length;
    for (e = 0; e < a && t[e] === c[e]; e++) ;
    var h = a - e;
    for (r = 1; r <= h && t[a - r] === c[u - r]; r++) ;
    return br = c.slice(e, 1 < r ? 1 - r : void 0);
  }
  function kr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Sr() {
    return !0;
  }
  function nm() {
    return !1;
  }
  function Dt(e) {
    function t(a, r, c, u, h) {
      this._reactName = a, this._targetInst = c, this.type = r, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var y in e)
        e.hasOwnProperty(y) && (a = e[y], this[y] = a ? a(u) : u[y]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Sr : nm, this.isPropagationStopped = nm, this;
    }
    return b(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Sr);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Sr);
      },
      persist: function() {
      },
      isPersistent: Sr
    }), t;
  }
  var La = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, xr = Dt(La), ri = b({}, La, { view: 0, detail: 0 }), Ov = Dt(ri), Ns, As, li, wr = b({}, ri, {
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
    getModifierState: Ms,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== li && (li && e.type === "mousemove" ? (Ns = e.screenX - li.screenX, As = e.screenY - li.screenY) : As = Ns = 0, li = e), Ns);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : As;
    }
  }), am = Dt(wr), Rv = b({}, wr, { dataTransfer: 0 }), jv = Dt(Rv), Dv = b({}, ri, { relatedTarget: 0 }), Cs = Dt(Dv), Lv = b({}, La, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Uv = Dt(Lv), Yv = b({}, La, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Hv = Dt(Yv), Zv = b({}, La, { data: 0 }), om = Dt(Zv), Bv = {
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
  }, Gv = {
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
  }, Kv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function qv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Kv[e]) ? !!t[e] : !1;
  }
  function Ms() {
    return qv;
  }
  var Vv = b({}, ri, {
    key: function(e) {
      if (e.key) {
        var t = Bv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = kr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Gv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ms,
    charCode: function(e) {
      return e.type === "keypress" ? kr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? kr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Xv = Dt(Vv), $v = b({}, wr, {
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
  }), im = Dt($v), Pv = b({}, ri, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ms
  }), Iv = Dt(Pv), Fv = b({}, La, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Qv = Dt(Fv), Wv = b({}, wr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Jv = Dt(Wv), ey = b({}, La, {
    newState: 0,
    oldState: 0
  }), ty = Dt(ey), ny = [9, 13, 27, 32], Os = Mn && "CompositionEvent" in window, si = null;
  Mn && "documentMode" in document && (si = document.documentMode);
  var ay = Mn && "TextEvent" in window && !si, rm = Mn && (!Os || si && 8 < si && 11 >= si), lm = " ", sm = !1;
  function cm(e, t) {
    switch (e) {
      case "keyup":
        return ny.indexOf(t.keyCode) !== -1;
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
  function um(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var fo = !1;
  function oy(e, t) {
    switch (e) {
      case "compositionend":
        return um(t);
      case "keypress":
        return t.which !== 32 ? null : (sm = !0, lm);
      case "textInput":
        return e = t.data, e === lm && sm ? null : e;
      default:
        return null;
    }
  }
  function iy(e, t) {
    if (fo)
      return e === "compositionend" || !Os && cm(e, t) ? (e = tm(), br = zs = ta = null, fo = !1, e) : null;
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
        return rm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ry = {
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
  function dm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ry[e.type] : t === "textarea";
  }
  function mm(e, t, a, r) {
    uo ? mo ? mo.push(r) : mo = [r] : uo = r, t = fl(t, "onChange"), 0 < t.length && (a = new xr(
      "onChange",
      "change",
      null,
      a,
      r
    ), e.push({ event: a, listeners: t }));
  }
  var ci = null, ui = null;
  function ly(e) {
    I_(e, 0);
  }
  function Er(e) {
    var t = ai(e);
    if ($d(t)) return e;
  }
  function fm(e, t) {
    if (e === "change") return t;
  }
  var _m = !1;
  if (Mn) {
    var Rs;
    if (Mn) {
      var js = "oninput" in document;
      if (!js) {
        var pm = document.createElement("div");
        pm.setAttribute("oninput", "return;"), js = typeof pm.oninput == "function";
      }
      Rs = js;
    } else Rs = !1;
    _m = Rs && (!document.documentMode || 9 < document.documentMode);
  }
  function gm() {
    ci && (ci.detachEvent("onpropertychange", hm), ui = ci = null);
  }
  function hm(e) {
    if (e.propertyName === "value" && Er(ui)) {
      var t = [];
      mm(
        t,
        ui,
        e,
        ws(e)
      ), em(ly, t);
    }
  }
  function sy(e, t, a) {
    e === "focusin" ? (gm(), ci = t, ui = a, ci.attachEvent("onpropertychange", hm)) : e === "focusout" && gm();
  }
  function cy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Er(ui);
  }
  function uy(e, t) {
    if (e === "click") return Er(t);
  }
  function dy(e, t) {
    if (e === "input" || e === "change")
      return Er(t);
  }
  function my(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Kt = typeof Object.is == "function" ? Object.is : my;
  function di(e, t) {
    if (Kt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), r = Object.keys(t);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var c = a[r];
      if (!gt.call(t, c) || !Kt(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function vm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ym(e, t) {
    var a = vm(e);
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
      a = vm(a);
    }
  }
  function bm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? bm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function km(e) {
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
  function Ds(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var fy = Mn && "documentMode" in document && 11 >= document.documentMode, _o = null, Ls = null, mi = null, Us = !1;
  function Sm(e, t, a) {
    var r = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Us || _o == null || _o !== vr(r) || (r = _o, "selectionStart" in r && Ds(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), mi && di(mi, r) || (mi = r, r = fl(Ls, "onSelect"), 0 < r.length && (t = new xr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: r }), t.target = _o)));
  }
  function Ua(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var po = {
    animationend: Ua("Animation", "AnimationEnd"),
    animationiteration: Ua("Animation", "AnimationIteration"),
    animationstart: Ua("Animation", "AnimationStart"),
    transitionrun: Ua("Transition", "TransitionRun"),
    transitionstart: Ua("Transition", "TransitionStart"),
    transitioncancel: Ua("Transition", "TransitionCancel"),
    transitionend: Ua("Transition", "TransitionEnd")
  }, Ys = {}, xm = {};
  Mn && (xm = document.createElement("div").style, "AnimationEvent" in window || (delete po.animationend.animation, delete po.animationiteration.animation, delete po.animationstart.animation), "TransitionEvent" in window || delete po.transitionend.transition);
  function Ya(e) {
    if (Ys[e]) return Ys[e];
    if (!po[e]) return e;
    var t = po[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in xm)
        return Ys[e] = t[a];
    return e;
  }
  var wm = Ya("animationend"), Em = Ya("animationiteration"), Tm = Ya("animationstart"), _y = Ya("transitionrun"), py = Ya("transitionstart"), gy = Ya("transitioncancel"), zm = Ya("transitionend"), Nm = /* @__PURE__ */ new Map(), Hs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Hs.push("scrollEnd");
  function hn(e, t) {
    Nm.set(e, t), Da(t, [e]);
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
  }, en = [], go = 0, Zs = 0;
  function zr() {
    for (var e = go, t = Zs = go = 0; t < e; ) {
      var a = en[t];
      en[t++] = null;
      var r = en[t];
      en[t++] = null;
      var c = en[t];
      en[t++] = null;
      var u = en[t];
      if (en[t++] = null, r !== null && c !== null) {
        var h = r.pending;
        h === null ? c.next = c : (c.next = h.next, h.next = c), r.pending = c;
      }
      u !== 0 && Am(a, c, u);
    }
  }
  function Nr(e, t, a, r) {
    en[go++] = e, en[go++] = t, en[go++] = a, en[go++] = r, Zs |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
  }
  function Bs(e, t, a, r) {
    return Nr(e, t, a, r), Ar(e);
  }
  function Ha(e, t) {
    return Nr(e, null, null, t), Ar(e);
  }
  function Am(e, t, a) {
    e.lanes |= a;
    var r = e.alternate;
    r !== null && (r.lanes |= a);
    for (var c = !1, u = e.return; u !== null; )
      u.childLanes |= a, r = u.alternate, r !== null && (r.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (c = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, c && t !== null && (c = 31 - Gt(a), e = u.hiddenUpdates, r = e[c], r === null ? e[c] = [t] : r.push(t), t.lane = a | 536870912), u) : null;
  }
  function Ar(e) {
    if (50 < ji)
      throw ji = 0, Fc = null, Error(l(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ho = {};
  function hy(e, t, a, r) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function qt(e, t, a, r) {
    return new hy(e, t, a, r);
  }
  function Gs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function On(e, t) {
    var a = e.alternate;
    return a === null ? (a = qt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Cm(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Cr(e, t, a, r, c, u) {
    var h = 0;
    if (r = e, typeof e == "function") Gs(e) && (h = 1);
    else if (typeof e == "string")
      h = Sb(
        e,
        a,
        te.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case ne:
          return e = qt(31, a, t, c), e.elementType = ne, e.lanes = u, e;
        case C:
          return Za(a.children, c, u, t);
        case O:
          h = 8, c |= 24;
          break;
        case A:
          return e = qt(12, a, t, c | 2), e.elementType = A, e.lanes = u, e;
        case B:
          return e = qt(13, a, t, c), e.elementType = B, e.lanes = u, e;
        case Q:
          return e = qt(19, a, t, c), e.elementType = Q, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case R:
                h = 10;
                break e;
              case H:
                h = 9;
                break e;
              case U:
                h = 11;
                break e;
              case q:
                h = 14;
                break e;
              case ee:
                h = 16, r = null;
                break e;
            }
          h = 29, a = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), r = null;
      }
    return t = qt(h, a, t, c), t.elementType = e, t.type = r, t.lanes = u, t;
  }
  function Za(e, t, a, r) {
    return e = qt(7, e, r, t), e.lanes = a, e;
  }
  function Ks(e, t, a) {
    return e = qt(6, e, null, t), e.lanes = a, e;
  }
  function Mm(e) {
    var t = qt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function qs(e, t, a) {
    return t = qt(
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
  var Om = /* @__PURE__ */ new WeakMap();
  function tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Om.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Le(t)
      }, Om.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Le(t)
    };
  }
  var vo = [], yo = 0, Mr = null, fi = 0, nn = [], an = 0, na = null, wn = 1, En = "";
  function Rn(e, t) {
    vo[yo++] = fi, vo[yo++] = Mr, Mr = e, fi = t;
  }
  function Rm(e, t, a) {
    nn[an++] = wn, nn[an++] = En, nn[an++] = na, na = e;
    var r = wn;
    e = En;
    var c = 32 - Gt(r) - 1;
    r &= ~(1 << c), a += 1;
    var u = 32 - Gt(t) + c;
    if (30 < u) {
      var h = c - c % 5;
      u = (r & (1 << h) - 1).toString(32), r >>= h, c -= h, wn = 1 << 32 - Gt(t) + c | a << c | r, En = u + e;
    } else
      wn = 1 << u | a << c | r, En = e;
  }
  function Vs(e) {
    e.return !== null && (Rn(e, 1), Rm(e, 1, 0));
  }
  function Xs(e) {
    for (; e === Mr; )
      Mr = vo[--yo], vo[yo] = null, fi = vo[--yo], vo[yo] = null;
    for (; e === na; )
      na = nn[--an], nn[an] = null, En = nn[--an], nn[an] = null, wn = nn[--an], nn[an] = null;
  }
  function jm(e, t) {
    nn[an++] = wn, nn[an++] = En, nn[an++] = na, wn = t.id, En = t.overflow, na = e;
  }
  var bt = null, Ie = null, Re = !1, aa = null, on = !1, $s = Error(l(519));
  function oa(e) {
    var t = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw _i(tn(t, e)), $s;
  }
  function Dm(e) {
    var t = e.stateNode, a = e.type, r = e.memoizedProps;
    switch (t[yt] = e, t[jt] = r, a) {
      case "dialog":
        Ce("cancel", t), Ce("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ce("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Li.length; a++)
          Ce(Li[a], t);
        break;
      case "source":
        Ce("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ce("error", t), Ce("load", t);
        break;
      case "details":
        Ce("toggle", t);
        break;
      case "input":
        Ce("invalid", t), Pd(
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
        Ce("invalid", t);
        break;
      case "textarea":
        Ce("invalid", t), Fd(t, r.value, r.defaultValue, r.children);
    }
    a = r.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || r.suppressHydrationWarning === !0 || J_(t.textContent, a) ? (r.popover != null && (Ce("beforetoggle", t), Ce("toggle", t)), r.onScroll != null && Ce("scroll", t), r.onScrollEnd != null && Ce("scrollend", t), r.onClick != null && (t.onclick = Cn), t = !0) : t = !1, t || oa(e, !0);
  }
  function Lm(e) {
    for (bt = e.return; bt; )
      switch (bt.tag) {
        case 5:
        case 31:
        case 13:
          on = !1;
          return;
        case 27:
        case 3:
          on = !0;
          return;
        default:
          bt = bt.return;
      }
  }
  function bo(e) {
    if (e !== bt) return !1;
    if (!Re) return Lm(e), Re = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || du(e.type, e.memoizedProps)), a = !a), a && Ie && oa(e), Lm(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Ie = sp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Ie = sp(e);
    } else
      t === 27 ? (t = Ie, va(e.type) ? (e = gu, gu = null, Ie = e) : Ie = t) : Ie = bt ? ln(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ba() {
    Ie = bt = null, Re = !1;
  }
  function Ps() {
    var e = aa;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), aa = null), e;
  }
  function _i(e) {
    aa === null ? aa = [e] : aa.push(e);
  }
  var Is = x(null), Ga = null, jn = null;
  function ia(e, t, a) {
    F(Is, t._currentValue), t._currentValue = a;
  }
  function Dn(e) {
    e._currentValue = Is.current, Y(Is);
  }
  function Fs(e, t, a) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Qs(e, t, a, r) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var u = c.dependencies;
      if (u !== null) {
        var h = c.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var y = u;
          u = c;
          for (var w = 0; w < t.length; w++)
            if (y.context === t[w]) {
              u.lanes |= a, y = u.alternate, y !== null && (y.lanes |= a), Fs(
                u.return,
                a,
                e
              ), r || (h = null);
              break e;
            }
          u = y.next;
        }
      } else if (c.tag === 18) {
        if (h = c.return, h === null) throw Error(l(341));
        h.lanes |= a, u = h.alternate, u !== null && (u.lanes |= a), Fs(h, a, e), h = null;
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
  function ko(e, t, a, r) {
    e = null;
    for (var c = t, u = !1; c !== null; ) {
      if (!u) {
        if ((c.flags & 524288) !== 0) u = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var h = c.alternate;
        if (h === null) throw Error(l(387));
        if (h = h.memoizedProps, h !== null) {
          var y = c.type;
          Kt(c.pendingProps.value, h.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (c === xe.current) {
        if (h = c.alternate, h === null) throw Error(l(387));
        h.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(Bi) : e = [Bi]);
      }
      c = c.return;
    }
    e !== null && Qs(
      t,
      e,
      a,
      r
    ), t.flags |= 262144;
  }
  function Or(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Kt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ka(e) {
    Ga = e, jn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function kt(e) {
    return Um(Ga, e);
  }
  function Rr(e, t) {
    return Ga === null && Ka(e), Um(e, t);
  }
  function Um(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, jn === null) {
      if (e === null) throw Error(l(308));
      jn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else jn = jn.next = t;
    return a;
  }
  var vy = typeof AbortController < "u" ? AbortController : function() {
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
  }, yy = n.unstable_scheduleCallback, by = n.unstable_NormalPriority, st = {
    $$typeof: R,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ws() {
    return {
      controller: new vy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pi(e) {
    e.refCount--, e.refCount === 0 && yy(by, function() {
      e.controller.abort();
    });
  }
  var gi = null, Js = 0, So = 0, xo = null;
  function ky(e, t) {
    if (gi === null) {
      var a = gi = [];
      Js = 0, So = nu(), xo = {
        status: "pending",
        value: void 0,
        then: function(r) {
          a.push(r);
        }
      };
    }
    return Js++, t.then(Ym, Ym), t;
  }
  function Ym() {
    if (--Js === 0 && gi !== null) {
      xo !== null && (xo.status = "fulfilled");
      var e = gi;
      gi = null, So = 0, xo = null;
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
  var Hm = E.S;
  E.S = function(e, t) {
    x_ = Nt(), typeof t == "object" && t !== null && typeof t.then == "function" && ky(e, t), Hm !== null && Hm(e, t);
  };
  var qa = x(null);
  function ec() {
    var e = qa.current;
    return e !== null ? e : Pe.pooledCache;
  }
  function jr(e, t) {
    t === null ? F(qa, qa.current) : F(qa, t.pool);
  }
  function Zm() {
    var e = ec();
    return e === null ? null : { parent: st._currentValue, pool: e };
  }
  var wo = Error(l(460)), tc = Error(l(474)), Dr = Error(l(542)), Lr = { then: function() {
  } };
  function Bm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Gm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Cn, Cn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, qm(e), e;
      default:
        if (typeof t.status == "string") t.then(Cn, Cn);
        else {
          if (e = Pe, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, qm(e), e;
        }
        throw Xa = t, wo;
    }
  }
  function Va(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Xa = a, wo) : a;
    }
  }
  var Xa = null;
  function Km() {
    if (Xa === null) throw Error(l(459));
    var e = Xa;
    return Xa = null, e;
  }
  function qm(e) {
    if (e === wo || e === Dr)
      throw Error(l(483));
  }
  var Eo = null, hi = 0;
  function Ur(e) {
    var t = hi;
    return hi += 1, Eo === null && (Eo = []), Gm(Eo, e, t);
  }
  function vi(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Yr(e, t) {
    throw t.$$typeof === k ? Error(l(525)) : (e = Object.prototype.toString.call(t), Error(
      l(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Vm(e) {
    function t(M, z) {
      if (e) {
        var j = M.deletions;
        j === null ? (M.deletions = [z], M.flags |= 16) : j.push(z);
      }
    }
    function a(M, z) {
      if (!e) return null;
      for (; z !== null; )
        t(M, z), z = z.sibling;
      return null;
    }
    function r(M) {
      for (var z = /* @__PURE__ */ new Map(); M !== null; )
        M.key !== null ? z.set(M.key, M) : z.set(M.index, M), M = M.sibling;
      return z;
    }
    function c(M, z) {
      return M = On(M, z), M.index = 0, M.sibling = null, M;
    }
    function u(M, z, j) {
      return M.index = j, e ? (j = M.alternate, j !== null ? (j = j.index, j < z ? (M.flags |= 67108866, z) : j) : (M.flags |= 67108866, z)) : (M.flags |= 1048576, z);
    }
    function h(M) {
      return e && M.alternate === null && (M.flags |= 67108866), M;
    }
    function y(M, z, j, V) {
      return z === null || z.tag !== 6 ? (z = Ks(j, M.mode, V), z.return = M, z) : (z = c(z, j), z.return = M, z);
    }
    function w(M, z, j, V) {
      var pe = j.type;
      return pe === C ? K(
        M,
        z,
        j.props.children,
        V,
        j.key
      ) : z !== null && (z.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === ee && Va(pe) === z.type) ? (z = c(z, j.props), vi(z, j), z.return = M, z) : (z = Cr(
        j.type,
        j.key,
        j.props,
        null,
        M.mode,
        V
      ), vi(z, j), z.return = M, z);
    }
    function D(M, z, j, V) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== j.containerInfo || z.stateNode.implementation !== j.implementation ? (z = qs(j, M.mode, V), z.return = M, z) : (z = c(z, j.children || []), z.return = M, z);
    }
    function K(M, z, j, V, pe) {
      return z === null || z.tag !== 7 ? (z = Za(
        j,
        M.mode,
        V,
        pe
      ), z.return = M, z) : (z = c(z, j), z.return = M, z);
    }
    function P(M, z, j) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = Ks(
          "" + z,
          M.mode,
          j
        ), z.return = M, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case S:
            return j = Cr(
              z.type,
              z.key,
              z.props,
              null,
              M.mode,
              j
            ), vi(j, z), j.return = M, j;
          case T:
            return z = qs(
              z,
              M.mode,
              j
            ), z.return = M, z;
          case ee:
            return z = Va(z), P(M, z, j);
        }
        if (J(z) || I(z))
          return z = Za(
            z,
            M.mode,
            j,
            null
          ), z.return = M, z;
        if (typeof z.then == "function")
          return P(M, Ur(z), j);
        if (z.$$typeof === R)
          return P(
            M,
            Rr(M, z),
            j
          );
        Yr(M, z);
      }
      return null;
    }
    function L(M, z, j, V) {
      var pe = z !== null ? z.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return pe !== null ? null : y(M, z, "" + j, V);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case S:
            return j.key === pe ? w(M, z, j, V) : null;
          case T:
            return j.key === pe ? D(M, z, j, V) : null;
          case ee:
            return j = Va(j), L(M, z, j, V);
        }
        if (J(j) || I(j))
          return pe !== null ? null : K(M, z, j, V, null);
        if (typeof j.then == "function")
          return L(
            M,
            z,
            Ur(j),
            V
          );
        if (j.$$typeof === R)
          return L(
            M,
            z,
            Rr(M, j),
            V
          );
        Yr(M, j);
      }
      return null;
    }
    function Z(M, z, j, V, pe) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return M = M.get(j) || null, y(z, M, "" + V, pe);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case S:
            return M = M.get(
              V.key === null ? j : V.key
            ) || null, w(z, M, V, pe);
          case T:
            return M = M.get(
              V.key === null ? j : V.key
            ) || null, D(z, M, V, pe);
          case ee:
            return V = Va(V), Z(
              M,
              z,
              j,
              V,
              pe
            );
        }
        if (J(V) || I(V))
          return M = M.get(j) || null, K(z, M, V, pe, null);
        if (typeof V.then == "function")
          return Z(
            M,
            z,
            j,
            Ur(V),
            pe
          );
        if (V.$$typeof === R)
          return Z(
            M,
            z,
            j,
            Rr(z, V),
            pe
          );
        Yr(z, V);
      }
      return null;
    }
    function de(M, z, j, V) {
      for (var pe = null, Ue = null, me = z, Te = z = 0, Oe = null; me !== null && Te < j.length; Te++) {
        me.index > Te ? (Oe = me, me = null) : Oe = me.sibling;
        var Ye = L(
          M,
          me,
          j[Te],
          V
        );
        if (Ye === null) {
          me === null && (me = Oe);
          break;
        }
        e && me && Ye.alternate === null && t(M, me), z = u(Ye, z, Te), Ue === null ? pe = Ye : Ue.sibling = Ye, Ue = Ye, me = Oe;
      }
      if (Te === j.length)
        return a(M, me), Re && Rn(M, Te), pe;
      if (me === null) {
        for (; Te < j.length; Te++)
          me = P(M, j[Te], V), me !== null && (z = u(
            me,
            z,
            Te
          ), Ue === null ? pe = me : Ue.sibling = me, Ue = me);
        return Re && Rn(M, Te), pe;
      }
      for (me = r(me); Te < j.length; Te++)
        Oe = Z(
          me,
          M,
          Te,
          j[Te],
          V
        ), Oe !== null && (e && Oe.alternate !== null && me.delete(
          Oe.key === null ? Te : Oe.key
        ), z = u(
          Oe,
          z,
          Te
        ), Ue === null ? pe = Oe : Ue.sibling = Oe, Ue = Oe);
      return e && me.forEach(function(xa) {
        return t(M, xa);
      }), Re && Rn(M, Te), pe;
    }
    function ke(M, z, j, V) {
      if (j == null) throw Error(l(151));
      for (var pe = null, Ue = null, me = z, Te = z = 0, Oe = null, Ye = j.next(); me !== null && !Ye.done; Te++, Ye = j.next()) {
        me.index > Te ? (Oe = me, me = null) : Oe = me.sibling;
        var xa = L(M, me, Ye.value, V);
        if (xa === null) {
          me === null && (me = Oe);
          break;
        }
        e && me && xa.alternate === null && t(M, me), z = u(xa, z, Te), Ue === null ? pe = xa : Ue.sibling = xa, Ue = xa, me = Oe;
      }
      if (Ye.done)
        return a(M, me), Re && Rn(M, Te), pe;
      if (me === null) {
        for (; !Ye.done; Te++, Ye = j.next())
          Ye = P(M, Ye.value, V), Ye !== null && (z = u(Ye, z, Te), Ue === null ? pe = Ye : Ue.sibling = Ye, Ue = Ye);
        return Re && Rn(M, Te), pe;
      }
      for (me = r(me); !Ye.done; Te++, Ye = j.next())
        Ye = Z(me, M, Te, Ye.value, V), Ye !== null && (e && Ye.alternate !== null && me.delete(Ye.key === null ? Te : Ye.key), z = u(Ye, z, Te), Ue === null ? pe = Ye : Ue.sibling = Ye, Ue = Ye);
      return e && me.forEach(function(Rb) {
        return t(M, Rb);
      }), Re && Rn(M, Te), pe;
    }
    function $e(M, z, j, V) {
      if (typeof j == "object" && j !== null && j.type === C && j.key === null && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case S:
            e: {
              for (var pe = j.key; z !== null; ) {
                if (z.key === pe) {
                  if (pe = j.type, pe === C) {
                    if (z.tag === 7) {
                      a(
                        M,
                        z.sibling
                      ), V = c(
                        z,
                        j.props.children
                      ), V.return = M, M = V;
                      break e;
                    }
                  } else if (z.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === ee && Va(pe) === z.type) {
                    a(
                      M,
                      z.sibling
                    ), V = c(z, j.props), vi(V, j), V.return = M, M = V;
                    break e;
                  }
                  a(M, z);
                  break;
                } else t(M, z);
                z = z.sibling;
              }
              j.type === C ? (V = Za(
                j.props.children,
                M.mode,
                V,
                j.key
              ), V.return = M, M = V) : (V = Cr(
                j.type,
                j.key,
                j.props,
                null,
                M.mode,
                V
              ), vi(V, j), V.return = M, M = V);
            }
            return h(M);
          case T:
            e: {
              for (pe = j.key; z !== null; ) {
                if (z.key === pe)
                  if (z.tag === 4 && z.stateNode.containerInfo === j.containerInfo && z.stateNode.implementation === j.implementation) {
                    a(
                      M,
                      z.sibling
                    ), V = c(z, j.children || []), V.return = M, M = V;
                    break e;
                  } else {
                    a(M, z);
                    break;
                  }
                else t(M, z);
                z = z.sibling;
              }
              V = qs(j, M.mode, V), V.return = M, M = V;
            }
            return h(M);
          case ee:
            return j = Va(j), $e(
              M,
              z,
              j,
              V
            );
        }
        if (J(j))
          return de(
            M,
            z,
            j,
            V
          );
        if (I(j)) {
          if (pe = I(j), typeof pe != "function") throw Error(l(150));
          return j = pe.call(j), ke(
            M,
            z,
            j,
            V
          );
        }
        if (typeof j.then == "function")
          return $e(
            M,
            z,
            Ur(j),
            V
          );
        if (j.$$typeof === R)
          return $e(
            M,
            z,
            Rr(M, j),
            V
          );
        Yr(M, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint" ? (j = "" + j, z !== null && z.tag === 6 ? (a(M, z.sibling), V = c(z, j), V.return = M, M = V) : (a(M, z), V = Ks(j, M.mode, V), V.return = M, M = V), h(M)) : a(M, z);
    }
    return function(M, z, j, V) {
      try {
        hi = 0;
        var pe = $e(
          M,
          z,
          j,
          V
        );
        return Eo = null, pe;
      } catch (me) {
        if (me === wo || me === Dr) throw me;
        var Ue = qt(29, me, null, M.mode);
        return Ue.lanes = V, Ue.return = M, Ue;
      }
    };
  }
  var $a = Vm(!0), Xm = Vm(!1), ra = !1;
  function nc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ac(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function la(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function sa(e, t, a) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Ze & 2) !== 0) {
      var c = r.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), r.pending = t, t = Ar(e), Am(e, null, a), t;
    }
    return Nr(e, r, t, a), Ar(e);
  }
  function yi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Ud(e, a);
    }
  }
  function oc(e, t) {
    var a = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, a === r)) {
      var c = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var h = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? c = u = h : u = u.next = h, a = a.next;
        } while (a !== null);
        u === null ? c = u = t : u = u.next = t;
      } else c = u = t;
      a = {
        baseState: r.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: u,
        shared: r.shared,
        callbacks: r.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var ic = !1;
  function bi() {
    if (ic) {
      var e = xo;
      if (e !== null) throw e;
    }
  }
  function ki(e, t, a, r) {
    ic = !1;
    var c = e.updateQueue;
    ra = !1;
    var u = c.firstBaseUpdate, h = c.lastBaseUpdate, y = c.shared.pending;
    if (y !== null) {
      c.shared.pending = null;
      var w = y, D = w.next;
      w.next = null, h === null ? u = D : h.next = D, h = w;
      var K = e.alternate;
      K !== null && (K = K.updateQueue, y = K.lastBaseUpdate, y !== h && (y === null ? K.firstBaseUpdate = D : y.next = D, K.lastBaseUpdate = w));
    }
    if (u !== null) {
      var P = c.baseState;
      h = 0, K = D = w = null, y = u;
      do {
        var L = y.lane & -536870913, Z = L !== y.lane;
        if (Z ? (Me & L) === L : (r & L) === L) {
          L !== 0 && L === So && (ic = !0), K !== null && (K = K.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var de = e, ke = y;
            L = t;
            var $e = a;
            switch (ke.tag) {
              case 1:
                if (de = ke.payload, typeof de == "function") {
                  P = de.call($e, P, L);
                  break e;
                }
                P = de;
                break e;
              case 3:
                de.flags = de.flags & -65537 | 128;
              case 0:
                if (de = ke.payload, L = typeof de == "function" ? de.call($e, P, L) : de, L == null) break e;
                P = b({}, P, L);
                break e;
              case 2:
                ra = !0;
            }
          }
          L = y.callback, L !== null && (e.flags |= 64, Z && (e.flags |= 8192), Z = c.callbacks, Z === null ? c.callbacks = [L] : Z.push(L));
        } else
          Z = {
            lane: L,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, K === null ? (D = K = Z, w = P) : K = K.next = Z, h |= L;
        if (y = y.next, y === null) {
          if (y = c.shared.pending, y === null)
            break;
          Z = y, y = Z.next, Z.next = null, c.lastBaseUpdate = Z, c.shared.pending = null;
        }
      } while (!0);
      K === null && (w = P), c.baseState = w, c.firstBaseUpdate = D, c.lastBaseUpdate = K, u === null && (c.shared.lanes = 0), fa |= h, e.lanes = h, e.memoizedState = P;
    }
  }
  function $m(e, t) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(t);
  }
  function Pm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        $m(a[e], t);
  }
  var To = x(null), Hr = x(0);
  function Im(e, t) {
    e = qn, F(Hr, e), F(To, t), qn = e | t.baseLanes;
  }
  function rc() {
    F(Hr, qn), F(To, To.current);
  }
  function lc() {
    qn = Hr.current, Y(To), Y(Hr);
  }
  var Vt = x(null), rn = null;
  function ca(e) {
    var t = e.alternate;
    F(it, it.current & 1), F(Vt, e), rn === null && (t === null || To.current !== null || t.memoizedState !== null) && (rn = e);
  }
  function sc(e) {
    F(it, it.current), F(Vt, e), rn === null && (rn = e);
  }
  function Fm(e) {
    e.tag === 22 ? (F(it, it.current), F(Vt, e), rn === null && (rn = e)) : ua();
  }
  function ua() {
    F(it, it.current), F(Vt, Vt.current);
  }
  function Xt(e) {
    Y(Vt), rn === e && (rn = null), Y(it);
  }
  var it = x(0);
  function Zr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || _u(a) || pu(a)))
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
  var Ln = 0, Ee = null, Ve = null, ct = null, Br = !1, zo = !1, Pa = !1, Gr = 0, Si = 0, No = null, xy = 0;
  function et() {
    throw Error(l(321));
  }
  function cc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Kt(e[a], t[a])) return !1;
    return !0;
  }
  function uc(e, t, a, r, c, u) {
    return Ln = u, Ee = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, E.H = e === null || e.memoizedState === null ? jf : Ec, Pa = !1, u = a(r, c), Pa = !1, zo && (u = Wm(
      t,
      a,
      r,
      c
    )), Qm(e), u;
  }
  function Qm(e) {
    E.H = Ei;
    var t = Ve !== null && Ve.next !== null;
    if (Ln = 0, ct = Ve = Ee = null, Br = !1, Si = 0, No = null, t) throw Error(l(300));
    e === null || ut || (e = e.dependencies, e !== null && Or(e) && (ut = !0));
  }
  function Wm(e, t, a, r) {
    Ee = e;
    var c = 0;
    do {
      if (zo && (No = null), Si = 0, zo = !1, 25 <= c) throw Error(l(301));
      if (c += 1, ct = Ve = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      E.H = Df, u = t(a, r);
    } while (zo);
    return u;
  }
  function wy() {
    var e = E.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xi(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (Ee.flags |= 1024), t;
  }
  function dc() {
    var e = Gr !== 0;
    return Gr = 0, e;
  }
  function mc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function fc(e) {
    if (Br) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Br = !1;
    }
    Ln = 0, ct = Ve = Ee = null, zo = !1, Si = Gr = 0, No = null;
  }
  function Ct() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ct === null ? Ee.memoizedState = ct = e : ct = ct.next = e, ct;
  }
  function rt() {
    if (Ve === null) {
      var e = Ee.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = ct === null ? Ee.memoizedState : ct.next;
    if (t !== null)
      ct = t, Ve = e;
    else {
      if (e === null)
        throw Ee.alternate === null ? Error(l(467)) : Error(l(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, ct === null ? Ee.memoizedState = ct = e : ct = ct.next = e;
    }
    return ct;
  }
  function Kr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xi(e) {
    var t = Si;
    return Si += 1, No === null && (No = []), e = Gm(No, e, t), t = Ee, (ct === null ? t.memoizedState : ct.next) === null && (t = t.alternate, E.H = t === null || t.memoizedState === null ? jf : Ec), e;
  }
  function qr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xi(e);
      if (e.$$typeof === R) return kt(e);
    }
    throw Error(l(438, String(e)));
  }
  function _c(e) {
    var t = null, a = Ee.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var r = Ee.alternate;
      r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
        data: r.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Kr(), Ee.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), r = 0; r < e; r++)
        a[r] = _e;
    return t.index++, a;
  }
  function Un(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Vr(e) {
    var t = rt();
    return pc(t, Ve, e);
  }
  function pc(e, t, a) {
    var r = e.queue;
    if (r === null) throw Error(l(311));
    r.lastRenderedReducer = a;
    var c = e.baseQueue, u = r.pending;
    if (u !== null) {
      if (c !== null) {
        var h = c.next;
        c.next = u.next, u.next = h;
      }
      t.baseQueue = c = u, r.pending = null;
    }
    if (u = e.baseState, c === null) e.memoizedState = u;
    else {
      t = c.next;
      var y = h = null, w = null, D = t, K = !1;
      do {
        var P = D.lane & -536870913;
        if (P !== D.lane ? (Me & P) === P : (Ln & P) === P) {
          var L = D.revertLane;
          if (L === 0)
            w !== null && (w = w.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), P === So && (K = !0);
          else if ((Ln & L) === L) {
            D = D.next, L === So && (K = !0);
            continue;
          } else
            P = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, w === null ? (y = w = P, h = u) : w = w.next = P, Ee.lanes |= L, fa |= L;
          P = D.action, Pa && a(u, P), u = D.hasEagerState ? D.eagerState : a(u, P);
        } else
          L = {
            lane: P,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, w === null ? (y = w = L, h = u) : w = w.next = L, Ee.lanes |= P, fa |= P;
        D = D.next;
      } while (D !== null && D !== t);
      if (w === null ? h = u : w.next = y, !Kt(u, e.memoizedState) && (ut = !0, K && (a = xo, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = h, e.baseQueue = w, r.lastRenderedState = u;
    }
    return c === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
  }
  function gc(e) {
    var t = rt(), a = t.queue;
    if (a === null) throw Error(l(311));
    a.lastRenderedReducer = e;
    var r = a.dispatch, c = a.pending, u = t.memoizedState;
    if (c !== null) {
      a.pending = null;
      var h = c = c.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== c);
      Kt(u, t.memoizedState) || (ut = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, r];
  }
  function Jm(e, t, a) {
    var r = Ee, c = rt(), u = Re;
    if (u) {
      if (a === void 0) throw Error(l(407));
      a = a();
    } else a = t();
    var h = !Kt(
      (Ve || c).memoizedState,
      a
    );
    if (h && (c.memoizedState = a, ut = !0), c = c.queue, yc(nf.bind(null, r, c, e), [
      e
    ]), c.getSnapshot !== t || h || ct !== null && ct.memoizedState.tag & 1) {
      if (r.flags |= 2048, Ao(
        9,
        { destroy: void 0 },
        tf.bind(
          null,
          r,
          c,
          a,
          t
        ),
        null
      ), Pe === null) throw Error(l(349));
      u || (Ln & 127) !== 0 || ef(r, t, a);
    }
    return a;
  }
  function ef(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = Ee.updateQueue, t === null ? (t = Kr(), Ee.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function tf(e, t, a, r) {
    t.value = a, t.getSnapshot = r, af(t) && of(e);
  }
  function nf(e, t, a) {
    return a(function() {
      af(t) && of(e);
    });
  }
  function af(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Kt(e, a);
    } catch {
      return !0;
    }
  }
  function of(e) {
    var t = Ha(e, 2);
    t !== null && Zt(t, e, 2);
  }
  function hc(e) {
    var t = Ct();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Pa) {
        Jn(!0);
        try {
          a();
        } finally {
          Jn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Un,
      lastRenderedState: e
    }, t;
  }
  function rf(e, t, a, r) {
    return e.baseState = a, pc(
      e,
      Ve,
      typeof r == "function" ? r : Un
    );
  }
  function Ey(e, t, a, r, c) {
    if (Pr(e)) throw Error(l(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(h) {
          u.listeners.push(h);
        }
      };
      E.T !== null ? a(!0) : u.isTransition = !1, r(u), a = t.pending, a === null ? (u.next = t.pending = u, lf(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function lf(e, t) {
    var a = t.action, r = t.payload, c = e.state;
    if (t.isTransition) {
      var u = E.T, h = {};
      E.T = h;
      try {
        var y = a(c, r), w = E.S;
        w !== null && w(h, y), sf(e, t, y);
      } catch (D) {
        vc(e, t, D);
      } finally {
        u !== null && h.types !== null && (u.types = h.types), E.T = u;
      }
    } else
      try {
        u = a(c, r), sf(e, t, u);
      } catch (D) {
        vc(e, t, D);
      }
  }
  function sf(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(r) {
        cf(e, t, r);
      },
      function(r) {
        return vc(e, t, r);
      }
    ) : cf(e, t, a);
  }
  function cf(e, t, a) {
    t.status = "fulfilled", t.value = a, uf(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, lf(e, a)));
  }
  function vc(e, t, a) {
    var r = e.pending;
    if (e.pending = null, r !== null) {
      r = r.next;
      do
        t.status = "rejected", t.reason = a, uf(t), t = t.next;
      while (t !== r);
    }
    e.action = null;
  }
  function uf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function df(e, t) {
    return t;
  }
  function mf(e, t) {
    if (Re) {
      var a = Pe.formState;
      if (a !== null) {
        e: {
          var r = Ee;
          if (Re) {
            if (Ie) {
              t: {
                for (var c = Ie, u = on; c.nodeType !== 8; ) {
                  if (!u) {
                    c = null;
                    break t;
                  }
                  if (c = ln(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                u = c.data, c = u === "F!" || u === "F" ? c : null;
              }
              if (c) {
                Ie = ln(
                  c.nextSibling
                ), r = c.data === "F!";
                break e;
              }
            }
            oa(r);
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
      lastRenderedReducer: df,
      lastRenderedState: t
    }, a.queue = r, a = Mf.bind(
      null,
      Ee,
      r
    ), r.dispatch = a, r = hc(!1), u = wc.bind(
      null,
      Ee,
      !1,
      r.queue
    ), r = Ct(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, r.queue = c, a = Ey.bind(
      null,
      Ee,
      c,
      u,
      a
    ), c.dispatch = a, r.memoizedState = e, [t, a, !1];
  }
  function ff(e) {
    var t = rt();
    return _f(t, Ve, e);
  }
  function _f(e, t, a) {
    if (t = pc(
      e,
      t,
      df
    )[0], e = Vr(Un)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var r = xi(t);
      } catch (h) {
        throw h === wo ? Dr : h;
      }
    else r = t;
    t = rt();
    var c = t.queue, u = c.dispatch;
    return a !== t.memoizedState && (Ee.flags |= 2048, Ao(
      9,
      { destroy: void 0 },
      Ty.bind(null, c, a),
      null
    )), [r, u, e];
  }
  function Ty(e, t) {
    e.action = t;
  }
  function pf(e) {
    var t = rt(), a = Ve;
    if (a !== null)
      return _f(t, a, e);
    rt(), t = t.memoizedState, a = rt();
    var r = a.queue.dispatch;
    return a.memoizedState = e, [t, r, !1];
  }
  function Ao(e, t, a, r) {
    return e = { tag: e, create: a, deps: r, inst: t, next: null }, t = Ee.updateQueue, t === null && (t = Kr(), Ee.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (r = a.next, a.next = e, e.next = r, t.lastEffect = e), e;
  }
  function gf() {
    return rt().memoizedState;
  }
  function Xr(e, t, a, r) {
    var c = Ct();
    Ee.flags |= e, c.memoizedState = Ao(
      1 | t,
      { destroy: void 0 },
      a,
      r === void 0 ? null : r
    );
  }
  function $r(e, t, a, r) {
    var c = rt();
    r = r === void 0 ? null : r;
    var u = c.memoizedState.inst;
    Ve !== null && r !== null && cc(r, Ve.memoizedState.deps) ? c.memoizedState = Ao(t, u, a, r) : (Ee.flags |= e, c.memoizedState = Ao(
      1 | t,
      u,
      a,
      r
    ));
  }
  function hf(e, t) {
    Xr(8390656, 8, e, t);
  }
  function yc(e, t) {
    $r(2048, 8, e, t);
  }
  function zy(e) {
    Ee.flags |= 4;
    var t = Ee.updateQueue;
    if (t === null)
      t = Kr(), Ee.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function vf(e) {
    var t = rt().memoizedState;
    return zy({ ref: t, nextImpl: e }), function() {
      if ((Ze & 2) !== 0) throw Error(l(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function yf(e, t) {
    return $r(4, 2, e, t);
  }
  function bf(e, t) {
    return $r(4, 4, e, t);
  }
  function kf(e, t) {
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
  function Sf(e, t, a) {
    a = a != null ? a.concat([e]) : null, $r(4, 4, kf.bind(null, t, e), a);
  }
  function bc() {
  }
  function xf(e, t) {
    var a = rt();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return t !== null && cc(t, r[1]) ? r[0] : (a.memoizedState = [e, t], e);
  }
  function wf(e, t) {
    var a = rt();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    if (t !== null && cc(t, r[1]))
      return r[0];
    if (r = e(), Pa) {
      Jn(!0);
      try {
        e();
      } finally {
        Jn(!1);
      }
    }
    return a.memoizedState = [r, t], r;
  }
  function kc(e, t, a) {
    return a === void 0 || (Ln & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = E_(), Ee.lanes |= e, fa |= e, a);
  }
  function Ef(e, t, a, r) {
    return Kt(a, t) ? a : To.current !== null ? (e = kc(e, a, r), Kt(e, t) || (ut = !0), e) : (Ln & 42) === 0 || (Ln & 1073741824) !== 0 && (Me & 261930) === 0 ? (ut = !0, e.memoizedState = a) : (e = E_(), Ee.lanes |= e, fa |= e, t);
  }
  function Tf(e, t, a, r, c) {
    var u = X.p;
    X.p = u !== 0 && 8 > u ? u : 8;
    var h = E.T, y = {};
    E.T = y, wc(e, !1, t, a);
    try {
      var w = c(), D = E.S;
      if (D !== null && D(y, w), w !== null && typeof w == "object" && typeof w.then == "function") {
        var K = Sy(
          w,
          r
        );
        wi(
          e,
          t,
          K,
          It(e)
        );
      } else
        wi(
          e,
          t,
          r,
          It(e)
        );
    } catch (P) {
      wi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: P },
        It()
      );
    } finally {
      X.p = u, h !== null && y.types !== null && (h.types = y.types), E.T = h;
    }
  }
  function Ny() {
  }
  function Sc(e, t, a, r) {
    if (e.tag !== 5) throw Error(l(476));
    var c = zf(e).queue;
    Tf(
      e,
      c,
      t,
      G,
      a === null ? Ny : function() {
        return Nf(e), a(r);
      }
    );
  }
  function zf(e) {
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
        lastRenderedReducer: Un,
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
        lastRenderedReducer: Un,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Nf(e) {
    var t = zf(e);
    t.next === null && (t = e.alternate.memoizedState), wi(
      e,
      t.next.queue,
      {},
      It()
    );
  }
  function xc() {
    return kt(Bi);
  }
  function Af() {
    return rt().memoizedState;
  }
  function Cf() {
    return rt().memoizedState;
  }
  function Ay(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = It();
          e = la(a);
          var r = sa(t, e, a);
          r !== null && (Zt(r, t, a), yi(r, t, a)), t = { cache: Ws() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Cy(e, t, a) {
    var r = It();
    a = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pr(e) ? Of(t, a) : (a = Bs(e, t, a, r), a !== null && (Zt(a, e, r), Rf(a, t, r)));
  }
  function Mf(e, t, a) {
    var r = It();
    wi(e, t, a, r);
  }
  function wi(e, t, a, r) {
    var c = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pr(e)) Of(t, c);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var h = t.lastRenderedState, y = u(h, a);
          if (c.hasEagerState = !0, c.eagerState = y, Kt(y, h))
            return Nr(e, t, c, 0), Pe === null && zr(), !1;
        } catch {
        }
      if (a = Bs(e, t, c, r), a !== null)
        return Zt(a, e, r), Rf(a, t, r), !0;
    }
    return !1;
  }
  function wc(e, t, a, r) {
    if (r = {
      lane: 2,
      revertLane: nu(),
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pr(e)) {
      if (t) throw Error(l(479));
    } else
      t = Bs(
        e,
        a,
        r,
        2
      ), t !== null && Zt(t, e, 2);
  }
  function Pr(e) {
    var t = e.alternate;
    return e === Ee || t !== null && t === Ee;
  }
  function Of(e, t) {
    zo = Br = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Rf(e, t, a) {
    if ((a & 4194048) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Ud(e, a);
    }
  }
  var Ei = {
    readContext: kt,
    use: qr,
    useCallback: et,
    useContext: et,
    useEffect: et,
    useImperativeHandle: et,
    useLayoutEffect: et,
    useInsertionEffect: et,
    useMemo: et,
    useReducer: et,
    useRef: et,
    useState: et,
    useDebugValue: et,
    useDeferredValue: et,
    useTransition: et,
    useSyncExternalStore: et,
    useId: et,
    useHostTransitionStatus: et,
    useFormState: et,
    useActionState: et,
    useOptimistic: et,
    useMemoCache: et,
    useCacheRefresh: et
  };
  Ei.useEffectEvent = et;
  var jf = {
    readContext: kt,
    use: qr,
    useCallback: function(e, t) {
      return Ct().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: kt,
    useEffect: hf,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Xr(
        4194308,
        4,
        kf.bind(null, t, e),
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
      if (Pa) {
        Jn(!0);
        try {
          e();
        } finally {
          Jn(!1);
        }
      }
      return a.memoizedState = [r, t], r;
    },
    useReducer: function(e, t, a) {
      var r = Ct();
      if (a !== void 0) {
        var c = a(t);
        if (Pa) {
          Jn(!0);
          try {
            a(t);
          } finally {
            Jn(!1);
          }
        }
      } else c = t;
      return r.memoizedState = r.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, r.queue = e, e = e.dispatch = Cy.bind(
        null,
        Ee,
        e
      ), [r.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ct();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = hc(e);
      var t = e.queue, a = Mf.bind(null, Ee, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: bc,
    useDeferredValue: function(e, t) {
      var a = Ct();
      return kc(a, e, t);
    },
    useTransition: function() {
      var e = hc(!1);
      return e = Tf.bind(
        null,
        Ee,
        e.queue,
        !0,
        !1
      ), Ct().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var r = Ee, c = Ct();
      if (Re) {
        if (a === void 0)
          throw Error(l(407));
        a = a();
      } else {
        if (a = t(), Pe === null)
          throw Error(l(349));
        (Me & 127) !== 0 || ef(r, t, a);
      }
      c.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return c.queue = u, hf(nf.bind(null, r, u, e), [
        e
      ]), r.flags |= 2048, Ao(
        9,
        { destroy: void 0 },
        tf.bind(
          null,
          r,
          u,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Ct(), t = Pe.identifierPrefix;
      if (Re) {
        var a = En, r = wn;
        a = (r & ~(1 << 32 - Gt(r) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Gr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = xy++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: xc,
    useFormState: mf,
    useActionState: mf,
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
      return t.queue = a, t = wc.bind(
        null,
        Ee,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: _c,
    useCacheRefresh: function() {
      return Ct().memoizedState = Ay.bind(
        null,
        Ee
      );
    },
    useEffectEvent: function(e) {
      var t = Ct(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ze & 2) !== 0)
          throw Error(l(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Ec = {
    readContext: kt,
    use: qr,
    useCallback: xf,
    useContext: kt,
    useEffect: yc,
    useImperativeHandle: Sf,
    useInsertionEffect: yf,
    useLayoutEffect: bf,
    useMemo: wf,
    useReducer: Vr,
    useRef: gf,
    useState: function() {
      return Vr(Un);
    },
    useDebugValue: bc,
    useDeferredValue: function(e, t) {
      var a = rt();
      return Ef(
        a,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Vr(Un)[0], t = rt().memoizedState;
      return [
        typeof e == "boolean" ? e : xi(e),
        t
      ];
    },
    useSyncExternalStore: Jm,
    useId: Af,
    useHostTransitionStatus: xc,
    useFormState: ff,
    useActionState: ff,
    useOptimistic: function(e, t) {
      var a = rt();
      return rf(a, Ve, e, t);
    },
    useMemoCache: _c,
    useCacheRefresh: Cf
  };
  Ec.useEffectEvent = vf;
  var Df = {
    readContext: kt,
    use: qr,
    useCallback: xf,
    useContext: kt,
    useEffect: yc,
    useImperativeHandle: Sf,
    useInsertionEffect: yf,
    useLayoutEffect: bf,
    useMemo: wf,
    useReducer: gc,
    useRef: gf,
    useState: function() {
      return gc(Un);
    },
    useDebugValue: bc,
    useDeferredValue: function(e, t) {
      var a = rt();
      return Ve === null ? kc(a, e, t) : Ef(
        a,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = gc(Un)[0], t = rt().memoizedState;
      return [
        typeof e == "boolean" ? e : xi(e),
        t
      ];
    },
    useSyncExternalStore: Jm,
    useId: Af,
    useHostTransitionStatus: xc,
    useFormState: pf,
    useActionState: pf,
    useOptimistic: function(e, t) {
      var a = rt();
      return Ve !== null ? rf(a, Ve, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: _c,
    useCacheRefresh: Cf
  };
  Df.useEffectEvent = vf;
  function Tc(e, t, a, r) {
    t = e.memoizedState, a = a(r, t), a = a == null ? t : b({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var zc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var r = It(), c = la(r);
      c.payload = t, a != null && (c.callback = a), t = sa(e, c, r), t !== null && (Zt(t, e, r), yi(t, e, r));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var r = It(), c = la(r);
      c.tag = 1, c.payload = t, a != null && (c.callback = a), t = sa(e, c, r), t !== null && (Zt(t, e, r), yi(t, e, r));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = It(), r = la(a);
      r.tag = 2, t != null && (r.callback = t), t = sa(e, r, a), t !== null && (Zt(t, e, a), yi(t, e, a));
    }
  };
  function Lf(e, t, a, r, c, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, h) : t.prototype && t.prototype.isPureReactComponent ? !di(a, r) || !di(c, u) : !0;
  }
  function Uf(e, t, a, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, r), t.state !== e && zc.enqueueReplaceState(t, t.state, null);
  }
  function Ia(e, t) {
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
  function Yf(e) {
    Tr(e);
  }
  function Hf(e) {
    console.error(e);
  }
  function Zf(e) {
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
  function Bf(e, t, a) {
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
  function Nc(e, t, a) {
    return a = la(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ir(e, t);
    }, a;
  }
  function Gf(e) {
    return e = la(e), e.tag = 3, e;
  }
  function Kf(e, t, a, r) {
    var c = a.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var u = r.value;
      e.payload = function() {
        return c(u);
      }, e.callback = function() {
        Bf(t, a, r);
      };
    }
    var h = a.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      Bf(t, a, r), typeof c != "function" && (_a === null ? _a = /* @__PURE__ */ new Set([this]) : _a.add(this));
      var y = r.stack;
      this.componentDidCatch(r.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function My(e, t, a, r, c) {
    if (a.flags |= 32768, r !== null && typeof r == "object" && typeof r.then == "function") {
      if (t = a.alternate, t !== null && ko(
        t,
        a,
        c,
        !0
      ), a = Vt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return rn === null ? ll() : a.alternate === null && tt === 0 && (tt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = c, r === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Jc(e, r, c)), !1;
          case 22:
            return a.flags |= 65536, r === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([r])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : a.add(r)), Jc(e, r, c)), !1;
        }
        throw Error(l(435, a.tag));
      }
      return Jc(e, r, c), ll(), !1;
    }
    if (Re)
      return t = Vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, r !== $s && (e = Error(l(422), { cause: r }), _i(tn(e, a)))) : (r !== $s && (t = Error(l(423), {
        cause: r
      }), _i(
        tn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, r = tn(r, a), c = Nc(
        e.stateNode,
        r,
        c
      ), oc(e, c), tt !== 4 && (tt = 2)), !1;
    var u = Error(l(520), { cause: r });
    if (u = tn(u, a), Ri === null ? Ri = [u] : Ri.push(u), tt !== 4 && (tt = 2), t === null) return !0;
    r = tn(r, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = c & -c, a.lanes |= e, e = Nc(a.stateNode, r, e), oc(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (_a === null || !_a.has(u))))
            return a.flags |= 65536, c &= -c, a.lanes |= c, c = Gf(c), Kf(
              c,
              e,
              a,
              r
            ), oc(a, c), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Ac = Error(l(461)), ut = !1;
  function St(e, t, a, r) {
    t.child = e === null ? Xm(t, null, a, r) : $a(
      t,
      e.child,
      a,
      r
    );
  }
  function qf(e, t, a, r, c) {
    a = a.render;
    var u = t.ref;
    if ("ref" in r) {
      var h = {};
      for (var y in r)
        y !== "ref" && (h[y] = r[y]);
    } else h = r;
    return Ka(t), r = uc(
      e,
      t,
      a,
      h,
      u,
      c
    ), y = dc(), e !== null && !ut ? (mc(e, t, c), Yn(e, t, c)) : (Re && y && Vs(t), t.flags |= 1, St(e, t, r, c), t.child);
  }
  function Vf(e, t, a, r, c) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !Gs(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, Xf(
        e,
        t,
        u,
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
    if (u = e.child, !Uc(e, c)) {
      var h = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : di, a(h, r) && e.ref === t.ref)
        return Yn(e, t, c);
    }
    return t.flags |= 1, e = On(u, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Xf(e, t, a, r, c) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (di(u, r) && e.ref === t.ref)
        if (ut = !1, t.pendingProps = r = u, Uc(e, c))
          (e.flags & 131072) !== 0 && (ut = !0);
        else
          return t.lanes = e.lanes, Yn(e, t, c);
    }
    return Cc(
      e,
      t,
      a,
      r,
      c
    );
  }
  function $f(e, t, a, r) {
    var c = r.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), r.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | a : a, e !== null) {
          for (r = t.child = e.child, c = 0; r !== null; )
            c = c | r.lanes | r.childLanes, r = r.sibling;
          r = c & ~u;
        } else r = 0, t.child = null;
        return Pf(
          e,
          t,
          u,
          a,
          r
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && jr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Im(t, u) : rc(), Fm(t);
      else
        return r = t.lanes = 536870912, Pf(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          r
        );
    } else
      u !== null ? (jr(t, u.cachePool), Im(t, u), ua(), t.memoizedState = null) : (e !== null && jr(t, null), rc(), ua());
    return St(e, t, c, a), t.child;
  }
  function Ti(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Pf(e, t, a, r, c) {
    var u = ec();
    return u = u === null ? null : { parent: st._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && jr(t, null), rc(), Fm(t), e !== null && ko(e, t, r, !0), t.childLanes = c, null;
  }
  function Fr(e, t) {
    return t = Wr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function If(e, t, a) {
    return $a(t, e.child, null, a), e = Fr(t, t.pendingProps), e.flags |= 2, Xt(t), t.memoizedState = null, e;
  }
  function Oy(e, t, a) {
    var r = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Re) {
        if (r.mode === "hidden")
          return e = Fr(t, r), t.lanes = 536870912, Ti(null, e);
        if (sc(t), (e = Ie) ? (e = lp(
          e,
          on
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: na !== null ? { id: wn, overflow: En } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Mm(e), a.return = t, t.child = a, bt = t, Ie = null)) : e = null, e === null) throw oa(t);
        return t.lanes = 536870912, null;
      }
      return Fr(t, r);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var h = u.dehydrated;
      if (sc(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = If(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(l(558));
      else if (ut || ko(e, t, a, !1), c = (a & e.childLanes) !== 0, ut || c) {
        if (r = Pe, r !== null && (h = Yd(r, a), h !== 0 && h !== u.retryLane))
          throw u.retryLane = h, Ha(e, h), Zt(r, e, h), Ac;
        ll(), t = If(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, Ie = ln(h.nextSibling), bt = t, Re = !0, aa = null, on = !1, e !== null && jm(t, e), t = Fr(t, r), t.flags |= 4096;
      return t;
    }
    return e = On(e.child, {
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
  function Cc(e, t, a, r, c) {
    return Ka(t), a = uc(
      e,
      t,
      a,
      r,
      void 0,
      c
    ), r = dc(), e !== null && !ut ? (mc(e, t, c), Yn(e, t, c)) : (Re && r && Vs(t), t.flags |= 1, St(e, t, a, c), t.child);
  }
  function Ff(e, t, a, r, c, u) {
    return Ka(t), t.updateQueue = null, a = Wm(
      t,
      r,
      a,
      c
    ), Qm(e), r = dc(), e !== null && !ut ? (mc(e, t, u), Yn(e, t, u)) : (Re && r && Vs(t), t.flags |= 1, St(e, t, a, u), t.child);
  }
  function Qf(e, t, a, r, c) {
    if (Ka(t), t.stateNode === null) {
      var u = ho, h = a.contextType;
      typeof h == "object" && h !== null && (u = kt(h)), u = new a(r, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = zc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = r, u.state = t.memoizedState, u.refs = {}, nc(t), h = a.contextType, u.context = typeof h == "object" && h !== null ? kt(h) : ho, u.state = t.memoizedState, h = a.getDerivedStateFromProps, typeof h == "function" && (Tc(
        t,
        a,
        h,
        r
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), h !== u.state && zc.enqueueReplaceState(u, u.state, null), ki(t, r, u, c), bi(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
    } else if (e === null) {
      u = t.stateNode;
      var y = t.memoizedProps, w = Ia(a, y);
      u.props = w;
      var D = u.context, K = a.contextType;
      h = ho, typeof K == "object" && K !== null && (h = kt(K));
      var P = a.getDerivedStateFromProps;
      K = typeof P == "function" || typeof u.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, K || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (y || D !== h) && Uf(
        t,
        u,
        r,
        h
      ), ra = !1;
      var L = t.memoizedState;
      u.state = L, ki(t, r, u, c), bi(), D = t.memoizedState, y || L !== D || ra ? (typeof P == "function" && (Tc(
        t,
        a,
        P,
        r
      ), D = t.memoizedState), (w = ra || Lf(
        t,
        a,
        w,
        r,
        L,
        D,
        h
      )) ? (K || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = D), u.props = r, u.state = D, u.context = h, r = w) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, ac(e, t), h = t.memoizedProps, K = Ia(a, h), u.props = K, P = t.pendingProps, L = u.context, D = a.contextType, w = ho, typeof D == "object" && D !== null && (w = kt(D)), y = a.getDerivedStateFromProps, (D = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== P || L !== w) && Uf(
        t,
        u,
        r,
        w
      ), ra = !1, L = t.memoizedState, u.state = L, ki(t, r, u, c), bi();
      var Z = t.memoizedState;
      h !== P || L !== Z || ra || e !== null && e.dependencies !== null && Or(e.dependencies) ? (typeof y == "function" && (Tc(
        t,
        a,
        y,
        r
      ), Z = t.memoizedState), (K = ra || Lf(
        t,
        a,
        K,
        r,
        L,
        Z,
        w
      ) || e !== null && e.dependencies !== null && Or(e.dependencies)) ? (D || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, Z, w), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        r,
        Z,
        w
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Z), u.props = r, u.state = Z, u.context = w, r = K) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return u = r, Qr(e, t), r = (t.flags & 128) !== 0, u || r ? (u = t.stateNode, a = r && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && r ? (t.child = $a(
      t,
      e.child,
      null,
      c
    ), t.child = $a(
      t,
      null,
      a,
      c
    )) : St(e, t, a, c), t.memoizedState = u.state, e = t.child) : e = Yn(
      e,
      t,
      c
    ), e;
  }
  function Wf(e, t, a, r) {
    return Ba(), t.flags |= 256, St(e, t, a, r), t.child;
  }
  var Mc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Oc(e) {
    return { baseLanes: e, cachePool: Zm() };
  }
  function Rc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Pt), e;
  }
  function Jf(e, t, a) {
    var r = t.pendingProps, c = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (it.current & 2) !== 0), h && (c = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Re) {
        if (c ? ca(t) : ua(), (e = Ie) ? (e = lp(
          e,
          on
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: na !== null ? { id: wn, overflow: En } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Mm(e), a.return = t, t.child = a, bt = t, Ie = null)) : e = null, e === null) throw oa(t);
        return pu(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var y = r.children;
      return r = r.fallback, c ? (ua(), c = t.mode, y = Wr(
        { mode: "hidden", children: y },
        c
      ), r = Za(
        r,
        c,
        a,
        null
      ), y.return = t, r.return = t, y.sibling = r, t.child = y, r = t.child, r.memoizedState = Oc(a), r.childLanes = Rc(
        e,
        h,
        a
      ), t.memoizedState = Mc, Ti(null, r)) : (ca(t), jc(t, y));
    }
    var w = e.memoizedState;
    if (w !== null && (y = w.dehydrated, y !== null)) {
      if (u)
        t.flags & 256 ? (ca(t), t.flags &= -257, t = Dc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (ua(), t.child = e.child, t.flags |= 128, t = null) : (ua(), y = r.fallback, c = t.mode, r = Wr(
          { mode: "visible", children: r.children },
          c
        ), y = Za(
          y,
          c,
          a,
          null
        ), y.flags |= 2, r.return = t, y.return = t, r.sibling = y, t.child = r, $a(
          t,
          e.child,
          null,
          a
        ), r = t.child, r.memoizedState = Oc(a), r.childLanes = Rc(
          e,
          h,
          a
        ), t.memoizedState = Mc, t = Ti(null, r));
      else if (ca(t), pu(y)) {
        if (h = y.nextSibling && y.nextSibling.dataset, h) var D = h.dgst;
        h = D, r = Error(l(419)), r.stack = "", r.digest = h, _i({ value: r, source: null, stack: null }), t = Dc(
          e,
          t,
          a
        );
      } else if (ut || ko(e, t, a, !1), h = (a & e.childLanes) !== 0, ut || h) {
        if (h = Pe, h !== null && (r = Yd(h, a), r !== 0 && r !== w.retryLane))
          throw w.retryLane = r, Ha(e, r), Zt(h, e, r), Ac;
        _u(y) || ll(), t = Dc(
          e,
          t,
          a
        );
      } else
        _u(y) ? (t.flags |= 192, t.child = e.child, t = null) : (e = w.treeContext, Ie = ln(
          y.nextSibling
        ), bt = t, Re = !0, aa = null, on = !1, e !== null && jm(t, e), t = jc(
          t,
          r.children
        ), t.flags |= 4096);
      return t;
    }
    return c ? (ua(), y = r.fallback, c = t.mode, w = e.child, D = w.sibling, r = On(w, {
      mode: "hidden",
      children: r.children
    }), r.subtreeFlags = w.subtreeFlags & 65011712, D !== null ? y = On(
      D,
      y
    ) : (y = Za(
      y,
      c,
      a,
      null
    ), y.flags |= 2), y.return = t, r.return = t, r.sibling = y, t.child = r, Ti(null, r), r = t.child, y = e.child.memoizedState, y === null ? y = Oc(a) : (c = y.cachePool, c !== null ? (w = st._currentValue, c = c.parent !== w ? { parent: w, pool: w } : c) : c = Zm(), y = {
      baseLanes: y.baseLanes | a,
      cachePool: c
    }), r.memoizedState = y, r.childLanes = Rc(
      e,
      h,
      a
    ), t.memoizedState = Mc, Ti(e.child, r)) : (ca(t), a = e.child, e = a.sibling, a = On(a, {
      mode: "visible",
      children: r.children
    }), a.return = t, a.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function jc(e, t) {
    return t = Wr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Wr(e, t) {
    return e = qt(22, e, null, t), e.lanes = 0, e;
  }
  function Dc(e, t, a) {
    return $a(t, e.child, null, a), e = jc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function e_(e, t, a) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Fs(e.return, t, a);
  }
  function Lc(e, t, a, r, c, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: a,
      tailMode: c,
      treeForkCount: u
    } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = r, h.tail = a, h.tailMode = c, h.treeForkCount = u);
  }
  function t_(e, t, a) {
    var r = t.pendingProps, c = r.revealOrder, u = r.tail;
    r = r.children;
    var h = it.current, y = (h & 2) !== 0;
    if (y ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, F(it, h), St(e, t, r, a), r = Re ? fi : 0, !y && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && e_(e, a, t);
        else if (e.tag === 19)
          e_(e, a, t);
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
        a = c, a === null ? (c = t.child, t.child = null) : (c = a.sibling, a.sibling = null), Lc(
          t,
          !1,
          c,
          a,
          u,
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
        Lc(
          t,
          !0,
          a,
          null,
          u,
          r
        );
        break;
      case "together":
        Lc(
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
  function Yn(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), fa |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (ko(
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
      for (e = t.child, a = On(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = On(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Uc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Or(e)));
  }
  function Ry(e, t, a) {
    switch (t.tag) {
      case 3:
        Ne(t, t.stateNode.containerInfo), ia(t, st, e.memoizedState.cache), Ba();
        break;
      case 27:
      case 5:
        ft(t);
        break;
      case 4:
        Ne(t, t.stateNode.containerInfo);
        break;
      case 10:
        ia(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, sc(t), null;
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null)
          return r.dehydrated !== null ? (ca(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Jf(e, t, a) : (ca(t), e = Yn(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        ca(t);
        break;
      case 19:
        var c = (e.flags & 128) !== 0;
        if (r = (a & t.childLanes) !== 0, r || (ko(
          e,
          t,
          a,
          !1
        ), r = (a & t.childLanes) !== 0), c) {
          if (r)
            return t_(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), F(it, it.current), r) break;
        return null;
      case 22:
        return t.lanes = 0, $f(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ia(t, st, e.memoizedState.cache);
    }
    return Yn(e, t, a);
  }
  function n_(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ut = !0;
      else {
        if (!Uc(e, a) && (t.flags & 128) === 0)
          return ut = !1, Ry(
            e,
            t,
            a
          );
        ut = (e.flags & 131072) !== 0;
      }
    else
      ut = !1, Re && (t.flags & 1048576) !== 0 && Rm(t, fi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var r = t.pendingProps;
          if (e = Va(t.elementType), t.type = e, typeof e == "function")
            Gs(e) ? (r = Ia(e, r), t.tag = 1, t = Qf(
              null,
              t,
              e,
              r,
              a
            )) : (t.tag = 0, t = Cc(
              null,
              t,
              e,
              r,
              a
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === U) {
                t.tag = 11, t = qf(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              } else if (c === q) {
                t.tag = 14, t = Vf(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              }
            }
            throw t = oe(e) || e, Error(l(306, t, ""));
          }
        }
        return t;
      case 0:
        return Cc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return r = t.type, c = Ia(
          r,
          t.pendingProps
        ), Qf(
          e,
          t,
          r,
          c,
          a
        );
      case 3:
        e: {
          if (Ne(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          r = t.pendingProps;
          var u = t.memoizedState;
          c = u.element, ac(e, t), ki(t, r, null, a);
          var h = t.memoizedState;
          if (r = h.cache, ia(t, st, r), r !== u.cache && Qs(
            t,
            [st],
            a,
            !0
          ), bi(), r = h.element, u.isDehydrated)
            if (u = {
              element: r,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Wf(
                e,
                t,
                r,
                a
              );
              break e;
            } else if (r !== c) {
              c = tn(
                Error(l(424)),
                t
              ), _i(c), t = Wf(
                e,
                t,
                r,
                a
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ie = ln(e.firstChild), bt = t, Re = !0, aa = null, on = !0, a = Xm(
                t,
                null,
                r,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (Ba(), r === c) {
              t = Yn(
                e,
                t,
                a
              );
              break e;
            }
            St(e, t, r, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Qr(e, t), e === null ? (a = fp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Re || (a = t.type, e = t.pendingProps, r = _l(
          ve.current
        ).createElement(a), r[yt] = t, r[jt] = e, xt(r, a, e), ht(r), t.stateNode = r) : t.memoizedState = fp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ft(t), e === null && Re && (r = t.stateNode = up(
          t.type,
          t.pendingProps,
          ve.current
        ), bt = t, on = !0, c = Ie, va(t.type) ? (gu = c, Ie = ln(r.firstChild)) : Ie = c), St(
          e,
          t,
          t.pendingProps.children,
          a
        ), Qr(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Re && ((c = r = Ie) && (r = cb(
          r,
          t.type,
          t.pendingProps,
          on
        ), r !== null ? (t.stateNode = r, bt = t, Ie = ln(r.firstChild), on = !1, c = !0) : c = !1), c || oa(t)), ft(t), c = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, r = u.children, du(c, u) ? r = null : h !== null && du(c, h) && (t.flags |= 32), t.memoizedState !== null && (c = uc(
          e,
          t,
          wy,
          null,
          null,
          a
        ), Bi._currentValue = c), Qr(e, t), St(e, t, r, a), t.child;
      case 6:
        return e === null && Re && ((e = a = Ie) && (a = ub(
          a,
          t.pendingProps,
          on
        ), a !== null ? (t.stateNode = a, bt = t, Ie = null, e = !0) : e = !1), e || oa(t)), null;
      case 13:
        return Jf(e, t, a);
      case 4:
        return Ne(
          t,
          t.stateNode.containerInfo
        ), r = t.pendingProps, e === null ? t.child = $a(
          t,
          null,
          r,
          a
        ) : St(e, t, r, a), t.child;
      case 11:
        return qf(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return St(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return St(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return St(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return r = t.pendingProps, ia(t, t.type, r.value), St(e, t, r.children, a), t.child;
      case 9:
        return c = t.type._context, r = t.pendingProps.children, Ka(t), c = kt(c), r = r(c), t.flags |= 1, St(e, t, r, a), t.child;
      case 14:
        return Vf(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Xf(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return t_(e, t, a);
      case 31:
        return Oy(e, t, a);
      case 22:
        return $f(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Ka(t), r = kt(st), e === null ? (c = ec(), c === null && (c = Pe, u = Ws(), c.pooledCache = u, u.refCount++, u !== null && (c.pooledCacheLanes |= a), c = u), t.memoizedState = { parent: r, cache: c }, nc(t), ia(t, st, c)) : ((e.lanes & a) !== 0 && (ac(e, t), ki(t, null, null, a), bi()), c = e.memoizedState, u = t.memoizedState, c.parent !== r ? (c = { parent: r, cache: r }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), ia(t, st, r)) : (r = u.cache, ia(t, st, r), r !== c.cache && Qs(
          t,
          [st],
          a,
          !0
        ))), St(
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
  function Hn(e) {
    e.flags |= 4;
  }
  function Yc(e, t, a, r, c) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (A_()) e.flags |= 8192;
        else
          throw Xa = Lr, tc;
    } else e.flags &= -16777217;
  }
  function a_(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !vp(t))
      if (A_()) e.flags |= 8192;
      else
        throw Xa = Lr, tc;
  }
  function Jr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Dd() : 536870912, e.lanes |= t, Ro |= t);
  }
  function zi(e, t) {
    if (!Re)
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
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, r = 0;
    if (t)
      for (var c = e.child; c !== null; )
        a |= c.lanes | c.childLanes, r |= c.subtreeFlags & 65011712, r |= c.flags & 65011712, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        a |= c.lanes | c.childLanes, r |= c.subtreeFlags, r |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= r, e.childLanes = a, t;
  }
  function jy(e, t, a) {
    var r = t.pendingProps;
    switch (Xs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Fe(t), null;
      case 1:
        return Fe(t), null;
      case 3:
        return a = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Dn(st), ze(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (bo(t) ? Hn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ps())), Fe(t), null;
      case 26:
        var c = t.type, u = t.memoizedState;
        return e === null ? (Hn(t), u !== null ? (Fe(t), a_(t, u)) : (Fe(t), Yc(
          t,
          c,
          null,
          r,
          a
        ))) : u ? u !== e.memoizedState ? (Hn(t), Fe(t), a_(t, u)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== r && Hn(t), Fe(t), Yc(
          t,
          c,
          e,
          r,
          a
        )), null;
      case 27:
        if (ie(t), a = ve.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Hn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(l(166));
            return Fe(t), null;
          }
          e = te.current, bo(t) ? Dm(t) : (e = up(c, r, a), t.stateNode = e, Hn(t));
        }
        return Fe(t), null;
      case 5:
        if (ie(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Hn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(l(166));
            return Fe(t), null;
          }
          if (u = te.current, bo(t))
            Dm(t);
          else {
            var h = _l(
              ve.current
            );
            switch (u) {
              case 1:
                u = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                u = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    u = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    u = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    u = h.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof r.is == "string" ? h.createElement("select", {
                      is: r.is
                    }) : h.createElement("select"), r.multiple ? u.multiple = !0 : r.size && (u.size = r.size);
                    break;
                  default:
                    u = typeof r.is == "string" ? h.createElement(c, { is: r.is }) : h.createElement(c);
                }
            }
            u[yt] = t, u[jt] = r;
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                u.appendChild(h.stateNode);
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
            t.stateNode = u;
            e: switch (xt(u, c, r), c) {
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
            r && Hn(t);
          }
        }
        return Fe(t), Yc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== r && Hn(t);
        else {
          if (typeof r != "string" && t.stateNode === null)
            throw Error(l(166));
          if (e = ve.current, bo(t)) {
            if (e = t.stateNode, a = t.memoizedProps, r = null, c = bt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  r = c.memoizedProps;
              }
            e[yt] = t, e = !!(e.nodeValue === a || r !== null && r.suppressHydrationWarning === !0 || J_(e.nodeValue, a)), e || oa(t, !0);
          } else
            e = _l(e).createTextNode(
              r
            ), e[yt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (r = bo(t), a !== null) {
            if (e === null) {
              if (!r) throw Error(l(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[yt] = t;
            } else
              Ba(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            a = Ps(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(l(558));
        }
        return Fe(t), null;
      case 13:
        if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = bo(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[yt] = t;
            } else
              Ba(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), c = !1;
          } else
            c = Ps(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
        }
        return Xt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = r !== null, e = e !== null && e.memoizedState !== null, a && (r = t.child, c = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (c = r.alternate.memoizedState.cachePool.pool), u = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (u = r.memoizedState.cachePool.pool), u !== c && (r.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Jr(t, t.updateQueue), Fe(t), null);
      case 4:
        return ze(), e === null && ru(t.stateNode.containerInfo), Fe(t), null;
      case 10:
        return Dn(t.type), Fe(t), null;
      case 19:
        if (Y(it), r = t.memoizedState, r === null) return Fe(t), null;
        if (c = (t.flags & 128) !== 0, u = r.rendering, u === null)
          if (c) zi(r, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Zr(e), u !== null) {
                  for (t.flags |= 128, zi(r, !1), e = u.updateQueue, t.updateQueue = e, Jr(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Cm(a, e), a = a.sibling;
                  return F(
                    it,
                    it.current & 1 | 2
                  ), Re && Rn(t, r.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            r.tail !== null && Nt() > ol && (t.flags |= 128, c = !0, zi(r, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = Zr(u), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, Jr(t, e), zi(r, !0), r.tail === null && r.tailMode === "hidden" && !u.alternate && !Re)
                return Fe(t), null;
            } else
              2 * Nt() - r.renderingStartTime > ol && a !== 536870912 && (t.flags |= 128, c = !0, zi(r, !1), t.lanes = 4194304);
          r.isBackwards ? (u.sibling = t.child, t.child = u) : (e = r.last, e !== null ? e.sibling = u : t.child = u, r.last = u);
        }
        return r.tail !== null ? (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Nt(), e.sibling = null, a = it.current, F(
          it,
          c ? a & 1 | 2 : a & 1
        ), Re && Rn(t, r.treeForkCount), e) : (Fe(t), null);
      case 22:
      case 23:
        return Xt(t), lc(), r = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== r && (t.flags |= 8192) : r && (t.flags |= 8192), r ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), a = t.updateQueue, a !== null && Jr(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== a && (t.flags |= 2048), e !== null && Y(qa), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Dn(st), Fe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Dy(e, t) {
    switch (Xs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Dn(st), ze(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ie(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Xt(t), t.alternate === null)
            throw Error(l(340));
          Ba();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Xt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(l(340));
          Ba();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Y(it), null;
      case 4:
        return ze(), null;
      case 10:
        return Dn(t.type), null;
      case 22:
      case 23:
        return Xt(t), lc(), e !== null && Y(qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Dn(st), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function o_(e, t) {
    switch (Xs(t), t.tag) {
      case 3:
        Dn(st), ze();
        break;
      case 26:
      case 27:
      case 5:
        ie(t);
        break;
      case 4:
        ze();
        break;
      case 31:
        t.memoizedState !== null && Xt(t);
        break;
      case 13:
        Xt(t);
        break;
      case 19:
        Y(it);
        break;
      case 10:
        Dn(t.type);
        break;
      case 22:
      case 23:
        Xt(t), lc(), e !== null && Y(qa);
        break;
      case 24:
        Dn(st);
    }
  }
  function Ni(e, t) {
    try {
      var a = t.updateQueue, r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var c = r.next;
        a = c;
        do {
          if ((a.tag & e) === e) {
            r = void 0;
            var u = a.create, h = a.inst;
            r = u(), h.destroy = r;
          }
          a = a.next;
        } while (a !== c);
      }
    } catch (y) {
      Ke(t, t.return, y);
    }
  }
  function da(e, t, a) {
    try {
      var r = t.updateQueue, c = r !== null ? r.lastEffect : null;
      if (c !== null) {
        var u = c.next;
        r = u;
        do {
          if ((r.tag & e) === e) {
            var h = r.inst, y = h.destroy;
            if (y !== void 0) {
              h.destroy = void 0, c = t;
              var w = a, D = y;
              try {
                D();
              } catch (K) {
                Ke(
                  c,
                  w,
                  K
                );
              }
            }
          }
          r = r.next;
        } while (r !== u);
      }
    } catch (K) {
      Ke(t, t.return, K);
    }
  }
  function i_(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Pm(t, a);
      } catch (r) {
        Ke(e, e.return, r);
      }
    }
  }
  function r_(e, t, a) {
    a.props = Ia(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (r) {
      Ke(e, t, r);
    }
  }
  function Ai(e, t) {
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
      Ke(e, t, c);
    }
  }
  function Tn(e, t) {
    var a = e.ref, r = e.refCleanup;
    if (a !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (c) {
          Ke(e, t, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (c) {
          Ke(e, t, c);
        }
      else a.current = null;
  }
  function l_(e) {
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
      Ke(e, e.return, c);
    }
  }
  function Hc(e, t, a) {
    try {
      var r = e.stateNode;
      ab(r, e.type, a, t), r[jt] = t;
    } catch (c) {
      Ke(e, e.return, c);
    }
  }
  function s_(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && va(e.type) || e.tag === 4;
  }
  function Zc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || s_(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && va(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Bc(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Cn));
    else if (r !== 4 && (r === 27 && va(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Bc(e, t, a), e = e.sibling; e !== null; )
        Bc(e, t, a), e = e.sibling;
  }
  function el(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (r !== 4 && (r === 27 && va(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (el(e, t, a), e = e.sibling; e !== null; )
        el(e, t, a), e = e.sibling;
  }
  function c_(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var r = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      xt(t, r, a), t[yt] = e, t[jt] = a;
    } catch (u) {
      Ke(e, e.return, u);
    }
  }
  var Zn = !1, dt = !1, Gc = !1, u_ = typeof WeakSet == "function" ? WeakSet : Set, vt = null;
  function Ly(e, t) {
    if (e = e.containerInfo, cu = kl, e = km(e), Ds(e)) {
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
            var c = r.anchorOffset, u = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, u.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, y = -1, w = -1, D = 0, K = 0, P = e, L = null;
            t: for (; ; ) {
              for (var Z; P !== a || c !== 0 && P.nodeType !== 3 || (y = h + c), P !== u || r !== 0 && P.nodeType !== 3 || (w = h + r), P.nodeType === 3 && (h += P.nodeValue.length), (Z = P.firstChild) !== null; )
                L = P, P = Z;
              for (; ; ) {
                if (P === e) break t;
                if (L === a && ++D === c && (y = h), L === u && ++K === r && (w = h), (Z = P.nextSibling) !== null) break;
                P = L, L = P.parentNode;
              }
              P = Z;
            }
            a = y === -1 || w === -1 ? null : { start: y, end: w };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (uu = { focusedElem: e, selectionRange: a }, kl = !1, vt = t; vt !== null; )
      if (t = vt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, vt = e;
      else
        for (; vt !== null; ) {
          switch (t = vt, u = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  c = e[a], c.ref.impl = c.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                e = void 0, a = t, c = u.memoizedProps, u = u.memoizedState, r = a.stateNode;
                try {
                  var de = Ia(
                    a.type,
                    c
                  );
                  e = r.getSnapshotBeforeUpdate(
                    de,
                    u
                  ), r.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ke) {
                  Ke(
                    a,
                    a.return,
                    ke
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  fu(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      fu(e);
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
            e.return = t.return, vt = e;
            break;
          }
          vt = t.return;
        }
  }
  function d_(e, t, a) {
    var r = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Gn(e, a), r & 4 && Ni(5, a);
        break;
      case 1:
        if (Gn(e, a), r & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ke(a, a.return, h);
            }
          else {
            var c = Ia(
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
              Ke(
                a,
                a.return,
                h
              );
            }
          }
        r & 64 && i_(a), r & 512 && Ai(a, a.return);
        break;
      case 3:
        if (Gn(e, a), r & 64 && (e = a.updateQueue, e !== null)) {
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
            Pm(e, t);
          } catch (h) {
            Ke(a, a.return, h);
          }
        }
        break;
      case 27:
        t === null && r & 4 && c_(a);
      case 26:
      case 5:
        Gn(e, a), t === null && r & 4 && l_(a), r & 512 && Ai(a, a.return);
        break;
      case 12:
        Gn(e, a);
        break;
      case 31:
        Gn(e, a), r & 4 && __(e, a);
        break;
      case 13:
        Gn(e, a), r & 4 && p_(e, a), r & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Vy.bind(
          null,
          a
        ), db(e, a))));
        break;
      case 22:
        if (r = a.memoizedState !== null || Zn, !r) {
          t = t !== null && t.memoizedState !== null || dt, c = Zn;
          var u = dt;
          Zn = r, (dt = t) && !u ? Kn(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Gn(e, a), Zn = c, dt = u;
        }
        break;
      case 30:
        break;
      default:
        Gn(e, a);
    }
  }
  function m_(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, m_(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && vs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Qe = null, Lt = !1;
  function Bn(e, t, a) {
    for (a = a.child; a !== null; )
      f_(e, t, a), a = a.sibling;
  }
  function f_(e, t, a) {
    if (At && typeof At.onCommitFiberUnmount == "function")
      try {
        At.onCommitFiberUnmount(gn, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        dt || Tn(a, t), Bn(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        dt || Tn(a, t);
        var r = Qe, c = Lt;
        va(a.type) && (Qe = a.stateNode, Lt = !1), Bn(
          e,
          t,
          a
        ), Yi(a.stateNode), Qe = r, Lt = c;
        break;
      case 5:
        dt || Tn(a, t);
      case 6:
        if (r = Qe, c = Lt, Qe = null, Bn(
          e,
          t,
          a
        ), Qe = r, Lt = c, Qe !== null)
          if (Lt)
            try {
              (Qe.nodeType === 9 ? Qe.body : Qe.nodeName === "HTML" ? Qe.ownerDocument.body : Qe).removeChild(a.stateNode);
            } catch (u) {
              Ke(
                a,
                t,
                u
              );
            }
          else
            try {
              Qe.removeChild(a.stateNode);
            } catch (u) {
              Ke(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        Qe !== null && (Lt ? (e = Qe, ip(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Bo(e)) : ip(Qe, a.stateNode));
        break;
      case 4:
        r = Qe, c = Lt, Qe = a.stateNode.containerInfo, Lt = !0, Bn(
          e,
          t,
          a
        ), Qe = r, Lt = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        da(2, a, t), dt || da(4, a, t), Bn(
          e,
          t,
          a
        );
        break;
      case 1:
        dt || (Tn(a, t), r = a.stateNode, typeof r.componentWillUnmount == "function" && r_(
          a,
          t,
          r
        )), Bn(
          e,
          t,
          a
        );
        break;
      case 21:
        Bn(
          e,
          t,
          a
        );
        break;
      case 22:
        dt = (r = dt) || a.memoizedState !== null, Bn(
          e,
          t,
          a
        ), dt = r;
        break;
      default:
        Bn(
          e,
          t,
          a
        );
    }
  }
  function __(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Bo(e);
      } catch (a) {
        Ke(t, t.return, a);
      }
    }
  }
  function p_(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Bo(e);
      } catch (a) {
        Ke(t, t.return, a);
      }
  }
  function Uy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new u_()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new u_()), t;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function tl(e, t) {
    var a = Uy(e);
    t.forEach(function(r) {
      if (!a.has(r)) {
        a.add(r);
        var c = Xy.bind(null, e, r);
        r.then(c, c);
      }
    });
  }
  function Ut(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var c = a[r], u = e, h = t, y = h;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (va(y.type)) {
                Qe = y.stateNode, Lt = !1;
                break e;
              }
              break;
            case 5:
              Qe = y.stateNode, Lt = !1;
              break e;
            case 3:
            case 4:
              Qe = y.stateNode.containerInfo, Lt = !0;
              break e;
          }
          y = y.return;
        }
        if (Qe === null) throw Error(l(160));
        f_(u, h, c), Qe = null, Lt = !1, u = c.alternate, u !== null && (u.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        g_(t, e), t = t.sibling;
  }
  var vn = null;
  function g_(e, t) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Ut(t, e), Yt(e), r & 4 && (da(3, e, e.return), Ni(3, e), da(5, e, e.return));
        break;
      case 1:
        Ut(t, e), Yt(e), r & 512 && (dt || a === null || Tn(a, a.return)), r & 64 && Zn && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? r : a.concat(r))));
        break;
      case 26:
        var c = vn;
        if (Ut(t, e), Yt(e), r & 512 && (dt || a === null || Tn(a, a.return)), r & 4) {
          var u = a !== null ? a.memoizedState : null;
          if (r = e.memoizedState, a === null)
            if (r === null)
              if (e.stateNode === null) {
                e: {
                  r = e.type, a = e.memoizedProps, c = c.ownerDocument || c;
                  t: switch (r) {
                    case "title":
                      u = c.getElementsByTagName("title")[0], (!u || u[ni] || u[yt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = c.createElement(r), c.head.insertBefore(
                        u,
                        c.querySelector("head > title")
                      )), xt(u, r, a), u[yt] = e, ht(u), r = u;
                      break e;
                    case "link":
                      var h = gp(
                        "link",
                        "href",
                        c
                      ).get(r + (a.href || ""));
                      if (h) {
                        for (var y = 0; y < h.length; y++)
                          if (u = h[y], u.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && u.getAttribute("rel") === (a.rel == null ? null : a.rel) && u.getAttribute("title") === (a.title == null ? null : a.title) && u.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            h.splice(y, 1);
                            break t;
                          }
                      }
                      u = c.createElement(r), xt(u, r, a), c.head.appendChild(u);
                      break;
                    case "meta":
                      if (h = gp(
                        "meta",
                        "content",
                        c
                      ).get(r + (a.content || ""))) {
                        for (y = 0; y < h.length; y++)
                          if (u = h[y], u.getAttribute("content") === (a.content == null ? null : "" + a.content) && u.getAttribute("name") === (a.name == null ? null : a.name) && u.getAttribute("property") === (a.property == null ? null : a.property) && u.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && u.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            h.splice(y, 1);
                            break t;
                          }
                      }
                      u = c.createElement(r), xt(u, r, a), c.head.appendChild(u);
                      break;
                    default:
                      throw Error(l(468, r));
                  }
                  u[yt] = e, ht(u), r = u;
                }
                e.stateNode = r;
              } else
                hp(
                  c,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = pp(
                c,
                r,
                e.memoizedProps
              );
          else
            u !== r ? (u === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : u.count--, r === null ? hp(
              c,
              e.type,
              e.stateNode
            ) : pp(
              c,
              r,
              e.memoizedProps
            )) : r === null && e.stateNode !== null && Hc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Ut(t, e), Yt(e), r & 512 && (dt || a === null || Tn(a, a.return)), a !== null && r & 4 && Hc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Ut(t, e), Yt(e), r & 512 && (dt || a === null || Tn(a, a.return)), e.flags & 32) {
          c = e.stateNode;
          try {
            co(c, "");
          } catch (de) {
            Ke(e, e.return, de);
          }
        }
        r & 4 && e.stateNode != null && (c = e.memoizedProps, Hc(
          e,
          c,
          a !== null ? a.memoizedProps : c
        )), r & 1024 && (Gc = !0);
        break;
      case 6:
        if (Ut(t, e), Yt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(l(162));
          r = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = r;
          } catch (de) {
            Ke(e, e.return, de);
          }
        }
        break;
      case 3:
        if (hl = null, c = vn, vn = pl(t.containerInfo), Ut(t, e), vn = c, Yt(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Bo(t.containerInfo);
          } catch (de) {
            Ke(e, e.return, de);
          }
        Gc && (Gc = !1, h_(e));
        break;
      case 4:
        r = vn, vn = pl(
          e.stateNode.containerInfo
        ), Ut(t, e), Yt(e), vn = r;
        break;
      case 12:
        Ut(t, e), Yt(e);
        break;
      case 31:
        Ut(t, e), Yt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 13:
        Ut(t, e), Yt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (al = Nt()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 22:
        c = e.memoizedState !== null;
        var w = a !== null && a.memoizedState !== null, D = Zn, K = dt;
        if (Zn = D || c, dt = K || w, Ut(t, e), dt = K, Zn = D, Yt(e), r & 8192)
          e: for (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, c && (a === null || w || Zn || dt || Fa(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                w = a = t;
                try {
                  if (u = w.stateNode, c)
                    h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                  else {
                    y = w.stateNode;
                    var P = w.memoizedProps.style, L = P != null && P.hasOwnProperty("display") ? P.display : null;
                    y.style.display = L == null || typeof L == "boolean" ? "" : ("" + L).trim();
                  }
                } catch (de) {
                  Ke(w, w.return, de);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                w = t;
                try {
                  w.stateNode.nodeValue = c ? "" : w.memoizedProps;
                } catch (de) {
                  Ke(w, w.return, de);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                w = t;
                try {
                  var Z = w.stateNode;
                  c ? rp(Z, !0) : rp(w.stateNode, !1);
                } catch (de) {
                  Ke(w, w.return, de);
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
        Ut(t, e), Yt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Ut(t, e), Yt(e);
    }
  }
  function Yt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, r = e.return; r !== null; ) {
          if (s_(r)) {
            a = r;
            break;
          }
          r = r.return;
        }
        if (a == null) throw Error(l(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, u = Zc(e);
            el(e, u, c);
            break;
          case 5:
            var h = a.stateNode;
            a.flags & 32 && (co(h, ""), a.flags &= -33);
            var y = Zc(e);
            el(e, y, h);
            break;
          case 3:
          case 4:
            var w = a.stateNode.containerInfo, D = Zc(e);
            Bc(
              e,
              D,
              w
            );
            break;
          default:
            throw Error(l(161));
        }
      } catch (K) {
        Ke(e, e.return, K);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function h_(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        h_(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Gn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        d_(e, t.alternate, t), t = t.sibling;
  }
  function Fa(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          da(4, t, t.return), Fa(t);
          break;
        case 1:
          Tn(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && r_(
            t,
            t.return,
            a
          ), Fa(t);
          break;
        case 27:
          Yi(t.stateNode);
        case 26:
        case 5:
          Tn(t, t.return), Fa(t);
          break;
        case 22:
          t.memoizedState === null && Fa(t);
          break;
        case 30:
          Fa(t);
          break;
        default:
          Fa(t);
      }
      e = e.sibling;
    }
  }
  function Kn(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var r = t.alternate, c = e, u = t, h = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Kn(
            c,
            u,
            a
          ), Ni(4, u);
          break;
        case 1:
          if (Kn(
            c,
            u,
            a
          ), r = u, c = r.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (D) {
              Ke(r, r.return, D);
            }
          if (r = u, c = r.updateQueue, c !== null) {
            var y = r.stateNode;
            try {
              var w = c.shared.hiddenCallbacks;
              if (w !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < w.length; c++)
                  $m(w[c], y);
            } catch (D) {
              Ke(r, r.return, D);
            }
          }
          a && h & 64 && i_(u), Ai(u, u.return);
          break;
        case 27:
          c_(u);
        case 26:
        case 5:
          Kn(
            c,
            u,
            a
          ), a && r === null && h & 4 && l_(u), Ai(u, u.return);
          break;
        case 12:
          Kn(
            c,
            u,
            a
          );
          break;
        case 31:
          Kn(
            c,
            u,
            a
          ), a && h & 4 && __(c, u);
          break;
        case 13:
          Kn(
            c,
            u,
            a
          ), a && h & 4 && p_(c, u);
          break;
        case 22:
          u.memoizedState === null && Kn(
            c,
            u,
            a
          ), Ai(u, u.return);
          break;
        case 30:
          break;
        default:
          Kn(
            c,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Kc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && pi(a));
  }
  function qc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && pi(e));
  }
  function yn(e, t, a, r) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        v_(
          e,
          t,
          a,
          r
        ), t = t.sibling;
  }
  function v_(e, t, a, r) {
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        yn(
          e,
          t,
          a,
          r
        ), c & 2048 && Ni(9, t);
        break;
      case 1:
        yn(
          e,
          t,
          a,
          r
        );
        break;
      case 3:
        yn(
          e,
          t,
          a,
          r
        ), c & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && pi(e)));
        break;
      case 12:
        if (c & 2048) {
          yn(
            e,
            t,
            a,
            r
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, h = u.id, y = u.onPostCommit;
            typeof y == "function" && y(
              h,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (w) {
            Ke(t, t.return, w);
          }
        } else
          yn(
            e,
            t,
            a,
            r
          );
        break;
      case 31:
        yn(
          e,
          t,
          a,
          r
        );
        break;
      case 13:
        yn(
          e,
          t,
          a,
          r
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, h = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? yn(
          e,
          t,
          a,
          r
        ) : Ci(e, t) : u._visibility & 2 ? yn(
          e,
          t,
          a,
          r
        ) : (u._visibility |= 2, Co(
          e,
          t,
          a,
          r,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), c & 2048 && Kc(h, t);
        break;
      case 24:
        yn(
          e,
          t,
          a,
          r
        ), c & 2048 && qc(t.alternate, t);
        break;
      default:
        yn(
          e,
          t,
          a,
          r
        );
    }
  }
  function Co(e, t, a, r, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, h = t, y = a, w = r, D = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          Co(
            u,
            h,
            y,
            w,
            c
          ), Ni(8, h);
          break;
        case 23:
          break;
        case 22:
          var K = h.stateNode;
          h.memoizedState !== null ? K._visibility & 2 ? Co(
            u,
            h,
            y,
            w,
            c
          ) : Ci(
            u,
            h
          ) : (K._visibility |= 2, Co(
            u,
            h,
            y,
            w,
            c
          )), c && D & 2048 && Kc(
            h.alternate,
            h
          );
          break;
        case 24:
          Co(
            u,
            h,
            y,
            w,
            c
          ), c && D & 2048 && qc(h.alternate, h);
          break;
        default:
          Co(
            u,
            h,
            y,
            w,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Ci(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, r = t, c = r.flags;
        switch (r.tag) {
          case 22:
            Ci(a, r), c & 2048 && Kc(
              r.alternate,
              r
            );
            break;
          case 24:
            Ci(a, r), c & 2048 && qc(r.alternate, r);
            break;
          default:
            Ci(a, r);
        }
        t = t.sibling;
      }
  }
  var Mi = 8192;
  function Mo(e, t, a) {
    if (e.subtreeFlags & Mi)
      for (e = e.child; e !== null; )
        y_(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function y_(e, t, a) {
    switch (e.tag) {
      case 26:
        Mo(
          e,
          t,
          a
        ), e.flags & Mi && e.memoizedState !== null && xb(
          a,
          vn,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Mo(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var r = vn;
        vn = pl(e.stateNode.containerInfo), Mo(
          e,
          t,
          a
        ), vn = r;
        break;
      case 22:
        e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Mi, Mi = 16777216, Mo(
          e,
          t,
          a
        ), Mi = r) : Mo(
          e,
          t,
          a
        ));
        break;
      default:
        Mo(
          e,
          t,
          a
        );
    }
  }
  function b_(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Oi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          vt = r, S_(
            r,
            e
          );
        }
      b_(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        k_(e), e = e.sibling;
  }
  function k_(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Oi(e), e.flags & 2048 && da(9, e, e.return);
        break;
      case 3:
        Oi(e);
        break;
      case 12:
        Oi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, nl(e)) : Oi(e);
        break;
      default:
        Oi(e);
    }
  }
  function nl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          vt = r, S_(
            r,
            e
          );
        }
      b_(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          da(8, t, t.return), nl(t);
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
  function S_(e, t) {
    for (; vt !== null; ) {
      var a = vt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          da(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var r = a.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          pi(a.memoizedState.cache);
      }
      if (r = a.child, r !== null) r.return = a, vt = r;
      else
        e: for (a = e; vt !== null; ) {
          r = vt;
          var c = r.sibling, u = r.return;
          if (m_(r), r === a) {
            vt = null;
            break e;
          }
          if (c !== null) {
            c.return = u, vt = c;
            break e;
          }
          vt = u;
        }
    }
  }
  var Yy = {
    getCacheForType: function(e) {
      var t = kt(st), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return kt(st).controller.signal;
    }
  }, Hy = typeof WeakMap == "function" ? WeakMap : Map, Ze = 0, Pe = null, Ae = null, Me = 0, Ge = 0, $t = null, ma = !1, Oo = !1, Vc = !1, qn = 0, tt = 0, fa = 0, Qa = 0, Xc = 0, Pt = 0, Ro = 0, Ri = null, Ht = null, $c = !1, al = 0, x_ = 0, ol = 1 / 0, il = null, _a = null, _t = 0, pa = null, jo = null, Vn = 0, Pc = 0, Ic = null, w_ = null, ji = 0, Fc = null;
  function It() {
    return (Ze & 2) !== 0 && Me !== 0 ? Me & -Me : E.T !== null ? nu() : Hd();
  }
  function E_() {
    if (Pt === 0)
      if ((Me & 536870912) === 0 || Re) {
        var e = fr;
        fr <<= 1, (fr & 3932160) === 0 && (fr = 262144), Pt = e;
      } else Pt = 536870912;
    return e = Vt.current, e !== null && (e.flags |= 32), Pt;
  }
  function Zt(e, t, a) {
    (e === Pe && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null) && (Do(e, 0), ga(
      e,
      Me,
      Pt,
      !1
    )), ti(e, a), ((Ze & 2) === 0 || e !== Pe) && (e === Pe && ((Ze & 2) === 0 && (Qa |= a), tt === 4 && ga(
      e,
      Me,
      Pt,
      !1
    )), zn(e));
  }
  function T_(e, t, a) {
    if ((Ze & 6) !== 0) throw Error(l(327));
    var r = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ei(e, t), c = r ? Gy(e, t) : Wc(e, t, !0), u = r;
    do {
      if (c === 0) {
        Oo && !r && ga(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !Zy(a)) {
          c = Wc(e, t, !1), u = !1;
          continue;
        }
        if (c === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var h = 0;
          else
            h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
          if (h !== 0) {
            t = h;
            e: {
              var y = e;
              c = Ri;
              var w = y.current.memoizedState.isDehydrated;
              if (w && (Do(y, h).flags |= 256), h = Wc(
                y,
                h,
                !1
              ), h !== 2) {
                if (Vc && !w) {
                  y.errorRecoveryDisabledLanes |= u, Qa |= u, c = 4;
                  break e;
                }
                u = Ht, Ht = c, u !== null && (Ht === null ? Ht = u : Ht.push.apply(
                  Ht,
                  u
                ));
              }
              c = h;
            }
            if (u = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Do(e, 0), ga(e, t, 0, !0);
          break;
        }
        e: {
          switch (r = e, u = c, u) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              ga(
                r,
                t,
                Pt,
                !ma
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((t & 62914560) === t && (c = al + 300 - Nt(), 10 < c)) {
            if (ga(
              r,
              t,
              Pt,
              !ma
            ), pr(r, 0, !0) !== 0) break e;
            Vn = t, r.timeoutHandle = ap(
              z_.bind(
                null,
                r,
                a,
                Ht,
                il,
                $c,
                t,
                Pt,
                Qa,
                Ro,
                ma,
                u,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          z_(
            r,
            a,
            Ht,
            il,
            $c,
            t,
            Pt,
            Qa,
            Ro,
            ma,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    zn(e);
  }
  function z_(e, t, a, r, c, u, h, y, w, D, K, P, L, Z) {
    if (e.timeoutHandle = -1, P = t.subtreeFlags, P & 8192 || (P & 16785408) === 16785408) {
      P = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Cn
      }, y_(
        t,
        u,
        P
      );
      var de = (u & 62914560) === u ? al - Nt() : (u & 4194048) === u ? x_ - Nt() : 0;
      if (de = wb(
        P,
        de
      ), de !== null) {
        Vn = u, e.cancelPendingCommit = de(
          D_.bind(
            null,
            e,
            t,
            u,
            a,
            r,
            c,
            h,
            y,
            w,
            K,
            P,
            null,
            L,
            Z
          )
        ), ga(e, u, h, !D);
        return;
      }
    }
    D_(
      e,
      t,
      u,
      a,
      r,
      c,
      h,
      y,
      w
    );
  }
  function Zy(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var r = 0; r < a.length; r++) {
          var c = a[r], u = c.getSnapshot;
          c = c.value;
          try {
            if (!Kt(u(), c)) return !1;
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
  function ga(e, t, a, r) {
    t &= ~Xc, t &= ~Qa, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var u = 31 - Gt(c), h = 1 << u;
      r[u] = -1, c &= ~h;
    }
    a !== 0 && Ld(e, a, t);
  }
  function rl() {
    return (Ze & 6) === 0 ? (Di(0), !1) : !0;
  }
  function Qc() {
    if (Ae !== null) {
      if (Ge === 0)
        var e = Ae.return;
      else
        e = Ae, jn = Ga = null, fc(e), Eo = null, hi = 0, e = Ae;
      for (; e !== null; )
        o_(e.alternate, e), e = e.return;
      Ae = null;
    }
  }
  function Do(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, rb(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), Vn = 0, Qc(), Pe = e, Ae = a = On(e.current, null), Me = t, Ge = 0, $t = null, ma = !1, Oo = ei(e, t), Vc = !1, Ro = Pt = Xc = Qa = fa = tt = 0, Ht = Ri = null, $c = !1, (t & 8) !== 0 && (t |= t & 32);
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r; ) {
        var c = 31 - Gt(r), u = 1 << c;
        t |= e[c], r &= ~u;
      }
    return qn = t, zr(), a;
  }
  function N_(e, t) {
    Ee = null, E.H = Ei, t === wo || t === Dr ? (t = Km(), Ge = 3) : t === tc ? (t = Km(), Ge = 4) : Ge = t === Ac ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, $t = t, Ae === null && (tt = 1, Ir(
      e,
      tn(t, e.current)
    ));
  }
  function A_() {
    var e = Vt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? rn === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === rn : !1;
  }
  function C_() {
    var e = E.H;
    return E.H = Ei, e === null ? Ei : e;
  }
  function M_() {
    var e = E.A;
    return E.A = Yy, e;
  }
  function ll() {
    tt = 4, ma || (Me & 4194048) !== Me && Vt.current !== null || (Oo = !0), (fa & 134217727) === 0 && (Qa & 134217727) === 0 || Pe === null || ga(
      Pe,
      Me,
      Pt,
      !1
    );
  }
  function Wc(e, t, a) {
    var r = Ze;
    Ze |= 2;
    var c = C_(), u = M_();
    (Pe !== e || Me !== t) && (il = null, Do(e, t)), t = !1;
    var h = tt;
    e: do
      try {
        if (Ge !== 0 && Ae !== null) {
          var y = Ae, w = $t;
          switch (Ge) {
            case 8:
              Qc(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Vt.current === null && (t = !0);
              var D = Ge;
              if (Ge = 0, $t = null, Lo(e, y, w, D), a && Oo) {
                h = 0;
                break e;
              }
              break;
            default:
              D = Ge, Ge = 0, $t = null, Lo(e, y, w, D);
          }
        }
        By(), h = tt;
        break;
      } catch (K) {
        N_(e, K);
      }
    while (!0);
    return t && e.shellSuspendCounter++, jn = Ga = null, Ze = r, E.H = c, E.A = u, Ae === null && (Pe = null, Me = 0, zr()), h;
  }
  function By() {
    for (; Ae !== null; ) O_(Ae);
  }
  function Gy(e, t) {
    var a = Ze;
    Ze |= 2;
    var r = C_(), c = M_();
    Pe !== e || Me !== t ? (il = null, ol = Nt() + 500, Do(e, t)) : Oo = ei(
      e,
      t
    );
    e: do
      try {
        if (Ge !== 0 && Ae !== null) {
          t = Ae;
          var u = $t;
          t: switch (Ge) {
            case 1:
              Ge = 0, $t = null, Lo(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Bm(u)) {
                Ge = 0, $t = null, R_(t);
                break;
              }
              t = function() {
                Ge !== 2 && Ge !== 9 || Pe !== e || (Ge = 7), zn(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ge = 7;
              break e;
            case 4:
              Ge = 5;
              break e;
            case 7:
              Bm(u) ? (Ge = 0, $t = null, R_(t)) : (Ge = 0, $t = null, Lo(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (Ae.tag) {
                case 26:
                  h = Ae.memoizedState;
                case 5:
                case 27:
                  var y = Ae;
                  if (h ? vp(h) : y.stateNode.complete) {
                    Ge = 0, $t = null;
                    var w = y.sibling;
                    if (w !== null) Ae = w;
                    else {
                      var D = y.return;
                      D !== null ? (Ae = D, sl(D)) : Ae = null;
                    }
                    break t;
                  }
              }
              Ge = 0, $t = null, Lo(e, t, u, 5);
              break;
            case 6:
              Ge = 0, $t = null, Lo(e, t, u, 6);
              break;
            case 8:
              Qc(), tt = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        Ky();
        break;
      } catch (K) {
        N_(e, K);
      }
    while (!0);
    return jn = Ga = null, E.H = r, E.A = c, Ze = a, Ae !== null ? 0 : (Pe = null, Me = 0, zr(), tt);
  }
  function Ky() {
    for (; Ae !== null && !ds(); )
      O_(Ae);
  }
  function O_(e) {
    var t = n_(e.alternate, e, qn);
    e.memoizedProps = e.pendingProps, t === null ? sl(e) : Ae = t;
  }
  function R_(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ff(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = Ff(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        fc(t);
      default:
        o_(a, t), t = Ae = Cm(t, qn), t = n_(a, t, qn);
    }
    e.memoizedProps = e.pendingProps, t === null ? sl(e) : Ae = t;
  }
  function Lo(e, t, a, r) {
    jn = Ga = null, fc(t), Eo = null, hi = 0;
    var c = t.return;
    try {
      if (My(
        e,
        c,
        t,
        a,
        Me
      )) {
        tt = 1, Ir(
          e,
          tn(a, e.current)
        ), Ae = null;
        return;
      }
    } catch (u) {
      if (c !== null) throw Ae = c, u;
      tt = 1, Ir(
        e,
        tn(a, e.current)
      ), Ae = null;
      return;
    }
    t.flags & 32768 ? (Re || r === 1 ? e = !0 : Oo || (Me & 536870912) !== 0 ? e = !1 : (ma = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Vt.current, r !== null && r.tag === 13 && (r.flags |= 16384))), j_(t, e)) : sl(t);
  }
  function sl(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        j_(
          t,
          ma
        );
        return;
      }
      e = t.return;
      var a = jy(
        t.alternate,
        t,
        qn
      );
      if (a !== null) {
        Ae = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function j_(e, t) {
    do {
      var a = Dy(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ae = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ae = e;
        return;
      }
      Ae = e = a;
    } while (e !== null);
    tt = 6, Ae = null;
  }
  function D_(e, t, a, r, c, u, h, y, w) {
    e.cancelPendingCommit = null;
    do
      cl();
    while (_t !== 0);
    if ((Ze & 6) !== 0) throw Error(l(327));
    if (t !== null) {
      if (t === e.current) throw Error(l(177));
      if (u = t.lanes | t.childLanes, u |= Zs, Sv(
        e,
        a,
        u,
        h,
        y,
        w
      ), e === Pe && (Ae = Pe = null, Me = 0), jo = t, pa = e, Vn = a, Pc = u, Ic = c, w_ = r, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, $y(Ra, function() {
        return Z_(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || r) {
        r = E.T, E.T = null, c = X.p, X.p = 2, h = Ze, Ze |= 4;
        try {
          Ly(e, t, a);
        } finally {
          Ze = h, X.p = c, E.T = r;
        }
      }
      _t = 1, L_(), U_(), Y_();
    }
  }
  function L_() {
    if (_t === 1) {
      _t = 0;
      var e = pa, t = jo, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = E.T, E.T = null;
        var r = X.p;
        X.p = 2;
        var c = Ze;
        Ze |= 4;
        try {
          g_(t, e);
          var u = uu, h = km(e.containerInfo), y = u.focusedElem, w = u.selectionRange;
          if (h !== y && y && y.ownerDocument && bm(
            y.ownerDocument.documentElement,
            y
          )) {
            if (w !== null && Ds(y)) {
              var D = w.start, K = w.end;
              if (K === void 0 && (K = D), "selectionStart" in y)
                y.selectionStart = D, y.selectionEnd = Math.min(
                  K,
                  y.value.length
                );
              else {
                var P = y.ownerDocument || document, L = P && P.defaultView || window;
                if (L.getSelection) {
                  var Z = L.getSelection(), de = y.textContent.length, ke = Math.min(w.start, de), $e = w.end === void 0 ? ke : Math.min(w.end, de);
                  !Z.extend && ke > $e && (h = $e, $e = ke, ke = h);
                  var M = ym(
                    y,
                    ke
                  ), z = ym(
                    y,
                    $e
                  );
                  if (M && z && (Z.rangeCount !== 1 || Z.anchorNode !== M.node || Z.anchorOffset !== M.offset || Z.focusNode !== z.node || Z.focusOffset !== z.offset)) {
                    var j = P.createRange();
                    j.setStart(M.node, M.offset), Z.removeAllRanges(), ke > $e ? (Z.addRange(j), Z.extend(z.node, z.offset)) : (j.setEnd(z.node, z.offset), Z.addRange(j));
                  }
                }
              }
            }
            for (P = [], Z = y; Z = Z.parentNode; )
              Z.nodeType === 1 && P.push({
                element: Z,
                left: Z.scrollLeft,
                top: Z.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < P.length; y++) {
              var V = P[y];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          kl = !!cu, uu = cu = null;
        } finally {
          Ze = c, X.p = r, E.T = a;
        }
      }
      e.current = t, _t = 2;
    }
  }
  function U_() {
    if (_t === 2) {
      _t = 0;
      var e = pa, t = jo, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = E.T, E.T = null;
        var r = X.p;
        X.p = 2;
        var c = Ze;
        Ze |= 4;
        try {
          d_(e, t.alternate, t);
        } finally {
          Ze = c, X.p = r, E.T = a;
        }
      }
      _t = 3;
    }
  }
  function Y_() {
    if (_t === 4 || _t === 3) {
      _t = 0, ms();
      var e = pa, t = jo, a = Vn, r = w_;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? _t = 5 : (_t = 0, jo = pa = null, H_(e, e.pendingLanes));
      var c = e.pendingLanes;
      if (c === 0 && (_a = null), gs(a), t = t.stateNode, At && typeof At.onCommitFiberRoot == "function")
        try {
          At.onCommitFiberRoot(
            gn,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        t = E.T, c = X.p, X.p = 2, E.T = null;
        try {
          for (var u = e.onRecoverableError, h = 0; h < r.length; h++) {
            var y = r[h];
            u(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          E.T = t, X.p = c;
        }
      }
      (Vn & 3) !== 0 && cl(), zn(e), c = e.pendingLanes, (a & 261930) !== 0 && (c & 42) !== 0 ? e === Fc ? ji++ : (ji = 0, Fc = e) : ji = 0, Di(0);
    }
  }
  function H_(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, pi(t)));
  }
  function cl() {
    return L_(), U_(), Y_(), Z_();
  }
  function Z_() {
    if (_t !== 5) return !1;
    var e = pa, t = Pc;
    Pc = 0;
    var a = gs(Vn), r = E.T, c = X.p;
    try {
      X.p = 32 > a ? 32 : a, E.T = null, a = Ic, Ic = null;
      var u = pa, h = Vn;
      if (_t = 0, jo = pa = null, Vn = 0, (Ze & 6) !== 0) throw Error(l(331));
      var y = Ze;
      if (Ze |= 4, k_(u.current), v_(
        u,
        u.current,
        h,
        a
      ), Ze = y, Di(0, !1), At && typeof At.onPostCommitFiberRoot == "function")
        try {
          At.onPostCommitFiberRoot(gn, u);
        } catch {
        }
      return !0;
    } finally {
      X.p = c, E.T = r, H_(e, t);
    }
  }
  function B_(e, t, a) {
    t = tn(a, t), t = Nc(e.stateNode, t, 2), e = sa(e, t, 2), e !== null && (ti(e, 2), zn(e));
  }
  function Ke(e, t, a) {
    if (e.tag === 3)
      B_(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          B_(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (_a === null || !_a.has(r))) {
            e = tn(a, e), a = Gf(2), r = sa(t, a, 2), r !== null && (Kf(
              a,
              r,
              t,
              e
            ), ti(r, 2), zn(r));
            break;
          }
        }
        t = t.return;
      }
  }
  function Jc(e, t, a) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Hy();
      var c = /* @__PURE__ */ new Set();
      r.set(t, c);
    } else
      c = r.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), r.set(t, c));
    c.has(a) || (Vc = !0, c.add(a), e = qy.bind(null, e, t, a), t.then(e, e));
  }
  function qy(e, t, a) {
    var r = e.pingCache;
    r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Pe === e && (Me & a) === a && (tt === 4 || tt === 3 && (Me & 62914560) === Me && 300 > Nt() - al ? (Ze & 2) === 0 && Do(e, 0) : Xc |= a, Ro === Me && (Ro = 0)), zn(e);
  }
  function G_(e, t) {
    t === 0 && (t = Dd()), e = Ha(e, t), e !== null && (ti(e, t), zn(e));
  }
  function Vy(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), G_(e, a);
  }
  function Xy(e, t) {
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
    r !== null && r.delete(t), G_(e, a);
  }
  function $y(e, t) {
    return Wn(e, t);
  }
  var ul = null, Uo = null, eu = !1, dl = !1, tu = !1, ha = 0;
  function zn(e) {
    e !== Uo && e.next === null && (Uo === null ? ul = Uo = e : Uo = Uo.next = e), dl = !0, eu || (eu = !0, Iy());
  }
  function Di(e, t) {
    if (!tu && dl) {
      tu = !0;
      do
        for (var a = !1, r = ul; r !== null; ) {
          if (e !== 0) {
            var c = r.pendingLanes;
            if (c === 0) var u = 0;
            else {
              var h = r.suspendedLanes, y = r.pingedLanes;
              u = (1 << 31 - Gt(42 | e) + 1) - 1, u &= c & ~(h & ~y), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, X_(r, u));
          } else
            u = Me, u = pr(
              r,
              r === Pe ? u : 0,
              r.cancelPendingCommit !== null || r.timeoutHandle !== -1
            ), (u & 3) === 0 || ei(r, u) || (a = !0, X_(r, u));
          r = r.next;
        }
      while (a);
      tu = !1;
    }
  }
  function Py() {
    K_();
  }
  function K_() {
    dl = eu = !1;
    var e = 0;
    ha !== 0 && ib() && (e = ha);
    for (var t = Nt(), a = null, r = ul; r !== null; ) {
      var c = r.next, u = q_(r, t);
      u === 0 ? (r.next = null, a === null ? ul = c : a.next = c, c === null && (Uo = a)) : (a = r, (e !== 0 || (u & 3) !== 0) && (dl = !0)), r = c;
    }
    _t !== 0 && _t !== 5 || Di(e), ha !== 0 && (ha = 0);
  }
  function q_(e, t) {
    for (var a = e.suspendedLanes, r = e.pingedLanes, c = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var h = 31 - Gt(u), y = 1 << h, w = c[h];
      w === -1 ? ((y & a) === 0 || (y & r) !== 0) && (c[h] = kv(y, t)) : w <= t && (e.expiredLanes |= y), u &= ~y;
    }
    if (t = Pe, a = Me, a = pr(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r = e.callbackNode, a === 0 || e === t && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null)
      return r !== null && r !== null && Wo(r), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || ei(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (r !== null && Wo(r), gs(a)) {
        case 2:
        case 8:
          a = Jo;
          break;
        case 32:
          a = Ra;
          break;
        case 268435456:
          a = Rt;
          break;
        default:
          a = Ra;
      }
      return r = V_.bind(null, e), a = Wn(a, r), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return r !== null && r !== null && Wo(r), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function V_(e, t) {
    if (_t !== 0 && _t !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (cl() && e.callbackNode !== a)
      return null;
    var r = Me;
    return r = pr(
      e,
      e === Pe ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r === 0 ? null : (T_(e, r, t), q_(e, Nt()), e.callbackNode != null && e.callbackNode === a ? V_.bind(null, e) : null);
  }
  function X_(e, t) {
    if (cl()) return null;
    T_(e, t, !0);
  }
  function Iy() {
    lb(function() {
      (Ze & 6) !== 0 ? Wn(
        ur,
        Py
      ) : K_();
    });
  }
  function nu() {
    if (ha === 0) {
      var e = So;
      e === 0 && (e = mr, mr <<= 1, (mr & 261888) === 0 && (mr = 256)), ha = e;
    }
    return ha;
  }
  function $_(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : yr("" + e);
  }
  function P_(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Fy(e, t, a, r, c) {
    if (t === "submit" && a && a.stateNode === c) {
      var u = $_(
        (c[jt] || null).action
      ), h = r.submitter;
      h && (t = (t = h[jt] || null) ? $_(t.formAction) : h.getAttribute("formAction"), t !== null && (u = t, h = null));
      var y = new xr(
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
                if (ha !== 0) {
                  var w = h ? P_(c, h) : new FormData(c);
                  Sc(
                    a,
                    {
                      pending: !0,
                      data: w,
                      method: c.method,
                      action: u
                    },
                    null,
                    w
                  );
                }
              } else
                typeof u == "function" && (y.preventDefault(), w = h ? P_(c, h) : new FormData(c), Sc(
                  a,
                  {
                    pending: !0,
                    data: w,
                    method: c.method,
                    action: u
                  },
                  u,
                  w
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var au = 0; au < Hs.length; au++) {
    var ou = Hs[au], Qy = ou.toLowerCase(), Wy = ou[0].toUpperCase() + ou.slice(1);
    hn(
      Qy,
      "on" + Wy
    );
  }
  hn(wm, "onAnimationEnd"), hn(Em, "onAnimationIteration"), hn(Tm, "onAnimationStart"), hn("dblclick", "onDoubleClick"), hn("focusin", "onFocus"), hn("focusout", "onBlur"), hn(_y, "onTransitionRun"), hn(py, "onTransitionStart"), hn(gy, "onTransitionCancel"), hn(zm, "onTransitionEnd"), lo("onMouseEnter", ["mouseout", "mouseover"]), lo("onMouseLeave", ["mouseout", "mouseover"]), lo("onPointerEnter", ["pointerout", "pointerover"]), lo("onPointerLeave", ["pointerout", "pointerover"]), Da(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Da(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Da("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Da(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Da(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Da(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Li = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Jy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Li)
  );
  function I_(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var r = e[a], c = r.event;
      r = r.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = r.length - 1; 0 <= h; h--) {
            var y = r[h], w = y.instance, D = y.currentTarget;
            if (y = y.listener, w !== u && c.isPropagationStopped())
              break e;
            u = y, c.currentTarget = D;
            try {
              u(c);
            } catch (K) {
              Tr(K);
            }
            c.currentTarget = null, u = w;
          }
        else
          for (h = 0; h < r.length; h++) {
            if (y = r[h], w = y.instance, D = y.currentTarget, y = y.listener, w !== u && c.isPropagationStopped())
              break e;
            u = y, c.currentTarget = D;
            try {
              u(c);
            } catch (K) {
              Tr(K);
            }
            c.currentTarget = null, u = w;
          }
      }
    }
  }
  function Ce(e, t) {
    var a = t[hs];
    a === void 0 && (a = t[hs] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    a.has(r) || (F_(t, e, 2, !1), a.add(r));
  }
  function iu(e, t, a) {
    var r = 0;
    t && (r |= 4), F_(
      a,
      e,
      r,
      t
    );
  }
  var ml = "_reactListening" + Math.random().toString(36).slice(2);
  function ru(e) {
    if (!e[ml]) {
      e[ml] = !0, Gd.forEach(function(a) {
        a !== "selectionchange" && (Jy.has(a) || iu(a, !1, e), iu(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ml] || (t[ml] = !0, iu("selectionchange", !1, t));
    }
  }
  function F_(e, t, a, r) {
    switch (Ep(t)) {
      case 2:
        var c = zb;
        break;
      case 8:
        c = Nb;
        break;
      default:
        c = ku;
    }
    a = c.bind(
      null,
      t,
      a,
      e
    ), c = void 0, !Ts || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), r ? c !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, a, !0) : c !== void 0 ? e.addEventListener(t, a, {
      passive: c
    }) : e.addEventListener(t, a, !1);
  }
  function lu(e, t, a, r, c) {
    var u = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (; ; ) {
        if (r === null) return;
        var h = r.tag;
        if (h === 3 || h === 4) {
          var y = r.stateNode.containerInfo;
          if (y === c) break;
          if (h === 4)
            for (h = r.return; h !== null; ) {
              var w = h.tag;
              if ((w === 3 || w === 4) && h.stateNode.containerInfo === c)
                return;
              h = h.return;
            }
          for (; y !== null; ) {
            if (h = oo(y), h === null) return;
            if (w = h.tag, w === 5 || w === 6 || w === 26 || w === 27) {
              r = u = h;
              continue e;
            }
            y = y.parentNode;
          }
        }
        r = r.return;
      }
    em(function() {
      var D = u, K = ws(a), P = [];
      e: {
        var L = Nm.get(e);
        if (L !== void 0) {
          var Z = xr, de = e;
          switch (e) {
            case "keypress":
              if (kr(a) === 0) break e;
            case "keydown":
            case "keyup":
              Z = Xv;
              break;
            case "focusin":
              de = "focus", Z = Cs;
              break;
            case "focusout":
              de = "blur", Z = Cs;
              break;
            case "beforeblur":
            case "afterblur":
              Z = Cs;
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
              Z = am;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Z = jv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Z = Iv;
              break;
            case wm:
            case Em:
            case Tm:
              Z = Uv;
              break;
            case zm:
              Z = Qv;
              break;
            case "scroll":
            case "scrollend":
              Z = Ov;
              break;
            case "wheel":
              Z = Jv;
              break;
            case "copy":
            case "cut":
            case "paste":
              Z = Hv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Z = im;
              break;
            case "toggle":
            case "beforetoggle":
              Z = ty;
          }
          var ke = (t & 4) !== 0, $e = !ke && (e === "scroll" || e === "scrollend"), M = ke ? L !== null ? L + "Capture" : null : L;
          ke = [];
          for (var z = D, j; z !== null; ) {
            var V = z;
            if (j = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || j === null || M === null || (V = oi(z, M), V != null && ke.push(
              Ui(z, V, j)
            )), $e) break;
            z = z.return;
          }
          0 < ke.length && (L = new Z(
            L,
            de,
            null,
            a,
            K
          ), P.push({ event: L, listeners: ke }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", Z = e === "mouseout" || e === "pointerout", L && a !== xs && (de = a.relatedTarget || a.fromElement) && (oo(de) || de[ao]))
            break e;
          if ((Z || L) && (L = K.window === K ? K : (L = K.ownerDocument) ? L.defaultView || L.parentWindow : window, Z ? (de = a.relatedTarget || a.toElement, Z = D, de = de ? oo(de) : null, de !== null && ($e = d(de), ke = de.tag, de !== $e || ke !== 5 && ke !== 27 && ke !== 6) && (de = null)) : (Z = null, de = D), Z !== de)) {
            if (ke = am, V = "onMouseLeave", M = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (ke = im, V = "onPointerLeave", M = "onPointerEnter", z = "pointer"), $e = Z == null ? L : ai(Z), j = de == null ? L : ai(de), L = new ke(
              V,
              z + "leave",
              Z,
              a,
              K
            ), L.target = $e, L.relatedTarget = j, V = null, oo(K) === D && (ke = new ke(
              M,
              z + "enter",
              de,
              a,
              K
            ), ke.target = j, ke.relatedTarget = $e, V = ke), $e = V, Z && de)
              t: {
                for (ke = eb, M = Z, z = de, j = 0, V = M; V; V = ke(V))
                  j++;
                V = 0;
                for (var pe = z; pe; pe = ke(pe))
                  V++;
                for (; 0 < j - V; )
                  M = ke(M), j--;
                for (; 0 < V - j; )
                  z = ke(z), V--;
                for (; j--; ) {
                  if (M === z || z !== null && M === z.alternate) {
                    ke = M;
                    break t;
                  }
                  M = ke(M), z = ke(z);
                }
                ke = null;
              }
            else ke = null;
            Z !== null && Q_(
              P,
              L,
              Z,
              ke,
              !1
            ), de !== null && $e !== null && Q_(
              P,
              $e,
              de,
              ke,
              !0
            );
          }
        }
        e: {
          if (L = D ? ai(D) : window, Z = L.nodeName && L.nodeName.toLowerCase(), Z === "select" || Z === "input" && L.type === "file")
            var Ue = fm;
          else if (dm(L))
            if (_m)
              Ue = dy;
            else {
              Ue = cy;
              var me = sy;
            }
          else
            Z = L.nodeName, !Z || Z.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? D && Ss(D.elementType) && (Ue = fm) : Ue = uy;
          if (Ue && (Ue = Ue(e, D))) {
            mm(
              P,
              Ue,
              a,
              K
            );
            break e;
          }
          me && me(e, L, D), e === "focusout" && D && L.type === "number" && D.memoizedProps.value != null && ks(L, "number", L.value);
        }
        switch (me = D ? ai(D) : window, e) {
          case "focusin":
            (dm(me) || me.contentEditable === "true") && (_o = me, Ls = D, mi = null);
            break;
          case "focusout":
            mi = Ls = _o = null;
            break;
          case "mousedown":
            Us = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Us = !1, Sm(P, a, K);
            break;
          case "selectionchange":
            if (fy) break;
          case "keydown":
          case "keyup":
            Sm(P, a, K);
        }
        var Te;
        if (Os)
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
          fo ? cm(e, a) && (Oe = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (rm && a.locale !== "ko" && (fo || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && fo && (Te = tm()) : (ta = K, zs = "value" in ta ? ta.value : ta.textContent, fo = !0)), me = fl(D, Oe), 0 < me.length && (Oe = new om(
          Oe,
          e,
          null,
          a,
          K
        ), P.push({ event: Oe, listeners: me }), Te ? Oe.data = Te : (Te = um(a), Te !== null && (Oe.data = Te)))), (Te = ay ? oy(e, a) : iy(e, a)) && (Oe = fl(D, "onBeforeInput"), 0 < Oe.length && (me = new om(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          K
        ), P.push({
          event: me,
          listeners: Oe
        }), me.data = Te)), Fy(
          P,
          e,
          D,
          a,
          K
        );
      }
      I_(P, t);
    });
  }
  function Ui(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function fl(e, t) {
    for (var a = t + "Capture", r = []; e !== null; ) {
      var c = e, u = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || u === null || (c = oi(e, a), c != null && r.unshift(
        Ui(e, c, u)
      ), c = oi(e, t), c != null && r.push(
        Ui(e, c, u)
      )), e.tag === 3) return r;
      e = e.return;
    }
    return [];
  }
  function eb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Q_(e, t, a, r, c) {
    for (var u = t._reactName, h = []; a !== null && a !== r; ) {
      var y = a, w = y.alternate, D = y.stateNode;
      if (y = y.tag, w !== null && w === r) break;
      y !== 5 && y !== 26 && y !== 27 || D === null || (w = D, c ? (D = oi(a, u), D != null && h.unshift(
        Ui(a, D, w)
      )) : c || (D = oi(a, u), D != null && h.push(
        Ui(a, D, w)
      ))), a = a.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var tb = /\r\n?/g, nb = /\u0000|\uFFFD/g;
  function W_(e) {
    return (typeof e == "string" ? e : "" + e).replace(tb, `
`).replace(nb, "");
  }
  function J_(e, t) {
    return t = W_(t), W_(e) === t;
  }
  function Xe(e, t, a, r, c, u) {
    switch (a) {
      case "children":
        typeof r == "string" ? t === "body" || t === "textarea" && r === "" || co(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && co(e, "" + r);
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
        Wd(e, r, u);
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
          typeof u == "function" && (a === "formAction" ? (t !== "input" && Xe(e, t, "name", c.name, c, null), Xe(
            e,
            t,
            "formEncType",
            c.formEncType,
            c,
            null
          ), Xe(
            e,
            t,
            "formMethod",
            c.formMethod,
            c,
            null
          ), Xe(
            e,
            t,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : (Xe(e, t, "encType", c.encType, c, null), Xe(e, t, "method", c.method, c, null), Xe(e, t, "target", c.target, c, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = yr("" + r), e.setAttribute(a, r);
        break;
      case "onClick":
        r != null && (e.onclick = Cn);
        break;
      case "onScroll":
        r != null && Ce("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ce("scrollend", e);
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
        Ce("beforetoggle", e), Ce("toggle", e), gr(e, "popover", r);
        break;
      case "xlinkActuate":
        An(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          r
        );
        break;
      case "xlinkArcrole":
        An(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          r
        );
        break;
      case "xlinkRole":
        An(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          r
        );
        break;
      case "xlinkShow":
        An(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          r
        );
        break;
      case "xlinkTitle":
        An(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          r
        );
        break;
      case "xlinkType":
        An(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          r
        );
        break;
      case "xmlBase":
        An(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          r
        );
        break;
      case "xmlLang":
        An(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          r
        );
        break;
      case "xmlSpace":
        An(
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
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Cv.get(a) || a, gr(e, a, r));
    }
  }
  function su(e, t, a, r, c, u) {
    switch (a) {
      case "style":
        Wd(e, r, u);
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
        typeof r == "string" ? co(e, r) : (typeof r == "number" || typeof r == "bigint") && co(e, "" + r);
        break;
      case "onScroll":
        r != null && Ce("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ce("scrollend", e);
        break;
      case "onClick":
        r != null && (e.onclick = Cn);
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
        if (!Kd.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (c = a.endsWith("Capture"), t = a.slice(2, c ? a.length - 7 : void 0), u = e[jt] || null, u = u != null ? u[a] : null, typeof u == "function" && e.removeEventListener(t, u, c), typeof r == "function")) {
              typeof u != "function" && u !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, r, c);
              break e;
            }
            a in e ? e[a] = r : r === !0 ? e.setAttribute(a, "") : gr(e, a, r);
          }
    }
  }
  function xt(e, t, a) {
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
        Ce("error", e), Ce("load", e);
        var r = !1, c = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var h = a[u];
            if (h != null)
              switch (u) {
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
                  Xe(e, t, u, h, a, null);
              }
          }
        c && Xe(e, t, "srcSet", a.srcSet, a, null), r && Xe(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ce("invalid", e);
        var y = u = h = c = null, w = null, D = null;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var K = a[r];
            if (K != null)
              switch (r) {
                case "name":
                  c = K;
                  break;
                case "type":
                  h = K;
                  break;
                case "checked":
                  w = K;
                  break;
                case "defaultChecked":
                  D = K;
                  break;
                case "value":
                  u = K;
                  break;
                case "defaultValue":
                  y = K;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (K != null)
                    throw Error(l(137, t));
                  break;
                default:
                  Xe(e, t, r, K, a, null);
              }
          }
        Pd(
          e,
          u,
          y,
          w,
          D,
          h,
          c,
          !1
        );
        return;
      case "select":
        Ce("invalid", e), r = h = u = null;
        for (c in a)
          if (a.hasOwnProperty(c) && (y = a[c], y != null))
            switch (c) {
              case "value":
                u = y;
                break;
              case "defaultValue":
                h = y;
                break;
              case "multiple":
                r = y;
              default:
                Xe(e, t, c, y, a, null);
            }
        t = u, a = h, e.multiple = !!r, t != null ? so(e, !!r, t, !1) : a != null && so(e, !!r, a, !0);
        return;
      case "textarea":
        Ce("invalid", e), u = c = r = null;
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
                u = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(l(91));
                break;
              default:
                Xe(e, t, h, y, a, null);
            }
        Fd(e, r, c, u);
        return;
      case "option":
        for (w in a)
          a.hasOwnProperty(w) && (r = a[w], r != null) && (w === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : Xe(e, t, w, r, a, null));
        return;
      case "dialog":
        Ce("beforetoggle", e), Ce("toggle", e), Ce("cancel", e), Ce("close", e);
        break;
      case "iframe":
      case "object":
        Ce("load", e);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Li.length; r++)
          Ce(Li[r], e);
        break;
      case "image":
        Ce("error", e), Ce("load", e);
        break;
      case "details":
        Ce("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ce("error", e), Ce("load", e);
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
                Xe(e, t, D, r, a, null);
            }
        return;
      default:
        if (Ss(t)) {
          for (K in a)
            a.hasOwnProperty(K) && (r = a[K], r !== void 0 && su(
              e,
              t,
              K,
              r,
              a,
              void 0
            ));
          return;
        }
    }
    for (y in a)
      a.hasOwnProperty(y) && (r = a[y], r != null && Xe(e, t, y, r, a, null));
  }
  function ab(e, t, a, r) {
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
        var c = null, u = null, h = null, y = null, w = null, D = null, K = null;
        for (Z in a) {
          var P = a[Z];
          if (a.hasOwnProperty(Z) && P != null)
            switch (Z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                w = P;
              default:
                r.hasOwnProperty(Z) || Xe(e, t, Z, null, r, P);
            }
        }
        for (var L in r) {
          var Z = r[L];
          if (P = a[L], r.hasOwnProperty(L) && (Z != null || P != null))
            switch (L) {
              case "type":
                u = Z;
                break;
              case "name":
                c = Z;
                break;
              case "checked":
                D = Z;
                break;
              case "defaultChecked":
                K = Z;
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
                Z !== P && Xe(
                  e,
                  t,
                  L,
                  Z,
                  r,
                  P
                );
            }
        }
        bs(
          e,
          h,
          y,
          w,
          D,
          K,
          u,
          c
        );
        return;
      case "select":
        Z = h = y = L = null;
        for (u in a)
          if (w = a[u], a.hasOwnProperty(u) && w != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                Z = w;
              default:
                r.hasOwnProperty(u) || Xe(
                  e,
                  t,
                  u,
                  null,
                  r,
                  w
                );
            }
        for (c in r)
          if (u = r[c], w = a[c], r.hasOwnProperty(c) && (u != null || w != null))
            switch (c) {
              case "value":
                L = u;
                break;
              case "defaultValue":
                y = u;
                break;
              case "multiple":
                h = u;
              default:
                u !== w && Xe(
                  e,
                  t,
                  c,
                  u,
                  r,
                  w
                );
            }
        t = y, a = h, r = Z, L != null ? so(e, !!a, L, !1) : !!r != !!a && (t != null ? so(e, !!a, t, !0) : so(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        Z = L = null;
        for (y in a)
          if (c = a[y], a.hasOwnProperty(y) && c != null && !r.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xe(e, t, y, null, r, c);
            }
        for (h in r)
          if (c = r[h], u = a[h], r.hasOwnProperty(h) && (c != null || u != null))
            switch (h) {
              case "value":
                L = c;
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
                c !== u && Xe(e, t, h, c, r, u);
            }
        Id(e, L, Z);
        return;
      case "option":
        for (var de in a)
          L = a[de], a.hasOwnProperty(de) && L != null && !r.hasOwnProperty(de) && (de === "selected" ? e.selected = !1 : Xe(
            e,
            t,
            de,
            null,
            r,
            L
          ));
        for (w in r)
          L = r[w], Z = a[w], r.hasOwnProperty(w) && L !== Z && (L != null || Z != null) && (w === "selected" ? e.selected = L && typeof L != "function" && typeof L != "symbol" : Xe(
            e,
            t,
            w,
            L,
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
        for (var ke in a)
          L = a[ke], a.hasOwnProperty(ke) && L != null && !r.hasOwnProperty(ke) && Xe(e, t, ke, null, r, L);
        for (D in r)
          if (L = r[D], Z = a[D], r.hasOwnProperty(D) && L !== Z && (L != null || Z != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(l(137, t));
                break;
              default:
                Xe(
                  e,
                  t,
                  D,
                  L,
                  r,
                  Z
                );
            }
        return;
      default:
        if (Ss(t)) {
          for (var $e in a)
            L = a[$e], a.hasOwnProperty($e) && L !== void 0 && !r.hasOwnProperty($e) && su(
              e,
              t,
              $e,
              void 0,
              r,
              L
            );
          for (K in r)
            L = r[K], Z = a[K], !r.hasOwnProperty(K) || L === Z || L === void 0 && Z === void 0 || su(
              e,
              t,
              K,
              L,
              r,
              Z
            );
          return;
        }
    }
    for (var M in a)
      L = a[M], a.hasOwnProperty(M) && L != null && !r.hasOwnProperty(M) && Xe(e, t, M, null, r, L);
    for (P in r)
      L = r[P], Z = a[P], !r.hasOwnProperty(P) || L === Z || L == null && Z == null || Xe(e, t, P, L, r, Z);
  }
  function ep(e) {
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
  function ob() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), r = 0; r < a.length; r++) {
        var c = a[r], u = c.transferSize, h = c.initiatorType, y = c.duration;
        if (u && y && ep(h)) {
          for (h = 0, y = c.responseEnd, r += 1; r < a.length; r++) {
            var w = a[r], D = w.startTime;
            if (D > y) break;
            var K = w.transferSize, P = w.initiatorType;
            K && ep(P) && (w = w.responseEnd, h += K * (w < y ? 1 : (y - D) / (w - D)));
          }
          if (--r, t += 8 * (u + h) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var cu = null, uu = null;
  function _l(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function tp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function np(e, t) {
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
  function du(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var mu = null;
  function ib() {
    var e = window.event;
    return e && e.type === "popstate" ? e === mu ? !1 : (mu = e, !0) : (mu = null, !1);
  }
  var ap = typeof setTimeout == "function" ? setTimeout : void 0, rb = typeof clearTimeout == "function" ? clearTimeout : void 0, op = typeof Promise == "function" ? Promise : void 0, lb = typeof queueMicrotask == "function" ? queueMicrotask : typeof op < "u" ? function(e) {
    return op.resolve(null).then(e).catch(sb);
  } : ap;
  function sb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function va(e) {
    return e === "head";
  }
  function ip(e, t) {
    var a = t, r = 0;
    do {
      var c = a.nextSibling;
      if (e.removeChild(a), c && c.nodeType === 8)
        if (a = c.data, a === "/$" || a === "/&") {
          if (r === 0) {
            e.removeChild(c), Bo(t);
            return;
          }
          r--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          r++;
        else if (a === "html")
          Yi(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, Yi(a);
          for (var u = a.firstChild; u; ) {
            var h = u.nextSibling, y = u.nodeName;
            u[ni] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = h;
          }
        } else
          a === "body" && Yi(e.ownerDocument.body);
      a = c;
    } while (a);
    Bo(t);
  }
  function rp(e, t) {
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
  function fu(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fu(a), vs(a);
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
  function cb(e, t, a, r) {
    for (; e.nodeType === 1; ) {
      var c = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (r) {
        if (!e[ni])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = ln(e.nextSibling), e === null) break;
    }
    return null;
  }
  function ub(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ln(e.nextSibling), e === null)) return null;
    return e;
  }
  function lp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ln(e.nextSibling), e === null)) return null;
    return e;
  }
  function _u(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pu(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function db(e, t) {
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
  function ln(e) {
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
  var gu = null;
  function sp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return ln(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function cp(e) {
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
  function up(e, t, a) {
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
  function Yi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    vs(e);
  }
  var sn = /* @__PURE__ */ new Map(), dp = /* @__PURE__ */ new Set();
  function pl(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Xn = X.d;
  X.d = {
    f: mb,
    r: fb,
    D: _b,
    C: pb,
    L: gb,
    m: hb,
    X: yb,
    S: vb,
    M: bb
  };
  function mb() {
    var e = Xn.f(), t = rl();
    return e || t;
  }
  function fb(e) {
    var t = io(e);
    t !== null && t.tag === 5 && t.type === "form" ? Nf(t) : Xn.r(e);
  }
  var Yo = typeof document > "u" ? null : document;
  function mp(e, t, a) {
    var r = Yo;
    if (r && typeof t == "string" && t) {
      var c = Jt(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof a == "string" && (c += '[crossorigin="' + a + '"]'), dp.has(c) || (dp.add(c), e = { rel: e, crossOrigin: a, href: t }, r.querySelector(c) === null && (t = r.createElement("link"), xt(t, "link", e), ht(t), r.head.appendChild(t)));
    }
  }
  function _b(e) {
    Xn.D(e), mp("dns-prefetch", e, null);
  }
  function pb(e, t) {
    Xn.C(e, t), mp("preconnect", e, t);
  }
  function gb(e, t, a) {
    Xn.L(e, t, a);
    var r = Yo;
    if (r && e && t) {
      var c = 'link[rel="preload"][as="' + Jt(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (c += '[imagesrcset="' + Jt(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (c += '[imagesizes="' + Jt(
        a.imageSizes
      ) + '"]')) : c += '[href="' + Jt(e) + '"]';
      var u = c;
      switch (t) {
        case "style":
          u = Ho(e);
          break;
        case "script":
          u = Zo(e);
      }
      sn.has(u) || (e = b(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), sn.set(u, e), r.querySelector(c) !== null || t === "style" && r.querySelector(Hi(u)) || t === "script" && r.querySelector(Zi(u)) || (t = r.createElement("link"), xt(t, "link", e), ht(t), r.head.appendChild(t)));
    }
  }
  function hb(e, t) {
    Xn.m(e, t);
    var a = Yo;
    if (a && e) {
      var r = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + Jt(r) + '"][href="' + Jt(e) + '"]', u = c;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Zo(e);
      }
      if (!sn.has(u) && (e = b({ rel: "modulepreload", href: e }, t), sn.set(u, e), a.querySelector(c) === null)) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Zi(u)))
              return;
        }
        r = a.createElement("link"), xt(r, "link", e), ht(r), a.head.appendChild(r);
      }
    }
  }
  function vb(e, t, a) {
    Xn.S(e, t, a);
    var r = Yo;
    if (r && e) {
      var c = ro(r).hoistableStyles, u = Ho(e);
      t = t || "default";
      var h = c.get(u);
      if (!h) {
        var y = { loading: 0, preload: null };
        if (h = r.querySelector(
          Hi(u)
        ))
          y.loading = 5;
        else {
          e = b(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = sn.get(u)) && hu(e, a);
          var w = h = r.createElement("link");
          ht(w), xt(w, "link", e), w._p = new Promise(function(D, K) {
            w.onload = D, w.onerror = K;
          }), w.addEventListener("load", function() {
            y.loading |= 1;
          }), w.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, gl(h, t, r);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: y
        }, c.set(u, h);
      }
    }
  }
  function yb(e, t) {
    Xn.X(e, t);
    var a = Yo;
    if (a && e) {
      var r = ro(a).hoistableScripts, c = Zo(e), u = r.get(c);
      u || (u = a.querySelector(Zi(c)), u || (e = b({ src: e, async: !0 }, t), (t = sn.get(c)) && vu(e, t), u = a.createElement("script"), ht(u), xt(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, r.set(c, u));
    }
  }
  function bb(e, t) {
    Xn.M(e, t);
    var a = Yo;
    if (a && e) {
      var r = ro(a).hoistableScripts, c = Zo(e), u = r.get(c);
      u || (u = a.querySelector(Zi(c)), u || (e = b({ src: e, async: !0, type: "module" }, t), (t = sn.get(c)) && vu(e, t), u = a.createElement("script"), ht(u), xt(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, r.set(c, u));
    }
  }
  function fp(e, t, a, r) {
    var c = (c = ve.current) ? pl(c) : null;
    if (!c) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Ho(a.href), a = ro(
          c
        ).hoistableStyles, r = a.get(t), r || (r = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Ho(a.href);
          var u = ro(
            c
          ).hoistableStyles, h = u.get(e);
          if (h || (c = c.ownerDocument || c, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, h), (u = c.querySelector(
            Hi(e)
          )) && !u._p && (h.instance = u, h.state.loading = 5), sn.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, sn.set(e, a), u || kb(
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
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Zo(a), a = ro(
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
  function Ho(e) {
    return 'href="' + Jt(e) + '"';
  }
  function Hi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function _p(e) {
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
    }), xt(t, "link", a), ht(t), e.head.appendChild(t));
  }
  function Zo(e) {
    return '[src="' + Jt(e) + '"]';
  }
  function Zi(e) {
    return "script[async]" + e;
  }
  function pp(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var r = e.querySelector(
            'style[data-href~="' + Jt(a.href) + '"]'
          );
          if (r)
            return t.instance = r, ht(r), r;
          var c = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return r = (e.ownerDocument || e).createElement(
            "style"
          ), ht(r), xt(r, "style", c), gl(r, a.precedence, e), t.instance = r;
        case "stylesheet":
          c = Ho(a.href);
          var u = e.querySelector(
            Hi(c)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, ht(u), u;
          r = _p(a), (c = sn.get(c)) && hu(r, c), u = (e.ownerDocument || e).createElement("link"), ht(u);
          var h = u;
          return h._p = new Promise(function(y, w) {
            h.onload = y, h.onerror = w;
          }), xt(u, "link", r), t.state.loading |= 4, gl(u, a.precedence, e), t.instance = u;
        case "script":
          return u = Zo(a.src), (c = e.querySelector(
            Zi(u)
          )) ? (t.instance = c, ht(c), c) : (r = a, (c = sn.get(u)) && (r = b({}, a), vu(r, c)), e = e.ownerDocument || e, c = e.createElement("script"), ht(c), xt(c, "link", r), e.head.appendChild(c), t.instance = c);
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
    ), c = r.length ? r[r.length - 1] : null, u = c, h = 0; h < r.length; h++) {
      var y = r[h];
      if (y.dataset.precedence === t) u = y;
      else if (u !== c) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function hu(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function vu(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var hl = null;
  function gp(e, t, a) {
    if (hl === null) {
      var r = /* @__PURE__ */ new Map(), c = hl = /* @__PURE__ */ new Map();
      c.set(a, r);
    } else
      c = hl, r = c.get(a), r || (r = /* @__PURE__ */ new Map(), c.set(a, r));
    if (r.has(e)) return r;
    for (r.set(e, null), a = a.getElementsByTagName(e), c = 0; c < a.length; c++) {
      var u = a[c];
      if (!(u[ni] || u[yt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var y = r.get(h);
        y ? y.push(u) : r.set(h, [u]);
      }
    }
    return r;
  }
  function hp(e, t, a) {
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
  function vp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function xb(e, t, a, r) {
    if (a.type === "stylesheet" && (typeof r.media != "string" || matchMedia(r.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var c = Ho(r.href), u = t.querySelector(
          Hi(c)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = vl.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, ht(u);
          return;
        }
        u = t.ownerDocument || t, r = _p(r), (c = sn.get(c)) && hu(r, c), u = u.createElement("link"), ht(u);
        var h = u;
        h._p = new Promise(function(y, w) {
          h.onload = y, h.onerror = w;
        }), xt(u, "link", r), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = vl.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var yu = 0;
  function wb(e, t) {
    return e.stylesheets && e.count === 0 && bl(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var r = setTimeout(function() {
        if (e.stylesheets && bl(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && yu === 0 && (yu = 62500 * ob());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && bl(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > yu ? 50 : 800) + t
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
    e.stylesheets = null, e.unsuspend !== null && (e.count++, yl = /* @__PURE__ */ new Map(), t.forEach(Eb, e), yl = null, vl.call(e));
  }
  function Eb(e, t) {
    if (!(t.state.loading & 4)) {
      var a = yl.get(e);
      if (a) var r = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), yl.set(e, a);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < c.length; u++) {
          var h = c[u];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (a.set(h.dataset.precedence, h), r = h);
        }
        r && a.set(null, r);
      }
      c = t.instance, h = c.getAttribute("data-precedence"), u = a.get(h) || r, u === r && a.set(null, c), a.set(h, c), this.count++, r = vl.bind(this), c.addEventListener("load", r), c.addEventListener("error", r), u ? u.parentNode.insertBefore(c, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Bi = {
    $$typeof: R,
    Provider: null,
    Consumer: null,
    _currentValue: G,
    _currentValue2: G,
    _threadCount: 0
  };
  function Tb(e, t, a, r, c, u, h, y, w) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = _s(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _s(0), this.hiddenUpdates = _s(null), this.identifierPrefix = r, this.onUncaughtError = c, this.onCaughtError = u, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = w, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function yp(e, t, a, r, c, u, h, y, w, D, K, P) {
    return e = new Tb(
      e,
      t,
      a,
      h,
      w,
      D,
      K,
      P,
      y
    ), t = 1, u === !0 && (t |= 24), u = qt(3, null, null, t), e.current = u, u.stateNode = e, t = Ws(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: r,
      isDehydrated: a,
      cache: t
    }, nc(u), e;
  }
  function bp(e) {
    return e ? (e = ho, e) : ho;
  }
  function kp(e, t, a, r, c, u) {
    c = bp(c), r.context === null ? r.context = c : r.pendingContext = c, r = la(t), r.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (r.callback = u), a = sa(e, r, t), a !== null && (Zt(a, e, t), yi(a, e, t));
  }
  function Sp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function bu(e, t) {
    Sp(e, t), (e = e.alternate) && Sp(e, t);
  }
  function xp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ha(e, 67108864);
      t !== null && Zt(t, e, 67108864), bu(e, 67108864);
    }
  }
  function wp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = It();
      t = ps(t);
      var a = Ha(e, t);
      a !== null && Zt(a, e, t), bu(e, t);
    }
  }
  var kl = !0;
  function zb(e, t, a, r) {
    var c = E.T;
    E.T = null;
    var u = X.p;
    try {
      X.p = 2, ku(e, t, a, r);
    } finally {
      X.p = u, E.T = c;
    }
  }
  function Nb(e, t, a, r) {
    var c = E.T;
    E.T = null;
    var u = X.p;
    try {
      X.p = 8, ku(e, t, a, r);
    } finally {
      X.p = u, E.T = c;
    }
  }
  function ku(e, t, a, r) {
    if (kl) {
      var c = Su(r);
      if (c === null)
        lu(
          e,
          t,
          r,
          Sl,
          a
        ), Tp(e, r);
      else if (Cb(
        c,
        e,
        t,
        a,
        r
      ))
        r.stopPropagation();
      else if (Tp(e, r), t & 4 && -1 < Ab.indexOf(e)) {
        for (; c !== null; ) {
          var u = io(c);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var h = ja(u.pendingLanes);
                  if (h !== 0) {
                    var y = u;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; h; ) {
                      var w = 1 << 31 - Gt(h);
                      y.entanglements[1] |= w, h &= ~w;
                    }
                    zn(u), (Ze & 6) === 0 && (ol = Nt() + 500, Di(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = Ha(u, 2), y !== null && Zt(y, u, 2), rl(), bu(u, 2);
            }
          if (u = Su(r), u === null && lu(
            e,
            t,
            r,
            Sl,
            a
          ), u === c) break;
          c = u;
        }
        c !== null && r.stopPropagation();
      } else
        lu(
          e,
          t,
          r,
          null,
          a
        );
    }
  }
  function Su(e) {
    return e = ws(e), xu(e);
  }
  var Sl = null;
  function xu(e) {
    if (Sl = null, e = oo(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = f(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Sl = e, null;
  }
  function Ep(e) {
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
          case ur:
            return 2;
          case Jo:
            return 8;
          case Ra:
          case Qt:
            return 32;
          case Rt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wu = !1, ya = null, ba = null, ka = null, Gi = /* @__PURE__ */ new Map(), Ki = /* @__PURE__ */ new Map(), Sa = [], Ab = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Tp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ya = null;
        break;
      case "dragenter":
      case "dragleave":
        ba = null;
        break;
      case "mouseover":
      case "mouseout":
        ka = null;
        break;
      case "pointerover":
      case "pointerout":
        Gi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ki.delete(t.pointerId);
    }
  }
  function qi(e, t, a, r, c, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: r,
      nativeEvent: u,
      targetContainers: [c]
    }, t !== null && (t = io(t), t !== null && xp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function Cb(e, t, a, r, c) {
    switch (t) {
      case "focusin":
        return ya = qi(
          ya,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "dragenter":
        return ba = qi(
          ba,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "mouseover":
        return ka = qi(
          ka,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "pointerover":
        var u = c.pointerId;
        return Gi.set(
          u,
          qi(
            Gi.get(u) || null,
            e,
            t,
            a,
            r,
            c
          )
        ), !0;
      case "gotpointercapture":
        return u = c.pointerId, Ki.set(
          u,
          qi(
            Ki.get(u) || null,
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
  function zp(e) {
    var t = oo(e.target);
    if (t !== null) {
      var a = d(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Zd(e.priority, function() {
              wp(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = f(a), t !== null) {
            e.blockedOn = t, Zd(e.priority, function() {
              wp(a);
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
  function xl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Su(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var r = new a.constructor(
          a.type,
          a
        );
        xs = r, a.target.dispatchEvent(r), xs = null;
      } else
        return t = io(a), t !== null && xp(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Np(e, t, a) {
    xl(e) && a.delete(t);
  }
  function Mb() {
    wu = !1, ya !== null && xl(ya) && (ya = null), ba !== null && xl(ba) && (ba = null), ka !== null && xl(ka) && (ka = null), Gi.forEach(Np), Ki.forEach(Np);
  }
  function wl(e, t) {
    e.blockedOn === t && (e.blockedOn = null, wu || (wu = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      Mb
    )));
  }
  var El = null;
  function Ap(e) {
    El !== e && (El = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        El === e && (El = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], r = e[t + 1], c = e[t + 2];
          if (typeof r != "function") {
            if (xu(r || a) === null)
              continue;
            break;
          }
          var u = io(a);
          u !== null && (e.splice(t, 3), t -= 3, Sc(
            u,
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
  function Bo(e) {
    function t(w) {
      return wl(w, e);
    }
    ya !== null && wl(ya, e), ba !== null && wl(ba, e), ka !== null && wl(ka, e), Gi.forEach(t), Ki.forEach(t);
    for (var a = 0; a < Sa.length; a++) {
      var r = Sa[a];
      r.blockedOn === e && (r.blockedOn = null);
    }
    for (; 0 < Sa.length && (a = Sa[0], a.blockedOn === null); )
      zp(a), a.blockedOn === null && Sa.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (r = 0; r < a.length; r += 3) {
        var c = a[r], u = a[r + 1], h = c[jt] || null;
        if (typeof u == "function")
          h || Ap(a);
        else if (h) {
          var y = null;
          if (u && u.hasAttribute("formAction")) {
            if (c = u, h = u[jt] || null)
              y = h.formAction;
            else if (xu(c) !== null) continue;
          } else y = h.action;
          typeof y == "function" ? a[r + 1] = y : (a.splice(r, 3), r -= 3), Ap(a);
        }
      }
  }
  function Cp() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function Eu(e) {
    this._internalRoot = e;
  }
  Tl.prototype.render = Eu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    var a = t.current, r = It();
    kp(a, r, e, t, null, null);
  }, Tl.prototype.unmount = Eu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      kp(e.current, 2, null, e, null, null), rl(), t[ao] = null;
    }
  };
  function Tl(e) {
    this._internalRoot = e;
  }
  Tl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Hd();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Sa.length && t !== 0 && t < Sa[a].priority; a++) ;
      Sa.splice(a, 0, e), a === 0 && zp(e);
    }
  };
  var Mp = o.version;
  if (Mp !== "19.2.3")
    throw Error(
      l(
        527,
        Mp,
        "19.2.3"
      )
    );
  X.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = g(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ob = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: E,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zl.isDisabled && zl.supportsFiber)
      try {
        gn = zl.inject(
          Ob
        ), At = zl;
      } catch {
      }
  }
  return Xi.createRoot = function(e, t) {
    if (!s(e)) throw Error(l(299));
    var a = !1, r = "", c = Yf, u = Hf, h = Zf;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = yp(
      e,
      1,
      !1,
      null,
      null,
      a,
      r,
      null,
      c,
      u,
      h,
      Cp
    ), e[ao] = t.current, ru(e), new Eu(t);
  }, Xi.hydrateRoot = function(e, t, a) {
    if (!s(e)) throw Error(l(299));
    var r = !1, c = "", u = Yf, h = Hf, y = Zf, w = null;
    return a != null && (a.unstable_strictMode === !0 && (r = !0), a.identifierPrefix !== void 0 && (c = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (h = a.onCaughtError), a.onRecoverableError !== void 0 && (y = a.onRecoverableError), a.formState !== void 0 && (w = a.formState)), t = yp(
      e,
      1,
      !0,
      t,
      a ?? null,
      r,
      c,
      w,
      u,
      h,
      y,
      Cp
    ), t.context = bp(null), a = t.current, r = It(), r = ps(r), c = la(r), c.callback = null, sa(a, c, r), a = r, t.current.lanes = a, ti(t, a), zn(t), e[ao] = t.current, ru(e), new Tl(t);
  }, Xi.version = "19.2.3", Xi;
}
var Bp;
function Gb() {
  if (Bp) return Nu.exports;
  Bp = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Nu.exports = Bb(), Nu.exports;
}
var Kb = Gb();
const qb = /* @__PURE__ */ Vg(Kb);
const Xg = (...n) => n.filter((o, i, l) => !!o && o.trim() !== "" && l.indexOf(o) === i).join(" ").trim();
const Vb = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Xb = (n) => n.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (o, i, l) => l ? l.toUpperCase() : i.toLowerCase()
);
const Gp = (n) => {
  const o = Xb(n);
  return o.charAt(0).toUpperCase() + o.slice(1);
};
var $b = {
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
const Pb = (n) => {
  for (const o in n)
    if (o.startsWith("aria-") || o === "role" || o === "title")
      return !0;
  return !1;
};
const Ib = N.forwardRef(
  ({
    color: n = "currentColor",
    size: o = 24,
    strokeWidth: i = 2,
    absoluteStrokeWidth: l,
    className: s = "",
    children: d,
    iconNode: m,
    ...f
  }, p) => N.createElement(
    "svg",
    {
      ref: p,
      ...$b,
      width: o,
      height: o,
      stroke: n,
      strokeWidth: l ? Number(i) * 24 / Number(o) : i,
      className: Xg("lucide", s),
      ...!d && !Pb(f) && { "aria-hidden": "true" },
      ...f
    },
    [
      ...m.map(([g, v]) => N.createElement(g, v)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
const he = (n, o) => {
  const i = N.forwardRef(
    ({ className: l, ...s }, d) => N.createElement(Ib, {
      ref: d,
      iconNode: o,
      className: Xg(
        `lucide-${Vb(Gp(n))}`,
        `lucide-${n}`,
        l
      ),
      ...s
    })
  );
  return i.displayName = Gp(n), i;
};
const Fb = [
  [
    "path",
    {
      d: "M11 9a1 1 0 0 0 1-1V5.061a1 1 0 0 1 1.811-.75l6.836 6.836a1.207 1.207 0 0 1 0 1.707l-6.836 6.835a1 1 0 0 1-1.811-.75V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
      key: "67vhrh"
    }
  ],
  ["path", { d: "M4 9v6", key: "bns7oa" }]
], Qb = he("arrow-big-right-dash", Fb);
const Wb = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], Jb = he("arrow-left", Wb);
const e0 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
], t0 = he("arrow-right", e0);
const n0 = [
  ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
  ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935", key: "lre1cr" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936", key: "13q5k0" }]
];
he("battery-charging", n0);
const a0 = [
  ["path", { d: "M10 10v4", key: "1mb2ec" }],
  ["path", { d: "M14 10v4", key: "1nt88p" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 10v4", key: "1n77qd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], o0 = he("battery-full", a0);
const i0 = [
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 14v-4", key: "14a6bd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], r0 = he("battery-low", i0);
const l0 = [
  ["path", { d: "M10 14v-4", key: "suye4c" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 14v-4", key: "14a6bd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], s0 = he("battery-medium", l0);
const c0 = [
  ["path", { d: "M 22 14 L 22 10", key: "nqc4tb" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], u0 = he("battery", c0);
const d0 = [
  [
    "path",
    {
      d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
      key: "oz39mx"
    }
  ]
];
he("bookmark", d0);
const m0 = [
  ["path", { d: "M12 18V5", key: "adv99a" }],
  ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
  ["path", { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" }],
  ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }],
  ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }],
  ["path", { d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517", key: "1gq6am" }],
  ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }],
  ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }]
], f0 = he("brain", m0);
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
], ad = he("brush-cleaning", _0);
const p0 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Xu = he("check", p0);
const g0 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], od = he("chevron-down", g0);
const h0 = [
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
], v0 = he("clock", h0);
const y0 = [
  ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
  ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
], b0 = he("corner-down-right", y0);
const k0 = [
  ["path", { d: "M2 8h20", key: "d11cs7" }],
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "M6 16h12", key: "u522kt" }]
], S0 = he("dock", k0);
const x0 = [
  [
    "path",
    {
      d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
      key: "c7niix"
    }
  ]
], ts = he("droplet", x0);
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
], E0 = he("droplets", w0);
const T0 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], z0 = he("ellipsis", T0);
const N0 = [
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
], A0 = he("footprints", N0);
const C0 = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], M0 = he("gauge", C0);
const O0 = [
  [
    "path",
    {
      d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3",
      key: "11za1p"
    }
  ],
  ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
], R0 = he("grid-2x2-check", O0);
const j0 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], D0 = he("history", j0);
const L0 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], U0 = he("info", L0);
const Y0 = [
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
], H0 = he("layers", Y0);
const Z0 = [
  ["path", { d: "M11 5h10", key: "1cz7ny" }],
  ["path", { d: "M11 12h10", key: "1438ji" }],
  ["path", { d: "M11 19h10", key: "11t30w" }],
  ["path", { d: "M4 4h1v5", key: "10yrso" }],
  ["path", { d: "M4 9h2", key: "r1h2o0" }],
  ["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02", key: "xtkcd5" }]
], B0 = he("list-ordered", Z0);
const G0 = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
], K0 = he("list", G0);
const q0 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], $u = he("loader-circle", q0);
const V0 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
], X0 = he("lock-open", V0);
const $0 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], P0 = he("lock", $0);
const I0 = [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
], Wi = he("map", I0);
const F0 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], Q0 = he("maximize-2", F0);
const W0 = [["path", { d: "M5 12h14", key: "1ays0h" }]], J0 = he("minus", W0);
const e1 = [
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  [
    "path",
    {
      d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
      key: "2d38gg"
    }
  ],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], t1 = he("octagon-x", e1);
const n1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "m15 8-3 3-3-3", key: "1oxy1z" }]
], a1 = he("panel-bottom-close", n1);
const o1 = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
], i1 = he("pause", o1);
const r1 = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
], l1 = he("play", r1);
const s1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], $g = he("plus", s1);
const c1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], u1 = he("refresh-cw", c1);
const d1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], m1 = he("rotate-ccw", d1);
const f1 = [
  ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
  ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", key: "1d8sl" }],
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
], _1 = he("route", f1);
const p1 = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
], Pg = he("scan", p1);
const g1 = [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
], h1 = he("settings-2", g1);
const v1 = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], y1 = he("settings", v1);
const b1 = [
  [
    "path",
    {
      d: "M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44",
      key: "1cn552"
    }
  ]
], k1 = he("shell", b1);
const S1 = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
], x1 = he("sliders-horizontal", S1);
const w1 = [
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
], E1 = he("sparkles", w1);
const T1 = [
  [
    "path",
    {
      d: "M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
      key: "1ystz2"
    }
  ],
  ["path", { d: "M3 4v16", key: "1ph11n" }]
], z1 = he("step-forward", T1);
const N1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
], A1 = he("sun", N1);
const C1 = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
], M1 = he("timer", C1);
const O1 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], Ig = he("trash-2", O1);
const R1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
], j1 = he("volume-2", R1);
const D1 = [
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
], L1 = he("waves-arrow-down", D1);
const U1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Xo = he("x", U1);
const Y1 = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], H1 = he("zap", Y1), je = {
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
}, Pu = {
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
}, bn = {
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
}, Z1 = {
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
}, B1 = {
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
function be(n, o, i, l) {
  return {
    key: Pu[n].key,
    platform: "switch",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function Ot(n, o, i, l) {
  return {
    key: bn[n].key,
    platform: "select",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function Fg(n, o, i, l) {
  return {
    key: Bl[n].key,
    platform: "number",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function dn(n, o, i, l) {
  return {
    key: Z1[n].key,
    platform: "button",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function Xl(n, o, i, l) {
  return {
    key: B1[n].key,
    platform: "time",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function fn(n, o, i, l, s) {
  return {
    key: o,
    platform: n,
    labelKey: i,
    descriptionKey: l,
    ...s
  };
}
const id = {
  key: "quick_settings",
  titleKey: "settings.quick_settings.title",
  order: 1,
  entities: [
    be("CHILD_LOCK", "settings.quick_settings.child_lock", "settings.quick_settings.child_lock_desc"),
    fn(
      "switch",
      "button_backlight",
      "settings.quick_settings.button_backlight",
      "settings.quick_settings.button_backlight_desc"
    ),
    be("RESUME_CLEANING", "settings.quick_settings.resume_cleaning", "settings.quick_settings.resume_cleaning_desc"),
    fn("switch", "dnd_enabled", "settings.quick_settings.dnd", "settings.quick_settings.dnd_desc"),
    be("DND", "settings.quick_settings.dnd", "settings.quick_settings.dnd_desc"),
    Xl("DND_START", "settings.quick_settings.dnd_start", void 0, { parentKey: "dnd" }),
    Xl("DND_END", "settings.quick_settings.dnd_end", void 0, { parentKey: "dnd" }),
    be(
      "DND_DISABLE_RESUME_CLEANING",
      "settings.quick_settings.dnd_disable_resume",
      "settings.quick_settings.dnd_disable_resume_desc",
      { parentKey: "dnd" }
    ),
    be(
      "DND_DISABLE_AUTO_EMPTY",
      "settings.quick_settings.dnd_disable_auto_empty",
      "settings.quick_settings.dnd_disable_auto_empty_desc",
      { parentKey: "dnd" }
    ),
    be(
      "DND_REDUCE_VOLUME",
      "settings.quick_settings.dnd_reduce_volume",
      "settings.quick_settings.dnd_reduce_volume_desc",
      { parentKey: "dnd" }
    )
  ]
}, rd = {
  key: "quick_actions",
  titleKey: "settings.station_controls.title",
  order: 2,
  entities: [
    fn(
      "button",
      "empty_dust_bin",
      "settings.station_controls.start_auto_empty",
      "settings.station_controls.start_auto_empty_desc"
    ),
    fn(
      "button",
      "wash_mop",
      "settings.station_controls.self_clean",
      "settings.station_controls.self_clean_desc"
    ),
    fn(
      "button",
      "dry_mop",
      "settings.station_controls.manual_drying",
      "settings.station_controls.manual_drying_desc"
    ),
    dn("SELF_CLEAN", "settings.station_controls.self_clean", "settings.station_controls.self_clean_desc"),
    dn("MANUAL_DRYING", "settings.station_controls.manual_drying", "settings.station_controls.manual_drying_desc"),
    dn(
      "WATER_TANK_DRAINING",
      "settings.station_controls.water_tank_draining",
      "settings.station_controls.water_tank_draining_desc"
    ),
    dn(
      "BASE_STATION_CLEANING",
      "settings.station_controls.base_station_cleaning",
      "settings.station_controls.base_station_cleaning_desc"
    ),
    dn(
      "EMPTY_WATER_TANK",
      "settings.station_controls.empty_water_tank",
      "settings.station_controls.empty_water_tank_desc"
    ),
    dn(
      "START_AUTO_EMPTY",
      "settings.station_controls.start_auto_empty",
      "settings.station_controls.start_auto_empty_desc"
    ),
    dn(
      "START_RECLEANING",
      "settings.station_controls.start_recleaning",
      "settings.station_controls.start_recleaning_desc"
    ),
    dn("CLEAR_WARNING", "settings.station_controls.clear_warning", "settings.station_controls.clear_warning_desc")
  ]
}, ld = {
  key: "carpet_settings",
  titleKey: "settings.carpet.title",
  order: 3,
  entities: [
    be("CARPET_RECOGNITION", "settings.carpet.carpet_recognition", "settings.carpet.carpet_recognition_desc"),
    be("CARPET_AVOIDANCE", "settings.carpet.carpet_avoidance", "settings.carpet.carpet_avoidance_desc"),
    fn("select", "carpet_mode", "settings.carpet.cleaning_mode", "settings.carpet.cleaning_mode_desc"),
    Ot("CARPET_CLEANING", "settings.carpet.cleaning_mode", "settings.carpet.cleaning_mode_desc"),
    be("CLEAN_CARPETS_FIRST", "settings.carpet.clean_carpets_first", "settings.carpet.clean_carpets_first_desc"),
    fn("switch", "auto_boost", "settings.carpet.carpet_boost", "settings.carpet.carpet_boost_desc"),
    be("CARPET_BOOST", "settings.carpet.carpet_boost", "settings.carpet.carpet_boost_desc"),
    be("INTENSIVE_CARPET_CLEANING", "settings.carpet.intensive_cleaning", "settings.carpet.intensive_cleaning_desc"),
    be("SIDE_BRUSH_CARPET_ROTATE", "settings.carpet.side_brush_rotate", "settings.carpet.side_brush_rotate_desc"),
    Ot("CARPET_SENSITIVITY", "settings.carpet.sensitivity", "settings.carpet.sensitivity_desc")
  ]
}, sd = {
  key: "floor_settings",
  titleKey: "settings.floor.title",
  order: 4,
  entities: [
    be("OBSTACLE_AVOIDANCE", "settings.floor.obstacle_avoidance", "settings.floor.obstacle_avoidance_desc"),
    fn(
      "switch",
      "collision_protection",
      "settings.floor.collision_avoidance",
      "settings.floor.collision_avoidance_desc"
    ),
    be("COLLISION_AVOIDANCE", "settings.floor.collision_avoidance", "settings.floor.collision_avoidance_desc"),
    be("AUTO_MOUNT_MOP", "settings.floor.auto_mount_mop", "settings.floor.auto_mount_mop_desc"),
    be("TIGHT_MOPPING", "settings.floor.tight_mopping", "settings.floor.tight_mopping_desc"),
    be("STAIN_AVOIDANCE", "settings.floor.stain_avoidance", "settings.floor.stain_avoidance_desc"),
    be(
      "FLOOR_DIRECTION_CLEANING",
      "settings.floor.floor_direction_cleaning",
      "settings.floor.floor_direction_cleaning_desc"
    ),
    be("LARGE_PARTICLES_BOOST", "settings.floor.large_particles_boost", "settings.floor.large_particles_boost_desc"),
    be("PET_FOCUSED_CLEANING", "settings.floor.pet_focused_cleaning", "settings.floor.pet_focused_cleaning_desc"),
    Ot("AUTO_RECLEANING", "settings.floor.auto_recleaning", "settings.floor.auto_recleaning_desc"),
    Ot(
      "LOW_LYING_AREA_FREQUENCY",
      "settings.floor.low_lying_area_frequency",
      "settings.floor.low_lying_area_frequency_desc"
    )
  ]
}, cd = {
  key: "edge_corner",
  titleKey: "settings.edge_corner.title",
  order: 5,
  entities: [
    be("SIDE_REACH", "settings.edge_corner.side_reach", "settings.edge_corner.side_reach_desc"),
    be("MOP_EXTEND", "settings.edge_corner.mop_extend", "settings.edge_corner.mop_extend_desc"),
    be("GAP_CLEANING_EXTENSION", "settings.edge_corner.gap_cleaning", "settings.edge_corner.gap_cleaning_desc", {
      parentKey: "mop_extend"
    }),
    be("MOPPING_UNDER_FURNITURES", "settings.edge_corner.mopping_under", "settings.edge_corner.mopping_under_desc", {
      parentKey: "mop_extend"
    }),
    Ot("MOP_EXTEND_FREQUENCY", "settings.edge_corner.extend_frequency", "settings.edge_corner.extend_frequency_desc")
  ]
}, ud = {
  key: "volume",
  titleKey: "settings.volume.title",
  order: 6,
  entities: [
    fn("number", "volume_level", "settings.volume.volume", void 0, {
      renderHint: "volume",
      min: 0,
      max: 100
    }),
    Fg("VOLUME", "settings.volume.volume", void 0, { renderHint: "volume", min: 0, max: 100 }),
    fn("button", "locate", "settings.volume.test_sound", "settings.volume.test_sound_desc"),
    be("VOICE_ASSISTANT", "settings.volume.voice_assistant", "settings.volume.voice_assistant_desc"),
    Ot("VOICE_ASSISTANT_LANGUAGE", "settings.volume.voice_language", "settings.volume.voice_language_desc", {
      parentKey: "voice_assistant"
    }),
    be(
      "STREAMING_VOICE_PROMPT",
      "settings.volume.streaming_voice_prompt",
      "settings.volume.streaming_voice_prompt_desc"
    )
  ]
}, dd = {
  key: "dock_settings",
  titleKey: "settings.dock.title",
  order: 7,
  entities: [
    be("SELF_CLEAN", "settings.dock.self_clean", "settings.dock.self_clean_desc"),
    be("AUTO_DUST_COLLECTING", "settings.dock.auto_dust_collecting", "settings.dock.auto_dust_collecting_desc"),
    Ot("AUTO_EMPTY_MODE", "settings.dock.auto_empty_mode", "settings.dock.auto_empty_mode_desc"),
    Ot("AUTO_EMPTY_FREQUENCY", "settings.dock.auto_empty_frequency", "settings.dock.auto_empty_frequency_desc"),
    be("AUTO_ADD_DETERGENT", "settings.dock.auto_detergent", "settings.dock.auto_detergent_desc"),
    be(
      "MOP_WASHING_WITH_DETERGENT",
      "settings.dock.mop_washing_with_detergent",
      "settings.dock.mop_washing_with_detergent_desc"
    ),
    be("MOPPING_WITH_DETERGENT", "settings.dock.mopping_with_detergent", "settings.dock.mopping_with_detergent_desc"),
    be("WATER_ELECTROLYSIS", "settings.dock.water_electrolysis", "settings.dock.water_electrolysis_desc"),
    be("AUTO_WATER_REFILLING", "settings.dock.auto_water_refilling", "settings.dock.auto_water_refilling_desc"),
    be("SMART_MOP_WASHING", "settings.dock.smart_washing", "settings.dock.smart_washing_desc"),
    Ot("MOP_WASH_LEVEL", "settings.dock.mop_wash_level", "settings.dock.mop_wash_level_desc"),
    Ot("WASHING_MODE", "settings.dock.washing_mode", "settings.dock.washing_mode_desc"),
    Ot("WATER_TEMPERATURE", "settings.dock.water_temperature", "settings.dock.water_temperature_desc"),
    be("AUTO_DRYING", "settings.dock.auto_drying", "settings.dock.auto_drying_desc"),
    Ot("DRYING_TIME", "settings.dock.drying_time", "settings.dock.drying_time_desc", { useSegmentedControl: !0 }),
    Ot("AUTO_REWASHING", "settings.dock.auto_rewashing", "settings.dock.auto_rewashing_desc"),
    be("OFF_PEAK_CHARGING", "settings.dock.off_peak_charging", "settings.dock.off_peak_charging_desc"),
    Xl("OFF_PEAK_CHARGING_START", "settings.dock.off_peak_charging_start", void 0, {
      parentKey: "off_peak_charging"
    }),
    Xl("OFF_PEAK_CHARGING_END", "settings.dock.off_peak_charging_end", void 0, {
      parentKey: "off_peak_charging"
    }),
    dn("BASE_STATION_CLEANING", "settings.dock.station_cleaning", "settings.dock.station_cleaning_desc"),
    dn("BASE_STATION_SELF_REPAIR", "settings.dock.self_repair", "settings.dock.self_repair_desc"),
    Ot("SCRAPER_FREQUENCY", "settings.dock.scraper_frequency", "settings.dock.scraper_frequency_desc")
  ]
}, md = {
  key: "ai_detection",
  titleKey: "settings.ai_detection.title",
  order: 8,
  entities: [
    be(
      "INTELLIGENT_RECOGNITION",
      "settings.ai_detection.intelligent_recognition",
      "settings.ai_detection.intelligent_recognition_desc"
    ),
    be(
      "AI_OBSTACLE_DETECTION",
      "settings.ai_detection.ai_obstacle_detection",
      "settings.ai_detection.ai_obstacle_detection_desc"
    ),
    be(
      "FUZZY_OBSTACLE_DETECTION",
      "settings.ai_detection.fuzzy_obstacle_detection",
      "settings.ai_detection.fuzzy_obstacle_detection_desc"
    ),
    be(
      "AI_OBSTACLE_IMAGE_UPLOAD",
      "settings.ai_detection.ai_obstacle_image_upload",
      "settings.ai_detection.ai_obstacle_image_upload_desc"
    ),
    be(
      "AI_OBSTACLE_PICTURE",
      "settings.ai_detection.ai_obstacle_picture",
      "settings.ai_detection.ai_obstacle_picture_desc"
    ),
    be("AI_PET_DETECTION", "settings.ai_detection.ai_pet_detection", "settings.ai_detection.ai_pet_detection_desc"),
    be("AI_PET_AVOIDANCE", "settings.ai_detection.ai_pet_avoidance", "settings.ai_detection.ai_pet_avoidance_desc"),
    be(
      "PET_FOCUSED_DETECTION",
      "settings.ai_detection.pet_focused_detection",
      "settings.ai_detection.pet_focused_detection_desc"
    ),
    be("PET_PICTURE", "settings.ai_detection.pet_picture", "settings.ai_detection.pet_picture_desc"),
    be(
      "AI_HUMAN_DETECTION",
      "settings.ai_detection.ai_human_detection",
      "settings.ai_detection.ai_human_detection_desc"
    ),
    be("HUMAN_FOLLOW", "settings.ai_detection.human_follow", "settings.ai_detection.human_follow_desc"),
    be(
      "AI_FURNITURE_DETECTION",
      "settings.ai_detection.ai_furniture_detection",
      "settings.ai_detection.ai_furniture_detection_desc"
    ),
    be(
      "AI_FLUID_DETECTION",
      "settings.ai_detection.ai_fluid_detection",
      "settings.ai_detection.ai_fluid_detection_desc"
    ),
    be("FILL_LIGHT", "settings.ai_detection.fill_light", "settings.ai_detection.fill_light_desc"),
    be(
      "CAMERA_LIGHT_BRIGHTNESS_AUTO",
      "settings.ai_detection.camera_light_auto",
      "settings.ai_detection.camera_light_auto_desc"
    ),
    Fg(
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
}, fd = {
  key: "map_settings",
  titleKey: "settings.map.title",
  order: 9,
  entities: [
    fn("button", "sync_map", "settings.map.sync_map", "settings.map.sync_map_desc"),
    fn("button", "refresh_rooms", "settings.map.refresh_rooms", "settings.map.refresh_rooms_desc"),
    be("MULTI_FLOOR_MAP", "settings.map.multi_floor", "settings.map.multi_floor_desc"),
    Ot("MAP_ROTATION", "settings.map.rotation", "settings.map.rotation_desc"),
    dn("START_MAPPING", "settings.map.start_mapping", void 0, { confirm: !0 }),
    dn("START_FAST_MAPPING", "settings.map.start_fast_mapping", void 0, { confirm: !0 })
  ]
}, G1 = [
  id,
  rd,
  ld,
  sd,
  cd,
  ud,
  dd,
  md,
  fd
].sort((n, o) => n.order - o.order), $l = {
  mopMode: { platform: "select", key: "mop_mode" },
  cleaningMode: { platform: "select", key: bn.CLEANING_MODE.key },
  cleangeniusMode: { platform: "select", key: bn.CLEANGENIUS_MODE.key },
  cleangenius: { platform: "select", key: bn.CLEANGENIUS.key },
  suctionLevel: { platform: "select", key: bn.SUCTION_LEVEL.key },
  waterLevel: { platform: "select", key: "water_level" },
  waterVolume: { platform: "select", key: bn.WATER_VOLUME.key },
  mopPadHumidity: { platform: "select", key: bn.MOP_PAD_HUMIDITY.key },
  cleaningRoute: { platform: "select", key: bn.CLEANING_ROUTE.key },
  maxSuctionPower: { platform: "switch", key: Pu.MAX_SUCTION_POWER.key },
  wetnessLevel: { platform: "number", key: Bl.WETNESS_LEVEL.key },
  selfCleanFrequency: { platform: "select", key: bn.SELF_CLEAN_FREQUENCY.key },
  selfCleanArea: { platform: "number", key: Bl.SELF_CLEAN_AREA.key },
  selfCleanTime: { platform: "number", key: Bl.SELF_CLEAN_TIME.key },
  stateSensor: { platform: "sensor", key: je.STATE.key },
  errorCodeSensor: { platform: "sensor", key: "error_code" },
  customizedCleaning: { platform: "switch", key: Pu.CUSTOMIZED_CLEANING.key },
  selectedMap: { platform: "select", key: bn.SELECTED_MAP.key }
}, K1 = [
  { platform: "button", key: "reset_filter" },
  { platform: "button", key: "reset_main_brush" },
  { platform: "button", key: "reset_side_brush" },
  { platform: "button", key: "reset_sensors" }
];
function q1() {
  const n = [
    ...G1.flatMap((i) => i.entities),
    ...Object.values($l),
    ...K1
  ], o = /* @__PURE__ */ new Set();
  for (const { platform: i, key: l } of n)
    i !== "attribute" && o.add(`${i}:${l}`);
  return o;
}
function ns({ level: n }) {
  const o = [
    { x: 5, y2: 15 },
    { x: 9.67, y2: 12 },
    { x: 14.33, y2: 9 },
    { x: 19, y2: 5.5 }
  ];
  return /* @__PURE__ */ _.jsx(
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
      children: o.map((i, l) => /* @__PURE__ */ _.jsx("line", { x1: i.x, y1: 19, x2: i.x, y2: i.y2, opacity: l < n ? 1 : 0.22 }, i.x))
    }
  );
}
function _d({ level: n }) {
  const o = [
    { cx: 4.6, cy: 14.5, scale: 0.3 },
    { cx: 11.3, cy: 13.5, scale: 0.37 },
    { cx: 18.8, cy: 12.4, scale: 0.44 }
  ];
  return /* @__PURE__ */ _.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: o.map((i, l) => {
    const s = l < n;
    return /* @__PURE__ */ _.jsx(
      "g",
      {
        transform: `translate(${i.cx}, ${i.cy}) scale(${i.scale}) translate(-12, -12)`,
        opacity: s ? 1 : 0.22,
        children: /* @__PURE__ */ _.jsx("path", { d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" })
      },
      i.cx
    );
  }) });
}
const V1 = /* @__PURE__ */ _.jsx(u0, {}), X1 = /* @__PURE__ */ _.jsx(r0, {}), $1 = /* @__PURE__ */ _.jsx(s0, {}), P1 = /* @__PURE__ */ _.jsx(o0, {}), I1 = /* @__PURE__ */ _.jsx(D0, {}), F1 = /* @__PURE__ */ _.jsx(Pg, {}), Q1 = /* @__PURE__ */ _.jsx(l1, {}), W1 = /* @__PURE__ */ _.jsx(i1, {}), J1 = /* @__PURE__ */ _.jsx(z1, {}), ek = /* @__PURE__ */ _.jsx(t1, {}), tk = /* @__PURE__ */ _.jsx(a1, {}), nk = /* @__PURE__ */ _.jsx(ad, {}), ak = /* @__PURE__ */ _.jsx(ts, {}), Iu = /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
  /* @__PURE__ */ _.jsx(ad, {}),
  /* @__PURE__ */ _.jsx($g, {}),
  /* @__PURE__ */ _.jsx(ts, {})
] }), ok = /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
  /* @__PURE__ */ _.jsx(ad, {}),
  /* @__PURE__ */ _.jsx(Qb, {}),
  /* @__PURE__ */ _.jsx(ts, {})
] }), ik = /* @__PURE__ */ _.jsx(ns, { level: 1 }), Kp = /* @__PURE__ */ _.jsx(ns, { level: 2 }), rk = /* @__PURE__ */ _.jsx(ns, { level: 3 }), lk = /* @__PURE__ */ _.jsx(ns, { level: 4 }), qp = /* @__PURE__ */ _.jsx(Pg, {}), sk = /* @__PURE__ */ _.jsx(M1, {}), ck = /* @__PURE__ */ _.jsx(R0, {}), uk = /* @__PURE__ */ _.jsx(H1, {}), Vp = /* @__PURE__ */ _.jsx(_1, {}), dk = /* @__PURE__ */ _.jsx(k1, {}), mk = /* @__PURE__ */ _.jsx(L1, {}), Qg = /* @__PURE__ */ _.jsx(x1, {}), fk = /* @__PURE__ */ _.jsx(ts, {}), _k = /* @__PURE__ */ _.jsx(_d, { level: 1 }), pk = /* @__PURE__ */ _.jsx(_d, { level: 2 }), gk = /* @__PURE__ */ _.jsx(_d, { level: 3 }), hk = {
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
}, Xp = {
  sweeping: "vacuuming",
  spot_cleaning: "vacuuming",
  mopping: "mopping",
  second_cleaning: "mopping",
  // Mopping phase of "mop after vac"
  sweeping_and_mopping: "vacuuming_and_mopping",
  extra_cleaning: "vacuuming",
  initial_deep_cleaning: "vacuuming_and_mopping",
  floor_maintaining: "mopping"
}, vk = {
  cleaning: "cleaning",
  docked: "idle",
  idle: "idle",
  paused: "paused",
  returning: "returning",
  error: "error"
}, yk = "idle", bk = /* @__PURE__ */ new Set(["cleaning", "paused", "returning"]);
function Wg(n, o) {
  return n === "cleaning" || n === "paused" || n === "returning" ? !0 : bk.has(o ?? "");
}
const kk = "none", Sk = {
  WETNESS: {
    MIN: 1,
    MAX: 32
  }
}, Nl = {
  SELECT: "select",
  SWITCH: "switch",
  NUMBER: "number",
  VACUUM: "vacuum"
}, $i = {
  SELECT_OPTION: "select_option",
  TURN_ON: "turn_on",
  TURN_OFF: "turn_off",
  SET_VALUE: "set_value",
  SET_FAN_SPEED: "set_fan_speed"
}, xk = {
  ALL: "all"
}, $p = "Customize", Gl = {
  MAP_LOCKED: "dreame-vacuum-map-locked",
  AREA_SELECTION_MODE: "dreame-vacuum-card:area_selection_mode",
  REPEAT_COUNT: "dreame-vacuum-card:repeat_count",
  CLEAN_IN_ORDER: "dreame-vacuum-card:clean_in_order"
};
function Kl(n, o) {
  return `${n}:${o}`;
}
const Pn = {
  MODE: xk.ALL,
  WETNESS_LEVEL: 20,
  MAX_SUCTION_POWER: !1,
  SELF_CLEAN_AREA: 20,
  SELF_CLEAN_AREA_MIN: 10,
  SELF_CLEAN_AREA_MAX: 35,
  SELF_CLEAN_TIME: 25,
  SELF_CLEAN_TIME_MIN: 10,
  SELF_CLEAN_TIME_MAX: 50
};
let Ou = !1;
const fe = {
  /** Enable or disable debug logging */
  setDebug: (n) => {
    Ou = n;
  },
  /** Check if debug logging is enabled */
  isDebugEnabled: () => Ou,
  /** Log debug message (only when debug is enabled) */
  debug: (n, ...o) => {
    Ou && console.debug(`[Dreame][${n}]`, ...o);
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
function wk() {
  const n = {
    enableDebug: () => {
      fe.setDebug(!0), fe.info("Debug logging enabled");
    },
    disableDebug: () => {
      fe.setDebug(!1), fe.info("Debug logging disabled");
    },
    isDebugEnabled: () => fe.isDebugEnabled()
  };
  window.dreameVacuum = n;
}
function Ek(n) {
  const o = N.useCallback(
    (m, f, p) => {
      fe.debug("HA", "Service call:", m, f, p), n.callService(m, f, p);
    },
    [n]
  ), i = N.useCallback(
    (m, f) => {
      fe.debug("HA", "Select:", m, "→", f);
      const p = {
        entity_id: m,
        option: f
      };
      o(Nl.SELECT, $i.SELECT_OPTION, p);
    },
    [o]
  ), l = N.useCallback(
    (m, f) => {
      fe.debug("HA", "Switch:", m, "→", f ? "ON" : "OFF");
      const p = f ? $i.TURN_ON : $i.TURN_OFF;
      o(Nl.SWITCH, p, { entity_id: m });
    },
    [o]
  ), s = N.useCallback(
    (m, f) => {
      fe.debug("HA", "Number:", m, "→", f);
      const p = {
        entity_id: m,
        value: f
      };
      o(Nl.NUMBER, $i.SET_VALUE, p);
    },
    [o]
  ), d = N.useCallback(
    (m, f) => {
      fe.debug("HA", "Vacuum Set fan speed:", m, "→", f), o(Nl.VACUUM, $i.SET_FAN_SPEED, {
        entity_id: m,
        fan_speed: f
      });
    },
    [o]
  );
  return {
    setSelectOption: i,
    setSwitch: l,
    setNumber: s,
    setFanSpeed: d,
    callService: o
  };
}
const Tk = /* @__PURE__ */ new Set(["switch", "select", "number", "button", "time"]), zk = /* @__PURE__ */ new Set(["saved_map", "wifi_map"]), Nk = /_room_(\d+)_/;
function pd(n, o) {
  return `${n}:${o}`;
}
function Jg(n, o, i) {
  return `${n}:${pd(o, i)}`;
}
function Ak(n, o, i) {
  const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), d = [];
  for (const m of n) {
    if (m.device_id !== o || m.disabled_by || !m.translation_key || zk.has(m.translation_key) || m.unique_id.includes("_shortcut_"))
      continue;
    const f = m.entity_id.split(".")[0];
    if (!f)
      continue;
    const p = m.unique_id.match(Nk);
    if (p) {
      s.set(Jg(Number(p[1]), f, m.translation_key), m.entity_id);
      continue;
    }
    const g = pd(f, m.translation_key);
    if (l.has(g)) {
      fe.warn("Duplicate companion entity ignored:", g, m.entity_id);
      continue;
    }
    l.set(g, m.entity_id);
    const v = m.entity_category ?? null;
    Tk.has(f) && (v === null || v === "config") && !i.has(g) && d.push({ entityId: m.entity_id, domain: f, translationKey: m.translation_key });
  }
  return { entities: l, rooms: s, extras: d };
}
const Ru = { entities: /* @__PURE__ */ new Map(), rooms: /* @__PURE__ */ new Map(), extras: [] };
function Ck(n, o) {
  const i = n?.attributes.friendly_name;
  return typeof i == "string" && i.length > 0 ? i : o.replaceAll("_", " ");
}
function Mk(n, o) {
  const [i, l] = N.useState(() => ({
    vacuumEntityId: o,
    status: "loading",
    index: Ru
  })), s = N.useRef(n), d = N.useRef(!1);
  N.useEffect(() => {
    s.current = n;
  }), N.useEffect(() => {
    let g = !0, v;
    d.current = !1;
    async function b() {
      const k = s.current;
      try {
        const S = await k.callWS({
          type: "config/entity_registry/get",
          entity_id: o
        });
        if (!S.device_id)
          throw new Error(`Vacuum ${o} is not attached to a device`);
        const T = await k.callWS({ type: "config/entity_registry/list" });
        if (!g) return;
        l({
          vacuumEntityId: o,
          status: "ready",
          index: Ak(T, S.device_id, q1())
        }), d.current = !1;
      } catch (S) {
        if (!g) return;
        d.current || (fe.error(
          "Entity discovery failed. Companion controls stay hidden until the entity registry can be read.",
          S
        ), d.current = !0), l({
          vacuumEntityId: o,
          status: "error",
          index: Ru
        });
      }
    }
    return b().then(async () => {
      const k = s.current.connection;
      !g || !k || (v = await k.subscribeEvents(() => {
        b();
      }, "entity_registry_updated"), g || v());
    }), () => {
      g = !1, v?.();
    };
  }, [o]);
  const m = i.vacuumEntityId === o, f = m ? i.status : "loading", p = m ? i.index : Ru;
  return N.useMemo(() => {
    const g = f === "ready";
    return {
      status: f,
      get: (v, b) => g ? p.entities.get(pd(v, b)) : void 0,
      getRoom: (v, b, k) => g ? p.rooms.get(Jg(v, b, k)) : void 0,
      extras: g ? p.extras.flatMap((v) => {
        const b = n.states[v.entityId];
        return b ? [{ ...v, friendlyName: Ck(b, v.translationKey) }] : [];
      }) : []
    };
  }, [n.states, p, f]);
}
const gd = N.createContext(null);
function Fo() {
  const n = N.useContext(gd);
  if (!n)
    throw new Error("useVacuumCardContext must be used within VacuumCardProvider");
  return n;
}
function pt() {
  return Fo().hass;
}
function _n() {
  return Fo().entity;
}
function as() {
  return Fo().config;
}
function hd() {
  return pt().config?.unit_system?.area ?? "m²";
}
function vd() {
  return Fo().isRtl;
}
function Qn() {
  return Fo().machineState;
}
function Ft() {
  return Fo().deviceEntities;
}
function yd() {
  const { get: n } = Ft();
  return N.useMemo(() => {
    const o = {};
    for (const [i, { platform: l, key: s }] of Object.entries($l))
      o[i] = n(l, s);
    return o;
  }, [n]);
}
function Ok(n) {
  return n === "no_go" || n === "no_mop" ? n : "zone";
}
function Rk(n) {
  try {
    return Ok(localStorage.getItem(n));
  } catch {
    return "zone";
  }
}
function jk(n, o) {
  try {
    localStorage.setItem(n, o);
  } catch {
  }
}
function Dk(n) {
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
function Lk(n, o) {
  try {
    localStorage.setItem(n, String(o));
  } catch {
  }
}
function Uk(n) {
  try {
    localStorage.removeItem(n);
  } catch {
  }
}
function Yk(n) {
  try {
    const o = localStorage.getItem(n);
    if (o === "false") return !1;
    if (o === "true") return !0;
  } catch {
  }
  return !0;
}
function Pp(n, o) {
  try {
    localStorage.setItem(n, String(o));
  } catch {
  }
}
function Hk({ vacuumEntityId: n, defaultMode: o = Pn.MODE }) {
  const i = Kl(Gl.AREA_SELECTION_MODE, n), l = Kl(Gl.REPEAT_COUNT, n), s = Kl(Gl.CLEAN_IN_ORDER, n), [d, m] = N.useState(o), [f, p] = N.useState(
    () => Rk(i)
  ), [g, v] = N.useState(/* @__PURE__ */ new Map()), [b, k] = N.useState([]), [S, T] = N.useState(!1), [C, O] = N.useState(!1), [A, H] = N.useState(!1), [R, U] = N.useState(() => Dk(l)), [B, Q] = N.useState(() => Yk(s)), q = N.useCallback((G) => {
    fe.debug("UI", "Mode changed:", G), m(G), v(/* @__PURE__ */ new Map()), k([]);
  }, []), ee = N.useCallback(
    (G) => {
      fe.debug("UI", "Area selection mode changed:", G), p(G), jk(i, G), k([]);
    },
    [i]
  ), ne = N.useCallback((G, le) => {
    v((ae) => {
      const x = new Map(ae);
      return ae.has(G) ? (fe.debug("UI", "Room deselected:", { roomId: G, roomName: le }), x.delete(G)) : (fe.debug("UI", "Room selected:", { roomId: G, roomName: le }), x.set(G, le)), x;
    });
  }, []), _e = N.useCallback((G) => {
    fe.debug("UI", "Cleaning mode modal:", G ? "opened" : "closed"), T(G);
  }, []), re = N.useCallback((G) => {
    fe.debug("UI", "Shortcuts modal:", G ? "opened" : "closed"), O(G);
  }, []), I = N.useCallback((G) => {
    fe.debug("UI", "Settings panel:", G ? "opened" : "closed"), H(G);
  }, []), W = N.useCallback((G) => {
    fe.debug("UI", "Zones changed:", G), k(G);
  }, []), oe = N.useCallback(() => {
    U((G) => {
      const le = G % 3 + 1;
      return Lk(l, le), fe.debug("UI", "Repeat count cycled to", le), le;
    });
  }, [l]), J = N.useCallback(() => {
    U(1), Uk(l), fe.debug("UI", "Repeat count reset to 1");
  }, [l]), E = N.useCallback(
    (G) => {
      Q(G), Pp(s, G), fe.debug("UI", "Clean in order set to", G);
    },
    [s]
  ), X = N.useCallback(() => {
    Q((G) => {
      const le = !G;
      return Pp(s, le), fe.debug("UI", "Clean in order toggled to", le), le;
    });
  }, [s]);
  return {
    selectedMode: d,
    areaSelectionMode: f,
    selectedRooms: g,
    selectedZones: b,
    modalOpened: S,
    shortcutsModalOpened: C,
    settingsPanelOpened: A,
    repeatCount: R,
    cleanInOrder: B,
    setSelectedMode: m,
    setSelectedRooms: v,
    setSelectedZones: W,
    setModalOpened: _e,
    setShortcutsModalOpened: re,
    setSettingsPanelOpened: I,
    setCleanInOrder: E,
    toggleCleanInOrder: X,
    handleModeChange: q,
    handleAreaSelectionModeChange: ee,
    handleRoomToggle: ne,
    cycleRepeatCount: oe,
    resetRepeatCount: J
  };
}
const Zk = {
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
    standard: "Standard",
    clean_genius: "CleanGenius",
    custom: "Custom"
  },
  // Shortcuts Modal
  shortcuts: {
    title: "Shortcuts",
    no_shortcuts: "No shortcuts available",
    create_hint: "Create shortcuts in the Botslab app to quickly start your favorite cleaning routines",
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
      button_backlight: "Button Backlight",
      button_backlight_desc: "Keep indicator lights illuminated on the robot",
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
      test_sound_desc: "Play a sound to find the robot",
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
      sync_map: "Sync Map",
      sync_map_desc: "Request the latest floor map from the robot",
      refresh_rooms: "Refresh Rooms",
      refresh_rooms_desc: "Reload room names and boundaries from the cloud",
      multi_floor: "Multi-Floor Map",
      multi_floor_desc: "Enable support for multiple floor maps",
      rotation: "Map Rotation",
      rotation_desc: "Rotate map orientation",
      mapping_actions: "Mapping Actions",
      start_mapping: "Start Mapping",
      start_fast_mapping: "Fast Mapping"
    }
  }
}, Bk = {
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
    standard: "Standart",
    clean_genius: "Standart",
    custom: "Standart"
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
      button_backlight: "Tuş Işığı",
      button_backlight_desc: "Robot üzerindeki durum ışıklarını açık tutar",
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
      test_sound_desc: "Robotu bulmak için ses çalar",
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
      sync_map: "Haritayı Eşitle",
      sync_map_desc: "Robottan en güncel kat haritasını ister",
      refresh_rooms: "Odaları Yenile",
      refresh_rooms_desc: "Oda adlarını ve sınırlarını yeniden yükler",
      multi_floor: "Çok Katlı Harita",
      multi_floor_desc: "Çoklu kat harita desteğini etkinleştir",
      rotation: "Harita Döndürme",
      rotation_desc: "Harita yönünü döndür",
      mapping_actions: "Haritalama İşlemleri",
      start_mapping: "Haritalamayı Başlat",
      start_fast_mapping: "Hızlı Haritalama"
    }
  }
}, ql = {
  en: Zk,
  tr: Bk
}, Ip = new Set(Object.keys(ql)), Gk = {
  en: "en",
  tr: "tr"
};
function Kk(n) {
  return n.trim().toLowerCase().replace(/_/g, "-");
}
function Fu(n) {
  if (!n) return "en";
  const o = Kk(n);
  if (Ip.has(o)) return o;
  const i = o.split("-")[0];
  return Ip.has(i) ? i : "en";
}
function qk(n, o) {
  return Fu(n && n !== "auto" ? n : o);
}
function Vk(n, o) {
  return !n || n === "auto" ? o?.trim() ? o : "en" : Gk[Fu(n)];
}
const os = "botslab_vacuum";
function Xk(n) {
  return `component.${os}.entity.sensor.state.state.${n}`;
}
function Fp(n) {
  return `component.${os}.entity.sensor.error_code.state.${n}`;
}
function $k(n, o) {
  return `component.${os}.entity.${n}.${o}.name`;
}
function eh(n) {
  return n ? n.charAt(0).toUpperCase() + n.slice(1).replace(/_/g, " ") : "";
}
function Pl(n, o) {
  const i = n[o];
  return typeof i == "string" && i.length > 0 ? i : null;
}
function Pk(n, o) {
  return Pl(n, Xk(o)) ?? eh(o);
}
function Ik(n, o, i) {
  if (o && o !== "0" && o !== "unknown") {
    const l = Pl(n, Fp(o));
    if (l) return l;
  }
  return typeof i == "string" && i.trim() && i !== "Normal" ? i.trim() : o && o !== "0" ? Pl(n, Fp(o)) ?? eh(o) : null;
}
function Fk({
  resources: n,
  platform: o,
  key: i,
  friendlyName: l,
  chromeLabel: s
}) {
  const d = o === "attribute" ? null : Pl(n, $k(o, i)), m = l?.trim() ? l : null;
  return d ?? m ?? s;
}
async function Qk(n, o) {
  return (await n({
    type: "frontend/get_translations",
    language: o,
    category: "entity",
    integration: [os]
  })).resources ?? {};
}
function Wk(n, o) {
  return o ? Object.entries(o).reduce((i, [l, s]) => i.replace(new RegExp(`{{${l}}}`, "g"), String(s)), n) : n;
}
function Qp(n, o) {
  return o.split(".").reduce((i, l) => {
    if (i && typeof i == "object" && l in i)
      return i[l];
  }, n);
}
function Jk(n = "en") {
  const o = ql[n] || ql.en, i = ql.en;
  return function(s, d) {
    let m = Qp(o, s);
    return typeof m != "string" && (m = Qp(i, s)), typeof m != "string" ? (fe.warn(`Translation key not found: ${s}`), s) : Wk(m, d);
  };
}
function eS(n, o) {
  return o === 0 ? n("actions.select_rooms") : n(o === 1 ? "actions.clean_rooms" : "actions.clean_rooms_plural", { count: String(o) });
}
const tS = [];
function th(n) {
  return tS.includes(n);
}
function Be(n) {
  const o = N.useContext(gd), i = n ?? o?.language ?? "en", l = N.useMemo(() => Jk(i), [i]);
  return {
    t: l,
    getRoomCountTranslation: (s) => eS(l, s)
  };
}
function nS(n, o, i, l) {
  if (![n, o, i, l].every((f) => Number.isFinite(f) && f > 0))
    return null;
  const s = Math.min(n / i, o / l), d = i * s, m = l * s;
  return { left: (n - d) / 2, top: (o - m) / 2, width: d, height: m };
}
const Wp = 5e4;
function bd(n, o, i, l) {
  if (!o)
    return { ok: !1, reason: "no_transform" };
  if (!o.commandSafe)
    return { ok: !1, reason: "estimated_transform" };
  if (!Number.isFinite(i) || !Number.isFinite(l) || i <= 0 || l <= 0)
    return { ok: !1, reason: "invalid_coordinates" };
  const s = Math.min(n.x1, n.x2) / 100 * i, d = Math.max(n.x1, n.x2) / 100 * i, m = Math.min(n.y1, n.y2) / 100 * l, f = Math.max(n.y1, n.y2) / 100 * l, p = [
    o.mapToVacuum({ x: s, y: m }),
    o.mapToVacuum({ x: d, y: m }),
    o.mapToVacuum({ x: d, y: f }),
    o.mapToVacuum({ x: s, y: f })
  ];
  if (p.some((C) => !Number.isFinite(C.x) || !Number.isFinite(C.y)))
    return { ok: !1, reason: "invalid_coordinates" };
  const g = Math.round(Math.min(...p.map((C) => C.x))), v = Math.round(Math.min(...p.map((C) => C.y))), b = Math.round(Math.max(...p.map((C) => C.x))), k = Math.round(Math.max(...p.map((C) => C.y))), S = b - g, T = k - v;
  return S <= 0 || T <= 0 || S > Wp || T > Wp ? { ok: !1, reason: "unsafe_zone" } : { ok: !0, zone: { x1: g, y1: v, x2: b, y2: k } };
}
function aS(n, o, i, l) {
  const s = [];
  for (const d of n) {
    const m = bd(d, o, i, l);
    if (!m.ok) return m;
    s.push([m.zone.x1, m.zone.y1, m.zone.x2, m.zone.y2]);
  }
  return { ok: !0, zones: s };
}
async function wa(n, o, i, l, s, d) {
  try {
    return await n.callService(o, i, l), !0;
  } catch (m) {
    return fe.error(`Service call failed: ${o}.${i}`, m), s && d && s(d), !1;
  }
}
function oS({
  hass: n,
  entityId: o,
  mapEntityId: i,
  mapTransform: l,
  onSuccess: s,
  onError: d
}) {
  const { t: m } = Be(), f = N.useCallback(async () => {
    fe.debug("Vacuum", "Start full clean", o), await wa(
      n,
      "vacuum",
      "start",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.starting_full_clean"));
  }, [n, o, s, d, m]), p = N.useCallback(async () => {
    fe.debug("Vacuum", "Resume", o), await wa(
      n,
      "vacuum",
      "start",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.resuming"));
  }, [n, o, s, d, m]), g = N.useCallback(async () => {
    fe.debug("Vacuum", "Pause", o), await wa(
      n,
      "vacuum",
      "pause",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.pausing_vacuum"));
  }, [n, o, s, d, m]), v = N.useCallback(
    async (O = "stop_and_dock") => {
      fe.debug("Vacuum", "Stop & Return to dock", { entityId: o }), await wa(
        n,
        "vacuum",
        "return_to_base",
        { entity_id: o },
        d,
        m("errors.service_call_failed")
      ) && s?.(m("toast.stopping_and_docking"));
    },
    [n, o, s, d, m]
  ), b = N.useCallback(async () => {
    fe.debug("Vacuum", "Return to dock", o), await wa(
      n,
      "vacuum",
      "return_to_base",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.vacuum_docking"));
  }, [n, o, s, d, m]), k = N.useCallback(
    async (O, A, H = 1, R, U = !0) => {
      fe.debug("Vacuum", "Clean segments", { entityId: o, segments: O, count: A, repeats: H, roomsConfig: R, cleanInOrder: U });
      const B = {
        entity_id: o,
        room_ids: O,
        repeat_times: H,
        auto_order: !U
      };
      R && Object.keys(R).length > 0 && (B.rooms_config = R), await wa(
        n,
        "botslab_vacuum",
        "clean_rooms",
        B,
        d,
        m("errors.service_call_failed")
      ) && s?.(m(A === 1 ? "toast.starting_room_clean" : "toast.starting_room_clean_plural", { count: String(A) }));
    },
    [n, o, s, d, m]
  ), S = N.useCallback(
    async (O, A, H, R = 1) => {
      fe.debug("Vacuum", "Clean zones - input:", {
        uiZones: O,
        imageWidth: A,
        imageHeight: H,
        mapEntityId: i,
        repeats: R,
        transformSource: l?.source
      });
      const U = aS(O, l, A, H);
      if (!U.ok) {
        fe.warn("Vacuum", "Zone conversion blocked", {
          reason: U.reason,
          mapEntityId: i,
          transformSource: l?.source
        }), d?.(m("errors.map_transform_unavailable"));
        return;
      }
      fe.debug("Vacuum", "Clean zones - converted:", U.zones), await wa(
        n,
        "botslab_vacuum",
        "clean_zone",
        {
          entity_id: o,
          zones: U.zones,
          repeat_times: R
        },
        d,
        m("errors.service_call_failed")
      ) && s?.(m("toast.starting_zone_clean"));
    },
    [n, o, i, l, s, d, m]
  ), T = N.useCallback(
    async (O, A, H, R) => {
      if (O.length === 0)
        return d?.(m("toast.select_zone_first")), !1;
      for (const U of O) {
        const B = bd(U, l, A, H);
        if (!B.ok)
          return d?.(m("errors.map_transform_unavailable")), !1;
        if (!await wa(
          n,
          "botslab_vacuum",
          "add_no_go_zone",
          {
            entity_id: o,
            zone_type: R,
            x1: B.zone.x1,
            y1: B.zone.y1,
            x2: B.zone.x2,
            y2: B.zone.y2
          },
          d,
          m("errors.service_call_failed")
        )) return !1;
      }
      return s?.(m(R === "mop" ? "toast.no_mop_zone_saved" : "toast.zone_saved")), !0;
    },
    [n, o, l, s, d, m]
  ), C = N.useCallback(
    async (O, A, H, R, U, B = 1, Q, q = !0) => {
      switch (fe.debug("Vacuum", "Handle clean", {
        mode: O,
        selectedRooms: Array.from(A.entries()),
        selectedZones: H,
        imageWidth: R,
        imageHeight: U,
        repeats: B,
        roomsConfig: Q,
        cleanInOrder: q
      }), O) {
        case "all":
          await f();
          break;
        case "room":
          A.size > 0 ? await k(
            Array.from(A.keys()),
            A.size,
            B,
            Q,
            q
          ) : (fe.debug("Vacuum", "No rooms selected"), s?.(m("toast.select_rooms_first")));
          break;
        case "zone":
          H.length > 0 && R && U ? await S(H, R, U, B) : H.length > 0 ? (fe.debug("Vacuum", "Zones selected but no image dimensions"), s?.(m("toast.cannot_determine_map"))) : (fe.debug("Vacuum", "No zone selected"), s?.(m("toast.select_zone_first")));
          break;
      }
    },
    [f, k, S, s, m]
  );
  return {
    handleStart: f,
    handleResume: p,
    handlePause: g,
    handleStop: v,
    handleDock: b,
    handleCleanSegments: k,
    handleCleanZone: S,
    handleSaveNoGoZone: T,
    handleClean: C
  };
}
function iS(n = 3e3) {
  const [o, i] = N.useState(null);
  N.useEffect(() => {
    if (o) {
      const d = setTimeout(() => i(null), n);
      return () => clearTimeout(d);
    }
  }, [o, n]);
  const l = N.useCallback((d) => {
    i(d);
  }, []), s = N.useCallback(() => {
    i(null);
  }, []);
  return {
    toast: o,
    showToast: l,
    hideToast: s
  };
}
const rS = /* @__PURE__ */ new Set(["unknown", "unavailable", "none"]);
function nh(n) {
  return rS.has(n.trim().toLowerCase());
}
function Nn(n) {
  return Array.isArray(n) ? n.filter((o) => typeof o == "string" && !nh(o)) : [];
}
function ah(n, o) {
  return n.length === o.length && n.every((i, l) => i === o[l]);
}
function oh(n) {
  const o = Nn(n.selectOptions);
  if (o.length > 0)
    return { options: o, clicksEnabled: !0, rememberedOptions: o };
  const i = n.rememberedOptions.length > 0 ? [...n.rememberedOptions] : Nn(n.attributeList);
  return { options: i, clicksEnabled: !1, rememberedOptions: i };
}
function lS(n) {
  const o = oh(n);
  if (n.cleaning || n.hasSuctionEntity === !1) {
    const i = Nn(n.fanSpeedList);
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
function or(n) {
  return n ? {
    value: nh(n.state) ? null : n.state,
    options: Nn(n.attributes.options)
  } : { value: null, options: [] };
}
function xn(n, o) {
  const i = o ? n.states[o] : void 0, l = !!i, s = i ? i.state !== "unavailable" : !1, d = l && !s;
  return {
    entity: i,
    exists: l,
    available: s,
    state: i?.state,
    isOn: i?.state === "on",
    disabled: !l || !s,
    unavailable: d,
    attributes: i?.attributes ?? {}
  };
}
function Tt(n) {
  return n.trim().toLowerCase().replace(/[\s-]+/g, "_");
}
function In(n) {
  return n.trim().split(/[_\s-]+/).filter(Boolean).map((o) => o.charAt(0).toUpperCase() + o.slice(1).toLowerCase()).join(" ");
}
const Jp = {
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
}, sS = {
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
function ih(n, o) {
  const i = Tt(n);
  return o && Jp[i] ? o(Jp[i]) : sS[i] ?? In(n);
}
const cS = {
  quiet: { key: "suction_levels.quiet", fallback: "Quiet" },
  silent: { key: "suction_levels.quiet", fallback: "Quiet" },
  standard: { key: "suction_levels.standard", fallback: "Standard" },
  medium: { key: "suction_levels.medium", fallback: "Medium" },
  powerful: { key: "suction_levels.powerful", fallback: "Powerful" },
  strong: { key: "suction_levels.strong", fallback: "Turbo" },
  turbo: { key: "suction_levels.turbo", fallback: "Max" },
  max: { key: "suction_levels.max", fallback: "Max" }
};
function rh(n, o) {
  const i = cS[Tt(n)];
  return i ? o ? o(i.key) : i.fallback : In(n);
}
function lh(n) {
  switch (Tt(n)) {
    case "sweeping":
    case "vacuum_only":
    case "vacuum":
      return nk;
    case "mopping":
    case "mop_only":
    case "mop":
      return ak;
    case "sweeping_and_mopping":
    case "vacuum_and_mop":
      return Iu;
    case "mopping_after_sweeping":
    case "mop_after_vacuum":
      return ok;
    case "customize":
      return Qg;
    default:
      return Iu;
  }
}
function sh(n) {
  switch (Tt(n)) {
    case "quiet":
    case "silent":
    case "gentle":
    case "low":
      return ik;
    case "standard":
    case "normal":
    case "auto":
      return Kp;
    case "medium":
    case "strong":
    case "powerful":
    case "high":
      return rk;
    case "turbo":
    case "max":
    case "max_plus":
      return lk;
    default:
      return Kp;
  }
}
function uS(n) {
  switch (Tt(n)) {
    case "quick":
      return uk;
    case "standard":
      return Vp;
    case "intensive":
      return dk;
    case "deep":
      return mk;
    default:
      return Vp;
  }
}
function dS(n) {
  switch (Tt(n)) {
    case "by_area":
      return qp;
    case "by_time":
      return sk;
    case "by_room":
      return ck;
    default:
      return qp;
  }
}
function ch(n) {
  switch (Tt(n)) {
    case "low":
    case "slightly_dry":
      return _k;
    case "medium":
    case "moist":
      return pk;
    case "high":
    case "wet":
      return gk;
    default:
      return fk;
  }
}
function mS(n, o) {
  const i = Tt(n);
  if (o)
    switch (i) {
      case "low":
        return o("custom_mode.water_low");
      case "medium":
        return o("custom_mode.water_medium");
      case "high":
        return o("custom_mode.water_high");
    }
  return In(n);
}
function fS(n) {
  return ch(n);
}
function _S(n, o) {
  const i = Tt(n);
  if (o)
    switch (i) {
      case "slightly_dry":
        return o("custom_mode.slightly_dry");
      case "moist":
        return o("custom_mode.moist");
      case "wet":
        return o("custom_mode.wet");
    }
  return In(n);
}
function $(n, o, i) {
  function l(f, p) {
    if (f._zod || Object.defineProperty(f, "_zod", {
      value: {
        def: p,
        constr: m,
        traits: /* @__PURE__ */ new Set()
      },
      enumerable: !1
    }), f._zod.traits.has(n))
      return;
    f._zod.traits.add(n), o(f, p);
    const g = m.prototype, v = Object.keys(g);
    for (let b = 0; b < v.length; b++) {
      const k = v[b];
      k in f || (f[k] = g[k].bind(f));
    }
  }
  const s = i?.Parent ?? Object;
  class d extends s {
  }
  Object.defineProperty(d, "name", { value: n });
  function m(f) {
    var p;
    const g = i?.Parent ? new d() : this;
    l(g, f), (p = g._zod).deferred ?? (p.deferred = []);
    for (const v of g._zod.deferred)
      v();
    return g;
  }
  return Object.defineProperty(m, "init", { value: l }), Object.defineProperty(m, Symbol.hasInstance, {
    value: (f) => i?.Parent && f instanceof i.Parent ? !0 : f?._zod?.traits?.has(n)
  }), Object.defineProperty(m, "name", { value: n }), m;
}
class Vo extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class uh extends Error {
  constructor(o) {
    super(`Encountered unidirectional transform during encode: ${o}`), this.name = "ZodEncodeError";
  }
}
const dh = {};
function za(n) {
  return dh;
}
function mh(n) {
  const o = Object.values(n).filter((l) => typeof l == "number");
  return Object.entries(n).filter(([l, s]) => o.indexOf(+l) === -1).map(([l, s]) => s);
}
function Qu(n, o) {
  return typeof o == "bigint" ? o.toString() : o;
}
function kd(n) {
  return {
    get value() {
      {
        const o = n();
        return Object.defineProperty(this, "value", { value: o }), o;
      }
    }
  };
}
function Sd(n) {
  return n == null;
}
function xd(n) {
  const o = n.startsWith("^") ? 1 : 0, i = n.endsWith("$") ? n.length - 1 : n.length;
  return n.slice(o, i);
}
function pS(n, o) {
  const i = (n.toString().split(".")[1] || "").length, l = o.toString();
  let s = (l.split(".")[1] || "").length;
  if (s === 0 && /\d?e-\d?/.test(l)) {
    const p = l.match(/\d?e-(\d?)/);
    p?.[1] && (s = Number.parseInt(p[1]));
  }
  const d = i > s ? i : s, m = Number.parseInt(n.toFixed(d).replace(".", "")), f = Number.parseInt(o.toFixed(d).replace(".", ""));
  return m % f / 10 ** d;
}
const eg = /* @__PURE__ */ Symbol("evaluating");
function qe(n, o, i) {
  let l;
  Object.defineProperty(n, o, {
    get() {
      if (l !== eg)
        return l === void 0 && (l = eg, l = i()), l;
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
function to(n, o, i) {
  Object.defineProperty(n, o, {
    value: i,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Ca(...n) {
  const o = {};
  for (const i of n) {
    const l = Object.getOwnPropertyDescriptors(i);
    Object.assign(o, l);
  }
  return Object.defineProperties({}, o);
}
function tg(n) {
  return JSON.stringify(n);
}
function gS(n) {
  return n.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const fh = "captureStackTrace" in Error ? Error.captureStackTrace : (...n) => {
};
function Il(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
const hS = kd(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const n = Function;
    return new n(""), !0;
  } catch {
    return !1;
  }
});
function $o(n) {
  if (Il(n) === !1)
    return !1;
  const o = n.constructor;
  if (o === void 0 || typeof o != "function")
    return !0;
  const i = o.prototype;
  return !(Il(i) === !1 || Object.prototype.hasOwnProperty.call(i, "isPrototypeOf") === !1);
}
function _h(n) {
  return $o(n) ? { ...n } : Array.isArray(n) ? [...n] : n;
}
const vS = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Po(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ma(n, o, i) {
  const l = new n._zod.constr(o ?? n._zod.def);
  return (!o || i?.parent) && (l._zod.parent = n), l;
}
function ge(n) {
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
function yS(n) {
  return Object.keys(n).filter((o) => n[o]._zod.optin === "optional" && n[o]._zod.optout === "optional");
}
const bS = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function kS(n, o) {
  const i = n._zod.def, l = i.checks;
  if (l && l.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const d = Ca(n._zod.def, {
    get shape() {
      const m = {};
      for (const f in o) {
        if (!(f in i.shape))
          throw new Error(`Unrecognized key: "${f}"`);
        o[f] && (m[f] = i.shape[f]);
      }
      return to(this, "shape", m), m;
    },
    checks: []
  });
  return Ma(n, d);
}
function SS(n, o) {
  const i = n._zod.def, l = i.checks;
  if (l && l.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const d = Ca(n._zod.def, {
    get shape() {
      const m = { ...n._zod.def.shape };
      for (const f in o) {
        if (!(f in i.shape))
          throw new Error(`Unrecognized key: "${f}"`);
        o[f] && delete m[f];
      }
      return to(this, "shape", m), m;
    },
    checks: []
  });
  return Ma(n, d);
}
function xS(n, o) {
  if (!$o(o))
    throw new Error("Invalid input to extend: expected a plain object");
  const i = n._zod.def.checks;
  if (i && i.length > 0) {
    const d = n._zod.def.shape;
    for (const m in o)
      if (Object.getOwnPropertyDescriptor(d, m) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const s = Ca(n._zod.def, {
    get shape() {
      const d = { ...n._zod.def.shape, ...o };
      return to(this, "shape", d), d;
    }
  });
  return Ma(n, s);
}
function wS(n, o) {
  if (!$o(o))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const i = Ca(n._zod.def, {
    get shape() {
      const l = { ...n._zod.def.shape, ...o };
      return to(this, "shape", l), l;
    }
  });
  return Ma(n, i);
}
function ES(n, o) {
  const i = Ca(n._zod.def, {
    get shape() {
      const l = { ...n._zod.def.shape, ...o._zod.def.shape };
      return to(this, "shape", l), l;
    },
    get catchall() {
      return o._zod.def.catchall;
    },
    checks: []
    // delete existing checks
  });
  return Ma(n, i);
}
function TS(n, o, i) {
  const s = o._zod.def.checks;
  if (s && s.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  const m = Ca(o._zod.def, {
    get shape() {
      const f = o._zod.def.shape, p = { ...f };
      if (i)
        for (const g in i) {
          if (!(g in f))
            throw new Error(`Unrecognized key: "${g}"`);
          i[g] && (p[g] = n ? new n({
            type: "optional",
            innerType: f[g]
          }) : f[g]);
        }
      else
        for (const g in f)
          p[g] = n ? new n({
            type: "optional",
            innerType: f[g]
          }) : f[g];
      return to(this, "shape", p), p;
    },
    checks: []
  });
  return Ma(o, m);
}
function zS(n, o, i) {
  const l = Ca(o._zod.def, {
    get shape() {
      const s = o._zod.def.shape, d = { ...s };
      if (i)
        for (const m in i) {
          if (!(m in d))
            throw new Error(`Unrecognized key: "${m}"`);
          i[m] && (d[m] = new n({
            type: "nonoptional",
            innerType: s[m]
          }));
        }
      else
        for (const m in s)
          d[m] = new n({
            type: "nonoptional",
            innerType: s[m]
          });
      return to(this, "shape", d), d;
    }
  });
  return Ma(o, l);
}
function Ko(n, o = 0) {
  if (n.aborted === !0)
    return !0;
  for (let i = o; i < n.issues.length; i++)
    if (n.issues[i]?.continue !== !0)
      return !0;
  return !1;
}
function qo(n, o) {
  return o.map((i) => {
    var l;
    return (l = i).path ?? (l.path = []), i.path.unshift(n), i;
  });
}
function Al(n) {
  return typeof n == "string" ? n : n?.message;
}
function Na(n, o, i) {
  const l = { ...n, path: n.path ?? [] };
  if (!n.message) {
    const s = Al(n.inst?._zod.def?.error?.(n)) ?? Al(o?.error?.(n)) ?? Al(i.customError?.(n)) ?? Al(i.localeError?.(n)) ?? "Invalid input";
    l.message = s;
  }
  return delete l.inst, delete l.continue, o?.reportInput || delete l.input, l;
}
function wd(n) {
  return Array.isArray(n) ? "array" : typeof n == "string" ? "string" : "unknown";
}
function Ji(...n) {
  const [o, i, l] = n;
  return typeof o == "string" ? {
    message: o,
    code: "custom",
    input: i,
    inst: l
  } : { ...o };
}
const ph = (n, o) => {
  n.name = "$ZodError", Object.defineProperty(n, "_zod", {
    value: n._zod,
    enumerable: !1
  }), Object.defineProperty(n, "issues", {
    value: o,
    enumerable: !1
  }), n.message = JSON.stringify(o, Qu, 2), Object.defineProperty(n, "toString", {
    value: () => n.message,
    enumerable: !1
  });
}, gh = $("$ZodError", ph), hh = $("$ZodError", ph, { Parent: Error });
function NS(n, o = (i) => i.message) {
  const i = {}, l = [];
  for (const s of n.issues)
    s.path.length > 0 ? (i[s.path[0]] = i[s.path[0]] || [], i[s.path[0]].push(o(s))) : l.push(o(s));
  return { formErrors: l, fieldErrors: i };
}
function AS(n, o = (i) => i.message) {
  const i = { _errors: [] }, l = (s) => {
    for (const d of s.issues)
      if (d.code === "invalid_union" && d.errors.length)
        d.errors.map((m) => l({ issues: m }));
      else if (d.code === "invalid_key")
        l({ issues: d.issues });
      else if (d.code === "invalid_element")
        l({ issues: d.issues });
      else if (d.path.length === 0)
        i._errors.push(o(d));
      else {
        let m = i, f = 0;
        for (; f < d.path.length; ) {
          const p = d.path[f];
          f === d.path.length - 1 ? (m[p] = m[p] || { _errors: [] }, m[p]._errors.push(o(d))) : m[p] = m[p] || { _errors: [] }, m = m[p], f++;
        }
      }
  };
  return l(n), i;
}
const Ed = (n) => (o, i, l, s) => {
  const d = l ? Object.assign(l, { async: !1 }) : { async: !1 }, m = o._zod.run({ value: i, issues: [] }, d);
  if (m instanceof Promise)
    throw new Vo();
  if (m.issues.length) {
    const f = new (s?.Err ?? n)(m.issues.map((p) => Na(p, d, za())));
    throw fh(f, s?.callee), f;
  }
  return m.value;
}, Td = (n) => async (o, i, l, s) => {
  const d = l ? Object.assign(l, { async: !0 }) : { async: !0 };
  let m = o._zod.run({ value: i, issues: [] }, d);
  if (m instanceof Promise && (m = await m), m.issues.length) {
    const f = new (s?.Err ?? n)(m.issues.map((p) => Na(p, d, za())));
    throw fh(f, s?.callee), f;
  }
  return m.value;
}, is = (n) => (o, i, l) => {
  const s = l ? { ...l, async: !1 } : { async: !1 }, d = o._zod.run({ value: i, issues: [] }, s);
  if (d instanceof Promise)
    throw new Vo();
  return d.issues.length ? {
    success: !1,
    error: new (n ?? gh)(d.issues.map((m) => Na(m, s, za())))
  } : { success: !0, data: d.value };
}, CS = /* @__PURE__ */ is(hh), rs = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { async: !0 }) : { async: !0 };
  let d = o._zod.run({ value: i, issues: [] }, s);
  return d instanceof Promise && (d = await d), d.issues.length ? {
    success: !1,
    error: new n(d.issues.map((m) => Na(m, s, za())))
  } : { success: !0, data: d.value };
}, MS = /* @__PURE__ */ rs(hh), OS = (n) => (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return Ed(n)(o, i, s);
}, RS = (n) => (o, i, l) => Ed(n)(o, i, l), jS = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return Td(n)(o, i, s);
}, DS = (n) => async (o, i, l) => Td(n)(o, i, l), LS = (n) => (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return is(n)(o, i, s);
}, US = (n) => (o, i, l) => is(n)(o, i, l), YS = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return rs(n)(o, i, s);
}, HS = (n) => async (o, i, l) => rs(n)(o, i, l), ZS = /^[cC][^\s-]{8,}$/, BS = /^[0-9a-z]+$/, GS = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, KS = /^[0-9a-vA-V]{20}$/, qS = /^[A-Za-z0-9]{27}$/, VS = /^[a-zA-Z0-9_-]{21}$/, XS = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, $S = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, ng = (n) => n ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, PS = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, IS = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function FS() {
  return new RegExp(IS, "u");
}
const QS = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, WS = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, JS = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, ex = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, tx = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, vh = /^[A-Za-z0-9_-]*$/, nx = /^\+[1-9]\d{6,14}$/, yh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", ax = /* @__PURE__ */ new RegExp(`^${yh}$`);
function bh(n) {
  const o = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof n.precision == "number" ? n.precision === -1 ? `${o}` : n.precision === 0 ? `${o}:[0-5]\\d` : `${o}:[0-5]\\d\\.\\d{${n.precision}}` : `${o}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ox(n) {
  return new RegExp(`^${bh(n)}$`);
}
function ix(n) {
  const o = bh({ precision: n.precision }), i = ["Z"];
  n.local && i.push(""), n.offset && i.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const l = `${o}(?:${i.join("|")})`;
  return new RegExp(`^${yh}T(?:${l})$`);
}
const rx = (n) => {
  const o = n ? `[\\s\\S]{${n?.minimum ?? 0},${n?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${o}$`);
}, lx = /^-?\d+$/, kh = /^-?\d+(?:\.\d+)?$/, sx = /^[^A-Z]*$/, cx = /^[^a-z]*$/, Bt = /* @__PURE__ */ $("$ZodCheck", (n, o) => {
  var i;
  n._zod ?? (n._zod = {}), n._zod.def = o, (i = n._zod).onattach ?? (i.onattach = []);
}), Sh = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, xh = /* @__PURE__ */ $("$ZodCheckLessThan", (n, o) => {
  Bt.init(n, o);
  const i = Sh[typeof o.value];
  n._zod.onattach.push((l) => {
    const s = l._zod.bag, d = (o.inclusive ? s.maximum : s.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    o.value < d && (o.inclusive ? s.maximum = o.value : s.exclusiveMaximum = o.value);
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
}), wh = /* @__PURE__ */ $("$ZodCheckGreaterThan", (n, o) => {
  Bt.init(n, o);
  const i = Sh[typeof o.value];
  n._zod.onattach.push((l) => {
    const s = l._zod.bag, d = (o.inclusive ? s.minimum : s.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    o.value > d && (o.inclusive ? s.minimum = o.value : s.exclusiveMinimum = o.value);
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
}), ux = /* @__PURE__ */ $("$ZodCheckMultipleOf", (n, o) => {
  Bt.init(n, o), n._zod.onattach.push((i) => {
    var l;
    (l = i._zod.bag).multipleOf ?? (l.multipleOf = o.value);
  }), n._zod.check = (i) => {
    if (typeof i.value != typeof o.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof i.value == "bigint" ? i.value % o.value === BigInt(0) : pS(i.value, o.value) === 0) || i.issues.push({
      origin: typeof i.value,
      code: "not_multiple_of",
      divisor: o.value,
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), dx = /* @__PURE__ */ $("$ZodCheckNumberFormat", (n, o) => {
  Bt.init(n, o), o.format = o.format || "float64";
  const i = o.format?.includes("int"), l = i ? "int" : "number", [s, d] = bS[o.format];
  n._zod.onattach.push((m) => {
    const f = m._zod.bag;
    f.format = o.format, f.minimum = s, f.maximum = d, i && (f.pattern = lx);
  }), n._zod.check = (m) => {
    const f = m.value;
    if (i) {
      if (!Number.isInteger(f)) {
        m.issues.push({
          expected: l,
          format: o.format,
          code: "invalid_type",
          continue: !1,
          input: f,
          inst: n
        });
        return;
      }
      if (!Number.isSafeInteger(f)) {
        f > 0 ? m.issues.push({
          input: f,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: n,
          origin: l,
          inclusive: !0,
          continue: !o.abort
        }) : m.issues.push({
          input: f,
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
    f < s && m.issues.push({
      origin: "number",
      input: f,
      code: "too_small",
      minimum: s,
      inclusive: !0,
      inst: n,
      continue: !o.abort
    }), f > d && m.issues.push({
      origin: "number",
      input: f,
      code: "too_big",
      maximum: d,
      inclusive: !0,
      inst: n,
      continue: !o.abort
    });
  };
}), mx = /* @__PURE__ */ $("$ZodCheckMaxLength", (n, o) => {
  var i;
  Bt.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !Sd(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    o.maximum < s && (l._zod.bag.maximum = o.maximum);
  }), n._zod.check = (l) => {
    const s = l.value;
    if (s.length <= o.maximum)
      return;
    const m = wd(s);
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
}), fx = /* @__PURE__ */ $("$ZodCheckMinLength", (n, o) => {
  var i;
  Bt.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !Sd(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    o.minimum > s && (l._zod.bag.minimum = o.minimum);
  }), n._zod.check = (l) => {
    const s = l.value;
    if (s.length >= o.minimum)
      return;
    const m = wd(s);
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
}), _x = /* @__PURE__ */ $("$ZodCheckLengthEquals", (n, o) => {
  var i;
  Bt.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !Sd(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag;
    s.minimum = o.length, s.maximum = o.length, s.length = o.length;
  }), n._zod.check = (l) => {
    const s = l.value, d = s.length;
    if (d === o.length)
      return;
    const m = wd(s), f = d > o.length;
    l.issues.push({
      origin: m,
      ...f ? { code: "too_big", maximum: o.length } : { code: "too_small", minimum: o.length },
      inclusive: !0,
      exact: !0,
      input: l.value,
      inst: n,
      continue: !o.abort
    });
  };
}), ls = /* @__PURE__ */ $("$ZodCheckStringFormat", (n, o) => {
  var i, l;
  Bt.init(n, o), n._zod.onattach.push((s) => {
    const d = s._zod.bag;
    d.format = o.format, o.pattern && (d.patterns ?? (d.patterns = /* @__PURE__ */ new Set()), d.patterns.add(o.pattern));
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
}), px = /* @__PURE__ */ $("$ZodCheckRegex", (n, o) => {
  ls.init(n, o), n._zod.check = (i) => {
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
}), gx = /* @__PURE__ */ $("$ZodCheckLowerCase", (n, o) => {
  o.pattern ?? (o.pattern = sx), ls.init(n, o);
}), hx = /* @__PURE__ */ $("$ZodCheckUpperCase", (n, o) => {
  o.pattern ?? (o.pattern = cx), ls.init(n, o);
}), vx = /* @__PURE__ */ $("$ZodCheckIncludes", (n, o) => {
  Bt.init(n, o);
  const i = Po(o.includes), l = new RegExp(typeof o.position == "number" ? `^.{${o.position}}${i}` : i);
  o.pattern = l, n._zod.onattach.push((s) => {
    const d = s._zod.bag;
    d.patterns ?? (d.patterns = /* @__PURE__ */ new Set()), d.patterns.add(l);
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
}), yx = /* @__PURE__ */ $("$ZodCheckStartsWith", (n, o) => {
  Bt.init(n, o);
  const i = new RegExp(`^${Po(o.prefix)}.*`);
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
}), bx = /* @__PURE__ */ $("$ZodCheckEndsWith", (n, o) => {
  Bt.init(n, o);
  const i = new RegExp(`.*${Po(o.suffix)}$`);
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
}), kx = /* @__PURE__ */ $("$ZodCheckOverwrite", (n, o) => {
  Bt.init(n, o), n._zod.check = (i) => {
    i.value = o.tx(i.value);
  };
});
class Sx {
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
`).filter((m) => m), s = Math.min(...l.map((m) => m.length - m.trimStart().length)), d = l.map((m) => m.slice(s)).map((m) => " ".repeat(this.indent * 2) + m);
    for (const m of d)
      this.content.push(m);
  }
  compile() {
    const o = Function, i = this?.args, s = [...(this?.content ?? [""]).map((d) => `  ${d}`)];
    return new o(...i, s.join(`
`));
  }
}
const xx = {
  major: 4,
  minor: 3,
  patch: 6
}, nt = /* @__PURE__ */ $("$ZodType", (n, o) => {
  var i;
  n ?? (n = {}), n._zod.def = o, n._zod.bag = n._zod.bag || {}, n._zod.version = xx;
  const l = [...n._zod.def.checks ?? []];
  n._zod.traits.has("$ZodCheck") && l.unshift(n);
  for (const s of l)
    for (const d of s._zod.onattach)
      d(n);
  if (l.length === 0)
    (i = n._zod).deferred ?? (i.deferred = []), n._zod.deferred?.push(() => {
      n._zod.run = n._zod.parse;
    });
  else {
    const s = (m, f, p) => {
      let g = Ko(m), v;
      for (const b of f) {
        if (b._zod.def.when) {
          if (!b._zod.def.when(m))
            continue;
        } else if (g)
          continue;
        const k = m.issues.length, S = b._zod.check(m);
        if (S instanceof Promise && p?.async === !1)
          throw new Vo();
        if (v || S instanceof Promise)
          v = (v ?? Promise.resolve()).then(async () => {
            await S, m.issues.length !== k && (g || (g = Ko(m, k)));
          });
        else {
          if (m.issues.length === k)
            continue;
          g || (g = Ko(m, k));
        }
      }
      return v ? v.then(() => m) : m;
    }, d = (m, f, p) => {
      if (Ko(m))
        return m.aborted = !0, m;
      const g = s(f, l, p);
      if (g instanceof Promise) {
        if (p.async === !1)
          throw new Vo();
        return g.then((v) => n._zod.parse(v, p));
      }
      return n._zod.parse(g, p);
    };
    n._zod.run = (m, f) => {
      if (f.skipChecks)
        return n._zod.parse(m, f);
      if (f.direction === "backward") {
        const g = n._zod.parse({ value: m.value, issues: [] }, { ...f, skipChecks: !0 });
        return g instanceof Promise ? g.then((v) => d(v, m, f)) : d(g, m, f);
      }
      const p = n._zod.parse(m, f);
      if (p instanceof Promise) {
        if (f.async === !1)
          throw new Vo();
        return p.then((g) => s(g, l, f));
      }
      return s(p, l, f);
    };
  }
  qe(n, "~standard", () => ({
    validate: (s) => {
      try {
        const d = CS(n, s);
        return d.success ? { value: d.data } : { issues: d.error?.issues };
      } catch {
        return MS(n, s).then((m) => m.success ? { value: m.data } : { issues: m.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), zd = /* @__PURE__ */ $("$ZodString", (n, o) => {
  nt.init(n, o), n._zod.pattern = [...n?._zod.bag?.patterns ?? []].pop() ?? rx(n._zod.bag), n._zod.parse = (i, l) => {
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
}), We = /* @__PURE__ */ $("$ZodStringFormat", (n, o) => {
  ls.init(n, o), zd.init(n, o);
}), wx = /* @__PURE__ */ $("$ZodGUID", (n, o) => {
  o.pattern ?? (o.pattern = $S), We.init(n, o);
}), Ex = /* @__PURE__ */ $("$ZodUUID", (n, o) => {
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
    o.pattern ?? (o.pattern = ng(l));
  } else
    o.pattern ?? (o.pattern = ng());
  We.init(n, o);
}), Tx = /* @__PURE__ */ $("$ZodEmail", (n, o) => {
  o.pattern ?? (o.pattern = PS), We.init(n, o);
}), zx = /* @__PURE__ */ $("$ZodURL", (n, o) => {
  We.init(n, o), n._zod.check = (i) => {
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
}), Nx = /* @__PURE__ */ $("$ZodEmoji", (n, o) => {
  o.pattern ?? (o.pattern = FS()), We.init(n, o);
}), Ax = /* @__PURE__ */ $("$ZodNanoID", (n, o) => {
  o.pattern ?? (o.pattern = VS), We.init(n, o);
}), Cx = /* @__PURE__ */ $("$ZodCUID", (n, o) => {
  o.pattern ?? (o.pattern = ZS), We.init(n, o);
}), Mx = /* @__PURE__ */ $("$ZodCUID2", (n, o) => {
  o.pattern ?? (o.pattern = BS), We.init(n, o);
}), Ox = /* @__PURE__ */ $("$ZodULID", (n, o) => {
  o.pattern ?? (o.pattern = GS), We.init(n, o);
}), Rx = /* @__PURE__ */ $("$ZodXID", (n, o) => {
  o.pattern ?? (o.pattern = KS), We.init(n, o);
}), jx = /* @__PURE__ */ $("$ZodKSUID", (n, o) => {
  o.pattern ?? (o.pattern = qS), We.init(n, o);
}), Dx = /* @__PURE__ */ $("$ZodISODateTime", (n, o) => {
  o.pattern ?? (o.pattern = ix(o)), We.init(n, o);
}), Lx = /* @__PURE__ */ $("$ZodISODate", (n, o) => {
  o.pattern ?? (o.pattern = ax), We.init(n, o);
}), Ux = /* @__PURE__ */ $("$ZodISOTime", (n, o) => {
  o.pattern ?? (o.pattern = ox(o)), We.init(n, o);
}), Yx = /* @__PURE__ */ $("$ZodISODuration", (n, o) => {
  o.pattern ?? (o.pattern = XS), We.init(n, o);
}), Hx = /* @__PURE__ */ $("$ZodIPv4", (n, o) => {
  o.pattern ?? (o.pattern = QS), We.init(n, o), n._zod.bag.format = "ipv4";
}), Zx = /* @__PURE__ */ $("$ZodIPv6", (n, o) => {
  o.pattern ?? (o.pattern = WS), We.init(n, o), n._zod.bag.format = "ipv6", n._zod.check = (i) => {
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
}), Bx = /* @__PURE__ */ $("$ZodCIDRv4", (n, o) => {
  o.pattern ?? (o.pattern = JS), We.init(n, o);
}), Gx = /* @__PURE__ */ $("$ZodCIDRv6", (n, o) => {
  o.pattern ?? (o.pattern = ex), We.init(n, o), n._zod.check = (i) => {
    const l = i.value.split("/");
    try {
      if (l.length !== 2)
        throw new Error();
      const [s, d] = l;
      if (!d)
        throw new Error();
      const m = Number(d);
      if (`${m}` !== d)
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
function Eh(n) {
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
const Kx = /* @__PURE__ */ $("$ZodBase64", (n, o) => {
  o.pattern ?? (o.pattern = tx), We.init(n, o), n._zod.bag.contentEncoding = "base64", n._zod.check = (i) => {
    Eh(i.value) || i.issues.push({
      code: "invalid_format",
      format: "base64",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
});
function qx(n) {
  if (!vh.test(n))
    return !1;
  const o = n.replace(/[-_]/g, (l) => l === "-" ? "+" : "/"), i = o.padEnd(Math.ceil(o.length / 4) * 4, "=");
  return Eh(i);
}
const Vx = /* @__PURE__ */ $("$ZodBase64URL", (n, o) => {
  o.pattern ?? (o.pattern = vh), We.init(n, o), n._zod.bag.contentEncoding = "base64url", n._zod.check = (i) => {
    qx(i.value) || i.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), Xx = /* @__PURE__ */ $("$ZodE164", (n, o) => {
  o.pattern ?? (o.pattern = nx), We.init(n, o);
});
function $x(n, o = null) {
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
const Px = /* @__PURE__ */ $("$ZodJWT", (n, o) => {
  We.init(n, o), n._zod.check = (i) => {
    $x(i.value, o.alg) || i.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), Th = /* @__PURE__ */ $("$ZodNumber", (n, o) => {
  nt.init(n, o), n._zod.pattern = n._zod.bag.pattern ?? kh, n._zod.parse = (i, l) => {
    if (o.coerce)
      try {
        i.value = Number(i.value);
      } catch {
      }
    const s = i.value;
    if (typeof s == "number" && !Number.isNaN(s) && Number.isFinite(s))
      return i;
    const d = typeof s == "number" ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : "Infinity" : void 0;
    return i.issues.push({
      expected: "number",
      code: "invalid_type",
      input: s,
      inst: n,
      ...d ? { received: d } : {}
    }), i;
  };
}), Ix = /* @__PURE__ */ $("$ZodNumberFormat", (n, o) => {
  dx.init(n, o), Th.init(n, o);
}), Fx = /* @__PURE__ */ $("$ZodUnknown", (n, o) => {
  nt.init(n, o), n._zod.parse = (i) => i;
}), Qx = /* @__PURE__ */ $("$ZodNever", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => (i.issues.push({
    expected: "never",
    code: "invalid_type",
    input: i.value,
    inst: n
  }), i);
});
function ag(n, o, i) {
  n.issues.length && o.issues.push(...qo(i, n.issues)), o.value[i] = n.value;
}
const Wx = /* @__PURE__ */ $("$ZodArray", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value;
    if (!Array.isArray(s))
      return i.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: n
      }), i;
    i.value = Array(s.length);
    const d = [];
    for (let m = 0; m < s.length; m++) {
      const f = s[m], p = o.element._zod.run({
        value: f,
        issues: []
      }, l);
      p instanceof Promise ? d.push(p.then((g) => ag(g, i, m))) : ag(p, i, m);
    }
    return d.length ? Promise.all(d).then(() => i) : i;
  };
});
function Fl(n, o, i, l, s) {
  if (n.issues.length) {
    if (s && !(i in l))
      return;
    o.issues.push(...qo(i, n.issues));
  }
  n.value === void 0 ? i in l && (o.value[i] = void 0) : o.value[i] = n.value;
}
function zh(n) {
  const o = Object.keys(n.shape);
  for (const l of o)
    if (!n.shape?.[l]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${l}": expected a Zod schema`);
  const i = yS(n.shape);
  return {
    ...n,
    keys: o,
    keySet: new Set(o),
    numKeys: o.length,
    optionalKeys: new Set(i)
  };
}
function Nh(n, o, i, l, s, d) {
  const m = [], f = s.keySet, p = s.catchall._zod, g = p.def.type, v = p.optout === "optional";
  for (const b in o) {
    if (f.has(b))
      continue;
    if (g === "never") {
      m.push(b);
      continue;
    }
    const k = p.run({ value: o[b], issues: [] }, l);
    k instanceof Promise ? n.push(k.then((S) => Fl(S, i, b, o, v))) : Fl(k, i, b, o, v);
  }
  return m.length && i.issues.push({
    code: "unrecognized_keys",
    keys: m,
    input: o,
    inst: d
  }), n.length ? Promise.all(n).then(() => i) : i;
}
const Jx = /* @__PURE__ */ $("$ZodObject", (n, o) => {
  if (nt.init(n, o), !Object.getOwnPropertyDescriptor(o, "shape")?.get) {
    const f = o.shape;
    Object.defineProperty(o, "shape", {
      get: () => {
        const p = { ...f };
        return Object.defineProperty(o, "shape", {
          value: p
        }), p;
      }
    });
  }
  const l = kd(() => zh(o));
  qe(n._zod, "propValues", () => {
    const f = o.shape, p = {};
    for (const g in f) {
      const v = f[g]._zod;
      if (v.values) {
        p[g] ?? (p[g] = /* @__PURE__ */ new Set());
        for (const b of v.values)
          p[g].add(b);
      }
    }
    return p;
  });
  const s = Il, d = o.catchall;
  let m;
  n._zod.parse = (f, p) => {
    m ?? (m = l.value);
    const g = f.value;
    if (!s(g))
      return f.issues.push({
        expected: "object",
        code: "invalid_type",
        input: g,
        inst: n
      }), f;
    f.value = {};
    const v = [], b = m.shape;
    for (const k of m.keys) {
      const S = b[k], T = S._zod.optout === "optional", C = S._zod.run({ value: g[k], issues: [] }, p);
      C instanceof Promise ? v.push(C.then((O) => Fl(O, f, k, g, T))) : Fl(C, f, k, g, T);
    }
    return d ? Nh(v, g, f, p, l.value, n) : v.length ? Promise.all(v).then(() => f) : f;
  };
}), ew = /* @__PURE__ */ $("$ZodObjectJIT", (n, o) => {
  Jx.init(n, o);
  const i = n._zod.parse, l = kd(() => zh(o)), s = (k) => {
    const S = new Sx(["shape", "payload", "ctx"]), T = l.value, C = (R) => {
      const U = tg(R);
      return `shape[${U}]._zod.run({ value: input[${U}], issues: [] }, ctx)`;
    };
    S.write("const input = payload.value;");
    const O = /* @__PURE__ */ Object.create(null);
    let A = 0;
    for (const R of T.keys)
      O[R] = `key_${A++}`;
    S.write("const newResult = {};");
    for (const R of T.keys) {
      const U = O[R], B = tg(R), q = k[R]?._zod?.optout === "optional";
      S.write(`const ${U} = ${C(R)};`), q ? S.write(`
        if (${U}.issues.length) {
          if (${B} in input) {
            payload.issues = payload.issues.concat(${U}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${B}, ...iss.path] : [${B}]
            })));
          }
        }
        
        if (${U}.value === undefined) {
          if (${B} in input) {
            newResult[${B}] = undefined;
          }
        } else {
          newResult[${B}] = ${U}.value;
        }
        
      `) : S.write(`
        if (${U}.issues.length) {
          payload.issues = payload.issues.concat(${U}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${B}, ...iss.path] : [${B}]
          })));
        }
        
        if (${U}.value === undefined) {
          if (${B} in input) {
            newResult[${B}] = undefined;
          }
        } else {
          newResult[${B}] = ${U}.value;
        }
        
      `);
    }
    S.write("payload.value = newResult;"), S.write("return payload;");
    const H = S.compile();
    return (R, U) => H(k, R, U);
  };
  let d;
  const m = Il, f = !dh.jitless, g = f && hS.value, v = o.catchall;
  let b;
  n._zod.parse = (k, S) => {
    b ?? (b = l.value);
    const T = k.value;
    return m(T) ? f && g && S?.async === !1 && S.jitless !== !0 ? (d || (d = s(o.shape)), k = d(k, S), v ? Nh([], T, k, S, b, n) : k) : i(k, S) : (k.issues.push({
      expected: "object",
      code: "invalid_type",
      input: T,
      inst: n
    }), k);
  };
});
function og(n, o, i, l) {
  for (const d of n)
    if (d.issues.length === 0)
      return o.value = d.value, o;
  const s = n.filter((d) => !Ko(d));
  return s.length === 1 ? (o.value = s[0].value, s[0]) : (o.issues.push({
    code: "invalid_union",
    input: o.value,
    inst: i,
    errors: n.map((d) => d.issues.map((m) => Na(m, l, za())))
  }), o);
}
const tw = /* @__PURE__ */ $("$ZodUnion", (n, o) => {
  nt.init(n, o), qe(n._zod, "optin", () => o.options.some((s) => s._zod.optin === "optional") ? "optional" : void 0), qe(n._zod, "optout", () => o.options.some((s) => s._zod.optout === "optional") ? "optional" : void 0), qe(n._zod, "values", () => {
    if (o.options.every((s) => s._zod.values))
      return new Set(o.options.flatMap((s) => Array.from(s._zod.values)));
  }), qe(n._zod, "pattern", () => {
    if (o.options.every((s) => s._zod.pattern)) {
      const s = o.options.map((d) => d._zod.pattern);
      return new RegExp(`^(${s.map((d) => xd(d.source)).join("|")})$`);
    }
  });
  const i = o.options.length === 1, l = o.options[0]._zod.run;
  n._zod.parse = (s, d) => {
    if (i)
      return l(s, d);
    let m = !1;
    const f = [];
    for (const p of o.options) {
      const g = p._zod.run({
        value: s.value,
        issues: []
      }, d);
      if (g instanceof Promise)
        f.push(g), m = !0;
      else {
        if (g.issues.length === 0)
          return g;
        f.push(g);
      }
    }
    return m ? Promise.all(f).then((p) => og(p, s, n, d)) : og(f, s, n, d);
  };
}), nw = /* @__PURE__ */ $("$ZodIntersection", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value, d = o.left._zod.run({ value: s, issues: [] }, l), m = o.right._zod.run({ value: s, issues: [] }, l);
    return d instanceof Promise || m instanceof Promise ? Promise.all([d, m]).then(([p, g]) => ig(i, p, g)) : ig(i, d, m);
  };
});
function Wu(n, o) {
  if (n === o)
    return { valid: !0, data: n };
  if (n instanceof Date && o instanceof Date && +n == +o)
    return { valid: !0, data: n };
  if ($o(n) && $o(o)) {
    const i = Object.keys(o), l = Object.keys(n).filter((d) => i.indexOf(d) !== -1), s = { ...n, ...o };
    for (const d of l) {
      const m = Wu(n[d], o[d]);
      if (!m.valid)
        return {
          valid: !1,
          mergeErrorPath: [d, ...m.mergeErrorPath]
        };
      s[d] = m.data;
    }
    return { valid: !0, data: s };
  }
  if (Array.isArray(n) && Array.isArray(o)) {
    if (n.length !== o.length)
      return { valid: !1, mergeErrorPath: [] };
    const i = [];
    for (let l = 0; l < n.length; l++) {
      const s = n[l], d = o[l], m = Wu(s, d);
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
function ig(n, o, i) {
  const l = /* @__PURE__ */ new Map();
  let s;
  for (const f of o.issues)
    if (f.code === "unrecognized_keys") {
      s ?? (s = f);
      for (const p of f.keys)
        l.has(p) || l.set(p, {}), l.get(p).l = !0;
    } else
      n.issues.push(f);
  for (const f of i.issues)
    if (f.code === "unrecognized_keys")
      for (const p of f.keys)
        l.has(p) || l.set(p, {}), l.get(p).r = !0;
    else
      n.issues.push(f);
  const d = [...l].filter(([, f]) => f.l && f.r).map(([f]) => f);
  if (d.length && s && n.issues.push({ ...s, keys: d }), Ko(n))
    return n;
  const m = Wu(o.value, i.value);
  if (!m.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(m.mergeErrorPath)}`);
  return n.value = m.data, n;
}
const aw = /* @__PURE__ */ $("$ZodRecord", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value;
    if (!$o(s))
      return i.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: n
      }), i;
    const d = [], m = o.keyType._zod.values;
    if (m) {
      i.value = {};
      const f = /* @__PURE__ */ new Set();
      for (const g of m)
        if (typeof g == "string" || typeof g == "number" || typeof g == "symbol") {
          f.add(typeof g == "number" ? g.toString() : g);
          const v = o.valueType._zod.run({ value: s[g], issues: [] }, l);
          v instanceof Promise ? d.push(v.then((b) => {
            b.issues.length && i.issues.push(...qo(g, b.issues)), i.value[g] = b.value;
          })) : (v.issues.length && i.issues.push(...qo(g, v.issues)), i.value[g] = v.value);
        }
      let p;
      for (const g in s)
        f.has(g) || (p = p ?? [], p.push(g));
      p && p.length > 0 && i.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: n,
        keys: p
      });
    } else {
      i.value = {};
      for (const f of Reflect.ownKeys(s)) {
        if (f === "__proto__")
          continue;
        let p = o.keyType._zod.run({ value: f, issues: [] }, l);
        if (p instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof f == "string" && kh.test(f) && p.issues.length) {
          const b = o.keyType._zod.run({ value: Number(f), issues: [] }, l);
          if (b instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          b.issues.length === 0 && (p = b);
        }
        if (p.issues.length) {
          o.mode === "loose" ? i.value[f] = s[f] : i.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: p.issues.map((b) => Na(b, l, za())),
            input: f,
            path: [f],
            inst: n
          });
          continue;
        }
        const v = o.valueType._zod.run({ value: s[f], issues: [] }, l);
        v instanceof Promise ? d.push(v.then((b) => {
          b.issues.length && i.issues.push(...qo(f, b.issues)), i.value[p.value] = b.value;
        })) : (v.issues.length && i.issues.push(...qo(f, v.issues)), i.value[p.value] = v.value);
      }
    }
    return d.length ? Promise.all(d).then(() => i) : i;
  };
}), ow = /* @__PURE__ */ $("$ZodEnum", (n, o) => {
  nt.init(n, o);
  const i = mh(o.entries), l = new Set(i);
  n._zod.values = l, n._zod.pattern = new RegExp(`^(${i.filter((s) => vS.has(typeof s)).map((s) => typeof s == "string" ? Po(s) : s.toString()).join("|")})$`), n._zod.parse = (s, d) => {
    const m = s.value;
    return l.has(m) || s.issues.push({
      code: "invalid_value",
      values: i,
      input: m,
      inst: n
    }), s;
  };
}), iw = /* @__PURE__ */ $("$ZodLiteral", (n, o) => {
  if (nt.init(n, o), o.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const i = new Set(o.values);
  n._zod.values = i, n._zod.pattern = new RegExp(`^(${o.values.map((l) => typeof l == "string" ? Po(l) : l ? Po(l.toString()) : String(l)).join("|")})$`), n._zod.parse = (l, s) => {
    const d = l.value;
    return i.has(d) || l.issues.push({
      code: "invalid_value",
      values: o.values,
      input: d,
      inst: n
    }), l;
  };
}), rw = /* @__PURE__ */ $("$ZodTransform", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      throw new uh(n.constructor.name);
    const s = o.transform(i.value, i);
    if (l.async)
      return (s instanceof Promise ? s : Promise.resolve(s)).then((m) => (i.value = m, i));
    if (s instanceof Promise)
      throw new Vo();
    return i.value = s, i;
  };
});
function rg(n, o) {
  return n.issues.length && o === void 0 ? { issues: [], value: void 0 } : n;
}
const Ah = /* @__PURE__ */ $("$ZodOptional", (n, o) => {
  nt.init(n, o), n._zod.optin = "optional", n._zod.optout = "optional", qe(n._zod, "values", () => o.innerType._zod.values ? /* @__PURE__ */ new Set([...o.innerType._zod.values, void 0]) : void 0), qe(n._zod, "pattern", () => {
    const i = o.innerType._zod.pattern;
    return i ? new RegExp(`^(${xd(i.source)})?$`) : void 0;
  }), n._zod.parse = (i, l) => {
    if (o.innerType._zod.optin === "optional") {
      const s = o.innerType._zod.run(i, l);
      return s instanceof Promise ? s.then((d) => rg(d, i.value)) : rg(s, i.value);
    }
    return i.value === void 0 ? i : o.innerType._zod.run(i, l);
  };
}), lw = /* @__PURE__ */ $("$ZodExactOptional", (n, o) => {
  Ah.init(n, o), qe(n._zod, "values", () => o.innerType._zod.values), qe(n._zod, "pattern", () => o.innerType._zod.pattern), n._zod.parse = (i, l) => o.innerType._zod.run(i, l);
}), sw = /* @__PURE__ */ $("$ZodNullable", (n, o) => {
  nt.init(n, o), qe(n._zod, "optin", () => o.innerType._zod.optin), qe(n._zod, "optout", () => o.innerType._zod.optout), qe(n._zod, "pattern", () => {
    const i = o.innerType._zod.pattern;
    return i ? new RegExp(`^(${xd(i.source)}|null)$`) : void 0;
  }), qe(n._zod, "values", () => o.innerType._zod.values ? /* @__PURE__ */ new Set([...o.innerType._zod.values, null]) : void 0), n._zod.parse = (i, l) => i.value === null ? i : o.innerType._zod.run(i, l);
}), cw = /* @__PURE__ */ $("$ZodDefault", (n, o) => {
  nt.init(n, o), n._zod.optin = "optional", qe(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    if (i.value === void 0)
      return i.value = o.defaultValue, i;
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => lg(d, o)) : lg(s, o);
  };
});
function lg(n, o) {
  return n.value === void 0 && (n.value = o.defaultValue), n;
}
const uw = /* @__PURE__ */ $("$ZodPrefault", (n, o) => {
  nt.init(n, o), n._zod.optin = "optional", qe(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => (l.direction === "backward" || i.value === void 0 && (i.value = o.defaultValue), o.innerType._zod.run(i, l));
}), dw = /* @__PURE__ */ $("$ZodNonOptional", (n, o) => {
  nt.init(n, o), qe(n._zod, "values", () => {
    const i = o.innerType._zod.values;
    return i ? new Set([...i].filter((l) => l !== void 0)) : void 0;
  }), n._zod.parse = (i, l) => {
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => sg(d, n)) : sg(s, n);
  };
});
function sg(n, o) {
  return !n.issues.length && n.value === void 0 && n.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: n.value,
    inst: o
  }), n;
}
const mw = /* @__PURE__ */ $("$ZodCatch", (n, o) => {
  nt.init(n, o), qe(n._zod, "optin", () => o.innerType._zod.optin), qe(n._zod, "optout", () => o.innerType._zod.optout), qe(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => (i.value = d.value, d.issues.length && (i.value = o.catchValue({
      ...i,
      error: {
        issues: d.issues.map((m) => Na(m, l, za()))
      },
      input: i.value
    }), i.issues = []), i)) : (i.value = s.value, s.issues.length && (i.value = o.catchValue({
      ...i,
      error: {
        issues: s.issues.map((d) => Na(d, l, za()))
      },
      input: i.value
    }), i.issues = []), i);
  };
}), fw = /* @__PURE__ */ $("$ZodPipe", (n, o) => {
  nt.init(n, o), qe(n._zod, "values", () => o.in._zod.values), qe(n._zod, "optin", () => o.in._zod.optin), qe(n._zod, "optout", () => o.out._zod.optout), qe(n._zod, "propValues", () => o.in._zod.propValues), n._zod.parse = (i, l) => {
    if (l.direction === "backward") {
      const d = o.out._zod.run(i, l);
      return d instanceof Promise ? d.then((m) => Cl(m, o.in, l)) : Cl(d, o.in, l);
    }
    const s = o.in._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => Cl(d, o.out, l)) : Cl(s, o.out, l);
  };
});
function Cl(n, o, i) {
  return n.issues.length ? (n.aborted = !0, n) : o._zod.run({ value: n.value, issues: n.issues }, i);
}
const _w = /* @__PURE__ */ $("$ZodReadonly", (n, o) => {
  nt.init(n, o), qe(n._zod, "propValues", () => o.innerType._zod.propValues), qe(n._zod, "values", () => o.innerType._zod.values), qe(n._zod, "optin", () => o.innerType?._zod?.optin), qe(n._zod, "optout", () => o.innerType?._zod?.optout), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then(cg) : cg(s);
  };
});
function cg(n) {
  return n.value = Object.freeze(n.value), n;
}
const pw = /* @__PURE__ */ $("$ZodCustom", (n, o) => {
  Bt.init(n, o), nt.init(n, o), n._zod.parse = (i, l) => i, n._zod.check = (i) => {
    const l = i.value, s = o.fn(l);
    if (s instanceof Promise)
      return s.then((d) => ug(d, i, l, n));
    ug(s, i, l, n);
  };
});
function ug(n, o, i, l) {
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
    l._zod.def.params && (s.params = l._zod.def.params), o.issues.push(Ji(s));
  }
}
var dg;
class gw {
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
function hw() {
  return new gw();
}
(dg = globalThis).__zod_globalRegistry ?? (dg.__zod_globalRegistry = hw());
const Ii = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function vw(n, o) {
  return new n({
    type: "string",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function yw(n, o) {
  return new n({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function mg(n, o) {
  return new n({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function bw(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function kw(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Sw(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function xw(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function ww(n, o) {
  return new n({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Ew(n, o) {
  return new n({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Tw(n, o) {
  return new n({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function zw(n, o) {
  return new n({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Nw(n, o) {
  return new n({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Aw(n, o) {
  return new n({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Cw(n, o) {
  return new n({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Mw(n, o) {
  return new n({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Ow(n, o) {
  return new n({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Rw(n, o) {
  return new n({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function jw(n, o) {
  return new n({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Dw(n, o) {
  return new n({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Lw(n, o) {
  return new n({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Uw(n, o) {
  return new n({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Yw(n, o) {
  return new n({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Hw(n, o) {
  return new n({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Zw(n, o) {
  return new n({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Bw(n, o) {
  return new n({
    type: "string",
    format: "date",
    check: "string_format",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Gw(n, o) {
  return new n({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Kw(n, o) {
  return new n({
    type: "string",
    format: "duration",
    check: "string_format",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function qw(n, o) {
  return new n({
    type: "number",
    checks: [],
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Vw(n, o) {
  return new n({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Xw(n) {
  return new n({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function $w(n, o) {
  return new n({
    type: "never",
    ...ge(o)
  });
}
// @__NO_SIDE_EFFECTS__
function fg(n, o) {
  return new xh({
    check: "less_than",
    ...ge(o),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function ju(n, o) {
  return new xh({
    check: "less_than",
    ...ge(o),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _g(n, o) {
  return new wh({
    check: "greater_than",
    ...ge(o),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Du(n, o) {
  return new wh({
    check: "greater_than",
    ...ge(o),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function pg(n, o) {
  return new ux({
    check: "multiple_of",
    ...ge(o),
    value: n
  });
}
// @__NO_SIDE_EFFECTS__
function Ch(n, o) {
  return new mx({
    check: "max_length",
    ...ge(o),
    maximum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Ql(n, o) {
  return new fx({
    check: "min_length",
    ...ge(o),
    minimum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Mh(n, o) {
  return new _x({
    check: "length_equals",
    ...ge(o),
    length: n
  });
}
// @__NO_SIDE_EFFECTS__
function Pw(n, o) {
  return new px({
    check: "string_format",
    format: "regex",
    ...ge(o),
    pattern: n
  });
}
// @__NO_SIDE_EFFECTS__
function Iw(n) {
  return new gx({
    check: "string_format",
    format: "lowercase",
    ...ge(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Fw(n) {
  return new hx({
    check: "string_format",
    format: "uppercase",
    ...ge(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Qw(n, o) {
  return new vx({
    check: "string_format",
    format: "includes",
    ...ge(o),
    includes: n
  });
}
// @__NO_SIDE_EFFECTS__
function Ww(n, o) {
  return new yx({
    check: "string_format",
    format: "starts_with",
    ...ge(o),
    prefix: n
  });
}
// @__NO_SIDE_EFFECTS__
function Jw(n, o) {
  return new bx({
    check: "string_format",
    format: "ends_with",
    ...ge(o),
    suffix: n
  });
}
// @__NO_SIDE_EFFECTS__
function Qo(n) {
  return new kx({
    check: "overwrite",
    tx: n
  });
}
// @__NO_SIDE_EFFECTS__
function e2(n) {
  return /* @__PURE__ */ Qo((o) => o.normalize(n));
}
// @__NO_SIDE_EFFECTS__
function t2() {
  return /* @__PURE__ */ Qo((n) => n.trim());
}
// @__NO_SIDE_EFFECTS__
function n2() {
  return /* @__PURE__ */ Qo((n) => n.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function a2() {
  return /* @__PURE__ */ Qo((n) => n.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function o2() {
  return /* @__PURE__ */ Qo((n) => gS(n));
}
// @__NO_SIDE_EFFECTS__
function i2(n, o, i) {
  return new n({
    type: "array",
    element: o,
    // get element() {
    //   return element;
    // },
    ...ge(i)
  });
}
// @__NO_SIDE_EFFECTS__
function r2(n, o, i) {
  return new n({
    type: "custom",
    check: "custom",
    fn: o,
    ...ge(i)
  });
}
// @__NO_SIDE_EFFECTS__
function l2(n) {
  const o = /* @__PURE__ */ s2((i) => (i.addIssue = (l) => {
    if (typeof l == "string")
      i.issues.push(Ji(l, i.value, o._zod.def));
    else {
      const s = l;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = i.value), s.inst ?? (s.inst = o), s.continue ?? (s.continue = !o._zod.def.abort), i.issues.push(Ji(s));
    }
  }, n(i.value, i)));
  return o;
}
// @__NO_SIDE_EFFECTS__
function s2(n, o) {
  const i = new Bt({
    check: "custom",
    ...ge(o)
  });
  return i._zod.check = n, i;
}
function Oh(n) {
  let o = n?.target ?? "draft-2020-12";
  return o === "draft-4" && (o = "draft-04"), o === "draft-7" && (o = "draft-07"), {
    processors: n.processors ?? {},
    metadataRegistry: n?.metadata ?? Ii,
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
function mt(n, o, i = { path: [], schemaPath: [] }) {
  var l;
  const s = n._zod.def, d = o.seen.get(n);
  if (d)
    return d.count++, i.schemaPath.includes(n) && (d.cycle = i.path), d.schema;
  const m = { schema: {}, count: 1, cycle: void 0, path: i.path };
  o.seen.set(n, m);
  const f = n._zod.toJSONSchema?.();
  if (f)
    m.schema = f;
  else {
    const v = {
      ...i,
      schemaPath: [...i.schemaPath, n],
      path: i.path
    };
    if (n._zod.processJSONSchema)
      n._zod.processJSONSchema(o, m.schema, v);
    else {
      const k = m.schema, S = o.processors[s.type];
      if (!S)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
      S(n, o, k, v);
    }
    const b = n._zod.parent;
    b && (m.ref || (m.ref = b), mt(b, o, v), o.seen.get(b).isParent = !0);
  }
  const p = o.metadataRegistry.get(n);
  return p && Object.assign(m.schema, p), o.io === "input" && Mt(n) && (delete m.schema.examples, delete m.schema.default), o.io === "input" && m.schema._prefault && ((l = m.schema).default ?? (l.default = m.schema._prefault)), delete m.schema._prefault, o.seen.get(n).schema;
}
function Rh(n, o) {
  const i = n.seen.get(o);
  if (!i)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const l = /* @__PURE__ */ new Map();
  for (const m of n.seen.entries()) {
    const f = n.metadataRegistry.get(m[0])?.id;
    if (f) {
      const p = l.get(f);
      if (p && p !== m[0])
        throw new Error(`Duplicate schema id "${f}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      l.set(f, m[0]);
    }
  }
  const s = (m) => {
    const f = n.target === "draft-2020-12" ? "$defs" : "definitions";
    if (n.external) {
      const b = n.external.registry.get(m[0])?.id, k = n.external.uri ?? ((T) => T);
      if (b)
        return { ref: k(b) };
      const S = m[1].defId ?? m[1].schema.id ?? `schema${n.counter++}`;
      return m[1].defId = S, { defId: S, ref: `${k("__shared")}#/${f}/${S}` };
    }
    if (m[1] === i)
      return { ref: "#" };
    const g = `#/${f}/`, v = m[1].schema.id ?? `__schema${n.counter++}`;
    return { defId: v, ref: g + v };
  }, d = (m) => {
    if (m[1].schema.$ref)
      return;
    const f = m[1], { ref: p, defId: g } = s(m);
    f.def = { ...f.schema }, g && (f.defId = g);
    const v = f.schema;
    for (const b in v)
      delete v[b];
    v.$ref = p;
  };
  if (n.cycles === "throw")
    for (const m of n.seen.entries()) {
      const f = m[1];
      if (f.cycle)
        throw new Error(`Cycle detected: #/${f.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const m of n.seen.entries()) {
    const f = m[1];
    if (o === m[0]) {
      d(m);
      continue;
    }
    if (n.external) {
      const g = n.external.registry.get(m[0])?.id;
      if (o !== m[0] && g) {
        d(m);
        continue;
      }
    }
    if (n.metadataRegistry.get(m[0])?.id) {
      d(m);
      continue;
    }
    if (f.cycle) {
      d(m);
      continue;
    }
    if (f.count > 1 && n.reused === "ref") {
      d(m);
      continue;
    }
  }
}
function jh(n, o) {
  const i = n.seen.get(o);
  if (!i)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const l = (m) => {
    const f = n.seen.get(m);
    if (f.ref === null)
      return;
    const p = f.def ?? f.schema, g = { ...p }, v = f.ref;
    if (f.ref = null, v) {
      l(v);
      const k = n.seen.get(v), S = k.schema;
      if (S.$ref && (n.target === "draft-07" || n.target === "draft-04" || n.target === "openapi-3.0") ? (p.allOf = p.allOf ?? [], p.allOf.push(S)) : Object.assign(p, S), Object.assign(p, g), m._zod.parent === v)
        for (const C in p)
          C === "$ref" || C === "allOf" || C in g || delete p[C];
      if (S.$ref && k.def)
        for (const C in p)
          C === "$ref" || C === "allOf" || C in k.def && JSON.stringify(p[C]) === JSON.stringify(k.def[C]) && delete p[C];
    }
    const b = m._zod.parent;
    if (b && b !== v) {
      l(b);
      const k = n.seen.get(b);
      if (k?.schema.$ref && (p.$ref = k.schema.$ref, k.def))
        for (const S in p)
          S === "$ref" || S === "allOf" || S in k.def && JSON.stringify(p[S]) === JSON.stringify(k.def[S]) && delete p[S];
    }
    n.override({
      zodSchema: m,
      jsonSchema: p,
      path: f.path ?? []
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
  const d = n.external?.defs ?? {};
  for (const m of n.seen.entries()) {
    const f = m[1];
    f.def && f.defId && (d[f.defId] = f.def);
  }
  n.external || Object.keys(d).length > 0 && (n.target === "draft-2020-12" ? s.$defs = d : s.definitions = d);
  try {
    const m = JSON.parse(JSON.stringify(s));
    return Object.defineProperty(m, "~standard", {
      value: {
        ...o["~standard"],
        jsonSchema: {
          input: Wl(o, "input", n.processors),
          output: Wl(o, "output", n.processors)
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
const c2 = (n, o = {}) => (i) => {
  const l = Oh({ ...i, processors: o });
  return mt(n, l), Rh(l, n), jh(l, n);
}, Wl = (n, o, i = {}) => (l) => {
  const { libraryOptions: s, target: d } = l ?? {}, m = Oh({ ...s ?? {}, target: d, io: o, processors: i });
  return mt(n, m), Rh(m, n), jh(m, n);
}, u2 = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, d2 = (n, o, i, l) => {
  const s = i;
  s.type = "string";
  const { minimum: d, maximum: m, format: f, patterns: p, contentEncoding: g } = n._zod.bag;
  if (typeof d == "number" && (s.minLength = d), typeof m == "number" && (s.maxLength = m), f && (s.format = u2[f] ?? f, s.format === "" && delete s.format, f === "time" && delete s.format), g && (s.contentEncoding = g), p && p.size > 0) {
    const v = [...p];
    v.length === 1 ? s.pattern = v[0].source : v.length > 1 && (s.allOf = [
      ...v.map((b) => ({
        ...o.target === "draft-07" || o.target === "draft-04" || o.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: b.source
      }))
    ]);
  }
}, m2 = (n, o, i, l) => {
  const s = i, { minimum: d, maximum: m, format: f, multipleOf: p, exclusiveMaximum: g, exclusiveMinimum: v } = n._zod.bag;
  typeof f == "string" && f.includes("int") ? s.type = "integer" : s.type = "number", typeof v == "number" && (o.target === "draft-04" || o.target === "openapi-3.0" ? (s.minimum = v, s.exclusiveMinimum = !0) : s.exclusiveMinimum = v), typeof d == "number" && (s.minimum = d, typeof v == "number" && o.target !== "draft-04" && (v >= d ? delete s.minimum : delete s.exclusiveMinimum)), typeof g == "number" && (o.target === "draft-04" || o.target === "openapi-3.0" ? (s.maximum = g, s.exclusiveMaximum = !0) : s.exclusiveMaximum = g), typeof m == "number" && (s.maximum = m, typeof g == "number" && o.target !== "draft-04" && (g <= m ? delete s.maximum : delete s.exclusiveMaximum)), typeof p == "number" && (s.multipleOf = p);
}, f2 = (n, o, i, l) => {
  i.not = {};
}, _2 = (n, o, i, l) => {
}, p2 = (n, o, i, l) => {
  const s = n._zod.def, d = mh(s.entries);
  d.every((m) => typeof m == "number") && (i.type = "number"), d.every((m) => typeof m == "string") && (i.type = "string"), i.enum = d;
}, g2 = (n, o, i, l) => {
  const s = n._zod.def, d = [];
  for (const m of s.values)
    if (m === void 0) {
      if (o.unrepresentable === "throw")
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if (typeof m == "bigint") {
      if (o.unrepresentable === "throw")
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      d.push(Number(m));
    } else
      d.push(m);
  if (d.length !== 0) if (d.length === 1) {
    const m = d[0];
    i.type = m === null ? "null" : typeof m, o.target === "draft-04" || o.target === "openapi-3.0" ? i.enum = [m] : i.const = m;
  } else
    d.every((m) => typeof m == "number") && (i.type = "number"), d.every((m) => typeof m == "string") && (i.type = "string"), d.every((m) => typeof m == "boolean") && (i.type = "boolean"), d.every((m) => m === null) && (i.type = "null"), i.enum = d;
}, h2 = (n, o, i, l) => {
  if (o.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, v2 = (n, o, i, l) => {
  if (o.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, y2 = (n, o, i, l) => {
  const s = i, d = n._zod.def, { minimum: m, maximum: f } = n._zod.bag;
  typeof m == "number" && (s.minItems = m), typeof f == "number" && (s.maxItems = f), s.type = "array", s.items = mt(d.element, o, { ...l, path: [...l.path, "items"] });
}, b2 = (n, o, i, l) => {
  const s = i, d = n._zod.def;
  s.type = "object", s.properties = {};
  const m = d.shape;
  for (const g in m)
    s.properties[g] = mt(m[g], o, {
      ...l,
      path: [...l.path, "properties", g]
    });
  const f = new Set(Object.keys(m)), p = new Set([...f].filter((g) => {
    const v = d.shape[g]._zod;
    return o.io === "input" ? v.optin === void 0 : v.optout === void 0;
  }));
  p.size > 0 && (s.required = Array.from(p)), d.catchall?._zod.def.type === "never" ? s.additionalProperties = !1 : d.catchall ? d.catchall && (s.additionalProperties = mt(d.catchall, o, {
    ...l,
    path: [...l.path, "additionalProperties"]
  })) : o.io === "output" && (s.additionalProperties = !1);
}, k2 = (n, o, i, l) => {
  const s = n._zod.def, d = s.inclusive === !1, m = s.options.map((f, p) => mt(f, o, {
    ...l,
    path: [...l.path, d ? "oneOf" : "anyOf", p]
  }));
  d ? i.oneOf = m : i.anyOf = m;
}, S2 = (n, o, i, l) => {
  const s = n._zod.def, d = mt(s.left, o, {
    ...l,
    path: [...l.path, "allOf", 0]
  }), m = mt(s.right, o, {
    ...l,
    path: [...l.path, "allOf", 1]
  }), f = (g) => "allOf" in g && Object.keys(g).length === 1, p = [
    ...f(d) ? d.allOf : [d],
    ...f(m) ? m.allOf : [m]
  ];
  i.allOf = p;
}, x2 = (n, o, i, l) => {
  const s = i, d = n._zod.def;
  s.type = "object";
  const m = d.keyType, p = m._zod.bag?.patterns;
  if (d.mode === "loose" && p && p.size > 0) {
    const v = mt(d.valueType, o, {
      ...l,
      path: [...l.path, "patternProperties", "*"]
    });
    s.patternProperties = {};
    for (const b of p)
      s.patternProperties[b.source] = v;
  } else
    (o.target === "draft-07" || o.target === "draft-2020-12") && (s.propertyNames = mt(d.keyType, o, {
      ...l,
      path: [...l.path, "propertyNames"]
    })), s.additionalProperties = mt(d.valueType, o, {
      ...l,
      path: [...l.path, "additionalProperties"]
    });
  const g = m._zod.values;
  if (g) {
    const v = [...g].filter((b) => typeof b == "string" || typeof b == "number");
    v.length > 0 && (s.required = v);
  }
}, w2 = (n, o, i, l) => {
  const s = n._zod.def, d = mt(s.innerType, o, l), m = o.seen.get(n);
  o.target === "openapi-3.0" ? (m.ref = s.innerType, i.nullable = !0) : i.anyOf = [d, { type: "null" }];
}, E2 = (n, o, i, l) => {
  const s = n._zod.def;
  mt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType;
}, T2 = (n, o, i, l) => {
  const s = n._zod.def;
  mt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType, i.default = JSON.parse(JSON.stringify(s.defaultValue));
}, z2 = (n, o, i, l) => {
  const s = n._zod.def;
  mt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType, o.io === "input" && (i._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
}, N2 = (n, o, i, l) => {
  const s = n._zod.def;
  mt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType;
  let m;
  try {
    m = s.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  i.default = m;
}, A2 = (n, o, i, l) => {
  const s = n._zod.def, d = o.io === "input" ? s.in._zod.def.type === "transform" ? s.out : s.in : s.out;
  mt(d, o, l);
  const m = o.seen.get(n);
  m.ref = d;
}, C2 = (n, o, i, l) => {
  const s = n._zod.def;
  mt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType, i.readOnly = !0;
}, Dh = (n, o, i, l) => {
  const s = n._zod.def;
  mt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType;
}, M2 = /* @__PURE__ */ $("ZodISODateTime", (n, o) => {
  Dx.init(n, o), Je.init(n, o);
});
function O2(n) {
  return /* @__PURE__ */ Zw(M2, n);
}
const R2 = /* @__PURE__ */ $("ZodISODate", (n, o) => {
  Lx.init(n, o), Je.init(n, o);
});
function j2(n) {
  return /* @__PURE__ */ Bw(R2, n);
}
const D2 = /* @__PURE__ */ $("ZodISOTime", (n, o) => {
  Ux.init(n, o), Je.init(n, o);
});
function L2(n) {
  return /* @__PURE__ */ Gw(D2, n);
}
const U2 = /* @__PURE__ */ $("ZodISODuration", (n, o) => {
  Yx.init(n, o), Je.init(n, o);
});
function Y2(n) {
  return /* @__PURE__ */ Kw(U2, n);
}
const H2 = (n, o) => {
  gh.init(n, o), n.name = "ZodError", Object.defineProperties(n, {
    format: {
      value: (i) => AS(n, i)
      // enumerable: false,
    },
    flatten: {
      value: (i) => NS(n, i)
      // enumerable: false,
    },
    addIssue: {
      value: (i) => {
        n.issues.push(i), n.message = JSON.stringify(n.issues, Qu, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (i) => {
        n.issues.push(...i), n.message = JSON.stringify(n.issues, Qu, 2);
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
}, pn = $("ZodError", H2, {
  Parent: Error
}), Z2 = /* @__PURE__ */ Ed(pn), B2 = /* @__PURE__ */ Td(pn), G2 = /* @__PURE__ */ is(pn), K2 = /* @__PURE__ */ rs(pn), q2 = /* @__PURE__ */ OS(pn), V2 = /* @__PURE__ */ RS(pn), X2 = /* @__PURE__ */ jS(pn), $2 = /* @__PURE__ */ DS(pn), P2 = /* @__PURE__ */ LS(pn), I2 = /* @__PURE__ */ US(pn), F2 = /* @__PURE__ */ YS(pn), Q2 = /* @__PURE__ */ HS(pn), at = /* @__PURE__ */ $("ZodType", (n, o) => (nt.init(n, o), Object.assign(n["~standard"], {
  jsonSchema: {
    input: Wl(n, "input"),
    output: Wl(n, "output")
  }
}), n.toJSONSchema = c2(n, {}), n.def = o, n.type = o.type, Object.defineProperty(n, "_def", { value: o }), n.check = (...i) => n.clone(Ca(o, {
  checks: [
    ...o.checks ?? [],
    ...i.map((l) => typeof l == "function" ? { _zod: { check: l, def: { check: "custom" }, onattach: [] } } : l)
  ]
}), {
  parent: !0
}), n.with = n.check, n.clone = (i, l) => Ma(n, i, l), n.brand = () => n, n.register = ((i, l) => (i.add(n, l), n)), n.parse = (i, l) => Z2(n, i, l, { callee: n.parse }), n.safeParse = (i, l) => G2(n, i, l), n.parseAsync = async (i, l) => B2(n, i, l, { callee: n.parseAsync }), n.safeParseAsync = async (i, l) => K2(n, i, l), n.spa = n.safeParseAsync, n.encode = (i, l) => q2(n, i, l), n.decode = (i, l) => V2(n, i, l), n.encodeAsync = async (i, l) => X2(n, i, l), n.decodeAsync = async (i, l) => $2(n, i, l), n.safeEncode = (i, l) => P2(n, i, l), n.safeDecode = (i, l) => I2(n, i, l), n.safeEncodeAsync = async (i, l) => F2(n, i, l), n.safeDecodeAsync = async (i, l) => Q2(n, i, l), n.refine = (i, l) => n.check(VE(i, l)), n.superRefine = (i) => n.check(XE(i)), n.overwrite = (i) => n.check(/* @__PURE__ */ Qo(i)), n.optional = () => bg(n), n.exactOptional = () => OE(n), n.nullable = () => kg(n), n.nullish = () => bg(kg(n)), n.nonoptional = (i) => YE(n, i), n.array = () => Ju(n), n.or = (i) => Hh([n, i]), n.and = (i) => wE(n, i), n.transform = (i) => Sg(n, CE(i)), n.default = (i) => DE(n, i), n.prefault = (i) => UE(n, i), n.catch = (i) => ZE(n, i), n.pipe = (i) => Sg(n, i), n.readonly = () => KE(n), n.describe = (i) => {
  const l = n.clone();
  return Ii.add(l, { description: i }), l;
}, Object.defineProperty(n, "description", {
  get() {
    return Ii.get(n)?.description;
  },
  configurable: !0
}), n.meta = (...i) => {
  if (i.length === 0)
    return Ii.get(n);
  const l = n.clone();
  return Ii.add(l, i[0]), l;
}, n.isOptional = () => n.safeParse(void 0).success, n.isNullable = () => n.safeParse(null).success, n.apply = (i) => i(n), n)), Lh = /* @__PURE__ */ $("_ZodString", (n, o) => {
  zd.init(n, o), at.init(n, o), n._zod.processJSONSchema = (l, s, d) => d2(n, l, s);
  const i = n._zod.bag;
  n.format = i.format ?? null, n.minLength = i.minimum ?? null, n.maxLength = i.maximum ?? null, n.regex = (...l) => n.check(/* @__PURE__ */ Pw(...l)), n.includes = (...l) => n.check(/* @__PURE__ */ Qw(...l)), n.startsWith = (...l) => n.check(/* @__PURE__ */ Ww(...l)), n.endsWith = (...l) => n.check(/* @__PURE__ */ Jw(...l)), n.min = (...l) => n.check(/* @__PURE__ */ Ql(...l)), n.max = (...l) => n.check(/* @__PURE__ */ Ch(...l)), n.length = (...l) => n.check(/* @__PURE__ */ Mh(...l)), n.nonempty = (...l) => n.check(/* @__PURE__ */ Ql(1, ...l)), n.lowercase = (l) => n.check(/* @__PURE__ */ Iw(l)), n.uppercase = (l) => n.check(/* @__PURE__ */ Fw(l)), n.trim = () => n.check(/* @__PURE__ */ t2()), n.normalize = (...l) => n.check(/* @__PURE__ */ e2(...l)), n.toLowerCase = () => n.check(/* @__PURE__ */ n2()), n.toUpperCase = () => n.check(/* @__PURE__ */ a2()), n.slugify = () => n.check(/* @__PURE__ */ o2());
}), W2 = /* @__PURE__ */ $("ZodString", (n, o) => {
  zd.init(n, o), Lh.init(n, o), n.email = (i) => n.check(/* @__PURE__ */ yw(J2, i)), n.url = (i) => n.check(/* @__PURE__ */ ww(eE, i)), n.jwt = (i) => n.check(/* @__PURE__ */ Hw(pE, i)), n.emoji = (i) => n.check(/* @__PURE__ */ Ew(tE, i)), n.guid = (i) => n.check(/* @__PURE__ */ mg(gg, i)), n.uuid = (i) => n.check(/* @__PURE__ */ bw(Ml, i)), n.uuidv4 = (i) => n.check(/* @__PURE__ */ kw(Ml, i)), n.uuidv6 = (i) => n.check(/* @__PURE__ */ Sw(Ml, i)), n.uuidv7 = (i) => n.check(/* @__PURE__ */ xw(Ml, i)), n.nanoid = (i) => n.check(/* @__PURE__ */ Tw(nE, i)), n.guid = (i) => n.check(/* @__PURE__ */ mg(gg, i)), n.cuid = (i) => n.check(/* @__PURE__ */ zw(aE, i)), n.cuid2 = (i) => n.check(/* @__PURE__ */ Nw(oE, i)), n.ulid = (i) => n.check(/* @__PURE__ */ Aw(iE, i)), n.base64 = (i) => n.check(/* @__PURE__ */ Lw(mE, i)), n.base64url = (i) => n.check(/* @__PURE__ */ Uw(fE, i)), n.xid = (i) => n.check(/* @__PURE__ */ Cw(rE, i)), n.ksuid = (i) => n.check(/* @__PURE__ */ Mw(lE, i)), n.ipv4 = (i) => n.check(/* @__PURE__ */ Ow(sE, i)), n.ipv6 = (i) => n.check(/* @__PURE__ */ Rw(cE, i)), n.cidrv4 = (i) => n.check(/* @__PURE__ */ jw(uE, i)), n.cidrv6 = (i) => n.check(/* @__PURE__ */ Dw(dE, i)), n.e164 = (i) => n.check(/* @__PURE__ */ Yw(_E, i)), n.datetime = (i) => n.check(O2(i)), n.date = (i) => n.check(j2(i)), n.time = (i) => n.check(L2(i)), n.duration = (i) => n.check(Y2(i));
});
function Wa(n) {
  return /* @__PURE__ */ vw(W2, n);
}
const Je = /* @__PURE__ */ $("ZodStringFormat", (n, o) => {
  We.init(n, o), Lh.init(n, o);
}), J2 = /* @__PURE__ */ $("ZodEmail", (n, o) => {
  Tx.init(n, o), Je.init(n, o);
}), gg = /* @__PURE__ */ $("ZodGUID", (n, o) => {
  wx.init(n, o), Je.init(n, o);
}), Ml = /* @__PURE__ */ $("ZodUUID", (n, o) => {
  Ex.init(n, o), Je.init(n, o);
}), eE = /* @__PURE__ */ $("ZodURL", (n, o) => {
  zx.init(n, o), Je.init(n, o);
}), tE = /* @__PURE__ */ $("ZodEmoji", (n, o) => {
  Nx.init(n, o), Je.init(n, o);
}), nE = /* @__PURE__ */ $("ZodNanoID", (n, o) => {
  Ax.init(n, o), Je.init(n, o);
}), aE = /* @__PURE__ */ $("ZodCUID", (n, o) => {
  Cx.init(n, o), Je.init(n, o);
}), oE = /* @__PURE__ */ $("ZodCUID2", (n, o) => {
  Mx.init(n, o), Je.init(n, o);
}), iE = /* @__PURE__ */ $("ZodULID", (n, o) => {
  Ox.init(n, o), Je.init(n, o);
}), rE = /* @__PURE__ */ $("ZodXID", (n, o) => {
  Rx.init(n, o), Je.init(n, o);
}), lE = /* @__PURE__ */ $("ZodKSUID", (n, o) => {
  jx.init(n, o), Je.init(n, o);
}), sE = /* @__PURE__ */ $("ZodIPv4", (n, o) => {
  Hx.init(n, o), Je.init(n, o);
}), cE = /* @__PURE__ */ $("ZodIPv6", (n, o) => {
  Zx.init(n, o), Je.init(n, o);
}), uE = /* @__PURE__ */ $("ZodCIDRv4", (n, o) => {
  Bx.init(n, o), Je.init(n, o);
}), dE = /* @__PURE__ */ $("ZodCIDRv6", (n, o) => {
  Gx.init(n, o), Je.init(n, o);
}), mE = /* @__PURE__ */ $("ZodBase64", (n, o) => {
  Kx.init(n, o), Je.init(n, o);
}), fE = /* @__PURE__ */ $("ZodBase64URL", (n, o) => {
  Vx.init(n, o), Je.init(n, o);
}), _E = /* @__PURE__ */ $("ZodE164", (n, o) => {
  Xx.init(n, o), Je.init(n, o);
}), pE = /* @__PURE__ */ $("ZodJWT", (n, o) => {
  Px.init(n, o), Je.init(n, o);
}), Uh = /* @__PURE__ */ $("ZodNumber", (n, o) => {
  Th.init(n, o), at.init(n, o), n._zod.processJSONSchema = (l, s, d) => m2(n, l, s), n.gt = (l, s) => n.check(/* @__PURE__ */ _g(l, s)), n.gte = (l, s) => n.check(/* @__PURE__ */ Du(l, s)), n.min = (l, s) => n.check(/* @__PURE__ */ Du(l, s)), n.lt = (l, s) => n.check(/* @__PURE__ */ fg(l, s)), n.lte = (l, s) => n.check(/* @__PURE__ */ ju(l, s)), n.max = (l, s) => n.check(/* @__PURE__ */ ju(l, s)), n.int = (l) => n.check(vg(l)), n.safe = (l) => n.check(vg(l)), n.positive = (l) => n.check(/* @__PURE__ */ _g(0, l)), n.nonnegative = (l) => n.check(/* @__PURE__ */ Du(0, l)), n.negative = (l) => n.check(/* @__PURE__ */ fg(0, l)), n.nonpositive = (l) => n.check(/* @__PURE__ */ ju(0, l)), n.multipleOf = (l, s) => n.check(/* @__PURE__ */ pg(l, s)), n.step = (l, s) => n.check(/* @__PURE__ */ pg(l, s)), n.finite = () => n;
  const i = n._zod.bag;
  n.minValue = Math.max(i.minimum ?? Number.NEGATIVE_INFINITY, i.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, n.maxValue = Math.min(i.maximum ?? Number.POSITIVE_INFINITY, i.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, n.isInt = (i.format ?? "").includes("int") || Number.isSafeInteger(i.multipleOf ?? 0.5), n.isFinite = !0, n.format = i.format ?? null;
});
function hg(n) {
  return /* @__PURE__ */ qw(Uh, n);
}
const gE = /* @__PURE__ */ $("ZodNumberFormat", (n, o) => {
  Ix.init(n, o), Uh.init(n, o);
});
function vg(n) {
  return /* @__PURE__ */ Vw(gE, n);
}
const hE = /* @__PURE__ */ $("ZodUnknown", (n, o) => {
  Fx.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => _2();
});
function yg() {
  return /* @__PURE__ */ Xw(hE);
}
const vE = /* @__PURE__ */ $("ZodNever", (n, o) => {
  Qx.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => f2(n, i, l);
});
function yE(n) {
  return /* @__PURE__ */ $w(vE, n);
}
const bE = /* @__PURE__ */ $("ZodArray", (n, o) => {
  Wx.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => y2(n, i, l, s), n.element = o.element, n.min = (i, l) => n.check(/* @__PURE__ */ Ql(i, l)), n.nonempty = (i) => n.check(/* @__PURE__ */ Ql(1, i)), n.max = (i, l) => n.check(/* @__PURE__ */ Ch(i, l)), n.length = (i, l) => n.check(/* @__PURE__ */ Mh(i, l)), n.unwrap = () => n.element;
});
function Ju(n, o) {
  return /* @__PURE__ */ i2(bE, n, o);
}
const kE = /* @__PURE__ */ $("ZodObject", (n, o) => {
  ew.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => b2(n, i, l, s), qe(n, "shape", () => o.shape), n.keyof = () => Qi(Object.keys(n._zod.def.shape)), n.catchall = (i) => n.clone({ ...n._zod.def, catchall: i }), n.passthrough = () => n.clone({ ...n._zod.def, catchall: yg() }), n.loose = () => n.clone({ ...n._zod.def, catchall: yg() }), n.strict = () => n.clone({ ...n._zod.def, catchall: yE() }), n.strip = () => n.clone({ ...n._zod.def, catchall: void 0 }), n.extend = (i) => xS(n, i), n.safeExtend = (i) => wS(n, i), n.merge = (i) => ES(n, i), n.pick = (i) => kS(n, i), n.omit = (i) => SS(n, i), n.partial = (...i) => TS(Zh, n, i[0]), n.required = (...i) => zS(Bh, n, i[0]);
});
function Yh(n, o) {
  const i = {
    type: "object",
    shape: n ?? {},
    ...ge(o)
  };
  return new kE(i);
}
const SE = /* @__PURE__ */ $("ZodUnion", (n, o) => {
  tw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => k2(n, i, l, s), n.options = o.options;
});
function Hh(n, o) {
  return new SE({
    type: "union",
    options: n,
    ...ge(o)
  });
}
const xE = /* @__PURE__ */ $("ZodIntersection", (n, o) => {
  nw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => S2(n, i, l, s);
});
function wE(n, o) {
  return new xE({
    type: "intersection",
    left: n,
    right: o
  });
}
const EE = /* @__PURE__ */ $("ZodRecord", (n, o) => {
  aw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => x2(n, i, l, s), n.keyType = o.keyType, n.valueType = o.valueType;
});
function TE(n, o, i) {
  return new EE({
    type: "record",
    keyType: n,
    valueType: o,
    ...ge(i)
  });
}
const ed = /* @__PURE__ */ $("ZodEnum", (n, o) => {
  ow.init(n, o), at.init(n, o), n._zod.processJSONSchema = (l, s, d) => p2(n, l, s), n.enum = o.entries, n.options = Object.values(o.entries);
  const i = new Set(Object.keys(o.entries));
  n.extract = (l, s) => {
    const d = {};
    for (const m of l)
      if (i.has(m))
        d[m] = o.entries[m];
      else
        throw new Error(`Key ${m} not found in enum`);
    return new ed({
      ...o,
      checks: [],
      ...ge(s),
      entries: d
    });
  }, n.exclude = (l, s) => {
    const d = { ...o.entries };
    for (const m of l)
      if (i.has(m))
        delete d[m];
      else
        throw new Error(`Key ${m} not found in enum`);
    return new ed({
      ...o,
      checks: [],
      ...ge(s),
      entries: d
    });
  };
});
function Qi(n, o) {
  const i = Array.isArray(n) ? Object.fromEntries(n.map((l) => [l, l])) : n;
  return new ed({
    type: "enum",
    entries: i,
    ...ge(o)
  });
}
const zE = /* @__PURE__ */ $("ZodLiteral", (n, o) => {
  iw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => g2(n, i, l), n.values = new Set(o.values), Object.defineProperty(n, "value", {
    get() {
      if (o.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return o.values[0];
    }
  });
});
function NE(n, o) {
  return new zE({
    type: "literal",
    values: Array.isArray(n) ? n : [n],
    ...ge(o)
  });
}
const AE = /* @__PURE__ */ $("ZodTransform", (n, o) => {
  rw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => v2(n, i), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      throw new uh(n.constructor.name);
    i.addIssue = (d) => {
      if (typeof d == "string")
        i.issues.push(Ji(d, i.value, o));
      else {
        const m = d;
        m.fatal && (m.continue = !1), m.code ?? (m.code = "custom"), m.input ?? (m.input = i.value), m.inst ?? (m.inst = n), i.issues.push(Ji(m));
      }
    };
    const s = o.transform(i.value, i);
    return s instanceof Promise ? s.then((d) => (i.value = d, i)) : (i.value = s, i);
  };
});
function CE(n) {
  return new AE({
    type: "transform",
    transform: n
  });
}
const Zh = /* @__PURE__ */ $("ZodOptional", (n, o) => {
  Ah.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Dh(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function bg(n) {
  return new Zh({
    type: "optional",
    innerType: n
  });
}
const ME = /* @__PURE__ */ $("ZodExactOptional", (n, o) => {
  lw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Dh(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function OE(n) {
  return new ME({
    type: "optional",
    innerType: n
  });
}
const RE = /* @__PURE__ */ $("ZodNullable", (n, o) => {
  sw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => w2(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function kg(n) {
  return new RE({
    type: "nullable",
    innerType: n
  });
}
const jE = /* @__PURE__ */ $("ZodDefault", (n, o) => {
  cw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => T2(n, i, l, s), n.unwrap = () => n._zod.def.innerType, n.removeDefault = n.unwrap;
});
function DE(n, o) {
  return new jE({
    type: "default",
    innerType: n,
    get defaultValue() {
      return typeof o == "function" ? o() : _h(o);
    }
  });
}
const LE = /* @__PURE__ */ $("ZodPrefault", (n, o) => {
  uw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => z2(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function UE(n, o) {
  return new LE({
    type: "prefault",
    innerType: n,
    get defaultValue() {
      return typeof o == "function" ? o() : _h(o);
    }
  });
}
const Bh = /* @__PURE__ */ $("ZodNonOptional", (n, o) => {
  dw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => E2(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function YE(n, o) {
  return new Bh({
    type: "nonoptional",
    innerType: n,
    ...ge(o)
  });
}
const HE = /* @__PURE__ */ $("ZodCatch", (n, o) => {
  mw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => N2(n, i, l, s), n.unwrap = () => n._zod.def.innerType, n.removeCatch = n.unwrap;
});
function ZE(n, o) {
  return new HE({
    type: "catch",
    innerType: n,
    catchValue: typeof o == "function" ? o : () => o
  });
}
const BE = /* @__PURE__ */ $("ZodPipe", (n, o) => {
  fw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => A2(n, i, l, s), n.in = o.in, n.out = o.out;
});
function Sg(n, o) {
  return new BE({
    type: "pipe",
    in: n,
    out: o
    // ...util.normalizeParams(params),
  });
}
const GE = /* @__PURE__ */ $("ZodReadonly", (n, o) => {
  _w.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => C2(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function KE(n) {
  return new GE({
    type: "readonly",
    innerType: n
  });
}
const qE = /* @__PURE__ */ $("ZodCustom", (n, o) => {
  pw.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => h2(n, i);
});
function VE(n, o = {}) {
  return /* @__PURE__ */ r2(qE, n, o);
}
function XE(n) {
  return /* @__PURE__ */ l2(n);
}
function lt(n, o) {
  return typeof n == typeof o ? n : o;
}
function Ol(n) {
  return typeof n == "string";
}
function Fi(n) {
  return typeof n == "number";
}
const $E = /^[a-z][a-z0-9_]*\.[a-z0-9][a-z0-9_]*$/, Gh = Wa().regex($E, "Invalid entity ID format. Expected: domain.object_id"), PE = Gh.refine((n) => n.startsWith("vacuum."), {
  message: "Expected vacuum.* entity"
}), IE = Gh.refine((n) => n.startsWith("camera."), {
  message: "Expected camera.* entity"
}), FE = Yh({
  type: NE("stop"),
  action: Qi(["stop", "stop_and_dock"])
}), QE = ["theme", "custom_theme"], WE = Yh({
  type: Wa(),
  entity: PE,
  map_entity: IE.optional(),
  title: Wa().optional(),
  language: Wa().optional(),
  default_mode: Qi(["room", "all", "zone"]).optional(),
  default_room_view: Qi(["map", "list"]).optional(),
  buttons: Ju(FE).optional(),
  map_overlays: Ju(Qi(["vacuum", "charger", "room_labels"])).optional(),
  room_names: TE(Wa(), Wa()).optional(),
  room_label_scale: hg().positive().optional(),
  map_height: Hh([Wa(), hg().positive()]).optional()
}).passthrough();
function JE(n) {
  const o = WE.safeParse(n);
  return o.success ? {
    valid: !0,
    errors: [],
    warnings: QE.filter((l) => l in o.data).map(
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
function xg(n) {
  if (typeof n == "string") return n;
  if (n && typeof n == "object" && typeof n.name == "string") return n.name;
}
const e5 = 1e-6;
function wg(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function Jl(n) {
  if (!Array.isArray(n))
    return null;
  const o = n.flatMap((i) => !Array.isArray(i) || i.length !== 2 || !wg(i[0]) || !wg(i[1]) ? [] : [{ x: i[0], y: i[1] }]);
  return o.length >= 3 ? o : null;
}
function t5(n) {
  if (Array.isArray(n.outlines)) {
    const i = n.outlines.flatMap((l) => {
      const s = Jl(l);
      return s ? [s] : [];
    });
    if (i.length > 0)
      return i;
  }
  const o = Jl(n.outline);
  return o ? [o] : void 0;
}
function n5(n) {
  return Math.abs(
    n.reduce((o, i, l) => {
      const s = n[(l + 1) % n.length];
      return o + i.x * s.y - s.x * i.y;
    }, 0) / 2
  );
}
function Lu(n, o) {
  const i = n.map(({ x: l, y: s }) => o.vacuumToMap({ x: l, y: s }));
  return i.every(({ x: l, y: s }) => Number.isFinite(l) && Number.isFinite(s)) && n5(i) > e5 ? i : null;
}
function Uu(n) {
  return n.map(
    (o) => `M ${o[0].x} ${o[0].y} ${o.slice(1).map(({ x: i, y: l }) => `L ${i} ${l}`).join(" ")} Z`
  ).join(" ");
}
function Eg(n, o, i) {
  return i ? i[String(n)] ?? i[o] ?? o : o;
}
function Nd(n, o) {
  return n ? Array.isArray(n) ? n.map((i) => {
    const l = Number(i.id ?? i.room_id ?? 0), s = Eg(l, i.name ?? `Room ${l}`, o), d = i.outline ?? i.vertexs, m = Jl(d), f = m && m.length >= 3 ? [m] : void 0;
    return {
      id: l,
      name: s,
      icon: xg(i.icon),
      visibility: i.visibility,
      rings: f,
      outline: d,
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
      name: Eg(s, l.name ?? `Room ${s}`, o),
      icon: xg(l.icon),
      visibility: l.visibility,
      rings: t5(l),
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
function a5(n, o, i) {
  const l = n.states[o];
  return l?.attributes?.rooms ? Nd(l.attributes.rooms, i) : (fe.debug("RoomParser", "No rooms found in camera entity:", o), []);
}
function o5(n, o) {
  if (n.rings?.length) {
    const s = n.rings.flatMap((d) => {
      const m = Lu(d, o);
      return m ? [m] : [];
    });
    return s.length > 0 ? Uu(s) : "";
  }
  const i = n.outline;
  if (i && Array.isArray(i) && i.length >= 3) {
    const s = Jl(i);
    if (s) {
      const d = Lu(s, o);
      if (d) return Uu([d]);
    }
  }
  if (n.x0 === void 0 || n.y0 === void 0 || n.x1 === void 0 || n.y1 === void 0)
    return fe.warn("Room missing coordinates:", n), "";
  const l = Lu(
    [
      { x: n.x0, y: n.y0 },
      { x: n.x1, y: n.y0 },
      { x: n.x1, y: n.y1 },
      { x: n.x0, y: n.y1 }
    ],
    o
  );
  return l ? Uu([l]) : "";
}
function Kh(n, o, i, l) {
  if (n) return n;
  if (o) return o;
  if (!i || !l) return "";
  const s = l.replace(/^vacuum\./, "");
  return Object.keys(i.states).find(
    (m) => m.startsWith("camera.") && (m.includes(s) || m.includes("cleaning_map") || m.includes("map"))
  ) || "";
}
function i5(n, o) {
  const i = lt(n.attributes.status, ""), l = n.attributes.segment_cleaning || !1, s = n.attributes.zone_cleaning || !1;
  if (n.attributes.started) {
    if (l || i.toLowerCase().includes("room"))
      return "room";
    if (s || i.toLowerCase().includes("zone"))
      return "zone";
  }
  return o;
}
function r5(n, o, i, l) {
  const s = n.states[o], d = n.states[i], m = /* @__PURE__ */ new Map();
  if (!s) return m;
  const f = s.attributes.segment_cleaning === !0, p = s.attributes.active_segments;
  if (!f || !p || !Array.isArray(p))
    return m;
  const g = /* @__PURE__ */ new Map();
  if (d?.attributes?.rooms) {
    const v = Nd(d.attributes.rooms, l);
    for (const b of v)
      g.set(b.id, b.name);
  }
  return p.forEach((v) => {
    const b = g.get(v) || `Room ${v}`;
    m.set(v, b);
  }), m;
}
const qh = 1e-9, Tg = 1e-6, Rl = 0.05;
function zg(n) {
  return Number.isFinite(n.x) && Number.isFinite(n.y);
}
function Ad(n, o, i, l) {
  return n * l - i * o;
}
function Ng(n, o, i, l) {
  const s = Math.abs(Ad(n, o, i, l)), d = Math.max(Math.hypot(n, o) * Math.hypot(i, l), 1);
  return s <= qh * d;
}
function jl(n, o) {
  return {
    x: n.a * o.x + n.b * o.y + n.c,
    y: n.d * o.x + n.e * o.y + n.f
  };
}
function l5(n) {
  const o = Ad(n.a, n.d, n.b, n.e), i = Math.max(Math.hypot(n.a, n.d) * Math.hypot(n.b, n.e), 1);
  if (Math.abs(o) <= qh * i)
    return null;
  const l = n.e / o, s = -n.b / o, d = -n.d / o, m = n.a / o;
  return {
    a: l,
    b: s,
    c: -(l * n.c + s * n.f),
    d,
    e: m,
    f: -(d * n.c + m * n.f)
  };
}
function Ag(n, o) {
  return Math.hypot(n.x - o.x, n.y - o.y);
}
function Cd(n, o, i) {
  const l = n.filter((s) => zg(s.vacuum) && zg(s.map));
  if (l.length < 3)
    return null;
  for (let s = 0; s < l.length - 2; s += 1)
    for (let d = s + 1; d < l.length - 1; d += 1)
      for (let m = d + 1; m < l.length; m += 1) {
        const f = l[s], p = l[d], g = l[m], v = p.vacuum.x - f.vacuum.x, b = p.vacuum.y - f.vacuum.y, k = g.vacuum.x - f.vacuum.x, S = g.vacuum.y - f.vacuum.y, T = p.map.x - f.map.x, C = p.map.y - f.map.y, O = g.map.x - f.map.x, A = g.map.y - f.map.y;
        if (Ng(v, b, k, S) || Ng(T, C, O, A))
          continue;
        const H = Ad(v, b, k, S), R = {
          a: S / H,
          b: -k / H,
          d: -b / H,
          e: v / H
        }, U = {
          a: T * R.a + O * R.d,
          b: T * R.b + O * R.e,
          c: 0,
          d: C * R.a + A * R.d,
          e: C * R.b + A * R.e,
          f: 0
        };
        U.c = f.map.x - U.a * f.vacuum.x - U.b * f.vacuum.y, U.f = f.map.y - U.d * f.vacuum.x - U.e * f.vacuum.y;
        const B = l5(U);
        if (!(!B || l.some((q) => {
          const ee = jl(U, q.vacuum), ne = jl(B, ee);
          return Ag(ee, q.map) > Tg || Ag(ne, q.vacuum) > Tg;
        })))
          return {
            source: o,
            commandSafe: i,
            vacuumToMap: (q) => jl(U, q),
            mapToVacuum: (q) => jl(B, q)
          };
      }
  return null;
}
function s5(n) {
  return Cd(n, "calibration", !0);
}
function c5(n, o, i) {
  let l = Math.trunc(
    o.width * o.scale + o.padding[0] + o.padding[2] - o.crop[0] - o.crop[2]
  ), s = Math.trunc(
    o.height * o.scale + o.padding[1] + o.padding[3] - o.crop[1] - o.crop[3]
  ), { x: d, y: m } = n;
  for (let f = i; f > 0; f -= 90) {
    const p = m, g = l - d;
    d = p, m = g, [l, s] = [s, l];
  }
  return { x: d, y: m };
}
function u5(n, o, i) {
  const l = {
    x: (n.x - o.left) / o.gridSize * o.scale + o.padding[0] - o.crop[0],
    y: (o.height * o.gridSize - 1 - (n.y - o.top)) / o.gridSize * o.scale + o.padding[1] - o.crop[1]
  };
  return c5(l, o, i);
}
function d5(n, o) {
  const l = [
    { x: 0, y: 0 },
    { x: 1e3, y: 0 },
    { x: 0, y: 1e3 }
  ].map((s) => ({
    vacuum: s,
    map: u5(s, n, o)
  }));
  return Cd(l, "dimensions", !0);
}
function m5(n, o, i, l) {
  const s = n.flatMap((C) => C.x0 === void 0 || C.y0 === void 0 || C.x1 === void 0 || C.y1 === void 0 ? [] : [
    { x: C.x0, y: C.y0 },
    { x: C.x1, y: C.y1 }
  ]);
  if (s.length === 0 || o <= 0 || i <= 0)
    return null;
  const d = Math.min(...s.map((C) => C.x)), m = Math.max(...s.map((C) => C.x)), f = Math.min(...s.map((C) => C.y)), p = Math.max(...s.map((C) => C.y));
  if (d === m || f === p)
    return null;
  const g = o * Rl, v = o * (1 - Rl), b = i * Rl, k = i * (1 - Rl), S = [
    { x: d, y: f },
    { x: m, y: f },
    { x: d, y: p }
  ], T = {
    0: [
      { x: g, y: k },
      { x: v, y: k },
      { x: g, y: b }
    ],
    90: [
      { x: g, y: b },
      { x: g, y: k },
      { x: v, y: b }
    ],
    180: [
      { x: v, y: b },
      { x: g, y: b },
      { x: v, y: k }
    ],
    270: [
      { x: v, y: k },
      { x: v, y: b },
      { x: g, y: k }
    ]
  };
  return Cd(
    S.map((C, O) => ({ vacuum: C, map: T[l][O] })),
    "room_estimate",
    !1
  );
}
function f5({
  calibrationPoints: n,
  dimensions: o,
  rooms: i,
  rotation: l,
  imageWidth: s,
  imageHeight: d
}) {
  if (n) {
    const m = s5(n);
    if (m)
      return m;
  }
  if (o) {
    const m = d5(o, l);
    if (m)
      return m;
  }
  return m5(i, s, d, l);
}
function Yu(n) {
  if (n == null) return null;
  const o = String(n).trim();
  return o.length > 0 && o !== "0" && o !== "null" && o !== "undefined" ? o : null;
}
function _5(n, o, i = null) {
  const l = Yu(n), s = Yu(o?.map_id), d = Yu(o?.saved_map_id), m = o?.entity_picture, f = typeof m == "string" && m.length > 0 ? m : null, p = f === null ? null : `${s || "live"}:${d || "live"}`, g = !!(l === null || s === null || d === l || s === l || s && l && String(s) === String(l));
  return {
    floorId: l === null ? null : Number.isFinite(Number(l)) ? Number(l) : l,
    floorReady: g,
    imageToken: f,
    imageKey: p,
    // A picture only counts as ready when it was loaded for this exact map key.
    // Comparing the cache-busting token instead would mark a previous floor's picture
    // as ready; comparing the key keeps same-map token refreshes ready.
    imageReady: p !== null && p === i
  };
}
function p5(n, o) {
  if (n.size !== o.size) return !1;
  const i = [...n.keys()], l = [...o.keys()];
  return i.every((s, d) => s === l[d]);
}
function g5({
  floorChanged: n,
  mapReady: o,
  isSegmentCleaning: i,
  selectedRooms: l,
  activeSegments: s
}) {
  if (!o || !i || s.size === 0)
    return { rooms: n ? /* @__PURE__ */ new Map() : null, clearZone: n, selectRoomMode: !1 };
  const d = n || !p5(l, s);
  return {
    rooms: d ? s : null,
    clearZone: n,
    selectRoomMode: d
  };
}
function h5({
  hasCamera: n,
  imageFailed: o,
  floorReady: i,
  imageReady: l,
  roomCount: s,
  hasTransform: d
}) {
  return n ? o ? "image_failed" : !i || !l ? null : s === 0 ? "no_rooms" : d ? null : "bad_calibration" : "no_camera";
}
const v5 = [
  { key: "empty_dust_bin", labelKey: "settings.station_controls.start_auto_empty" },
  { key: "wash_mop", labelKey: "settings.station_controls.self_clean" },
  { key: "dry_mop", labelKey: "settings.station_controls.manual_drying" }
];
function y5(n, o) {
  return !1;
}
function b5(n, o = !1) {
  return "good";
}
const k5 = /* @__PURE__ */ new Set([
  "normal",
  "depth",
  "normal_circle",
  "depth_circle",
  "normal_poly",
  "depth_poly"
]), S5 = /* @__PURE__ */ new Set(["normal", "depth", "clean", "zone"]);
function x5(n) {
  const o = String(n.type ?? "").trim().toLowerCase(), i = String(n.active ?? "").trim().toLowerCase();
  return k5.has(i) || S5.has(o) ? null : o === "line" || o === "wall" || o === "virtual_wall" || i === "line" ? "wall" : o === "mop" || o === "no_mop" || o === "nomop" ? "nomop" : o === "forbid" || o === "no_go" || o === "nogo" || o === "sweep" ? "nogo" : String(n.forbidType ?? "").trim().toLowerCase() === "mop" ? "nomop" : "nogo";
}
function w5(n, o) {
  const i = Number(o), l = Number.isFinite(i) && i >= 1 ? Math.floor(i) : 1, s = Number(n), d = Number.isFinite(s) && s >= 1 ? Math.floor(s) : 1;
  return d > 1 ? Math.max(d, l) : l;
}
function E5(n, o) {
  return n && !o;
}
function T5(n, o) {
  const i = n ? hk[n] : void 0, l = o ? vk[o] : void 0;
  return i && i !== "other" ? i : l === "cleaning" || l === "paused" || l === "returning" ? l : i ?? l ?? yk;
}
function z5(n) {
  return n && Xp[n] ? Xp[n] : kk;
}
function N5(n, o, i) {
  const l = n === "cleaning", s = n === "paused", d = l || s, m = Tt(o), f = m === "mopping" || m === "mop_only" || m === "mop", p = m === "sweeping" || m === "vacuum_only" || m === "vacuum", g = m === "mopping_after_sweeping" || m === "mop_after_vacuum";
  return {
    canChangeCleaningMode: n === "idle" || d && !g,
    canChangeSuctionPower: !f && !i,
    canChangeWetness: !p && !i,
    canChangeRoute: !d,
    canChangeMopFrequency: !d,
    canToggleMaxPower: (p || g) && !i,
    canStartCleaning: !d && n !== "returning" && n !== "error",
    canPause: l,
    canResume: s,
    canStop: d,
    canDock: n !== "returning" && n !== "maintenance"
  };
}
function A5(n, o) {
  return n || (typeof o == "string" ? o : "");
}
function C5(n, o, i, l) {
  return N.useMemo(() => {
    const s = xn(n, i), d = s.state ?? o.state ?? "unknown", m = T5(s.state, o.state), f = z5(s.state), p = o.attributes.customized_cleaning === !0, g = N5(m, l, p);
    return {
      phase: m,
      task: f,
      rawState: d,
      cleaningMode: l,
      isCustomizedCleaning: p,
      controls: g
    };
  }, [n, o, i, l]);
}
function M5({
  hass: n,
  entity: o,
  config: i,
  language: l,
  deviceEntities: s,
  children: d
}) {
  const m = N.useMemo(() => th(l), [l]), f = s.get("select", "mop_mode") ?? s.get("select", bn.CLEANING_MODE.key), p = A5(
    or(f ? n.states[f] : void 0).value,
    o.attributes.mop_mode ?? o.attributes.cleaning_mode
  ), g = C5(n, o, s.get("sensor", "state"), p), v = N.useMemo(
    () => ({ hass: n, entity: o, config: i, language: l, isRtl: m, machineState: g, deviceEntities: s }),
    [n, o, i, l, m, g, s]
  );
  return /* @__PURE__ */ _.jsx(gd.Provider, { value: v, children: d });
}
function O5() {
  const n = as();
  return { getStopAction: N.useCallback(() => n.buttons?.find((l) => l.type === "stop")?.action ?? "stop_and_dock", [n.buttons]) };
}
const Cg = "standard", Mg = 2, Og = "1", R5 = ["quiet", "standard", "powerful", "max"], j5 = ["1", "2"];
function Vh(n) {
  return `botslab_room_settings_${n}`;
}
function Vl(n) {
  try {
    const o = localStorage.getItem(Vh(n));
    return o ? JSON.parse(o) : {};
  } catch {
    return {};
  }
}
function D5(n, o) {
  try {
    localStorage.setItem(Vh(n), JSON.stringify(o));
  } catch {
  }
}
function L5({
  hass: n,
  vacuumEntityId: o,
  rooms: i
}) {
  const [l, s] = N.useState(() => ({
    entityId: o,
    configs: Vl(o)
  })), d = l.entityId === o ? l.configs : Vl(o), m = N.useCallback(
    (S, T) => {
      s((C) => {
        const O = C.entityId === o ? C.configs : Vl(o), A = O[S] || {
          suctionLevel: Cg,
          wetnessLevel: Mg,
          cleaningTimes: Og
        }, H = { ...O, [S]: { ...A, ...T } };
        return D5(o, H), fe.debug("RoomSettings", "Updated room config:", S, T), { entityId: o, configs: H };
      });
    },
    [o]
  ), f = N.useCallback(
    (S, T) => {
      m(S, { suctionLevel: T });
    },
    [m]
  ), p = N.useCallback(
    (S, T) => {
      m(S, { wetnessLevel: T });
    },
    [m]
  ), g = N.useCallback(
    (S, T) => {
      m(S, { cleaningTimes: T });
    },
    [m]
  ), v = N.useCallback((S, T) => {
  }, []), b = N.useCallback((S, T) => {
  }, []), k = /* @__PURE__ */ new Map();
  for (const S of i) {
    const T = d[S.id] || {
      suctionLevel: Cg,
      wetnessLevel: Mg,
      cleaningTimes: Og
    };
    k.set(S.id, {
      roomId: S.id,
      roomName: S.name,
      suctionLevel: T.suctionLevel,
      suctionLevelOptions: R5,
      wetnessLevel: T.wetnessLevel,
      wetnessMin: 1,
      wetnessMax: 3,
      cleaningTimes: T.cleaningTimes,
      cleaningTimesOptions: j5,
      mopPressure: null,
      mopPressureOptions: [],
      mopTemperature: null,
      mopTemperatureOptions: [],
      hasEntities: !0
    });
  }
  return {
    roomSettings: k,
    setSuctionLevel: f,
    setWetnessLevel: p,
    setCleaningTimes: g,
    setMopPressure: v,
    setMopTemperature: b
  };
}
const U5 = 4e3;
function Xh() {
  const [n, o] = N.useState(null);
  return N.useEffect(() => {
    if (n === null) return;
    const l = window.setTimeout(() => o(null), U5);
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
  const [i, l] = N.useState([]), s = oh({ selectOptions: n, attributeList: o, rememberedOptions: i });
  return ah(i, s.rememberedOptions) || l(s.rememberedOptions), s;
}
function kn(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function Rg(n) {
  return !Array.isArray(n) || n.length !== 4 || !n.every(kn) ? null : [n[0], n[1], n[2], n[3]];
}
function Y5(n) {
  if (!Array.isArray(n))
    return null;
  const o = [];
  for (const i of n) {
    if (typeof i != "object" || i === null)
      return null;
    const l = i;
    if (!kn(l.vacuum?.x) || !kn(l.vacuum.y) || !kn(l.map?.x) || !kn(l.map.y))
      return null;
    o.push({
      vacuum: { x: l.vacuum.x, y: l.vacuum.y },
      map: { x: l.map.x, y: l.map.y }
    });
  }
  return o.length >= 3 ? o : null;
}
function H5(n) {
  const { top: o, left: i, height: l, width: s, grid_size: d } = n;
  if (!kn(o) || !kn(i) || !kn(l) || !kn(s) || !kn(d) || l <= 0 || s <= 0 || d <= 0)
    return null;
  const m = n.scale === void 0 ? 1 : n.scale;
  if (!kn(m) || m <= 0)
    return null;
  const f = n.padding === void 0 ? [0, 0, 0, 0] : Rg(n.padding), p = n.crop === void 0 ? [0, 0, 0, 0] : Rg(n.crop);
  return !f || !p ? null : { top: o, left: i, height: l, width: s, gridSize: d, scale: m, padding: f, crop: p };
}
function Z5(n) {
  return n === 90 || n === 180 || n === 270 ? n : 0;
}
function B5({
  hass: n,
  mapEntityId: o,
  imageWidth: i,
  imageHeight: l,
  roomNames: s
}) {
  const m = n.states[o]?.attributes;
  return N.useMemo(() => {
    const f = Nd(m?.rooms, s), p = Z5(m?.rotation), g = f5({
      calibrationPoints: Y5(m?.calibration_points),
      dimensions: H5(m ?? {}),
      rooms: f,
      rotation: p,
      imageWidth: i,
      imageHeight: l
    });
    return { rooms: f, rotation: p, transform: g };
  }, [m, i, l, s]);
}
const Ll = /* @__PURE__ */ new Map(), Ul = /* @__PURE__ */ new Map();
function $h() {
  const n = pt(), o = as(), i = Vk(o.language, n.language), l = Ll.get(i), [s, d] = N.useState(l ?? {}), [m, f] = N.useState(l ? i : null);
  return l && m !== i && (f(i), d(l)), N.useEffect(() => {
    if (Ll.has(i)) return;
    let p = !0;
    const g = Ul.get(i) ?? Qk((v) => n.callWS(v), i);
    return Ul.set(i, g), g.then((v) => {
      Ll.set(i, v), Ul.delete(i), p && (f(i), d(v));
    }).catch(() => {
      Ll.set(i, {}), Ul.delete(i), p && (f(i), d({}));
    }), () => {
      p = !1;
    };
  }, [i, n]), s;
}
function ir(n, o) {
  const { t: i } = Be(), l = pt(), { get: s } = Ft(), d = $h();
  if (o) return o;
  const m = n.platform === "attribute" ? void 0 : s(n.platform, n.key), f = m ? l.states[m]?.attributes.friendly_name : void 0;
  return Fk({
    resources: d,
    platform: n.platform,
    key: n.key,
    friendlyName: f,
    chromeLabel: i(n.labelKey)
  });
}
function G5({ deviceName: n, onSettingsClick: o }) {
  const { t: i } = Be(), l = hd(), s = pt(), d = _n(), { get: m } = Ft(), { phase: f, rawState: p } = Qn(), g = $h(), v = Pk(g, p), b = m("sensor", "error_code"), k = b ? s.states[b]?.state : void 0, S = d.attributes.error_code, T = typeof S == "number" && S > 0 ? String(S) : f === "error" ? "in_trouble" : void 0, C = f === "error" || p === "error" ? Ik(g, k ?? T, d.attributes.error_type) : null, O = C ? `${v} — ${C}` : v, A = lt(d.attributes.cleaned_area ?? d.attributes.cleaning_area ?? d.attributes.cleaned_area_sqm, 0), H = lt(d.attributes.cleaning_time ?? d.attributes.cleaning_time_minutes, 0), R = d.attributes.battery ?? d.attributes.battery_level, U = lt(R, 0), B = () => {
    const q = R;
    return Fi(q) ? q >= 80 ? P1 : q >= 60 ? $1 : q >= 20 ? X1 : V1 : null;
  }, Q = lt(d.attributes.cleaning_progress, 0) || lt(d.attributes.drying_progress, 0);
  return /* @__PURE__ */ _.jsxs("div", { className: "header", children: [
    /* @__PURE__ */ _.jsxs("div", { className: "header__top", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "header__title-wrapper", children: [
        /* @__PURE__ */ _.jsx("h2", { className: "header__title", children: n }),
        /* @__PURE__ */ _.jsx("p", { className: `header__status ${C ? "header__status--error" : ""}`, children: O })
      ] }),
      o && /* @__PURE__ */ _.jsx("button", { className: "header__settings-btn", onClick: o, type: "button", "aria-label": "Settings", children: /* @__PURE__ */ _.jsx(y1, {}) })
    ] }),
    p !== "sleeping" && Q > 0 && /* @__PURE__ */ _.jsx("div", { className: "header__progress", children: /* @__PURE__ */ _.jsx("div", { className: "header__progress-bar", children: /* @__PURE__ */ _.jsx("div", { className: "header__progress-fill", style: { width: `${Q}%` } }) }) }),
    /* @__PURE__ */ _.jsxs("div", { className: "header__stats", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ _.jsx("span", { className: "header__stat-icon", children: F1 }),
        /* @__PURE__ */ _.jsxs("span", { className: "header__stat-value", children: [
          A,
          " ",
          l
        ] })
      ] }),
      /* @__PURE__ */ _.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ _.jsx("span", { className: "header__stat-icon", children: I1 }),
        /* @__PURE__ */ _.jsxs("span", { className: "header__stat-value header__stat-value--cleaning-time", children: [
          H,
          " ",
          i("units.minutes")
        ] })
      ] }),
      /* @__PURE__ */ _.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ _.jsx("span", { className: "header__stat-icon", children: B() }),
        /* @__PURE__ */ _.jsxs("span", { className: "header__stat-value", children: [
          U,
          " ",
          i("units.percent")
        ] })
      ] })
    ] })
  ] });
}
function un({ title: n, icon: o, defaultOpen: i = !1, children: l }) {
  const [s, d] = N.useState(i), m = N.useCallback(() => {
    d((f) => !f);
  }, []);
  return /* @__PURE__ */ _.jsxs("div", { className: `accordion ${s ? "accordion--open" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("button", { className: "accordion__header", onClick: m, type: "button", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "accordion__title-wrapper", children: [
        o && /* @__PURE__ */ _.jsx("span", { className: "accordion__icon", children: o }),
        /* @__PURE__ */ _.jsx("span", { className: "accordion__title", children: n })
      ] }),
      /* @__PURE__ */ _.jsx(od, { className: "accordion__chevron" })
    ] }),
    /* @__PURE__ */ _.jsx("div", { className: "accordion__content", children: /* @__PURE__ */ _.jsx("div", { className: "accordion__content-inner", children: l }) })
  ] });
}
function Ph({ checked: n = !1, onChange: o, disabled: i = !1 }) {
  const l = (s) => {
    o && !i && o(s.target.checked);
  };
  return /* @__PURE__ */ _.jsxs("label", { className: `toggle ${i ? "toggle--disabled" : ""}`, children: [
    /* @__PURE__ */ _.jsx("input", { type: "checkbox", className: "toggle__input", checked: n, onChange: l, disabled: i }),
    /* @__PURE__ */ _.jsx("span", { className: "toggle__slider", children: /* @__PURE__ */ _.jsx("span", { className: "toggle__knob" }) })
  ] });
}
function no({
  icon: n,
  label: o,
  selected: i = !1,
  onClick: l,
  size: s = "medium",
  iconStyle: d,
  disabled: m = !1
}) {
  return /* @__PURE__ */ _.jsxs("div", { className: `circular-button ${m ? "circular-button--disabled" : ""}`, children: [
    /* @__PURE__ */ _.jsx(
      "button",
      {
        className: `circular-button__circle circular-button__circle--${s} ${i ? "circular-button__circle--selected" : ""}`,
        onClick: l,
        disabled: m,
        children: typeof n == "string" ? /* @__PURE__ */ _.jsx("span", { className: "circular-button__icon", style: d, children: n }) : n
      }
    ),
    o && /* @__PURE__ */ _.jsx("span", { className: "circular-button__label", children: o })
  ] });
}
function ss({ opened: n, onClose: o, children: i, className: l }) {
  return N.useEffect(() => {
    if (!n) return;
    const s = (d) => {
      d.key === "Escape" && !d.defaultPrevented && o();
    };
    return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
  }, [n, o]), n ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx("div", { className: `modal__backdrop${l ? ` ${l}__backdrop` : ""}`, onClick: o }),
    /* @__PURE__ */ _.jsxs("div", { className: `modal${l ? ` ${l}` : ""}`, role: "dialog", "aria-modal": "true", children: [
      /* @__PURE__ */ _.jsx("div", { className: "modal__handle" }),
      /* @__PURE__ */ _.jsx("div", { className: "modal__content", children: i })
    ] })
  ] }) : null;
}
function Ih({ options: n, value: o, onChange: i, disabled: l = !1 }) {
  return /* @__PURE__ */ _.jsx("div", { className: `segmented-control ${l ? "segmented-control--disabled" : ""}`, children: n.map((s) => /* @__PURE__ */ _.jsx(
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
function K5({ message: n, onClose: o }) {
  return /* @__PURE__ */ _.jsxs("div", { className: "toast", children: [
    /* @__PURE__ */ _.jsx("span", { className: "toast__message", children: n }),
    /* @__PURE__ */ _.jsx("button", { className: "toast__close", onClick: o, "aria-label": "Close", children: "×" })
  ] });
}
class q5 extends N.Component {
  constructor(o) {
    super(o), this.state = { hasError: !1, error: null };
  }
  static getDerivedStateFromError(o) {
    return { hasError: !0, error: o };
  }
  componentDidCatch(o, i) {
    fe.error("Caught error:", o), fe.error("Component stack:", i.componentStack);
  }
  handleRetry = () => {
    this.setState({ hasError: !1, error: null });
  };
  render() {
    return this.state.hasError ? this.props.fallback ? this.props.fallback : /* @__PURE__ */ _.jsx("div", { className: "error-boundary", children: /* @__PURE__ */ _.jsxs("div", { className: "error-boundary__content", children: [
      /* @__PURE__ */ _.jsx("div", { className: "error-boundary__icon", children: "!" }),
      /* @__PURE__ */ _.jsx("h3", { className: "error-boundary__title", children: "Something went wrong" }),
      /* @__PURE__ */ _.jsx("p", { className: "error-boundary__message", children: "The card encountered an error. Try refreshing the page." }),
      /* @__PURE__ */ _.jsx("button", { className: "error-boundary__retry", onClick: this.handleRetry, children: "Try Again" })
    ] }) }) : this.props.children;
  }
}
function V5(n, o) {
  if (n.custom_name && o.includes(n.custom_name)) return n.custom_name;
  if (o.includes(n.name)) return n.name;
  const i = `Map ${n.id}`;
  if (o.includes(i)) return i;
  const l = o.find((s) => s.startsWith(`${n.name} (`) || s.startsWith(`${i} (`));
  return l || (o.length === 1 ? o[0] : n.custom_name || n.name);
}
function Ea(n, o) {
  if (n == null || o === void 0 || o === null) return !1;
  const i = String(n).trim(), l = String(o).trim();
  return i.length > 0 && i === l;
}
function jg(n) {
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
function X5(n) {
  if (!n || typeof n != "object") return !1;
  const o = String(n.code ?? "").toLowerCase(), i = String(n.message ?? "").toLowerCase();
  return o === "unknown_command" || i.includes("unknown command");
}
function $5({ onToast: n, isSwitchingFloor: o = !1, mapEntityId: i }) {
  const { t: l } = Be(), s = _n(), d = pt(), [m, f] = N.useState(!1), [p, g] = N.useState(!1), [v, b] = N.useState(!1), [k, S] = N.useState({}), [T, C] = N.useState(!0), [O, A] = N.useState(null), [H, R] = N.useState({}), [U, B] = N.useState(0), Q = N.useRef(/* @__PURE__ */ new Set()), { get: q } = Ft(), ee = s.attributes, ne = N.useMemo(() => {
    const ie = q($l.selectedMap.platform, $l.selectedMap.key) ?? q("select", "active_floor");
    if (ie) return ie;
    const ce = s.entity_id.replace(/^vacuum\./, "");
    return Object.keys(d.states).find(
      (ue) => ue.startsWith("select.") && (ue.includes(ce) || ce.length === 0) && (ue.endsWith("_selected_map") || ue.endsWith("_active_floor") || ue.includes("selected_map"))
    );
  }, [s.entity_id, q, d.states]), _e = N.useMemo(() => {
    const ie = q("button", "sync_map");
    if (ie) return ie;
    const ce = s.entity_id.replace(/^vacuum\./, "");
    return Object.keys(d.states).find(
      (ue) => ue.startsWith("button.") && ue.includes(ce) && ue.includes("sync_map")
    );
  }, [s.entity_id, q, d.states]), re = xn(d, ne), I = N.useMemo(() => or(re.entity), [re.entity]), W = i ? d.states[i] : void 0, oe = N.useMemo(() => {
    const ie = W?.attributes?.entity_picture;
    return typeof ie != "string" || !ie.trim() ? null : ie.startsWith("data:") || ie.startsWith("http://") || ie.startsWith("https://") ? ie : d.hassUrl ? d.hassUrl(ie) : ie;
  }, [d, W?.attributes?.entity_picture]), J = N.useMemo(() => {
    const ie = jg(W?.attributes?.rooms);
    return ie.length > 0 ? ie : jg(ee.available_rooms ?? ee.rooms);
  }, [ee.available_rooms, ee.rooms, W?.attributes?.rooms]), E = N.useMemo(() => {
    const ie = ee.maps;
    return Array.isArray(ie) && ie.length > 0 ? ie.map((ce, ue) => {
      const ye = ce.id ?? ce.map_id ?? ce.clean_id ?? ue, Se = String(ce.custom_name || ce.name || `Map ${ye}`), ot = typeof ce.custom_name == "string" && ce.custom_name.trim() ? ce.custom_name : null;
      return { id: ye, name: Se, custom_name: ot };
    }).filter((ce) => String(ce.id).trim().length > 0) : I.options.length > 0 ? I.options.map((ce) => ({
      id: ce,
      name: ce
    })) : [];
  }, [ee.maps, I.options]), X = ee.selected_map_id ?? ee.selected_map, G = p || o, le = re.unavailable && E.length === 0, ae = E.length > 1, x = N.useMemo(() => {
    const ie = E.find((ce) => Ea(ce.id, X));
    if (ie) return ie;
    if (I.value)
      return E.find((ce) => ce.name === I.value || ce.custom_name === I.value);
  }, [E, X, I.value]), Y = x?.custom_name || x?.name || I.value || typeof ee.selected_map == "string" && ee.selected_map || l("map_selector.unknown"), F = N.useCallback(() => {
    f(!1), A(null);
  }, []), te = T && typeof d.callWS == "function";
  N.useEffect(() => {
    Q.current.clear(), S({}), R({}), C(!0);
  }, [s.entity_id]), N.useEffect(() => {
    m || S((ie) => {
      let ce = !1;
      const ue = {};
      for (const [ye, Se] of Object.entries(ie))
        Se.status === "unavailable" ? (Q.current.delete(ye), ce = !0) : ue[ye] = Se;
      return ce ? ue : ie;
    });
  }, [m]), N.useEffect(() => {
    if (!m || !ae || !te) return;
    let ie = !1;
    for (const ce of E) {
      const ue = String(ce.id), ye = x ? Ea(ce.id, x.id) : Ea(ce.id, X);
      ye && oe || Q.current.has(ue) || (Q.current.add(ue), d.callWS({
        type: "botslab_vacuum/map_preview",
        entity_id: s.entity_id,
        map_id: ue
      }).then((Se) => {
        if (ie) {
          Q.current.delete(ue);
          return;
        }
        const ot = Se?.status === "ok" || Se?.status === "expired" || Se?.status === "unavailable" ? Se.status : Se?.image ? "ok" : "unavailable", zt = Array.isArray(Se?.rooms) ? Se.rooms.filter((Le) => typeof Le == "string") : [];
        S((Le) => ({
          ...Le,
          [ue]: {
            status: ot,
            image: typeof Se?.image == "string" && Se.image ? Se.image : null,
            rooms: zt,
            room_count: typeof Se?.room_count == "number" ? Se.room_count : zt.length,
            date: typeof Se?.date == "string" ? Se.date : "",
            bookmark: !!Se?.bookmark,
            is_current: !!Se?.is_current
          }
        }));
      }).catch((Se) => {
        if (ie) {
          Q.current.delete(ue);
          return;
        }
        X5(Se) ? C(!1) : fe.debug("MapSelector", `Preview fetch failed for map ${ue}`, Se), S((ot) => ({
          ...ot,
          [ue]: {
            status: "unavailable",
            image: null,
            rooms: [],
            room_count: 0,
            date: "",
            bookmark: !1,
            is_current: ye
          }
        }));
      }));
    }
    return () => {
      ie = !0;
    };
  }, [te, s.entity_id, ae, d, m, oe, E, x, X, U]);
  const se = N.useCallback(
    (ie, ce) => {
      const ue = String(ie.id), ye = k[ue];
      if (ce && oe)
        return {
          status: "ok",
          image: oe,
          rooms: J,
          room_count: J.length,
          date: ye?.date ?? "",
          bookmark: ye?.bookmark ?? !1,
          is_current: !0
        };
      if (ye) return ye;
      if (!te)
        return {
          status: "unavailable",
          image: null,
          rooms: [],
          room_count: 0,
          date: "",
          bookmark: !1,
          is_current: ce
        };
      if (m)
        return {
          status: "loading",
          image: null,
          rooms: [],
          room_count: 0,
          date: "",
          bookmark: !1,
          is_current: ce
        };
    },
    [te, m, oe, J, k]
  ), ve = N.useCallback(
    async (ie) => {
      if (F(), x && Ea(x.id, ie.id))
        return;
      const ce = ie.custom_name || ie.name;
      g(!0), n?.(l("toast.switching_map", { name: ce }));
      try {
        ne && d.states[ne] && I.options.length > 0 ? await d.callService("select", "select_option", {
          entity_id: ne,
          option: V5(ie, I.options)
        }) : await d.callService("botslab_vacuum", "switch_floor_map", {
          entity_id: s.entity_id,
          map_id: String(ie.id)
        });
      } catch (ue) {
        fe.error("MapSelector", "Failed to switch floor map", ue), n?.(l("toast.map_switch_failed"));
      } finally {
        g(!1);
      }
    },
    [s.entity_id, F, d, n, I.options, ne, x, l]
  ), xe = N.useCallback(async () => {
    if (!v) {
      b(!0), S({}), R({}), Q.current.clear(), B((ie) => ie + 1), n?.(l("toast.syncing_map"));
      try {
        _e && d.states[_e] ? await d.callService("button", "press", { entity_id: _e }) : await d.callService("botslab_vacuum", "sync_map", { entity_id: s.entity_id });
      } catch (ie) {
        fe.error("MapSelector", "Failed to sync map", ie), n?.(l("toast.map_sync_failed"));
      } finally {
        window.setTimeout(() => b(!1), 900);
      }
    }
  }, [s.entity_id, d, v, n, _e, l]), Ne = N.useMemo(
    () => O ? E.find((ie) => String(ie.id) === O) ?? null : null,
    [O, E]
  ), ze = N.useCallback(
    (ie, ce) => {
      const ue = [];
      return ie ? ue.push(l("map_selector.active")) : ce?.bookmark && ue.push(l("map_selector.saved")), ce?.date && ue.push(ce.date), ce?.status === "ok" && ce.room_count > 0 ? ue.push(l("map_selector.rooms_count", { count: ce.room_count })) : ce?.status === "loading" ? ue.push(l("map_selector.preview_loading")) : ce?.status === "expired" && ue.push(l("map_selector.preview_expired")), ue;
    },
    [l]
  ), ft = (ie, ce, ue, ye = !1) => {
    const Se = ue?.status === "ok" && ue.image && !H[ie] ? ue.image : null;
    return Se ? /* @__PURE__ */ _.jsx(
      "img",
      {
        src: Se,
        alt: ce,
        className: ye ? "map-selector-modal__stage-img" : "map-selector-modal__thumb-img",
        referrerPolicy: "no-referrer",
        loading: "lazy",
        onError: () => R((ot) => ({ ...ot, [ie]: !0 }))
      }
    ) : ue?.status === "loading" ? /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `map-selector-modal__thumb-fallback ${ye ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: /* @__PURE__ */ _.jsx($u, { size: ye ? 22 : 16, className: "map-selector__spinner" })
      }
    ) : ue?.status === "expired" ? /* @__PURE__ */ _.jsxs(
      "div",
      {
        className: `map-selector-modal__thumb-fallback map-selector-modal__thumb-fallback--expired ${ye ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ _.jsx(v0, { size: ye ? 24 : 16 }),
          ye && /* @__PURE__ */ _.jsx("span", { children: l("map_selector.preview_expired") })
        ]
      }
    ) : /* @__PURE__ */ _.jsxs(
      "div",
      {
        className: `map-selector-modal__thumb-fallback ${ye ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ _.jsx(Wi, { size: ye ? 24 : 16 }),
          ye && /* @__PURE__ */ _.jsx("span", { children: l("map_selector.preview_unavailable") })
        ]
      }
    );
  };
  return /* @__PURE__ */ _.jsxs("div", { className: "map-selector", children: [
    /* @__PURE__ */ _.jsxs("div", { className: "map-selector__bar", children: [
      /* @__PURE__ */ _.jsx("div", { className: "map-selector__picker", children: /* @__PURE__ */ _.jsxs(
        "button",
        {
          className: `map-selector__button ${m ? "map-selector__button--open" : ""} ${le ? "map-selector__button--disabled" : ""} ${ae ? "" : "map-selector__button--static"}`,
          onClick: () => ae && !le && !p && f((ie) => !ie),
          type: "button",
          disabled: le || !ae,
          "aria-expanded": ae ? m : void 0,
          "aria-haspopup": ae ? "dialog" : void 0,
          children: [
            /* @__PURE__ */ _.jsx("span", { className: "map-selector__icon", children: G ? /* @__PURE__ */ _.jsx($u, { size: 15, className: "map-selector__spinner" }) : /* @__PURE__ */ _.jsx(Wi, { size: 15 }) }),
            /* @__PURE__ */ _.jsx("span", { className: "map-selector__label", children: p ? l("map_selector.switching") : Y }),
            ae && /* @__PURE__ */ _.jsx(
              od,
              {
                size: 15,
                className: `map-selector__chevron ${m ? "map-selector__chevron--open" : ""}`
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: `map-selector__sync-btn ${v ? "map-selector__sync-btn--syncing" : ""}`,
          onClick: () => {
            xe();
          },
          type: "button",
          disabled: v,
          "aria-label": l("map_selector.sync_map"),
          title: l("map_selector.sync_map"),
          children: /* @__PURE__ */ _.jsx(u1, { size: 15, className: v ? "map-selector__spinner" : void 0 })
        }
      )
    ] }),
    ae && /* @__PURE__ */ _.jsx(ss, { opened: m, onClose: F, className: "map-selector-modal", children: Ne ? (() => {
      const ie = String(Ne.id), ce = Ne.custom_name || Ne.name, ue = x ? Ea(Ne.id, x.id) : Ea(Ne.id, X), ye = se(Ne, ue), Se = ze(ue, ye);
      return /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__body", children: [
        /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__header", children: [
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "map-selector-modal__icon-btn",
              onClick: () => A(null),
              "aria-label": l("map_selector.back"),
              children: /* @__PURE__ */ _.jsx(Jb, { size: 18 })
            }
          ),
          /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__title-wrap", children: [
            /* @__PURE__ */ _.jsx("h3", { className: "map-selector-modal__title", children: ce }),
            Se.length > 0 && /* @__PURE__ */ _.jsx("p", { className: "map-selector-modal__subtitle", children: Se.join(" · ") })
          ] }),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "map-selector-modal__icon-btn",
              onClick: F,
              "aria-label": l("map_selector.close"),
              children: /* @__PURE__ */ _.jsx(Xo, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__inspect", children: [
          /* @__PURE__ */ _.jsx("div", { className: "map-selector-modal__stage", children: ft(ie, ce, ye, !0) }),
          /* @__PURE__ */ _.jsx("div", { className: "map-selector-modal__rooms-line", children: ye?.rooms && ye.rooms.length > 0 ? ye.rooms.join(" · ") : ye?.status === "expired" ? l("map_selector.preview_expired") : l("map_selector.no_rooms_named") }),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: `map-selector-modal__primary-cta ${ue ? "map-selector-modal__primary-cta--active" : ""}`,
              disabled: ue || p,
              onClick: () => {
                ve(Ne);
              },
              children: ue ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                /* @__PURE__ */ _.jsx(Xu, { size: 16 }),
                /* @__PURE__ */ _.jsx("span", { children: l("map_selector.currently_active") })
              ] }) : /* @__PURE__ */ _.jsx("span", { children: l("map_selector.switch_to_map") })
            }
          )
        ] })
      ] });
    })() : /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__body", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__header", children: [
        /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__title-wrap", children: [
          /* @__PURE__ */ _.jsx("h3", { className: "map-selector-modal__title", children: l("map_selector.title") }),
          /* @__PURE__ */ _.jsx("p", { className: "map-selector-modal__subtitle", children: l("map_selector.floors_count", { count: E.length }) })
        ] }),
        /* @__PURE__ */ _.jsx(
          "button",
          {
            type: "button",
            className: "map-selector-modal__icon-btn",
            onClick: F,
            "aria-label": l("map_selector.close"),
            children: /* @__PURE__ */ _.jsx(Xo, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ _.jsx("div", { className: "map-selector-modal__list", role: "listbox", "aria-label": l("map_selector.title"), children: E.map((ie) => {
        const ce = String(ie.id), ue = x ? Ea(ie.id, x.id) : Ea(ie.id, X), ye = ie.custom_name || ie.name, Se = se(ie, ue), ot = ze(ue, Se), zt = Se?.status === "expired";
        return /* @__PURE__ */ _.jsxs(
          "div",
          {
            className: `map-selector-modal__item ${ue ? "map-selector-modal__item--selected" : ""} ${zt ? "map-selector-modal__item--expired" : ""}`,
            children: [
              /* @__PURE__ */ _.jsx(
                "button",
                {
                  type: "button",
                  className: "map-selector-modal__thumb-btn",
                  onClick: () => A(ce),
                  "aria-label": `${l("map_selector.inspect_map")}: ${ye}`,
                  children: ft(ce, ye, Se, !1)
                }
              ),
              /* @__PURE__ */ _.jsxs(
                "button",
                {
                  type: "button",
                  className: "map-selector-modal__select-btn",
                  onClick: () => {
                    ve(ie);
                  },
                  role: "option",
                  "aria-selected": ue,
                  children: [
                    /* @__PURE__ */ _.jsx("span", { className: "map-selector-modal__item-name", children: ye }),
                    ot.length > 0 && /* @__PURE__ */ _.jsx("span", { className: "map-selector-modal__item-meta", children: ot.join(" · ") })
                  ]
                }
              ),
              /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__item-actions", children: [
                ue && /* @__PURE__ */ _.jsx(Xu, { size: 16, className: "map-selector-modal__item-check" }),
                /* @__PURE__ */ _.jsx(
                  "button",
                  {
                    type: "button",
                    className: "map-selector-modal__inspect-btn",
                    onClick: () => A(ce),
                    "aria-label": `${l("map_selector.inspect_map")}: ${ye}`,
                    title: l("map_selector.inspect_map"),
                    children: /* @__PURE__ */ _.jsx(Q0, { size: 15 })
                  }
                )
              ] })
            ]
          },
          ce
        );
      }) })
    ] }) })
  ] });
}
function P5({
  cleaningMode: n,
  onClick: o,
  onRepeatClick: i,
  repeatCount: l = 1
}) {
  const { t: s } = Be(), { phase: d, isCustomizedCleaning: m } = Qn(), p = d === "cleaning" || d === "paused", g = (k) => m ? Qg : lh(k) || Iu, v = (k) => m ? s("customize.title") : ih(k, s) || s("cleaning_mode.custom"), b = (k) => {
    k.stopPropagation(), i?.();
  };
  return /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-button-wrapper", children: [
    /* @__PURE__ */ _.jsxs("button", { onClick: o, className: "cleaning-mode-button", type: "button", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-button__content", children: [
        /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-button__icon", children: g(n) }),
        /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-button__text", children: v(n) })
      ] }),
      /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-button__arrow", children: "›" })
    ] }),
    i && /* @__PURE__ */ _.jsxs(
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
var eo = function(n, o) {
  return Number(n.toFixed(o));
}, I5 = function(n, o) {
  return o;
}, He = function(n, o, i) {
  i && typeof i == "function" && i(n, o);
}, F5 = function(n) {
  return -Math.cos(n * Math.PI) / 2 + 0.5;
}, Q5 = function(n) {
  return n;
}, W5 = function(n) {
  return n * n;
}, J5 = function(n) {
  return n * (2 - n);
}, eT = function(n) {
  return n < 0.5 ? 2 * n * n : -1 + (4 - 2 * n) * n;
}, tT = function(n) {
  return n * n * n;
}, nT = function(n) {
  return --n * n * n + 1;
}, aT = function(n) {
  return n < 0.5 ? 4 * n * n * n : (n - 1) * (2 * n - 2) * (2 * n - 2) + 1;
}, oT = function(n) {
  return n * n * n * n;
}, iT = function(n) {
  return 1 - --n * n * n * n;
}, rT = function(n) {
  return n < 0.5 ? 8 * n * n * n * n : 1 - 8 * --n * n * n * n;
}, lT = function(n) {
  return n * n * n * n * n;
}, sT = function(n) {
  return 1 + --n * n * n * n * n;
}, cT = function(n) {
  return n < 0.5 ? 16 * n * n * n * n * n : 1 + 16 * --n * n * n * n * n;
}, Fh = {
  easeOut: F5,
  linear: Q5,
  easeInQuad: W5,
  easeOutQuad: J5,
  easeInOutQuad: eT,
  easeInCubic: tT,
  easeOutCubic: nT,
  easeInOutCubic: aT,
  easeInQuart: oT,
  easeOutQuart: iT,
  easeInOutQuart: rT,
  easeInQuint: lT,
  easeOutQuint: sT,
  easeInOutQuint: cT
}, Qh = function(n) {
  typeof n == "number" && cancelAnimationFrame(n);
}, Sn = function(n) {
  n.mounted && (Qh(n.animation), n.isAnimating = !1, n.animation = null, n.velocity = null);
};
function Wh(n, o, i, l) {
  if (n.mounted) {
    var s = (/* @__PURE__ */ new Date()).getTime(), d = 1;
    Sn(n), n.animation = function() {
      if (!n.mounted)
        return Qh(n.animation);
      var m = (/* @__PURE__ */ new Date()).getTime() - s, f = m / i, p = Fh[o], g = p(f);
      m >= i ? (l(d), n.animation = null) : n.animation && (l(g), requestAnimationFrame(n.animation));
    }, requestAnimationFrame(n.animation);
  }
}
function uT(n) {
  var o = n.scale, i = n.positionX, l = n.positionY;
  return !(Number.isNaN(o) || Number.isNaN(i) || Number.isNaN(l));
}
function Oa(n, o, i, l) {
  var s = uT(o);
  if (!(!n.mounted || !s)) {
    var d = n.setState, m = n.state, f = m.scale, p = m.positionX, g = m.positionY, v = o.scale - f, b = o.positionX - p, k = o.positionY - g;
    i === 0 ? d(o.scale, o.positionX, o.positionY) : Wh(n, l, i, function(S) {
      S !== 1 ? n.isAnimating = !0 : n.isAnimating = !1;
      var T = f + v * S, C = p + b * S, O = g + k * S;
      d(T, C, O);
    });
  }
}
function dT(n, o, i) {
  var l = n.offsetWidth, s = n.offsetHeight, d = o.offsetWidth, m = o.offsetHeight, f = d * i, p = m * i, g = l - f, v = s - p;
  return {
    wrapperWidth: l,
    wrapperHeight: s,
    newContentWidth: f,
    newDiffWidth: g,
    newContentHeight: p,
    newDiffHeight: v
  };
}
var mT = function(n, o, i, l, s, d, m) {
  var f = n > o ? i * (m ? 0.5 : 1) : 0, p = l > s ? d * (m ? 0.5 : 1) : 0, g = n - o - f, v = f, b = l - s - p, k = p;
  return {
    minPositionX: g,
    maxPositionX: v,
    minPositionY: b,
    maxPositionY: k,
    scaleWidthFactor: f,
    scaleHeightFactor: p
  };
}, Md = function(n, o) {
  var i = n.wrapperComponent, l = n.contentComponent, s = n.setup, d = s.centerZoomedOut, m = s.disablePadding;
  if (!i || !l)
    throw new Error("Components are not mounted");
  var f = dT(i, l, o), p = f.wrapperWidth, g = f.wrapperHeight, v = f.newContentWidth, b = f.newContentHeight, k = f.newDiffWidth, S = f.newDiffHeight, T = mT(p, v, k, g, b, S, !!d), C = p >= v && g >= b;
  m && C && !d && (T.minPositionX = 0, T.maxPositionX = 0, T.minPositionY = 0, T.maxPositionY = 0);
  var O = n.setup, A = O.minPositionX, H = O.maxPositionX, R = O.minPositionY, U = O.maxPositionY;
  return A != null && (T.minPositionX = p * (1 - o) + A * o), H != null && (T.maxPositionX = H * o), R != null && (T.minPositionY = g * (1 - o) + R * o), U != null && (T.maxPositionY = U * o), T;
}, er = function(n, o, i, l) {
  return l ? n < o ? eo(o, 2) : n > i ? eo(i, 2) : eo(n, 2) : eo(n, 2);
}, Io = function(n, o) {
  var i = Md(n, o);
  return n.bounds = i, i;
};
function rr(n, o, i, l, s, d, m) {
  var f = i.minPositionX, p = i.minPositionY, g = i.maxPositionX, v = i.maxPositionY, b = 0, k = 0;
  m && (b = s, k = d);
  var S = er(n, f - b, g + b, l), T = er(o, p - k, v + k, l);
  return { x: S, y: T };
}
function cs(n, o, i, l, s, d) {
  var m = n.state, f = m.scale, p = m.positionX, g = m.positionY, v = l - f;
  if (typeof o != "number" || typeof i != "number")
    return console.error("Mouse X and Y position were not provided!"), { x: p, y: g };
  var b = p - o * v, k = g - i * v, S = rr(b, k, s, d, 0, 0, null);
  return S;
}
var Dg = 1e-7;
function lr(n, o, i, l, s) {
  var d = s ? l : 0, m = Math.max(o - d, Dg), f = i + d;
  return !Number.isNaN(i) && n >= f ? f : !Number.isNaN(o) && n <= m ? m : Math.max(n, Dg);
}
var Lg = function(n, o) {
  var i = n.setup.panning.excluded, l = n.isInitialized, s = n.wrapperComponent, d = o.target, m = "shadowRoot" in d && "composedPath" in o, f = m ? o.composedPath().some(function(v) {
    return v instanceof Element ? s?.contains(v) : !1;
  }) : s?.contains(d), p = l && d && f;
  if (!p)
    return !1;
  var g = sr(d, i);
  return !(g || d.getAttribute("draggable") === "true" || d.getAttribute("contenteditable") === "true" || d.isContentEditable);
}, Ug = function(n) {
  var o = n.isInitialized, i = n.isPanning, l = n.setup, s = l.panning.disabled, d = o && i && !s;
  return !!d;
}, fT = function(n, o) {
  var i = n.state, l = i.positionX, s = i.positionY;
  n.isPanning = !0;
  var d = o.clientX, m = o.clientY;
  n.startCoords = { x: d - l, y: m - s };
}, _T = function(n, o) {
  var i = o.touches, l = n.state, s = l.positionX, d = l.positionY;
  n.isPanning = !0;
  var m = i.length === 1;
  if (m) {
    var f = i[0].clientX, p = i[0].clientY;
    n.startCoords = { x: f - s, y: p - d };
  }
};
function pT(n) {
  var o = n.state, i = o.positionX, l = o.positionY, s = o.scale, d = n.setup, m = d.disabled, f = d.limitToBounds, p = d.centerZoomedOut, g = n.wrapperComponent;
  if (!(m || !g || !n.bounds)) {
    var v = n.bounds, b = v.maxPositionX, k = v.minPositionX, S = v.maxPositionY, T = v.minPositionY, C = i > b || i < k, O = l > S || l < T, A = i > b ? g.offsetWidth : n.setup.minPositionX || 0, H = l > S ? g.offsetHeight : n.setup.minPositionY || 0, R = cs(n, A, H, s, n.bounds, f || p), U = R.x, B = R.y;
    return {
      scale: s,
      positionX: C ? U : i,
      positionY: O ? B : l
    };
  }
}
function Jh(n, o, i, l, s) {
  var d = n.setup.limitToBounds, m = n.wrapperComponent, f = n.bounds, p = n.state, g = p.scale, v = p.positionX, b = p.positionY;
  if (!(m === null || f === null || o === v && i === b)) {
    var k = rr(o, i, f, d, l, s, m), S = k.x, T = k.y;
    n.setState(g, S, T);
  }
}
var gT = function(n, o, i) {
  var l = n.startCoords, s = n.state, d = n.setup.panning, m = d.lockAxisX, f = d.lockAxisY, p = s.positionX, g = s.positionY;
  if (!l)
    return { x: p, y: g };
  var v = o - l.x, b = i - l.y, k = m ? p : v, S = f ? g : b;
  return { x: k, y: S };
}, Aa = function(n, o, i) {
  var l = n.setup, s = n.state, d = l.minScale, m = l.disablePadding, f = l.centerZoomedOut, p = i ?? s.scale;
  return o > 0 && p >= d && !m && !f ? o : 0;
}, Ta;
(function(n) {
  n.TRACK_PAD = "track_pad", n.MOUSE = "mouse", n.TOUCH = "touch";
})(Ta || (Ta = {}));
var hT = function(n) {
  var o = n.mounted, i = n.wrapperComponent, l = n.contentComponent, s = n.setup, d = s.disabled, m = s.velocityAnimation, f = s.limitToBounds, p = n.state.scale, g = m.disabled;
  if (g || d || !o || !i || !l)
    return !1;
  if (!f)
    return !0;
  var v = i.offsetWidth < l.offsetWidth * p || i.offsetHeight < l.offsetHeight * p;
  return v;
}, vT = function(n) {
  var o = n.mounted, i = n.velocity, l = n.bounds, s = n.setup, d = s.disabled, m = s.velocityAnimation, f = m.disabled, p = !f && !d && o;
  return !(!p || !i || !l);
};
function yT(n, o) {
  var i = n.setup.velocityAnimation, l = i.animationTime, s = i.maxAnimationTime, d = i.inertia;
  return Math.min(l * Math.max(1, Math.abs(o / d)), s);
}
function Yg(n, o, i, l, s, d, m, f, p, g) {
  if (s) {
    if (o > m && i > m) {
      var v = m + (n - m) * g;
      return v > p ? p : v < m ? m : v;
    }
    if (o < d && i < d) {
      var v = d + (n - d) * g;
      return v < f ? f : v > d ? d : v;
    }
  }
  return l ? o : er(n, d, m, s);
}
function bT(n) {
  var o = 1, i = n.offsetWidth / window.innerWidth;
  return Number.isNaN(i) ? o : Math.min(o, i);
}
var Hu = function(n, o, i) {
  var l = 0, s = n * i;
  return Number.isNaN(s) ? l : n < 0 ? Math.max(s, -o) : Math.min(s, o);
};
function kT(n, o, i) {
  var l, s, d = hT(n);
  if (d) {
    var m = n.lastMousePosition, f = n.velocityTime, p = n.setup, g = n.wrapperComponent, v = p.velocityAnimation, b = v.maxStrengthMouse, k = v.maxStrengthTouch, S = v.sensitivityTouch, T = v.sensitivityMouse, C = Date.now();
    if (m && f && g) {
      var O = bT(g), A = (l = {}, l[Ta.TOUCH] = S, l[Ta.MOUSE] = T, l)[i], H = (s = {}, s[Ta.TOUCH] = k, s[Ta.MOUSE] = b, s)[i], R = o.x - m.x, U = o.y - m.y, B = Hu(R / O, H, A), Q = Hu(U / O, H, A), q = C - f, ee = R * R + U * U, ne = Hu(Math.sqrt(ee) / q, H, A);
      n.velocity = { velocityX: B, velocityY: Q, total: ne };
    }
    n.lastMousePosition = o, n.velocityTime = C;
  }
}
function ST(n) {
  var o = n.velocity, i = n.bounds, l = n.setup, s = n.wrapperComponent, d = vT(n);
  if (!(!d || !o || !i || !s)) {
    var m = o.velocityX, f = o.velocityY, p = o.total, g = i.maxPositionX, v = i.minPositionX, b = i.maxPositionY, k = i.minPositionY, S = l.limitToBounds, T = l.autoAlignment, C = l.zoomAnimation, O = l.panning, A = O.lockAxisY, H = O.lockAxisX, R = C.animationType, U = T.sizeX, B = T.sizeY, Q = T.velocityAlignmentTime, q = Q, ee = yT(n, p), ne = Math.max(ee, q), _e = Aa(n, U), re = Aa(n, B), I = _e * s.offsetWidth / 100, W = re * s.offsetHeight / 100, oe = g + I, J = v - I, E = b + W, X = k - W, G = n.state, le = (/* @__PURE__ */ new Date()).getTime();
    Wh(n, R, ne, function(ae) {
      var x = n.state, Y = x.scale, F = x.positionX, te = x.positionY, se = (/* @__PURE__ */ new Date()).getTime() - le, ve = se / q, xe = Fh[T.animationType], Ne = 1 - xe(Math.min(1, ve)), ze = 1 - ae, ft = F + m * ze, ie = te + f * ze, ce = Yg(ft, G.positionX, F, H, S, v, g, J, oe, Ne), ue = Yg(ie, G.positionY, te, A, S, k, b, X, E, Ne);
      if (F !== ft || te !== ie) {
        n.setState(Y, ce, ue);
        var ye = n.props.onPanning;
        ye && ye(De(n), {});
      }
    });
  }
}
function Hg(n, o) {
  var i = n.state, l = i.scale, s = i.positionX, d = i.positionY;
  n.panStartPosition = { x: s, y: d }, Sn(n), Io(n, l), window.TouchEvent !== void 0 && o instanceof TouchEvent ? _T(n, o) : fT(n, o);
}
function ev(n, o) {
  var i = n.state.scale, l = n.setup, s = l.minScale, d = l.autoAlignment, m = d.disabled, f = d.sizeX, p = d.sizeY, g = d.animationTime, v = d.animationType, b = m || i < s || !f && !p;
  if (!b) {
    var k = pT(n);
    k && Oa(n, k, g, v);
  }
}
function Zg(n, o, i, l) {
  var s = n.startCoords, d = n.setup, m = d.autoAlignment, f = m.sizeX, p = m.sizeY;
  if (s) {
    var g = gT(n, o, i), v = g.x, b = g.y, k = Aa(n, f), S = Aa(n, p);
    kT(n, { x: v, y: b }, l), Jh(n, v, b, k, S);
  }
}
function xT(n, o) {
  if (n.isPanning) {
    var i = n.velocity, l = n.wrapperComponent, s = n.contentComponent;
    n.isPanning = !1;
    var d = n.state, m = d.positionX, f = d.positionY, p = d.scale, g = n.panStartPosition;
    if (n.panStartPosition = null, g) {
      var v = m - g.x, b = f - g.y;
      if (v * v + b * b <= 25)
        return;
    }
    n.isAnimating = !1, n.animation = null;
    var k = l?.offsetWidth || 0, S = l?.offsetHeight || 0, T = (s?.offsetWidth || 0) * p, C = (s?.offsetHeight || 0) * p, O = !n.setup.limitToBounds || k < T || S < C, A = !o && i && i.total > 0.1 && O;
    A ? ST(n) : ev(n);
  }
}
function Od(n, o, i, l) {
  var s = n.setup, d = s.minScale, m = s.maxScale, f = s.limitToBounds, p = lr(eo(o, 2), d, m, 0, !1), g = Io(n, p), v = cs(n, i, l, p, g, f), b = v.x, k = v.y;
  return { scale: p, positionX: b, positionY: k };
}
function Rd(n, o, i) {
  var l = n.state.scale, s = n.wrapperComponent, d = n.setup, m = d.minScale, f = d.maxScale, p = d.limitToBounds, g = d.zoomAnimation, v = g.disabled, b = g.animationTime, k = g.animationType, S = l >= m && l <= f, T = v || S;
  if ((l >= 1 || p) && ev(n), !(T || !s || !n.mounted)) {
    var C = o || s.offsetWidth / 2, O = i || s.offsetHeight / 2, A = l < m ? m : f, H = Od(n, A, C, O);
    H && Oa(n, H, b, k);
  }
}
var mn = function() {
  return mn = Object.assign || function(o) {
    for (var i, l = 1, s = arguments.length; l < s; l++) {
      i = arguments[l];
      for (var d in i) Object.prototype.hasOwnProperty.call(i, d) && (o[d] = i[d]);
    }
    return o;
  }, mn.apply(this, arguments);
};
function Bg(n, o, i) {
  for (var l = 0, s = o.length, d; l < s; l++)
    (d || !(l in o)) && (d || (d = Array.prototype.slice.call(o, 0, l)), d[l] = o[l]);
  return n.concat(d || Array.prototype.slice.call(o));
}
var Zu = {
  scale: 1,
  positionX: 0,
  positionY: 0
}, Ja = {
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
}, td = {
  wrapperClass: "react-transform-wrapper",
  contentClass: "react-transform-component"
}, tv = function(n) {
  var o, i, l, s, d, m, f, p, g, v = Math.max((o = n.minScale) !== null && o !== void 0 ? o : Ja.minScale, 1e-7), b = (i = n.maxScale) !== null && i !== void 0 ? i : Ja.maxScale, k = (l = n.initialScale) !== null && l !== void 0 ? l : Zu.scale, S = Math.min(Math.max(k, v), b), T = er((s = n.initialPositionX) !== null && s !== void 0 ? s : Zu.positionX, (d = n.minPositionX) !== null && d !== void 0 ? d : -1 / 0, (m = n.maxPositionX) !== null && m !== void 0 ? m : 1 / 0, n.minPositionX != null || n.maxPositionX != null), C = er((f = n.initialPositionY) !== null && f !== void 0 ? f : Zu.positionY, (p = n.minPositionY) !== null && p !== void 0 ? p : -1 / 0, (g = n.maxPositionY) !== null && g !== void 0 ? g : 1 / 0, n.minPositionY != null || n.maxPositionY != null);
  return {
    previousScale: S,
    scale: S,
    positionX: T,
    positionY: C
  };
}, Gg = function(n) {
  var o = mn({}, Ja);
  return Object.keys(n).forEach(function(i) {
    var l = i, s = typeof n[l] < "u", d = typeof Ja[l] < "u";
    if (d && s) {
      var m = Object.prototype.toString.call(Ja[l]), f = m === "[object Object]", p = m === "[object Array]";
      f ? o[l] = mn(mn({}, Ja[l]), n[l]) : p ? o[l] = Bg(Bg([], Ja[l], !0), n[l]) : o[l] = n[l];
    }
  }), o.minScale <= 0 && (o.minScale = 1e-7), o;
}, nv = function(n, o, i) {
  var l = n.state.scale, s = n.wrapperComponent, d = n.setup, m = d.maxScale, f = d.minScale, p = d.zoomAnimation, g = d.smooth, v = p.size;
  if (!s)
    throw new Error("Wrapper is not mounted");
  var b = g ? l * Math.exp(o * i) : l + o * i, k = lr(eo(b, 3), f, m, v, !1);
  return k;
};
function av(n, o, i, l, s) {
  var d, m, f = n.wrapperComponent, p = n.state, g = p.scale, v = p.positionX, b = p.positionY, k = n.setup.zoomAnimation;
  if (!f)
    return console.error("No WrapperComponent found");
  var S = k.disabled ? 0 : l, T = f.offsetWidth, C = f.offsetHeight, O = (T / 2 - v) / g, A = (C / 2 - b) / g, H = nv(n, o, i), R = Od(n, H, O, A);
  if (!R)
    return console.error("Error during zoom event. New transformation state was not calculated.");
  var U = n.props, B = U.onZoomStart, Q = U.onZoom, q = U.onZoomStop, ee = new MouseEvent("mousemove", { bubbles: !0 }), ne = De(n);
  He(ne, ee, B), He(ne, ee, Q), Oa(n, R, S, s);
  var _e = (m = (d = f.ownerDocument) === null || d === void 0 ? void 0 : d.defaultView) !== null && m !== void 0 ? m : typeof window < "u" ? window : null;
  _e && _e.setTimeout(function() {
    n.mounted && He(De(n), ee, q);
  }, S);
}
function ov(n, o, i, l) {
  var s, d, m = n.setup, f = n.wrapperComponent, p = n.contentComponent, g = m.limitToBounds, v = m.centerOnInit, b = tv(n.props), k = n.state, S = k.scale, T = k.positionX, C = k.positionY;
  if (f) {
    var O = b.positionX, A = b.positionY;
    if (v && p) {
      var H = jd(b.scale, f, p);
      O = H.positionX, A = H.positionY;
    }
    var R = Md(n, b.scale), U = rr(O, A, R, g, 0, 0, f), B = {
      scale: b.scale,
      positionX: U.x,
      positionY: U.y
    };
    if (!(S === b.scale && T === b.positionX && C === b.positionY)) {
      l?.();
      var Q = n.props, q = Q.onZoomStart, ee = Q.onZoom, ne = Q.onZoomStop, _e = new MouseEvent("mousemove", { bubbles: !0 }), re = De(n);
      He(re, _e, q), He(re, _e, ee), Oa(n, B, o, i);
      var I = (d = (s = f.ownerDocument) === null || s === void 0 ? void 0 : s.defaultView) !== null && d !== void 0 ? d : typeof window < "u" ? window : null;
      I && I.setTimeout(function() {
        n.mounted && He(De(n), _e, ne);
      }, o);
    }
  }
}
function wT(n, o, i, l) {
  var s = n.getBoundingClientRect(), d = o.getBoundingClientRect(), m = i.getBoundingClientRect(), f = d.x * l.scale, p = d.y * l.scale;
  return {
    x: (s.x - m.x + f) / l.scale,
    y: (s.y - m.y + p) / l.scale
  };
}
function ET(n, o, i, l, s) {
  l === void 0 && (l = 0), s === void 0 && (s = 0);
  var d = n.wrapperComponent, m = n.contentComponent, f = n.state, p = n.setup, g = p.limitToBounds, v = p.minScale, b = p.maxScale;
  if (!d || !m)
    return f;
  var k = d.getBoundingClientRect(), S = o.getBoundingClientRect(), T = wT(o, d, m, f), C = T.x, O = T.y, A = S.width / f.scale, H = S.height / f.scale, R = d.offsetWidth / A, U = d.offsetHeight / H, B = lr(i || Math.min(R, U), v, b, 0, !1), Q = (k.width - A * B) / 2, q = (k.height - H * B) / 2, ee = (k.left - C) * B + Q + l, ne = (k.top - O) * B + q + s, _e = Md(n, B), re = rr(ee, ne, _e, g, 0, 0, d), I = re.x, W = re.y;
  return { positionX: I, positionY: W, scale: B };
}
var TT = function(n) {
  return function(o, i, l) {
    o === void 0 && (o = 0.5), i === void 0 && (i = 300), l === void 0 && (l = "easeOut"), av(n, 1, o, i, l);
  };
}, zT = function(n) {
  return function(o, i, l) {
    o === void 0 && (o = 0.5), i === void 0 && (i = 300), l === void 0 && (l = "easeOut"), av(n, -1, o, i, l);
  };
}, NT = function(n) {
  return function(o, i, l, s, d) {
    s === void 0 && (s = 300), d === void 0 && (d = "easeOut");
    var m = n.state, f = m.positionX, p = m.positionY, g = m.scale, v = n.wrapperComponent, b = n.contentComponent, k = n.setup.disabled;
    if (!(k || !v || !b)) {
      var S = {
        positionX: Number.isNaN(o) ? f : o,
        positionY: Number.isNaN(i) ? p : i,
        scale: Number.isNaN(l) ? g : l
      };
      Oa(n, S, s, d);
    }
  };
}, AT = function(n) {
  return function(o, i) {
    o === void 0 && (o = 200), i === void 0 && (i = "easeOut"), ov(n, o, i);
  };
}, CT = function(n) {
  return function(o, i, l) {
    i === void 0 && (i = 200), l === void 0 && (l = "easeOut");
    var s = n.state, d = n.wrapperComponent, m = n.contentComponent;
    if (d && m) {
      var f = jd(o || s.scale, d, m);
      Oa(n, f, i, l);
    }
  };
}, MT = function(n) {
  return function(o, i, l, s, d, m) {
    l === void 0 && (l = 600), s === void 0 && (s = "easeOut"), d === void 0 && (d = 0), m === void 0 && (m = 0), Sn(n);
    var f = n.wrapperComponent, p = typeof o == "string" ? document.getElementById(o) : o;
    if (f && p && f.contains(p)) {
      var g = ET(n, p, i, d, m);
      Oa(n, g, l, s);
    }
  };
}, es = function(n) {
  return {
    instance: n,
    state: n.state,
    zoomIn: TT(n),
    zoomOut: zT(n),
    setTransform: NT(n),
    resetTransform: AT(n),
    centerView: CT(n),
    zoomToElement: MT(n)
  };
}, iv = function(n) {
  return {
    instance: n,
    state: n.state
  };
}, De = function(n) {
  var o = {};
  return Object.assign(o, iv(n)), Object.assign(o, es(n)), o;
}, Bu = !1;
function Gu() {
  try {
    var n = {
      get passive() {
        return Bu = !0, !1;
      }
    };
    return n;
  } catch {
    return Bu = !1, Bu;
  }
}
var Yl = ".".concat(td.wrapperClass), sr = function(n, o) {
  return o.some(function(i) {
    return n.matches("".concat(Yl, " ").concat(i, ", ").concat(Yl, " .").concat(i, ", ").concat(Yl, " ").concat(i, " *, ").concat(Yl, " .").concat(i, " *"));
  });
}, tr = function(n) {
  n && clearTimeout(n);
}, OT = function(n) {
  return Number.parseFloat(n.toFixed(8));
}, rv = function(n, o, i) {
  var l = OT(i);
  return "translate(".concat(n, "px, ").concat(o, "px) scale(").concat(l, ")");
}, jd = function(n, o, i) {
  var l = i.offsetWidth * n, s = i.offsetHeight * n, d = (o.offsetWidth - l) / 2, m = (o.offsetHeight - s) / 2;
  return {
    scale: n,
    positionX: d,
    positionY: m
  };
};
function RT(n, o) {
  n != null && (typeof n == "function" ? n(o) : n.current = o);
}
function jT(n) {
  return function(o) {
    n.forEach(function(i) {
      typeof i == "function" ? i(o) : i != null && (i.current = o);
    });
  };
}
var lv = function(n, o) {
  var i = n.setup.wheel, l = i.disabled, s = i.wheelDisabled, d = i.touchPadDisabled, m = i.excluded, f = n.isInitialized, p = n.isPanning, g = o.target, v = f && !p && !l && g;
  if (!v || s && !o.ctrlKey || d && o.ctrlKey)
    return !1;
  var b = sr(g, m);
  if (b)
    return !1;
  var k = n.isPressingKeys(n.setup.wheel.activationKeys);
  return !!k;
}, DT = function(n, o) {
  var i = n.setup, l = i.disabled, s = i.trackPadPanning, d = s.activationKeys, m = s.excluded;
  if (!n.wrapperComponent || !n.contentComponent || l || s.disabled || o.ctrlKey)
    return !1;
  var f = lv(n, o);
  if (f)
    return !1;
  var p = o.target, g = sr(p, m);
  if (g)
    return !1;
  var v = n.isPressingKeys(d);
  return !!v;
}, LT = function(n) {
  return n ? n.deltaY < 0 ? 1 : -1 : 0;
};
function UT(n, o) {
  var i = LT(n), l = I5(o, i);
  return l;
}
function sv(n, o, i) {
  var l = o.getBoundingClientRect(), s = 0, d = 0;
  if ("clientX" in n)
    s = (n.clientX - l.left) / i, d = (n.clientY - l.top) / i;
  else {
    var m = n.touches[0];
    s = (m.clientX - l.left) / i, d = (m.clientY - l.top) / i;
  }
  return (Number.isNaN(s) || Number.isNaN(d)) && console.error("No mouse or touch offset found"), {
    x: s,
    y: d
  };
}
var YT = function(n, o, i, l, s) {
  var d = n.state.scale, m = n.wrapperComponent, f = n.setup, p = f.maxScale, g = f.minScale, v = f.zoomAnimation, b = f.disablePadding, k = v.size, S = v.disabled;
  if (!m)
    throw new Error("Wrapper is not mounted");
  var T = d + o * i, C = l ? !1 : !S, O = lr(T, g, p, k, C && !b);
  return O;
}, cv = function(n, o) {
  var i = n.previousWheelEvent, l = n.state.scale, s = n.setup, d = s.maxScale, m = s.minScale;
  return i ? l < d || l > m || Math.sign(i.deltaY) !== Math.sign(o.deltaY) || i.deltaY > 0 && i.deltaY < o.deltaY || i.deltaY < 0 && i.deltaY > o.deltaY || Math.sign(i.deltaY) !== Math.sign(o.deltaY) : !1;
}, HT = function(n, o) {
  var i = n.setup.pinch, l = i.disabled, s = i.excluded, d = n.isInitialized, m = o.target, f = d && !l && m;
  if (!f)
    return !1;
  var p = sr(m, s);
  return !p;
}, ZT = function(n) {
  var o = n.setup.pinch.disabled, i = n.isInitialized, l = n.pinchStartDistance, s = i && !o && l !== null;
  return !!s;
}, BT = function(n, o, i) {
  var l = i.getBoundingClientRect(), s = n.touches, d = s[0].clientX - l.left, m = s[0].clientY - l.top, f = s[1].clientX - l.left, p = s[1].clientY - l.top;
  return {
    x: (d + f) / 2 / o,
    y: (m + p) / 2 / o
  };
}, uv = function(n) {
  return Math.sqrt(Math.pow(n.touches[0].pageX - n.touches[1].pageX, 2) + Math.pow(n.touches[0].pageY - n.touches[1].pageY, 2));
}, GT = 5, KT = function(n, o) {
  var i = n.pinchStartScale, l = n.pinchStartDistance, s = n.setup, d = s.maxScale, m = s.minScale, f = s.zoomAnimation, p = s.disablePadding, g = s.pinch, v = f.size, b = f.disabled, k = g.step;
  if (!i || l === null)
    throw new Error("Pinch touches distance was not provided");
  if (o < 0)
    return n.state.scale;
  var S = o / l, T = S * i, C = (T - i) * (k / GT), O = i + C, A = O === 1 / 0 ? 0 : eo(O, 10);
  return lr(A, m, d, v, !b && !p);
}, dv = 160, mv = 100, qT = function(n, o) {
  var i = n.props, l = i.onWheelStart, s = i.onZoomStart;
  n.wheelStopEventTimer || (Sn(n), He(De(n), o, l), He(De(n), o, s));
}, VT = function(n, o) {
  var i = n.props, l = i.onWheel, s = i.onZoom, d = n.contentComponent, m = n.setup, f = n.state, p = f.scale, g = m.limitToBounds, v = m.centerZoomedOut, b = m.zoomAnimation, k = m.wheel, S = m.disablePadding, T = m.smooth, C = b.size, O = b.disabled, A = k.step;
  if (!d)
    throw new Error("Component not mounted");
  o.preventDefault(), o.stopPropagation();
  var H = UT(o, null), R = T ? A * Math.abs(o.deltaY) : A, U = YT(n, H, R, !o.ctrlKey);
  if (p !== U) {
    var B = Io(n, U), Q = sv(o, d, p), q = O || C === 0 || v || S, ee = g && q, ne = cs(n, Q.x, Q.y, U, B, ee), _e = ne.x, re = ne.y;
    n.previousWheelEvent = o, n.setState(U, _e, re), He(De(n), o, l), He(De(n), o, s);
  }
}, XT = function(n, o) {
  var i = n.props, l = i.onWheelStop, s = i.onZoomStop;
  tr(n.wheelAnimationTimer), n.wheelAnimationTimer = setTimeout(function() {
    n.mounted && (Rd(n, o.x, o.y), n.wheelAnimationTimer = null);
  }, mv);
  var d = cv(n, o);
  d && (tr(n.wheelStopEventTimer), n.wheelStopEventTimer = setTimeout(function() {
    n.mounted && (n.wheelStopEventTimer = null, He(De(n), o, l), He(De(n), o, s));
  }, dv));
}, $T = function(n, o) {
  var i = n.props, l = i.onWheelStart, s = i.onPanningStart;
  n.wheelStopEventTimer || (Sn(n), He(De(n), o, l), He(De(n), o, s));
}, PT = function(n, o) {
  var i = n.props, l = i.onWheelStop, s = i.onPanningStop;
  tr(n.wheelAnimationTimer), n.wheelAnimationTimer = setTimeout(function() {
    n.mounted && (Rd(n, o.x, o.y), n.wheelAnimationTimer = null);
  }, mv);
  var d = cv(n, o);
  d && (tr(n.wheelStopEventTimer), n.wheelStopEventTimer = setTimeout(function() {
    n.mounted && (n.wheelStopEventTimer = null, He(De(n), o, l), He(De(n), o, s));
  }, dv));
}, fv = function(n) {
  for (var o = 0, i = 0, l = 0; l < 2; l += 1)
    o += n.touches[l].clientX, i += n.touches[l].clientY;
  var s = o / 2, d = i / 2;
  return { x: s, y: d };
}, IT = function(n, o) {
  var i = uv(o);
  n.pinchStartDistance = i, n.lastDistance = i, n.pinchStartScale = n.state.scale, n.isPanning = !1, n.isPinching = !0, n.pinchPreviousCenter = fv(o), Sn(n);
}, FT = function(n, o) {
  var i = n.contentComponent, l = n.pinchStartDistance, s = n.wrapperComponent, d = n.pinchPreviousCenter, m = n.state.scale, f = n.setup, p = f.limitToBounds, g = f.centerZoomedOut, v = f.zoomAnimation, b = f.autoAlignment, k = f.pinch, S = f.panning, T = v.disabled, C = v.size, O = k.allowPanning;
  if (!(l === null || !i)) {
    var A = BT(o, m, i);
    if (!(!Number.isFinite(A.x) || !Number.isFinite(A.y))) {
      var H = uv(o), R = KT(n, H), U = fv(o), B = m / R, Q = (U.x - (d?.x || 0)) * B, q = (U.y - (d?.y || 0)) * B;
      if (!(R === m && Q === 0 && q === 0)) {
        n.pinchPreviousCenter = U;
        var ee = Io(n, R), ne = T || C === 0 || g, _e = p && ne, re = cs(n, A.x, A.y, R, ee, _e), I = re.x, W = re.y;
        if (n.pinchMidpoint = A, n.lastDistance = H, S.disabled || !O)
          n.setState(R, I, W);
        else {
          var oe = b.sizeX, J = b.sizeY, E = Aa(n, oe, R), X = Aa(n, J, R), G = I + Q, le = W + q, ae = rr(G, le, ee, p, E, X, s), x = ae.x, Y = ae.y;
          n.setState(R, x, Y);
        }
      }
    }
  }
}, QT = function(n) {
  var o = n.pinchMidpoint;
  n.velocity = null, n.lastDistance = null, n.pinchMidpoint = null, n.pinchStartScale = null, n.pinchStartDistance = null, n.isPinching = !1, Rd(n, o?.x, o?.y);
}, _v = function(n, o) {
  var i = n.props.onZoomStop, l = n.setup.doubleClick.animationTime;
  tr(n.doubleClickStopEventTimer), n.doubleClickStopEventTimer = setTimeout(function() {
    n.doubleClickStopEventTimer = null, He(De(n), o, i);
  }, l);
}, WT = function(n, o) {
  var i = n.props, l = i.onZoomStart, s = i.onZoom, d = n.setup.doubleClick, m = d.animationTime, f = d.animationType;
  He(De(n), o, l), ov(n, m, f, function() {
    return He(De(n), o, s);
  }), _v(n, o);
};
function JT(n, o) {
  return n === "toggle" ? o === 1 ? 1 : -1 : n === "zoomOut" ? -1 : 1;
}
function ez(n, o) {
  var i = n.setup, l = n.doubleClickStopEventTimer, s = n.state, d = n.contentComponent, m = s.scale, f = n.props, p = f.onZoomStart, g = f.onZoom, v = i.doubleClick, b = v.disabled, k = v.mode, S = v.step, T = v.animationTime, C = v.animationType;
  if (!b && !l) {
    if (k === "reset")
      return WT(n, o);
    if (!d)
      return console.error("No ContentComponent found");
    var O = JT(k, n.state.scale), A = nv(n, O, S);
    if (m !== A) {
      He(De(n), o, p);
      var H = sv(o, d, m), R = Od(n, A, H.x, H.y);
      if (!R)
        return console.error("Error during zoom event. New transformation state was not calculated.");
      He(De(n), o, g), Oa(n, R, T, C), _v(n, o);
    }
  }
}
var tz = function(n, o) {
  var i = n.isInitialized, l = n.setup, s = n.wrapperComponent, d = l.doubleClick, m = d.disabled, f = d.excluded, p = o.target, g = s?.contains(p), v = i && p && g && !m;
  if (!v)
    return !1;
  var b = sr(p, f);
  return !b;
}, nz = (
  /** @class */
  /* @__PURE__ */ (function() {
    function n(o) {
      var i = this;
      this.mounted = !0, this.onChangeCallbacks = /* @__PURE__ */ new Set(), this.onInitCallbacks = /* @__PURE__ */ new Set(), this.onTransformCallbacks = /* @__PURE__ */ new Set(), this.wrapperComponent = null, this.contentComponent = null, this.isInitialized = !1, this.bounds = null, this.previousWheelEvent = null, this.wheelStopEventTimer = null, this.wheelAnimationTimer = null, this.isPanning = !1, this.isWheelPanning = !1, this.startCoords = null, this.panStartPosition = null, this.lastTouch = null, this.isPinching = !1, this.distance = null, this.lastDistance = null, this.pinchStartDistance = null, this.pinchStartScale = null, this.pinchMidpoint = null, this.pinchPreviousCenter = null, this.doubleClickStopEventTimer = null, this.velocity = null, this.velocityTime = null, this.lastMousePosition = null, this.isAnimating = !1, this.animation = null, this.pressedKeys = {}, this.mount = function() {
        i.initializeWindowEvents();
      }, this.unmount = function() {
        i.cleanupWindowEvents();
      }, this.update = function(l) {
        i.props = l, i.wrapperComponent && i.contentComponent && Io(i, i.state.scale), i.setup = Gg(l);
      }, this.initializeWindowEvents = function() {
        var l, s, d, m, f = Gu(), p = (l = i.wrapperComponent) === null || l === void 0 ? void 0 : l.ownerDocument, g = p?.defaultView;
        (s = i.wrapperComponent) === null || s === void 0 || s.addEventListener("wheel", i.onWheelPanning, f), (d = i.wrapperComponent) === null || d === void 0 || d.addEventListener("keyup", i.setKeyUnPressed, f), (m = i.wrapperComponent) === null || m === void 0 || m.addEventListener("keydown", i.setKeyPressed, f), g?.addEventListener("mousedown", i.onPanningStart, f), g?.addEventListener("mousemove", i.onPanning, f), g?.addEventListener("mouseup", i.onPanningStop, f), p?.addEventListener("mouseleave", i.clearPanning, f), g?.addEventListener("keyup", i.setKeyUnPressed, f), g?.addEventListener("keydown", i.setKeyPressed, f), g?.addEventListener("blur", i.handleWindowBlur);
      }, this.cleanupWindowEvents = function() {
        var l, s, d, m, f, p = Gu(), g = (l = i.wrapperComponent) === null || l === void 0 ? void 0 : l.ownerDocument, v = g?.defaultView;
        v?.removeEventListener("mousedown", i.onPanningStart, p), v?.removeEventListener("mousemove", i.onPanning, p), v?.removeEventListener("mouseup", i.onPanningStop, p), g?.removeEventListener("mouseleave", i.clearPanning, p), v?.removeEventListener("keyup", i.setKeyUnPressed, p), v?.removeEventListener("keydown", i.setKeyPressed, p), v?.removeEventListener("blur", i.handleWindowBlur), document.removeEventListener("mouseleave", i.clearPanning, p), (s = i.wrapperComponent) === null || s === void 0 || s.removeEventListener("wheel", i.onWheelPanning, p), (d = i.wrapperComponent) === null || d === void 0 || d.removeEventListener("keyup", i.setKeyUnPressed, p), (m = i.wrapperComponent) === null || m === void 0 || m.removeEventListener("keydown", i.setKeyPressed, p), Sn(i), (f = i.observer) === null || f === void 0 || f.disconnect();
      }, this.handleInitializeWrapperEvents = function(l) {
        var s = Gu();
        l.addEventListener("wheel", i.onWheelZoom, s), l.addEventListener("dblclick", i.onDoubleClick, s), l.addEventListener("touchstart", i.onTouchPanningStart, s), l.addEventListener("touchmove", i.onTouchPanning, s), l.addEventListener("touchend", i.onTouchPanningStop, s);
      }, this.handleInitialize = function(l) {
        var s = i.setup.centerOnInit;
        i.applyTransformation(), i.onInitCallbacks.forEach(function(d) {
          return d(De(i));
        }), s && (i.setCenter(), i.observer = new ResizeObserver(function() {
          var d, m = l.offsetWidth, f = l.offsetHeight;
          (m > 0 || f > 0) && (i.onInitCallbacks.forEach(function(p) {
            return p(De(i));
          }), i.setCenter(), (d = i.observer) === null || d === void 0 || d.disconnect());
        }), setTimeout(function() {
          var d;
          (d = i.observer) === null || d === void 0 || d.disconnect();
        }, 5e3), i.observer.observe(l));
      }, this.onWheelZoom = function(l) {
        var s = i.setup.disabled;
        if (!s) {
          i.syncModifierKeys(l);
          var d = lv(i, l);
          d && (qT(i, l), VT(i, l), XT(i, l));
        }
      }, this.onWheelPanning = function(l) {
        var s = i.props.onPanning, d = i.setup.trackPadPanning, m = d.lockAxisX, f = d.lockAxisY;
        i.syncModifierKeys(l);
        var p = DT(i, l);
        if (p) {
          l.preventDefault(), l.stopPropagation();
          var g = i.state, v = g.positionX, b = g.positionY, k = v - l.deltaX, S = b - l.deltaY, T = m ? v : k, C = f ? b : S, O = i.setup.autoAlignment, A = O.sizeX, H = O.sizeY, R = Aa(i, A), U = Aa(i, H);
          T === v && C === b || ($T(i, l), Jh(i, T, C, R, U), He(De(i), l, s), PT(i, l));
        }
      }, this.onPanningStart = function(l) {
        var s = i.setup.disabled, d = i.props.onPanningStart;
        if (!s) {
          i.syncModifierKeys(l);
          var m = Lg(i, l);
          if (m) {
            var f = i.isPressingKeys(i.setup.panning.activationKeys);
            f && (l.button === 0 && !i.setup.panning.allowLeftClickPan || l.button === 1 && !i.setup.panning.allowMiddleClickPan || l.button === 2 && !i.setup.panning.allowRightClickPan || (l.preventDefault(), l.stopPropagation(), Sn(i), Hg(i, l), He(De(i), l, d)));
          }
        }
      }, this.onPanning = function(l) {
        var s = i.setup.disabled, d = i.props.onPanning;
        if (!s) {
          if (i.syncModifierKeys(l), i.isPanning && l.buttons === 0) {
            i.clearPanning(l);
            return;
          }
          var m = Ug(i);
          if (m) {
            var f = i.isPressingKeys(i.setup.panning.activationKeys);
            f && (l.preventDefault(), l.stopPropagation(), Zg(i, l.clientX, l.clientY, Ta.MOUSE), He(De(i), l, d));
          }
        }
      }, this.onPanningStop = function(l) {
        var s = i.setup.panning.velocityDisabled, d = i.props.onPanningStop;
        i.isPanning && (xT(i, s), He(De(i), l, d));
      }, this.onPinchStart = function(l) {
        var s = i.setup.disabled, d = i.props.onPinchStart;
        if (!s) {
          var m = HT(i, l);
          m && (IT(i, l), Sn(i), He(De(i), l, d));
        }
      }, this.onPinch = function(l) {
        var s = i.setup.disabled, d = i.props.onPinch;
        if (!s) {
          var m = ZT(i);
          m && (l.preventDefault(), l.stopPropagation(), FT(i, l), He(De(i), l, d));
        }
      }, this.onPinchStop = function(l) {
        var s = i.props.onPinchStop;
        i.pinchStartScale && (QT(i), He(De(i), l, s));
      }, this.onTouchPanningStart = function(l) {
        var s = i.setup, d = s.disabled, m = s.doubleClick, f = i.props.onPanningStart;
        if (!d) {
          var p = !m?.disabled, g = i.lastTouch && +/* @__PURE__ */ new Date() - i.lastTouch < 200;
          if (p && g && l.touches.length === 1)
            i.onDoubleClick(l);
          else {
            i.lastTouch = +/* @__PURE__ */ new Date(), Sn(i);
            var v = l.touches, b = v.length === 1, k = v.length === 2, S = Lg(i, l);
            if (b) {
              if (!S)
                return;
              Sn(i), Hg(i, l), He(De(i), l, f);
            }
            k && i.onPinchStart(l);
          }
        }
      }, this.onTouchPanning = function(l) {
        var s = i.setup.disabled, d = i.props.onPanning;
        if (i.isPanning && l.touches.length === 1) {
          if (s)
            return;
          var m = Ug(i);
          if (!m)
            return;
          l.cancelable && l.preventDefault(), l.stopPropagation();
          var f = l.touches[0];
          Zg(i, f.clientX, f.clientY, Ta.TOUCH), He(De(i), l, d);
        } else l.touches.length > 1 && i.onPinch(l);
      }, this.onTouchPanningStop = function(l) {
        i.onPanningStop(l), i.onPinchStop(l);
      }, this.onDoubleClick = function(l) {
        var s = i.setup.disabled;
        if (!s) {
          var d = tz(i, l);
          d && ez(i, l);
        }
      }, this.clearPanning = function(l) {
        i.isPanning && i.onPanningStop(l);
      }, this.handleWindowBlur = function() {
        i.pressedKeys = {}, i.isPanning && (i.isPanning = !1, i.startCoords = null);
      }, this.syncModifierKeys = function(l) {
        var s = l.ctrlKey, d = l.metaKey, m = l.shiftKey, f = l.altKey;
        typeof s == "boolean" && (i.pressedKeys.Control = s), typeof d == "boolean" && (i.pressedKeys.Meta = d), typeof m == "boolean" && (i.pressedKeys.Shift = m), typeof f == "boolean" && (i.pressedKeys.Alt = f);
      }, this.setKeyPressed = function(l) {
        i.pressedKeys[l.key] = !0;
      }, this.setKeyUnPressed = function(l) {
        i.pressedKeys[l.key] = !1;
      }, this.isPressingKeys = function(l) {
        return typeof l == "function" ? l(Object.entries(i.pressedKeys).filter(function(s) {
          var d = s[1];
          return d;
        }).map(function(s) {
          var d = s[0];
          return d;
        })) : l.length ? !!l.every(function(s) {
          return i.pressedKeys[s];
        }) : !0;
      }, this.setCenter = function() {
        if (i.wrapperComponent && i.contentComponent) {
          var l = jd(i.state.scale, i.wrapperComponent, i.contentComponent);
          i.setState(l.scale, l.positionX, l.positionY);
        }
      }, this.handleTransformStyles = function(l, s, d) {
        return i.props.customTransform ? i.props.customTransform(l, s, d) : rv(l, s, d);
      }, this.getContext = function() {
        return De(i);
      }, this.applyTransformation = function() {
        if (!(!i.mounted || !i.contentComponent)) {
          var l = i.state, s = l.scale, d = l.positionX, m = l.positionY, f = i.handleTransformStyles(d, m, s);
          i.props.detached || (i.contentComponent.style.transform = f), i.onTransformCallbacks.forEach(function(p) {
            return p({
              scale: s,
              positionX: d,
              positionY: m,
              previousScale: i.state.previousScale,
              ref: De(i)
            });
          });
        }
      }, this.setState = function(l, s, d) {
        var m = i.props.onTransform;
        if (!Number.isNaN(l) && !Number.isNaN(s) && !Number.isNaN(d)) {
          var f = Math.max(l, 1e-7);
          f !== i.state.scale && (i.state.previousScale = i.state.scale, i.state.scale = f), i.state.positionX = s, i.state.positionY = d, i.applyTransformation();
          var p = De(i);
          i.onChangeCallbacks.forEach(function(g) {
            return g(p);
          }), He(p, { scale: i.state.scale, positionX: s, positionY: d }, m);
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
        i.cleanupWindowEvents(), i.wrapperComponent = l, i.contentComponent = s, Io(i, i.state.scale), i.handleInitializeWrapperEvents(l), i.handleInitialize(s), i.initializeWindowEvents(), i.isInitialized = !0;
        var d = De(i);
        He(d, void 0, i.props.onInit), RT(i.props.ref, d);
      }, this.props = o, this.setup = Gg(this.props), this.state = tv(this.props);
    }
    return n;
  })()
), cr = ar.createContext(null), az = function(n, o) {
  return typeof n == "function" ? n(o) : n;
}, oz = ar.forwardRef(function(n, o) {
  var i = N.useRef(new nz(n)).current, l = az(n.children, es(i));
  return N.useImperativeHandle(o, function() {
    return es(i);
  }, [i]), N.useEffect(function() {
    i.update(n);
  }, [i, n]), _.jsx(cr.Provider, mn({ value: i }, { children: l }));
});
ar.forwardRef(function(n, o) {
  var i = N.useRef(null), l = N.useContext(cr);
  return N.useEffect(function() {
    return l.onChange(function(s) {
      if (i.current) {
        var d = 0, m = 0;
        i.current.style.transform = l.handleTransformStyles(d, m, 1 / s.instance.state.scale);
      }
    });
  }, [l]), _.jsx("div", mn({}, n, { ref: jT([i, o]) }));
});
function iz(n, o) {
  o === void 0 && (o = {});
  var i = o.insertAt;
  if (!(typeof document > "u")) {
    var l = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
    s.type = "text/css", i === "top" && l.firstChild ? l.insertBefore(s, l.firstChild) : l.appendChild(s), s.styleSheet ? s.styleSheet.cssText = n : s.appendChild(document.createTextNode(n));
  }
}
var rz = `.transform-component-module_wrapper__SPB86 {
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
`, Ku = { wrapper: "transform-component-module_wrapper__SPB86", content: "transform-component-module_content__FBWxo", infiniteGrid: "transform-component-module_infiniteGrid__Z-aP3" };
iz(rz);
var lz = function(n) {
  var o = n.children, i = n.wrapperClass, l = i === void 0 ? "" : i, s = n.contentClass, d = s === void 0 ? "" : s, m = n.wrapperStyle, f = n.contentStyle, p = n.wrapperProps, g = p === void 0 ? {} : p, v = n.contentProps, b = v === void 0 ? {} : v, k = n.infinite, S = k === void 0 ? !1 : k, T = N.useContext(cr), C = T.init, O = T.cleanupWindowEvents, A = N.useRef(null), H = N.useRef(null), R = N.useRef(null);
  return N.useEffect(function() {
    var U = A.current, B = H.current;
    return U !== null && B !== null && C && C?.(U, B), function() {
      O?.();
    };
  }, []), N.useEffect(function() {
    if (S) {
      var U = R.current;
      if (U) {
        var B = function() {
          var Q = T.state, q = Q.positionX, ee = Q.positionY;
          U.style.backgroundPosition = "".concat(q, "px ").concat(ee, "px");
        };
        return B(), T.onChange(B);
      }
    }
  }, [S, T]), _.jsxs("div", mn({}, g, { ref: A, className: "".concat(td.wrapperClass, " ").concat(Ku.wrapper, " ").concat(l), style: m }, { children: [S && _.jsx("div", { ref: R, className: Ku.infiniteGrid, "aria-hidden": !0 }), _.jsx("div", mn({}, b, { ref: H, className: "".concat(td.contentClass, " ").concat(Ku.content, " ").concat(d), style: mn(mn({}, f), { transform: rv(T.state.positionX, T.state.positionY, T.state.scale) }) }, { children: o }))] }));
};
function sz(n, o) {
  var i = Math.max(0, Math.min(n.x + n.width, o.x + o.width) - Math.max(n.x, o.x)), l = Math.max(0, Math.min(n.y + n.height, o.y + o.height) - Math.max(n.y, o.y));
  return i * l;
}
function cz(n) {
  var o = n.elementX, i = n.elementY, l = n.elementWidth, s = n.elementHeight, d = n.scale, m = n.positionX, f = n.positionY, p = n.viewportWidth, g = n.viewportHeight, v = n.margin, b = v === void 0 ? 0 : v, k = n.threshold, S = k === void 0 ? 0 : k, T = {
    x: -b,
    y: -b,
    width: p + 2 * b,
    height: g + 2 * b
  }, C = {
    x: o * d + m,
    y: i * d + f,
    width: l * d,
    height: s * d
  };
  if (S <= 0) {
    var O = C.x < T.x + T.width && C.x + C.width > T.x, A = C.y < T.y + T.height && C.y + C.height > T.y;
    return O && A;
  }
  var H = C.width * C.height;
  if (H <= 0)
    return !1;
  var R = sz(T, C);
  return R / H >= S;
}
ar.forwardRef(function(n, o) {
  var i = n.x, l = n.y, s = n.width, d = n.height, m = n.margin, f = m === void 0 ? 0 : m, p = n.threshold, g = p === void 0 ? 0 : p, v = n.placeholder, b = v === void 0 ? null : v, k = n.onShow, S = n.onHide, T = n.children, C = n.className, O = n.style, A = N.useContext(cr), H = N.useState(!1), R = H[0], U = H[1], B = N.useRef(!1), Q = N.useRef(k), q = N.useRef(S);
  return Q.current = k, q.current = S, N.useEffect(function() {
    var ee = function() {
      var re, I, W = A.wrapperComponent;
      if (W) {
        var oe = cz({
          elementX: i,
          elementY: l,
          elementWidth: s,
          elementHeight: d,
          scale: A.state.scale,
          positionX: A.state.positionX,
          positionY: A.state.positionY,
          viewportWidth: W.offsetWidth,
          viewportHeight: W.offsetHeight,
          margin: f,
          threshold: g
        });
        oe !== B.current && (B.current = oe, U(oe), oe ? (re = Q.current) === null || re === void 0 || re.call(Q) : (I = q.current) === null || I === void 0 || I.call(q));
      }
    };
    ee();
    var ne = A.onChange(ee), _e;
    return A.wrapperComponent || (_e = A.onInit(function() {
      return ee();
    })), function() {
      ne(), _e?.();
    };
  }, [A, i, l, s, d, f, g]), R ? _.jsx("div", mn({ ref: o, className: C, style: O }, { children: T })) : b ? _.jsx(_.Fragment, { children: b }) : null;
});
var us = function() {
  var n = N.useContext(cr);
  if (!n)
    throw new Error("Transform context must be placed inside TransformWrapper");
  return n;
}, uz = function() {
  var n = us();
  return es(n);
}, pv = function(n) {
  var o = us();
  N.useEffect(function() {
    var i, l = o.onChange(function(s) {
      i = n(iv(s.instance));
    });
    return function() {
      l(), i?.();
    };
  }, [n, o]);
};
const dz = 10;
function mz({ room: n, path: o, isSelected: i, isBusy: l, onRoomToggle: s }) {
  const d = N.useRef(null), m = (b, k) => {
    d.current = null, b.hasPointerCapture(k) && b.releasePointerCapture(k);
  }, f = (b) => {
    !b.isPrimary || b.pointerType === "mouse" && b.button !== 0 || (d.current = { id: b.pointerId, x: b.clientX, y: b.clientY }, b.currentTarget.setPointerCapture(b.pointerId));
  }, p = (b) => {
    const k = d.current;
    if (!k || k.id !== b.pointerId)
      return;
    const S = Math.hypot(b.clientX - k.x, b.clientY - k.y) < dz;
    m(b.currentTarget, b.pointerId), S && !l && (fe.debug("RoomSegments", "Tap on room:", n.id, n.name), s(n.id, n.name));
  }, g = (b) => {
    d.current?.id === b.pointerId && m(b.currentTarget, b.pointerId);
  }, v = (b) => {
    d.current?.id === b.pointerId && (d.current = null);
  };
  return /* @__PURE__ */ _.jsx(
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
      onPointerDown: f,
      onPointerUp: p,
      onPointerCancel: g,
      onLostPointerCapture: v,
      children: /* @__PURE__ */ _.jsx("title", { children: n.name })
    }
  );
}
function fz({
  rooms: n,
  selectedRooms: o,
  onRoomToggle: i,
  transform: l,
  imageWidth: s,
  imageHeight: d
}) {
  const { phase: m } = Qn(), f = _n(), p = Wg(m, f.state);
  fe.debug("RoomSegments", "Render, selectedRooms:", Array.from(o.keys()));
  const g = N.useMemo(() => n.filter((v) => v.visibility !== "Hidden").sort((v, b) => {
    const k = Math.abs(((v.x1 ?? 0) - (v.x0 ?? 0)) * ((v.y1 ?? 0) - (v.y0 ?? 0)));
    return Math.abs(((b.x1 ?? 0) - (b.x0 ?? 0)) * ((b.y1 ?? 0) - (b.y0 ?? 0))) - k;
  }).map((v) => ({
    room: v,
    path: o5(v, l)
  })), [n, l]);
  return !s || !d ? null : /* @__PURE__ */ _.jsx(
    "svg",
    {
      className: "vacuum-map__room-segments",
      viewBox: `0 0 ${s} ${d}`,
      preserveAspectRatio: "xMidYMid meet",
      children: g.map(({ room: v, path: b }) => {
        const k = o.has(v.id);
        return b ? /* @__PURE__ */ _.jsx(
          mz,
          {
            room: v,
            path: b,
            isSelected: k,
            isBusy: p,
            onRoomToggle: i
          },
          v.id
        ) : (fe.warn("No path for room:", v.id, v.name), null);
      })
    }
  );
}
const _z = N.memo(fz);
function pz({
  viewMode: n,
  onViewToggle: o,
  onZoomIn: i,
  onZoomOut: l,
  onZoomReset: s,
  showViewToggle: d = !1,
  showZoomControls: m = !0,
  isMapLocked: f,
  onToggleLock: p
}) {
  const { t: g } = Be(), v = n === "map", b = n === "list", k = g(v ? "vacuum_map.switch_to_list" : "vacuum_map.switch_to_map"), S = v ? K0 : Wi, T = g(f ? "vacuum_map.unlock_map" : "vacuum_map.lock_map"), C = f ? P0 : X0;
  return /* @__PURE__ */ _.jsxs("div", { className: "map-controls", children: [
    d && o && /* @__PURE__ */ _.jsx("button", { className: "map-controls__button", onClick: o, "aria-label": k, title: k, children: /* @__PURE__ */ _.jsx(S, { size: 18 }) }),
    m && !f && !b && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: i,
          "aria-label": g("vacuum_map.zoom_in"),
          title: g("vacuum_map.zoom_in"),
          children: /* @__PURE__ */ _.jsx($g, { size: 18 })
        }
      ),
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: l,
          "aria-label": g("vacuum_map.zoom_out"),
          title: g("vacuum_map.zoom_out"),
          children: /* @__PURE__ */ _.jsx(J0, { size: 18 })
        }
      ),
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: s,
          "aria-label": g("vacuum_map.zoom_reset"),
          title: g("vacuum_map.zoom_reset"),
          children: /* @__PURE__ */ _.jsx(m1, { size: 16 })
        }
      )
    ] }),
    !b && /* @__PURE__ */ _.jsx(
      "button",
      {
        className: `map-controls__button map-controls__button--lock${f ? " map-controls__button--locked" : ""}`,
        onClick: p,
        "aria-label": T,
        title: T,
        children: /* @__PURE__ */ _.jsx(C, { size: 16 })
      }
    )
  ] });
}
function gz({ rooms: n, selectedRooms: o, onRoomToggle: i, cleanInOrder: l = !0 }) {
  const { t: s } = Be(), d = N.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    let f = 1;
    for (const p of o.keys())
      m.set(p, f++);
    return m;
  }, [o]);
  return n.length === 0 ? /* @__PURE__ */ _.jsx("div", { className: "room-list-view", children: /* @__PURE__ */ _.jsx("div", { className: "room-list-view__empty", children: s("vacuum_map.no_rooms") }) }) : /* @__PURE__ */ _.jsxs("div", { className: "room-list-view", children: [
    /* @__PURE__ */ _.jsx("div", { className: "room-list-view__header", children: s("vacuum_map.room_list_overlay") }),
    /* @__PURE__ */ _.jsx("div", { className: "room-list-view__list", children: n.map((m) => {
      const f = d.get(m.id) ?? null, p = f !== null;
      return /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          className: `room-list-view__item ${p ? "room-list-view__item--selected" : ""}`,
          onClick: () => i(m.id, m.name),
          children: [
            /* @__PURE__ */ _.jsx("span", { className: "room-list-view__item-name", children: m.name }),
            /* @__PURE__ */ _.jsx("span", { className: "room-list-view__item-check", children: p && (l ? /* @__PURE__ */ _.jsx("span", { className: "room-list-view__item-order", children: f }) : /* @__PURE__ */ _.jsx(Xu, { size: 18 })) })
          ]
        },
        m.id
      );
    }) })
  ] });
}
const Go = 5, Pi = 18, Hl = 2.5, hz = 5;
function cn(n, o, i) {
  return Math.max(o, Math.min(i, n));
}
function qu(n, o, i, l) {
  if (!o || !i || !l) return null;
  const s = bd(n, o, i, l);
  if (!s.ok) return null;
  const d = Math.abs(s.zone.x2 - s.zone.x1) / 1e3, m = Math.abs(s.zone.y2 - s.zone.y1) / 1e3;
  return !Number.isFinite(d) || !Number.isFinite(m) || d <= 0 || m <= 0 ? null : `${d.toFixed(1)}×${m.toFixed(1)}m`;
}
function vz({
  zones: n,
  onZonesChange: o,
  clearZoneLabel: i,
  mode: l = "zone",
  transform: s = null,
  imageWidth: d = 0,
  imageHeight: m = 0,
  maxZones: f = hz
}) {
  const p = us(), g = N.useRef(null), { phase: v } = Qn(), b = v !== "cleaning" && v !== "paused", [k, S] = N.useState(null), T = N.useRef(null), [C, O] = N.useState(p.state.scale);
  pv(
    N.useCallback((I) => {
      O(I.state.scale);
    }, [])
  );
  const A = 1 / C, H = N.useCallback((I) => {
    T.current = I, S(I);
  }, []), R = N.useCallback((I, W) => {
    const oe = g.current;
    if (!oe) return null;
    const J = oe.getBoundingClientRect();
    return J.width <= 0 || J.height <= 0 ? null : {
      x: cn((I - J.left) / J.width * 100, 0, 100),
      y: cn((W - J.top) / J.height * 100, 0, 100)
    };
  }, []), U = N.useCallback(
    (I) => {
      if (!b || I.button !== 0 || n.length >= f) return;
      const W = R(I.clientX, I.clientY);
      W && (I.stopPropagation(), I.currentTarget.setPointerCapture(I.pointerId), H({
        kind: "draw",
        pointerId: I.pointerId,
        startX: W.x,
        startY: W.y,
        currentX: W.x,
        currentY: W.y
      }));
    },
    [R, b, f, H, n.length]
  ), B = N.useCallback(
    (I, W) => {
      if (!b || I.button !== 0) return;
      const oe = n[W], J = R(I.clientX, I.clientY);
      !oe || !J || (I.stopPropagation(), g.current?.setPointerCapture(I.pointerId), H({
        kind: "move",
        pointerId: I.pointerId,
        index: W,
        startX: J.x,
        startY: J.y,
        originZone: oe
      }));
    },
    [R, b, H, n]
  ), Q = N.useCallback(
    (I, W, oe) => {
      if (!b || I.button !== 0) return;
      const J = n[W];
      J && (I.stopPropagation(), I.preventDefault(), g.current?.setPointerCapture(I.pointerId), H({
        kind: "resize",
        pointerId: I.pointerId,
        index: W,
        handle: oe,
        originZone: J
      }));
    },
    [b, H, n]
  ), q = N.useCallback(
    (I) => {
      const W = T.current;
      if (!W || W.pointerId !== I.pointerId) return;
      const oe = R(I.clientX, I.clientY);
      if (oe) {
        if (W.kind === "draw") {
          H({
            ...W,
            currentX: oe.x,
            currentY: oe.y
          });
          return;
        }
        if (W.kind === "move") {
          const J = W.originZone.x2 - W.originZone.x1, E = W.originZone.y2 - W.originZone.y1, X = oe.x - W.startX, G = oe.y - W.startY, le = cn(W.originZone.x1 + X, 0, 100 - J), ae = cn(W.originZone.y1 + G, 0, 100 - E), x = {
            x1: le,
            y1: ae,
            x2: le + J,
            y2: ae + E
          };
          o(n.map((Y, F) => F === W.index ? x : Y));
          return;
        }
        if (W.kind === "resize") {
          const J = { ...W.originZone }, { handle: E } = W;
          (E === "top" || E === "nw" || E === "ne") && (J.y1 = cn(oe.y, 0, W.originZone.y2 - Go)), (E === "bottom" || E === "sw" || E === "se") && (J.y2 = cn(oe.y, W.originZone.y1 + Go, 100)), (E === "left" || E === "nw" || E === "sw") && (J.x1 = cn(oe.x, 0, W.originZone.x2 - Go)), (E === "right" || E === "ne" || E === "se") && (J.x2 = cn(oe.x, W.originZone.x1 + Go, 100)), o(n.map((X, G) => G === W.index ? J : X));
        }
      }
    },
    [R, o, H, n]
  ), ee = N.useCallback(
    (I, W) => {
      const oe = T.current;
      if (!(!oe || oe.pointerId !== I.pointerId)) {
        if (I.currentTarget.hasPointerCapture(I.pointerId) && I.currentTarget.releasePointerCapture(I.pointerId), !W && oe.kind === "draw" && n.length < f) {
          const J = Math.abs(oe.currentX - oe.startX), E = Math.abs(oe.currentY - oe.startY);
          let X;
          if (J >= Hl || E >= Hl) {
            const G = Math.min(oe.startX, oe.currentX), le = Math.max(oe.startX, oe.currentX), ae = Math.min(oe.startY, oe.currentY), x = Math.max(oe.startY, oe.currentY), Y = Math.max(Go, le - G), F = Math.max(Go, x - ae), te = cn(G, 0, 100 - Y), se = cn(ae, 0, 100 - F);
            X = {
              x1: te,
              y1: se,
              x2: te + Y,
              y2: se + F
            };
          } else {
            const G = Pi / 2, le = cn(oe.startX - G, 0, 100 - Pi), ae = cn(oe.startY - G, 0, 100 - Pi);
            X = {
              x1: le,
              y1: ae,
              x2: le + Pi,
              y2: ae + Pi
            };
          }
          fe.debug("Zone", "Created zone:", X), o([...n, X]);
        }
        H(null);
      }
    },
    [f, o, H, n]
  ), ne = (I, W) => {
    I.stopPropagation(), o(n.filter((oe, J) => J !== W)), H(null);
  }, _e = l === "no_go" ? "vacuum-map__zone--nogo" : l === "no_mop" ? "vacuum-map__zone--nomop" : "", re = k?.kind === "draw" && (Math.abs(k.currentX - k.startX) >= Hl || Math.abs(k.currentY - k.startY) >= Hl) ? {
    x1: Math.min(k.startX, k.currentX),
    y1: Math.min(k.startY, k.currentY),
    x2: Math.max(k.startX, k.currentX),
    y2: Math.max(k.startY, k.currentY)
  } : null;
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: g,
      className: `vacuum-map__zone-container ${b && n.length < f ? "vacuum-map__zone-container--drawable" : ""}`,
      onPointerDown: U,
      onPointerMove: q,
      onPointerUp: (I) => ee(I, !1),
      onPointerCancel: (I) => ee(I, !0),
      children: [
        n.map((I, W) => {
          const oe = (k?.kind === "move" || k?.kind === "resize") && k.index === W, J = qu(I, s, d, m);
          return /* @__PURE__ */ _.jsxs(
            "div",
            {
              className: `vacuum-map__zone ${_e} ${oe ? "vacuum-map__zone--active" : ""} ${b ? "vacuum-map__zone--movable" : ""}`,
              style: {
                left: `${I.x1}%`,
                top: `${I.y1}%`,
                width: `${I.x2 - I.x1}%`,
                height: `${I.y2 - I.y1}%`
              },
              onPointerDown: (E) => B(E, W),
              onClick: (E) => E.stopPropagation(),
              children: [
                /* @__PURE__ */ _.jsxs(
                  "div",
                  {
                    className: "vacuum-map__zone-badge",
                    style: { transform: `scale(${A})` },
                    children: [
                      /* @__PURE__ */ _.jsxs("span", { className: "vacuum-map__zone-badge-index", children: [
                        "#",
                        W + 1
                      ] }),
                      J && /* @__PURE__ */ _.jsx("span", { className: "vacuum-map__zone-badge-size", children: J })
                    ]
                  }
                ),
                b && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--top",
                      style: { transform: `translateX(-50%) scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "top")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--right",
                      style: { transform: `translateY(-50%) scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "right")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--bottom",
                      style: { transform: `translateX(-50%) scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "bottom")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--left",
                      style: { transform: `translateY(-50%) scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "left")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--nw",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "nw")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--sw",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "sw")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--se",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (E) => Q(E, W, "se")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "button",
                    {
                      type: "button",
                      className: "vacuum-map__zone-clear",
                      style: { transform: `scale(${A})` },
                      onPointerDown: (E) => E.stopPropagation(),
                      onClick: (E) => ne(E, W),
                      title: i,
                      "aria-label": i,
                      children: /* @__PURE__ */ _.jsx(Xo, { size: 13, strokeWidth: 2.5 })
                    }
                  )
                ] })
              ]
            },
            `zone-${W}`
          );
        }),
        re && /* @__PURE__ */ _.jsx(
          "div",
          {
            className: `vacuum-map__zone vacuum-map__zone--draft ${_e}`,
            style: {
              left: `${re.x1}%`,
              top: `${re.y1}%`,
              width: `${re.x2 - re.x1}%`,
              height: `${re.y2 - re.y1}%`
            },
            children: qu(re, s, d, m) && /* @__PURE__ */ _.jsx("div", { className: "vacuum-map__zone-badge", style: { transform: `scale(${A})` }, children: /* @__PURE__ */ _.jsx("span", { className: "vacuum-map__zone-badge-size", children: qu(re, s, d, m) }) })
          }
        )
      ]
    }
  );
}
const yz = "M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";
function bz({
  position: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  isCleaning: s = !1
}) {
  const d = N.useMemo(() => o.vacuumToMap({ x: n.x, y: n.y }), [n.x, n.y, o]), m = Math.max(i, l) * 0.05, f = m / 2;
  return /* @__PURE__ */ _.jsx(
    "svg",
    {
      className: `vacuum-position-marker${s ? " vacuum-position-marker--cleaning" : ""}`,
      viewBox: `0 0 ${i} ${l}`,
      preserveAspectRatio: "xMidYMid meet",
      children: /* @__PURE__ */ _.jsxs("g", { transform: `translate(${d.x - f}, ${d.y - f})`, children: [
        /* @__PURE__ */ _.jsx("circle", { cx: f, cy: f, r: f * 0.9, className: "vacuum-position-marker__bg" }),
        /* @__PURE__ */ _.jsx("g", { transform: `scale(${m / 24})`, children: /* @__PURE__ */ _.jsx("path", { d: yz, className: "vacuum-position-marker__icon" }) })
      ] })
    }
  );
}
const kz = "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";
function Sz({ position: n, transform: o, imageWidth: i, imageHeight: l }) {
  const s = N.useMemo(() => o.vacuumToMap({ x: n.x, y: n.y }), [n.x, n.y, o]), d = Math.max(i, l) * 0.04, m = d / 2;
  return /* @__PURE__ */ _.jsx("svg", { className: "charger-marker", viewBox: `0 0 ${i} ${l}`, preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ _.jsxs("g", { transform: `translate(${s.x - m}, ${s.y - m})`, children: [
    /* @__PURE__ */ _.jsx("circle", { cx: m, cy: m, r: m * 0.9, className: "charger-marker__bg" }),
    /* @__PURE__ */ _.jsx("g", { transform: `scale(${d / 24})`, children: /* @__PURE__ */ _.jsx("path", { d: kz, className: "charger-marker__icon" }) })
  ] }) });
}
const xz = 0.025, wz = 0.2, Ez = 3;
function Tz({
  rooms: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  scale: s = 1,
  selectedRooms: d,
  cleanInOrder: m = !0,
  onlySelected: f = !1
}) {
  const p = Number.isFinite(s) ? Math.min(Math.max(s, wz), Ez) : 1, g = Math.max(i, l) * xz * p, v = g * 0.6, b = g * 0.4, k = g * 0.62, S = k * 2, T = g * 0.42, C = N.useMemo(() => {
    const A = /* @__PURE__ */ new Map();
    if (!d) return A;
    let H = 1;
    for (const R of d.keys())
      A.set(R, H++);
    return A;
  }, [d]), O = N.useMemo(() => n.filter((A) => A.visibility !== "Hidden").filter((A) => !f || C.has(A.id)).filter((A) => {
    const H = A.x !== void 0 && A.y !== void 0, R = A.x0 !== void 0 && A.y0 !== void 0 && A.x1 !== void 0 && A.y1 !== void 0;
    return H || R;
  }).map((A) => {
    const H = A.x ?? (A.x0 + A.x1) / 2, R = A.y ?? (A.y0 + A.y1) / 2, U = o.vacuumToMap({ x: H, y: R });
    return {
      id: A.id,
      name: A.name,
      x: U.x,
      y: U.y,
      order: C.get(A.id) ?? null
    };
  }), [n, o, f, C]);
  return O.length === 0 ? null : /* @__PURE__ */ _.jsx("svg", { className: "room-labels", viewBox: `0 0 ${i} ${l}`, preserveAspectRatio: "xMidYMid meet", children: O.map((A) => {
    const R = A.order !== null, U = Math.max(A.name.length * g * 0.58, g * 1.4), B = Math.max(g + b * 2, S + b * 0.9), Q = B / 2;
    if (!R) {
      const oe = U + v * 2;
      return /* @__PURE__ */ _.jsxs("g", { transform: `translate(${A.x}, ${A.y})`, children: [
        /* @__PURE__ */ _.jsx(
          "rect",
          {
            className: "room-labels__bg",
            x: -oe / 2,
            y: -B / 2,
            width: oe,
            height: B,
            rx: Q
          }
        ),
        /* @__PURE__ */ _.jsx("text", { className: "room-labels__text", textAnchor: "middle", dominantBaseline: "central", fontSize: g, children: A.name })
      ] }, A.id);
    }
    const q = b * 0.55, ee = v * 1.05, ne = q + S + T + U + ee, _e = -ne / 2, re = _e + q + k, I = _e + q + S + T, W = A.order >= 10 ? g * 0.78 : g * 0.88;
    return /* @__PURE__ */ _.jsxs(
      "g",
      {
        className: "room-labels__group room-labels__group--selected",
        transform: `translate(${A.x}, ${A.y})`,
        children: [
          /* @__PURE__ */ _.jsx(
            "rect",
            {
              className: "room-labels__bg room-labels__bg--selected",
              x: _e,
              y: -B / 2,
              width: ne,
              height: B,
              rx: Q,
              strokeWidth: Math.max(1.2, g * 0.08)
            }
          ),
          /* @__PURE__ */ _.jsx("circle", { className: "room-labels__badge", cx: re, cy: 0, r: k }),
          m ? /* @__PURE__ */ _.jsx(
            "text",
            {
              className: "room-labels__badge-text",
              x: re,
              y: 0,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontSize: W,
              children: A.order
            }
          ) : /* @__PURE__ */ _.jsx(
            "path",
            {
              className: "room-labels__badge-check",
              d: `M ${re - k * 0.38} ${k * 0.02} L ${re - k * 0.1} ${k * 0.32} L ${re + k * 0.4} ${-k * 0.28}`,
              strokeWidth: Math.max(1.4, g * 0.12)
            }
          ),
          /* @__PURE__ */ _.jsx(
            "text",
            {
              className: "room-labels__text room-labels__text--selected",
              x: I,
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
function zz({
  noGoZones: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  editable: s,
  onZoneDeleted: d
}) {
  const m = pt(), f = _n(), { t: p } = Be(), g = us(), [v, b] = N.useState(null), [k, S] = N.useState(g.state.scale);
  pv(
    N.useCallback((O) => {
      S(O.state.scale);
    }, [])
  );
  const T = 1 / k, C = N.useCallback(
    async (O, A, H) => {
      if (H.stopPropagation(), H.preventDefault(), v !== null) return;
      const R = Array.isArray(O.points) && O.points.length >= 4 ? O.points : O.x1 !== void 0 && O.y1 !== void 0 && O.x2 !== void 0 && O.y2 !== void 0 ? [Number(O.x1), Number(O.y1), Number(O.x2), Number(O.y2)] : void 0, U = {
        entity_id: f.entity_id,
        zone_type: O.type,
        index: A
      };
      R && (U.points = R), b(A);
      try {
        await m.callService("botslab_vacuum", "delete_no_go_zone", U), d?.(p("toast.zone_deleted"));
      } catch (B) {
        fe.error("Failed to delete no-go zone", B);
        const Q = B instanceof Error ? B.message : String(B);
        d?.(p("toast.operation_failed", { error: Q }));
      } finally {
        b(null);
      }
    },
    [v, m, f.entity_id, d, p]
  );
  return !o || !i || !l || !Array.isArray(n) || n.length === 0 ? null : /* @__PURE__ */ _.jsx("div", { className: "vacuum-map__saved-zones-layer", children: n.map((O, A) => {
    const H = x5(O);
    if (!H) return null;
    const R = H === "wall";
    let U = 0, B = 0, Q = 0, q = 0;
    if (Array.isArray(O.points) && O.points.length >= 4)
      U = O.points[0], B = O.points[1], Q = O.points[2], q = O.points[3];
    else if (Array.isArray(O.vertexs) && O.vertexs.length >= 2) {
      const ae = O.vertexs.map((Y) => Array.isArray(Y) ? Y[0] : 0), x = O.vertexs.map((Y) => Array.isArray(Y) ? Y[1] : 0);
      U = Math.min(...ae), B = Math.min(...x), Q = Math.max(...ae), q = Math.max(...x);
    } else if (O.x1 !== void 0 && O.y1 !== void 0)
      U = Number(O.x1), B = Number(O.y1), Q = Number(O.x2 ?? U), q = Number(O.y2 ?? B);
    else
      return null;
    if (R && Array.isArray(O.vertexs) && O.vertexs.length >= 2) {
      const ae = O.vertexs[0], x = O.vertexs[1];
      Array.isArray(ae) && Array.isArray(x) && (U = Number(ae[0]), B = Number(ae[1]), Q = Number(x[0]), q = Number(x[1]));
    }
    const ee = o.vacuumToMap({ x: U, y: B }), ne = o.vacuumToMap({ x: Q, y: q });
    if (!Number.isFinite(ee.x) || !Number.isFinite(ee.y) || !Number.isFinite(ne.x) || !Number.isFinite(ne.y))
      return null;
    if (R) {
      const ae = Math.hypot(ne.x - ee.x, ne.y - ee.y);
      if (!Number.isFinite(ae) || ae <= 0)
        return null;
      const x = Math.atan2(ne.y - ee.y, ne.x - ee.x) * 180 / Math.PI;
      return /* @__PURE__ */ _.jsx(
        "div",
        {
          className: "vacuum-map__saved-zone vacuum-map__saved-zone--wall",
          style: {
            left: `${ee.x / i * 100}%`,
            top: `${ee.y / l * 100}%`,
            width: `${ae / i * 100}%`,
            transform: `rotate(${x}deg)`,
            // Used by the badge to cancel the line rotation so the text stays flat.
            "--wall-angle": `${x}deg`
          },
          children: s && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            /* @__PURE__ */ _.jsx(
              "span",
              {
                className: "vacuum-map__saved-zone-badge",
                style: { transform: `translateX(-50%) rotate(calc(-1 * var(--wall-angle, 0deg))) scale(${T})` },
                children: p("vacuum_map.virtual_wall")
              }
            ),
            /* @__PURE__ */ _.jsx(
              "button",
              {
                type: "button",
                className: "vacuum-map__saved-zone-delete",
                style: { transform: `translate(-50%, -50%) scale(${T})` },
                disabled: v === A,
                onPointerDown: (Y) => Y.stopPropagation(),
                onClick: (Y) => C(O, A, Y),
                title: p("vacuum_map.delete_zone"),
                "aria-label": p("vacuum_map.delete_zone"),
                children: /* @__PURE__ */ _.jsx(Xo, { size: 12, strokeWidth: 2.5 })
              }
            )
          ] })
        },
        `saved-wall-${A}-${U}-${B}`
      );
    }
    const _e = Math.min(ee.x, ne.x), re = Math.max(ee.x, ne.x), I = Math.min(ee.y, ne.y), W = Math.max(ee.y, ne.y), oe = _e / i * 100, J = I / l * 100, E = (re - _e) / i * 100, X = (W - I) / l * 100, G = H === "nomop", le = p(G ? "vacuum_map.no_mop" : "vacuum_map.no_go");
    return /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `vacuum-map__saved-zone ${G ? "vacuum-map__saved-zone--nomop" : "vacuum-map__saved-zone--nogo"}`,
        style: {
          left: `${oe}%`,
          top: `${J}%`,
          width: `${Math.max(E, 2)}%`,
          height: `${Math.max(X, 2)}%`
        },
        children: s && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
          /* @__PURE__ */ _.jsx(
            "span",
            {
              className: "vacuum-map__saved-zone-badge",
              style: { transform: `scale(${T})`, transformOrigin: "top left" },
              children: le
            }
          ),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "vacuum-map__saved-zone-delete",
              style: { transform: `scale(${T})`, transformOrigin: "top right" },
              disabled: v === A,
              onPointerDown: (ae) => ae.stopPropagation(),
              onClick: (ae) => C(O, A, ae),
              title: p("vacuum_map.delete_zone"),
              "aria-label": p("vacuum_map.delete_zone"),
              children: /* @__PURE__ */ _.jsx(Xo, { size: 12, strokeWidth: 2.5 })
            }
          )
        ] })
      },
      `saved-nogo-${A}-${oe}-${J}`
    );
  }) });
}
function Kg(n) {
  const o = nS(n.offsetWidth, n.offsetHeight, n.naturalWidth, n.naturalHeight);
  return o && { ...o, left: n.offsetLeft + o.left, top: n.offsetTop + o.top };
}
function Nz({
  showViewToggle: n,
  showZoomControls: o,
  viewMode: i,
  onViewToggle: l,
  isMapLocked: s,
  onToggleLock: d,
  onResetTransformReady: m
}) {
  const { zoomIn: f, zoomOut: p, resetTransform: g } = uz();
  return N.useEffect(() => {
    m(g);
  }, [g, m]), /* @__PURE__ */ _.jsx(
    pz,
    {
      showViewToggle: n,
      showZoomControls: o,
      viewMode: i,
      onViewToggle: l,
      onZoomIn: () => f(),
      onZoomOut: () => p(),
      onZoomReset: () => g(),
      isMapLocked: s,
      onToggleLock: d
    }
  );
}
function Az({
  mapEntityId: n,
  geometry: o,
  selectedMode: i,
  areaSelectionMode: l,
  selectedRooms: s,
  onRoomToggle: d,
  zone: m,
  onZoneChange: f,
  onImageDimensionsChange: p,
  onImageError: g,
  defaultRoomView: v = "map",
  onZoneDeleted: b,
  isFloorSwitching: k = !1,
  cleanInOrder: S = !0
}) {
  const { t: T } = Be(), C = pt(), O = as(), { phase: A } = Qn(), H = _n(), R = !Wg(A, H.state), U = C.states[n], B = U?.attributes?.entity_picture, Q = typeof B == "string" ? B : void 0, q = N.useRef(null), ee = N.useRef(null), [ne, _e] = N.useState({ width: 0, height: 0 }), [re, I] = N.useState(null), W = N.useCallback((Le) => {
    if (!Le) return;
    const gt = new ResizeObserver(() => I(Kg(Le)));
    return gt.observe(Le), Le.parentElement && gt.observe(Le.parentElement), () => gt.disconnect();
  }, []), [oe, J] = N.useState(v), E = Kl(Gl.MAP_LOCKED, O.entity), [X, G] = N.useState(() => {
    try {
      const Le = localStorage.getItem(E);
      return Le === null ? !0 : Le === "true";
    } catch {
      return !0;
    }
  }), le = N.useCallback((Le) => {
    ee.current = Le;
  }, []), ae = N.useCallback(() => {
    const Le = !X;
    Le && ee.current && ee.current(), G(Le);
    try {
      localStorage.setItem(E, String(Le));
    } catch {
    }
  }, [X, E]), x = i === "room" ? oe : v, { rooms: Y, transform: F } = o, te = U?.attributes?.vacuum_position, se = U?.attributes?.charger_position, ve = A === "cleaning", xe = O.map_overlays ?? [], Ne = ne.width > 0 && ne.height > 0, ze = xe.includes("vacuum") && te && Ne && F, ft = xe.includes("charger") && se && Ne && F, ie = xe.includes("room_labels") && Ne && F, ce = s.size > 0 && (i === "room" || H.attributes.segment_cleaning === !0) && Ne && F, ue = !!(ie || ce), ye = N.useCallback(
    (Le) => {
      const gt = Le.currentTarget;
      !Q || !gt.naturalWidth || !gt.naturalHeight || (_e({ width: gt.naturalWidth, height: gt.naturalHeight }), I(Kg(gt)), p?.(gt.naturalWidth, gt.naturalHeight, Q));
    },
    [Q, p]
  ), Se = N.useCallback(() => {
    Q && g?.(Q);
  }, [Q, g]), ot = !X && i !== "zone", zt = `vacuum-map${X ? " vacuum-map--locked" : ""}`;
  return /* @__PURE__ */ _.jsxs("div", { className: zt, ref: q, children: [
    U && Q ? /* @__PURE__ */ _.jsxs(
      oz,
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
          disabled: !ot,
          velocityDisabled: !0
        },
        doubleClick: { disabled: !0 },
        children: [
          /* @__PURE__ */ _.jsx(
            Nz,
            {
              showViewToggle: i === "room",
              showZoomControls: i !== "room" || x === "map",
              viewMode: x,
              onViewToggle: () => J((Le) => Le === "map" ? "list" : "map"),
              isMapLocked: X,
              onToggleLock: ae,
              onResetTransformReady: le
            }
          ),
          /* @__PURE__ */ _.jsx(
            lz,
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
              children: /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__content", children: [
                /* @__PURE__ */ _.jsx(
                  "img",
                  {
                    ref: W,
                    src: C.hassUrl(Q),
                    alt: "Vacuum Map",
                    className: `vacuum-map__image ${k ? "vacuum-map__image--switching" : ""}`,
                    onLoad: ye,
                    onError: Se,
                    draggable: !1
                  }
                ),
                re && /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__picture-frame", style: re, children: [
                  ft && /* @__PURE__ */ _.jsx(
                    Sz,
                    {
                      position: se,
                      transform: F,
                      imageWidth: ne.width,
                      imageHeight: ne.height
                    }
                  ),
                  ze && /* @__PURE__ */ _.jsx(
                    bz,
                    {
                      position: te,
                      transform: F,
                      imageWidth: ne.width,
                      imageHeight: ne.height,
                      isCleaning: ve
                    }
                  ),
                  ue && F && /* @__PURE__ */ _.jsx(
                    Tz,
                    {
                      rooms: Y,
                      transform: F,
                      imageWidth: ne.width,
                      imageHeight: ne.height,
                      scale: O.room_label_scale,
                      selectedRooms: s,
                      cleanInOrder: S,
                      onlySelected: !ie
                    }
                  ),
                  i === "room" && x === "map" && (R || s.size > 0) && ne.width > 0 && ne.height > 0 && F && /* @__PURE__ */ _.jsx(
                    _z,
                    {
                      rooms: Y,
                      selectedRooms: s,
                      onRoomToggle: d,
                      transform: F,
                      imageWidth: ne.width,
                      imageHeight: ne.height
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    zz,
                    {
                      noGoZones: U?.attributes?.no_go_zones || H?.attributes?.no_go_zones || [],
                      transform: F,
                      imageWidth: ne.width,
                      imageHeight: ne.height,
                      editable: i === "zone" && (l === "no_go" || l === "no_mop"),
                      onZoneDeleted: b
                    }
                  ),
                  i === "zone" && /* @__PURE__ */ _.jsx(
                    vz,
                    {
                      zones: m,
                      onZonesChange: f,
                      clearZoneLabel: T("vacuum_map.clear_zone"),
                      mode: l,
                      transform: F,
                      imageWidth: ne.width,
                      imageHeight: ne.height
                    }
                  )
                ] })
              ] })
            }
          )
        ]
      }
    ) : /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__placeholder", children: [
      /* @__PURE__ */ _.jsx(Wi, { size: 32, className: "vacuum-map__placeholder-icon" }),
      /* @__PURE__ */ _.jsx("p", { className: "vacuum-map__placeholder-title", children: T("vacuum_map.no_map") }),
      n && /* @__PURE__ */ _.jsx("small", { children: T("vacuum_map.looking_for", { entity: n }) })
    ] }),
    k && U && Q && /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__switching", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ _.jsx($u, { size: 16, className: "vacuum-map__switching-spinner" }),
      /* @__PURE__ */ _.jsx("span", { children: T("vacuum_map.switching_floor") })
    ] }),
    i === "room" && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      x === "map" && R && /* @__PURE__ */ _.jsx("div", { className: "vacuum-map__overlay", children: T("vacuum_map.room_overlay") }),
      x === "list" && R && /* @__PURE__ */ _.jsx(
        gz,
        {
          rooms: Y,
          selectedRooms: s,
          onRoomToggle: d,
          cleanInOrder: S
        }
      )
    ] }),
    i === "zone" && /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__zone-bar", children: [
      /* @__PURE__ */ _.jsx("span", { className: "vacuum-map__zone-bar-hint", children: l === "no_go" ? m.length > 0 ? T("vacuum_map.nogo_overlay_resize") : T("vacuum_map.nogo_overlay_create") : l === "no_mop" ? m.length > 0 ? T("vacuum_map.nomop_overlay_resize") : T("vacuum_map.nomop_overlay_create") : m.length > 0 ? T("vacuum_map.zone_overlay_resize") : T("vacuum_map.zone_overlay_create") }),
      m.length > 0 && R && /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          className: "vacuum-map__zone-bar-clear",
          onClick: () => f([]),
          title: T("vacuum_map.clear_all_zones"),
          children: [
            /* @__PURE__ */ _.jsx(Ig, { size: 13 }),
            /* @__PURE__ */ _.jsx("span", { children: T("vacuum_map.clear_all_zones") })
          ]
        }
      )
    ] })
  ] });
}
function Cz({ selectedMode: n, areaSelectionMode: o = "zone", onModeChange: i, onAreaSelectionModeChange: l }) {
  const { t: s } = Be(), { phase: d } = Qn(), [m, f] = N.useState(!1), p = N.useRef(null), g = d === "cleaning" || d === "paused", v = [
    { value: "room", label: s("modes.room") },
    { value: "all", label: s("modes.all") }
  ];
  N.useEffect(() => {
    if (!m) return;
    const S = (C) => {
      (!p.current || !C.composedPath().includes(p.current)) && f(!1);
    }, T = (C) => {
      C.key === "Escape" && f(!1);
    };
    return document.addEventListener("mousedown", S), document.addEventListener("keydown", T), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("keydown", T);
    };
  }, [m]);
  const b = (S) => {
    l && S !== o && l(S), n !== "zone" && i("zone"), f(!1);
  }, k = (S) => s(S === "no_go" ? "modes.no_go" : S === "no_mop" ? "modes.no_mop" : "modes.zone");
  return /* @__PURE__ */ _.jsxs("div", { className: `mode-tabs ${g ? "mode-tabs--disabled" : ""}`, children: [
    v.map((S) => /* @__PURE__ */ _.jsx(
      "button",
      {
        onClick: () => i(S.value),
        className: `mode-tabs__button ${n === S.value ? "mode-tabs__button--active" : ""}`,
        disabled: g,
        children: S.label
      },
      S.value
    )),
    /* @__PURE__ */ _.jsxs("div", { className: "mode-tabs__area-select", ref: p, children: [
      /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          onClick: () => f((S) => !S),
          className: `mode-tabs__button ${n === "zone" ? "mode-tabs__button--active" : ""}`,
          disabled: g,
          "aria-haspopup": "menu",
          "aria-expanded": m,
          children: [
            k(o),
            /* @__PURE__ */ _.jsx(od, { className: `mode-tabs__chevron ${m ? "mode-tabs__chevron--open" : ""}` })
          ]
        }
      ),
      m && /* @__PURE__ */ _.jsx("div", { className: "mode-tabs__menu", role: "menu", children: ["zone", "no_go", "no_mop"].map((S) => /* @__PURE__ */ _.jsx(
        "button",
        {
          type: "button",
          role: "menuitemradio",
          "aria-checked": o === S,
          className: `mode-tabs__menu-item ${o === S ? "mode-tabs__menu-item--active" : ""}`,
          onClick: () => b(S),
          children: k(S)
        },
        S
      )) })
    ] })
  ] });
}
const Mz = {
  empty_dust_bin: Ig,
  wash_mop: E0,
  dry_mop: A1
}, Oz = [
  { key: "clean_water_tank", labelKey: "dock_popup.clean_water_tank", warnWhenLow: !0 },
  { key: "dirty_water_tank", labelKey: "dock_popup.used_water_tank", warnWhenLow: !1 },
  { key: "dust_bag_status", labelKey: "dock_popup.dust_bag", warnWhenLow: !1 }
];
function Rz({ opened: n, onClose: o }) {
  const i = pt(), { get: l } = Ft(), { t: s } = Be(), d = v5.flatMap((f) => {
    const p = l("button", f.key);
    return p ? [{ ...f, entityId: p, state: xn(i, p) }] : [];
  }), m = (f) => {
    i.callService("button", "press", { entity_id: f }), o();
  };
  return /* @__PURE__ */ _.jsx(ss, { opened: n, onClose: o, className: "dock-popup-modal", children: /* @__PURE__ */ _.jsxs("section", { className: "dock-popup", children: [
    /* @__PURE__ */ _.jsx("h2", { className: "dock-popup__title", children: s("dock_popup.information") }),
    /* @__PURE__ */ _.jsx("div", { className: "dock-popup__status-grid", children: Oz.map((f) => {
      const p = l("sensor", f.key), g = xn(i, p).state, v = b5(g, f.warnWhenLow);
      return /* @__PURE__ */ _.jsxs("div", { className: "dock-popup__status", children: [
        /* @__PURE__ */ _.jsx("span", { className: `dock-popup__status-dot dock-popup__status-dot--${v}` }),
        /* @__PURE__ */ _.jsxs("div", { children: [
          /* @__PURE__ */ _.jsx("span", { className: "dock-popup__status-label", children: s(f.labelKey) }),
          /* @__PURE__ */ _.jsx("span", { className: `dock-popup__status-value dock-popup__status-value--${v}`, children: g })
        ] })
      ] }, f.key);
    }) }),
    d.length > 0 && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      /* @__PURE__ */ _.jsx("div", { className: "dock-popup__divider" }),
      /* @__PURE__ */ _.jsx("h2", { className: "dock-popup__title", children: s("dock_popup.tasks") }),
      /* @__PURE__ */ _.jsx("div", { className: "dock-popup__tasks", children: d.map((f) => {
        const p = Mz[f.key];
        return /* @__PURE__ */ _.jsxs(
          "button",
          {
            className: "dock-popup__task",
            disabled: f.state.unavailable,
            onClick: () => m(f.entityId),
            children: [
              /* @__PURE__ */ _.jsx(p, { className: "dock-popup__task-icon", "aria-hidden": "true" }),
              /* @__PURE__ */ _.jsx("span", { children: s(f.labelKey) })
            ]
          },
          f.key
        );
      }) })
    ] })
  ] }) });
}
function jz({ onClick: n, text: o, disabled: i = !1 }) {
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__clean ${i ? "action-buttons__clean--disabled" : ""}`,
      disabled: i,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: Q1 }),
        /* @__PURE__ */ _.jsx("span", { children: o })
      ]
    }
  );
}
function Dz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Be();
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__pause ${o ? "action-buttons__pause--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: W1 }),
        /* @__PURE__ */ _.jsx("span", { children: i("actions.pause") })
      ]
    }
  );
}
function Lz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Be();
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__resume ${o ? "action-buttons__resume--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: J1 }),
        /* @__PURE__ */ _.jsx("span", { children: i("actions.resume") })
      ]
    }
  );
}
function qg({ onClick: n, action: o, disabled: i = !1 }) {
  const { t: l } = Be(), s = l(o === "stop_and_dock" ? "actions.stop_and_dock" : "actions.stop");
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__stop ${i ? "action-buttons__stop--disabled" : ""}`,
      disabled: i,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: ek }),
        /* @__PURE__ */ _.jsx("span", { children: s })
      ]
    }
  );
}
function Uz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Be();
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__dock ${o ? "action-buttons__dock--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: tk }),
        /* @__PURE__ */ _.jsx("span", { children: i("actions.dock") })
      ]
    }
  );
}
function Yz({
  selectedMode: n,
  areaSelectionMode: o,
  selectedRoomsCount: i,
  selectedZonesCount: l = 0,
  onClean: s,
  onPause: d,
  onResume: m,
  onStop: f,
  onDock: p
}) {
  const { t: g, getRoomCountTranslation: v } = Be(), { getStopAction: b } = O5(), k = _n(), { phase: S, controls: T } = Qn(), [C, O] = N.useState(!1), A = b();
  y5(S, k.state);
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
  }, R = () => f(A), U = n !== "zone" || l > 0, B = () => {
    p();
  };
  return S === "cleaning" ? /* @__PURE__ */ _.jsxs("div", { className: "action-buttons", children: [
    /* @__PURE__ */ _.jsx(Dz, { onClick: d, disabled: !T.canPause }),
    /* @__PURE__ */ _.jsx(qg, { onClick: R, action: A, disabled: !T.canStop })
  ] }) : S === "paused" ? /* @__PURE__ */ _.jsxs("div", { className: "action-buttons", children: [
    /* @__PURE__ */ _.jsx(Lz, { onClick: m, disabled: !T.canResume }),
    /* @__PURE__ */ _.jsx(qg, { onClick: R, action: A, disabled: !T.canStop })
  ] }) : /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsxs("div", { className: "action-buttons", children: [
      /* @__PURE__ */ _.jsx(
        jz,
        {
          onClick: s,
          text: H(),
          disabled: !T.canStartCleaning || !U
        }
      ),
      /* @__PURE__ */ _.jsx(Uz, { onClick: B, disabled: !T.canDock && !0 })
    ] }),
    /* @__PURE__ */ _.jsx(Rz, { opened: C, onClose: () => O(!1) })
  ] });
}
function Hz({
  cleaningMode: n,
  cleaningModeList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: d = !1,
  customizeSelected: m = !1,
  hideCustomize: f = !1
}) {
  const p = f ? o.filter((g) => g !== $p) : o;
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__power-grid ${d ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: p.map((g) => {
    const v = g === $p ? m : g === n && !m;
    return /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__mode-option", children: [
      /* @__PURE__ */ _.jsx(
        no,
        {
          size: "small",
          selected: v,
          onClick: () => {
            d || i(l, g);
          },
          icon: lh(g)
        }
      ),
      /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__mode-option-label", children: ih(g, s) })
    ] }, g);
  }) });
}
function Zz({
  suctionLevel: n,
  suctionLevelList: o,
  attributeList: i,
  fanSpeedList: l,
  fanSpeed: s,
  cleaning: d,
  hasSuctionEntity: m = !0,
  maxSuctionPower: f,
  onSelectSuctionLevel: p,
  onToggleMaxPower: g,
  suctionLevelEntityId: v,
  maxSuctionPowerEntityId: b,
  maxPlusDescription: k,
  t: S,
  suctionLevelDisabled: T = !1,
  maxPowerDisabled: C = !1,
  hideMaxPower: O = !1
}) {
  const [A, H] = N.useState([]), R = lS({
    cleaning: d,
    hasSuctionEntity: m,
    selectOptions: o,
    attributeList: i,
    rememberedOptions: A,
    fanSpeedList: l,
    fanSpeed: s,
    suctionLevel: n,
    maxSuctionPower: !O && f
  });
  ah(A, R.rememberedOptions) || H(R.rememberedOptions);
  const U = !R.clicksEnabled || T || !R.sendFanSpeed && !O && f;
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__power-grid ${U ? "cleaning-mode-modal__power-grid--disabled" : ""}`,
        children: R.options.map((B) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
          /* @__PURE__ */ _.jsx(
            no,
            {
              size: "small",
              selected: B === R.highlight,
              onClick: () => !U && p(v, B),
              icon: sh(B),
              disabled: U
            }
          ),
          /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__power-label", children: rh(B, S) })
        ] }, B))
      }
    ),
    !O && /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__max-plus", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__max-plus-header", children: [
        /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__max-plus-title", children: "Max+" }),
        /* @__PURE__ */ _.jsx(
          Ph,
          {
            checked: f,
            disabled: C,
            onChange: (B) => g(b, B)
          }
        )
      ] }),
      /* @__PURE__ */ _.jsx("p", { className: "cleaning-mode-modal__max-plus-description", children: k })
    ] })
  ] });
}
function Bz({
  wetnessLevel: n,
  mopPadHumidity: o,
  onChangeWetness: i,
  entityId: l,
  slightlyDryLabel: s,
  moistLabel: d,
  wetLabel: m,
  disabled: f = !1
}) {
  const [p, g] = N.useState(null), v = p ?? n, b = vd(), { MIN: k, MAX: S } = Sk.WETNESS, T = (v - k) / (S - k) * 100, C = 20, O = `calc(${T}% + ${C / 2 - T * C / 100}px)`, A = (B) => {
    f || g(parseInt(B.target.value, 10));
  }, H = () => {
    !f && p !== null && p !== n && i(l, p), g(null);
  }, R = b ? "to left" : "to right", U = [
    { humidity: "slightly_dry", text: s },
    { humidity: "moist", text: d },
    { humidity: "wet", text: m }
  ];
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__slider-container ${f ? "cleaning-mode-modal__slider-container--disabled" : ""}`,
        children: /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
          /* @__PURE__ */ _.jsx(
            "input",
            {
              type: "range",
              min: k,
              max: S,
              value: v,
              onChange: A,
              onMouseUp: H,
              onTouchEnd: H,
              onBlur: H,
              disabled: f,
              className: "cleaning-mode-modal__slider",
              style: {
                background: `linear-gradient(${R}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${T}%, var(--accent-bg-secondary-hover) ${T}%, var(--accent-bg-secondary-hover) 100%)`
              }
            }
          ),
          /* @__PURE__ */ _.jsx(
            "div",
            {
              className: "cleaning-mode-modal__slider-tooltip",
              style: b ? { right: O } : { left: O },
              children: v
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__slider-labels", children: U.map(({ humidity: B, text: Q }) => /* @__PURE__ */ _.jsx(
      "span",
      {
        className: `cleaning-mode-modal__slider-label cleaning-mode-modal__slider-label--${Tt(o) === B ? "active" : "inactive"}`,
        children: Q
      },
      B
    )) })
  ] });
}
function Gz({
  waterVolume: n,
  waterVolumeList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: d = !1
}) {
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__power-grid ${d ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
    /* @__PURE__ */ _.jsx(
      no,
      {
        size: "small",
        selected: m === n,
        onClick: () => !d && i(l, m),
        icon: ch(m),
        disabled: d
      }
    ),
    /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__power-label", children: mS(m, s) })
  ] }, m)) });
}
function Kz({
  mopPadHumidity: n,
  mopPadHumidityList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: d = !1
}) {
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__power-grid ${d ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
    /* @__PURE__ */ _.jsx(
      no,
      {
        size: "small",
        selected: m === n,
        onClick: () => !d && i(l, m),
        icon: fS(m),
        disabled: d
      }
    ),
    /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__power-label", children: _S(m, s) })
  ] }, m)) });
}
function qz(n, o) {
  if (!o) return In(n);
  const i = `mop_washing_frequency.${Tt(n)}`, l = o(i);
  return l === i ? In(n) : l;
}
function Vz({
  selfCleanFrequency: n,
  selfCleanFrequencyList: o,
  selfCleanArea: i,
  selfCleanAreaMin: l,
  selfCleanAreaMax: s,
  selfCleanTime: d,
  selfCleanTimeMin: m,
  selfCleanTimeMax: f,
  onSelectFrequency: p,
  onChangeArea: g,
  onChangeTime: v,
  frequencyEntityId: b,
  areaEntityId: k,
  timeEntityId: S,
  t: T,
  frequencyDisabled: C = !1,
  areaDisabled: O = !1,
  timeDisabled: A = !1
}) {
  const [H, R] = N.useState(null), [U, B] = N.useState(null), Q = H ?? i, q = U ?? d, ee = hd(), ne = vd(), _e = Tt(n), re = _e === "by_area", I = _e === "by_time", W = re || I, oe = re ? Q : q, J = re ? l : m, E = re ? s : f, X = (oe - J) / (E - J) * 100, G = 20, le = `calc(${X}% + ${G / 2 - X * G / 100}px)`, ae = T ? T("units.minutes_short") : "m", x = ne ? "to left" : "to right", Y = re ? O : A, F = (se) => {
    if (Y) return;
    const ve = parseInt(se.target.value, 10);
    re ? R(ve) : B(ve);
  }, te = () => {
    Y || (re ? (H !== null && H !== i && g(k, H), R(null)) : I && (U !== null && U !== d && v(S, U), B(null)));
  };
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__horizontal-scroll ${C ? "cleaning-mode-modal__horizontal-scroll--disabled" : ""}`,
        children: o.map((se) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__mode-option", children: [
          /* @__PURE__ */ _.jsx(
            no,
            {
              size: "small",
              selected: se === n,
              onClick: () => !C && p(b, se),
              icon: dS(se),
              disabled: C
            }
          ),
          /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__mode-option-label", children: qz(se, T) })
        ] }, se))
      }
    ),
    W && /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__slider-container ${Y ? "cleaning-mode-modal__slider-container--disabled" : ""}`,
        style: { marginTop: "1rem" },
        children: /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
          /* @__PURE__ */ _.jsx(
            "input",
            {
              type: "range",
              min: J,
              max: E,
              value: oe,
              onChange: F,
              onMouseUp: te,
              onTouchEnd: te,
              onBlur: te,
              disabled: Y,
              className: "cleaning-mode-modal__slider",
              style: {
                background: `linear-gradient(${x}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${X}%, var(--accent-bg-secondary-hover) ${X}%, var(--accent-bg-secondary-hover) 100%)`
              }
            }
          ),
          /* @__PURE__ */ _.jsx(
            "div",
            {
              className: "cleaning-mode-modal__slider-tooltip",
              style: ne ? { right: le } : { left: le },
              children: re ? `${Q}${ee}` : `${q}${ae}`
            }
          )
        ] })
      }
    )
  ] });
}
function Xz(n, o) {
  const i = `cleaning_routes.${Tt(n)}`, l = o(i);
  return l === i ? In(n) : l;
}
function $z({
  cleaningRoute: n,
  cleaningRouteList: o,
  onSelect: i,
  entityId: l,
  disabled: s = !1
}) {
  const { t: d } = Be();
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__route-grid ${s ? "cleaning-mode-modal__route-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__route-option", children: [
    /* @__PURE__ */ _.jsx(
      no,
      {
        size: "small",
        selected: m === n,
        onClick: () => !s && i(l, m),
        icon: uS(m),
        disabled: s
      }
    ),
    /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__route-label", children: Xz(m, d) })
  ] }, m)) });
}
function Pz({
  cleaningMode: n,
  cleaningModeList: o,
  suctionLevel: i,
  suctionLevelList: l,
  wetnessLevel: s,
  mopPadHumidity: d,
  mopPadHumidityList: m,
  waterVolume: f,
  waterVolumeList: p,
  cleaningRoute: g,
  cleaningRouteList: v,
  maxSuctionPower: b,
  selfCleanArea: k,
  selfCleanFrequency: S,
  selfCleanFrequencyList: T,
  selfCleanAreaMin: C,
  selfCleanAreaMax: O,
  selfCleanTime: A,
  selfCleanTimeMin: H,
  selfCleanTimeMax: R,
  onCleaningModeSelect: U,
  showOnlyCleaningModeSelector: B = !1
}) {
  const Q = pt(), q = _n(), { controls: ee, phase: ne, isCustomizedCleaning: _e } = Qn(), { setSelectOption: re, setSwitch: I, setNumber: W, setFanSpeed: oe } = Ek(Q), J = yd(), { t: E } = Be(), X = J.mopMode ?? J.cleaningMode, G = J.waterLevel ?? J.waterVolume, le = !!J.wetnessLevel, ae = !!J.mopPadHumidity, x = !!G && !le && !ae, Y = !!J.selfCleanFrequency, F = !!J.cleaningRoute, te = xn(Q, X), se = ne === "cleaning" || ne === "paused", ve = Nn(q.attributes.suction_level_list), xe = Nn(q.attributes.fan_speed_list), Ne = typeof q.attributes.fan_speed == "string" ? q.attributes.fan_speed : "", ze = !!J.suctionLevel || xe.length > 0, ft = Dl(p, Nn(q.attributes.water_volume_list)), ie = Dl(
    m,
    Nn(q.attributes.mop_pad_humidity_list)
  ), ce = Dl(
    v,
    Nn(q.attributes.cleaning_route_list)
  ), ue = Dl(
    T,
    Nn(q.attributes.self_clean_frequency_list)
  ), ye = U ?? re, Se = N.useCallback(
    (gt, Wn) => {
      (se || !J.suctionLevel) && !_e ? oe(q.entity_id, Wn) : !se && J.suctionLevel && re(J.suctionLevel, Wn);
    },
    [se, _e, oe, re, q.entity_id, J.suctionLevel]
  ), ot = se || !B && te.unavailable, zt = Tt(n), Le = zt === "sweeping" || zt === "vacuum_only" || zt === "vacuum";
  return /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__content", children: [
    X && o.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
      /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.cleaning_mode_title") }),
      /* @__PURE__ */ _.jsx(
        Hz,
        {
          cleaningMode: n,
          cleaningModeList: o,
          onSelect: ye,
          entityId: X,
          t: E,
          customizeSelected: B,
          hideCustomize: se,
          disabled: ot
        }
      )
    ] }),
    !B && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      ze && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.suction_power_title") }),
        /* @__PURE__ */ _.jsx(
          Zz,
          {
            suctionLevel: i,
            suctionLevelList: l,
            attributeList: ve,
            fanSpeedList: xe,
            fanSpeed: Ne,
            cleaning: se,
            hasSuctionEntity: !!J.suctionLevel,
            maxSuctionPower: b,
            onSelectSuctionLevel: Se,
            onToggleMaxPower: I,
            suctionLevelEntityId: J.suctionLevel ?? q.entity_id,
            maxSuctionPowerEntityId: J.maxSuctionPower ?? J.suctionLevel ?? q.entity_id,
            maxPlusDescription: E("custom_mode.max_plus_description"),
            t: E,
            suctionLevelDisabled: !ee.canChangeSuctionPower,
            maxPowerDisabled: !ee.canToggleMaxPower,
            hideMaxPower: !J.maxSuctionPower
          }
        )
      ] }),
      x && G && !Le && ft.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.water_volume_title") }),
        /* @__PURE__ */ _.jsx(
          Gz,
          {
            waterVolume: f,
            waterVolumeList: ft.options,
            onSelect: re,
            entityId: G,
            t: E,
            disabled: !ft.clicksEnabled || !ee.canChangeWetness
          }
        )
      ] }),
      le && J.wetnessLevel && !Le && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.wetness_title") }),
        /* @__PURE__ */ _.jsx(
          Bz,
          {
            wetnessLevel: s,
            mopPadHumidity: d,
            onChangeWetness: W,
            entityId: J.wetnessLevel,
            slightlyDryLabel: E("custom_mode.slightly_dry"),
            moistLabel: E("custom_mode.moist"),
            wetLabel: E("custom_mode.wet"),
            disabled: !ee.canChangeWetness
          }
        )
      ] }),
      ae && J.mopPadHumidity && !Le && ie.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.mop_pad_humidity_title") }),
        /* @__PURE__ */ _.jsx(
          Kz,
          {
            mopPadHumidity: d,
            mopPadHumidityList: ie.options,
            onSelect: re,
            entityId: J.mopPadHumidity,
            t: E,
            disabled: !ie.clicksEnabled || !ee.canChangeWetness
          }
        )
      ] }),
      Y && J.selfCleanFrequency && J.selfCleanArea && J.selfCleanTime && ue.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.mop_washing_frequency_title") }),
        /* @__PURE__ */ _.jsx(
          Vz,
          {
            selfCleanFrequency: S,
            selfCleanFrequencyList: ue.options,
            selfCleanArea: k,
            selfCleanAreaMin: C,
            selfCleanAreaMax: O,
            selfCleanTime: A,
            selfCleanTimeMin: H,
            selfCleanTimeMax: R,
            onSelectFrequency: re,
            onChangeArea: W,
            onChangeTime: W,
            frequencyEntityId: J.selfCleanFrequency,
            areaEntityId: J.selfCleanArea,
            timeEntityId: J.selfCleanTime,
            t: E,
            frequencyDisabled: !ue.clicksEnabled || !ee.canChangeMopFrequency,
            areaDisabled: !1,
            timeDisabled: !1
          }
        )
      ] }),
      F && J.cleaningRoute && ce.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__section-header", children: /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: E("custom_mode.route_title") }) }),
        /* @__PURE__ */ _.jsx(
          $z,
          {
            cleaningRoute: g,
            cleaningRouteList: ce.options,
            onSelect: re,
            entityId: J.cleaningRoute,
            disabled: !ce.clicksEnabled || !ee.canChangeRoute
          }
        )
      ] })
    ] })
  ] });
}
const Iz = {
  quiet: "Q",
  silent: "Q",
  standard: "S",
  medium: "M",
  strong: "P",
  powerful: "P",
  turbo: "P",
  max: "M"
};
function Fz(n) {
  return n ? Iz[Tt(n)] ?? n.charAt(0).toUpperCase() : "-";
}
function Qz(n) {
  return n === null || !Number.isFinite(n) ? "-" : n <= 1 ? "L" : n === 2 ? "M" : "H";
}
function Wz({
  value: n,
  min: o,
  max: i,
  onChange: l,
  slightlyDryLabel: s,
  moistLabel: d,
  wetLabel: m,
  disabled: f = !1
}) {
  const [p, g] = N.useState(null), v = p ?? n, b = vd(), k = (v - o) / (i - o) * 100, S = 20, T = `calc(${k}% + ${S / 2 - k * S / 100}px)`, C = (R) => {
    f || g(parseInt(R.target.value, 10));
  }, O = () => {
    !f && p !== null && p !== n && l(p), g(null);
  }, A = b ? "to left" : "to right", H = [
    { key: 1, text: s },
    { key: 2, text: d },
    { key: 3, text: m }
  ];
  return /* @__PURE__ */ _.jsxs("div", { className: `customize-mode__wetness-slider ${f ? "customize-mode__wetness-slider--disabled" : ""}`, children: [
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__slider-container", children: /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
      /* @__PURE__ */ _.jsx(
        "input",
        {
          type: "range",
          min: o,
          max: i,
          step: 1,
          value: v,
          onChange: C,
          onMouseUp: O,
          onTouchEnd: O,
          onBlur: O,
          disabled: f,
          className: "cleaning-mode-modal__slider",
          style: {
            background: `linear-gradient(${A}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${k}%, var(--accent-bg-secondary-hover) ${k}%, var(--accent-bg-secondary-hover) 100%)`
          }
        }
      ),
      /* @__PURE__ */ _.jsx(
        "div",
        {
          className: "cleaning-mode-modal__slider-tooltip",
          style: b ? { right: T } : { left: T },
          children: v
        }
      )
    ] }) }),
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__slider-labels", children: H.map(({ key: R, text: U }) => /* @__PURE__ */ _.jsx(
      "span",
      {
        className: `cleaning-mode-modal__slider-label cleaning-mode-modal__slider-label--${v === R ? "active" : "inactive"}`,
        onClick: () => !f && l(R),
        style: { cursor: f ? "default" : "pointer" },
        children: U
      },
      R
    )) })
  ] });
}
function Jz({
  setting: n,
  setSuctionLevel: o,
  setWetnessLevel: i,
  setCleaningTimes: l,
  t: s
}) {
  return /* @__PURE__ */ _.jsxs("div", { className: "customize-mode__room-settings-content", children: [
    n.suctionLevelOptions.length > 0 && /* @__PURE__ */ _.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ _.jsx("span", { className: "customize-mode__setting-label", children: s("custom_mode.suction_power_title") }),
      /* @__PURE__ */ _.jsx("div", { className: "customize-mode__options", children: n.suctionLevelOptions.map((d) => /* @__PURE__ */ _.jsxs("div", { className: "customize-mode__option", children: [
        /* @__PURE__ */ _.jsx(
          no,
          {
            size: "small",
            selected: n.suctionLevel === d,
            onClick: () => o(n.roomId, d),
            icon: sh(d)
          }
        ),
        /* @__PURE__ */ _.jsx("span", { className: "customize-mode__option-label", children: rh(d, s) })
      ] }, d)) })
    ] }),
    n.wetnessLevel !== null && Number.isFinite(n.wetnessLevel) && /* @__PURE__ */ _.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ _.jsx("span", { className: "customize-mode__setting-label", children: s("custom_mode.wetness_title") }),
      /* @__PURE__ */ _.jsx(
        Wz,
        {
          value: n.wetnessLevel,
          min: n.wetnessMin,
          max: n.wetnessMax,
          onChange: (d) => i(n.roomId, d),
          slightlyDryLabel: s("custom_mode.slightly_dry"),
          moistLabel: s("custom_mode.moist"),
          wetLabel: s("custom_mode.wet")
        }
      )
    ] }),
    n.cleaningTimesOptions.length > 0 && /* @__PURE__ */ _.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ _.jsx("span", { className: "customize-mode__setting-label", children: s("customize.cycles") }),
      /* @__PURE__ */ _.jsx("div", { className: "customize-mode__options customize-mode__options--pills", children: n.cleaningTimesOptions.map((d) => /* @__PURE__ */ _.jsx(
        "button",
        {
          type: "button",
          className: `customize-mode__pill customize-mode__pill--cycle ${n.cleaningTimes === d ? "customize-mode__pill--selected" : ""}`,
          onClick: () => l(n.roomId, d),
          children: d
        },
        d
      )) })
    ] })
  ] });
}
function eN() {
  const { t: n } = Be(), o = pt(), i = as(), { get: l } = Ft(), s = Kh(
    i.map_entity,
    l("camera", "cleaning_map") ?? l("camera", "map"),
    o,
    i.entity
  ), d = s ? a5(o, s, i.room_names) : [], { roomSettings: m, setSuctionLevel: f, setWetnessLevel: p, setCleaningTimes: g } = L5({
    hass: o,
    vacuumEntityId: i.entity,
    rooms: d.map((v) => ({ id: v.id, name: v.name }))
  });
  return d.length === 0 ? /* @__PURE__ */ _.jsx("div", { className: "customize-mode", children: /* @__PURE__ */ _.jsx("div", { className: "customize-mode__empty", children: /* @__PURE__ */ _.jsx("p", { children: n("customize.no_rooms") }) }) }) : /* @__PURE__ */ _.jsx("div", { className: "customize-mode", children: /* @__PURE__ */ _.jsx("div", { className: "customize-mode__room-accordions", children: d.map((v) => {
    const b = m.get(v.id);
    if (!b) return null;
    const k = [];
    return b.suctionLevel && k.push(Fz(b.suctionLevel)), b.wetnessLevel !== null && Number.isFinite(b.wetnessLevel) && k.push(Qz(b.wetnessLevel)), b.cleaningTimes && k.push(`${b.cleaningTimes}x`), /* @__PURE__ */ _.jsx(
      un,
      {
        title: v.name,
        icon: /* @__PURE__ */ _.jsx("span", { className: "customize-mode__badges", children: k.map((S, T) => /* @__PURE__ */ _.jsx("span", { className: "customize-mode__badge", children: S }, T)) }),
        children: /* @__PURE__ */ _.jsx(
          Jz,
          {
            setting: b,
            setSuctionLevel: f,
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
function tN({ opened: n, onClose: o }) {
  const { t: i } = Be(), l = _n(), s = pt(), { phase: d } = Qn(), m = yd(), f = d === "cleaning" || d === "paused", p = (E) => or(E ? s.states[E] : void 0), g = p(m.mopMode ?? m.cleaningMode), v = p(m.suctionLevel), b = p(m.waterLevel ?? m.waterVolume), k = p(m.mopPadHumidity), S = p(m.cleaningRoute), T = p(m.selfCleanFrequency), C = g.value ?? lt(l.attributes.mop_mode ?? l.attributes.cleaning_mode, ""), O = v.value ?? "", A = lt(l.attributes.wetness_level, Pn.WETNESS_LEVEL), H = b.value ?? "", R = S.value ?? "", U = lt(l.attributes.max_suction_power, Pn.MAX_SUCTION_POWER), B = lt(l.attributes.self_clean_area, Pn.SELF_CLEAN_AREA), Q = T.value ?? "", q = k.value ?? "", ee = lt(l.attributes.self_clean_area_min, Pn.SELF_CLEAN_AREA_MIN), ne = lt(l.attributes.self_clean_area_max, Pn.SELF_CLEAN_AREA_MAX), _e = lt(l.attributes.previous_self_clean_time, Pn.SELF_CLEAN_TIME), re = lt(l.attributes.self_clean_time_min, Pn.SELF_CLEAN_TIME_MIN), I = lt(l.attributes.self_clean_time_max, Pn.SELF_CLEAN_TIME_MAX), [W, oe] = N.useState("standard"), J = [
    { value: "standard", label: i("cleaning_mode.standard") || "Standard" },
    { value: "room", label: i("customize.title") || "Room Customized" }
  ];
  return /* @__PURE__ */ _.jsx(ss, { opened: n, onClose: o, children: /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal", children: [
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__header", children: /* @__PURE__ */ _.jsx(
      Ih,
      {
        value: W,
        onChange: (E) => oe(E),
        options: J,
        disabled: f
      }
    ) }),
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__content-wrapper", children: W === "standard" ? /* @__PURE__ */ _.jsx(
      Pz,
      {
        cleaningMode: C,
        cleaningModeList: g.options,
        suctionLevel: O,
        suctionLevelList: v.options,
        wetnessLevel: A,
        mopPadHumidity: q,
        mopPadHumidityList: k.options,
        waterVolume: H,
        waterVolumeList: b.options,
        cleaningRoute: R,
        cleaningRouteList: S.options,
        maxSuctionPower: U,
        selfCleanArea: B,
        selfCleanFrequency: Q,
        selfCleanFrequencyList: T.options,
        selfCleanAreaMin: ee,
        selfCleanAreaMax: ne,
        selfCleanTime: _e,
        selfCleanTimeMin: re,
        selfCleanTimeMax: I
      }
    ) : /* @__PURE__ */ _.jsx(eN, {}) })
  ] }) });
}
function nN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = ir(n, i), d = pt(), { get: m } = Ft(), f = m(n.platform, n.key), p = xn(d, f), g = N.useCallback(
    (v) => {
      f && d.callService("switch", v ? "turn_on" : "turn_off", {
        entity_id: f
      });
    },
    [f, d]
  );
  return !f || p.disabled ? null : /* @__PURE__ */ _.jsxs("div", { className: `entity-item ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ _.jsx(Ph, { checked: p.isOn, disabled: p.unavailable, onChange: g })
  ] });
}
function aN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = ir(n, i), d = pt(), { get: m } = Ft(), f = m(n.platform, n.key), p = xn(d, f), { value: g, options: v } = or(p.entity);
  function b(S) {
    f && d.callService("select", "select_option", {
      entity_id: f,
      option: S
    });
  }
  if (!f || p.disabled || v.length === 0) return null;
  const k = g ?? "";
  if (n.useSegmentedControl) {
    const S = v.map((T) => ({
      value: T,
      label: In(T)
    }));
    return /* @__PURE__ */ _.jsxs("div", { className: `entity-item entity-item--segmented ${o ? "entity-item--child" : ""}`, children: [
      /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
        /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
        n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
      ] }),
      /* @__PURE__ */ _.jsx(
        Ih,
        {
          options: S,
          value: k,
          onChange: b,
          disabled: p.unavailable
        }
      )
    ] });
  }
  return /* @__PURE__ */ _.jsxs("div", { className: `entity-item entity-item--select ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ _.jsx(
      "select",
      {
        className: "entity-item__select",
        value: k,
        disabled: p.unavailable,
        onChange: (S) => b(S.target.value),
        children: v.map((S) => /* @__PURE__ */ _.jsx("option", { value: S, children: In(S) }, S))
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
function oN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = ir(n, i), d = pt(), { get: m } = Ft(), f = m(n.platform, n.key), p = xn(d, f), g = Zl(p.state), v = n.min ?? Zl(p.attributes.min) ?? 0, b = n.max ?? Zl(p.attributes.max) ?? 100, k = n.step ?? Zl(p.attributes.step) ?? 1, [S, T] = N.useState(g ?? v), [C, O] = N.useState(g);
  Object.is(g, C) || (O(g), T(g ?? v));
  const A = N.useCallback(() => {
    !f || g === null || S === g || d.callService("number", "set_value", {
      entity_id: f,
      value: S
    });
  }, [f, d, S, g]);
  if (!f || p.disabled) return null;
  const H = n.renderHint ?? "slider", R = H === "volume" ? "entity-item__slider--volume" : H === "brightness" ? "entity-item__slider--brightness" : "";
  return /* @__PURE__ */ _.jsxs("div", { className: `entity-item entity-item--slider ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ _.jsxs("div", { className: `entity-item__slider-container ${R}`, children: [
      /* @__PURE__ */ _.jsx(
        "input",
        {
          type: "range",
          className: "entity-item__slider",
          min: v,
          max: b,
          step: k,
          value: S,
          disabled: p.unavailable || g === null,
          onChange: (U) => T(Number(U.target.value)),
          onMouseUp: A,
          onTouchEnd: A,
          onKeyUp: A,
          onBlur: A
        }
      ),
      /* @__PURE__ */ _.jsxs("span", { className: "entity-item__slider-value", children: [
        Math.round(S),
        H === "volume" || H === "brightness" ? "%" : ""
      ] })
    ] })
  ] });
}
function iN({ definition: n, isChild: o = !1, buttonLabel: i, label: l }) {
  const { t: s } = Be(), d = ir(n, l), m = pt(), { get: f } = Ft(), { armedKey: p, tap: g } = Xh(), v = f(n.platform, n.key), b = xn(m, v), k = N.useCallback(() => {
    v && m.callService("button", "press", {
      entity_id: v
    });
  }, [v, m]);
  if (!v || b.disabled) return null;
  const S = p === v, T = n.confirm ? () => g(v, k) : k;
  return /* @__PURE__ */ _.jsxs("div", { className: `entity-item ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: d }),
      n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: s(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ _.jsx(
      "button",
      {
        className: `entity-item__button ${S ? "entity-item__button--armed" : ""}`,
        disabled: b.unavailable,
        onClick: T,
        children: S ? s("common.confirm_tap") : i ?? s("common.run")
      }
    )
  ] });
}
const rN = /^\d{2}:\d{2}/;
function lN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = ir(n, i), d = pt(), { get: m } = Ft(), f = m(n.platform, n.key), p = xn(d, f), g = p.state?.match(rN)?.[0] ?? "", v = N.useCallback(
    (b) => {
      f && d.callService("time", "set_value", {
        entity_id: f,
        time: b
      });
    },
    [f, d]
  );
  return !f || p.disabled ? null : /* @__PURE__ */ _.jsxs("div", { className: `entity-item entity-item--time ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ _.jsx(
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
function gv({ definition: n, isChild: o = !1, label: i }) {
  const l = pt(), { get: s } = Ft();
  if (n.parentKey && xn(l, s("switch", n.parentKey)).isOn === !!n.parentOff)
    return null;
  const d = o || !!n.parentKey;
  switch (n.platform) {
    case "switch":
      return /* @__PURE__ */ _.jsx(nN, { definition: n, isChild: d, label: i });
    case "select":
      return /* @__PURE__ */ _.jsx(aN, { definition: n, isChild: d, label: i });
    case "number":
      return /* @__PURE__ */ _.jsx(oN, { definition: n, isChild: d, label: i });
    case "button":
      return /* @__PURE__ */ _.jsx(iN, { definition: n, isChild: d, label: i });
    case "time":
      return /* @__PURE__ */ _.jsx(lN, { definition: n, isChild: d, label: i });
    default:
      return null;
  }
}
function Fn({ section: n, className: o }) {
  return /* @__PURE__ */ _.jsx("div", { className: `data-driven-section ${o ?? ""}`, children: n.entities.map((i) => /* @__PURE__ */ _.jsx(gv, { definition: i }, i.key)) });
}
function sN() {
  return /* @__PURE__ */ _.jsx(Fn, { section: md, className: "ai-detection-section" });
}
function cN() {
  return /* @__PURE__ */ _.jsx(Fn, { section: ld, className: "carpet-settings-section" });
}
const uN = [
  {
    key: "main_brush",
    labelKey: "settings.consumables.main_brush",
    percentKey: je.MAIN_BRUSH_LEFT.key,
    hoursKey: je.MAIN_BRUSH_TIME_LEFT.key,
    consumableKey: "main_brush"
  },
  {
    key: "side_brush",
    labelKey: "settings.consumables.side_brush",
    percentKey: je.SIDE_BRUSH_LEFT.key,
    hoursKey: je.SIDE_BRUSH_TIME_LEFT.key,
    consumableKey: "side_brush"
  },
  {
    key: "filter",
    labelKey: "settings.consumables.filter",
    percentKey: je.FILTER_LEFT.key,
    hoursKey: je.FILTER_TIME_LEFT.key,
    consumableKey: "filter"
  },
  {
    key: "sensor",
    labelKey: "settings.consumables.sensor",
    percentKey: je.SENSOR_DIRTY_LEFT.key,
    hoursKey: je.SENSOR_DIRTY_TIME_LEFT.key,
    consumableKey: "sensor"
  },
  {
    key: "mop_pad",
    labelKey: "settings.consumables.mop_pad",
    percentKey: je.MOP_PAD_LEFT.key,
    hoursKey: je.MOP_PAD_TIME_LEFT.key,
    consumableKey: "mop_pad"
  },
  {
    key: "silver_ion",
    labelKey: "settings.consumables.silver_ion",
    percentKey: je.SILVER_ION_LEFT.key,
    hoursKey: je.SILVER_ION_TIME_LEFT.key,
    consumableKey: "silver_ion"
  },
  {
    key: "detergent",
    labelKey: "settings.consumables.detergent",
    percentKey: je.DETERGENT_LEFT.key,
    hoursKey: je.DETERGENT_TIME_LEFT.key,
    consumableKey: "detergent"
  },
  {
    key: "squeegee",
    labelKey: "settings.consumables.squeegee",
    percentKey: je.SQUEEGEE_LEFT.key,
    hoursKey: je.SQUEEGEE_TIME_LEFT.key,
    consumableKey: "squeegee"
  },
  {
    key: "tank_filter",
    labelKey: "settings.consumables.tank_filter",
    percentKey: je.TANK_FILTER_LEFT.key,
    hoursKey: je.TANK_FILTER_TIME_LEFT.key,
    consumableKey: "tank_filter"
  },
  {
    key: "onboard_dirty_water_tank",
    labelKey: "settings.consumables.onboard_dirty_water_tank",
    percentKey: je.ONBOARD_DIRTY_WATER_TANK_LEFT.key,
    hoursKey: je.ONBOARD_DIRTY_WATER_TANK_TIME_LEFT.key,
    consumableKey: "onboard_dirty_water_tank"
  },
  {
    key: "dirty_water_channel",
    labelKey: "settings.consumables.dirty_water_channel",
    percentKey: je.DIRTY_WATER_CHANNEL_DIRTY_LEFT.key,
    hoursKey: je.DIRTY_WATER_CHANNEL_DIRTY_TIME_LEFT.key,
    consumableKey: "dirty_water_channel"
  },
  {
    key: "deodorizer",
    labelKey: "settings.consumables.deodorizer",
    percentKey: je.DEODORIZER_LEFT.key,
    hoursKey: je.DEODORIZER_TIME_LEFT.key,
    consumableKey: "deodorizer"
  },
  {
    key: "wheel",
    labelKey: "settings.consumables.wheel",
    percentKey: je.WHEEL_DIRTY_LEFT.key,
    hoursKey: je.WHEEL_DIRTY_TIME_LEFT.key,
    consumableKey: "wheel"
  },
  {
    key: "scale_inhibitor",
    labelKey: "settings.consumables.scale_inhibitor",
    percentKey: je.SCALE_INHIBITOR_LEFT.key,
    hoursKey: je.SCALE_INHIBITOR_TIME_LEFT.key,
    consumableKey: "scale_inhibitor"
  },
  {
    key: "fluffing_roller",
    labelKey: "settings.consumables.fluffing_roller",
    percentKey: je.FLUFFING_ROLLER_DIRTY_LEFT.key,
    hoursKey: je.FLUFFING_ROLLER_DIRTY_TIME_LEFT.key,
    consumableKey: "fluffing_roller"
  },
  {
    key: "roller_mop_filter",
    labelKey: "settings.consumables.roller_mop_filter",
    percentKey: je.ROLLER_MOP_FILTER_DIRTY_LEFT.key,
    hoursKey: je.ROLLER_MOP_FILTER_DIRTY_TIME_LEFT.key,
    consumableKey: "roller_mop_filter"
  },
  {
    key: "water_outlet_filter",
    labelKey: "settings.consumables.water_outlet_filter",
    percentKey: je.WATER_OUTLET_FILTER_DIRTY_LEFT.key,
    hoursKey: je.WATER_OUTLET_FILTER_DIRTY_TIME_LEFT.key,
    consumableKey: "water_outlet_filter"
  }
];
function hv(n) {
  return uN.filter((o) => {
    const i = n[o.percentKey];
    return i != null;
  });
}
function dN() {
  const { t: n } = Be(), o = _n(), i = pt(), { armedKey: l, tap: s } = Xh(), d = o.attributes, m = N.useCallback(
    (p) => {
      i.callService("botslab_vacuum", "reset_consumable", {
        entity_id: o.entity_id,
        consumable_type: p,
        consumable: p
      });
    },
    [i, o.entity_id]
  ), f = (p) => p >= 50 ? "var(--consumable-good, #34c759)" : p >= 20 ? "var(--consumable-warning, #ff9500)" : "var(--consumable-critical, #ff3b30)";
  return /* @__PURE__ */ _.jsx("div", { className: "consumables-section", children: hv(d).map((p) => {
    const g = lt(d[p.percentKey] ?? d[`${p.key}_life_pct`], 0), v = Math.min(100, Math.max(0, g)), b = lt(
      d[p.hoursKey] ?? d[`${p.key}_left_hours`] ?? d[`${p.key}_time_left`],
      0
    ), k = f(v), S = l === p.key;
    return /* @__PURE__ */ _.jsxs("div", { className: "consumables-section__item", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "consumables-section__info", children: [
        /* @__PURE__ */ _.jsx("span", { className: "consumables-section__label", children: n(p.labelKey) }),
        /* @__PURE__ */ _.jsxs("span", { className: "consumables-section__stats", children: [
          v,
          "% · ",
          b,
          "h ",
          n("settings.consumables.remaining")
        ] })
      ] }),
      /* @__PURE__ */ _.jsx("div", { className: "consumables-section__progress", children: /* @__PURE__ */ _.jsx(
        "div",
        {
          className: "consumables-section__progress-bar",
          style: {
            width: `${v}%`,
            backgroundColor: k
          }
        }
      ) }),
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: `consumables-section__reset ${S ? "consumables-section__reset--armed" : ""}`,
          onClick: () => s(p.key, () => m(p.consumableKey)),
          type: "button",
          children: n(S ? "common.confirm_tap" : "settings.consumables.reset")
        }
      )
    ] }, p.key);
  }) });
}
function mN() {
  const { t: n } = Be(), o = hd(), l = _n().attributes, s = l.firmware_version ?? l.sw_version ?? l.version, d = Ol(s) || Fi(s) ? s : "-", m = lt(l.total_cleaned_area ?? l.total_cleaning_area_sqm, 0), f = lt(l.total_cleaning_time ?? l.total_cleaning_time_minutes, 0), p = lt(l.cleaning_count ?? l.tasks_total_count, 0), g = l.ap && typeof l.ap == "object" ? l.ap : void 0, v = g?.ssid && g.ssid !== "-" ? g.ssid : l.wifi_ssid ?? l.ssid ?? "-", b = Ol(v) || Fi(v) ? v : "-", k = g?.rssi !== void 0 && g.rssi !== "-" ? g.rssi : l.wifi_rssi ?? l.rssi ?? "-", S = Ol(k) || Fi(k) ? k : "-", T = g?.ip && g.ip !== "-" ? g.ip : l.ip_address ?? l.ip ?? "-", C = Ol(T) || Fi(T) ? T : "-", O = S !== "-" && S !== "" && S !== void 0 && S !== null, A = [
    { labelKey: "settings.device_info.firmware", value: d },
    { labelKey: "settings.device_info.total_area", value: m, unit: o },
    { labelKey: "settings.device_info.total_time", value: f, unit: n("units.minutes") },
    { labelKey: "settings.device_info.total_cleans", value: p },
    { labelKey: "settings.device_info.wifi_ssid", value: b },
    { labelKey: "settings.device_info.wifi_signal", value: S, unit: O ? n("units.decibels") : void 0 },
    { labelKey: "settings.device_info.ip_address", value: C }
  ];
  return /* @__PURE__ */ _.jsx("div", { className: "device-info-section", children: A.map((H) => /* @__PURE__ */ _.jsxs("div", { className: "device-info-section__item", children: [
    /* @__PURE__ */ _.jsx("span", { className: "device-info-section__label", children: n(H.labelKey) }),
    /* @__PURE__ */ _.jsxs("span", { className: "device-info-section__value", children: [
      H.value,
      H.unit && ` ${H.unit}`
    ] })
  ] }, H.labelKey)) });
}
function fN() {
  return /* @__PURE__ */ _.jsx(Fn, { section: dd, className: "dock-settings-section" });
}
function _N() {
  return /* @__PURE__ */ _.jsx(Fn, { section: cd, className: "edge-corner-section" });
}
function pN() {
  return /* @__PURE__ */ _.jsx(Fn, { section: sd, className: "floor-settings-section" });
}
function gN() {
  return /* @__PURE__ */ _.jsx(Fn, { section: fd, className: "map-settings-section" });
}
function hN() {
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(Fn, { section: id, className: "quick-settings-section" }),
    /* @__PURE__ */ _.jsx(
      Fn,
      {
        section: rd,
        className: "quick-settings-section quick-settings-section--actions"
      }
    )
  ] });
}
function vN() {
  return /* @__PURE__ */ _.jsx(Fn, { section: ud, className: "volume-section" });
}
function $n(n, o) {
  return n.entities.some((i) => o(i.platform, i.key));
}
function yN({ opened: n, onClose: o }) {
  const { t: i } = Be(), l = _n(), { status: s, get: d, extras: m } = Ft(), f = s === "ready";
  return /* @__PURE__ */ _.jsx(ss, { opened: n, onClose: o, children: /* @__PURE__ */ _.jsxs("div", { className: "settings-panel", children: [
    /* @__PURE__ */ _.jsx("h2", { className: "settings-panel__title", children: i("settings.title") }),
    /* @__PURE__ */ _.jsx("div", { className: "settings-panel__scroll-wrapper", children: /* @__PURE__ */ _.jsxs("div", { className: "settings-panel__sections", children: [
      hv(l.attributes).length > 0 && /* @__PURE__ */ _.jsx(un, { title: i("settings.consumables.title"), icon: /* @__PURE__ */ _.jsx(M0, {}), children: /* @__PURE__ */ _.jsx(dN, {}) }),
      f && ($n(id, d) || $n(rd, d)) && /* @__PURE__ */ _.jsx(un, { title: i("settings.quick_settings.title"), icon: /* @__PURE__ */ _.jsx(h1, {}), children: /* @__PURE__ */ _.jsx(hN, {}) }),
      f && $n(ld, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.carpet.title"), icon: /* @__PURE__ */ _.jsx(H0, {}), children: /* @__PURE__ */ _.jsx(cN, {}) }),
      f && $n(sd, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.floor.title"), icon: /* @__PURE__ */ _.jsx(A0, {}), children: /* @__PURE__ */ _.jsx(pN, {}) }),
      f && $n(cd, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.edge_corner.title"), icon: /* @__PURE__ */ _.jsx(b0, {}), children: /* @__PURE__ */ _.jsx(_N, {}) }),
      f && $n(ud, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.volume.title"), icon: /* @__PURE__ */ _.jsx(j1, {}), children: /* @__PURE__ */ _.jsx(vN, {}) }),
      f && $n(dd, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.dock.title"), icon: /* @__PURE__ */ _.jsx(S0, {}), children: /* @__PURE__ */ _.jsx(fN, {}) }),
      f && $n(md, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.ai_detection.title"), icon: /* @__PURE__ */ _.jsx(f0, {}), children: /* @__PURE__ */ _.jsx(sN, {}) }),
      f && $n(fd, d) && /* @__PURE__ */ _.jsx(un, { title: i("settings.map.title"), icon: /* @__PURE__ */ _.jsx(Wi, {}), children: /* @__PURE__ */ _.jsx(gN, {}) }),
      m.length > 0 && /* @__PURE__ */ _.jsx(un, { title: i("settings.more.title"), icon: /* @__PURE__ */ _.jsx(z0, {}), children: m.map((p) => /* @__PURE__ */ _.jsx(
        gv,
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
      /* @__PURE__ */ _.jsx(un, { title: i("settings.device_info.title"), icon: /* @__PURE__ */ _.jsx(U0, {}), children: /* @__PURE__ */ _.jsx(mN, {}) })
    ] }) })
  ] }) });
}
function bN({
  selectedRooms: n,
  cleanInOrder: o,
  onToggleCleanInOrder: i,
  onRemoveRoom: l,
  disabled: s = !1
}) {
  const { t: d } = Be(), m = Array.from(n.entries());
  return /* @__PURE__ */ _.jsxs("div", { className: "room-selection-display", children: [
    /* @__PURE__ */ _.jsxs("div", { className: "room-selection-display__top", children: [
      /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__label", children: m.length > 0 ? d(o ? "room_display.cleaning_order_label" : "room_display.selected_label") : d(o ? "room_display.clean_in_order_hint" : "room_display.auto_order_hint") }),
      /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          className: `room-selection-display__order-toggle ${o ? "room-selection-display__order-toggle--active" : ""}`,
          onClick: i,
          disabled: s,
          "aria-pressed": o,
          title: d(o ? "room_display.clean_in_order_hint" : "room_display.auto_order_hint"),
          children: [
            o ? /* @__PURE__ */ _.jsx(B0, { size: 15 }) : /* @__PURE__ */ _.jsx(E1, { size: 15 }),
            /* @__PURE__ */ _.jsx("span", { children: d(o ? "room_display.clean_in_order" : "room_display.auto_order") })
          ]
        }
      )
    ] }),
    m.length > 0 && /* @__PURE__ */ _.jsx("div", { className: "room-selection-display__sequence", children: m.map(([f, p], g) => /* @__PURE__ */ _.jsxs(N.Fragment, { children: [
      o && g > 0 && /* @__PURE__ */ _.jsx(t0, { size: 13, className: "room-selection-display__arrow", "aria-hidden": "true" }),
      l && !s ? /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          className: "room-selection-display__chip room-selection-display__chip--interactive",
          onClick: () => l(f, p),
          "aria-label": d("room_display.remove_room", { name: p }),
          title: d("room_display.remove_room", { name: p }),
          children: [
            o && /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__badge", children: g + 1 }),
            /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__chip-name", children: p }),
            /* @__PURE__ */ _.jsx(Xo, { size: 12, className: "room-selection-display__chip-remove", "aria-hidden": "true" })
          ]
        }
      ) : /* @__PURE__ */ _.jsxs("span", { className: "room-selection-display__chip", children: [
        o && /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__badge", children: g + 1 }),
        /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__chip-name", children: p })
      ] })
    ] }, f)) })
  ] });
}
function Vu(n, o, i) {
  const l = or(o ? n.states[o] : void 0).value;
  return l || (typeof i == "string" ? i : "");
}
function kN({
  onClick: n,
  onRepeatClick: o,
  repeatCount: i
}) {
  const l = pt(), s = _n(), d = yd(), m = d.mopMode ?? d.cleaningMode;
  return /* @__PURE__ */ _.jsx(
    P5,
    {
      cleanGeniusMode: Vu(l, d.cleangeniusMode, s.attributes.cleangenius_mode),
      cleaningMode: Vu(
        l,
        m,
        s.attributes.mop_mode ?? s.attributes.cleaning_mode
      ),
      cleangenius: Vu(l, d.cleangenius, s.attributes.cleangenius),
      onClick: n,
      onRepeatClick: o,
      repeatCount: i
    }
  );
}
function SN({ hass: n, config: o }) {
  const i = n.states[o.entity], l = Mk(n, o.entity);
  fe.debug("DreameVacuumCard", "Loaded entity", i);
  const s = qk(o.language, n.language), d = th(s), { t: m } = Be(s), [f, p] = N.useState(null), [g, v] = N.useState(null), [b, k] = N.useState(null), {
    selectedMode: S,
    areaSelectionMode: T,
    selectedRooms: C,
    selectedZones: O,
    modalOpened: A,
    settingsPanelOpened: H,
    repeatCount: R,
    cleanInOrder: U,
    setSelectedMode: B,
    setSelectedRooms: Q,
    setSelectedZones: q,
    setModalOpened: ee,
    setSettingsPanelOpened: ne,
    toggleCleanInOrder: _e,
    handleModeChange: re,
    handleAreaSelectionModeChange: I,
    handleRoomToggle: W,
    cycleRepeatCount: oe,
    resetRepeatCount: J
  } = Hk({ vacuumEntityId: o.entity, defaultMode: o.default_mode }), E = Kh(
    o.map_entity,
    l.get("camera", "cleaning_map") ?? l.get("camera", "map"),
    n,
    o.entity
  ), X = E ? n.states[E]?.attributes : void 0, G = _5(i?.attributes.selected_map_id, X, g), le = G.floorReady && G.imageReady, ae = G.imageKey === g ? f : null, x = B5({
    hass: n,
    mapEntityId: E,
    imageWidth: ae?.width ?? 0,
    imageHeight: ae?.height ?? 0,
    roomNames: o.room_names
  }), Y = le ? x : { rooms: [], rotation: x.rotation, transform: null }, F = i ? i.state === "cleaning" || lt(i.attributes.started, !1) : !1, te = F || i?.state === "paused" || i?.state === "returning", se = i ? i.attributes.segment_cleaning === !0 : !1, ve = N.useRef(void 0);
  N.useEffect(() => {
    const Qt = ve.current !== void 0 && ve.current !== G.floorId;
    (ve.current === void 0 || Qt) && (ve.current = G.floorId);
    const Rt = r5(n, o.entity, E, o.room_names), wt = g5({
      floorChanged: Qt,
      mapReady: le,
      isSegmentCleaning: se,
      selectedRooms: C,
      activeSegments: Rt
    });
    wt.clearZone && q([]), wt.rooms && (fe.debug("DreameVacuumCard", "Updating room selection for the current floor", [...wt.rooms.keys()]), Q(wt.rooms)), wt.selectRoomMode && B("room");
  }, [
    G.floorId,
    le,
    se,
    n,
    o.entity,
    o.room_names,
    E,
    C,
    Q,
    q,
    B
  ]);
  const xe = N.useRef(F);
  N.useEffect(() => {
    E5(xe.current, F) && J(), xe.current = F;
  }, [F, J]);
  const { toast: Ne, showToast: ze, hideToast: ft } = iS(), { handlePause: ie, handleResume: ce, handleStop: ue, handleDock: ye, handleClean: Se, handleSaveNoGoZone: ot } = oS({
    hass: n,
    entityId: o.entity,
    mapEntityId: E,
    mapTransform: Y.transform,
    onSuccess: ze,
    onError: ze
  }), zt = N.useCallback(
    (Qt, Rt) => {
      const wt = C.has(Qt);
      W(Qt, Rt), ze(
        wt ? m("toast.deselected_room", { name: Rt }) : m("toast.selected_room", { name: Rt })
      );
    },
    [C, W, ze, m]
  ), Le = N.useRef(!1), gt = N.useCallback(async () => {
    if (!Le.current) {
      Le.current = !0;
      try {
        if (S === "zone" && (T === "no_go" || T === "no_mop")) {
          const Rt = T === "no_mop" ? "mop" : "forbid";
          await ot(
            O,
            ae?.width ?? 0,
            ae?.height ?? 0,
            Rt
          ) && q([]);
          return;
        }
        let Qt;
        if (S === "room") {
          const Rt = Vl(o.entity), wt = {};
          for (const dr of C.keys()) {
            const gn = Rt[dr];
            if (gn) {
              const At = w5(R, gn.cleaningTimes);
              wt[String(dr)] = {
                fan_speed: gn.suctionLevel,
                water_level: gn.wetnessLevel === 1 ? "low" : gn.wetnessLevel === 2 ? "medium" : "high",
                repeat_times: At
              };
            }
          }
          Object.keys(wt).length > 0 && (Qt = wt);
        }
        await Se(
          S,
          C,
          O,
          ae?.width,
          ae?.height,
          R,
          Qt,
          U
        );
      } finally {
        Le.current = !1;
      }
    }
  }, [
    S,
    T,
    C,
    O,
    ae,
    R,
    U,
    o.entity,
    Se,
    ot,
    q
  ]), Wn = N.useCallback(() => ne(!0), [ne]), Wo = N.useCallback(() => ne(!1), [ne]), ds = N.useCallback(() => ee(!0), [ee]), ms = N.useCallback(() => ee(!1), [ee]), Nt = N.useCallback(
    (Qt, Rt, wt) => {
      wt === G.imageToken && (v(G.imageKey), p({ width: Qt, height: Rt }));
    },
    [G.imageToken, G.imageKey]
  );
  if (!i)
    return /* @__PURE__ */ _.jsx("div", { className: "dreame-vacuum-card__error", children: m("errors.entity_not_found", { entity: o.entity }) });
  if (i.state === "unavailable" || i.state === "unknown")
    return /* @__PURE__ */ _.jsx("div", { className: "dreame-vacuum-card__error dreame-vacuum-card__error--unavailable", children: m("errors.entity_unavailable") });
  const fs = o.title || i.attributes.friendly_name || "Botslab Vacuum", ur = i5(i, S), Jo = typeof o.map_height == "number" ? `${o.map_height}px` : o.map_height, Ra = h5({
    hasCamera: !!(E && n.states[E]),
    imageFailed: G.imageToken !== null && b === G.imageToken,
    floorReady: G.floorReady,
    imageReady: G.imageReady,
    roomCount: Y.rooms.length,
    hasTransform: Y.transform !== null
  });
  return /* @__PURE__ */ _.jsx(M5, { hass: n, entity: i, config: o, language: s, deviceEntities: l, children: /* @__PURE__ */ _.jsxs(
    "div",
    {
      className: "dreame-vacuum-card",
      dir: d ? "rtl" : "ltr",
      style: Jo ? { "--map-max-height": Jo } : void 0,
      children: [
        /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__container", children: [
          /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__header", children: [
            /* @__PURE__ */ _.jsx(G5, { deviceName: fs, onSettingsClick: Wn }),
            /* @__PURE__ */ _.jsx($5, { onToast: ze, isSwitchingFloor: !G.floorReady, mapEntityId: E }),
            l.status === "error" && /* @__PURE__ */ _.jsx("p", { className: "dreame-vacuum-card__diagnostic", children: m("errors.entity_discovery_failed") }),
            Ra && /* @__PURE__ */ _.jsx("p", { className: "dreame-vacuum-card__diagnostic", children: m(`vacuum_map.diagnostic_${Ra}`) })
          ] }),
          /* @__PURE__ */ _.jsx("div", { className: "dreame-vacuum-card__map", children: /* @__PURE__ */ _.jsx(
            Az,
            {
              mapEntityId: E,
              geometry: Y,
              selectedMode: S,
              areaSelectionMode: T,
              selectedRooms: C,
              onRoomToggle: zt,
              zone: le ? O : [],
              onZoneChange: q,
              onImageDimensionsChange: Nt,
              onImageError: k,
              defaultRoomView: o.default_room_view,
              onZoneDeleted: ze,
              isFloorSwitching: !G.floorReady,
              cleanInOrder: U
            }
          ) }),
          /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__footer", children: [
            /* @__PURE__ */ _.jsx(
              kN,
              {
                onClick: ds,
                onRepeatClick: oe,
                repeatCount: R
              }
            ),
            /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__controls", children: [
              S === "room" && /* @__PURE__ */ _.jsx(
                bN,
                {
                  selectedRooms: C,
                  cleanInOrder: U,
                  onToggleCleanInOrder: _e,
                  onRemoveRoom: zt,
                  disabled: te
                }
              ),
              /* @__PURE__ */ _.jsx(
                Cz,
                {
                  selectedMode: ur,
                  areaSelectionMode: T,
                  onModeChange: re,
                  onAreaSelectionModeChange: I
                }
              ),
              /* @__PURE__ */ _.jsx(
                Yz,
                {
                  selectedMode: S,
                  areaSelectionMode: T,
                  selectedRoomsCount: C.size,
                  selectedZonesCount: O.length,
                  onClean: gt,
                  onPause: ie,
                  onResume: ce,
                  onStop: ue,
                  onDock: ye
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ _.jsx(tN, { opened: A, onClose: ms }),
        /* @__PURE__ */ _.jsx(yN, { opened: H, onClose: Wo }),
        Ne && /* @__PURE__ */ _.jsx(K5, { message: Ne, onClose: ft })
      ]
    }
  ) });
}
const xN = `.accordion{border-radius:.75rem;background:var(--card-bg, rgba(255, 255, 255, .8));overflow:hidden;margin-bottom:.5rem}.accordion__header{display:flex;align-items:center;justify-content:space-between;width:100%;padding:.875rem 1rem;background:none;border:none;cursor:pointer;color:var(--text-primary, #000);font-size:.9375rem;font-weight:500;text-align:left}[dir=rtl] .accordion__header{text-align:right}.accordion__header{transition:background-color .2s ease}.accordion__header:hover{background:var(--hover-bg, rgba(0, 0, 0, .03))}.accordion__header:active{background:var(--active-bg, rgba(0, 0, 0, .06))}.accordion__title-wrapper{display:flex;align-items:center;gap:.625rem}.accordion__icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.accordion__icon svg{width:1.25rem;height:1.25rem}.accordion__title{font-weight:500}.accordion__chevron{width:1.25rem;height:1.25rem;color:var(--text-secondary, #666);transition:transform .3s ease}.accordion__content{max-height:0;overflow:hidden;transition:max-height .3s ease}.accordion__content-inner{padding:0 1rem 1rem}.accordion--open .accordion__chevron{transform:rotate(180deg)}.accordion--open .accordion__content{max-height:1000px}.toggle{position:relative;display:inline-block;width:3.1875rem;height:1.9375rem}.toggle__input{opacity:0;width:0;height:0}.toggle__slider{position:absolute;cursor:pointer;inset:0;background-color:var(--surface-tertiary, #e0e0e0);transition:.4s;border-radius:1.9375rem}.toggle__knob{position:absolute;height:1.6875rem;width:1.6875rem;left:.125rem}[dir=rtl] .toggle__knob{left:auto;right:.125rem}.toggle__knob{bottom:.125rem;background-color:var(--surface-bg, white);transition:.4s;border-radius:50%;box-shadow:0 .125rem .25rem var(--card-shadow, rgba(0, 0, 0, .2))}.toggle__input:checked+.toggle__slider{background-color:var(--toggle-active);border:.125rem solid var(--toggle-active-border);box-shadow:0 0 0 .25rem var(--toggle-active-shadow-color)}.toggle__input:checked+.toggle__slider .toggle__knob{transform:translate(1.25rem)}[dir=rtl] .toggle__input:checked+.toggle__slider .toggle__knob{transform:translate(-1.25rem)}.toggle--disabled{opacity:.5;pointer-events:none}.circular-button{display:flex;flex-direction:column;align-items:center;gap:.5rem}.circular-button:hover:not(.circular-button--disabled){transform:translateY(-.125rem)}.circular-button--disabled{opacity:.5;pointer-events:none}.circular-button__circle{border-radius:50%;background:var(--surface-secondary, #f5f5f5);display:flex;align-items:center;justify-content:center;cursor:pointer;border:.0625rem solid var(--text-primary, black);transition:all .2s ease;color:var(--text-primary)}[dir=rtl] .circular-button__circle>:nth-child(2):not(:last-child){rotate:180deg}.circular-button__circle--small{width:3.5rem;height:3.5rem;font-size:1.5rem}.circular-button__circle--medium{width:4.5rem;height:4.5rem;font-size:1.75rem}.circular-button__circle--large{width:5.5rem;height:5.5rem;font-size:2rem}.circular-button__circle--selected{background:var(--toggle-active);border:.1875rem solid var(--toggle-active-border);box-shadow:0 0 0 .25rem var(--toggle-active-shadow-color);color:var(--text-primary)}.circular-button__circle:hover:not(.circular-button__circle--selected){background:var(--surface-tertiary, #ebebeb)}.circular-button__circle:active{transform:scale(.95)}.circular-button__icon{display:flex;align-items:center;justify-content:center}.circular-button__icon--svg{width:100%;height:100%;color:var(--text-primary, #1a1a1a)}.circular-button__icon--svg svg{width:100%;height:100%;display:block}.circular-button__circle--selected .circular-button__icon--svg{color:var(--text-primary-invert)}.circular-button__label{font-size:.8125rem;color:var(--text-primary, #1a1a1a);text-align:center;line-height:1.2}.modal{position:absolute;inset:20% 0 0;background:var(--surface-bg);border-top:1px solid var(--border-color);border-radius:1.125rem 1.125rem 0 0;padding:0 1.25rem 1.25rem;z-index:1000;max-height:80vh;overflow-y:hidden;color:var(--text-primary);box-shadow:0 -.5rem 1.5rem var(--card-shadow)}.modal::-webkit-scrollbar{display:none}.modal__backdrop{position:absolute;inset:0;background:var(--backdrop-bg);z-index:999;border-radius:var(--ha-card-border-radius, 1rem)}.modal__handle{width:2.25rem;height:.25rem;background:var(--handle-bg);border-radius:.125rem;margin:.75rem auto 1.125rem}.modal__content{height:90%}.segmented-control{display:flex;gap:.5rem;background:var(--surface-tertiary, #e8e8e8);border-radius:.75rem;padding:.25rem}.segmented-control--disabled{opacity:.5;pointer-events:none}.segmented-control__button{flex:1;border:none;border-radius:.625rem;padding:.75rem;font-size:.9375rem;font-weight:500;cursor:pointer;background-color:transparent;color:var(--text-primary, #1a1a1a);transition:all .2s}.segmented-control__button--active{background-color:var(--surface-bg, white);box-shadow:0 .125rem .25rem var(--card-shadow, rgba(0, 0, 0, .08))}.segmented-control__button:hover:not(.segmented-control__button--active){background-color:var(--surface-bg-hover, rgba(255, 255, 255, .5))}.toast{position:absolute;top:1rem;left:50%;transform:translate(-50%);background:var(--surface-bg);border:1px solid var(--border-color);border-radius:.625rem;padding:.625rem .875rem;display:flex;align-items:center;gap:.75rem;box-shadow:0 .25rem .75rem var(--card-shadow-hover);animation:toast-slide-down .18s ease-out;z-index:1000;max-width:90%}@keyframes toast-slide-down{0%{transform:translate(-50%) translateY(-.75rem);opacity:0}to{transform:translate(-50%) translateY(0);opacity:1}}.toast__message{color:var(--text-primary);font-size:.875rem;line-height:1.35}.toast__close{background:none;border:none;border-radius:.375rem;color:var(--text-secondary);font-size:1.25rem;cursor:pointer;padding:0;width:1.75rem;height:1.75rem;display:flex;align-items:center;justify-content:center;line-height:1;transition:color .16s ease,background-color .16s ease}.toast__close:hover{color:var(--text-primary);background:var(--surface-secondary)}.toast__close:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.error-boundary{display:flex;align-items:center;justify-content:center;min-height:200px;padding:1.5rem;background:var(--surface-bg, #f5f5f5);border-radius:.75rem}.error-boundary__content{text-align:center;max-width:300px}.error-boundary__icon{width:48px;height:48px;margin:0 auto 1rem;background:var(--error-color, #ff3b30);color:var(--text-primary-invert, #fff);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700}.error-boundary__title{margin:0 0 .5rem;font-size:1.125rem;font-weight:600;color:var(--text-primary, #1a1a1a)}.error-boundary__message{margin:0 0 1rem;font-size:.875rem;color:var(--text-secondary, #666);line-height:1.4}.error-boundary__retry{padding:.5rem 1rem;background:var(--accent-color, #007aff);color:var(--text-primary-invert, #fff);border:none;border-radius:.5rem;font-size:.875rem;font-weight:500;cursor:pointer;transition:background .2s ease}.error-boundary__retry:hover{background:var(--accent-color-hover, #0056b3)}.header{padding:1.125rem 1.25rem 0;text-align:center}.header__top{display:flex;justify-content:space-between;align-items:center;gap:.5rem}.header__title-wrapper{flex:1;min-width:0;text-align:center;padding-left:2.5rem}[dir=rtl] .header__title-wrapper{padding-left:0;padding-right:2.5rem}.header__settings-btn{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;flex-shrink:0;padding:0;background:transparent;border:1px solid transparent;color:var(--text-secondary, #64748b);cursor:pointer;border-radius:.625rem;transition:background .15s ease,border-color .15s ease,color .15s ease}.header__settings-btn svg{width:1.1875rem;height:1.1875rem}.header__settings-btn:hover{background:var(--surface-bg-hover);color:var(--text-primary, #111827)}.header__settings-btn:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.header__settings-btn:active{background:var(--surface-tertiary)}.header__title{margin:0;font-size:1.0625rem;font-weight:600;letter-spacing:-.015em;line-height:1.3;color:var(--text-primary, #111827);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.header__status{margin:.125rem 0 0;font-size:.8125rem;font-weight:500;line-height:1.3;color:var(--text-secondary, #64748b)}.header__status--error{color:var(--error-color, #ef4444)}.header__progress{margin:.625rem auto 0;max-width:13.5rem}.header__progress-bar{width:100%;height:.25rem;background-color:var(--surface-tertiary, #e8e8e8);border-radius:.25rem;overflow:hidden}.header__progress-fill{height:100%;background-color:var(--accent-color, #03a9f4);transition:width .25s ease}.header__progress-text{margin:.25rem 0 0;font-size:.75rem;color:var(--text-tertiary, #94a3b8);font-variant-numeric:tabular-nums}.header__stats{display:flex;justify-content:center;align-items:center;gap:1rem;padding:.5rem .75rem;margin-top:.75rem;border-radius:.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);font-size:.875rem;color:var(--text-primary, #111827)}.header__stat{display:flex;align-items:center;gap:.3125rem;white-space:nowrap}.header__stat-icon{display:flex;align-items:center;color:var(--accent-color)}.header__stat-icon svg{width:1.125rem;height:1.125rem}.header__stat-icon--cleaning-time,.header__stat-icon--area{display:flex}.header__stat-value{display:flex;font-weight:600;font-variant-numeric:tabular-nums;unicode-bidi:plaintext}.header__stat-value--cleaning-time{unicode-bidi:unset}.map-selector{display:flex;justify-content:center;padding:0 1.25rem}.map-selector__bar{display:inline-flex;align-items:center;gap:.375rem;max-width:100%}.map-selector__picker{min-width:0}.map-selector__button{display:inline-flex;align-items:center;gap:.4375rem;min-height:2.75rem;padding:.4375rem .875rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;color:var(--text-primary);font-size:.875rem;font-weight:500;white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease}.map-selector__button:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.map-selector__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-selector__button--open{background:var(--surface-bg-hover);border-color:var(--accent-color)}.map-selector__button--static{cursor:default;opacity:1}.map-selector__button--disabled{opacity:.55;cursor:not-allowed}.map-selector__sync-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;padding:0;flex-shrink:0;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,border-color .15s ease,color .15s ease}.map-selector__sync-btn:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color));color:var(--accent-color)}.map-selector__sync-btn:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-selector__sync-btn--syncing,.map-selector__sync-btn:disabled{color:var(--accent-color);cursor:default}.map-selector__icon{display:flex;align-items:center;color:var(--accent-color);flex-shrink:0}.map-selector__spinner{animation:map-selector-spin .85s linear infinite}.map-selector__label{max-width:11.5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector__chevron{color:var(--text-secondary);flex-shrink:0;transition:transform .15s ease}.map-selector__chevron--open{transform:rotate(180deg)}.modal.map-selector-modal{top:auto;max-height:86%;height:auto;display:flex;flex-direction:column;padding:0 1rem max(1rem,env(safe-area-inset-bottom));animation:map-selector-sheet-in .2s cubic-bezier(.16,1,.3,1)}.modal.map-selector-modal .modal__handle{flex-shrink:0;margin:.625rem auto .75rem}.modal.map-selector-modal .modal__content{height:auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.map-selector-modal__body{display:flex;flex-direction:column;min-height:0;max-height:100%;gap:.75rem}.map-selector-modal__header{display:flex;align-items:center;gap:.5rem;flex-shrink:0;padding-bottom:.5rem;border-bottom:1px solid var(--border-color)}.map-selector-modal__title-wrap{flex:1;min-width:0}.map-selector-modal__title{margin:0;font-size:1rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__subtitle{margin:.125rem 0 0;font-size:.75rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__icon-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;flex-shrink:0;padding:0;border:none;border-radius:.625rem;background:transparent;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease}.map-selector-modal__icon-btn:hover{background:var(--surface-bg-hover);color:var(--text-primary)}.map-selector-modal__icon-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__list{display:flex;flex-direction:column;gap:.5rem;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:.125rem 0 .25rem;max-height:24rem}.map-selector-modal__item{display:flex;align-items:center;gap:.75rem;min-height:4.75rem;padding:.5rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);transition:background .15s ease,border-color .15s ease}.map-selector-modal__item:hover{background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 40%,var(--border-color))}.map-selector-modal__item--selected{background:var(--accent-bg-secondary);border-color:var(--accent-color)}.map-selector-modal__item--expired{opacity:.74}.map-selector-modal__thumb-btn{position:relative;display:flex;align-items:center;justify-content:center;width:5.25rem;height:3.75rem;flex-shrink:0;padding:.25rem;border:1px solid color-mix(in srgb,var(--border-color) 80%,transparent);border-radius:.5rem;background:#12161e;overflow:hidden;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:border-color .15s ease,transform .15s ease}.map-selector-modal__thumb-btn:hover{border-color:var(--accent-color)}.map-selector-modal__thumb-btn:active{transform:scale(.97)}.map-selector-modal__thumb-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__thumb-img{width:100%;height:100%;object-fit:contain;display:block}.map-selector-modal__thumb-fallback{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.375rem;width:100%;height:100%;color:#94a3b8;font-size:.75rem;text-align:center;padding:.25rem}.map-selector-modal__thumb-fallback--expired{color:#94a3b8}.map-selector-modal__thumb-fallback--large{min-height:11rem;font-size:.8125rem}.map-selector-modal__select-btn{flex:1;min-width:0;min-height:3.25rem;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:.25rem;padding:.25rem 0;border:none;background:transparent;color:inherit;text-align:start;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.map-selector-modal__select-btn:focus-visible{outline:none;border-radius:.375rem;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__item-name{width:100%;font-size:.9375rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__item-meta{width:100%;font-size:.75rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__item-actions{display:flex;align-items:center;gap:.25rem;flex-shrink:0}.map-selector-modal__item-check{color:var(--accent-color);flex-shrink:0}.map-selector-modal__inspect-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;padding:0;border:none;border-radius:.5rem;background:transparent;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease}.map-selector-modal__inspect-btn:hover{background:var(--surface-bg-hover);color:var(--accent-color)}.map-selector-modal__inspect-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__inspect{display:flex;flex-direction:column;gap:.75rem;min-height:0;overflow-y:auto;overscroll-behavior:contain}.map-selector-modal__stage{display:flex;align-items:center;justify-content:center;width:100%;min-height:11.5rem;max-height:20rem;padding:.75rem;border:1px solid var(--border-color);border-radius:.75rem;background:#12161e;overflow:hidden;box-sizing:border-box}.map-selector-modal__stage-img{max-width:100%;max-height:18rem;width:auto;height:auto;object-fit:contain;display:block}.map-selector-modal__rooms-line{font-size:.8125rem;line-height:1.45;color:var(--text-secondary);text-align:center;padding:0 .25rem}.map-selector-modal__primary-cta{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;width:100%;min-height:3rem;padding:.625rem 1.25rem;border:none;border-radius:.75rem;background:var(--accent-color);color:var(--text-primary-invert);font-size:.9375rem;font-weight:600;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,transform .12s ease,opacity .15s ease}.map-selector-modal__primary-cta:hover:not(:disabled){background:var(--accent-color-hover)}.map-selector-modal__primary-cta:active:not(:disabled){transform:scale(.985)}.map-selector-modal__primary-cta:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__primary-cta--active,.map-selector-modal__primary-cta:disabled{background:var(--surface-secondary);color:var(--text-secondary);border:1px solid var(--border-color);cursor:default}@container dreame-card (min-width: 40rem){.modal.map-selector-modal{left:50%;right:auto;transform:translate(-50%);width:min(38rem,100% - 2rem);bottom:1rem;border:1px solid var(--border-color);border-radius:1rem;box-shadow:0 12px 32px var(--card-shadow-hover)}.map-selector-modal__list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.625rem}}@media(prefers-reduced-motion:reduce){.modal.map-selector-modal{animation:none}}@keyframes map-selector-sheet-in{0%{opacity:0;transform:translateY(1rem)}to{opacity:1;transform:translateY(0)}}@keyframes map-selector-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.mode-tabs{display:flex;gap:.25rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.25rem;margin-bottom:.75rem}.mode-tabs--disabled{opacity:.5;pointer-events:none}.mode-tabs__button{flex:1;display:flex;align-items:center;justify-content:center;min-height:2.375rem;border:1px solid transparent;border-radius:.5625rem;padding:.5rem .625rem;font-weight:500;font-size:.875rem;white-space:nowrap;cursor:pointer;transition:background-color .15s ease,color .15s ease,border-color .15s ease,box-shadow .15s ease;background-color:transparent;color:var(--text-secondary)}.mode-tabs__button-icon svg{scale:.5;color:var(--text-secondary)}.mode-tabs__button--active{background-color:var(--surface-bg);border-color:var(--border-color);color:var(--text-primary);font-weight:600;box-shadow:0 1px 3px var(--card-shadow)}.mode-tabs__button:hover:not(.mode-tabs__button--active):not(:disabled){background-color:var(--surface-bg-hover);color:var(--text-primary)}.mode-tabs__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.mode-tabs__button:disabled{cursor:not-allowed}.mode-tabs__area-select{position:relative;flex:1}.mode-tabs__area-select .mode-tabs__button{width:100%;gap:.25rem}.mode-tabs__chevron{width:.9375rem;height:.9375rem;transition:transform .15s ease}.mode-tabs__chevron--open{transform:rotate(180deg)}.mode-tabs__menu{position:absolute;inset-block-end:calc(100% + .375rem);inset-inline-end:0;z-index:20;min-width:9rem;padding:.25rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-bg);box-shadow:0 8px 24px var(--card-shadow-hover)}.mode-tabs__menu-item{width:100%;padding:.5625rem .75rem;border:0;border-radius:.5rem;background:transparent;color:var(--text-primary);font:inherit;font-size:.875rem;text-align:start;white-space:nowrap;cursor:pointer;transition:background .14s ease}.mode-tabs__menu-item:hover{background:var(--surface-bg-hover)}.mode-tabs__menu-item--active{background:var(--accent-bg-secondary);color:var(--accent-color);font-weight:600}.action-buttons{display:flex;gap:.625rem;margin-top:.75rem}.action-buttons__clean,.action-buttons__dock,.action-buttons__pause,.action-buttons__resume,.action-buttons__stop{flex:1;min-height:2.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.625rem .875rem;font-size:.9375rem;font-weight:600;white-space:nowrap;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.4375rem;transition:background .15s ease,border-color .15s ease,transform .15s ease,box-shadow .15s ease;color:var(--text-primary)}.action-buttons__clean:hover:not(:disabled),.action-buttons__dock:hover:not(:disabled),.action-buttons__pause:hover:not(:disabled),.action-buttons__resume:hover:not(:disabled),.action-buttons__stop:hover:not(:disabled){transform:translateY(-1px)}.action-buttons__clean:active:not(:disabled),.action-buttons__dock:active:not(:disabled),.action-buttons__pause:active:not(:disabled),.action-buttons__resume:active:not(:disabled),.action-buttons__stop:active:not(:disabled){transform:translateY(0)}.action-buttons__clean:focus-visible,.action-buttons__dock:focus-visible,.action-buttons__pause:focus-visible,.action-buttons__resume:focus-visible,.action-buttons__stop:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.action-buttons__clean:disabled,.action-buttons__dock:disabled,.action-buttons__pause:disabled,.action-buttons__resume:disabled,.action-buttons__stop:disabled{opacity:.5;cursor:not-allowed}.action-buttons__clean--selected,.action-buttons__dock--selected,.action-buttons__pause--selected,.action-buttons__resume--selected,.action-buttons__stop--selected{border-color:var(--toggle-active-border);box-shadow:0 4px 12px var(--accent-color-shadow-color)}.action-buttons__clean{color:var(--text-primary-invert);background:var(--accent-color);border-color:var(--accent-color)}.action-buttons__clean:hover:not(:disabled){background:var(--accent-color-hover);border-color:var(--accent-color-hover)}.action-buttons__pause{background:var(--accent-bg-secondary);color:var(--accent-color);border-color:color-mix(in srgb,var(--accent-color) 40%,transparent)}.action-buttons__pause:hover:not(:disabled){background:var(--accent-bg)}.action-buttons__resume{background:color-mix(in srgb,var(--success-color, #22c55e) 12%,transparent);color:var(--success-color, #22c55e);border-color:color-mix(in srgb,var(--success-color, #22c55e) 40%,transparent)}.action-buttons__resume:hover:not(:disabled){background:color-mix(in srgb,var(--success-color, #22c55e) 20%,transparent)}.action-buttons__stop{background:color-mix(in srgb,var(--error-color, #ef4444) 10%,transparent);color:var(--error-color, #ef4444);border-color:color-mix(in srgb,var(--error-color, #ef4444) 38%,transparent)}.action-buttons__stop:hover:not(:disabled){background:color-mix(in srgb,var(--error-color, #ef4444) 18%,transparent)}.action-buttons__dock{background:var(--surface-secondary);color:var(--text-primary);border-color:var(--border-color)}.action-buttons__dock:hover:not(:disabled){background:var(--surface-bg-hover)}.cleaning-mode-button-wrapper{margin:.25rem 1.25rem 0;width:calc(100% - 2.5rem);display:flex;align-items:center;gap:.5rem}.cleaning-mode-button-wrapper__repeats,.cleaning-mode-button-wrapper__shortcuts{background:var(--surface-secondary);color:var(--accent-color);border:1px solid var(--border-color);border-radius:.75rem;width:2.75rem;height:2.75rem;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.875rem;font-weight:600;font-variant-numeric:tabular-nums;flex-shrink:0;transition:background .15s ease,border-color .15s ease,transform .15s ease}.cleaning-mode-button-wrapper__repeats:hover:not(:disabled),.cleaning-mode-button-wrapper__shortcuts:hover:not(:disabled){background:var(--accent-bg-secondary);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.cleaning-mode-button-wrapper__repeats:focus-visible,.cleaning-mode-button-wrapper__shortcuts:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.cleaning-mode-button-wrapper__repeats:active:not(:disabled),.cleaning-mode-button-wrapper__shortcuts:active:not(:disabled){transform:scale(.96)}.cleaning-mode-button-wrapper__repeats:disabled,.cleaning-mode-button-wrapper__shortcuts:disabled{opacity:.5;cursor:not-allowed}.cleaning-mode-button-wrapper__shortcuts{font-size:1rem}.cleaning-mode-button-wrapper__shortcuts svg{scale:.8}.cleaning-mode-button{flex:1;min-width:0;min-height:2.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.5rem .875rem .5rem .5rem;color:var(--text-primary);font-weight:500;font-size:.875rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:.5rem;transition:background .15s ease,border-color .15s ease,transform .15s ease}.cleaning-mode-button:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 40%,var(--border-color))}.cleaning-mode-button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.cleaning-mode-button:active:not(:disabled){transform:scale(.99)}.cleaning-mode-button--disabled,.cleaning-mode-button:disabled{opacity:.5;cursor:not-allowed;pointer-events:none}.cleaning-mode-button__content{display:flex;align-items:center;min-width:0}.cleaning-mode-button__icon{scale:.7;display:flex;flex-shrink:0}.cleaning-mode-button__text{font-weight:500;font-size:.8125rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cleaning-mode-button__arrow{font-size:1.125rem;color:var(--text-tertiary);flex-shrink:0}.vacuum-position-marker{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:10}.vacuum-position-marker__bg{fill:var(--vacuum-marker-bg, rgba(255, 255, 255, .9));stroke:var(--vacuum-marker-stroke, #4caf50);stroke-width:2;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}.vacuum-position-marker__icon{fill:var(--vacuum-marker-color, #4caf50)}.vacuum-position-marker--cleaning .vacuum-position-marker__bg{animation:vacuum-pulse 1.5s ease-in-out infinite}.charger-marker{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5}.charger-marker__bg{fill:var(--charger-marker-bg, rgba(255, 255, 255, .9));stroke:var(--charger-marker-stroke, #ffc107);stroke-width:2;filter:drop-shadow(0 1px 3px rgba(0,0,0,.25))}.charger-marker__icon{fill:var(--charger-marker-color, #ffc107)}@keyframes vacuum-pulse{0%{opacity:1}50%{opacity:.7}to{opacity:1}}.vacuum-map{position:relative;margin:0 1.25rem;border-radius:.875rem;overflow:hidden;background:var(--surface-secondary);border:1px solid var(--border-color);min-height:18.75rem;display:flex;align-items:center;justify-content:center;--map-max-height-fallback: none}.vacuum-map--locked .react-transform-wrapper{touch-action:pan-y}.vacuum-map__content{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.vacuum-map__image{display:block;width:100%;height:auto;max-height:var(--map-max-height, var(--map-max-height-fallback, none));object-fit:contain;border-radius:.875rem;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;transition:opacity .18s ease}.vacuum-map__image--switching{opacity:.45}.vacuum-map__placeholder{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:2rem 1.25rem;color:var(--text-secondary);text-align:center;font-size:.875rem}.vacuum-map__placeholder-icon{color:var(--text-tertiary)}.vacuum-map__placeholder-title{margin:0;font-weight:500;color:var(--text-primary)}.vacuum-map__placeholder small{font-size:.75rem;color:var(--text-tertiary)}.vacuum-map__switching{position:absolute;inset-inline-start:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:.5rem;padding:.5rem .875rem;border-radius:.625rem;background:color-mix(in srgb,var(--surface-bg) 92%,transparent);border:1px solid var(--border-color);box-shadow:0 4px 16px var(--card-shadow-hover);color:var(--text-primary);font-size:.8125rem;font-weight:500;white-space:nowrap;pointer-events:none;z-index:12}.vacuum-map__switching-spinner{color:var(--accent-color);animation:vacuum-map-spin .85s linear infinite}.vacuum-map__overlay{position:absolute;inset-inline:.75rem;bottom:.75rem;background:color-mix(in srgb,var(--surface-bg) 88%,transparent);border:1px solid var(--border-color);border-radius:.625rem;padding:.375rem .75rem;width:fit-content;max-width:calc(100% - 1.5rem);margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:500;color:var(--text-secondary);text-align:center;pointer-events:none;z-index:4}.vacuum-map__zone-bar{position:absolute;inset-inline:.75rem;bottom:.75rem;background:color-mix(in srgb,var(--surface-bg) 92%,transparent);border:1px solid var(--border-color);border-radius:.625rem;padding:.375rem .625rem;width:fit-content;max-width:calc(100% - 1.5rem);margin:0 auto;display:flex;align-items:center;justify-content:center;gap:.625rem;box-shadow:0 2px 10px var(--card-shadow);z-index:12}.vacuum-map__zone-bar-hint{font-size:.75rem;font-weight:500;color:var(--text-secondary);text-align:center;line-height:1.3}.vacuum-map__zone-bar-clear{display:inline-flex;align-items:center;gap:.25rem;padding:.25rem .5rem;border-radius:.375rem;border:1px solid color-mix(in srgb,var(--error-color, #ef4444) 35%,transparent);background:color-mix(in srgb,var(--error-color, #ef4444) 10%,transparent);color:var(--error-color, #ef4444);font-size:.75rem;font-weight:600;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease}.vacuum-map__zone-bar-clear:hover{background:color-mix(in srgb,var(--error-color, #ef4444) 18%,transparent);border-color:color-mix(in srgb,var(--error-color, #ef4444) 55%,transparent)}.vacuum-map__zone-bar-clear:focus-visible{outline:2px solid var(--error-color, #ef4444);outline-offset:2px}.vacuum-map__cycles{position:absolute;right:1rem}[dir=rtl] .vacuum-map__cycles{right:auto;left:1rem}.vacuum-map__cycles{bottom:1rem;width:2.5rem;height:2.5rem;border-radius:.375rem}.vacuum-map__zone{position:absolute;border:2px solid var(--accent-color);background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--accent-color) 20%,transparent),color-mix(in srgb,var(--accent-color) 20%,transparent) .5rem,color-mix(in srgb,var(--accent-color) 6%,transparent) .5rem 1rem);pointer-events:auto;border-radius:.5rem;box-shadow:0 2px 10px var(--accent-shadow);touch-action:none;-webkit-user-select:none;user-select:none;box-sizing:border-box}.vacuum-map__zone--movable{cursor:grab}.vacuum-map__zone--active{cursor:grabbing;border-width:2.5px;box-shadow:0 4px 16px var(--accent-shadow);z-index:6}.vacuum-map__zone--draft{border-style:dashed;pointer-events:none;opacity:.9}.vacuum-map__zone--nogo{border-color:var(--error-color, #ef4444);background:repeating-linear-gradient(45deg,#ef444438,#ef444438 .5rem,#ef44440f .5rem 1rem);box-shadow:0 2px 10px #ef44444d}.vacuum-map__zone--nogo .vacuum-map__zone-handle,.vacuum-map__zone--nogo .vacuum-map__zone-corner{background:var(--error-color, #ef4444)}.vacuum-map__zone--nogo .vacuum-map__zone-badge{background:color-mix(in srgb,var(--error-color, #ef4444) 88%,#000)}.vacuum-map__zone--nomop{border-color:var(--warning-color, #f59e0b);background:repeating-linear-gradient(45deg,#f59e0b38,#f59e0b38 .5rem,#f59e0b0f .5rem 1rem);box-shadow:0 2px 10px #f59e0b4d}.vacuum-map__zone--nomop .vacuum-map__zone-handle,.vacuum-map__zone--nomop .vacuum-map__zone-corner{background:var(--warning-color, #f59e0b)}.vacuum-map__zone--nomop .vacuum-map__zone-badge{background:color-mix(in srgb,var(--warning-color, #f59e0b) 88%,#000)}.vacuum-map__zone-badge{position:absolute;top:.375rem;left:.375rem}[dir=rtl] .vacuum-map__zone-badge{left:auto;right:.375rem}.vacuum-map__zone-badge{transform-origin:top left;display:inline-flex;align-items:center;gap:.3125rem;padding:.125rem .4375rem;border-radius:.3125rem;background:color-mix(in srgb,var(--accent-color) 90%,#000);color:var(--text-primary-invert);font-size:.6875rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.25;white-space:nowrap;pointer-events:none;box-shadow:0 1px 4px #00000040}.vacuum-map__zone-badge-index{font-weight:700}.vacuum-map__zone-badge-size{opacity:.92;font-weight:500}.vacuum-map__picture-frame{position:absolute;pointer-events:none}.vacuum-map__zone-container{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:auto;touch-action:none}.vacuum-map__zone-container--drawable{cursor:crosshair}.vacuum-map__zone-handle{position:absolute;background:var(--accent-color);border:2px solid var(--text-primary-invert);border-radius:.25rem;pointer-events:auto;box-shadow:0 1px 4px var(--handle-shadow);transition:background .15s ease;z-index:10;touch-action:none}.vacuum-map__zone-handle:before{content:"";position:absolute;inset:-.625rem}.vacuum-map__zone-handle:hover,.vacuum-map__zone-handle:active{background:var(--accent-color-hover)}.vacuum-map__zone-handle--top,.vacuum-map__zone-handle--bottom{width:2rem;height:.4375rem;left:50%;cursor:ns-resize}.vacuum-map__zone-handle--top{top:-.25rem}.vacuum-map__zone-handle--bottom{bottom:-.25rem}.vacuum-map__zone-handle--left,.vacuum-map__zone-handle--right{width:.4375rem;height:2rem;top:50%;cursor:ew-resize}.vacuum-map__zone-handle--left{left:-.25rem}[dir=rtl] .vacuum-map__zone-handle--left{left:auto;right:-.25rem}.vacuum-map__zone-handle--right{right:-.25rem}[dir=rtl] .vacuum-map__zone-handle--right{right:auto;left:-.25rem}.vacuum-map__zone-corner{position:absolute;width:.75rem;height:.75rem;border-radius:50%;background:var(--accent-color);border:2px solid var(--text-primary-invert);box-shadow:0 1px 4px var(--handle-shadow);pointer-events:auto;touch-action:none;z-index:11;transition:background .15s ease}.vacuum-map__zone-corner:before{content:"";position:absolute;inset:-.625rem}.vacuum-map__zone-corner:hover,.vacuum-map__zone-corner:active{background:var(--accent-color-hover)}.vacuum-map__zone-corner--nw{top:-.4375rem;left:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--nw{left:auto;right:-.4375rem}.vacuum-map__zone-corner--nw{cursor:nwse-resize}.vacuum-map__zone-corner--sw{bottom:-.4375rem;left:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--sw{left:auto;right:-.4375rem}.vacuum-map__zone-corner--sw{cursor:nesw-resize}.vacuum-map__zone-corner--se{bottom:-.4375rem;right:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--se{right:auto;left:-.4375rem}.vacuum-map__zone-corner--se{cursor:nwse-resize}.vacuum-map__zone-clear{position:absolute;top:-.75rem;right:-.75rem}[dir=rtl] .vacuum-map__zone-clear{right:auto;left:-.75rem}.vacuum-map__zone-clear{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--error-color, #ef4444);color:var(--text-primary-invert);border:2px solid var(--text-primary-invert);cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px var(--error-shadow);transition:background .15s ease;line-height:1;padding:0;z-index:12}.vacuum-map__zone-clear:before{content:"";position:absolute;inset:-.5rem}.vacuum-map__zone-clear:hover,.vacuum-map__zone-clear:active{background:var(--error-color-hover)}.vacuum-map__zone-clear:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.vacuum-map__room-segments{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}.vacuum-map__room-segments path{pointer-events:auto}.vacuum-map__room-segment{cursor:pointer;transition:fill .15s ease,stroke .15s ease}.vacuum-map__room-segment:hover:not(.vacuum-map__room-segment--selected){fill:#ffffff2e;stroke:#ffffffe6;stroke-width:3}.vacuum-map__room-segment--selected{fill:var(--accent-bg);stroke:var(--accent-color);stroke-width:3}.vacuum-map__room-segment--selected:hover{fill:var(--accent-bg-hover)}.vacuum-map__rooms{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}.vacuum-map__room{position:absolute;transform:translate(-50%,-50%);width:2rem;height:2rem;border-radius:50%;background:var(--surface-bg);border:2px solid var(--border-color);display:flex;align-items:center;justify-content:center;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--text-primary);cursor:pointer;pointer-events:auto;transition:transform .15s ease,background .15s ease,border-color .15s ease;box-shadow:0 2px 6px var(--card-shadow);z-index:2}.vacuum-map__room:hover{transform:translate(-50%,-50%) scale(1.08);border-color:var(--accent-color)}.vacuum-map__room--selected{background:var(--accent-color);color:var(--text-primary-invert);border-color:var(--accent-color);box-shadow:0 2px 8px var(--accent-shadow)}.vacuum-map__room--selected:hover{transform:translate(-50%,-50%) scale(1.08)}.vacuum-map__saved-zones-layer{position:absolute;inset:0;pointer-events:none;z-index:9}.vacuum-map__saved-zone{position:absolute;border-radius:.375rem;pointer-events:none;display:flex;align-items:flex-start;justify-content:space-between;padding:.25rem;box-sizing:border-box}.vacuum-map__saved-zone--nogo{border:2px dashed var(--error-color, #ef4444);background:repeating-linear-gradient(45deg,#ef44442e,#ef44442e .5rem,#ef44440a .5rem 1rem)}.vacuum-map__saved-zone--nomop{border:2px dashed var(--warning-color, #f59e0b);background:repeating-linear-gradient(45deg,#f59e0b2e,#f59e0b2e .5rem,#f59e0b0a .5rem 1rem)}.vacuum-map__saved-zone--wall{height:0;padding:0;border:0;border-top:3px dashed #3b82f6;border-radius:0;background:none;transform-origin:0 50%;justify-content:center}.vacuum-map__saved-zone--wall .vacuum-map__saved-zone-badge{position:absolute;left:50%;bottom:.25rem;pointer-events:none}.vacuum-map__saved-zone--wall .vacuum-map__saved-zone-delete{position:absolute;left:50%;top:0}.vacuum-map__saved-zone-badge{font-size:.6875rem;font-weight:700;padding:.125rem .375rem;border-radius:.25rem;background:#0f172ac7;color:#fff;-webkit-user-select:none;user-select:none;line-height:1.25;white-space:nowrap}.vacuum-map__saved-zone-delete{position:relative;width:1.375rem;height:1.375rem;border-radius:50%;background:var(--error-color, #ef4444);color:#fff;border:1.5px solid #fff;cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;line-height:1;padding:0;transition:background .15s ease,opacity .15s ease;box-shadow:0 1px 4px #00000059}.vacuum-map__saved-zone-delete:before{content:"";position:absolute;inset:-.5rem}.vacuum-map__saved-zone-delete:hover{background:var(--error-color-hover, #dc2626)}.vacuum-map__saved-zone-delete:disabled{opacity:.5;cursor:wait}.vacuum-map__saved-zone-delete:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}@keyframes vacuum-map-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.room-list-view{position:absolute;inset:0;background:var(--surface-bg);border-radius:.75rem;display:flex;flex-direction:column;overflow:hidden}.room-list-view__header{padding:.75rem 3.5rem .75rem 1rem}[dir=rtl] .room-list-view__header{padding-right:0;padding-left:3.5rem}.room-list-view__header{padding-left:1rem}[dir=rtl] .room-list-view__header{padding-left:0;padding-right:1rem}.room-list-view__header{font-size:.8125rem;font-weight:500;color:var(--text-secondary);background:var(--surface-secondary);border-bottom:1px solid var(--border-color);flex-shrink:0}.room-list-view__list{flex:1;overflow-y:auto;padding:.5rem;display:flex;flex-direction:column;gap:.375rem}.room-list-view__list::-webkit-scrollbar{width:.25rem}.room-list-view__list::-webkit-scrollbar-track{background:transparent}.room-list-view__list::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:.125rem}.room-list-view__empty{flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-tertiary);font-size:.875rem}.room-list-view__item{display:flex;align-items:center;gap:.75rem;min-height:2.75rem;padding:.625rem .875rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .12s ease;width:100%;text-align:left}[dir=rtl] .room-list-view__item{text-align:right}.room-list-view__item:hover{background:var(--surface-tertiary);border-color:var(--text-tertiary)}.room-list-view__item:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-list-view__item:active{transform:scale(.99)}.room-list-view__item--selected,.room-list-view__item--selected:hover{background:var(--accent-bg-transparent);border-color:var(--accent-color)}.room-list-view__item-name{flex:1;font-size:.875rem;font-weight:500;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.room-list-view__item-check{width:1.5rem;height:1.5rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--accent-color)}.room-list-view__item-order{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--accent-color);color:#fff;font-size:.75rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1}.map-controls{position:absolute;top:.625rem;right:.625rem}[dir=rtl] .map-controls{right:auto;left:.625rem}.map-controls{display:flex;flex-direction:column;gap:.3125rem;z-index:3}.map-controls__button{width:2.375rem;height:2.375rem;border-radius:.625rem;background:color-mix(in srgb,var(--surface-bg, #fff) 94%,transparent);border:1px solid var(--border-color);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text-primary);box-shadow:0 2px 8px var(--card-shadow);transition:background .15s ease,border-color .15s ease,color .15s ease,transform .15s ease}.map-controls__button:hover{background:var(--surface-secondary);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.map-controls__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-controls__button:active{transform:scale(.95)}.map-controls__button svg{transition:transform .15s ease}.map-controls__button--lock{margin-top:.1875rem}.map-controls__button--locked{background:var(--accent-color);border-color:var(--accent-color);color:var(--text-primary-invert)}.map-controls__button--locked:hover{background:var(--accent-color-hover);border-color:var(--accent-color-hover)}.room-labels{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}.room-labels__group--selected{filter:drop-shadow(0 2px 5px rgba(15,23,42,.25))}.room-labels__bg{fill:var(--room-label-bg, rgba(15, 23, 42, .78))}.room-labels__bg--selected{fill:var(--surface-bg, #ffffff);stroke:var(--accent-color, #4f46e5)}.room-labels__text{fill:var(--room-label-color, #ffffff);font-weight:600;font-family:inherit}.room-labels__text--selected{fill:var(--text-primary, #0f172a)}.room-labels__badge{fill:var(--accent-color, #4f46e5)}.room-labels__badge-text{fill:#fff;font-weight:700;font-family:inherit}.room-labels__badge-check{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round}.cleaning-mode-modal{height:100%}.cleaning-mode-modal__header{margin-bottom:1.25rem}.cleaning-mode-modal__content-wrapper{height:calc(100% - 4rem);overflow-y:auto;width:100%;overflow-x:hidden}.cleaning-mode-modal__content-wrapper::-webkit-scrollbar{display:none}.cleaning-mode-modal__section{margin-bottom:1.375rem}.cleaning-mode-modal__section-title{font-size:.9375rem;color:var(--text-primary);font-weight:600;margin:0 0 .75rem}.cleaning-mode-modal__section-header{display:flex;align-items:center;gap:.375rem;margin-bottom:.75rem}.cleaning-mode-modal__help-icon{display:inline-flex;align-items:center;justify-content:center;width:1rem;height:1rem;border-radius:50%;border:1px solid var(--text-tertiary);font-size:.6875rem;color:var(--text-tertiary);font-weight:600}.cleaning-mode-modal__room-map{background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:1rem;display:flex;align-items:center;justify-content:center;min-height:7.5rem}.cleaning-mode-modal__placeholder{font-size:.8125rem;color:var(--text-tertiary)}.cleaning-mode-modal__mode-grid{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}.cleaning-mode-modal__mode-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__mode-card{position:relative;border:1px solid var(--border-color);border-radius:.75rem;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;background:var(--surface-secondary);padding:1.25rem .875rem;transition:border-color .16s ease,background-color .16s ease,box-shadow .16s ease}.cleaning-mode-modal__mode-card:hover:not(.cleaning-mode-modal__mode-card--disabled){border-color:var(--text-tertiary);background:var(--surface-tertiary)}.cleaning-mode-modal__mode-card:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.cleaning-mode-modal__mode-card--selected{border:2px solid var(--accent-color);background:var(--accent-bg-transparent);box-shadow:0 0 0 2px var(--accent-color-shadow-color)}.cleaning-mode-modal__mode-card--selected:hover:not(.cleaning-mode-modal__mode-card--disabled){border-color:var(--accent-color);background:var(--accent-bg-transparent)}.cleaning-mode-modal__mode-card--disabled{cursor:not-allowed;opacity:.5}.cleaning-mode-modal__mode-icon{border-radius:50%;margin-bottom:.625rem;display:flex;align-items:center;justify-content:center;font-size:1.625rem}[dir=rtl] .cleaning-mode-modal__mode-icon--mop-after>:nth-child(2),[dir=rtl] .cleaning-mode-modal__mode-icon--vac-mop>:nth-child(2){rotate:180deg}.cleaning-mode-modal__mode-label{font-size:.875rem;font-weight:500;color:var(--text-primary)}.cleaning-mode-modal__mode-checkmark{position:absolute;top:.625rem;right:.625rem}[dir=rtl] .cleaning-mode-modal__mode-checkmark{right:auto;left:.625rem}.cleaning-mode-modal__mode-checkmark{width:1.375rem;height:1.375rem;border-radius:50%;background:var(--accent-color);display:flex;align-items:center;justify-content:center;box-shadow:0 .125rem .25rem var(--handle-shadow);color:var(--text-primary-invert);font-size:.8125rem}.cleaning-mode-modal__horizontal-scroll{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:1.5rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar{height:.25rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-track{background:var(--surface-secondary);border-radius:.125rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:.125rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-thumb:hover{background:var(--border-color)}.cleaning-mode-modal__mode-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__mode-option-label{font-size:.75rem;color:var(--text-secondary);text-align:center;line-height:1.2}.cleaning-mode-modal__power-grid{display:flex;justify-content:flex-start;gap:1.5rem;overflow-x:auto;padding:.5rem .375rem}.cleaning-mode-modal__power-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__power-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__power-label{font-size:.8125rem;color:var(--text-primary);text-align:center}.cleaning-mode-modal__max-plus{background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.875rem 1rem}.cleaning-mode-modal__max-plus-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:.375rem}.cleaning-mode-modal__max-plus-title{font-size:.9375rem;color:var(--text-primary);font-weight:500}.cleaning-mode-modal__max-plus-description{font-size:.8125rem;color:var(--text-tertiary);margin:0;line-height:1.4}.cleaning-mode-modal__slider-container{position:relative;padding:0 .5rem;margin-bottom:.75rem}.cleaning-mode-modal__slider-container--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__slider-wrapper{position:relative;padding-top:2rem}.cleaning-mode-modal__slider{width:100%;height:.375rem;border-radius:.1875rem;outline:none;-webkit-appearance:none;appearance:none;cursor:pointer}.cleaning-mode-modal__slider:focus-visible{outline:2px solid var(--accent-color);outline-offset:4px}.cleaning-mode-modal__slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent-color);cursor:pointer;box-shadow:0 .125rem .25rem var(--handle-shadow)}.cleaning-mode-modal__slider::-moz-range-thumb{width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent-color);cursor:pointer;border:none;box-shadow:0 .125rem .25rem var(--handle-shadow)}.cleaning-mode-modal__slider-tooltip{position:absolute;top:-.5rem;transform:translate(-50%);background:var(--accent-color);color:var(--text-primary-invert);padding:.25rem .5rem;border-radius:.375rem;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;box-shadow:0 .125rem .375rem var(--handle-shadow)}[dir=rtl] .cleaning-mode-modal__slider-tooltip{transform:translate(50%)}.cleaning-mode-modal__slider-tooltip:after{content:"";position:absolute;top:100%;left:50%;transform:translate(-50%);width:0;height:0;border-left:.3125rem solid transparent;border-right:.3125rem solid transparent;border-top:.3125rem solid var(--accent-color)}.cleaning-mode-modal__slider-value{position:absolute;top:-2rem;transform:translate(-50%);background:var(--accent-color);border-radius:50%;width:2.25rem;height:2.25rem;display:flex;align-items:center;justify-content:center;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--text-primary-invert);box-shadow:0 .125rem .375rem var(--accent-color-shadow-color);pointer-events:none}.cleaning-mode-modal__slider-labels{display:flex;justify-content:space-between;padding:0 .5rem;margin-top:1.25rem}.cleaning-mode-modal__slider-label{font-size:.8125rem}.cleaning-mode-modal__slider-label--inactive{color:var(--text-tertiary)}.cleaning-mode-modal__slider-label--active{color:var(--text-primary);font-weight:500}.cleaning-mode-modal__setting{display:flex;align-items:center;justify-content:space-between;padding:.875rem 1rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;margin-bottom:.75rem}.cleaning-mode-modal__setting--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__setting--clickable{cursor:pointer;transition:background-color .16s ease,border-color .16s ease}.cleaning-mode-modal__setting--clickable:hover{background:var(--surface-tertiary)}.cleaning-mode-modal__setting--clickable:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.cleaning-mode-modal__setting--clickable:active{background:var(--surface-tertiary)}.cleaning-mode-modal__setting-label{font-size:.9375rem;color:var(--text-primary)}.cleaning-mode-modal__setting-value{display:flex;align-items:center;gap:.5rem;font-size:.875rem;color:var(--text-secondary)}.cleaning-mode-modal__setting-arrow{font-size:1.125rem;color:var(--text-tertiary)}.cleaning-mode-modal__route-grid{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:1.5rem}.cleaning-mode-modal__route-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__route-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__route-label{font-size:.8125rem;color:var(--text-primary);text-align:center}.customize-mode{display:flex;flex-direction:column;gap:.5rem}.customize-mode__empty{display:flex;align-items:center;justify-content:center;padding:2rem;color:var(--text-secondary);font-size:.875rem}.customize-mode__empty p{margin:0}.customize-mode__room-accordions{display:flex;flex-direction:column;gap:.25rem}.customize-mode__badges{display:flex;gap:.25rem}.customize-mode__badge{display:inline-flex;align-items:center;justify-content:center;min-width:1.25rem;padding:.125rem .25rem;border-radius:.25rem;background:var(--accent-bg);font-size:.8rem;font-weight:600;color:var(--accent-color);text-transform:uppercase}.customize-mode__badge:nth-child(3){text-transform:unset}.customize-mode__room-settings-content{display:flex;flex-direction:column;gap:1rem}.customize-mode__setting-group{display:flex;flex-direction:column;gap:.5rem}.customize-mode__setting-label{font-size:.75rem;font-weight:500;color:var(--text-secondary)}.customize-mode__options{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:2rem}.customize-mode__options--pills{gap:1rem}.customize-mode__option{display:flex;flex-direction:column;align-items:center;gap:2rem}.customize-mode__option-label{font-size:.8rem;color:var(--text-secondary);text-align:center}.customize-mode__pill{padding:.375rem .75rem;border:1.5px solid var(--surface-border);border-radius:1.25rem;background:var(--surface-bg);color:var(--text-secondary);font-size:1rem;font-weight:500;cursor:pointer;transition:all .15s ease;min-width:3.5rem}.customize-mode__pill:hover{border-color:var(--accent-color);background:var(--accent-bg-secondary)}.customize-mode__pill--selected{border-color:var(--accent-color);background:var(--accent-color);color:var(--text-primary-invert)}.customize-mode__pill--cycle{font-weight:600}.customize-mode__wetness-slider{display:flex;flex-direction:column;gap:.25rem}.room-selection-display{display:flex;flex-direction:column;gap:.5rem;padding:.625rem .75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;margin-bottom:.75rem;font-size:.8125rem;line-height:1.35;color:var(--text-primary)}.room-selection-display__top{display:flex;align-items:center;justify-content:space-between;gap:.625rem;flex-wrap:wrap}.room-selection-display__label{flex:1;min-width:8rem;font-size:.75rem;font-weight:500;color:var(--text-secondary)}.room-selection-display__order-toggle{display:inline-flex;align-items:center;gap:.375rem;min-height:2.25rem;padding:.375rem .75rem;border-radius:.5rem;border:1px solid var(--border-color);background:var(--surface-bg);color:var(--text-secondary);font-size:.75rem;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:background-color .16s ease,border-color .16s ease,color .16s ease}.room-selection-display__order-toggle:hover:not(:disabled){border-color:var(--accent-color);color:var(--text-primary)}.room-selection-display__order-toggle:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-selection-display__order-toggle:disabled{opacity:.55;cursor:default}.room-selection-display__order-toggle--active{background:var(--accent-bg-transparent);border-color:var(--accent-color);color:var(--accent-color)}.room-selection-display__order-toggle--active:hover:not(:disabled){color:var(--accent-color)}.room-selection-display__sequence{display:flex;align-items:center;flex-wrap:wrap;gap:.375rem}.room-selection-display__arrow{color:var(--text-tertiary);flex-shrink:0}.room-selection-display__chip{display:inline-flex;align-items:center;gap:.375rem;min-height:1.875rem;padding:.25rem .5rem;border-radius:.5rem;background:var(--accent-bg-transparent);border:1px solid color-mix(in srgb,var(--accent-color) 32%,transparent);color:var(--text-primary);font-size:.75rem;font-weight:500;font-family:inherit}.room-selection-display__chip--interactive{cursor:pointer;transition:background-color .14s ease,border-color .14s ease}.room-selection-display__chip--interactive:hover{border-color:var(--accent-color)}.room-selection-display__chip--interactive:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-selection-display__badge{width:1.1875rem;height:1.1875rem;border-radius:50%;background:var(--accent-color);color:#fff;font-size:.6875rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1;flex-shrink:0}.room-selection-display__chip-name{max-width:10rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.room-selection-display__chip-remove{color:var(--text-tertiary);flex-shrink:0}.dock-popup-modal{top:auto;height:fit-content}.dock-popup-modal .modal__content{height:auto}.dock-popup__title{margin:0 0 1rem;color:var(--text-primary);font-size:1.0625rem;font-weight:600;letter-spacing:-.015em}.dock-popup__status-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.875rem}.dock-popup__status{display:flex;align-items:flex-start;gap:.625rem;min-width:0}.dock-popup__status-dot{width:.5625rem;height:.5625rem;margin-top:.25rem;border-radius:50%;flex:0 0 auto;background:var(--text-tertiary)}.dock-popup__status-dot--good{background:var(--success-color, #43a047)}.dock-popup__status-dot--warning{background:var(--warning-color, #ffa600)}.dock-popup__status-dot--bad{background:var(--error-color, #db4437)}.dock-popup__status-label,.dock-popup__status-value{display:block}.dock-popup__status-label{color:var(--text-primary);font-size:.8125rem;font-weight:500}.dock-popup__status-value{margin-top:.125rem;color:var(--text-secondary);font-size:.75rem;text-transform:capitalize}.dock-popup__status-value--good{color:var(--success-color, #43a047)}.dock-popup__status-value--warning{color:var(--warning-color, #ffa600)}.dock-popup__status-value--bad{color:var(--error-color, #db4437)}.dock-popup__divider{height:1px;margin:1.125rem 0;background:var(--border-color)}.dock-popup__tasks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.625rem}.dock-popup__task{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:.5rem;min-width:0;min-height:4.75rem;padding:.75rem .5rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);color:var(--text-primary);font:inherit;font-size:.75rem;font-weight:500;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .12s ease}.dock-popup__task:hover:not(:disabled){background:var(--surface-tertiary);border-color:var(--text-tertiary)}.dock-popup__task:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.dock-popup__task:active:not(:disabled){transform:scale(.98)}.dock-popup__task:disabled{cursor:not-allowed;opacity:.5}.dock-popup__task-icon{width:1.625rem;height:1.625rem;stroke-width:1.75}.entity-item{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--divider-color, rgba(0, 0, 0, .1));gap:16px}.entity-item:last-child{border-bottom:none}.entity-item--child{padding-left:16px;opacity:.9}.entity-item__info{display:flex;flex-direction:column;flex:1;min-width:0}.entity-item__label{font-size:14px;font-weight:500;color:var(--text-primary, #000)}.entity-item__description{font-size:12px;color:var(--text-secondary, #666);margin-top:2px}.entity-item--select{flex-direction:column;align-items:stretch;gap:8px}.entity-item--select .entity-item__info{flex:none}.entity-item--segmented{flex-direction:column;align-items:stretch;gap:8px}.entity-item--segmented .entity-item__info{flex:none}.entity-item--slider{flex-direction:column;align-items:stretch;gap:8px}.entity-item--slider .entity-item__info{flex:none}.entity-item__select{padding:8px 12px;border-radius:8px;border:1px solid var(--divider-color, rgba(0, 0, 0, .2));background:var(--surface-bg, #fff);color:var(--text-primary, #000);font-size:14px;cursor:pointer;min-width:120px}.entity-item__select:disabled{opacity:.5;cursor:not-allowed}.entity-item__button{padding:8px 16px;border-radius:8px;border:none;background:var(--accent-color, #007aff);color:var(--text-primary-invert);font-size:14px;font-weight:500;cursor:pointer;transition:opacity .2s ease}.entity-item__button:hover:not(:disabled){opacity:.9}.entity-item__button:active:not(:disabled){opacity:.8}.entity-item__button:disabled{opacity:.5;cursor:not-allowed}.entity-item__button--armed{background:var(--error-color, #db4437)}.entity-item__slider-container{display:flex;align-items:center;gap:12px}.entity-item__slider{flex:1;height:6px;border-radius:3px;appearance:none;background:var(--divider-color, rgba(0, 0, 0, .2));cursor:pointer}.entity-item__slider::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer}.entity-item__slider::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--accent-color, #007aff);border:none;cursor:pointer}.entity-item__slider:disabled{opacity:.5;cursor:not-allowed}.entity-item__slider:disabled::-webkit-slider-thumb{cursor:not-allowed}.entity-item__slider:disabled::-moz-range-thumb{cursor:not-allowed}.entity-item__slider-value{font-size:14px;font-weight:500;color:var(--text-primary, #000);min-width:40px;text-align:right}.entity-item__slider--volume .entity-item__slider::-webkit-slider-thumb,.entity-item__slider--brightness .entity-item__slider::-webkit-slider-thumb{background:var(--accent-color, #007aff)}.entity-item__time-input{padding:8px 12px;border-radius:8px;border:1px solid var(--divider-color, rgba(0, 0, 0, .2));background:var(--surface-bg, #fff);color:var(--text-primary, #000);font-size:14px;font-family:inherit;cursor:pointer;min-width:100px}.entity-item__time-input:disabled{opacity:.5;cursor:not-allowed}.entity-item__time-input::-webkit-calendar-picker-indicator{cursor:pointer;filter:var(--time-picker-filter, none)}.ai-detection-section{display:flex;flex-direction:column;gap:.75rem}.ai-detection-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.ai-detection-section__item--slider{flex-direction:column;align-items:stretch;gap:.5rem}.ai-detection-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.ai-detection-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.ai-detection-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.ai-detection-section__slider-container{display:flex;align-items:center;gap:.75rem}.ai-detection-section__slider{flex:1;height:4px;appearance:none;background:var(--surface-secondary, #e0e0e0);border-radius:2px;cursor:pointer}.ai-detection-section__slider::-webkit-slider-thumb{appearance:none;width:16px;height:16px;background:var(--accent-color, #007aff);border-radius:50%;cursor:pointer}.ai-detection-section__slider:disabled{opacity:.5;cursor:not-allowed}.ai-detection-section__slider-value{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);min-width:36px;text-align:right}.carpet-settings-section{display:flex;flex-direction:column;gap:.75rem}.carpet-settings-section__mode-selector{display:flex;flex-direction:column;gap:.75rem;padding-bottom:.5rem;border-bottom:1px solid var(--border-color, #e0e0e0);margin-bottom:.25rem}.carpet-settings-section__sub-options{display:flex;flex-direction:column;gap:.5rem;padding-left:.25rem}.carpet-settings-section__sub-label{font-size:.75rem;color:var(--text-secondary, #666);font-weight:500}.carpet-settings-section__sub-buttons{display:flex;gap:.5rem}.carpet-settings-section__sub-button{flex:1;padding:.5rem .75rem;font-size:.8125rem;font-weight:500;border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;background:var(--surface-secondary, #f5f5f5);color:var(--text-primary, #333);cursor:pointer;transition:all .2s ease}.carpet-settings-section__sub-button:hover:not(.carpet-settings-section__sub-button--active){background:var(--surface-tertiary, #eee)}.carpet-settings-section__sub-button--active{background:var(--accent-color, #007aff);border-color:var(--accent-color, #007aff);color:var(--text-primary-invert)}.carpet-settings-section__sub-button:disabled{opacity:.5;cursor:not-allowed}.carpet-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.carpet-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.carpet-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.carpet-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.carpet-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.carpet-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.carpet-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.carpet-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.carpet-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.consumables-section{display:flex;flex-direction:column;gap:1rem}.consumables-section__item{display:flex;flex-direction:column;gap:.375rem}.consumables-section__info{display:flex;justify-content:space-between;align-items:center}.consumables-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #000)}.consumables-section__stats{font-size:.75rem;color:var(--text-secondary, #666)}.consumables-section__progress{height:.375rem;background:var(--progress-bg, rgba(0, 0, 0, .1));border-radius:.1875rem;overflow:hidden}.consumables-section__progress-bar{height:100%;border-radius:.1875rem;transition:width .3s ease}.consumables-section__reset{align-self:flex-end;padding:.25rem .75rem;font-size:.75rem;font-weight:500;color:var(--accent-color, #007aff);background:none;border:1px solid var(--accent-color, #007aff);border-radius:.375rem;cursor:pointer;transition:all .2s ease}.consumables-section__reset:hover{background:var(--accent-color, #007aff);color:var(--text-primary-invert)}.consumables-section__reset:active{opacity:.8}.consumables-section__reset--armed,.consumables-section__reset--armed:hover{color:var(--text-primary-invert);background:var(--error-color, #db4437);border-color:var(--error-color, #db4437)}.device-info-section{display:flex;flex-direction:column;gap:.75rem}.device-info-section__item{display:flex;justify-content:space-between;align-items:center;padding:.25rem 0;border-bottom:1px solid var(--divider-color, rgba(0, 0, 0, .06))}.device-info-section__item:last-child{border-bottom:none}.device-info-section__label{font-size:.875rem;color:var(--text-secondary, #666)}.device-info-section__value{font-size:.875rem;font-weight:500;color:var(--text-primary, #000);unicode-bidi:plaintext}.quick-settings-section{display:flex;flex-direction:column;gap:.75rem}.quick-settings-section__item{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.5rem 0}.quick-settings-section__item--child{margin-left:1rem;padding-left:.75rem;border-left:2px solid var(--accent-color, #007aff)}.quick-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.quick-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.quick-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.quick-settings-section__actions{display:flex;flex-direction:column;gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.quick-settings-section__actions-label{font-size:.75rem;font-weight:500;color:var(--text-secondary, #666);text-transform:uppercase;letter-spacing:.5px}.quick-settings-section__actions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:.5rem}.quick-settings-section__action-button{display:flex;flex-direction:column;align-items:center;gap:.375rem;padding:.75rem .5rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;transition:all .2s ease}.quick-settings-section__action-button:hover{background:var(--surface-tertiary, #eee);border-color:var(--accent-color, #007aff)}.quick-settings-section__action-button:active{transform:scale(.98)}.quick-settings-section__action-icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.quick-settings-section__action-label{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);text-align:center;line-height:1.2}.volume-section{display:flex;flex-direction:column;gap:.75rem}.volume-section__row{display:flex;flex-direction:row;gap:1rem}.volume-section__item{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.5rem 0}.volume-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.volume-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.volume-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.volume-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.volume-section__select{width:100%;padding:.5rem 2.5rem .5rem .75rem;font-size:.875rem;font-weight:500;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;appearance:none;background-image:url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");background-repeat:no-repeat;background-position:right .75rem center;background-size:1rem}.volume-section__select:hover{border-color:var(--accent-color, #007aff)}.volume-section__select:focus{outline:none;border-color:var(--accent-color, #007aff);box-shadow:0 0 0 2px #007aff33}.volume-section__select:disabled{opacity:.5;cursor:not-allowed}.volume-section__control{display:flex;align-items:center;gap:.75rem;flex:1}.volume-section__icon{display:flex;align-items:center;justify-content:center;color:var(--text-secondary, #666);flex-shrink:0}.volume-section__slider-container{flex:1;padding-top:1.5rem;margin-top:1rem}.volume-section__slider-wrapper{position:relative;width:100%}.volume-section__slider{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;outline:none;cursor:pointer}.volume-section__slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer;box-shadow:0 2px 4px #0003;transition:transform .1s ease}.volume-section__slider::-webkit-slider-thumb:hover{transform:scale(1.1)}.volume-section__slider::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer;border:none;box-shadow:0 2px 4px #0003;transition:transform .1s ease}.volume-section__slider::-moz-range-thumb:hover{transform:scale(1.1)}.volume-section__tooltip{position:absolute;top:-1.75rem;transform:translate(-50%);background:var(--accent-color, #007aff);color:var(--text-primary-invert);padding:.25rem .5rem;border-radius:4px;font-size:.75rem;font-weight:500;white-space:nowrap;pointer-events:none}[dir=rtl] .volume-section__tooltip{transform:translate(50%)}.volume-section__tooltip:after{content:"";position:absolute;top:100%;left:50%;transform:translate(-50%);border:4px solid transparent;border-top-color:var(--accent-color, #007aff)}.volume-section__test-button{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.625rem 1rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;color:var(--text-primary, #333);font-size:.875rem;font-weight:500;cursor:pointer;transition:all .2s ease}.volume-section__test-button:hover{background:var(--surface-tertiary, #eee)}.volume-section__test-button:active{transform:scale(.98)}.volume-section__test-button svg{color:var(--accent-color, #007aff)}.floor-settings-section{display:flex;flex-direction:column;gap:.75rem}.floor-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.floor-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.floor-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.floor-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.floor-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.floor-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.floor-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.floor-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.floor-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.edge-corner-section{display:flex;flex-direction:column;gap:.75rem}.edge-corner-section__sub-settings{display:flex;flex-direction:column;gap:.5rem;margin-top:-.25rem}.edge-corner-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.edge-corner-section__item--indented{padding-left:1rem;border-left:2px solid var(--border-color, #e0e0e0);margin-left:.5rem}.edge-corner-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.edge-corner-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.edge-corner-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.edge-corner-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.edge-corner-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.edge-corner-section__select:focus{border-color:var(--accent-color, #007aff)}.edge-corner-section__select:hover{background:var(--surface-tertiary, #eee)}.edge-corner-section__select:disabled{opacity:.5;cursor:not-allowed}.dock-settings-section{display:flex;flex-direction:column;gap:.75rem}.dock-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.dock-settings-section__item--select,.dock-settings-section__item--segmented{flex-direction:column;align-items:stretch;gap:.5rem}.dock-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.dock-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.dock-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.dock-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.dock-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.dock-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.dock-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.dock-settings-section__button{padding:.5rem 1rem;font-size:.8125rem;font-weight:500;border:1px solid var(--accent-color, #007aff);border-radius:.5rem;background:var(--accent-color, #007aff);color:var(--text-primary-invert);cursor:pointer;transition:all .2s ease;white-space:nowrap}.dock-settings-section__button:hover:not(:disabled){background:var(--accent-color-hover, #0056b3)}.dock-settings-section__button:disabled{opacity:.5;cursor:not-allowed}.map-settings-section{display:flex;flex-direction:column;gap:.75rem}.map-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.map-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.map-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.map-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.map-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.map-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.map-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.map-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.map-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.map-settings-section__actions{display:flex;flex-direction:column;gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.map-settings-section__actions-label{font-size:.75rem;font-weight:500;color:var(--text-secondary, #666);text-transform:uppercase;letter-spacing:.5px}.map-settings-section__actions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:.5rem}.map-settings-section__action-button{display:flex;flex-direction:column;align-items:center;gap:.375rem;padding:.75rem .5rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;transition:all .2s ease}.map-settings-section__action-button:hover{background:var(--surface-tertiary, #eee);border-color:var(--accent-color, #007aff)}.map-settings-section__action-button:active{transform:scale(.98)}.map-settings-section__action-button:disabled{opacity:.5;cursor:not-allowed}.map-settings-section__action-icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.map-settings-section__action-label{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);text-align:center;line-height:1.2}.settings-panel{height:100%}.settings-panel__title{font-size:1.125rem;font-weight:600;letter-spacing:-.015em;margin:0 0 1rem;text-align:center;color:var(--text-primary)}.settings-panel__scroll-wrapper{height:90%;overflow-y:auto}.settings-panel__sections{display:flex;flex-direction:column;gap:.25rem;padding-right:.25rem}[dir=rtl] .settings-panel__sections{padding-right:0;padding-left:.25rem}.settings-panel__sections::-webkit-scrollbar{width:4px}.settings-panel__sections::-webkit-scrollbar-track{background:transparent}.settings-panel__sections::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:2px}.dreame-vacuum-card{--card-bg: var(--ha-card-background, var(--card-background-color, #fff));--surface-bg: var(--card-background-color, #fff);--surface-elevated: color-mix(in srgb, var(--card-background-color, #fff) 96%, var(--primary-text-color, #000));--surface-secondary: var(--secondary-background-color, #f4f5f7);--surface-tertiary: color-mix(in srgb, var(--primary-text-color, #000) 6%, var(--card-background-color, #fff));--surface-bg-hover: color-mix(in srgb, var(--primary-text-color, #000) 7%, transparent);--text-primary: var(--primary-text-color, #111827);--text-primary-invert: var(--text-primary-color, #fff);--text-secondary: var(--secondary-text-color, #64748b);--text-tertiary: var(--disabled-text-color, #94a3b8);--accent-color: var(--primary-color, #03a9f4);--accent-color-hover: color-mix(in srgb, var(--accent-color) 86%, var(--primary-text-color, #000));--accent-bg: color-mix(in srgb, var(--accent-color) 16%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent-color) 26%, transparent);--accent-bg-secondary: color-mix(in srgb, var(--accent-color) 10%, transparent);--accent-bg-secondary-hover: color-mix(in srgb, var(--accent-color) 18%, transparent);--accent-bg-transparent: color-mix(in srgb, var(--accent-color) 16%, transparent);--accent-shadow: color-mix(in srgb, var(--accent-color) 32%, transparent);--accent-color-shadow-color: color-mix(in srgb, var(--accent-color) 22%, transparent);--warning-shadow: color-mix(in srgb, var(--warning-color, #f59e0b) 35%, transparent);--error-color-hover: color-mix(in srgb, var(--error-color, #ef4444) 85%, var(--primary-text-color, #000));--error-shadow: color-mix(in srgb, var(--error-color, #ef4444) 35%, transparent);--border-color: color-mix(in srgb, var(--divider-color, #cbd5e1) 75%, transparent);--focus-ring: color-mix(in srgb, var(--accent-color) 45%, transparent);--overlay-bg: transparent;--card-shadow: rgba(0, 0, 0, .09);--card-shadow-hover: rgba(0, 0, 0, .15);--handle-shadow: rgba(0, 0, 0, .2);--handle-bg: color-mix(in srgb, var(--primary-text-color, #000) 15%, transparent);--backdrop-bg: rgba(0, 0, 0, .5);--toggle-active: color-mix(in srgb, var(--accent-color) 22%, transparent);--toggle-active-border: var(--accent-color);--toggle-active-shadow-color: var(--accent-color-shadow-color);position:relative;container-name:dreame-card;container-type:inline-size;background:var(--card-bg);color:var(--text-primary);border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--border-color));border-radius:var(--ha-card-border-radius, 1rem);overflow:hidden;box-shadow:var(--ha-card-box-shadow, 0 1px 2px rgba(0, 0, 0, .04));font-family:inherit;-webkit-font-smoothing:antialiased}.dreame-vacuum-card__error{padding:1.5rem 1.25rem;color:var(--error-color, #ef4444);text-align:center;font-size:.875rem;font-weight:500}.dreame-vacuum-card__diagnostic{margin:0 1.25rem;padding:.5rem .75rem;border-radius:.625rem;background:var(--surface-secondary);border:1px solid var(--border-color);color:var(--text-secondary);font-size:.8125rem;line-height:1.35;text-align:center}.dreame-vacuum-card__container{display:flex;flex-direction:column;gap:.875rem}.dreame-vacuum-card__header,.dreame-vacuum-card__footer{display:flex;flex-direction:column;gap:.75rem;min-width:0}.dreame-vacuum-card__map{min-width:0}.dreame-vacuum-card__controls{padding:0 1.25rem 1.25rem}@container dreame-card (min-width: 48rem){.dreame-vacuum-card__container{--wide-max-height: calc(100dvh - var(--header-height, 56px) - 1rem);display:grid;grid-template-columns:minmax(19rem,26rem) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);grid-template-areas:"header map" "footer map";align-items:stretch;max-height:var(--wide-max-height)}.dreame-vacuum-card__header{grid-area:header;align-self:start}.dreame-vacuum-card__footer{grid-area:footer;justify-content:safe flex-end;min-height:0;overflow-y:auto}.dreame-vacuum-card__map{display:flex;grid-area:map;padding-block:1.25rem;padding-inline-end:1.25rem}.dreame-vacuum-card__map .vacuum-map{flex:1;margin:0}.dreame-vacuum-card__map .vacuum-map__image{max-height:min(var(--map-max-height, 100dvh),var(--wide-max-height) - 2.5rem)}}`;
wk();
const nr = "botslab-vacuum-map-card", wN = [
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
], EN = {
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
class TN extends HTMLElement {
  _root = null;
  _unmountTimer;
  _hass;
  _config;
  constructor() {
    super(), this.attachShadow({ mode: "open" });
    const o = document.createElement("style");
    o.textContent = xN, this.shadowRoot.appendChild(o);
  }
  setConfig(o) {
    const i = JE(o);
    if (!i.valid)
      throw new Error(`Invalid configuration: ${i.errors.join("; ")}`);
    i.warnings.length > 0 && fe.warn("Configuration warnings:", i.warnings), this._config = o, this.render();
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
      /* @__PURE__ */ _.jsx(ar.StrictMode, { children: /* @__PURE__ */ _.jsx(q5, { children: /* @__PURE__ */ _.jsx(SN, { hass: this._hass, config: this._config }, this._config.entity) }) })
    );
  }
  getCardSize() {
    return 4;
  }
  static getStubConfig(o) {
    const i = Object.keys(o?.states ?? {}).find((l) => l.startsWith("vacuum."));
    return {
      type: `custom:${nr}`,
      entity: i ?? "vacuum.botslab_vacuum",
      title: "Botslab Vacuum"
    };
  }
  static getConfigForm() {
    return {
      schema: wN,
      computeLabel: (o) => EN[o.name]
    };
  }
}
customElements.get(nr) || customElements.define(nr, TN);
window.customCards = window.customCards || [];
window.customCards.some((n) => n.type === nr) || window.customCards.push({
  type: nr,
  name: "Botslab Vacuum Map Card",
  description: "Interactive map card for Botslab & 360 robot vacuums with room and zone cleaning"
});
fe.info("Botslab Vacuum Map Card (React) loaded");
export {
  TN as default
};

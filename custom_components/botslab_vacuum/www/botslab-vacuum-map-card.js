function Zg(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var xu = { exports: {} }, Ki = {};
var Cp;
function Ab() {
  if (Cp) return Ki;
  Cp = 1;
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
  return Ki.Fragment = o, Ki.jsx = i, Ki.jsxs = i, Ki;
}
var Mp;
function Cb() {
  return Mp || (Mp = 1, xu.exports = Ab()), xu.exports;
}
var _ = Cb(), wu = { exports: {} }, we = {};
var Op;
function Mb() {
  if (Op) return we;
  Op = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), i = /* @__PURE__ */ Symbol.for("react.fragment"), l = /* @__PURE__ */ Symbol.for("react.strict_mode"), s = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), f = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), y = /* @__PURE__ */ Symbol.for("react.activity"), k = Symbol.iterator;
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
  }, A = Object.assign, M = {};
  function j(x, L, J) {
    this.props = x, this.context = L, this.refs = M, this.updater = J || T;
  }
  j.prototype.isReactComponent = {}, j.prototype.setState = function(x, L) {
    if (typeof x != "object" && typeof x != "function" && x != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, x, L, "setState");
  }, j.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function Z() {
  }
  Z.prototype = j.prototype;
  function D(x, L, J) {
    this.props = x, this.context = L, this.refs = M, this.updater = J || T;
  }
  var Y = D.prototype = new Z();
  Y.constructor = D, A(Y, j.prototype), Y.isPureReactComponent = !0;
  var G = Array.isArray;
  function te() {
  }
  var X = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function re(x, L, J) {
    var ne = J.ref;
    return {
      $$typeof: n,
      type: x,
      key: L,
      ref: ne !== void 0 ? ne : null,
      props: J
    };
  }
  function _e(x, L) {
    return re(x.type, L, x.props);
  }
  function ie(x) {
    return typeof x == "object" && x !== null && x.$$typeof === n;
  }
  function I(x) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(J) {
      return L[J];
    });
  }
  var K = /\/+/g;
  function $(x, L) {
    return typeof x == "object" && x !== null && x.key != null ? I("" + x.key) : L.toString(36);
  }
  function F(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (typeof x.status == "string" ? x.then(te, te) : (x.status = "pending", x.then(
          function(L) {
            x.status === "pending" && (x.status = "fulfilled", x.value = L);
          },
          function(L) {
            x.status === "pending" && (x.status = "rejected", x.reason = L);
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
  function w(x, L, J, ne, le) {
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
              return xe = x._init, w(
                xe(x._payload),
                L,
                J,
                ne,
                le
              );
          }
      }
    if (xe)
      return le = le(x), xe = ne === "" ? "." + $(x, 0) : ne, G(le) ? (J = "", xe != null && (J = xe.replace(K, "$&/") + "/"), w(le, L, J, "", function(ft) {
        return ft;
      })) : le != null && (ie(le) && (le = _e(
        le,
        J + (le.key == null || x && x.key === le.key ? "" : ("" + le.key).replace(
          K,
          "$&/"
        ) + "/") + xe
      )), L.push(le)), 1;
    xe = 0;
    var Me = ne === "" ? "." : ne + ":";
    if (G(x))
      for (var Oe = 0; Oe < x.length; Oe++)
        ne = x[Oe], ve = Me + $(ne, Oe), xe += w(
          ne,
          L,
          J,
          ve,
          le
        );
    else if (Oe = S(x), typeof Oe == "function")
      for (x = Oe.call(x), Oe = 0; !(ne = x.next()).done; )
        ne = ne.value, ve = Me + $(ne, Oe++), xe += w(
          ne,
          L,
          J,
          ve,
          le
        );
    else if (ve === "object") {
      if (typeof x.then == "function")
        return w(
          F(x),
          L,
          J,
          ne,
          le
        );
      throw L = String(x), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function Q(x, L, J) {
    if (x == null) return x;
    var ne = [], le = 0;
    return w(x, ne, "", "", function(ve) {
      return L.call(J, ve, le++);
    }), ne;
  }
  function ee(x) {
    if (x._status === -1) {
      var L = x._result;
      L = L(), L.then(
        function(J) {
          (x._status === 0 || x._status === -1) && (x._status = 1, x._result = J);
        },
        function(J) {
          (x._status === 0 || x._status === -1) && (x._status = 2, x._result = J);
        }
      ), x._status === -1 && (x._status = 0, x._result = L);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var me = typeof reportError == "function" ? reportError : function(x) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
        error: x
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", x);
      return;
    }
    console.error(x);
  }, ae = {
    map: Q,
    forEach: function(x, L, J) {
      Q(
        x,
        function() {
          L.apply(this, arguments);
        },
        J
      );
    },
    count: function(x) {
      var L = 0;
      return Q(x, function() {
        L++;
      }), L;
    },
    toArray: function(x) {
      return Q(x, function(L) {
        return L;
      }) || [];
    },
    only: function(x) {
      if (!ie(x))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return x;
    }
  };
  return we.Activity = y, we.Children = ae, we.Component = j, we.Fragment = i, we.Profiler = s, we.PureComponent = D, we.StrictMode = l, we.Suspense = p, we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, we.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(x) {
      return X.H.useMemoCache(x);
    }
  }, we.cache = function(x) {
    return function() {
      return x.apply(null, arguments);
    };
  }, we.cacheSignal = function() {
    return null;
  }, we.cloneElement = function(x, L, J) {
    if (x == null)
      throw Error(
        "The argument must be a React element, but you passed " + x + "."
      );
    var ne = A({}, x.props), le = x.key;
    if (L != null)
      for (ve in L.key !== void 0 && (le = "" + L.key), L)
        !W.call(L, ve) || ve === "key" || ve === "__self" || ve === "__source" || ve === "ref" && L.ref === void 0 || (ne[ve] = L[ve]);
    var ve = arguments.length - 2;
    if (ve === 1) ne.children = J;
    else if (1 < ve) {
      for (var xe = Array(ve), Me = 0; Me < ve; Me++)
        xe[Me] = arguments[Me + 2];
      ne.children = xe;
    }
    return re(x.type, le, ne);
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
  }, we.createElement = function(x, L, J) {
    var ne, le = {}, ve = null;
    if (L != null)
      for (ne in L.key !== void 0 && (ve = "" + L.key), L)
        W.call(L, ne) && ne !== "key" && ne !== "__self" && ne !== "__source" && (le[ne] = L[ne]);
    var xe = arguments.length - 2;
    if (xe === 1) le.children = J;
    else if (1 < xe) {
      for (var Me = Array(xe), Oe = 0; Oe < xe; Oe++)
        Me[Oe] = arguments[Oe + 2];
      le.children = Me;
    }
    if (x && x.defaultProps)
      for (ne in xe = x.defaultProps, xe)
        le[ne] === void 0 && (le[ne] = xe[ne]);
    return re(x, ve, le);
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(x) {
    return { $$typeof: f, render: x };
  }, we.isValidElement = ie, we.lazy = function(x) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: x },
      _init: ee
    };
  }, we.memo = function(x, L) {
    return {
      $$typeof: g,
      type: x,
      compare: L === void 0 ? null : L
    };
  }, we.startTransition = function(x) {
    var L = X.T, J = {};
    X.T = J;
    try {
      var ne = x(), le = X.S;
      le !== null && le(J, ne), typeof ne == "object" && ne !== null && typeof ne.then == "function" && ne.then(te, me);
    } catch (ve) {
      me(ve);
    } finally {
      L !== null && J.types !== null && (L.types = J.types), X.T = L;
    }
  }, we.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, we.use = function(x) {
    return X.H.use(x);
  }, we.useActionState = function(x, L, J) {
    return X.H.useActionState(x, L, J);
  }, we.useCallback = function(x, L) {
    return X.H.useCallback(x, L);
  }, we.useContext = function(x) {
    return X.H.useContext(x);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(x, L) {
    return X.H.useDeferredValue(x, L);
  }, we.useEffect = function(x, L) {
    return X.H.useEffect(x, L);
  }, we.useEffectEvent = function(x) {
    return X.H.useEffectEvent(x);
  }, we.useId = function() {
    return X.H.useId();
  }, we.useImperativeHandle = function(x, L, J) {
    return X.H.useImperativeHandle(x, L, J);
  }, we.useInsertionEffect = function(x, L) {
    return X.H.useInsertionEffect(x, L);
  }, we.useLayoutEffect = function(x, L) {
    return X.H.useLayoutEffect(x, L);
  }, we.useMemo = function(x, L) {
    return X.H.useMemo(x, L);
  }, we.useOptimistic = function(x, L) {
    return X.H.useOptimistic(x, L);
  }, we.useReducer = function(x, L, J) {
    return X.H.useReducer(x, L, J);
  }, we.useRef = function(x) {
    return X.H.useRef(x);
  }, we.useState = function(x) {
    return X.H.useState(x);
  }, we.useSyncExternalStore = function(x, L, J) {
    return X.H.useSyncExternalStore(
      x,
      L,
      J
    );
  }, we.useTransition = function() {
    return X.H.useTransition();
  }, we.version = "19.2.3", we;
}
var jp;
function td() {
  return jp || (jp = 1, wu.exports = Mb()), wu.exports;
}
var N = td();
const nr = /* @__PURE__ */ Zg(N);
var Eu = { exports: {} }, qi = {}, Tu = { exports: {} }, zu = {};
var Rp;
function Ob() {
  return Rp || (Rp = 1, (function(n) {
    function o(w, Q) {
      var ee = w.length;
      w.push(Q);
      e: for (; 0 < ee; ) {
        var me = ee - 1 >>> 1, ae = w[me];
        if (0 < s(ae, Q))
          w[me] = Q, w[ee] = ae, ee = me;
        else break e;
      }
    }
    function i(w) {
      return w.length === 0 ? null : w[0];
    }
    function l(w) {
      if (w.length === 0) return null;
      var Q = w[0], ee = w.pop();
      if (ee !== Q) {
        w[0] = ee;
        e: for (var me = 0, ae = w.length, x = ae >>> 1; me < x; ) {
          var L = 2 * (me + 1) - 1, J = w[L], ne = L + 1, le = w[ne];
          if (0 > s(J, ee))
            ne < ae && 0 > s(le, J) ? (w[me] = le, w[ne] = ee, me = ne) : (w[me] = J, w[L] = ee, me = L);
          else if (ne < ae && 0 > s(le, ee))
            w[me] = le, w[ne] = ee, me = ne;
          else break e;
        }
      }
      return Q;
    }
    function s(w, Q) {
      var ee = w.sortIndex - Q.sortIndex;
      return ee !== 0 ? ee : w.id - Q.id;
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
    var p = [], g = [], v = 1, y = null, k = 3, S = !1, T = !1, A = !1, M = !1, j = typeof setTimeout == "function" ? setTimeout : null, Z = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function Y(w) {
      for (var Q = i(g); Q !== null; ) {
        if (Q.callback === null) l(g);
        else if (Q.startTime <= w)
          l(g), Q.sortIndex = Q.expirationTime, o(p, Q);
        else break;
        Q = i(g);
      }
    }
    function G(w) {
      if (A = !1, Y(w), !T)
        if (i(p) !== null)
          T = !0, te || (te = !0, I());
        else {
          var Q = i(g);
          Q !== null && F(G, Q.startTime - w);
        }
    }
    var te = !1, X = -1, W = 5, re = -1;
    function _e() {
      return M ? !0 : !(n.unstable_now() - re < W);
    }
    function ie() {
      if (M = !1, te) {
        var w = n.unstable_now();
        re = w;
        var Q = !0;
        try {
          e: {
            T = !1, A && (A = !1, Z(X), X = -1), S = !0;
            var ee = k;
            try {
              t: {
                for (Y(w), y = i(p); y !== null && !(y.expirationTime > w && _e()); ) {
                  var me = y.callback;
                  if (typeof me == "function") {
                    y.callback = null, k = y.priorityLevel;
                    var ae = me(
                      y.expirationTime <= w
                    );
                    if (w = n.unstable_now(), typeof ae == "function") {
                      y.callback = ae, Y(w), Q = !0;
                      break t;
                    }
                    y === i(p) && l(p), Y(w);
                  } else l(p);
                  y = i(p);
                }
                if (y !== null) Q = !0;
                else {
                  var x = i(g);
                  x !== null && F(
                    G,
                    x.startTime - w
                  ), Q = !1;
                }
              }
              break e;
            } finally {
              y = null, k = ee, S = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? I() : te = !1;
        }
      }
    }
    var I;
    if (typeof D == "function")
      I = function() {
        D(ie);
      };
    else if (typeof MessageChannel < "u") {
      var K = new MessageChannel(), $ = K.port2;
      K.port1.onmessage = ie, I = function() {
        $.postMessage(null);
      };
    } else
      I = function() {
        j(ie, 0);
      };
    function F(w, Q) {
      X = j(function() {
        w(n.unstable_now());
      }, Q);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(w) {
      w.callback = null;
    }, n.unstable_forceFrameRate = function(w) {
      0 > w || 125 < w ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < w ? Math.floor(1e3 / w) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, n.unstable_next = function(w) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = k;
      }
      var ee = k;
      k = Q;
      try {
        return w();
      } finally {
        k = ee;
      }
    }, n.unstable_requestPaint = function() {
      M = !0;
    }, n.unstable_runWithPriority = function(w, Q) {
      switch (w) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          w = 3;
      }
      var ee = k;
      k = w;
      try {
        return Q();
      } finally {
        k = ee;
      }
    }, n.unstable_scheduleCallback = function(w, Q, ee) {
      var me = n.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? me + ee : me) : ee = me, w) {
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
      return ae = ee + ae, w = {
        id: v++,
        callback: Q,
        priorityLevel: w,
        startTime: ee,
        expirationTime: ae,
        sortIndex: -1
      }, ee > me ? (w.sortIndex = ee, o(g, w), i(p) === null && w === i(g) && (A ? (Z(X), X = -1) : A = !0, F(G, ee - me))) : (w.sortIndex = ae, o(p, w), T || S || (T = !0, te || (te = !0, I()))), w;
    }, n.unstable_shouldYield = _e, n.unstable_wrapCallback = function(w) {
      var Q = k;
      return function() {
        var ee = k;
        k = Q;
        try {
          return w.apply(this, arguments);
        } finally {
          k = ee;
        }
      };
    };
  })(zu)), zu;
}
var Dp;
function jb() {
  return Dp || (Dp = 1, Tu.exports = Ob()), Tu.exports;
}
var Nu = { exports: {} }, wt = {};
var Lp;
function Rb() {
  if (Lp) return wt;
  Lp = 1;
  var n = td();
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
    var y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: y == null ? null : "" + y,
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
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, wt.createPortal = function(p, g) {
    var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(o(299));
    return d(p, g, null, v);
  }, wt.flushSync = function(p) {
    var g = m.T, v = l.p;
    try {
      if (m.T = null, l.p = 2, p) return p();
    } finally {
      m.T = g, l.p = v, l.d.f();
    }
  }, wt.preconnect = function(p, g) {
    typeof p == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, l.d.C(p, g));
  }, wt.prefetchDNS = function(p) {
    typeof p == "string" && l.d.D(p);
  }, wt.preinit = function(p, g) {
    if (typeof p == "string" && g && typeof g.as == "string") {
      var v = g.as, y = f(v, g.crossOrigin), k = typeof g.integrity == "string" ? g.integrity : void 0, S = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      v === "style" ? l.d.S(
        p,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: y,
          integrity: k,
          fetchPriority: S
        }
      ) : v === "script" && l.d.X(p, {
        crossOrigin: y,
        integrity: k,
        fetchPriority: S,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, wt.preinitModule = function(p, g) {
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
  }, wt.preload = function(p, g) {
    if (typeof p == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var v = g.as, y = f(v, g.crossOrigin);
      l.d.L(p, v, {
        crossOrigin: y,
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
  }, wt.preloadModule = function(p, g) {
    if (typeof p == "string")
      if (g) {
        var v = f(g.as, g.crossOrigin);
        l.d.m(p, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: v,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else l.d.m(p);
  }, wt.requestFormReset = function(p) {
    l.d.r(p);
  }, wt.unstable_batchedUpdates = function(p, g) {
    return p(g);
  }, wt.useFormState = function(p, g, v) {
    return m.H.useFormState(p, g, v);
  }, wt.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, wt.version = "19.2.3", wt;
}
var Up;
function Db() {
  if (Up) return Nu.exports;
  Up = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Nu.exports = Rb(), Nu.exports;
}
var Yp;
function Lb() {
  if (Yp) return qi;
  Yp = 1;
  var n = jb(), o = td(), i = Db();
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
        for (var h = !1, b = c.child; b; ) {
          if (b === a) {
            h = !0, a = c, r = u;
            break;
          }
          if (b === r) {
            h = !0, r = c, a = u;
            break;
          }
          b = b.sibling;
        }
        if (!h) {
          for (b = u.child; b; ) {
            if (b === a) {
              h = !0, a = u, r = c;
              break;
            }
            if (b === r) {
              h = !0, r = u, a = c;
              break;
            }
            b = b.sibling;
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
  var y = Object.assign, k = /* @__PURE__ */ Symbol.for("react.element"), S = /* @__PURE__ */ Symbol.for("react.transitional.element"), T = /* @__PURE__ */ Symbol.for("react.portal"), A = /* @__PURE__ */ Symbol.for("react.fragment"), M = /* @__PURE__ */ Symbol.for("react.strict_mode"), j = /* @__PURE__ */ Symbol.for("react.profiler"), Z = /* @__PURE__ */ Symbol.for("react.consumer"), D = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), G = /* @__PURE__ */ Symbol.for("react.suspense"), te = /* @__PURE__ */ Symbol.for("react.suspense_list"), X = /* @__PURE__ */ Symbol.for("react.memo"), W = /* @__PURE__ */ Symbol.for("react.lazy"), re = /* @__PURE__ */ Symbol.for("react.activity"), _e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), ie = Symbol.iterator;
  function I(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var K = /* @__PURE__ */ Symbol.for("react.client.reference");
  function $(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === K ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case A:
        return "Fragment";
      case j:
        return "Profiler";
      case M:
        return "StrictMode";
      case G:
        return "Suspense";
      case te:
        return "SuspenseList";
      case re:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case T:
          return "Portal";
        case D:
          return e.displayName || "Context";
        case Z:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case X:
          return t = e.displayName || null, t !== null ? t : $(e.type) || "Memo";
        case W:
          t = e._payload, e = e._init;
          try {
            return $(e(t));
          } catch {
          }
      }
    return null;
  }
  var F = Array.isArray, w = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Q = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, me = [], ae = -1;
  function x(e) {
    return { current: e };
  }
  function L(e) {
    0 > ae || (e.current = me[ae], me[ae] = null, ae--);
  }
  function J(e, t) {
    ae++, me[ae] = e.current, e.current = t;
  }
  var ne = x(null), le = x(null), ve = x(null), xe = x(null);
  function Me(e, t) {
    switch (J(ve, t), J(le, e), J(ne, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? J_(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = J_(t), e = ep(t, e);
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
    L(ne), J(ne, e);
  }
  function Oe() {
    L(ne), L(le), L(ve);
  }
  function ft(e) {
    e.memoizedState !== null && J(xe, e);
    var t = ne.current, a = ep(t, e.type);
    t !== a && (J(le, e), J(ne, a));
  }
  function oe(e) {
    le.current === e && (L(ne), L(le)), xe.current === e && (L(xe), Zi._currentValue = ee);
  }
  var ce, ue;
  function be(e) {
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
  var pe = !1;
  function Le(e, t) {
    if (!e || pe) return "";
    pe = !0;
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
                } catch (H) {
                  var U = H;
                }
                Reflect.construct(e, [], P);
              } else {
                try {
                  P.call();
                } catch (H) {
                  U = H;
                }
                e.call(P.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (H) {
                U = H;
              }
              (P = e()) && typeof P.catch == "function" && P.catch(function() {
              });
            }
          } catch (H) {
            if (H && U && typeof H.stack == "string")
              return [H.stack, U.stack];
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
      var u = r.DetermineComponentFrameRoot(), h = u[0], b = u[1];
      if (h && b) {
        var E = h.split(`
`), R = b.split(`
`);
        for (c = r = 0; r < E.length && !E[r].includes("DetermineComponentFrameRoot"); )
          r++;
        for (; c < R.length && !R[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (r === E.length || c === R.length)
          for (r = E.length - 1, c = R.length - 1; 1 <= r && 0 <= c && E[r] !== R[c]; )
            c--;
        for (; 1 <= r && 0 <= c; r--, c--)
          if (E[r] !== R[c]) {
            if (r !== 1 || c !== 1)
              do
                if (r--, c--, 0 > c || E[r] !== R[c]) {
                  var B = `
` + E[r].replace(" at new ", " at ");
                  return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)), B;
                }
              while (1 <= r && 0 <= c);
            break;
          }
      }
    } finally {
      pe = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? be(a) : "";
  }
  function $n(e, t) {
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
        return Le(e.type, !1);
      case 11:
        return Le(e.type.render, !1);
      case 1:
        return Le(e.type, !0);
      case 31:
        return be("Activity");
      default:
        return "";
    }
  }
  function Pn(e) {
    try {
      var t = "", a = null;
      do
        t += $n(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (r) {
      return `
Error generating stack: ` + r.message + `
` + r.stack;
    }
  }
  var Po = Object.prototype.hasOwnProperty, Io = n.unstable_scheduleCallback, Fo = n.unstable_cancelCallback, ss = n.unstable_shouldYield, cs = n.unstable_requestPaint, Et = n.unstable_now, us = n.unstable_getCurrentPriorityLevel, ur = n.unstable_ImmediatePriority, Qo = n.unstable_UserBlockingPriority, Ja = n.unstable_NormalPriority, dr = n.unstable_LowPriority, Yt = n.unstable_IdlePriority, Zt = n.log, xt = n.unstable_setDisableYieldValue, In = null, _t = null;
  function Fn(e) {
    if (typeof Zt == "function" && xt(e), _t && typeof _t.setStrictMode == "function")
      try {
        _t.setStrictMode(In, e);
      } catch {
      }
  }
  var Ht = Math.clz32 ? Math.clz32 : pv, fv = Math.log, _v = Math.LN2;
  function pv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (fv(e) / _v | 0) | 0;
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
    var c = 0, u = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var b = r & 134217727;
    return b !== 0 ? (r = b & ~u, r !== 0 ? c = Ca(r) : (h &= b, h !== 0 ? c = Ca(h) : a || (a = b & ~e, a !== 0 && (c = Ca(a))))) : (b = r & ~u, b !== 0 ? c = Ca(b) : h !== 0 ? c = Ca(h) : a || (a = r & ~e, a !== 0 && (c = Ca(a)))), c === 0 ? 0 : t !== 0 && t !== c && (t & u) === 0 && (u = c & -c, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : c;
  }
  function Wo(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function gv(e, t) {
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
  function jd() {
    var e = _r;
    return _r <<= 1, (_r & 62914560) === 0 && (_r = 4194304), e;
  }
  function ds(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Jo(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function hv(e, t, a, r, c, u) {
    var h = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var b = e.entanglements, E = e.expirationTimes, R = e.hiddenUpdates;
    for (a = h & ~a; 0 < a; ) {
      var B = 31 - Ht(a), P = 1 << B;
      b[B] = 0, E[B] = -1;
      var U = R[B];
      if (U !== null)
        for (R[B] = null, B = 0; B < U.length; B++) {
          var H = U[B];
          H !== null && (H.lane &= -536870913);
        }
      a &= ~P;
    }
    r !== 0 && Rd(e, r, 0), u !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function Rd(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var r = 31 - Ht(t);
    e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | a & 261930;
  }
  function Dd(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var r = 31 - Ht(a), c = 1 << r;
      c & t | e[r] & t && (e[r] |= t), a &= ~c;
    }
  }
  function Ld(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : ms(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function ms(e) {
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
  function fs(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ud() {
    var e = Q.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : xp(e.type));
  }
  function Yd(e, t) {
    var a = Q.p;
    try {
      return Q.p = e, t();
    } finally {
      Q.p = a;
    }
  }
  var Qn = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Qn, Ct = "__reactProps$" + Qn, eo = "__reactContainer$" + Qn, _s = "__reactEvents$" + Qn, vv = "__reactListeners$" + Qn, yv = "__reactHandles$" + Qn, Zd = "__reactResources$" + Qn, ei = "__reactMarker$" + Qn;
  function ps(e) {
    delete e[vt], delete e[Ct], delete e[_s], delete e[vv], delete e[yv];
  }
  function to(e) {
    var t = e[vt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[eo] || a[vt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = lp(e); e !== null; ) {
            if (a = e[vt]) return a;
            e = lp(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function no(e) {
    if (e = e[vt] || e[eo]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ti(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(l(33));
  }
  function ao(e) {
    var t = e[Zd];
    return t || (t = e[Zd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function gt(e) {
    e[ei] = !0;
  }
  var Hd = /* @__PURE__ */ new Set(), Bd = {};
  function Ma(e, t) {
    oo(e, t), oo(e + "Capture", t);
  }
  function oo(e, t) {
    for (Bd[e] = t, e = 0; e < t.length; e++)
      Hd.add(t[e]);
  }
  var bv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Gd = {}, Kd = {};
  function Sv(e) {
    return Po.call(Kd, e) ? !0 : Po.call(Gd, e) ? !1 : bv.test(e) ? Kd[e] = !0 : (Gd[e] = !0, !1);
  }
  function gr(e, t, a) {
    if (Sv(t))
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
  function wn(e, t, a, r) {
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
  function qd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function kv(e, t, a) {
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
  function gs(e) {
    if (!e._valueTracker) {
      var t = qd(e) ? "checked" : "value";
      e._valueTracker = kv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Vd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), r = "";
    return e && (r = qd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== a ? (t.setValue(e), !0) : !1;
  }
  function vr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var xv = /[\n"\\]/g;
  function Qt(e) {
    return e.replace(
      xv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function hs(e, t, a, r, c, u, h, b) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ft(t)) : e.value !== "" + Ft(t) && (e.value = "" + Ft(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? vs(e, h, Ft(t)) : a != null ? vs(e, h, Ft(a)) : r != null && e.removeAttribute("value"), c == null && u != null && (e.defaultChecked = !!u), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + Ft(b) : e.removeAttribute("name");
  }
  function Xd(e, t, a, r, c, u, h, b) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        gs(e);
        return;
      }
      a = a != null ? "" + Ft(a) : "", t = t != null ? "" + Ft(t) : a, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    r = r ?? c, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = b ? e.checked : !!r, e.defaultChecked = !!r, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), gs(e);
  }
  function vs(e, t, a) {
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
  function $d(e, t, a) {
    if (t != null && (t = "" + Ft(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Ft(a) : "";
  }
  function Pd(e, t, a, r) {
    if (t == null) {
      if (r != null) {
        if (a != null) throw Error(l(92));
        if (F(r)) {
          if (1 < r.length) throw Error(l(93));
          r = r[0];
        }
        a = r;
      }
      a == null && (a = ""), t = a;
    }
    a = Ft(t), e.defaultValue = a, r = e.textContent, r === a && r !== "" && r !== null && (e.value = r), gs(e);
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
  var wv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Id(e, t, a) {
    var r = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, a) : typeof a != "number" || a === 0 || wv.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Fd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(l(62));
    if (e = e.style, a != null) {
      for (var r in a)
        !a.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
      for (var c in t)
        r = t[c], t.hasOwnProperty(c) && a[c] !== r && Id(e, c, r);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Id(e, u, t[u]);
  }
  function ys(e) {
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
  var Ev = /* @__PURE__ */ new Map([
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
  ]), Tv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function yr(e) {
    return Tv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function En() {
  }
  var bs = null;
  function Ss(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var lo = null, so = null;
  function Qd(e) {
    var t = no(e);
    if (t && (e = t.stateNode)) {
      var a = e[Ct] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (hs(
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
                var c = r[Ct] || null;
                if (!c) throw Error(l(90));
                hs(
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
              r = a[t], r.form === e.form && Vd(r);
          }
          break e;
        case "textarea":
          $d(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && io(e, !!a.multiple, t, !1);
      }
    }
  }
  var ks = !1;
  function Wd(e, t, a) {
    if (ks) return e(t, a);
    ks = !0;
    try {
      var r = e(t);
      return r;
    } finally {
      if (ks = !1, (lo !== null || so !== null) && (rl(), lo && (t = lo, e = so, so = lo = null, Qd(t), e)))
        for (t = 0; t < e.length; t++) Qd(e[t]);
    }
  }
  function ni(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var r = a[Ct] || null;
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
  var Tn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), xs = !1;
  if (Tn)
    try {
      var ai = {};
      Object.defineProperty(ai, "passive", {
        get: function() {
          xs = !0;
        }
      }), window.addEventListener("test", ai, ai), window.removeEventListener("test", ai, ai);
    } catch {
      xs = !1;
    }
  var Wn = null, ws = null, br = null;
  function Jd() {
    if (br) return br;
    var e, t = ws, a = t.length, r, c = "value" in Wn ? Wn.value : Wn.textContent, u = c.length;
    for (e = 0; e < a && t[e] === c[e]; e++) ;
    var h = a - e;
    for (r = 1; r <= h && t[a - r] === c[u - r]; r++) ;
    return br = c.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Sr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function kr() {
    return !0;
  }
  function em() {
    return !1;
  }
  function Mt(e) {
    function t(a, r, c, u, h) {
      this._reactName = a, this._targetInst = c, this.type = r, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (a = e[b], this[b] = a ? a(u) : u[b]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? kr : em, this.isPropagationStopped = em, this;
    }
    return y(t.prototype, {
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
  }, xr = Mt(Oa), oi = y({}, Oa, { view: 0, detail: 0 }), zv = Mt(oi), Es, Ts, ii, wr = y({}, oi, {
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
    getModifierState: Ns,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ii && (ii && e.type === "mousemove" ? (Es = e.screenX - ii.screenX, Ts = e.screenY - ii.screenY) : Ts = Es = 0, ii = e), Es);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ts;
    }
  }), tm = Mt(wr), Nv = y({}, wr, { dataTransfer: 0 }), Av = Mt(Nv), Cv = y({}, oi, { relatedTarget: 0 }), zs = Mt(Cv), Mv = y({}, Oa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ov = Mt(Mv), jv = y({}, Oa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Rv = Mt(jv), Dv = y({}, Oa, { data: 0 }), nm = Mt(Dv), Lv = {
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
  }, Uv = {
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
  }, Yv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Zv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Yv[e]) ? !!t[e] : !1;
  }
  function Ns() {
    return Zv;
  }
  var Hv = y({}, oi, {
    key: function(e) {
      if (e.key) {
        var t = Lv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Sr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Uv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ns,
    charCode: function(e) {
      return e.type === "keypress" ? Sr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Sr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Bv = Mt(Hv), Gv = y({}, wr, {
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
  }), am = Mt(Gv), Kv = y({}, oi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ns
  }), qv = Mt(Kv), Vv = y({}, Oa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xv = Mt(Vv), $v = y({}, wr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Pv = Mt($v), Iv = y({}, Oa, {
    newState: 0,
    oldState: 0
  }), Fv = Mt(Iv), Qv = [9, 13, 27, 32], As = Tn && "CompositionEvent" in window, ri = null;
  Tn && "documentMode" in document && (ri = document.documentMode);
  var Wv = Tn && "TextEvent" in window && !ri, om = Tn && (!As || ri && 8 < ri && 11 >= ri), im = " ", rm = !1;
  function lm(e, t) {
    switch (e) {
      case "keyup":
        return Qv.indexOf(t.keyCode) !== -1;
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
  function sm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var co = !1;
  function Jv(e, t) {
    switch (e) {
      case "compositionend":
        return sm(t);
      case "keypress":
        return t.which !== 32 ? null : (rm = !0, im);
      case "textInput":
        return e = t.data, e === im && rm ? null : e;
      default:
        return null;
    }
  }
  function ey(e, t) {
    if (co)
      return e === "compositionend" || !As && lm(e, t) ? (e = Jd(), br = ws = Wn = null, co = !1, e) : null;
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
        return om && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ty = {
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
  function cm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ty[e.type] : t === "textarea";
  }
  function um(e, t, a, r) {
    lo ? so ? so.push(r) : so = [r] : lo = r, t = fl(t, "onChange"), 0 < t.length && (a = new xr(
      "onChange",
      "change",
      null,
      a,
      r
    ), e.push({ event: a, listeners: t }));
  }
  var li = null, si = null;
  function ny(e) {
    $_(e, 0);
  }
  function Er(e) {
    var t = ti(e);
    if (Vd(t)) return e;
  }
  function dm(e, t) {
    if (e === "change") return t;
  }
  var mm = !1;
  if (Tn) {
    var Cs;
    if (Tn) {
      var Ms = "oninput" in document;
      if (!Ms) {
        var fm = document.createElement("div");
        fm.setAttribute("oninput", "return;"), Ms = typeof fm.oninput == "function";
      }
      Cs = Ms;
    } else Cs = !1;
    mm = Cs && (!document.documentMode || 9 < document.documentMode);
  }
  function _m() {
    li && (li.detachEvent("onpropertychange", pm), si = li = null);
  }
  function pm(e) {
    if (e.propertyName === "value" && Er(si)) {
      var t = [];
      um(
        t,
        si,
        e,
        Ss(e)
      ), Wd(ny, t);
    }
  }
  function ay(e, t, a) {
    e === "focusin" ? (_m(), li = t, si = a, li.attachEvent("onpropertychange", pm)) : e === "focusout" && _m();
  }
  function oy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Er(si);
  }
  function iy(e, t) {
    if (e === "click") return Er(t);
  }
  function ry(e, t) {
    if (e === "input" || e === "change")
      return Er(t);
  }
  function ly(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Bt = typeof Object.is == "function" ? Object.is : ly;
  function ci(e, t) {
    if (Bt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), r = Object.keys(t);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var c = a[r];
      if (!Po.call(t, c) || !Bt(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function gm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function hm(e, t) {
    var a = gm(e);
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
      a = gm(a);
    }
  }
  function vm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ym(e) {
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
  function Os(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var sy = Tn && "documentMode" in document && 11 >= document.documentMode, uo = null, js = null, ui = null, Rs = !1;
  function bm(e, t, a) {
    var r = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Rs || uo == null || uo !== vr(r) || (r = uo, "selectionStart" in r && Os(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), ui && ci(ui, r) || (ui = r, r = fl(js, "onSelect"), 0 < r.length && (t = new xr(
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
  }, Ds = {}, Sm = {};
  Tn && (Sm = document.createElement("div").style, "AnimationEvent" in window || (delete mo.animationend.animation, delete mo.animationiteration.animation, delete mo.animationstart.animation), "TransitionEvent" in window || delete mo.transitionend.transition);
  function Ra(e) {
    if (Ds[e]) return Ds[e];
    if (!mo[e]) return e;
    var t = mo[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Sm)
        return Ds[e] = t[a];
    return e;
  }
  var km = Ra("animationend"), xm = Ra("animationiteration"), wm = Ra("animationstart"), cy = Ra("transitionrun"), uy = Ra("transitionstart"), dy = Ra("transitioncancel"), Em = Ra("transitionend"), Tm = /* @__PURE__ */ new Map(), Ls = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ls.push("scrollEnd");
  function fn(e, t) {
    Tm.set(e, t), Ma(t, [e]);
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
  }, Wt = [], fo = 0, Us = 0;
  function zr() {
    for (var e = fo, t = Us = fo = 0; t < e; ) {
      var a = Wt[t];
      Wt[t++] = null;
      var r = Wt[t];
      Wt[t++] = null;
      var c = Wt[t];
      Wt[t++] = null;
      var u = Wt[t];
      if (Wt[t++] = null, r !== null && c !== null) {
        var h = r.pending;
        h === null ? c.next = c : (c.next = h.next, h.next = c), r.pending = c;
      }
      u !== 0 && zm(a, c, u);
    }
  }
  function Nr(e, t, a, r) {
    Wt[fo++] = e, Wt[fo++] = t, Wt[fo++] = a, Wt[fo++] = r, Us |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
  }
  function Ys(e, t, a, r) {
    return Nr(e, t, a, r), Ar(e);
  }
  function Da(e, t) {
    return Nr(e, null, null, t), Ar(e);
  }
  function zm(e, t, a) {
    e.lanes |= a;
    var r = e.alternate;
    r !== null && (r.lanes |= a);
    for (var c = !1, u = e.return; u !== null; )
      u.childLanes |= a, r = u.alternate, r !== null && (r.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (c = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, c && t !== null && (c = 31 - Ht(a), e = u.hiddenUpdates, r = e[c], r === null ? e[c] = [t] : r.push(t), t.lane = a | 536870912), u) : null;
  }
  function Ar(e) {
    if (50 < Oi)
      throw Oi = 0, $c = null, Error(l(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var _o = {};
  function my(e, t, a, r) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Gt(e, t, a, r) {
    return new my(e, t, a, r);
  }
  function Zs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function zn(e, t) {
    var a = e.alternate;
    return a === null ? (a = Gt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Nm(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Cr(e, t, a, r, c, u) {
    var h = 0;
    if (r = e, typeof e == "function") Zs(e) && (h = 1);
    else if (typeof e == "string")
      h = hb(
        e,
        a,
        ne.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case re:
          return e = Gt(31, a, t, c), e.elementType = re, e.lanes = u, e;
        case A:
          return La(a.children, c, u, t);
        case M:
          h = 8, c |= 24;
          break;
        case j:
          return e = Gt(12, a, t, c | 2), e.elementType = j, e.lanes = u, e;
        case G:
          return e = Gt(13, a, t, c), e.elementType = G, e.lanes = u, e;
        case te:
          return e = Gt(19, a, t, c), e.elementType = te, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case D:
                h = 10;
                break e;
              case Z:
                h = 9;
                break e;
              case Y:
                h = 11;
                break e;
              case X:
                h = 14;
                break e;
              case W:
                h = 16, r = null;
                break e;
            }
          h = 29, a = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), r = null;
      }
    return t = Gt(h, a, t, c), t.elementType = e, t.type = r, t.lanes = u, t;
  }
  function La(e, t, a, r) {
    return e = Gt(7, e, r, t), e.lanes = a, e;
  }
  function Hs(e, t, a) {
    return e = Gt(6, e, null, t), e.lanes = a, e;
  }
  function Am(e) {
    var t = Gt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Bs(e, t, a) {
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
  var Cm = /* @__PURE__ */ new WeakMap();
  function Jt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Cm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Pn(t)
      }, Cm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Pn(t)
    };
  }
  var po = [], go = 0, Mr = null, di = 0, en = [], tn = 0, Jn = null, yn = 1, bn = "";
  function Nn(e, t) {
    po[go++] = di, po[go++] = Mr, Mr = e, di = t;
  }
  function Mm(e, t, a) {
    en[tn++] = yn, en[tn++] = bn, en[tn++] = Jn, Jn = e;
    var r = yn;
    e = bn;
    var c = 32 - Ht(r) - 1;
    r &= ~(1 << c), a += 1;
    var u = 32 - Ht(t) + c;
    if (30 < u) {
      var h = c - c % 5;
      u = (r & (1 << h) - 1).toString(32), r >>= h, c -= h, yn = 1 << 32 - Ht(t) + c | a << c | r, bn = u + e;
    } else
      yn = 1 << u | a << c | r, bn = e;
  }
  function Gs(e) {
    e.return !== null && (Nn(e, 1), Mm(e, 1, 0));
  }
  function Ks(e) {
    for (; e === Mr; )
      Mr = po[--go], po[go] = null, di = po[--go], po[go] = null;
    for (; e === Jn; )
      Jn = en[--tn], en[tn] = null, bn = en[--tn], en[tn] = null, yn = en[--tn], en[tn] = null;
  }
  function Om(e, t) {
    en[tn++] = yn, en[tn++] = bn, en[tn++] = Jn, yn = t.id, bn = t.overflow, Jn = e;
  }
  var yt = null, Ie = null, je = !1, ea = null, nn = !1, qs = Error(l(519));
  function ta(e) {
    var t = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw mi(Jt(t, e)), qs;
  }
  function jm(e) {
    var t = e.stateNode, a = e.type, r = e.memoizedProps;
    switch (t[vt] = e, t[Ct] = r, a) {
      case "dialog":
        Ne("cancel", t), Ne("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ne("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ri.length; a++)
          Ne(Ri[a], t);
        break;
      case "source":
        Ne("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ne("error", t), Ne("load", t);
        break;
      case "details":
        Ne("toggle", t);
        break;
      case "input":
        Ne("invalid", t), Xd(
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
        Ne("invalid", t);
        break;
      case "textarea":
        Ne("invalid", t), Pd(t, r.value, r.defaultValue, r.children);
    }
    a = r.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || r.suppressHydrationWarning === !0 || Q_(t.textContent, a) ? (r.popover != null && (Ne("beforetoggle", t), Ne("toggle", t)), r.onScroll != null && Ne("scroll", t), r.onScrollEnd != null && Ne("scrollend", t), r.onClick != null && (t.onclick = En), t = !0) : t = !1, t || ta(e, !0);
  }
  function Rm(e) {
    for (yt = e.return; yt; )
      switch (yt.tag) {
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
          yt = yt.return;
      }
  }
  function ho(e) {
    if (e !== yt) return !1;
    if (!je) return Rm(e), je = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || su(e.type, e.memoizedProps)), a = !a), a && Ie && ta(e), Rm(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Ie = rp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Ie = rp(e);
    } else
      t === 27 ? (t = Ie, pa(e.type) ? (e = fu, fu = null, Ie = e) : Ie = t) : Ie = yt ? on(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ua() {
    Ie = yt = null, je = !1;
  }
  function Vs() {
    var e = ea;
    return e !== null && (Dt === null ? Dt = e : Dt.push.apply(
      Dt,
      e
    ), ea = null), e;
  }
  function mi(e) {
    ea === null ? ea = [e] : ea.push(e);
  }
  var Xs = x(null), Ya = null, An = null;
  function na(e, t, a) {
    J(Xs, t._currentValue), t._currentValue = a;
  }
  function Cn(e) {
    e._currentValue = Xs.current, L(Xs);
  }
  function $s(e, t, a) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Ps(e, t, a, r) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var u = c.dependencies;
      if (u !== null) {
        var h = c.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var b = u;
          u = c;
          for (var E = 0; E < t.length; E++)
            if (b.context === t[E]) {
              u.lanes |= a, b = u.alternate, b !== null && (b.lanes |= a), $s(
                u.return,
                a,
                e
              ), r || (h = null);
              break e;
            }
          u = b.next;
        }
      } else if (c.tag === 18) {
        if (h = c.return, h === null) throw Error(l(341));
        h.lanes |= a, u = h.alternate, u !== null && (u.lanes |= a), $s(h, a, e), h = null;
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
    for (var c = t, u = !1; c !== null; ) {
      if (!u) {
        if ((c.flags & 524288) !== 0) u = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var h = c.alternate;
        if (h === null) throw Error(l(387));
        if (h = h.memoizedProps, h !== null) {
          var b = c.type;
          Bt(c.pendingProps.value, h.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (c === xe.current) {
        if (h = c.alternate, h === null) throw Error(l(387));
        h.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(Zi) : e = [Zi]);
      }
      c = c.return;
    }
    e !== null && Ps(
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
  function Za(e) {
    Ya = e, An = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function bt(e) {
    return Dm(Ya, e);
  }
  function jr(e, t) {
    return Ya === null && Za(e), Dm(e, t);
  }
  function Dm(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, An === null) {
      if (e === null) throw Error(l(308));
      An = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else An = An.next = t;
    return a;
  }
  var fy = typeof AbortController < "u" ? AbortController : function() {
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
  }, _y = n.unstable_scheduleCallback, py = n.unstable_NormalPriority, lt = {
    $$typeof: D,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Is() {
    return {
      controller: new fy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function fi(e) {
    e.refCount--, e.refCount === 0 && _y(py, function() {
      e.controller.abort();
    });
  }
  var _i = null, Fs = 0, yo = 0, bo = null;
  function gy(e, t) {
    if (_i === null) {
      var a = _i = [];
      Fs = 0, yo = Jc(), bo = {
        status: "pending",
        value: void 0,
        then: function(r) {
          a.push(r);
        }
      };
    }
    return Fs++, t.then(Lm, Lm), t;
  }
  function Lm() {
    if (--Fs === 0 && _i !== null) {
      bo !== null && (bo.status = "fulfilled");
      var e = _i;
      _i = null, yo = 0, bo = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function hy(e, t) {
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
  var Um = w.S;
  w.S = function(e, t) {
    S_ = Et(), typeof t == "object" && t !== null && typeof t.then == "function" && gy(e, t), Um !== null && Um(e, t);
  };
  var Ha = x(null);
  function Qs() {
    var e = Ha.current;
    return e !== null ? e : Pe.pooledCache;
  }
  function Rr(e, t) {
    t === null ? J(Ha, Ha.current) : J(Ha, t.pool);
  }
  function Ym() {
    var e = Qs();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var So = Error(l(460)), Ws = Error(l(474)), Dr = Error(l(542)), Lr = { then: function() {
  } };
  function Zm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Hm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(En, En), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Gm(e), e;
      default:
        if (typeof t.status == "string") t.then(En, En);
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
            throw e = t.reason, Gm(e), e;
        }
        throw Ga = t, So;
    }
  }
  function Ba(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ga = a, So) : a;
    }
  }
  var Ga = null;
  function Bm() {
    if (Ga === null) throw Error(l(459));
    var e = Ga;
    return Ga = null, e;
  }
  function Gm(e) {
    if (e === So || e === Dr)
      throw Error(l(483));
  }
  var ko = null, pi = 0;
  function Ur(e) {
    var t = pi;
    return pi += 1, ko === null && (ko = []), Hm(ko, e, t);
  }
  function gi(e, t) {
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
  function Km(e) {
    function t(C, z) {
      if (e) {
        var O = C.deletions;
        O === null ? (C.deletions = [z], C.flags |= 16) : O.push(z);
      }
    }
    function a(C, z) {
      if (!e) return null;
      for (; z !== null; )
        t(C, z), z = z.sibling;
      return null;
    }
    function r(C) {
      for (var z = /* @__PURE__ */ new Map(); C !== null; )
        C.key !== null ? z.set(C.key, C) : z.set(C.index, C), C = C.sibling;
      return z;
    }
    function c(C, z) {
      return C = zn(C, z), C.index = 0, C.sibling = null, C;
    }
    function u(C, z, O) {
      return C.index = O, e ? (O = C.alternate, O !== null ? (O = O.index, O < z ? (C.flags |= 67108866, z) : O) : (C.flags |= 67108866, z)) : (C.flags |= 1048576, z);
    }
    function h(C) {
      return e && C.alternate === null && (C.flags |= 67108866), C;
    }
    function b(C, z, O, q) {
      return z === null || z.tag !== 6 ? (z = Hs(O, C.mode, q), z.return = C, z) : (z = c(z, O), z.return = C, z);
    }
    function E(C, z, O, q) {
      var ge = O.type;
      return ge === A ? B(
        C,
        z,
        O.props.children,
        q,
        O.key
      ) : z !== null && (z.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === W && Ba(ge) === z.type) ? (z = c(z, O.props), gi(z, O), z.return = C, z) : (z = Cr(
        O.type,
        O.key,
        O.props,
        null,
        C.mode,
        q
      ), gi(z, O), z.return = C, z);
    }
    function R(C, z, O, q) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== O.containerInfo || z.stateNode.implementation !== O.implementation ? (z = Bs(O, C.mode, q), z.return = C, z) : (z = c(z, O.children || []), z.return = C, z);
    }
    function B(C, z, O, q, ge) {
      return z === null || z.tag !== 7 ? (z = La(
        O,
        C.mode,
        q,
        ge
      ), z.return = C, z) : (z = c(z, O), z.return = C, z);
    }
    function P(C, z, O) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = Hs(
          "" + z,
          C.mode,
          O
        ), z.return = C, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case S:
            return O = Cr(
              z.type,
              z.key,
              z.props,
              null,
              C.mode,
              O
            ), gi(O, z), O.return = C, O;
          case T:
            return z = Bs(
              z,
              C.mode,
              O
            ), z.return = C, z;
          case W:
            return z = Ba(z), P(C, z, O);
        }
        if (F(z) || I(z))
          return z = La(
            z,
            C.mode,
            O,
            null
          ), z.return = C, z;
        if (typeof z.then == "function")
          return P(C, Ur(z), O);
        if (z.$$typeof === D)
          return P(
            C,
            jr(C, z),
            O
          );
        Yr(C, z);
      }
      return null;
    }
    function U(C, z, O, q) {
      var ge = z !== null ? z.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return ge !== null ? null : b(C, z, "" + O, q);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case S:
            return O.key === ge ? E(C, z, O, q) : null;
          case T:
            return O.key === ge ? R(C, z, O, q) : null;
          case W:
            return O = Ba(O), U(C, z, O, q);
        }
        if (F(O) || I(O))
          return ge !== null ? null : B(C, z, O, q, null);
        if (typeof O.then == "function")
          return U(
            C,
            z,
            Ur(O),
            q
          );
        if (O.$$typeof === D)
          return U(
            C,
            z,
            jr(C, O),
            q
          );
        Yr(C, O);
      }
      return null;
    }
    function H(C, z, O, q, ge) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return C = C.get(O) || null, b(z, C, "" + q, ge);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case S:
            return C = C.get(
              q.key === null ? O : q.key
            ) || null, E(z, C, q, ge);
          case T:
            return C = C.get(
              q.key === null ? O : q.key
            ) || null, R(z, C, q, ge);
          case W:
            return q = Ba(q), H(
              C,
              z,
              O,
              q,
              ge
            );
        }
        if (F(q) || I(q))
          return C = C.get(O) || null, B(z, C, q, ge, null);
        if (typeof q.then == "function")
          return H(
            C,
            z,
            O,
            Ur(q),
            ge
          );
        if (q.$$typeof === D)
          return H(
            C,
            z,
            O,
            jr(z, q),
            ge
          );
        Yr(z, q);
      }
      return null;
    }
    function se(C, z, O, q) {
      for (var ge = null, Ue = null, de = z, Te = z = 0, Ce = null; de !== null && Te < O.length; Te++) {
        de.index > Te ? (Ce = de, de = null) : Ce = de.sibling;
        var Ye = U(
          C,
          de,
          O[Te],
          q
        );
        if (Ye === null) {
          de === null && (de = Ce);
          break;
        }
        e && de && Ye.alternate === null && t(C, de), z = u(Ye, z, Te), Ue === null ? ge = Ye : Ue.sibling = Ye, Ue = Ye, de = Ce;
      }
      if (Te === O.length)
        return a(C, de), je && Nn(C, Te), ge;
      if (de === null) {
        for (; Te < O.length; Te++)
          de = P(C, O[Te], q), de !== null && (z = u(
            de,
            z,
            Te
          ), Ue === null ? ge = de : Ue.sibling = de, Ue = de);
        return je && Nn(C, Te), ge;
      }
      for (de = r(de); Te < O.length; Te++)
        Ce = H(
          de,
          C,
          Te,
          O[Te],
          q
        ), Ce !== null && (e && Ce.alternate !== null && de.delete(
          Ce.key === null ? Te : Ce.key
        ), z = u(
          Ce,
          z,
          Te
        ), Ue === null ? ge = Ce : Ue.sibling = Ce, Ue = Ce);
      return e && de.forEach(function(ba) {
        return t(C, ba);
      }), je && Nn(C, Te), ge;
    }
    function ke(C, z, O, q) {
      if (O == null) throw Error(l(151));
      for (var ge = null, Ue = null, de = z, Te = z = 0, Ce = null, Ye = O.next(); de !== null && !Ye.done; Te++, Ye = O.next()) {
        de.index > Te ? (Ce = de, de = null) : Ce = de.sibling;
        var ba = U(C, de, Ye.value, q);
        if (ba === null) {
          de === null && (de = Ce);
          break;
        }
        e && de && ba.alternate === null && t(C, de), z = u(ba, z, Te), Ue === null ? ge = ba : Ue.sibling = ba, Ue = ba, de = Ce;
      }
      if (Ye.done)
        return a(C, de), je && Nn(C, Te), ge;
      if (de === null) {
        for (; !Ye.done; Te++, Ye = O.next())
          Ye = P(C, Ye.value, q), Ye !== null && (z = u(Ye, z, Te), Ue === null ? ge = Ye : Ue.sibling = Ye, Ue = Ye);
        return je && Nn(C, Te), ge;
      }
      for (de = r(de); !Ye.done; Te++, Ye = O.next())
        Ye = H(de, C, Te, Ye.value, q), Ye !== null && (e && Ye.alternate !== null && de.delete(Ye.key === null ? Te : Ye.key), z = u(Ye, z, Te), Ue === null ? ge = Ye : Ue.sibling = Ye, Ue = Ye);
      return e && de.forEach(function(Nb) {
        return t(C, Nb);
      }), je && Nn(C, Te), ge;
    }
    function $e(C, z, O, q) {
      if (typeof O == "object" && O !== null && O.type === A && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case S:
            e: {
              for (var ge = O.key; z !== null; ) {
                if (z.key === ge) {
                  if (ge = O.type, ge === A) {
                    if (z.tag === 7) {
                      a(
                        C,
                        z.sibling
                      ), q = c(
                        z,
                        O.props.children
                      ), q.return = C, C = q;
                      break e;
                    }
                  } else if (z.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === W && Ba(ge) === z.type) {
                    a(
                      C,
                      z.sibling
                    ), q = c(z, O.props), gi(q, O), q.return = C, C = q;
                    break e;
                  }
                  a(C, z);
                  break;
                } else t(C, z);
                z = z.sibling;
              }
              O.type === A ? (q = La(
                O.props.children,
                C.mode,
                q,
                O.key
              ), q.return = C, C = q) : (q = Cr(
                O.type,
                O.key,
                O.props,
                null,
                C.mode,
                q
              ), gi(q, O), q.return = C, C = q);
            }
            return h(C);
          case T:
            e: {
              for (ge = O.key; z !== null; ) {
                if (z.key === ge)
                  if (z.tag === 4 && z.stateNode.containerInfo === O.containerInfo && z.stateNode.implementation === O.implementation) {
                    a(
                      C,
                      z.sibling
                    ), q = c(z, O.children || []), q.return = C, C = q;
                    break e;
                  } else {
                    a(C, z);
                    break;
                  }
                else t(C, z);
                z = z.sibling;
              }
              q = Bs(O, C.mode, q), q.return = C, C = q;
            }
            return h(C);
          case W:
            return O = Ba(O), $e(
              C,
              z,
              O,
              q
            );
        }
        if (F(O))
          return se(
            C,
            z,
            O,
            q
          );
        if (I(O)) {
          if (ge = I(O), typeof ge != "function") throw Error(l(150));
          return O = ge.call(O), ke(
            C,
            z,
            O,
            q
          );
        }
        if (typeof O.then == "function")
          return $e(
            C,
            z,
            Ur(O),
            q
          );
        if (O.$$typeof === D)
          return $e(
            C,
            z,
            jr(C, O),
            q
          );
        Yr(C, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint" ? (O = "" + O, z !== null && z.tag === 6 ? (a(C, z.sibling), q = c(z, O), q.return = C, C = q) : (a(C, z), q = Hs(O, C.mode, q), q.return = C, C = q), h(C)) : a(C, z);
    }
    return function(C, z, O, q) {
      try {
        pi = 0;
        var ge = $e(
          C,
          z,
          O,
          q
        );
        return ko = null, ge;
      } catch (de) {
        if (de === So || de === Dr) throw de;
        var Ue = Gt(29, de, null, C.mode);
        return Ue.lanes = q, Ue.return = C, Ue;
      }
    };
  }
  var Ka = Km(!0), qm = Km(!1), aa = !1;
  function Js(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ec(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function oa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ia(e, t, a) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (He & 2) !== 0) {
      var c = r.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), r.pending = t, t = Ar(e), zm(e, null, a), t;
    }
    return Nr(e, r, t, a), Ar(e);
  }
  function hi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Dd(e, a);
    }
  }
  function tc(e, t) {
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
  var nc = !1;
  function vi() {
    if (nc) {
      var e = bo;
      if (e !== null) throw e;
    }
  }
  function yi(e, t, a, r) {
    nc = !1;
    var c = e.updateQueue;
    aa = !1;
    var u = c.firstBaseUpdate, h = c.lastBaseUpdate, b = c.shared.pending;
    if (b !== null) {
      c.shared.pending = null;
      var E = b, R = E.next;
      E.next = null, h === null ? u = R : h.next = R, h = E;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, b = B.lastBaseUpdate, b !== h && (b === null ? B.firstBaseUpdate = R : b.next = R, B.lastBaseUpdate = E));
    }
    if (u !== null) {
      var P = c.baseState;
      h = 0, B = R = E = null, b = u;
      do {
        var U = b.lane & -536870913, H = U !== b.lane;
        if (H ? (Ae & U) === U : (r & U) === U) {
          U !== 0 && U === yo && (nc = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var se = e, ke = b;
            U = t;
            var $e = a;
            switch (ke.tag) {
              case 1:
                if (se = ke.payload, typeof se == "function") {
                  P = se.call($e, P, U);
                  break e;
                }
                P = se;
                break e;
              case 3:
                se.flags = se.flags & -65537 | 128;
              case 0:
                if (se = ke.payload, U = typeof se == "function" ? se.call($e, P, U) : se, U == null) break e;
                P = y({}, P, U);
                break e;
              case 2:
                aa = !0;
            }
          }
          U = b.callback, U !== null && (e.flags |= 64, H && (e.flags |= 8192), H = c.callbacks, H === null ? c.callbacks = [U] : H.push(U));
        } else
          H = {
            lane: U,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, B === null ? (R = B = H, E = P) : B = B.next = H, h |= U;
        if (b = b.next, b === null) {
          if (b = c.shared.pending, b === null)
            break;
          H = b, b = H.next, H.next = null, c.lastBaseUpdate = H, c.shared.pending = null;
        }
      } while (!0);
      B === null && (E = P), c.baseState = E, c.firstBaseUpdate = R, c.lastBaseUpdate = B, u === null && (c.shared.lanes = 0), ua |= h, e.lanes = h, e.memoizedState = P;
    }
  }
  function Vm(e, t) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(t);
  }
  function Xm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Vm(a[e], t);
  }
  var xo = x(null), Zr = x(0);
  function $m(e, t) {
    e = Zn, J(Zr, e), J(xo, t), Zn = e | t.baseLanes;
  }
  function ac() {
    J(Zr, Zn), J(xo, xo.current);
  }
  function oc() {
    Zn = Zr.current, L(xo), L(Zr);
  }
  var Kt = x(null), an = null;
  function ra(e) {
    var t = e.alternate;
    J(ot, ot.current & 1), J(Kt, e), an === null && (t === null || xo.current !== null || t.memoizedState !== null) && (an = e);
  }
  function ic(e) {
    J(ot, ot.current), J(Kt, e), an === null && (an = e);
  }
  function Pm(e) {
    e.tag === 22 ? (J(ot, ot.current), J(Kt, e), an === null && (an = e)) : la();
  }
  function la() {
    J(ot, ot.current), J(Kt, Kt.current);
  }
  function qt(e) {
    L(Kt), an === e && (an = null), L(ot);
  }
  var ot = x(0);
  function Hr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || du(a) || mu(a)))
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
  var Mn = 0, Ee = null, Ve = null, st = null, Br = !1, wo = !1, qa = !1, Gr = 0, bi = 0, Eo = null, vy = 0;
  function et() {
    throw Error(l(321));
  }
  function rc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Bt(e[a], t[a])) return !1;
    return !0;
  }
  function lc(e, t, a, r, c, u) {
    return Mn = u, Ee = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, w.H = e === null || e.memoizedState === null ? Of : kc, qa = !1, u = a(r, c), qa = !1, wo && (u = Fm(
      t,
      a,
      r,
      c
    )), Im(e), u;
  }
  function Im(e) {
    w.H = xi;
    var t = Ve !== null && Ve.next !== null;
    if (Mn = 0, st = Ve = Ee = null, Br = !1, bi = 0, Eo = null, t) throw Error(l(300));
    e === null || ct || (e = e.dependencies, e !== null && Or(e) && (ct = !0));
  }
  function Fm(e, t, a, r) {
    Ee = e;
    var c = 0;
    do {
      if (wo && (Eo = null), bi = 0, wo = !1, 25 <= c) throw Error(l(301));
      if (c += 1, st = Ve = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      w.H = jf, u = t(a, r);
    } while (wo);
    return u;
  }
  function yy() {
    var e = w.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Si(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (Ee.flags |= 1024), t;
  }
  function sc() {
    var e = Gr !== 0;
    return Gr = 0, e;
  }
  function cc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function uc(e) {
    if (Br) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Br = !1;
    }
    Mn = 0, st = Ve = Ee = null, wo = !1, bi = Gr = 0, Eo = null;
  }
  function Tt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return st === null ? Ee.memoizedState = st = e : st = st.next = e, st;
  }
  function it() {
    if (Ve === null) {
      var e = Ee.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = st === null ? Ee.memoizedState : st.next;
    if (t !== null)
      st = t, Ve = e;
    else {
      if (e === null)
        throw Ee.alternate === null ? Error(l(467)) : Error(l(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, st === null ? Ee.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function Kr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Si(e) {
    var t = bi;
    return bi += 1, Eo === null && (Eo = []), e = Hm(Eo, e, t), t = Ee, (st === null ? t.memoizedState : st.next) === null && (t = t.alternate, w.H = t === null || t.memoizedState === null ? Of : kc), e;
  }
  function qr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Si(e);
      if (e.$$typeof === D) return bt(e);
    }
    throw Error(l(438, String(e)));
  }
  function dc(e) {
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
  function On(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Vr(e) {
    var t = it();
    return mc(t, Ve, e);
  }
  function mc(e, t, a) {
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
      var b = h = null, E = null, R = t, B = !1;
      do {
        var P = R.lane & -536870913;
        if (P !== R.lane ? (Ae & P) === P : (Mn & P) === P) {
          var U = R.revertLane;
          if (U === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null
            }), P === yo && (B = !0);
          else if ((Mn & U) === U) {
            R = R.next, U === yo && (B = !0);
            continue;
          } else
            P = {
              lane: 0,
              revertLane: R.revertLane,
              gesture: null,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null
            }, E === null ? (b = E = P, h = u) : E = E.next = P, Ee.lanes |= U, ua |= U;
          P = R.action, qa && a(u, P), u = R.hasEagerState ? R.eagerState : a(u, P);
        } else
          U = {
            lane: P,
            revertLane: R.revertLane,
            gesture: R.gesture,
            action: R.action,
            hasEagerState: R.hasEagerState,
            eagerState: R.eagerState,
            next: null
          }, E === null ? (b = E = U, h = u) : E = E.next = U, Ee.lanes |= P, ua |= P;
        R = R.next;
      } while (R !== null && R !== t);
      if (E === null ? h = u : E.next = b, !Bt(u, e.memoizedState) && (ct = !0, B && (a = bo, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = h, e.baseQueue = E, r.lastRenderedState = u;
    }
    return c === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
  }
  function fc(e) {
    var t = it(), a = t.queue;
    if (a === null) throw Error(l(311));
    a.lastRenderedReducer = e;
    var r = a.dispatch, c = a.pending, u = t.memoizedState;
    if (c !== null) {
      a.pending = null;
      var h = c = c.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== c);
      Bt(u, t.memoizedState) || (ct = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, r];
  }
  function Qm(e, t, a) {
    var r = Ee, c = it(), u = je;
    if (u) {
      if (a === void 0) throw Error(l(407));
      a = a();
    } else a = t();
    var h = !Bt(
      (Ve || c).memoizedState,
      a
    );
    if (h && (c.memoizedState = a, ct = !0), c = c.queue, gc(ef.bind(null, r, c, e), [
      e
    ]), c.getSnapshot !== t || h || st !== null && st.memoizedState.tag & 1) {
      if (r.flags |= 2048, To(
        9,
        { destroy: void 0 },
        Jm.bind(
          null,
          r,
          c,
          a,
          t
        ),
        null
      ), Pe === null) throw Error(l(349));
      u || (Mn & 127) !== 0 || Wm(r, t, a);
    }
    return a;
  }
  function Wm(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = Ee.updateQueue, t === null ? (t = Kr(), Ee.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Jm(e, t, a, r) {
    t.value = a, t.getSnapshot = r, tf(t) && nf(e);
  }
  function ef(e, t, a) {
    return a(function() {
      tf(t) && nf(e);
    });
  }
  function tf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Bt(e, a);
    } catch {
      return !0;
    }
  }
  function nf(e) {
    var t = Da(e, 2);
    t !== null && Lt(t, e, 2);
  }
  function _c(e) {
    var t = Tt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), qa) {
        Fn(!0);
        try {
          a();
        } finally {
          Fn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: On,
      lastRenderedState: e
    }, t;
  }
  function af(e, t, a, r) {
    return e.baseState = a, mc(
      e,
      Ve,
      typeof r == "function" ? r : On
    );
  }
  function by(e, t, a, r, c) {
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
      w.T !== null ? a(!0) : u.isTransition = !1, r(u), a = t.pending, a === null ? (u.next = t.pending = u, of(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function of(e, t) {
    var a = t.action, r = t.payload, c = e.state;
    if (t.isTransition) {
      var u = w.T, h = {};
      w.T = h;
      try {
        var b = a(c, r), E = w.S;
        E !== null && E(h, b), rf(e, t, b);
      } catch (R) {
        pc(e, t, R);
      } finally {
        u !== null && h.types !== null && (u.types = h.types), w.T = u;
      }
    } else
      try {
        u = a(c, r), rf(e, t, u);
      } catch (R) {
        pc(e, t, R);
      }
  }
  function rf(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(r) {
        lf(e, t, r);
      },
      function(r) {
        return pc(e, t, r);
      }
    ) : lf(e, t, a);
  }
  function lf(e, t, a) {
    t.status = "fulfilled", t.value = a, sf(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, of(e, a)));
  }
  function pc(e, t, a) {
    var r = e.pending;
    if (e.pending = null, r !== null) {
      r = r.next;
      do
        t.status = "rejected", t.reason = a, sf(t), t = t.next;
      while (t !== r);
    }
    e.action = null;
  }
  function sf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function cf(e, t) {
    return t;
  }
  function uf(e, t) {
    if (je) {
      var a = Pe.formState;
      if (a !== null) {
        e: {
          var r = Ee;
          if (je) {
            if (Ie) {
              t: {
                for (var c = Ie, u = nn; c.nodeType !== 8; ) {
                  if (!u) {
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
                u = c.data, c = u === "F!" || u === "F" ? c : null;
              }
              if (c) {
                Ie = on(
                  c.nextSibling
                ), r = c.data === "F!";
                break e;
              }
            }
            ta(r);
          }
          r = !1;
        }
        r && (t = a[0]);
      }
    }
    return a = Tt(), a.memoizedState = a.baseState = t, r = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cf,
      lastRenderedState: t
    }, a.queue = r, a = Af.bind(
      null,
      Ee,
      r
    ), r.dispatch = a, r = _c(!1), u = Sc.bind(
      null,
      Ee,
      !1,
      r.queue
    ), r = Tt(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, r.queue = c, a = by.bind(
      null,
      Ee,
      c,
      u,
      a
    ), c.dispatch = a, r.memoizedState = e, [t, a, !1];
  }
  function df(e) {
    var t = it();
    return mf(t, Ve, e);
  }
  function mf(e, t, a) {
    if (t = mc(
      e,
      t,
      cf
    )[0], e = Vr(On)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var r = Si(t);
      } catch (h) {
        throw h === So ? Dr : h;
      }
    else r = t;
    t = it();
    var c = t.queue, u = c.dispatch;
    return a !== t.memoizedState && (Ee.flags |= 2048, To(
      9,
      { destroy: void 0 },
      Sy.bind(null, c, a),
      null
    )), [r, u, e];
  }
  function Sy(e, t) {
    e.action = t;
  }
  function ff(e) {
    var t = it(), a = Ve;
    if (a !== null)
      return mf(t, a, e);
    it(), t = t.memoizedState, a = it();
    var r = a.queue.dispatch;
    return a.memoizedState = e, [t, r, !1];
  }
  function To(e, t, a, r) {
    return e = { tag: e, create: a, deps: r, inst: t, next: null }, t = Ee.updateQueue, t === null && (t = Kr(), Ee.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (r = a.next, a.next = e, e.next = r, t.lastEffect = e), e;
  }
  function _f() {
    return it().memoizedState;
  }
  function Xr(e, t, a, r) {
    var c = Tt();
    Ee.flags |= e, c.memoizedState = To(
      1 | t,
      { destroy: void 0 },
      a,
      r === void 0 ? null : r
    );
  }
  function $r(e, t, a, r) {
    var c = it();
    r = r === void 0 ? null : r;
    var u = c.memoizedState.inst;
    Ve !== null && r !== null && rc(r, Ve.memoizedState.deps) ? c.memoizedState = To(t, u, a, r) : (Ee.flags |= e, c.memoizedState = To(
      1 | t,
      u,
      a,
      r
    ));
  }
  function pf(e, t) {
    Xr(8390656, 8, e, t);
  }
  function gc(e, t) {
    $r(2048, 8, e, t);
  }
  function ky(e) {
    Ee.flags |= 4;
    var t = Ee.updateQueue;
    if (t === null)
      t = Kr(), Ee.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function gf(e) {
    var t = it().memoizedState;
    return ky({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(l(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function hf(e, t) {
    return $r(4, 2, e, t);
  }
  function vf(e, t) {
    return $r(4, 4, e, t);
  }
  function yf(e, t) {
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
  function bf(e, t, a) {
    a = a != null ? a.concat([e]) : null, $r(4, 4, yf.bind(null, t, e), a);
  }
  function hc() {
  }
  function Sf(e, t) {
    var a = it();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return t !== null && rc(t, r[1]) ? r[0] : (a.memoizedState = [e, t], e);
  }
  function kf(e, t) {
    var a = it();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    if (t !== null && rc(t, r[1]))
      return r[0];
    if (r = e(), qa) {
      Fn(!0);
      try {
        e();
      } finally {
        Fn(!1);
      }
    }
    return a.memoizedState = [r, t], r;
  }
  function vc(e, t, a) {
    return a === void 0 || (Mn & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = x_(), Ee.lanes |= e, ua |= e, a);
  }
  function xf(e, t, a, r) {
    return Bt(a, t) ? a : xo.current !== null ? (e = vc(e, a, r), Bt(e, t) || (ct = !0), e) : (Mn & 42) === 0 || (Mn & 1073741824) !== 0 && (Ae & 261930) === 0 ? (ct = !0, e.memoizedState = a) : (e = x_(), Ee.lanes |= e, ua |= e, t);
  }
  function wf(e, t, a, r, c) {
    var u = Q.p;
    Q.p = u !== 0 && 8 > u ? u : 8;
    var h = w.T, b = {};
    w.T = b, Sc(e, !1, t, a);
    try {
      var E = c(), R = w.S;
      if (R !== null && R(b, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var B = hy(
          E,
          r
        );
        ki(
          e,
          t,
          B,
          $t(e)
        );
      } else
        ki(
          e,
          t,
          r,
          $t(e)
        );
    } catch (P) {
      ki(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: P },
        $t()
      );
    } finally {
      Q.p = u, h !== null && b.types !== null && (h.types = b.types), w.T = h;
    }
  }
  function xy() {
  }
  function yc(e, t, a, r) {
    if (e.tag !== 5) throw Error(l(476));
    var c = Ef(e).queue;
    wf(
      e,
      c,
      t,
      ee,
      a === null ? xy : function() {
        return Tf(e), a(r);
      }
    );
  }
  function Ef(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: On,
        lastRenderedState: ee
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
        lastRenderedReducer: On,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Tf(e) {
    var t = Ef(e);
    t.next === null && (t = e.alternate.memoizedState), ki(
      e,
      t.next.queue,
      {},
      $t()
    );
  }
  function bc() {
    return bt(Zi);
  }
  function zf() {
    return it().memoizedState;
  }
  function Nf() {
    return it().memoizedState;
  }
  function wy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = $t();
          e = oa(a);
          var r = ia(t, e, a);
          r !== null && (Lt(r, t, a), hi(r, t, a)), t = { cache: Is() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Ey(e, t, a) {
    var r = $t();
    a = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pr(e) ? Cf(t, a) : (a = Ys(e, t, a, r), a !== null && (Lt(a, e, r), Mf(a, t, r)));
  }
  function Af(e, t, a) {
    var r = $t();
    ki(e, t, a, r);
  }
  function ki(e, t, a, r) {
    var c = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pr(e)) Cf(t, c);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var h = t.lastRenderedState, b = u(h, a);
          if (c.hasEagerState = !0, c.eagerState = b, Bt(b, h))
            return Nr(e, t, c, 0), Pe === null && zr(), !1;
        } catch {
        }
      if (a = Ys(e, t, c, r), a !== null)
        return Lt(a, e, r), Mf(a, t, r), !0;
    }
    return !1;
  }
  function Sc(e, t, a, r) {
    if (r = {
      lane: 2,
      revertLane: Jc(),
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pr(e)) {
      if (t) throw Error(l(479));
    } else
      t = Ys(
        e,
        a,
        r,
        2
      ), t !== null && Lt(t, e, 2);
  }
  function Pr(e) {
    var t = e.alternate;
    return e === Ee || t !== null && t === Ee;
  }
  function Cf(e, t) {
    wo = Br = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Mf(e, t, a) {
    if ((a & 4194048) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Dd(e, a);
    }
  }
  var xi = {
    readContext: bt,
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
  xi.useEffectEvent = et;
  var Of = {
    readContext: bt,
    use: qr,
    useCallback: function(e, t) {
      return Tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: bt,
    useEffect: pf,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Xr(
        4194308,
        4,
        yf.bind(null, t, e),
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
      var a = Tt();
      t = t === void 0 ? null : t;
      var r = e();
      if (qa) {
        Fn(!0);
        try {
          e();
        } finally {
          Fn(!1);
        }
      }
      return a.memoizedState = [r, t], r;
    },
    useReducer: function(e, t, a) {
      var r = Tt();
      if (a !== void 0) {
        var c = a(t);
        if (qa) {
          Fn(!0);
          try {
            a(t);
          } finally {
            Fn(!1);
          }
        }
      } else c = t;
      return r.memoizedState = r.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, r.queue = e, e = e.dispatch = Ey.bind(
        null,
        Ee,
        e
      ), [r.memoizedState, e];
    },
    useRef: function(e) {
      var t = Tt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = _c(e);
      var t = e.queue, a = Af.bind(null, Ee, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: hc,
    useDeferredValue: function(e, t) {
      var a = Tt();
      return vc(a, e, t);
    },
    useTransition: function() {
      var e = _c(!1);
      return e = wf.bind(
        null,
        Ee,
        e.queue,
        !0,
        !1
      ), Tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var r = Ee, c = Tt();
      if (je) {
        if (a === void 0)
          throw Error(l(407));
        a = a();
      } else {
        if (a = t(), Pe === null)
          throw Error(l(349));
        (Ae & 127) !== 0 || Wm(r, t, a);
      }
      c.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return c.queue = u, pf(ef.bind(null, r, u, e), [
        e
      ]), r.flags |= 2048, To(
        9,
        { destroy: void 0 },
        Jm.bind(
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
      var e = Tt(), t = Pe.identifierPrefix;
      if (je) {
        var a = bn, r = yn;
        a = (r & ~(1 << 32 - Ht(r) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Gr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = vy++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: bc,
    useFormState: uf,
    useActionState: uf,
    useOptimistic: function(e) {
      var t = Tt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Sc.bind(
        null,
        Ee,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: dc,
    useCacheRefresh: function() {
      return Tt().memoizedState = wy.bind(
        null,
        Ee
      );
    },
    useEffectEvent: function(e) {
      var t = Tt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((He & 2) !== 0)
          throw Error(l(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, kc = {
    readContext: bt,
    use: qr,
    useCallback: Sf,
    useContext: bt,
    useEffect: gc,
    useImperativeHandle: bf,
    useInsertionEffect: hf,
    useLayoutEffect: vf,
    useMemo: kf,
    useReducer: Vr,
    useRef: _f,
    useState: function() {
      return Vr(On);
    },
    useDebugValue: hc,
    useDeferredValue: function(e, t) {
      var a = it();
      return xf(
        a,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Vr(On)[0], t = it().memoizedState;
      return [
        typeof e == "boolean" ? e : Si(e),
        t
      ];
    },
    useSyncExternalStore: Qm,
    useId: zf,
    useHostTransitionStatus: bc,
    useFormState: df,
    useActionState: df,
    useOptimistic: function(e, t) {
      var a = it();
      return af(a, Ve, e, t);
    },
    useMemoCache: dc,
    useCacheRefresh: Nf
  };
  kc.useEffectEvent = gf;
  var jf = {
    readContext: bt,
    use: qr,
    useCallback: Sf,
    useContext: bt,
    useEffect: gc,
    useImperativeHandle: bf,
    useInsertionEffect: hf,
    useLayoutEffect: vf,
    useMemo: kf,
    useReducer: fc,
    useRef: _f,
    useState: function() {
      return fc(On);
    },
    useDebugValue: hc,
    useDeferredValue: function(e, t) {
      var a = it();
      return Ve === null ? vc(a, e, t) : xf(
        a,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = fc(On)[0], t = it().memoizedState;
      return [
        typeof e == "boolean" ? e : Si(e),
        t
      ];
    },
    useSyncExternalStore: Qm,
    useId: zf,
    useHostTransitionStatus: bc,
    useFormState: ff,
    useActionState: ff,
    useOptimistic: function(e, t) {
      var a = it();
      return Ve !== null ? af(a, Ve, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: dc,
    useCacheRefresh: Nf
  };
  jf.useEffectEvent = gf;
  function xc(e, t, a, r) {
    t = e.memoizedState, a = a(r, t), a = a == null ? t : y({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var wc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var r = $t(), c = oa(r);
      c.payload = t, a != null && (c.callback = a), t = ia(e, c, r), t !== null && (Lt(t, e, r), hi(t, e, r));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var r = $t(), c = oa(r);
      c.tag = 1, c.payload = t, a != null && (c.callback = a), t = ia(e, c, r), t !== null && (Lt(t, e, r), hi(t, e, r));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = $t(), r = oa(a);
      r.tag = 2, t != null && (r.callback = t), t = ia(e, r, a), t !== null && (Lt(t, e, a), hi(t, e, a));
    }
  };
  function Rf(e, t, a, r, c, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, h) : t.prototype && t.prototype.isPureReactComponent ? !ci(a, r) || !ci(c, u) : !0;
  }
  function Df(e, t, a, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, r), t.state !== e && wc.enqueueReplaceState(t, t.state, null);
  }
  function Va(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var r in t)
        r !== "ref" && (a[r] = t[r]);
    }
    if (e = e.defaultProps) {
      a === t && (a = y({}, a));
      for (var c in e)
        a[c] === void 0 && (a[c] = e[c]);
    }
    return a;
  }
  function Lf(e) {
    Tr(e);
  }
  function Uf(e) {
    console.error(e);
  }
  function Yf(e) {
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
  function Zf(e, t, a) {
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
  function Ec(e, t, a) {
    return a = oa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ir(e, t);
    }, a;
  }
  function Hf(e) {
    return e = oa(e), e.tag = 3, e;
  }
  function Bf(e, t, a, r) {
    var c = a.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var u = r.value;
      e.payload = function() {
        return c(u);
      }, e.callback = function() {
        Zf(t, a, r);
      };
    }
    var h = a.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      Zf(t, a, r), typeof c != "function" && (da === null ? da = /* @__PURE__ */ new Set([this]) : da.add(this));
      var b = r.stack;
      this.componentDidCatch(r.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function Ty(e, t, a, r, c) {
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
            return an === null ? ll() : a.alternate === null && tt === 0 && (tt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = c, r === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Fc(e, r, c)), !1;
          case 22:
            return a.flags |= 65536, r === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([r])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : a.add(r)), Fc(e, r, c)), !1;
        }
        throw Error(l(435, a.tag));
      }
      return Fc(e, r, c), ll(), !1;
    }
    if (je)
      return t = Kt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, r !== qs && (e = Error(l(422), { cause: r }), mi(Jt(e, a)))) : (r !== qs && (t = Error(l(423), {
        cause: r
      }), mi(
        Jt(t, a)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, r = Jt(r, a), c = Ec(
        e.stateNode,
        r,
        c
      ), tc(e, c), tt !== 4 && (tt = 2)), !1;
    var u = Error(l(520), { cause: r });
    if (u = Jt(u, a), Mi === null ? Mi = [u] : Mi.push(u), tt !== 4 && (tt = 2), t === null) return !0;
    r = Jt(r, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = c & -c, a.lanes |= e, e = Ec(a.stateNode, r, e), tc(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (da === null || !da.has(u))))
            return a.flags |= 65536, c &= -c, a.lanes |= c, c = Hf(c), Bf(
              c,
              e,
              a,
              r
            ), tc(a, c), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Tc = Error(l(461)), ct = !1;
  function St(e, t, a, r) {
    t.child = e === null ? qm(t, null, a, r) : Ka(
      t,
      e.child,
      a,
      r
    );
  }
  function Gf(e, t, a, r, c) {
    a = a.render;
    var u = t.ref;
    if ("ref" in r) {
      var h = {};
      for (var b in r)
        b !== "ref" && (h[b] = r[b]);
    } else h = r;
    return Za(t), r = lc(
      e,
      t,
      a,
      h,
      u,
      c
    ), b = sc(), e !== null && !ct ? (cc(e, t, c), jn(e, t, c)) : (je && b && Gs(t), t.flags |= 1, St(e, t, r, c), t.child);
  }
  function Kf(e, t, a, r, c) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !Zs(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, qf(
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
    if (u = e.child, !Rc(e, c)) {
      var h = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : ci, a(h, r) && e.ref === t.ref)
        return jn(e, t, c);
    }
    return t.flags |= 1, e = zn(u, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function qf(e, t, a, r, c) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (ci(u, r) && e.ref === t.ref)
        if (ct = !1, t.pendingProps = r = u, Rc(e, c))
          (e.flags & 131072) !== 0 && (ct = !0);
        else
          return t.lanes = e.lanes, jn(e, t, c);
    }
    return zc(
      e,
      t,
      a,
      r,
      c
    );
  }
  function Vf(e, t, a, r) {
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
        return Xf(
          e,
          t,
          u,
          a,
          r
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Rr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? $m(t, u) : ac(), Pm(t);
      else
        return r = t.lanes = 536870912, Xf(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          r
        );
    } else
      u !== null ? (Rr(t, u.cachePool), $m(t, u), la(), t.memoizedState = null) : (e !== null && Rr(t, null), ac(), la());
    return St(e, t, c, a), t.child;
  }
  function wi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Xf(e, t, a, r, c) {
    var u = Qs();
    return u = u === null ? null : { parent: lt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Rr(t, null), ac(), Pm(t), e !== null && vo(e, t, r, !0), t.childLanes = c, null;
  }
  function Fr(e, t) {
    return t = Wr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function $f(e, t, a) {
    return Ka(t, e.child, null, a), e = Fr(t, t.pendingProps), e.flags |= 2, qt(t), t.memoizedState = null, e;
  }
  function zy(e, t, a) {
    var r = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (je) {
        if (r.mode === "hidden")
          return e = Fr(t, r), t.lanes = 536870912, wi(null, e);
        if (ic(t), (e = Ie) ? (e = ip(
          e,
          nn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Jn !== null ? { id: yn, overflow: bn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Am(e), a.return = t, t.child = a, yt = t, Ie = null)) : e = null, e === null) throw ta(t);
        return t.lanes = 536870912, null;
      }
      return Fr(t, r);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var h = u.dehydrated;
      if (ic(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = $f(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(l(558));
      else if (ct || vo(e, t, a, !1), c = (a & e.childLanes) !== 0, ct || c) {
        if (r = Pe, r !== null && (h = Ld(r, a), h !== 0 && h !== u.retryLane))
          throw u.retryLane = h, Da(e, h), Lt(r, e, h), Tc;
        ll(), t = $f(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, Ie = on(h.nextSibling), yt = t, je = !0, ea = null, nn = !1, e !== null && Om(t, e), t = Fr(t, r), t.flags |= 4096;
      return t;
    }
    return e = zn(e.child, {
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
  function zc(e, t, a, r, c) {
    return Za(t), a = lc(
      e,
      t,
      a,
      r,
      void 0,
      c
    ), r = sc(), e !== null && !ct ? (cc(e, t, c), jn(e, t, c)) : (je && r && Gs(t), t.flags |= 1, St(e, t, a, c), t.child);
  }
  function Pf(e, t, a, r, c, u) {
    return Za(t), t.updateQueue = null, a = Fm(
      t,
      r,
      a,
      c
    ), Im(e), r = sc(), e !== null && !ct ? (cc(e, t, u), jn(e, t, u)) : (je && r && Gs(t), t.flags |= 1, St(e, t, a, u), t.child);
  }
  function If(e, t, a, r, c) {
    if (Za(t), t.stateNode === null) {
      var u = _o, h = a.contextType;
      typeof h == "object" && h !== null && (u = bt(h)), u = new a(r, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = wc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = r, u.state = t.memoizedState, u.refs = {}, Js(t), h = a.contextType, u.context = typeof h == "object" && h !== null ? bt(h) : _o, u.state = t.memoizedState, h = a.getDerivedStateFromProps, typeof h == "function" && (xc(
        t,
        a,
        h,
        r
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), h !== u.state && wc.enqueueReplaceState(u, u.state, null), yi(t, r, u, c), vi(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
    } else if (e === null) {
      u = t.stateNode;
      var b = t.memoizedProps, E = Va(a, b);
      u.props = E;
      var R = u.context, B = a.contextType;
      h = _o, typeof B == "object" && B !== null && (h = bt(B));
      var P = a.getDerivedStateFromProps;
      B = typeof P == "function" || typeof u.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, B || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (b || R !== h) && Df(
        t,
        u,
        r,
        h
      ), aa = !1;
      var U = t.memoizedState;
      u.state = U, yi(t, r, u, c), vi(), R = t.memoizedState, b || U !== R || aa ? (typeof P == "function" && (xc(
        t,
        a,
        P,
        r
      ), R = t.memoizedState), (E = aa || Rf(
        t,
        a,
        E,
        r,
        U,
        R,
        h
      )) ? (B || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = R), u.props = r, u.state = R, u.context = h, r = E) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, ec(e, t), h = t.memoizedProps, B = Va(a, h), u.props = B, P = t.pendingProps, U = u.context, R = a.contextType, E = _o, typeof R == "object" && R !== null && (E = bt(R)), b = a.getDerivedStateFromProps, (R = typeof b == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== P || U !== E) && Df(
        t,
        u,
        r,
        E
      ), aa = !1, U = t.memoizedState, u.state = U, yi(t, r, u, c), vi();
      var H = t.memoizedState;
      h !== P || U !== H || aa || e !== null && e.dependencies !== null && Or(e.dependencies) ? (typeof b == "function" && (xc(
        t,
        a,
        b,
        r
      ), H = t.memoizedState), (B = aa || Rf(
        t,
        a,
        B,
        r,
        U,
        H,
        E
      ) || e !== null && e.dependencies !== null && Or(e.dependencies)) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, H, E), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        r,
        H,
        E
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = H), u.props = r, u.state = H, u.context = E, r = B) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return u = r, Qr(e, t), r = (t.flags & 128) !== 0, u || r ? (u = t.stateNode, a = r && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && r ? (t.child = Ka(
      t,
      e.child,
      null,
      c
    ), t.child = Ka(
      t,
      null,
      a,
      c
    )) : St(e, t, a, c), t.memoizedState = u.state, e = t.child) : e = jn(
      e,
      t,
      c
    ), e;
  }
  function Ff(e, t, a, r) {
    return Ua(), t.flags |= 256, St(e, t, a, r), t.child;
  }
  var Nc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ac(e) {
    return { baseLanes: e, cachePool: Ym() };
  }
  function Cc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Xt), e;
  }
  function Qf(e, t, a) {
    var r = t.pendingProps, c = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (ot.current & 2) !== 0), h && (c = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (je) {
        if (c ? ra(t) : la(), (e = Ie) ? (e = ip(
          e,
          nn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Jn !== null ? { id: yn, overflow: bn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Am(e), a.return = t, t.child = a, yt = t, Ie = null)) : e = null, e === null) throw ta(t);
        return mu(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var b = r.children;
      return r = r.fallback, c ? (la(), c = t.mode, b = Wr(
        { mode: "hidden", children: b },
        c
      ), r = La(
        r,
        c,
        a,
        null
      ), b.return = t, r.return = t, b.sibling = r, t.child = b, r = t.child, r.memoizedState = Ac(a), r.childLanes = Cc(
        e,
        h,
        a
      ), t.memoizedState = Nc, wi(null, r)) : (ra(t), Mc(t, b));
    }
    var E = e.memoizedState;
    if (E !== null && (b = E.dehydrated, b !== null)) {
      if (u)
        t.flags & 256 ? (ra(t), t.flags &= -257, t = Oc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (la(), t.child = e.child, t.flags |= 128, t = null) : (la(), b = r.fallback, c = t.mode, r = Wr(
          { mode: "visible", children: r.children },
          c
        ), b = La(
          b,
          c,
          a,
          null
        ), b.flags |= 2, r.return = t, b.return = t, r.sibling = b, t.child = r, Ka(
          t,
          e.child,
          null,
          a
        ), r = t.child, r.memoizedState = Ac(a), r.childLanes = Cc(
          e,
          h,
          a
        ), t.memoizedState = Nc, t = wi(null, r));
      else if (ra(t), mu(b)) {
        if (h = b.nextSibling && b.nextSibling.dataset, h) var R = h.dgst;
        h = R, r = Error(l(419)), r.stack = "", r.digest = h, mi({ value: r, source: null, stack: null }), t = Oc(
          e,
          t,
          a
        );
      } else if (ct || vo(e, t, a, !1), h = (a & e.childLanes) !== 0, ct || h) {
        if (h = Pe, h !== null && (r = Ld(h, a), r !== 0 && r !== E.retryLane))
          throw E.retryLane = r, Da(e, r), Lt(h, e, r), Tc;
        du(b) || ll(), t = Oc(
          e,
          t,
          a
        );
      } else
        du(b) ? (t.flags |= 192, t.child = e.child, t = null) : (e = E.treeContext, Ie = on(
          b.nextSibling
        ), yt = t, je = !0, ea = null, nn = !1, e !== null && Om(t, e), t = Mc(
          t,
          r.children
        ), t.flags |= 4096);
      return t;
    }
    return c ? (la(), b = r.fallback, c = t.mode, E = e.child, R = E.sibling, r = zn(E, {
      mode: "hidden",
      children: r.children
    }), r.subtreeFlags = E.subtreeFlags & 65011712, R !== null ? b = zn(
      R,
      b
    ) : (b = La(
      b,
      c,
      a,
      null
    ), b.flags |= 2), b.return = t, r.return = t, r.sibling = b, t.child = r, wi(null, r), r = t.child, b = e.child.memoizedState, b === null ? b = Ac(a) : (c = b.cachePool, c !== null ? (E = lt._currentValue, c = c.parent !== E ? { parent: E, pool: E } : c) : c = Ym(), b = {
      baseLanes: b.baseLanes | a,
      cachePool: c
    }), r.memoizedState = b, r.childLanes = Cc(
      e,
      h,
      a
    ), t.memoizedState = Nc, wi(e.child, r)) : (ra(t), a = e.child, e = a.sibling, a = zn(a, {
      mode: "visible",
      children: r.children
    }), a.return = t, a.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Mc(e, t) {
    return t = Wr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Wr(e, t) {
    return e = Gt(22, e, null, t), e.lanes = 0, e;
  }
  function Oc(e, t, a) {
    return Ka(t, e.child, null, a), e = Mc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Wf(e, t, a) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), $s(e.return, t, a);
  }
  function jc(e, t, a, r, c, u) {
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
  function Jf(e, t, a) {
    var r = t.pendingProps, c = r.revealOrder, u = r.tail;
    r = r.children;
    var h = ot.current, b = (h & 2) !== 0;
    if (b ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, J(ot, h), St(e, t, r, a), r = je ? di : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Wf(e, a, t);
        else if (e.tag === 19)
          Wf(e, a, t);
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
          e = a.alternate, e !== null && Hr(e) === null && (c = a), a = a.sibling;
        a = c, a === null ? (c = t.child, t.child = null) : (c = a.sibling, a.sibling = null), jc(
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
          if (e = c.alternate, e !== null && Hr(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = a, a = c, c = e;
        }
        jc(
          t,
          !0,
          a,
          null,
          u,
          r
        );
        break;
      case "together":
        jc(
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
  function jn(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), ua |= t.lanes, (a & t.childLanes) === 0)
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
      for (e = t.child, a = zn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = zn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Rc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Or(e)));
  }
  function Ny(e, t, a) {
    switch (t.tag) {
      case 3:
        Me(t, t.stateNode.containerInfo), na(t, lt, e.memoizedState.cache), Ua();
        break;
      case 27:
      case 5:
        ft(t);
        break;
      case 4:
        Me(t, t.stateNode.containerInfo);
        break;
      case 10:
        na(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ic(t), null;
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null)
          return r.dehydrated !== null ? (ra(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Qf(e, t, a) : (ra(t), e = jn(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        ra(t);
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
            return Jf(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), J(ot, ot.current), r) break;
        return null;
      case 22:
        return t.lanes = 0, Vf(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        na(t, lt, e.memoizedState.cache);
    }
    return jn(e, t, a);
  }
  function e_(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ct = !0;
      else {
        if (!Rc(e, a) && (t.flags & 128) === 0)
          return ct = !1, Ny(
            e,
            t,
            a
          );
        ct = (e.flags & 131072) !== 0;
      }
    else
      ct = !1, je && (t.flags & 1048576) !== 0 && Mm(t, di, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var r = t.pendingProps;
          if (e = Ba(t.elementType), t.type = e, typeof e == "function")
            Zs(e) ? (r = Va(e, r), t.tag = 1, t = If(
              null,
              t,
              e,
              r,
              a
            )) : (t.tag = 0, t = zc(
              null,
              t,
              e,
              r,
              a
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === Y) {
                t.tag = 11, t = Gf(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              } else if (c === X) {
                t.tag = 14, t = Kf(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              }
            }
            throw t = $(e) || e, Error(l(306, t, ""));
          }
        }
        return t;
      case 0:
        return zc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return r = t.type, c = Va(
          r,
          t.pendingProps
        ), If(
          e,
          t,
          r,
          c,
          a
        );
      case 3:
        e: {
          if (Me(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          r = t.pendingProps;
          var u = t.memoizedState;
          c = u.element, ec(e, t), yi(t, r, null, a);
          var h = t.memoizedState;
          if (r = h.cache, na(t, lt, r), r !== u.cache && Ps(
            t,
            [lt],
            a,
            !0
          ), vi(), r = h.element, u.isDehydrated)
            if (u = {
              element: r,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Ff(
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
              ), mi(c), t = Ff(
                e,
                t,
                r,
                a
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ie = on(e.firstChild), yt = t, je = !0, ea = null, nn = !0, a = qm(
                t,
                null,
                r,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (Ua(), r === c) {
              t = jn(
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
        return Qr(e, t), e === null ? (a = dp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : je || (a = t.type, e = t.pendingProps, r = _l(
          ve.current
        ).createElement(a), r[vt] = t, r[Ct] = e, kt(r, a, e), gt(r), t.stateNode = r) : t.memoizedState = dp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ft(t), e === null && je && (r = t.stateNode = sp(
          t.type,
          t.pendingProps,
          ve.current
        ), yt = t, nn = !0, c = Ie, pa(t.type) ? (fu = c, Ie = on(r.firstChild)) : Ie = c), St(
          e,
          t,
          t.pendingProps.children,
          a
        ), Qr(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && je && ((c = r = Ie) && (r = ob(
          r,
          t.type,
          t.pendingProps,
          nn
        ), r !== null ? (t.stateNode = r, yt = t, Ie = on(r.firstChild), nn = !1, c = !0) : c = !1), c || ta(t)), ft(t), c = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, r = u.children, su(c, u) ? r = null : h !== null && su(c, h) && (t.flags |= 32), t.memoizedState !== null && (c = lc(
          e,
          t,
          yy,
          null,
          null,
          a
        ), Zi._currentValue = c), Qr(e, t), St(e, t, r, a), t.child;
      case 6:
        return e === null && je && ((e = a = Ie) && (a = ib(
          a,
          t.pendingProps,
          nn
        ), a !== null ? (t.stateNode = a, yt = t, Ie = null, e = !0) : e = !1), e || ta(t)), null;
      case 13:
        return Qf(e, t, a);
      case 4:
        return Me(
          t,
          t.stateNode.containerInfo
        ), r = t.pendingProps, e === null ? t.child = Ka(
          t,
          null,
          r,
          a
        ) : St(e, t, r, a), t.child;
      case 11:
        return Gf(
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
        return r = t.pendingProps, na(t, t.type, r.value), St(e, t, r.children, a), t.child;
      case 9:
        return c = t.type._context, r = t.pendingProps.children, Za(t), c = bt(c), r = r(c), t.flags |= 1, St(e, t, r, a), t.child;
      case 14:
        return Kf(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return qf(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Jf(e, t, a);
      case 31:
        return zy(e, t, a);
      case 22:
        return Vf(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Za(t), r = bt(lt), e === null ? (c = Qs(), c === null && (c = Pe, u = Is(), c.pooledCache = u, u.refCount++, u !== null && (c.pooledCacheLanes |= a), c = u), t.memoizedState = { parent: r, cache: c }, Js(t), na(t, lt, c)) : ((e.lanes & a) !== 0 && (ec(e, t), yi(t, null, null, a), vi()), c = e.memoizedState, u = t.memoizedState, c.parent !== r ? (c = { parent: r, cache: r }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), na(t, lt, r)) : (r = u.cache, na(t, lt, r), r !== c.cache && Ps(
          t,
          [lt],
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
  function Rn(e) {
    e.flags |= 4;
  }
  function Dc(e, t, a, r, c) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (z_()) e.flags |= 8192;
        else
          throw Ga = Lr, Ws;
    } else e.flags &= -16777217;
  }
  function t_(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !gp(t))
      if (z_()) e.flags |= 8192;
      else
        throw Ga = Lr, Ws;
  }
  function Jr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? jd() : 536870912, e.lanes |= t, Co |= t);
  }
  function Ei(e, t) {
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
  function Ay(e, t, a) {
    var r = t.pendingProps;
    switch (Ks(t), t.tag) {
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
        return a = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Cn(lt), Oe(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ho(t) ? Rn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Vs())), Fe(t), null;
      case 26:
        var c = t.type, u = t.memoizedState;
        return e === null ? (Rn(t), u !== null ? (Fe(t), t_(t, u)) : (Fe(t), Dc(
          t,
          c,
          null,
          r,
          a
        ))) : u ? u !== e.memoizedState ? (Rn(t), Fe(t), t_(t, u)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== r && Rn(t), Fe(t), Dc(
          t,
          c,
          e,
          r,
          a
        )), null;
      case 27:
        if (oe(t), a = ve.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Rn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(l(166));
            return Fe(t), null;
          }
          e = ne.current, ho(t) ? jm(t) : (e = sp(c, r, a), t.stateNode = e, Rn(t));
        }
        return Fe(t), null;
      case 5:
        if (oe(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Rn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(l(166));
            return Fe(t), null;
          }
          if (u = ne.current, ho(t))
            jm(t);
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
            u[vt] = t, u[Ct] = r;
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
            e: switch (kt(u, c, r), c) {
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
            r && Rn(t);
          }
        }
        return Fe(t), Dc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== r && Rn(t);
        else {
          if (typeof r != "string" && t.stateNode === null)
            throw Error(l(166));
          if (e = ve.current, ho(t)) {
            if (e = t.stateNode, a = t.memoizedProps, r = null, c = yt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  r = c.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === a || r !== null && r.suppressHydrationWarning === !0 || Q_(e.nodeValue, a)), e || ta(t, !0);
          } else
            e = _l(e).createTextNode(
              r
            ), e[vt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (r = ho(t), a !== null) {
            if (e === null) {
              if (!r) throw Error(l(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[vt] = t;
            } else
              Ua(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            a = Vs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (qt(t), t) : (qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(l(558));
        }
        return Fe(t), null;
      case 13:
        if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = ho(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[vt] = t;
            } else
              Ua(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), c = !1;
          } else
            c = Vs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (qt(t), t) : (qt(t), null);
        }
        return qt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = r !== null, e = e !== null && e.memoizedState !== null, a && (r = t.child, c = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (c = r.alternate.memoizedState.cachePool.pool), u = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (u = r.memoizedState.cachePool.pool), u !== c && (r.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Jr(t, t.updateQueue), Fe(t), null);
      case 4:
        return Oe(), e === null && au(t.stateNode.containerInfo), Fe(t), null;
      case 10:
        return Cn(t.type), Fe(t), null;
      case 19:
        if (L(ot), r = t.memoizedState, r === null) return Fe(t), null;
        if (c = (t.flags & 128) !== 0, u = r.rendering, u === null)
          if (c) Ei(r, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Hr(e), u !== null) {
                  for (t.flags |= 128, Ei(r, !1), e = u.updateQueue, t.updateQueue = e, Jr(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Nm(a, e), a = a.sibling;
                  return J(
                    ot,
                    ot.current & 1 | 2
                  ), je && Nn(t, r.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            r.tail !== null && Et() > ol && (t.flags |= 128, c = !0, Ei(r, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = Hr(u), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, Jr(t, e), Ei(r, !0), r.tail === null && r.tailMode === "hidden" && !u.alternate && !je)
                return Fe(t), null;
            } else
              2 * Et() - r.renderingStartTime > ol && a !== 536870912 && (t.flags |= 128, c = !0, Ei(r, !1), t.lanes = 4194304);
          r.isBackwards ? (u.sibling = t.child, t.child = u) : (e = r.last, e !== null ? e.sibling = u : t.child = u, r.last = u);
        }
        return r.tail !== null ? (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Et(), e.sibling = null, a = ot.current, J(
          ot,
          c ? a & 1 | 2 : a & 1
        ), je && Nn(t, r.treeForkCount), e) : (Fe(t), null);
      case 22:
      case 23:
        return qt(t), oc(), r = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== r && (t.flags |= 8192) : r && (t.flags |= 8192), r ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), a = t.updateQueue, a !== null && Jr(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== a && (t.flags |= 2048), e !== null && L(Ha), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Cn(lt), Fe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Cy(e, t) {
    switch (Ks(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Cn(lt), Oe(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return oe(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (qt(t), t.alternate === null)
            throw Error(l(340));
          Ua();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(l(340));
          Ua();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return L(ot), null;
      case 4:
        return Oe(), null;
      case 10:
        return Cn(t.type), null;
      case 22:
      case 23:
        return qt(t), oc(), e !== null && L(Ha), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Cn(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function n_(e, t) {
    switch (Ks(t), t.tag) {
      case 3:
        Cn(lt), Oe();
        break;
      case 26:
      case 27:
      case 5:
        oe(t);
        break;
      case 4:
        Oe();
        break;
      case 31:
        t.memoizedState !== null && qt(t);
        break;
      case 13:
        qt(t);
        break;
      case 19:
        L(ot);
        break;
      case 10:
        Cn(t.type);
        break;
      case 22:
      case 23:
        qt(t), oc(), e !== null && L(Ha);
        break;
      case 24:
        Cn(lt);
    }
  }
  function Ti(e, t) {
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
    } catch (b) {
      Ke(t, t.return, b);
    }
  }
  function sa(e, t, a) {
    try {
      var r = t.updateQueue, c = r !== null ? r.lastEffect : null;
      if (c !== null) {
        var u = c.next;
        r = u;
        do {
          if ((r.tag & e) === e) {
            var h = r.inst, b = h.destroy;
            if (b !== void 0) {
              h.destroy = void 0, c = t;
              var E = a, R = b;
              try {
                R();
              } catch (B) {
                Ke(
                  c,
                  E,
                  B
                );
              }
            }
          }
          r = r.next;
        } while (r !== u);
      }
    } catch (B) {
      Ke(t, t.return, B);
    }
  }
  function a_(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Xm(t, a);
      } catch (r) {
        Ke(e, e.return, r);
      }
    }
  }
  function o_(e, t, a) {
    a.props = Va(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (r) {
      Ke(e, t, r);
    }
  }
  function zi(e, t) {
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
  function Sn(e, t) {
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
  function i_(e) {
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
  function Lc(e, t, a) {
    try {
      var r = e.stateNode;
      Wy(r, e.type, a, t), r[Ct] = t;
    } catch (c) {
      Ke(e, e.return, c);
    }
  }
  function r_(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && pa(e.type) || e.tag === 4;
  }
  function Uc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || r_(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && pa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Yc(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = En));
    else if (r !== 4 && (r === 27 && pa(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Yc(e, t, a), e = e.sibling; e !== null; )
        Yc(e, t, a), e = e.sibling;
  }
  function el(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (r !== 4 && (r === 27 && pa(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (el(e, t, a), e = e.sibling; e !== null; )
        el(e, t, a), e = e.sibling;
  }
  function l_(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var r = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      kt(t, r, a), t[vt] = e, t[Ct] = a;
    } catch (u) {
      Ke(e, e.return, u);
    }
  }
  var Dn = !1, ut = !1, Zc = !1, s_ = typeof WeakSet == "function" ? WeakSet : Set, ht = null;
  function My(e, t) {
    if (e = e.containerInfo, ru = Sl, e = ym(e), Os(e)) {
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
            var h = 0, b = -1, E = -1, R = 0, B = 0, P = e, U = null;
            t: for (; ; ) {
              for (var H; P !== a || c !== 0 && P.nodeType !== 3 || (b = h + c), P !== u || r !== 0 && P.nodeType !== 3 || (E = h + r), P.nodeType === 3 && (h += P.nodeValue.length), (H = P.firstChild) !== null; )
                U = P, P = H;
              for (; ; ) {
                if (P === e) break t;
                if (U === a && ++R === c && (b = h), U === u && ++B === r && (E = h), (H = P.nextSibling) !== null) break;
                P = U, U = P.parentNode;
              }
              P = H;
            }
            a = b === -1 || E === -1 ? null : { start: b, end: E };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lu = { focusedElem: e, selectionRange: a }, Sl = !1, ht = t; ht !== null; )
      if (t = ht, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, ht = e;
      else
        for (; ht !== null; ) {
          switch (t = ht, u = t.alternate, e = t.flags, t.tag) {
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
                  var se = Va(
                    a.type,
                    c
                  );
                  e = r.getSnapshotBeforeUpdate(
                    se,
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
                  uu(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      uu(e);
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
            e.return = t.return, ht = e;
            break;
          }
          ht = t.return;
        }
  }
  function c_(e, t, a) {
    var r = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Un(e, a), r & 4 && Ti(5, a);
        break;
      case 1:
        if (Un(e, a), r & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ke(a, a.return, h);
            }
          else {
            var c = Va(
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
        r & 64 && a_(a), r & 512 && zi(a, a.return);
        break;
      case 3:
        if (Un(e, a), r & 64 && (e = a.updateQueue, e !== null)) {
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
            Xm(e, t);
          } catch (h) {
            Ke(a, a.return, h);
          }
        }
        break;
      case 27:
        t === null && r & 4 && l_(a);
      case 26:
      case 5:
        Un(e, a), t === null && r & 4 && i_(a), r & 512 && zi(a, a.return);
        break;
      case 12:
        Un(e, a);
        break;
      case 31:
        Un(e, a), r & 4 && m_(e, a);
        break;
      case 13:
        Un(e, a), r & 4 && f_(e, a), r & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Hy.bind(
          null,
          a
        ), rb(e, a))));
        break;
      case 22:
        if (r = a.memoizedState !== null || Dn, !r) {
          t = t !== null && t.memoizedState !== null || ut, c = Dn;
          var u = ut;
          Dn = r, (ut = t) && !u ? Yn(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Un(e, a), Dn = c, ut = u;
        }
        break;
      case 30:
        break;
      default:
        Un(e, a);
    }
  }
  function u_(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, u_(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ps(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Qe = null, Ot = !1;
  function Ln(e, t, a) {
    for (a = a.child; a !== null; )
      d_(e, t, a), a = a.sibling;
  }
  function d_(e, t, a) {
    if (_t && typeof _t.onCommitFiberUnmount == "function")
      try {
        _t.onCommitFiberUnmount(In, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        ut || Sn(a, t), Ln(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ut || Sn(a, t);
        var r = Qe, c = Ot;
        pa(a.type) && (Qe = a.stateNode, Ot = !1), Ln(
          e,
          t,
          a
        ), Li(a.stateNode), Qe = r, Ot = c;
        break;
      case 5:
        ut || Sn(a, t);
      case 6:
        if (r = Qe, c = Ot, Qe = null, Ln(
          e,
          t,
          a
        ), Qe = r, Ot = c, Qe !== null)
          if (Ot)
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
        Qe !== null && (Ot ? (e = Qe, ap(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Yo(e)) : ap(Qe, a.stateNode));
        break;
      case 4:
        r = Qe, c = Ot, Qe = a.stateNode.containerInfo, Ot = !0, Ln(
          e,
          t,
          a
        ), Qe = r, Ot = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        sa(2, a, t), ut || sa(4, a, t), Ln(
          e,
          t,
          a
        );
        break;
      case 1:
        ut || (Sn(a, t), r = a.stateNode, typeof r.componentWillUnmount == "function" && o_(
          a,
          t,
          r
        )), Ln(
          e,
          t,
          a
        );
        break;
      case 21:
        Ln(
          e,
          t,
          a
        );
        break;
      case 22:
        ut = (r = ut) || a.memoizedState !== null, Ln(
          e,
          t,
          a
        ), ut = r;
        break;
      default:
        Ln(
          e,
          t,
          a
        );
    }
  }
  function m_(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Yo(e);
      } catch (a) {
        Ke(t, t.return, a);
      }
    }
  }
  function f_(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Yo(e);
      } catch (a) {
        Ke(t, t.return, a);
      }
  }
  function Oy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new s_()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new s_()), t;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function tl(e, t) {
    var a = Oy(e);
    t.forEach(function(r) {
      if (!a.has(r)) {
        a.add(r);
        var c = By.bind(null, e, r);
        r.then(c, c);
      }
    });
  }
  function jt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var c = a[r], u = e, h = t, b = h;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (pa(b.type)) {
                Qe = b.stateNode, Ot = !1;
                break e;
              }
              break;
            case 5:
              Qe = b.stateNode, Ot = !1;
              break e;
            case 3:
            case 4:
              Qe = b.stateNode.containerInfo, Ot = !0;
              break e;
          }
          b = b.return;
        }
        if (Qe === null) throw Error(l(160));
        d_(u, h, c), Qe = null, Ot = !1, u = c.alternate, u !== null && (u.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        __(t, e), t = t.sibling;
  }
  var _n = null;
  function __(e, t) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        jt(t, e), Rt(e), r & 4 && (sa(3, e, e.return), Ti(3, e), sa(5, e, e.return));
        break;
      case 1:
        jt(t, e), Rt(e), r & 512 && (ut || a === null || Sn(a, a.return)), r & 64 && Dn && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? r : a.concat(r))));
        break;
      case 26:
        var c = _n;
        if (jt(t, e), Rt(e), r & 512 && (ut || a === null || Sn(a, a.return)), r & 4) {
          var u = a !== null ? a.memoizedState : null;
          if (r = e.memoizedState, a === null)
            if (r === null)
              if (e.stateNode === null) {
                e: {
                  r = e.type, a = e.memoizedProps, c = c.ownerDocument || c;
                  t: switch (r) {
                    case "title":
                      u = c.getElementsByTagName("title")[0], (!u || u[ei] || u[vt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = c.createElement(r), c.head.insertBefore(
                        u,
                        c.querySelector("head > title")
                      )), kt(u, r, a), u[vt] = e, gt(u), r = u;
                      break e;
                    case "link":
                      var h = _p(
                        "link",
                        "href",
                        c
                      ).get(r + (a.href || ""));
                      if (h) {
                        for (var b = 0; b < h.length; b++)
                          if (u = h[b], u.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && u.getAttribute("rel") === (a.rel == null ? null : a.rel) && u.getAttribute("title") === (a.title == null ? null : a.title) && u.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            h.splice(b, 1);
                            break t;
                          }
                      }
                      u = c.createElement(r), kt(u, r, a), c.head.appendChild(u);
                      break;
                    case "meta":
                      if (h = _p(
                        "meta",
                        "content",
                        c
                      ).get(r + (a.content || ""))) {
                        for (b = 0; b < h.length; b++)
                          if (u = h[b], u.getAttribute("content") === (a.content == null ? null : "" + a.content) && u.getAttribute("name") === (a.name == null ? null : a.name) && u.getAttribute("property") === (a.property == null ? null : a.property) && u.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && u.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            h.splice(b, 1);
                            break t;
                          }
                      }
                      u = c.createElement(r), kt(u, r, a), c.head.appendChild(u);
                      break;
                    default:
                      throw Error(l(468, r));
                  }
                  u[vt] = e, gt(u), r = u;
                }
                e.stateNode = r;
              } else
                pp(
                  c,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = fp(
                c,
                r,
                e.memoizedProps
              );
          else
            u !== r ? (u === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : u.count--, r === null ? pp(
              c,
              e.type,
              e.stateNode
            ) : fp(
              c,
              r,
              e.memoizedProps
            )) : r === null && e.stateNode !== null && Lc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        jt(t, e), Rt(e), r & 512 && (ut || a === null || Sn(a, a.return)), a !== null && r & 4 && Lc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (jt(t, e), Rt(e), r & 512 && (ut || a === null || Sn(a, a.return)), e.flags & 32) {
          c = e.stateNode;
          try {
            ro(c, "");
          } catch (se) {
            Ke(e, e.return, se);
          }
        }
        r & 4 && e.stateNode != null && (c = e.memoizedProps, Lc(
          e,
          c,
          a !== null ? a.memoizedProps : c
        )), r & 1024 && (Zc = !0);
        break;
      case 6:
        if (jt(t, e), Rt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(l(162));
          r = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = r;
          } catch (se) {
            Ke(e, e.return, se);
          }
        }
        break;
      case 3:
        if (hl = null, c = _n, _n = pl(t.containerInfo), jt(t, e), _n = c, Rt(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Yo(t.containerInfo);
          } catch (se) {
            Ke(e, e.return, se);
          }
        Zc && (Zc = !1, p_(e));
        break;
      case 4:
        r = _n, _n = pl(
          e.stateNode.containerInfo
        ), jt(t, e), Rt(e), _n = r;
        break;
      case 12:
        jt(t, e), Rt(e);
        break;
      case 31:
        jt(t, e), Rt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 13:
        jt(t, e), Rt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (al = Et()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 22:
        c = e.memoizedState !== null;
        var E = a !== null && a.memoizedState !== null, R = Dn, B = ut;
        if (Dn = R || c, ut = B || E, jt(t, e), ut = B, Dn = R, Rt(e), r & 8192)
          e: for (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, c && (a === null || E || Dn || ut || Xa(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                E = a = t;
                try {
                  if (u = E.stateNode, c)
                    h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                  else {
                    b = E.stateNode;
                    var P = E.memoizedProps.style, U = P != null && P.hasOwnProperty("display") ? P.display : null;
                    b.style.display = U == null || typeof U == "boolean" ? "" : ("" + U).trim();
                  }
                } catch (se) {
                  Ke(E, E.return, se);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                E = t;
                try {
                  E.stateNode.nodeValue = c ? "" : E.memoizedProps;
                } catch (se) {
                  Ke(E, E.return, se);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                E = t;
                try {
                  var H = E.stateNode;
                  c ? op(H, !0) : op(E.stateNode, !1);
                } catch (se) {
                  Ke(E, E.return, se);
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
        jt(t, e), Rt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, tl(e, r)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        jt(t, e), Rt(e);
    }
  }
  function Rt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, r = e.return; r !== null; ) {
          if (r_(r)) {
            a = r;
            break;
          }
          r = r.return;
        }
        if (a == null) throw Error(l(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, u = Uc(e);
            el(e, u, c);
            break;
          case 5:
            var h = a.stateNode;
            a.flags & 32 && (ro(h, ""), a.flags &= -33);
            var b = Uc(e);
            el(e, b, h);
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, R = Uc(e);
            Yc(
              e,
              R,
              E
            );
            break;
          default:
            throw Error(l(161));
        }
      } catch (B) {
        Ke(e, e.return, B);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function p_(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        p_(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Un(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        c_(e, t.alternate, t), t = t.sibling;
  }
  function Xa(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          sa(4, t, t.return), Xa(t);
          break;
        case 1:
          Sn(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && o_(
            t,
            t.return,
            a
          ), Xa(t);
          break;
        case 27:
          Li(t.stateNode);
        case 26:
        case 5:
          Sn(t, t.return), Xa(t);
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
  function Yn(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var r = t.alternate, c = e, u = t, h = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Yn(
            c,
            u,
            a
          ), Ti(4, u);
          break;
        case 1:
          if (Yn(
            c,
            u,
            a
          ), r = u, c = r.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (R) {
              Ke(r, r.return, R);
            }
          if (r = u, c = r.updateQueue, c !== null) {
            var b = r.stateNode;
            try {
              var E = c.shared.hiddenCallbacks;
              if (E !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < E.length; c++)
                  Vm(E[c], b);
            } catch (R) {
              Ke(r, r.return, R);
            }
          }
          a && h & 64 && a_(u), zi(u, u.return);
          break;
        case 27:
          l_(u);
        case 26:
        case 5:
          Yn(
            c,
            u,
            a
          ), a && r === null && h & 4 && i_(u), zi(u, u.return);
          break;
        case 12:
          Yn(
            c,
            u,
            a
          );
          break;
        case 31:
          Yn(
            c,
            u,
            a
          ), a && h & 4 && m_(c, u);
          break;
        case 13:
          Yn(
            c,
            u,
            a
          ), a && h & 4 && f_(c, u);
          break;
        case 22:
          u.memoizedState === null && Yn(
            c,
            u,
            a
          ), zi(u, u.return);
          break;
        case 30:
          break;
        default:
          Yn(
            c,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Hc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && fi(a));
  }
  function Bc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && fi(e));
  }
  function pn(e, t, a, r) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        g_(
          e,
          t,
          a,
          r
        ), t = t.sibling;
  }
  function g_(e, t, a, r) {
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        pn(
          e,
          t,
          a,
          r
        ), c & 2048 && Ti(9, t);
        break;
      case 1:
        pn(
          e,
          t,
          a,
          r
        );
        break;
      case 3:
        pn(
          e,
          t,
          a,
          r
        ), c & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && fi(e)));
        break;
      case 12:
        if (c & 2048) {
          pn(
            e,
            t,
            a,
            r
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, h = u.id, b = u.onPostCommit;
            typeof b == "function" && b(
              h,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (E) {
            Ke(t, t.return, E);
          }
        } else
          pn(
            e,
            t,
            a,
            r
          );
        break;
      case 31:
        pn(
          e,
          t,
          a,
          r
        );
        break;
      case 13:
        pn(
          e,
          t,
          a,
          r
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, h = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? pn(
          e,
          t,
          a,
          r
        ) : Ni(e, t) : u._visibility & 2 ? pn(
          e,
          t,
          a,
          r
        ) : (u._visibility |= 2, zo(
          e,
          t,
          a,
          r,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), c & 2048 && Hc(h, t);
        break;
      case 24:
        pn(
          e,
          t,
          a,
          r
        ), c & 2048 && Bc(t.alternate, t);
        break;
      default:
        pn(
          e,
          t,
          a,
          r
        );
    }
  }
  function zo(e, t, a, r, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, h = t, b = a, E = r, R = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          zo(
            u,
            h,
            b,
            E,
            c
          ), Ti(8, h);
          break;
        case 23:
          break;
        case 22:
          var B = h.stateNode;
          h.memoizedState !== null ? B._visibility & 2 ? zo(
            u,
            h,
            b,
            E,
            c
          ) : Ni(
            u,
            h
          ) : (B._visibility |= 2, zo(
            u,
            h,
            b,
            E,
            c
          )), c && R & 2048 && Hc(
            h.alternate,
            h
          );
          break;
        case 24:
          zo(
            u,
            h,
            b,
            E,
            c
          ), c && R & 2048 && Bc(h.alternate, h);
          break;
        default:
          zo(
            u,
            h,
            b,
            E,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Ni(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, r = t, c = r.flags;
        switch (r.tag) {
          case 22:
            Ni(a, r), c & 2048 && Hc(
              r.alternate,
              r
            );
            break;
          case 24:
            Ni(a, r), c & 2048 && Bc(r.alternate, r);
            break;
          default:
            Ni(a, r);
        }
        t = t.sibling;
      }
  }
  var Ai = 8192;
  function No(e, t, a) {
    if (e.subtreeFlags & Ai)
      for (e = e.child; e !== null; )
        h_(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function h_(e, t, a) {
    switch (e.tag) {
      case 26:
        No(
          e,
          t,
          a
        ), e.flags & Ai && e.memoizedState !== null && vb(
          a,
          _n,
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
        var r = _n;
        _n = pl(e.stateNode.containerInfo), No(
          e,
          t,
          a
        ), _n = r;
        break;
      case 22:
        e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ai, Ai = 16777216, No(
          e,
          t,
          a
        ), Ai = r) : No(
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
  function v_(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ci(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          ht = r, b_(
            r,
            e
          );
        }
      v_(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        y_(e), e = e.sibling;
  }
  function y_(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ci(e), e.flags & 2048 && sa(9, e, e.return);
        break;
      case 3:
        Ci(e);
        break;
      case 12:
        Ci(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, nl(e)) : Ci(e);
        break;
      default:
        Ci(e);
    }
  }
  function nl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          ht = r, b_(
            r,
            e
          );
        }
      v_(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          sa(8, t, t.return), nl(t);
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
  function b_(e, t) {
    for (; ht !== null; ) {
      var a = ht;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          sa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var r = a.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          fi(a.memoizedState.cache);
      }
      if (r = a.child, r !== null) r.return = a, ht = r;
      else
        e: for (a = e; ht !== null; ) {
          r = ht;
          var c = r.sibling, u = r.return;
          if (u_(r), r === a) {
            ht = null;
            break e;
          }
          if (c !== null) {
            c.return = u, ht = c;
            break e;
          }
          ht = u;
        }
    }
  }
  var jy = {
    getCacheForType: function(e) {
      var t = bt(lt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return bt(lt).controller.signal;
    }
  }, Ry = typeof WeakMap == "function" ? WeakMap : Map, He = 0, Pe = null, ze = null, Ae = 0, Ge = 0, Vt = null, ca = !1, Ao = !1, Gc = !1, Zn = 0, tt = 0, ua = 0, $a = 0, Kc = 0, Xt = 0, Co = 0, Mi = null, Dt = null, qc = !1, al = 0, S_ = 0, ol = 1 / 0, il = null, da = null, pt = 0, ma = null, Mo = null, Hn = 0, Vc = 0, Xc = null, k_ = null, Oi = 0, $c = null;
  function $t() {
    return (He & 2) !== 0 && Ae !== 0 ? Ae & -Ae : w.T !== null ? Jc() : Ud();
  }
  function x_() {
    if (Xt === 0)
      if ((Ae & 536870912) === 0 || je) {
        var e = fr;
        fr <<= 1, (fr & 3932160) === 0 && (fr = 262144), Xt = e;
      } else Xt = 536870912;
    return e = Kt.current, e !== null && (e.flags |= 32), Xt;
  }
  function Lt(e, t, a) {
    (e === Pe && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null) && (Oo(e, 0), fa(
      e,
      Ae,
      Xt,
      !1
    )), Jo(e, a), ((He & 2) === 0 || e !== Pe) && (e === Pe && ((He & 2) === 0 && ($a |= a), tt === 4 && fa(
      e,
      Ae,
      Xt,
      !1
    )), kn(e));
  }
  function w_(e, t, a) {
    if ((He & 6) !== 0) throw Error(l(327));
    var r = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Wo(e, t), c = r ? Uy(e, t) : Ic(e, t, !0), u = r;
    do {
      if (c === 0) {
        Ao && !r && fa(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !Dy(a)) {
          c = Ic(e, t, !1), u = !1;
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
              var b = e;
              c = Mi;
              var E = b.current.memoizedState.isDehydrated;
              if (E && (Oo(b, h).flags |= 256), h = Ic(
                b,
                h,
                !1
              ), h !== 2) {
                if (Gc && !E) {
                  b.errorRecoveryDisabledLanes |= u, $a |= u, c = 4;
                  break e;
                }
                u = Dt, Dt = c, u !== null && (Dt === null ? Dt = u : Dt.push.apply(
                  Dt,
                  u
                ));
              }
              c = h;
            }
            if (u = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Oo(e, 0), fa(e, t, 0, !0);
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
              fa(
                r,
                t,
                Xt,
                !ca
              );
              break e;
            case 2:
              Dt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((t & 62914560) === t && (c = al + 300 - Et(), 10 < c)) {
            if (fa(
              r,
              t,
              Xt,
              !ca
            ), pr(r, 0, !0) !== 0) break e;
            Hn = t, r.timeoutHandle = tp(
              E_.bind(
                null,
                r,
                a,
                Dt,
                il,
                qc,
                t,
                Xt,
                $a,
                Co,
                ca,
                u,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          E_(
            r,
            a,
            Dt,
            il,
            qc,
            t,
            Xt,
            $a,
            Co,
            ca,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    kn(e);
  }
  function E_(e, t, a, r, c, u, h, b, E, R, B, P, U, H) {
    if (e.timeoutHandle = -1, P = t.subtreeFlags, P & 8192 || (P & 16785408) === 16785408) {
      P = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: En
      }, h_(
        t,
        u,
        P
      );
      var se = (u & 62914560) === u ? al - Et() : (u & 4194048) === u ? S_ - Et() : 0;
      if (se = yb(
        P,
        se
      ), se !== null) {
        Hn = u, e.cancelPendingCommit = se(
          j_.bind(
            null,
            e,
            t,
            u,
            a,
            r,
            c,
            h,
            b,
            E,
            B,
            P,
            null,
            U,
            H
          )
        ), fa(e, u, h, !R);
        return;
      }
    }
    j_(
      e,
      t,
      u,
      a,
      r,
      c,
      h,
      b,
      E
    );
  }
  function Dy(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var r = 0; r < a.length; r++) {
          var c = a[r], u = c.getSnapshot;
          c = c.value;
          try {
            if (!Bt(u(), c)) return !1;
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
  function fa(e, t, a, r) {
    t &= ~Kc, t &= ~$a, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var u = 31 - Ht(c), h = 1 << u;
      r[u] = -1, c &= ~h;
    }
    a !== 0 && Rd(e, a, t);
  }
  function rl() {
    return (He & 6) === 0 ? (ji(0), !1) : !0;
  }
  function Pc() {
    if (ze !== null) {
      if (Ge === 0)
        var e = ze.return;
      else
        e = ze, An = Ya = null, uc(e), ko = null, pi = 0, e = ze;
      for (; e !== null; )
        n_(e.alternate, e), e = e.return;
      ze = null;
    }
  }
  function Oo(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, tb(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), Hn = 0, Pc(), Pe = e, ze = a = zn(e.current, null), Ae = t, Ge = 0, Vt = null, ca = !1, Ao = Wo(e, t), Gc = !1, Co = Xt = Kc = $a = ua = tt = 0, Dt = Mi = null, qc = !1, (t & 8) !== 0 && (t |= t & 32);
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r; ) {
        var c = 31 - Ht(r), u = 1 << c;
        t |= e[c], r &= ~u;
      }
    return Zn = t, zr(), a;
  }
  function T_(e, t) {
    Ee = null, w.H = xi, t === So || t === Dr ? (t = Bm(), Ge = 3) : t === Ws ? (t = Bm(), Ge = 4) : Ge = t === Tc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Vt = t, ze === null && (tt = 1, Ir(
      e,
      Jt(t, e.current)
    ));
  }
  function z_() {
    var e = Kt.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? an === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === an : !1;
  }
  function N_() {
    var e = w.H;
    return w.H = xi, e === null ? xi : e;
  }
  function A_() {
    var e = w.A;
    return w.A = jy, e;
  }
  function ll() {
    tt = 4, ca || (Ae & 4194048) !== Ae && Kt.current !== null || (Ao = !0), (ua & 134217727) === 0 && ($a & 134217727) === 0 || Pe === null || fa(
      Pe,
      Ae,
      Xt,
      !1
    );
  }
  function Ic(e, t, a) {
    var r = He;
    He |= 2;
    var c = N_(), u = A_();
    (Pe !== e || Ae !== t) && (il = null, Oo(e, t)), t = !1;
    var h = tt;
    e: do
      try {
        if (Ge !== 0 && ze !== null) {
          var b = ze, E = Vt;
          switch (Ge) {
            case 8:
              Pc(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Kt.current === null && (t = !0);
              var R = Ge;
              if (Ge = 0, Vt = null, jo(e, b, E, R), a && Ao) {
                h = 0;
                break e;
              }
              break;
            default:
              R = Ge, Ge = 0, Vt = null, jo(e, b, E, R);
          }
        }
        Ly(), h = tt;
        break;
      } catch (B) {
        T_(e, B);
      }
    while (!0);
    return t && e.shellSuspendCounter++, An = Ya = null, He = r, w.H = c, w.A = u, ze === null && (Pe = null, Ae = 0, zr()), h;
  }
  function Ly() {
    for (; ze !== null; ) C_(ze);
  }
  function Uy(e, t) {
    var a = He;
    He |= 2;
    var r = N_(), c = A_();
    Pe !== e || Ae !== t ? (il = null, ol = Et() + 500, Oo(e, t)) : Ao = Wo(
      e,
      t
    );
    e: do
      try {
        if (Ge !== 0 && ze !== null) {
          t = ze;
          var u = Vt;
          t: switch (Ge) {
            case 1:
              Ge = 0, Vt = null, jo(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Zm(u)) {
                Ge = 0, Vt = null, M_(t);
                break;
              }
              t = function() {
                Ge !== 2 && Ge !== 9 || Pe !== e || (Ge = 7), kn(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ge = 7;
              break e;
            case 4:
              Ge = 5;
              break e;
            case 7:
              Zm(u) ? (Ge = 0, Vt = null, M_(t)) : (Ge = 0, Vt = null, jo(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (ze.tag) {
                case 26:
                  h = ze.memoizedState;
                case 5:
                case 27:
                  var b = ze;
                  if (h ? gp(h) : b.stateNode.complete) {
                    Ge = 0, Vt = null;
                    var E = b.sibling;
                    if (E !== null) ze = E;
                    else {
                      var R = b.return;
                      R !== null ? (ze = R, sl(R)) : ze = null;
                    }
                    break t;
                  }
              }
              Ge = 0, Vt = null, jo(e, t, u, 5);
              break;
            case 6:
              Ge = 0, Vt = null, jo(e, t, u, 6);
              break;
            case 8:
              Pc(), tt = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        Yy();
        break;
      } catch (B) {
        T_(e, B);
      }
    while (!0);
    return An = Ya = null, w.H = r, w.A = c, He = a, ze !== null ? 0 : (Pe = null, Ae = 0, zr(), tt);
  }
  function Yy() {
    for (; ze !== null && !ss(); )
      C_(ze);
  }
  function C_(e) {
    var t = e_(e.alternate, e, Zn);
    e.memoizedProps = e.pendingProps, t === null ? sl(e) : ze = t;
  }
  function M_(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Pf(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = Pf(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        uc(t);
      default:
        n_(a, t), t = ze = Nm(t, Zn), t = e_(a, t, Zn);
    }
    e.memoizedProps = e.pendingProps, t === null ? sl(e) : ze = t;
  }
  function jo(e, t, a, r) {
    An = Ya = null, uc(t), ko = null, pi = 0;
    var c = t.return;
    try {
      if (Ty(
        e,
        c,
        t,
        a,
        Ae
      )) {
        tt = 1, Ir(
          e,
          Jt(a, e.current)
        ), ze = null;
        return;
      }
    } catch (u) {
      if (c !== null) throw ze = c, u;
      tt = 1, Ir(
        e,
        Jt(a, e.current)
      ), ze = null;
      return;
    }
    t.flags & 32768 ? (je || r === 1 ? e = !0 : Ao || (Ae & 536870912) !== 0 ? e = !1 : (ca = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Kt.current, r !== null && r.tag === 13 && (r.flags |= 16384))), O_(t, e)) : sl(t);
  }
  function sl(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        O_(
          t,
          ca
        );
        return;
      }
      e = t.return;
      var a = Ay(
        t.alternate,
        t,
        Zn
      );
      if (a !== null) {
        ze = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        ze = t;
        return;
      }
      ze = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function O_(e, t) {
    do {
      var a = Cy(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, ze = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        ze = e;
        return;
      }
      ze = e = a;
    } while (e !== null);
    tt = 6, ze = null;
  }
  function j_(e, t, a, r, c, u, h, b, E) {
    e.cancelPendingCommit = null;
    do
      cl();
    while (pt !== 0);
    if ((He & 6) !== 0) throw Error(l(327));
    if (t !== null) {
      if (t === e.current) throw Error(l(177));
      if (u = t.lanes | t.childLanes, u |= Us, hv(
        e,
        a,
        u,
        h,
        b,
        E
      ), e === Pe && (ze = Pe = null, Ae = 0), Mo = t, ma = e, Hn = a, Vc = u, Xc = c, k_ = r, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Gy(Ja, function() {
        return Y_(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || r) {
        r = w.T, w.T = null, c = Q.p, Q.p = 2, h = He, He |= 4;
        try {
          My(e, t, a);
        } finally {
          He = h, Q.p = c, w.T = r;
        }
      }
      pt = 1, R_(), D_(), L_();
    }
  }
  function R_() {
    if (pt === 1) {
      pt = 0;
      var e = ma, t = Mo, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = w.T, w.T = null;
        var r = Q.p;
        Q.p = 2;
        var c = He;
        He |= 4;
        try {
          __(t, e);
          var u = lu, h = ym(e.containerInfo), b = u.focusedElem, E = u.selectionRange;
          if (h !== b && b && b.ownerDocument && vm(
            b.ownerDocument.documentElement,
            b
          )) {
            if (E !== null && Os(b)) {
              var R = E.start, B = E.end;
              if (B === void 0 && (B = R), "selectionStart" in b)
                b.selectionStart = R, b.selectionEnd = Math.min(
                  B,
                  b.value.length
                );
              else {
                var P = b.ownerDocument || document, U = P && P.defaultView || window;
                if (U.getSelection) {
                  var H = U.getSelection(), se = b.textContent.length, ke = Math.min(E.start, se), $e = E.end === void 0 ? ke : Math.min(E.end, se);
                  !H.extend && ke > $e && (h = $e, $e = ke, ke = h);
                  var C = hm(
                    b,
                    ke
                  ), z = hm(
                    b,
                    $e
                  );
                  if (C && z && (H.rangeCount !== 1 || H.anchorNode !== C.node || H.anchorOffset !== C.offset || H.focusNode !== z.node || H.focusOffset !== z.offset)) {
                    var O = P.createRange();
                    O.setStart(C.node, C.offset), H.removeAllRanges(), ke > $e ? (H.addRange(O), H.extend(z.node, z.offset)) : (O.setEnd(z.node, z.offset), H.addRange(O));
                  }
                }
              }
            }
            for (P = [], H = b; H = H.parentNode; )
              H.nodeType === 1 && P.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < P.length; b++) {
              var q = P[b];
              q.element.scrollLeft = q.left, q.element.scrollTop = q.top;
            }
          }
          Sl = !!ru, lu = ru = null;
        } finally {
          He = c, Q.p = r, w.T = a;
        }
      }
      e.current = t, pt = 2;
    }
  }
  function D_() {
    if (pt === 2) {
      pt = 0;
      var e = ma, t = Mo, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = w.T, w.T = null;
        var r = Q.p;
        Q.p = 2;
        var c = He;
        He |= 4;
        try {
          c_(e, t.alternate, t);
        } finally {
          He = c, Q.p = r, w.T = a;
        }
      }
      pt = 3;
    }
  }
  function L_() {
    if (pt === 4 || pt === 3) {
      pt = 0, cs();
      var e = ma, t = Mo, a = Hn, r = k_;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? pt = 5 : (pt = 0, Mo = ma = null, U_(e, e.pendingLanes));
      var c = e.pendingLanes;
      if (c === 0 && (da = null), fs(a), t = t.stateNode, _t && typeof _t.onCommitFiberRoot == "function")
        try {
          _t.onCommitFiberRoot(
            In,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        t = w.T, c = Q.p, Q.p = 2, w.T = null;
        try {
          for (var u = e.onRecoverableError, h = 0; h < r.length; h++) {
            var b = r[h];
            u(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          w.T = t, Q.p = c;
        }
      }
      (Hn & 3) !== 0 && cl(), kn(e), c = e.pendingLanes, (a & 261930) !== 0 && (c & 42) !== 0 ? e === $c ? Oi++ : (Oi = 0, $c = e) : Oi = 0, ji(0);
    }
  }
  function U_(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, fi(t)));
  }
  function cl() {
    return R_(), D_(), L_(), Y_();
  }
  function Y_() {
    if (pt !== 5) return !1;
    var e = ma, t = Vc;
    Vc = 0;
    var a = fs(Hn), r = w.T, c = Q.p;
    try {
      Q.p = 32 > a ? 32 : a, w.T = null, a = Xc, Xc = null;
      var u = ma, h = Hn;
      if (pt = 0, Mo = ma = null, Hn = 0, (He & 6) !== 0) throw Error(l(331));
      var b = He;
      if (He |= 4, y_(u.current), g_(
        u,
        u.current,
        h,
        a
      ), He = b, ji(0, !1), _t && typeof _t.onPostCommitFiberRoot == "function")
        try {
          _t.onPostCommitFiberRoot(In, u);
        } catch {
        }
      return !0;
    } finally {
      Q.p = c, w.T = r, U_(e, t);
    }
  }
  function Z_(e, t, a) {
    t = Jt(a, t), t = Ec(e.stateNode, t, 2), e = ia(e, t, 2), e !== null && (Jo(e, 2), kn(e));
  }
  function Ke(e, t, a) {
    if (e.tag === 3)
      Z_(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Z_(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (da === null || !da.has(r))) {
            e = Jt(a, e), a = Hf(2), r = ia(t, a, 2), r !== null && (Bf(
              a,
              r,
              t,
              e
            ), Jo(r, 2), kn(r));
            break;
          }
        }
        t = t.return;
      }
  }
  function Fc(e, t, a) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Ry();
      var c = /* @__PURE__ */ new Set();
      r.set(t, c);
    } else
      c = r.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), r.set(t, c));
    c.has(a) || (Gc = !0, c.add(a), e = Zy.bind(null, e, t, a), t.then(e, e));
  }
  function Zy(e, t, a) {
    var r = e.pingCache;
    r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Pe === e && (Ae & a) === a && (tt === 4 || tt === 3 && (Ae & 62914560) === Ae && 300 > Et() - al ? (He & 2) === 0 && Oo(e, 0) : Kc |= a, Co === Ae && (Co = 0)), kn(e);
  }
  function H_(e, t) {
    t === 0 && (t = jd()), e = Da(e, t), e !== null && (Jo(e, t), kn(e));
  }
  function Hy(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), H_(e, a);
  }
  function By(e, t) {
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
    r !== null && r.delete(t), H_(e, a);
  }
  function Gy(e, t) {
    return Io(e, t);
  }
  var ul = null, Ro = null, Qc = !1, dl = !1, Wc = !1, _a = 0;
  function kn(e) {
    e !== Ro && e.next === null && (Ro === null ? ul = Ro = e : Ro = Ro.next = e), dl = !0, Qc || (Qc = !0, qy());
  }
  function ji(e, t) {
    if (!Wc && dl) {
      Wc = !0;
      do
        for (var a = !1, r = ul; r !== null; ) {
          if (e !== 0) {
            var c = r.pendingLanes;
            if (c === 0) var u = 0;
            else {
              var h = r.suspendedLanes, b = r.pingedLanes;
              u = (1 << 31 - Ht(42 | e) + 1) - 1, u &= c & ~(h & ~b), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, q_(r, u));
          } else
            u = Ae, u = pr(
              r,
              r === Pe ? u : 0,
              r.cancelPendingCommit !== null || r.timeoutHandle !== -1
            ), (u & 3) === 0 || Wo(r, u) || (a = !0, q_(r, u));
          r = r.next;
        }
      while (a);
      Wc = !1;
    }
  }
  function Ky() {
    B_();
  }
  function B_() {
    dl = Qc = !1;
    var e = 0;
    _a !== 0 && eb() && (e = _a);
    for (var t = Et(), a = null, r = ul; r !== null; ) {
      var c = r.next, u = G_(r, t);
      u === 0 ? (r.next = null, a === null ? ul = c : a.next = c, c === null && (Ro = a)) : (a = r, (e !== 0 || (u & 3) !== 0) && (dl = !0)), r = c;
    }
    pt !== 0 && pt !== 5 || ji(e), _a !== 0 && (_a = 0);
  }
  function G_(e, t) {
    for (var a = e.suspendedLanes, r = e.pingedLanes, c = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var h = 31 - Ht(u), b = 1 << h, E = c[h];
      E === -1 ? ((b & a) === 0 || (b & r) !== 0) && (c[h] = gv(b, t)) : E <= t && (e.expiredLanes |= b), u &= ~b;
    }
    if (t = Pe, a = Ae, a = pr(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r = e.callbackNode, a === 0 || e === t && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null)
      return r !== null && r !== null && Fo(r), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Wo(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (r !== null && Fo(r), fs(a)) {
        case 2:
        case 8:
          a = Qo;
          break;
        case 32:
          a = Ja;
          break;
        case 268435456:
          a = Yt;
          break;
        default:
          a = Ja;
      }
      return r = K_.bind(null, e), a = Io(a, r), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return r !== null && r !== null && Fo(r), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function K_(e, t) {
    if (pt !== 0 && pt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (cl() && e.callbackNode !== a)
      return null;
    var r = Ae;
    return r = pr(
      e,
      e === Pe ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r === 0 ? null : (w_(e, r, t), G_(e, Et()), e.callbackNode != null && e.callbackNode === a ? K_.bind(null, e) : null);
  }
  function q_(e, t) {
    if (cl()) return null;
    w_(e, t, !0);
  }
  function qy() {
    nb(function() {
      (He & 6) !== 0 ? Io(
        ur,
        Ky
      ) : B_();
    });
  }
  function Jc() {
    if (_a === 0) {
      var e = yo;
      e === 0 && (e = mr, mr <<= 1, (mr & 261888) === 0 && (mr = 256)), _a = e;
    }
    return _a;
  }
  function V_(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : yr("" + e);
  }
  function X_(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Vy(e, t, a, r, c) {
    if (t === "submit" && a && a.stateNode === c) {
      var u = V_(
        (c[Ct] || null).action
      ), h = r.submitter;
      h && (t = (t = h[Ct] || null) ? V_(t.formAction) : h.getAttribute("formAction"), t !== null && (u = t, h = null));
      var b = new xr(
        "action",
        "action",
        null,
        r,
        c
      );
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (r.defaultPrevented) {
                if (_a !== 0) {
                  var E = h ? X_(c, h) : new FormData(c);
                  yc(
                    a,
                    {
                      pending: !0,
                      data: E,
                      method: c.method,
                      action: u
                    },
                    null,
                    E
                  );
                }
              } else
                typeof u == "function" && (b.preventDefault(), E = h ? X_(c, h) : new FormData(c), yc(
                  a,
                  {
                    pending: !0,
                    data: E,
                    method: c.method,
                    action: u
                  },
                  u,
                  E
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var eu = 0; eu < Ls.length; eu++) {
    var tu = Ls[eu], Xy = tu.toLowerCase(), $y = tu[0].toUpperCase() + tu.slice(1);
    fn(
      Xy,
      "on" + $y
    );
  }
  fn(km, "onAnimationEnd"), fn(xm, "onAnimationIteration"), fn(wm, "onAnimationStart"), fn("dblclick", "onDoubleClick"), fn("focusin", "onFocus"), fn("focusout", "onBlur"), fn(cy, "onTransitionRun"), fn(uy, "onTransitionStart"), fn(dy, "onTransitionCancel"), fn(Em, "onTransitionEnd"), oo("onMouseEnter", ["mouseout", "mouseover"]), oo("onMouseLeave", ["mouseout", "mouseover"]), oo("onPointerEnter", ["pointerout", "pointerover"]), oo("onPointerLeave", ["pointerout", "pointerover"]), Ma(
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
  var Ri = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Py = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ri)
  );
  function $_(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var r = e[a], c = r.event;
      r = r.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = r.length - 1; 0 <= h; h--) {
            var b = r[h], E = b.instance, R = b.currentTarget;
            if (b = b.listener, E !== u && c.isPropagationStopped())
              break e;
            u = b, c.currentTarget = R;
            try {
              u(c);
            } catch (B) {
              Tr(B);
            }
            c.currentTarget = null, u = E;
          }
        else
          for (h = 0; h < r.length; h++) {
            if (b = r[h], E = b.instance, R = b.currentTarget, b = b.listener, E !== u && c.isPropagationStopped())
              break e;
            u = b, c.currentTarget = R;
            try {
              u(c);
            } catch (B) {
              Tr(B);
            }
            c.currentTarget = null, u = E;
          }
      }
    }
  }
  function Ne(e, t) {
    var a = t[_s];
    a === void 0 && (a = t[_s] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    a.has(r) || (P_(t, e, 2, !1), a.add(r));
  }
  function nu(e, t, a) {
    var r = 0;
    t && (r |= 4), P_(
      a,
      e,
      r,
      t
    );
  }
  var ml = "_reactListening" + Math.random().toString(36).slice(2);
  function au(e) {
    if (!e[ml]) {
      e[ml] = !0, Hd.forEach(function(a) {
        a !== "selectionchange" && (Py.has(a) || nu(a, !1, e), nu(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ml] || (t[ml] = !0, nu("selectionchange", !1, t));
    }
  }
  function P_(e, t, a, r) {
    switch (xp(t)) {
      case 2:
        var c = kb;
        break;
      case 8:
        c = xb;
        break;
      default:
        c = vu;
    }
    a = c.bind(
      null,
      t,
      a,
      e
    ), c = void 0, !xs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), r ? c !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, a, !0) : c !== void 0 ? e.addEventListener(t, a, {
      passive: c
    }) : e.addEventListener(t, a, !1);
  }
  function ou(e, t, a, r, c) {
    var u = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (; ; ) {
        if (r === null) return;
        var h = r.tag;
        if (h === 3 || h === 4) {
          var b = r.stateNode.containerInfo;
          if (b === c) break;
          if (h === 4)
            for (h = r.return; h !== null; ) {
              var E = h.tag;
              if ((E === 3 || E === 4) && h.stateNode.containerInfo === c)
                return;
              h = h.return;
            }
          for (; b !== null; ) {
            if (h = to(b), h === null) return;
            if (E = h.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              r = u = h;
              continue e;
            }
            b = b.parentNode;
          }
        }
        r = r.return;
      }
    Wd(function() {
      var R = u, B = Ss(a), P = [];
      e: {
        var U = Tm.get(e);
        if (U !== void 0) {
          var H = xr, se = e;
          switch (e) {
            case "keypress":
              if (Sr(a) === 0) break e;
            case "keydown":
            case "keyup":
              H = Bv;
              break;
            case "focusin":
              se = "focus", H = zs;
              break;
            case "focusout":
              se = "blur", H = zs;
              break;
            case "beforeblur":
            case "afterblur":
              H = zs;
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
              H = tm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = Av;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = qv;
              break;
            case km:
            case xm:
            case wm:
              H = Ov;
              break;
            case Em:
              H = Xv;
              break;
            case "scroll":
            case "scrollend":
              H = zv;
              break;
            case "wheel":
              H = Pv;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = Rv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = am;
              break;
            case "toggle":
            case "beforetoggle":
              H = Fv;
          }
          var ke = (t & 4) !== 0, $e = !ke && (e === "scroll" || e === "scrollend"), C = ke ? U !== null ? U + "Capture" : null : U;
          ke = [];
          for (var z = R, O; z !== null; ) {
            var q = z;
            if (O = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || O === null || C === null || (q = ni(z, C), q != null && ke.push(
              Di(z, q, O)
            )), $e) break;
            z = z.return;
          }
          0 < ke.length && (U = new H(
            U,
            se,
            null,
            a,
            B
          ), P.push({ event: U, listeners: ke }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (U = e === "mouseover" || e === "pointerover", H = e === "mouseout" || e === "pointerout", U && a !== bs && (se = a.relatedTarget || a.fromElement) && (to(se) || se[eo]))
            break e;
          if ((H || U) && (U = B.window === B ? B : (U = B.ownerDocument) ? U.defaultView || U.parentWindow : window, H ? (se = a.relatedTarget || a.toElement, H = R, se = se ? to(se) : null, se !== null && ($e = d(se), ke = se.tag, se !== $e || ke !== 5 && ke !== 27 && ke !== 6) && (se = null)) : (H = null, se = R), H !== se)) {
            if (ke = tm, q = "onMouseLeave", C = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (ke = am, q = "onPointerLeave", C = "onPointerEnter", z = "pointer"), $e = H == null ? U : ti(H), O = se == null ? U : ti(se), U = new ke(
              q,
              z + "leave",
              H,
              a,
              B
            ), U.target = $e, U.relatedTarget = O, q = null, to(B) === R && (ke = new ke(
              C,
              z + "enter",
              se,
              a,
              B
            ), ke.target = O, ke.relatedTarget = $e, q = ke), $e = q, H && se)
              t: {
                for (ke = Iy, C = H, z = se, O = 0, q = C; q; q = ke(q))
                  O++;
                q = 0;
                for (var ge = z; ge; ge = ke(ge))
                  q++;
                for (; 0 < O - q; )
                  C = ke(C), O--;
                for (; 0 < q - O; )
                  z = ke(z), q--;
                for (; O--; ) {
                  if (C === z || z !== null && C === z.alternate) {
                    ke = C;
                    break t;
                  }
                  C = ke(C), z = ke(z);
                }
                ke = null;
              }
            else ke = null;
            H !== null && I_(
              P,
              U,
              H,
              ke,
              !1
            ), se !== null && $e !== null && I_(
              P,
              $e,
              se,
              ke,
              !0
            );
          }
        }
        e: {
          if (U = R ? ti(R) : window, H = U.nodeName && U.nodeName.toLowerCase(), H === "select" || H === "input" && U.type === "file")
            var Ue = dm;
          else if (cm(U))
            if (mm)
              Ue = ry;
            else {
              Ue = oy;
              var de = ay;
            }
          else
            H = U.nodeName, !H || H.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? R && ys(R.elementType) && (Ue = dm) : Ue = iy;
          if (Ue && (Ue = Ue(e, R))) {
            um(
              P,
              Ue,
              a,
              B
            );
            break e;
          }
          de && de(e, U, R), e === "focusout" && R && U.type === "number" && R.memoizedProps.value != null && vs(U, "number", U.value);
        }
        switch (de = R ? ti(R) : window, e) {
          case "focusin":
            (cm(de) || de.contentEditable === "true") && (uo = de, js = R, ui = null);
            break;
          case "focusout":
            ui = js = uo = null;
            break;
          case "mousedown":
            Rs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Rs = !1, bm(P, a, B);
            break;
          case "selectionchange":
            if (sy) break;
          case "keydown":
          case "keyup":
            bm(P, a, B);
        }
        var Te;
        if (As)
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
          co ? lm(e, a) && (Ce = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (om && a.locale !== "ko" && (co || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && co && (Te = Jd()) : (Wn = B, ws = "value" in Wn ? Wn.value : Wn.textContent, co = !0)), de = fl(R, Ce), 0 < de.length && (Ce = new nm(
          Ce,
          e,
          null,
          a,
          B
        ), P.push({ event: Ce, listeners: de }), Te ? Ce.data = Te : (Te = sm(a), Te !== null && (Ce.data = Te)))), (Te = Wv ? Jv(e, a) : ey(e, a)) && (Ce = fl(R, "onBeforeInput"), 0 < Ce.length && (de = new nm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          B
        ), P.push({
          event: de,
          listeners: Ce
        }), de.data = Te)), Vy(
          P,
          e,
          R,
          a,
          B
        );
      }
      $_(P, t);
    });
  }
  function Di(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function fl(e, t) {
    for (var a = t + "Capture", r = []; e !== null; ) {
      var c = e, u = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || u === null || (c = ni(e, a), c != null && r.unshift(
        Di(e, c, u)
      ), c = ni(e, t), c != null && r.push(
        Di(e, c, u)
      )), e.tag === 3) return r;
      e = e.return;
    }
    return [];
  }
  function Iy(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function I_(e, t, a, r, c) {
    for (var u = t._reactName, h = []; a !== null && a !== r; ) {
      var b = a, E = b.alternate, R = b.stateNode;
      if (b = b.tag, E !== null && E === r) break;
      b !== 5 && b !== 26 && b !== 27 || R === null || (E = R, c ? (R = ni(a, u), R != null && h.unshift(
        Di(a, R, E)
      )) : c || (R = ni(a, u), R != null && h.push(
        Di(a, R, E)
      ))), a = a.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var Fy = /\r\n?/g, Qy = /\u0000|\uFFFD/g;
  function F_(e) {
    return (typeof e == "string" ? e : "" + e).replace(Fy, `
`).replace(Qy, "");
  }
  function Q_(e, t) {
    return t = F_(t), F_(e) === t;
  }
  function Xe(e, t, a, r, c, u) {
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
        Fd(e, r, u);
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
        r != null && (e.onclick = En);
        break;
      case "onScroll":
        r != null && Ne("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ne("scrollend", e);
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
        Ne("beforetoggle", e), Ne("toggle", e), gr(e, "popover", r);
        break;
      case "xlinkActuate":
        wn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          r
        );
        break;
      case "xlinkArcrole":
        wn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          r
        );
        break;
      case "xlinkRole":
        wn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          r
        );
        break;
      case "xlinkShow":
        wn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          r
        );
        break;
      case "xlinkTitle":
        wn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          r
        );
        break;
      case "xlinkType":
        wn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          r
        );
        break;
      case "xmlBase":
        wn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          r
        );
        break;
      case "xmlLang":
        wn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          r
        );
        break;
      case "xmlSpace":
        wn(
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
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Ev.get(a) || a, gr(e, a, r));
    }
  }
  function iu(e, t, a, r, c, u) {
    switch (a) {
      case "style":
        Fd(e, r, u);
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
        r != null && Ne("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ne("scrollend", e);
        break;
      case "onClick":
        r != null && (e.onclick = En);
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
        if (!Bd.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (c = a.endsWith("Capture"), t = a.slice(2, c ? a.length - 7 : void 0), u = e[Ct] || null, u = u != null ? u[a] : null, typeof u == "function" && e.removeEventListener(t, u, c), typeof r == "function")) {
              typeof u != "function" && u !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, r, c);
              break e;
            }
            a in e ? e[a] = r : r === !0 ? e.setAttribute(a, "") : gr(e, a, r);
          }
    }
  }
  function kt(e, t, a) {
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
        Ne("error", e), Ne("load", e);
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
        Ne("invalid", e);
        var b = u = h = c = null, E = null, R = null;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var B = a[r];
            if (B != null)
              switch (r) {
                case "name":
                  c = B;
                  break;
                case "type":
                  h = B;
                  break;
                case "checked":
                  E = B;
                  break;
                case "defaultChecked":
                  R = B;
                  break;
                case "value":
                  u = B;
                  break;
                case "defaultValue":
                  b = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(l(137, t));
                  break;
                default:
                  Xe(e, t, r, B, a, null);
              }
          }
        Xd(
          e,
          u,
          b,
          E,
          R,
          h,
          c,
          !1
        );
        return;
      case "select":
        Ne("invalid", e), r = h = u = null;
        for (c in a)
          if (a.hasOwnProperty(c) && (b = a[c], b != null))
            switch (c) {
              case "value":
                u = b;
                break;
              case "defaultValue":
                h = b;
                break;
              case "multiple":
                r = b;
              default:
                Xe(e, t, c, b, a, null);
            }
        t = u, a = h, e.multiple = !!r, t != null ? io(e, !!r, t, !1) : a != null && io(e, !!r, a, !0);
        return;
      case "textarea":
        Ne("invalid", e), u = c = r = null;
        for (h in a)
          if (a.hasOwnProperty(h) && (b = a[h], b != null))
            switch (h) {
              case "value":
                r = b;
                break;
              case "defaultValue":
                c = b;
                break;
              case "children":
                u = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(l(91));
                break;
              default:
                Xe(e, t, h, b, a, null);
            }
        Pd(e, r, c, u);
        return;
      case "option":
        for (E in a)
          a.hasOwnProperty(E) && (r = a[E], r != null) && (E === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : Xe(e, t, E, r, a, null));
        return;
      case "dialog":
        Ne("beforetoggle", e), Ne("toggle", e), Ne("cancel", e), Ne("close", e);
        break;
      case "iframe":
      case "object":
        Ne("load", e);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Ri.length; r++)
          Ne(Ri[r], e);
        break;
      case "image":
        Ne("error", e), Ne("load", e);
        break;
      case "details":
        Ne("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ne("error", e), Ne("load", e);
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
        for (R in a)
          if (a.hasOwnProperty(R) && (r = a[R], r != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, t));
              default:
                Xe(e, t, R, r, a, null);
            }
        return;
      default:
        if (ys(t)) {
          for (B in a)
            a.hasOwnProperty(B) && (r = a[B], r !== void 0 && iu(
              e,
              t,
              B,
              r,
              a,
              void 0
            ));
          return;
        }
    }
    for (b in a)
      a.hasOwnProperty(b) && (r = a[b], r != null && Xe(e, t, b, r, a, null));
  }
  function Wy(e, t, a, r) {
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
        var c = null, u = null, h = null, b = null, E = null, R = null, B = null;
        for (H in a) {
          var P = a[H];
          if (a.hasOwnProperty(H) && P != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = P;
              default:
                r.hasOwnProperty(H) || Xe(e, t, H, null, r, P);
            }
        }
        for (var U in r) {
          var H = r[U];
          if (P = a[U], r.hasOwnProperty(U) && (H != null || P != null))
            switch (U) {
              case "type":
                u = H;
                break;
              case "name":
                c = H;
                break;
              case "checked":
                R = H;
                break;
              case "defaultChecked":
                B = H;
                break;
              case "value":
                h = H;
                break;
              case "defaultValue":
                b = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(l(137, t));
                break;
              default:
                H !== P && Xe(
                  e,
                  t,
                  U,
                  H,
                  r,
                  P
                );
            }
        }
        hs(
          e,
          h,
          b,
          E,
          R,
          B,
          u,
          c
        );
        return;
      case "select":
        H = h = b = U = null;
        for (u in a)
          if (E = a[u], a.hasOwnProperty(u) && E != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                H = E;
              default:
                r.hasOwnProperty(u) || Xe(
                  e,
                  t,
                  u,
                  null,
                  r,
                  E
                );
            }
        for (c in r)
          if (u = r[c], E = a[c], r.hasOwnProperty(c) && (u != null || E != null))
            switch (c) {
              case "value":
                U = u;
                break;
              case "defaultValue":
                b = u;
                break;
              case "multiple":
                h = u;
              default:
                u !== E && Xe(
                  e,
                  t,
                  c,
                  u,
                  r,
                  E
                );
            }
        t = b, a = h, r = H, U != null ? io(e, !!a, U, !1) : !!r != !!a && (t != null ? io(e, !!a, t, !0) : io(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        H = U = null;
        for (b in a)
          if (c = a[b], a.hasOwnProperty(b) && c != null && !r.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xe(e, t, b, null, r, c);
            }
        for (h in r)
          if (c = r[h], u = a[h], r.hasOwnProperty(h) && (c != null || u != null))
            switch (h) {
              case "value":
                U = c;
                break;
              case "defaultValue":
                H = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(l(91));
                break;
              default:
                c !== u && Xe(e, t, h, c, r, u);
            }
        $d(e, U, H);
        return;
      case "option":
        for (var se in a)
          U = a[se], a.hasOwnProperty(se) && U != null && !r.hasOwnProperty(se) && (se === "selected" ? e.selected = !1 : Xe(
            e,
            t,
            se,
            null,
            r,
            U
          ));
        for (E in r)
          U = r[E], H = a[E], r.hasOwnProperty(E) && U !== H && (U != null || H != null) && (E === "selected" ? e.selected = U && typeof U != "function" && typeof U != "symbol" : Xe(
            e,
            t,
            E,
            U,
            r,
            H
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
          U = a[ke], a.hasOwnProperty(ke) && U != null && !r.hasOwnProperty(ke) && Xe(e, t, ke, null, r, U);
        for (R in r)
          if (U = r[R], H = a[R], r.hasOwnProperty(R) && U !== H && (U != null || H != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(l(137, t));
                break;
              default:
                Xe(
                  e,
                  t,
                  R,
                  U,
                  r,
                  H
                );
            }
        return;
      default:
        if (ys(t)) {
          for (var $e in a)
            U = a[$e], a.hasOwnProperty($e) && U !== void 0 && !r.hasOwnProperty($e) && iu(
              e,
              t,
              $e,
              void 0,
              r,
              U
            );
          for (B in r)
            U = r[B], H = a[B], !r.hasOwnProperty(B) || U === H || U === void 0 && H === void 0 || iu(
              e,
              t,
              B,
              U,
              r,
              H
            );
          return;
        }
    }
    for (var C in a)
      U = a[C], a.hasOwnProperty(C) && U != null && !r.hasOwnProperty(C) && Xe(e, t, C, null, r, U);
    for (P in r)
      U = r[P], H = a[P], !r.hasOwnProperty(P) || U === H || U == null && H == null || Xe(e, t, P, U, r, H);
  }
  function W_(e) {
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
  function Jy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), r = 0; r < a.length; r++) {
        var c = a[r], u = c.transferSize, h = c.initiatorType, b = c.duration;
        if (u && b && W_(h)) {
          for (h = 0, b = c.responseEnd, r += 1; r < a.length; r++) {
            var E = a[r], R = E.startTime;
            if (R > b) break;
            var B = E.transferSize, P = E.initiatorType;
            B && W_(P) && (E = E.responseEnd, h += B * (E < b ? 1 : (b - R) / (E - R)));
          }
          if (--r, t += 8 * (u + h) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ru = null, lu = null;
  function _l(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function J_(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ep(e, t) {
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
  function su(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var cu = null;
  function eb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === cu ? !1 : (cu = e, !0) : (cu = null, !1);
  }
  var tp = typeof setTimeout == "function" ? setTimeout : void 0, tb = typeof clearTimeout == "function" ? clearTimeout : void 0, np = typeof Promise == "function" ? Promise : void 0, nb = typeof queueMicrotask == "function" ? queueMicrotask : typeof np < "u" ? function(e) {
    return np.resolve(null).then(e).catch(ab);
  } : tp;
  function ab(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function pa(e) {
    return e === "head";
  }
  function ap(e, t) {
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
          Li(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, Li(a);
          for (var u = a.firstChild; u; ) {
            var h = u.nextSibling, b = u.nodeName;
            u[ei] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = h;
          }
        } else
          a === "body" && Li(e.ownerDocument.body);
      a = c;
    } while (a);
    Yo(t);
  }
  function op(e, t) {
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
  function uu(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          uu(a), ps(a);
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
  function ob(e, t, a, r) {
    for (; e.nodeType === 1; ) {
      var c = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (r) {
        if (!e[ei])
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
      if (e = on(e.nextSibling), e === null) break;
    }
    return null;
  }
  function ib(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = on(e.nextSibling), e === null)) return null;
    return e;
  }
  function ip(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = on(e.nextSibling), e === null)) return null;
    return e;
  }
  function du(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function mu(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function rb(e, t) {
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
  var fu = null;
  function rp(e) {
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
  function lp(e) {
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
  function sp(e, t, a) {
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
  function Li(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ps(e);
  }
  var rn = /* @__PURE__ */ new Map(), cp = /* @__PURE__ */ new Set();
  function pl(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Bn = Q.d;
  Q.d = {
    f: lb,
    r: sb,
    D: cb,
    C: ub,
    L: db,
    m: mb,
    X: _b,
    S: fb,
    M: pb
  };
  function lb() {
    var e = Bn.f(), t = rl();
    return e || t;
  }
  function sb(e) {
    var t = no(e);
    t !== null && t.tag === 5 && t.type === "form" ? Tf(t) : Bn.r(e);
  }
  var Do = typeof document > "u" ? null : document;
  function up(e, t, a) {
    var r = Do;
    if (r && typeof t == "string" && t) {
      var c = Qt(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof a == "string" && (c += '[crossorigin="' + a + '"]'), cp.has(c) || (cp.add(c), e = { rel: e, crossOrigin: a, href: t }, r.querySelector(c) === null && (t = r.createElement("link"), kt(t, "link", e), gt(t), r.head.appendChild(t)));
    }
  }
  function cb(e) {
    Bn.D(e), up("dns-prefetch", e, null);
  }
  function ub(e, t) {
    Bn.C(e, t), up("preconnect", e, t);
  }
  function db(e, t, a) {
    Bn.L(e, t, a);
    var r = Do;
    if (r && e && t) {
      var c = 'link[rel="preload"][as="' + Qt(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (c += '[imagesrcset="' + Qt(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (c += '[imagesizes="' + Qt(
        a.imageSizes
      ) + '"]')) : c += '[href="' + Qt(e) + '"]';
      var u = c;
      switch (t) {
        case "style":
          u = Lo(e);
          break;
        case "script":
          u = Uo(e);
      }
      rn.has(u) || (e = y(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), rn.set(u, e), r.querySelector(c) !== null || t === "style" && r.querySelector(Ui(u)) || t === "script" && r.querySelector(Yi(u)) || (t = r.createElement("link"), kt(t, "link", e), gt(t), r.head.appendChild(t)));
    }
  }
  function mb(e, t) {
    Bn.m(e, t);
    var a = Do;
    if (a && e) {
      var r = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + Qt(r) + '"][href="' + Qt(e) + '"]', u = c;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Uo(e);
      }
      if (!rn.has(u) && (e = y({ rel: "modulepreload", href: e }, t), rn.set(u, e), a.querySelector(c) === null)) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Yi(u)))
              return;
        }
        r = a.createElement("link"), kt(r, "link", e), gt(r), a.head.appendChild(r);
      }
    }
  }
  function fb(e, t, a) {
    Bn.S(e, t, a);
    var r = Do;
    if (r && e) {
      var c = ao(r).hoistableStyles, u = Lo(e);
      t = t || "default";
      var h = c.get(u);
      if (!h) {
        var b = { loading: 0, preload: null };
        if (h = r.querySelector(
          Ui(u)
        ))
          b.loading = 5;
        else {
          e = y(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = rn.get(u)) && _u(e, a);
          var E = h = r.createElement("link");
          gt(E), kt(E, "link", e), E._p = new Promise(function(R, B) {
            E.onload = R, E.onerror = B;
          }), E.addEventListener("load", function() {
            b.loading |= 1;
          }), E.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, gl(h, t, r);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: b
        }, c.set(u, h);
      }
    }
  }
  function _b(e, t) {
    Bn.X(e, t);
    var a = Do;
    if (a && e) {
      var r = ao(a).hoistableScripts, c = Uo(e), u = r.get(c);
      u || (u = a.querySelector(Yi(c)), u || (e = y({ src: e, async: !0 }, t), (t = rn.get(c)) && pu(e, t), u = a.createElement("script"), gt(u), kt(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, r.set(c, u));
    }
  }
  function pb(e, t) {
    Bn.M(e, t);
    var a = Do;
    if (a && e) {
      var r = ao(a).hoistableScripts, c = Uo(e), u = r.get(c);
      u || (u = a.querySelector(Yi(c)), u || (e = y({ src: e, async: !0, type: "module" }, t), (t = rn.get(c)) && pu(e, t), u = a.createElement("script"), gt(u), kt(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, r.set(c, u));
    }
  }
  function dp(e, t, a, r) {
    var c = (c = ve.current) ? pl(c) : null;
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
          var u = ao(
            c
          ).hoistableStyles, h = u.get(e);
          if (h || (c = c.ownerDocument || c, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, h), (u = c.querySelector(
            Ui(e)
          )) && !u._p && (h.instance = u, h.state.loading = 5), rn.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, rn.set(e, a), u || gb(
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
  function Ui(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function mp(e) {
    return y({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function gb(e, t, a, r) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
      return r.loading |= 1;
    }), t.addEventListener("error", function() {
      return r.loading |= 2;
    }), kt(t, "link", a), gt(t), e.head.appendChild(t));
  }
  function Uo(e) {
    return '[src="' + Qt(e) + '"]';
  }
  function Yi(e) {
    return "script[async]" + e;
  }
  function fp(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var r = e.querySelector(
            'style[data-href~="' + Qt(a.href) + '"]'
          );
          if (r)
            return t.instance = r, gt(r), r;
          var c = y({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return r = (e.ownerDocument || e).createElement(
            "style"
          ), gt(r), kt(r, "style", c), gl(r, a.precedence, e), t.instance = r;
        case "stylesheet":
          c = Lo(a.href);
          var u = e.querySelector(
            Ui(c)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, gt(u), u;
          r = mp(a), (c = rn.get(c)) && _u(r, c), u = (e.ownerDocument || e).createElement("link"), gt(u);
          var h = u;
          return h._p = new Promise(function(b, E) {
            h.onload = b, h.onerror = E;
          }), kt(u, "link", r), t.state.loading |= 4, gl(u, a.precedence, e), t.instance = u;
        case "script":
          return u = Uo(a.src), (c = e.querySelector(
            Yi(u)
          )) ? (t.instance = c, gt(c), c) : (r = a, (c = rn.get(u)) && (r = y({}, a), pu(r, c)), e = e.ownerDocument || e, c = e.createElement("script"), gt(c), kt(c, "link", r), e.head.appendChild(c), t.instance = c);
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
      var b = r[h];
      if (b.dataset.precedence === t) u = b;
      else if (u !== c) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function _u(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function pu(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var hl = null;
  function _p(e, t, a) {
    if (hl === null) {
      var r = /* @__PURE__ */ new Map(), c = hl = /* @__PURE__ */ new Map();
      c.set(a, r);
    } else
      c = hl, r = c.get(a), r || (r = /* @__PURE__ */ new Map(), c.set(a, r));
    if (r.has(e)) return r;
    for (r.set(e, null), a = a.getElementsByTagName(e), c = 0; c < a.length; c++) {
      var u = a[c];
      if (!(u[ei] || u[vt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var b = r.get(h);
        b ? b.push(u) : r.set(h, [u]);
      }
    }
    return r;
  }
  function pp(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function hb(e, t, a) {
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
  function gp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function vb(e, t, a, r) {
    if (a.type === "stylesheet" && (typeof r.media != "string" || matchMedia(r.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var c = Lo(r.href), u = t.querySelector(
          Ui(c)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = vl.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, gt(u);
          return;
        }
        u = t.ownerDocument || t, r = mp(r), (c = rn.get(c)) && _u(r, c), u = u.createElement("link"), gt(u);
        var h = u;
        h._p = new Promise(function(b, E) {
          h.onload = b, h.onerror = E;
        }), kt(u, "link", r), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = vl.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var gu = 0;
  function yb(e, t) {
    return e.stylesheets && e.count === 0 && bl(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var r = setTimeout(function() {
        if (e.stylesheets && bl(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && gu === 0 && (gu = 62500 * Jy());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && bl(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > gu ? 50 : 800) + t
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
    e.stylesheets = null, e.unsuspend !== null && (e.count++, yl = /* @__PURE__ */ new Map(), t.forEach(bb, e), yl = null, vl.call(e));
  }
  function bb(e, t) {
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
  var Zi = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function Sb(e, t, a, r, c, u, h, b, E) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ds(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ds(0), this.hiddenUpdates = ds(null), this.identifierPrefix = r, this.onUncaughtError = c, this.onCaughtError = u, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function hp(e, t, a, r, c, u, h, b, E, R, B, P) {
    return e = new Sb(
      e,
      t,
      a,
      h,
      E,
      R,
      B,
      P,
      b
    ), t = 1, u === !0 && (t |= 24), u = Gt(3, null, null, t), e.current = u, u.stateNode = e, t = Is(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: r,
      isDehydrated: a,
      cache: t
    }, Js(u), e;
  }
  function vp(e) {
    return e ? (e = _o, e) : _o;
  }
  function yp(e, t, a, r, c, u) {
    c = vp(c), r.context === null ? r.context = c : r.pendingContext = c, r = oa(t), r.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (r.callback = u), a = ia(e, r, t), a !== null && (Lt(a, e, t), hi(a, e, t));
  }
  function bp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function hu(e, t) {
    bp(e, t), (e = e.alternate) && bp(e, t);
  }
  function Sp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Da(e, 67108864);
      t !== null && Lt(t, e, 67108864), hu(e, 67108864);
    }
  }
  function kp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = $t();
      t = ms(t);
      var a = Da(e, t);
      a !== null && Lt(a, e, t), hu(e, t);
    }
  }
  var Sl = !0;
  function kb(e, t, a, r) {
    var c = w.T;
    w.T = null;
    var u = Q.p;
    try {
      Q.p = 2, vu(e, t, a, r);
    } finally {
      Q.p = u, w.T = c;
    }
  }
  function xb(e, t, a, r) {
    var c = w.T;
    w.T = null;
    var u = Q.p;
    try {
      Q.p = 8, vu(e, t, a, r);
    } finally {
      Q.p = u, w.T = c;
    }
  }
  function vu(e, t, a, r) {
    if (Sl) {
      var c = yu(r);
      if (c === null)
        ou(
          e,
          t,
          r,
          kl,
          a
        ), wp(e, r);
      else if (Eb(
        c,
        e,
        t,
        a,
        r
      ))
        r.stopPropagation();
      else if (wp(e, r), t & 4 && -1 < wb.indexOf(e)) {
        for (; c !== null; ) {
          var u = no(c);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var h = Ca(u.pendingLanes);
                  if (h !== 0) {
                    var b = u;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; h; ) {
                      var E = 1 << 31 - Ht(h);
                      b.entanglements[1] |= E, h &= ~E;
                    }
                    kn(u), (He & 6) === 0 && (ol = Et() + 500, ji(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = Da(u, 2), b !== null && Lt(b, u, 2), rl(), hu(u, 2);
            }
          if (u = yu(r), u === null && ou(
            e,
            t,
            r,
            kl,
            a
          ), u === c) break;
          c = u;
        }
        c !== null && r.stopPropagation();
      } else
        ou(
          e,
          t,
          r,
          null,
          a
        );
    }
  }
  function yu(e) {
    return e = Ss(e), bu(e);
  }
  var kl = null;
  function bu(e) {
    if (kl = null, e = to(e), e !== null) {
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
    return kl = e, null;
  }
  function xp(e) {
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
        switch (us()) {
          case ur:
            return 2;
          case Qo:
            return 8;
          case Ja:
          case dr:
            return 32;
          case Yt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Su = !1, ga = null, ha = null, va = null, Hi = /* @__PURE__ */ new Map(), Bi = /* @__PURE__ */ new Map(), ya = [], wb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function wp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ga = null;
        break;
      case "dragenter":
      case "dragleave":
        ha = null;
        break;
      case "mouseover":
      case "mouseout":
        va = null;
        break;
      case "pointerover":
      case "pointerout":
        Hi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Bi.delete(t.pointerId);
    }
  }
  function Gi(e, t, a, r, c, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: r,
      nativeEvent: u,
      targetContainers: [c]
    }, t !== null && (t = no(t), t !== null && Sp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function Eb(e, t, a, r, c) {
    switch (t) {
      case "focusin":
        return ga = Gi(
          ga,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "dragenter":
        return ha = Gi(
          ha,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "mouseover":
        return va = Gi(
          va,
          e,
          t,
          a,
          r,
          c
        ), !0;
      case "pointerover":
        var u = c.pointerId;
        return Hi.set(
          u,
          Gi(
            Hi.get(u) || null,
            e,
            t,
            a,
            r,
            c
          )
        ), !0;
      case "gotpointercapture":
        return u = c.pointerId, Bi.set(
          u,
          Gi(
            Bi.get(u) || null,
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
  function Ep(e) {
    var t = to(e.target);
    if (t !== null) {
      var a = d(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Yd(e.priority, function() {
              kp(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = f(a), t !== null) {
            e.blockedOn = t, Yd(e.priority, function() {
              kp(a);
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
      var a = yu(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var r = new a.constructor(
          a.type,
          a
        );
        bs = r, a.target.dispatchEvent(r), bs = null;
      } else
        return t = no(a), t !== null && Sp(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Tp(e, t, a) {
    xl(e) && a.delete(t);
  }
  function Tb() {
    Su = !1, ga !== null && xl(ga) && (ga = null), ha !== null && xl(ha) && (ha = null), va !== null && xl(va) && (va = null), Hi.forEach(Tp), Bi.forEach(Tp);
  }
  function wl(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Su || (Su = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      Tb
    )));
  }
  var El = null;
  function zp(e) {
    El !== e && (El = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        El === e && (El = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], r = e[t + 1], c = e[t + 2];
          if (typeof r != "function") {
            if (bu(r || a) === null)
              continue;
            break;
          }
          var u = no(a);
          u !== null && (e.splice(t, 3), t -= 3, yc(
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
  function Yo(e) {
    function t(E) {
      return wl(E, e);
    }
    ga !== null && wl(ga, e), ha !== null && wl(ha, e), va !== null && wl(va, e), Hi.forEach(t), Bi.forEach(t);
    for (var a = 0; a < ya.length; a++) {
      var r = ya[a];
      r.blockedOn === e && (r.blockedOn = null);
    }
    for (; 0 < ya.length && (a = ya[0], a.blockedOn === null); )
      Ep(a), a.blockedOn === null && ya.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (r = 0; r < a.length; r += 3) {
        var c = a[r], u = a[r + 1], h = c[Ct] || null;
        if (typeof u == "function")
          h || zp(a);
        else if (h) {
          var b = null;
          if (u && u.hasAttribute("formAction")) {
            if (c = u, h = u[Ct] || null)
              b = h.formAction;
            else if (bu(c) !== null) continue;
          } else b = h.action;
          typeof b == "function" ? a[r + 1] = b : (a.splice(r, 3), r -= 3), zp(a);
        }
      }
  }
  function Np() {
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
  function ku(e) {
    this._internalRoot = e;
  }
  Tl.prototype.render = ku.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    var a = t.current, r = $t();
    yp(a, r, e, t, null, null);
  }, Tl.prototype.unmount = ku.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      yp(e.current, 2, null, e, null, null), rl(), t[eo] = null;
    }
  };
  function Tl(e) {
    this._internalRoot = e;
  }
  Tl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ud();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < ya.length && t !== 0 && t < ya[a].priority; a++) ;
      ya.splice(a, 0, e), a === 0 && Ep(e);
    }
  };
  var Ap = o.version;
  if (Ap !== "19.2.3")
    throw Error(
      l(
        527,
        Ap,
        "19.2.3"
      )
    );
  Q.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = g(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var zb = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: w,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zl.isDisabled && zl.supportsFiber)
      try {
        In = zl.inject(
          zb
        ), _t = zl;
      } catch {
      }
  }
  return qi.createRoot = function(e, t) {
    if (!s(e)) throw Error(l(299));
    var a = !1, r = "", c = Lf, u = Uf, h = Yf;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = hp(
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
      Np
    ), e[eo] = t.current, au(e), new ku(t);
  }, qi.hydrateRoot = function(e, t, a) {
    if (!s(e)) throw Error(l(299));
    var r = !1, c = "", u = Lf, h = Uf, b = Yf, E = null;
    return a != null && (a.unstable_strictMode === !0 && (r = !0), a.identifierPrefix !== void 0 && (c = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (h = a.onCaughtError), a.onRecoverableError !== void 0 && (b = a.onRecoverableError), a.formState !== void 0 && (E = a.formState)), t = hp(
      e,
      1,
      !0,
      t,
      a ?? null,
      r,
      c,
      E,
      u,
      h,
      b,
      Np
    ), t.context = vp(null), a = t.current, r = $t(), r = ms(r), c = oa(r), c.callback = null, ia(a, c, r), a = r, t.current.lanes = a, Jo(t, a), kn(t), e[eo] = t.current, au(e), new Tl(t);
  }, qi.version = "19.2.3", qi;
}
var Zp;
function Ub() {
  if (Zp) return Eu.exports;
  Zp = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Eu.exports = Lb(), Eu.exports;
}
var Yb = Ub();
const Zb = /* @__PURE__ */ Zg(Yb);
const Hg = (...n) => n.filter((o, i, l) => !!o && o.trim() !== "" && l.indexOf(o) === i).join(" ").trim();
const Hb = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Bb = (n) => n.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (o, i, l) => l ? l.toUpperCase() : i.toLowerCase()
);
const Hp = (n) => {
  const o = Bb(n);
  return o.charAt(0).toUpperCase() + o.slice(1);
};
var Gb = {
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
const Kb = (n) => {
  for (const o in n)
    if (o.startsWith("aria-") || o === "role" || o === "title")
      return !0;
  return !1;
};
const qb = N.forwardRef(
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
      ...Gb,
      width: o,
      height: o,
      stroke: n,
      strokeWidth: l ? Number(i) * 24 / Number(o) : i,
      className: Hg("lucide", s),
      ...!d && !Kb(f) && { "aria-hidden": "true" },
      ...f
    },
    [
      ...m.map(([g, v]) => N.createElement(g, v)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
const fe = (n, o) => {
  const i = N.forwardRef(
    ({ className: l, ...s }, d) => N.createElement(qb, {
      ref: d,
      iconNode: o,
      className: Hg(
        `lucide-${Hb(Hp(n))}`,
        `lucide-${n}`,
        l
      ),
      ...s
    })
  );
  return i.displayName = Hp(n), i;
};
const Vb = [
  [
    "path",
    {
      d: "M11 9a1 1 0 0 0 1-1V5.061a1 1 0 0 1 1.811-.75l6.836 6.836a1.207 1.207 0 0 1 0 1.707l-6.836 6.835a1 1 0 0 1-1.811-.75V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
      key: "67vhrh"
    }
  ],
  ["path", { d: "M4 9v6", key: "bns7oa" }]
], Xb = fe("arrow-big-right-dash", Vb);
const $b = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], Bg = fe("arrow-left", $b);
const Pb = [
  ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
  ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935", key: "lre1cr" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936", key: "13q5k0" }]
];
fe("battery-charging", Pb);
const Ib = [
  ["path", { d: "M10 10v4", key: "1mb2ec" }],
  ["path", { d: "M14 10v4", key: "1nt88p" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 10v4", key: "1n77qd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], Fb = fe("battery-full", Ib);
const Qb = [
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 14v-4", key: "14a6bd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], Wb = fe("battery-low", Qb);
const Jb = [
  ["path", { d: "M10 14v-4", key: "suye4c" }],
  ["path", { d: "M22 14v-4", key: "14q9d5" }],
  ["path", { d: "M6 14v-4", key: "14a6bd" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], e0 = fe("battery-medium", Jb);
const t0 = [
  ["path", { d: "M 22 14 L 22 10", key: "nqc4tb" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
], n0 = fe("battery", t0);
const a0 = [
  [
    "path",
    {
      d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
      key: "oz39mx"
    }
  ]
];
fe("bookmark", a0);
const o0 = [
  ["path", { d: "M12 18V5", key: "adv99a" }],
  ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
  ["path", { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" }],
  ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }],
  ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }],
  ["path", { d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517", key: "1gq6am" }],
  ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }],
  ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }]
], i0 = fe("brain", o0);
const r0 = [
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
], nd = fe("brush-cleaning", r0);
const l0 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ku = fe("check", l0);
const s0 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], ad = fe("chevron-down", s0);
const c0 = [
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
], u0 = fe("clock", c0);
const d0 = [
  ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
  ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
], m0 = fe("corner-down-right", d0);
const f0 = [
  ["path", { d: "M2 8h20", key: "d11cs7" }],
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "M6 16h12", key: "u522kt" }]
], _0 = fe("dock", f0);
const p0 = [
  [
    "path",
    {
      d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
      key: "c7niix"
    }
  ]
], es = fe("droplet", p0);
const g0 = [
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
], h0 = fe("droplets", g0);
const v0 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
], y0 = fe("ellipsis-vertical", v0);
const b0 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], S0 = fe("ellipsis", b0);
const k0 = [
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
], x0 = fe("footprints", k0);
const w0 = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], E0 = fe("gauge", w0);
const T0 = [
  [
    "path",
    {
      d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3",
      key: "11za1p"
    }
  ],
  ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
], z0 = fe("grid-2x2-check", T0);
const N0 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], A0 = fe("history", N0);
const C0 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], M0 = fe("info", C0);
const O0 = [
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
], j0 = fe("layers", O0);
const R0 = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
], D0 = fe("list", R0);
const L0 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], qu = fe("loader-circle", L0);
const U0 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
], Y0 = fe("lock-open", U0);
const Z0 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], H0 = fe("lock", Z0);
const B0 = [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
], Fi = fe("map", B0);
const G0 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], K0 = fe("maximize-2", G0);
const q0 = [["path", { d: "M5 12h14", key: "1ays0h" }]], V0 = fe("minus", q0);
const X0 = [
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  [
    "path",
    {
      d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
      key: "2d38gg"
    }
  ],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], $0 = fe("octagon-x", X0);
const P0 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "m15 8-3 3-3-3", key: "1oxy1z" }]
], I0 = fe("panel-bottom-close", P0);
const F0 = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
], Q0 = fe("pause", F0);
const W0 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], J0 = fe("pencil", W0);
const e1 = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
], Vu = fe("play", e1);
const t1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Gg = fe("plus", t1);
const n1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], a1 = fe("refresh-cw", n1);
const o1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], i1 = fe("rotate-ccw", o1);
const r1 = [
  ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
  ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", key: "1d8sl" }],
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
], l1 = fe("route", r1);
const s1 = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
], Kg = fe("scan", s1);
const c1 = [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
], u1 = fe("settings-2", c1);
const d1 = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], m1 = fe("settings", d1);
const f1 = [
  [
    "path",
    {
      d: "M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44",
      key: "1cn552"
    }
  ]
], _1 = fe("shell", f1);
const p1 = [
  ["path", { d: "M2 20h.01", key: "4haj6o" }],
  ["path", { d: "M7 20v-4", key: "j294jx" }],
  ["path", { d: "M12 20v-8", key: "i3yub9" }],
  ["path", { d: "M17 20V8", key: "1tkaf5" }]
], g1 = fe("signal-high", p1);
const h1 = [
  ["path", { d: "M2 20h.01", key: "4haj6o" }],
  ["path", { d: "M7 20v-4", key: "j294jx" }]
], v1 = fe("signal-low", h1);
const y1 = [
  ["path", { d: "M2 20h.01", key: "4haj6o" }],
  ["path", { d: "M7 20v-4", key: "j294jx" }],
  ["path", { d: "M12 20v-8", key: "i3yub9" }]
], b1 = fe("signal-medium", y1);
const S1 = [
  ["path", { d: "M2 20h.01", key: "4haj6o" }],
  ["path", { d: "M7 20v-4", key: "j294jx" }],
  ["path", { d: "M12 20v-8", key: "i3yub9" }],
  ["path", { d: "M17 20V8", key: "1tkaf5" }],
  ["path", { d: "M22 4v16", key: "sih9yq" }]
], k1 = fe("signal", S1);
const x1 = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
], w1 = fe("sliders-horizontal", x1);
const E1 = [
  [
    "path",
    {
      d: "M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
      key: "1ystz2"
    }
  ],
  ["path", { d: "M3 4v16", key: "1ph11n" }]
], T1 = fe("step-forward", E1);
const z1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
], N1 = fe("sun", z1);
const A1 = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
], C1 = fe("timer", A1);
const M1 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], ql = fe("trash-2", M1);
const O1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
], j1 = fe("volume-2", O1);
const R1 = [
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
], D1 = fe("waves-arrow-down", R1);
const L1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Qi = fe("x", L1);
const U1 = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Y1 = fe("zap", U1), Re = {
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
}, Xu = {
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
}, gn = {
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
}, H1 = {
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
function Se(n, o, i, l) {
  return {
    key: Xu[n].key,
    platform: "switch",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function Nt(n, o, i, l) {
  return {
    key: gn[n].key,
    platform: "select",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function qg(n, o, i, l) {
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
    key: Z1[n].key,
    platform: "button",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
function Vl(n, o, i, l) {
  return {
    key: H1[n].key,
    platform: "time",
    labelKey: o,
    descriptionKey: i,
    ...l
  };
}
const od = {
  key: "quick_settings",
  titleKey: "settings.quick_settings.title",
  order: 1,
  entities: [
    Se("CHILD_LOCK", "settings.quick_settings.child_lock", "settings.quick_settings.child_lock_desc"),
    Se("RESUME_CLEANING", "settings.quick_settings.resume_cleaning", "settings.quick_settings.resume_cleaning_desc"),
    Se("DND", "settings.quick_settings.dnd", "settings.quick_settings.dnd_desc"),
    Vl("DND_START", "settings.quick_settings.dnd_start", void 0, { parentKey: "dnd" }),
    Vl("DND_END", "settings.quick_settings.dnd_end", void 0, { parentKey: "dnd" }),
    Se(
      "DND_DISABLE_RESUME_CLEANING",
      "settings.quick_settings.dnd_disable_resume",
      "settings.quick_settings.dnd_disable_resume_desc",
      { parentKey: "dnd" }
    ),
    Se(
      "DND_DISABLE_AUTO_EMPTY",
      "settings.quick_settings.dnd_disable_auto_empty",
      "settings.quick_settings.dnd_disable_auto_empty_desc",
      { parentKey: "dnd" }
    ),
    Se(
      "DND_REDUCE_VOLUME",
      "settings.quick_settings.dnd_reduce_volume",
      "settings.quick_settings.dnd_reduce_volume_desc",
      { parentKey: "dnd" }
    )
  ]
}, id = {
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
}, rd = {
  key: "carpet_settings",
  titleKey: "settings.carpet.title",
  order: 3,
  entities: [
    Se("CARPET_RECOGNITION", "settings.carpet.carpet_recognition", "settings.carpet.carpet_recognition_desc"),
    Se("CARPET_AVOIDANCE", "settings.carpet.carpet_avoidance", "settings.carpet.carpet_avoidance_desc"),
    Nt("CARPET_CLEANING", "settings.carpet.cleaning_mode", "settings.carpet.cleaning_mode_desc"),
    Se("CLEAN_CARPETS_FIRST", "settings.carpet.clean_carpets_first", "settings.carpet.clean_carpets_first_desc"),
    Se("CARPET_BOOST", "settings.carpet.carpet_boost", "settings.carpet.carpet_boost_desc"),
    Se("INTENSIVE_CARPET_CLEANING", "settings.carpet.intensive_cleaning", "settings.carpet.intensive_cleaning_desc"),
    Se("SIDE_BRUSH_CARPET_ROTATE", "settings.carpet.side_brush_rotate", "settings.carpet.side_brush_rotate_desc"),
    Nt("CARPET_SENSITIVITY", "settings.carpet.sensitivity", "settings.carpet.sensitivity_desc")
  ]
}, ld = {
  key: "floor_settings",
  titleKey: "settings.floor.title",
  order: 4,
  entities: [
    Se("OBSTACLE_AVOIDANCE", "settings.floor.obstacle_avoidance", "settings.floor.obstacle_avoidance_desc"),
    Se("COLLISION_AVOIDANCE", "settings.floor.collision_avoidance", "settings.floor.collision_avoidance_desc"),
    Se("AUTO_MOUNT_MOP", "settings.floor.auto_mount_mop", "settings.floor.auto_mount_mop_desc"),
    Se("TIGHT_MOPPING", "settings.floor.tight_mopping", "settings.floor.tight_mopping_desc"),
    Se("STAIN_AVOIDANCE", "settings.floor.stain_avoidance", "settings.floor.stain_avoidance_desc"),
    Se(
      "FLOOR_DIRECTION_CLEANING",
      "settings.floor.floor_direction_cleaning",
      "settings.floor.floor_direction_cleaning_desc"
    ),
    Se("LARGE_PARTICLES_BOOST", "settings.floor.large_particles_boost", "settings.floor.large_particles_boost_desc"),
    Se("PET_FOCUSED_CLEANING", "settings.floor.pet_focused_cleaning", "settings.floor.pet_focused_cleaning_desc"),
    Nt("AUTO_RECLEANING", "settings.floor.auto_recleaning", "settings.floor.auto_recleaning_desc"),
    Nt(
      "LOW_LYING_AREA_FREQUENCY",
      "settings.floor.low_lying_area_frequency",
      "settings.floor.low_lying_area_frequency_desc"
    )
  ]
}, sd = {
  key: "edge_corner",
  titleKey: "settings.edge_corner.title",
  order: 5,
  entities: [
    Se("SIDE_REACH", "settings.edge_corner.side_reach", "settings.edge_corner.side_reach_desc"),
    Se("MOP_EXTEND", "settings.edge_corner.mop_extend", "settings.edge_corner.mop_extend_desc"),
    Se("GAP_CLEANING_EXTENSION", "settings.edge_corner.gap_cleaning", "settings.edge_corner.gap_cleaning_desc", {
      parentKey: "mop_extend"
    }),
    Se("MOPPING_UNDER_FURNITURES", "settings.edge_corner.mopping_under", "settings.edge_corner.mopping_under_desc", {
      parentKey: "mop_extend"
    }),
    Nt("MOP_EXTEND_FREQUENCY", "settings.edge_corner.extend_frequency", "settings.edge_corner.extend_frequency_desc")
  ]
}, cd = {
  key: "volume",
  titleKey: "settings.volume.title",
  order: 6,
  entities: [
    qg("VOLUME", "settings.volume.volume", void 0, { renderHint: "volume", min: 0, max: 100 }),
    Se("VOICE_ASSISTANT", "settings.volume.voice_assistant", "settings.volume.voice_assistant_desc"),
    Nt("VOICE_ASSISTANT_LANGUAGE", "settings.volume.voice_language", "settings.volume.voice_language_desc", {
      parentKey: "voice_assistant"
    }),
    Se(
      "STREAMING_VOICE_PROMPT",
      "settings.volume.streaming_voice_prompt",
      "settings.volume.streaming_voice_prompt_desc"
    )
  ]
}, ud = {
  key: "dock_settings",
  titleKey: "settings.dock.title",
  order: 7,
  entities: [
    Se("SELF_CLEAN", "settings.dock.self_clean", "settings.dock.self_clean_desc"),
    Se("AUTO_DUST_COLLECTING", "settings.dock.auto_dust_collecting", "settings.dock.auto_dust_collecting_desc"),
    Nt("AUTO_EMPTY_MODE", "settings.dock.auto_empty_mode", "settings.dock.auto_empty_mode_desc"),
    Nt("AUTO_EMPTY_FREQUENCY", "settings.dock.auto_empty_frequency", "settings.dock.auto_empty_frequency_desc"),
    Se("AUTO_ADD_DETERGENT", "settings.dock.auto_detergent", "settings.dock.auto_detergent_desc"),
    Se(
      "MOP_WASHING_WITH_DETERGENT",
      "settings.dock.mop_washing_with_detergent",
      "settings.dock.mop_washing_with_detergent_desc"
    ),
    Se("MOPPING_WITH_DETERGENT", "settings.dock.mopping_with_detergent", "settings.dock.mopping_with_detergent_desc"),
    Se("WATER_ELECTROLYSIS", "settings.dock.water_electrolysis", "settings.dock.water_electrolysis_desc"),
    Se("AUTO_WATER_REFILLING", "settings.dock.auto_water_refilling", "settings.dock.auto_water_refilling_desc"),
    Se("SMART_MOP_WASHING", "settings.dock.smart_washing", "settings.dock.smart_washing_desc"),
    Nt("MOP_WASH_LEVEL", "settings.dock.mop_wash_level", "settings.dock.mop_wash_level_desc"),
    Nt("WASHING_MODE", "settings.dock.washing_mode", "settings.dock.washing_mode_desc"),
    Nt("WATER_TEMPERATURE", "settings.dock.water_temperature", "settings.dock.water_temperature_desc"),
    Se("AUTO_DRYING", "settings.dock.auto_drying", "settings.dock.auto_drying_desc"),
    Nt("DRYING_TIME", "settings.dock.drying_time", "settings.dock.drying_time_desc", { useSegmentedControl: !0 }),
    Nt("AUTO_REWASHING", "settings.dock.auto_rewashing", "settings.dock.auto_rewashing_desc"),
    Se("OFF_PEAK_CHARGING", "settings.dock.off_peak_charging", "settings.dock.off_peak_charging_desc"),
    Vl("OFF_PEAK_CHARGING_START", "settings.dock.off_peak_charging_start", void 0, {
      parentKey: "off_peak_charging"
    }),
    Vl("OFF_PEAK_CHARGING_END", "settings.dock.off_peak_charging_end", void 0, {
      parentKey: "off_peak_charging"
    }),
    cn("BASE_STATION_CLEANING", "settings.dock.station_cleaning", "settings.dock.station_cleaning_desc"),
    cn("BASE_STATION_SELF_REPAIR", "settings.dock.self_repair", "settings.dock.self_repair_desc"),
    Nt("SCRAPER_FREQUENCY", "settings.dock.scraper_frequency", "settings.dock.scraper_frequency_desc")
  ]
}, dd = {
  key: "ai_detection",
  titleKey: "settings.ai_detection.title",
  order: 8,
  entities: [
    Se(
      "INTELLIGENT_RECOGNITION",
      "settings.ai_detection.intelligent_recognition",
      "settings.ai_detection.intelligent_recognition_desc"
    ),
    Se(
      "AI_OBSTACLE_DETECTION",
      "settings.ai_detection.ai_obstacle_detection",
      "settings.ai_detection.ai_obstacle_detection_desc"
    ),
    Se(
      "FUZZY_OBSTACLE_DETECTION",
      "settings.ai_detection.fuzzy_obstacle_detection",
      "settings.ai_detection.fuzzy_obstacle_detection_desc"
    ),
    Se(
      "AI_OBSTACLE_IMAGE_UPLOAD",
      "settings.ai_detection.ai_obstacle_image_upload",
      "settings.ai_detection.ai_obstacle_image_upload_desc"
    ),
    Se(
      "AI_OBSTACLE_PICTURE",
      "settings.ai_detection.ai_obstacle_picture",
      "settings.ai_detection.ai_obstacle_picture_desc"
    ),
    Se("AI_PET_DETECTION", "settings.ai_detection.ai_pet_detection", "settings.ai_detection.ai_pet_detection_desc"),
    Se("AI_PET_AVOIDANCE", "settings.ai_detection.ai_pet_avoidance", "settings.ai_detection.ai_pet_avoidance_desc"),
    Se(
      "PET_FOCUSED_DETECTION",
      "settings.ai_detection.pet_focused_detection",
      "settings.ai_detection.pet_focused_detection_desc"
    ),
    Se("PET_PICTURE", "settings.ai_detection.pet_picture", "settings.ai_detection.pet_picture_desc"),
    Se(
      "AI_HUMAN_DETECTION",
      "settings.ai_detection.ai_human_detection",
      "settings.ai_detection.ai_human_detection_desc"
    ),
    Se("HUMAN_FOLLOW", "settings.ai_detection.human_follow", "settings.ai_detection.human_follow_desc"),
    Se(
      "AI_FURNITURE_DETECTION",
      "settings.ai_detection.ai_furniture_detection",
      "settings.ai_detection.ai_furniture_detection_desc"
    ),
    Se(
      "AI_FLUID_DETECTION",
      "settings.ai_detection.ai_fluid_detection",
      "settings.ai_detection.ai_fluid_detection_desc"
    ),
    Se("FILL_LIGHT", "settings.ai_detection.fill_light", "settings.ai_detection.fill_light_desc"),
    Se(
      "CAMERA_LIGHT_BRIGHTNESS_AUTO",
      "settings.ai_detection.camera_light_auto",
      "settings.ai_detection.camera_light_auto_desc"
    ),
    qg(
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
}, md = {
  key: "map_settings",
  titleKey: "settings.map.title",
  order: 9,
  entities: [
    Se("MULTI_FLOOR_MAP", "settings.map.multi_floor", "settings.map.multi_floor_desc"),
    Nt("MAP_ROTATION", "settings.map.rotation", "settings.map.rotation_desc"),
    cn("START_MAPPING", "settings.map.start_mapping", void 0, { confirm: !0 }),
    cn("START_FAST_MAPPING", "settings.map.start_fast_mapping", void 0, { confirm: !0 })
  ]
}, B1 = [
  od,
  id,
  rd,
  ld,
  sd,
  cd,
  ud,
  dd,
  md
].sort((n, o) => n.order - o.order), Xl = {
  cleaningMode: { platform: "select", key: gn.CLEANING_MODE.key },
  cleangeniusMode: { platform: "select", key: gn.CLEANGENIUS_MODE.key },
  cleangenius: { platform: "select", key: gn.CLEANGENIUS.key },
  suctionLevel: { platform: "select", key: gn.SUCTION_LEVEL.key },
  waterVolume: { platform: "select", key: gn.WATER_VOLUME.key },
  mopPadHumidity: { platform: "select", key: gn.MOP_PAD_HUMIDITY.key },
  cleaningRoute: { platform: "select", key: gn.CLEANING_ROUTE.key },
  maxSuctionPower: { platform: "switch", key: Xu.MAX_SUCTION_POWER.key },
  wetnessLevel: { platform: "number", key: Bl.WETNESS_LEVEL.key },
  selfCleanFrequency: { platform: "select", key: gn.SELF_CLEAN_FREQUENCY.key },
  selfCleanArea: { platform: "number", key: Bl.SELF_CLEAN_AREA.key },
  selfCleanTime: { platform: "number", key: Bl.SELF_CLEAN_TIME.key },
  stateSensor: { platform: "sensor", key: Re.STATE.key },
  errorCodeSensor: { platform: "sensor", key: "error_code" },
  customizedCleaning: { platform: "switch", key: Xu.CUSTOMIZED_CLEANING.key },
  selectedMap: { platform: "select", key: gn.SELECTED_MAP.key }
};
function G1() {
  const n = [
    ...B1.flatMap((i) => i.entities),
    ...Object.values(Xl)
  ], o = /* @__PURE__ */ new Set();
  for (const { platform: i, key: l } of n)
    i !== "attribute" && o.add(`${i}:${l}`);
  return o;
}
const K1 = /* @__PURE__ */ _.jsx(n0, {}), q1 = /* @__PURE__ */ _.jsx(Wb, {}), V1 = /* @__PURE__ */ _.jsx(e0, {}), X1 = /* @__PURE__ */ _.jsx(Fb, {}), $1 = /* @__PURE__ */ _.jsx(A0, {}), P1 = /* @__PURE__ */ _.jsx(Kg, {}), I1 = /* @__PURE__ */ _.jsx(Vu, {}), F1 = /* @__PURE__ */ _.jsx(Q0, {}), Q1 = /* @__PURE__ */ _.jsx(T1, {}), W1 = /* @__PURE__ */ _.jsx($0, {}), J1 = /* @__PURE__ */ _.jsx(I0, {}), eS = /* @__PURE__ */ _.jsx(nd, {}), tS = /* @__PURE__ */ _.jsx(es, {}), Vg = /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
  /* @__PURE__ */ _.jsx(nd, {}),
  /* @__PURE__ */ _.jsx(Gg, {}),
  /* @__PURE__ */ _.jsx(es, {})
] }), nS = /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
  /* @__PURE__ */ _.jsx(nd, {}),
  /* @__PURE__ */ _.jsx(Xb, {}),
  /* @__PURE__ */ _.jsx(es, {})
] }), aS = /* @__PURE__ */ _.jsx(v1, {}), oS = /* @__PURE__ */ _.jsx(b1, {}), iS = /* @__PURE__ */ _.jsx(g1, {}), rS = /* @__PURE__ */ _.jsx(k1, {}), lS = /* @__PURE__ */ _.jsx(Kg, {}), sS = /* @__PURE__ */ _.jsx(C1, {}), cS = /* @__PURE__ */ _.jsx(z0, {}), uS = /* @__PURE__ */ _.jsx(Y1, {}), dS = /* @__PURE__ */ _.jsx(l1, {}), mS = /* @__PURE__ */ _.jsx(_1, {}), fS = /* @__PURE__ */ _.jsx(D1, {}), Xg = /* @__PURE__ */ _.jsx(w1, {}), $g = /* @__PURE__ */ _.jsx(es, {}), _S = {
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
}, Bp = {
  sweeping: "vacuuming",
  spot_cleaning: "vacuuming",
  mopping: "mopping",
  second_cleaning: "mopping",
  // Mopping phase of "mop after vac"
  sweeping_and_mopping: "vacuuming_and_mopping",
  extra_cleaning: "vacuuming",
  initial_deep_cleaning: "vacuuming_and_mopping",
  floor_maintaining: "mopping"
}, pS = {
  cleaning: "cleaning",
  docked: "idle",
  idle: "idle",
  paused: "paused",
  returning: "returning",
  error: "error"
}, gS = "idle", hS = /* @__PURE__ */ new Set(["cleaning", "paused", "returning"]);
function Pg(n, o) {
  return n === "cleaning" || n === "paused" || n === "returning" ? !0 : hS.has(o ?? "");
}
const vS = "none", yS = {
  SHORTCUTS: "shortcuts"
}, bS = {
  WETNESS: {
    MIN: 1,
    MAX: 32
  }
}, Nl = {
  SELECT: "select",
  SWITCH: "switch",
  NUMBER: "number",
  VACUUM: "vacuum"
}, Vi = {
  SELECT_OPTION: "select_option",
  TURN_ON: "turn_on",
  TURN_OFF: "turn_off",
  SET_VALUE: "set_value",
  SET_FAN_SPEED: "set_fan_speed"
}, SS = {
  ALL: "all"
}, Gp = "Customize", $u = {
  MAP_LOCKED: "dreame-vacuum-map-locked",
  AREA_SELECTION_MODE: "dreame-vacuum-card:area_selection_mode",
  REPEAT_COUNT: "dreame-vacuum-card:repeat_count"
};
function Pu(n, o) {
  return `${n}:${o}`;
}
const Kn = {
  MODE: SS.ALL,
  WETNESS_LEVEL: 20,
  MAX_SUCTION_POWER: !1,
  SELF_CLEAN_AREA: 20,
  SELF_CLEAN_AREA_MIN: 10,
  SELF_CLEAN_AREA_MAX: 35,
  SELF_CLEAN_TIME: 25,
  SELF_CLEAN_TIME_MIN: 10,
  SELF_CLEAN_TIME_MAX: 50
};
let Au = !1;
const ye = {
  /** Enable or disable debug logging */
  setDebug: (n) => {
    Au = n;
  },
  /** Check if debug logging is enabled */
  isDebugEnabled: () => Au,
  /** Log debug message (only when debug is enabled) */
  debug: (n, ...o) => {
    Au && console.debug(`[Dreame][${n}]`, ...o);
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
function kS() {
  const n = {
    enableDebug: () => {
      ye.setDebug(!0), ye.info("Debug logging enabled");
    },
    disableDebug: () => {
      ye.setDebug(!1), ye.info("Debug logging disabled");
    },
    isDebugEnabled: () => ye.isDebugEnabled()
  };
  window.dreameVacuum = n;
}
function xS(n) {
  const o = N.useCallback(
    (m, f, p) => {
      ye.debug("HA", "Service call:", m, f, p), n.callService(m, f, p);
    },
    [n]
  ), i = N.useCallback(
    (m, f) => {
      ye.debug("HA", "Select:", m, "→", f);
      const p = {
        entity_id: m,
        option: f
      };
      o(Nl.SELECT, Vi.SELECT_OPTION, p);
    },
    [o]
  ), l = N.useCallback(
    (m, f) => {
      ye.debug("HA", "Switch:", m, "→", f ? "ON" : "OFF");
      const p = f ? Vi.TURN_ON : Vi.TURN_OFF;
      o(Nl.SWITCH, p, { entity_id: m });
    },
    [o]
  ), s = N.useCallback(
    (m, f) => {
      ye.debug("HA", "Number:", m, "→", f);
      const p = {
        entity_id: m,
        value: f
      };
      o(Nl.NUMBER, Vi.SET_VALUE, p);
    },
    [o]
  ), d = N.useCallback(
    (m, f) => {
      ye.debug("HA", "Vacuum Set fan speed:", m, "→", f), o(Nl.VACUUM, Vi.SET_FAN_SPEED, {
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
const wS = /* @__PURE__ */ new Set(["switch", "select", "number", "button", "time"]), ES = /* @__PURE__ */ new Set(["saved_map", "wifi_map"]), TS = /_room_(\d+)_/;
function fd(n, o) {
  return `${n}:${o}`;
}
function Ig(n, o, i) {
  return `${n}:${fd(o, i)}`;
}
function zS(n, o, i) {
  const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), d = [];
  for (const m of n) {
    if (m.device_id !== o || m.disabled_by || !m.translation_key || ES.has(m.translation_key) || m.unique_id.includes("_shortcut_"))
      continue;
    const f = m.entity_id.split(".")[0];
    if (!f)
      continue;
    const p = m.unique_id.match(TS);
    if (p) {
      s.set(Ig(Number(p[1]), f, m.translation_key), m.entity_id);
      continue;
    }
    const g = fd(f, m.translation_key);
    if (l.has(g)) {
      ye.warn("Duplicate companion entity ignored:", g, m.entity_id);
      continue;
    }
    l.set(g, m.entity_id);
    const v = m.entity_category ?? null;
    wS.has(f) && (v === null || v === "config") && !i.has(g) && d.push({ entityId: m.entity_id, domain: f, translationKey: m.translation_key });
  }
  return { entities: l, rooms: s, extras: d };
}
const Cu = { entities: /* @__PURE__ */ new Map(), rooms: /* @__PURE__ */ new Map(), extras: [] };
function NS(n, o) {
  const i = n?.attributes.friendly_name;
  return typeof i == "string" && i.length > 0 ? i : o.replaceAll("_", " ");
}
function AS(n, o) {
  const [i, l] = N.useState(() => ({
    vacuumEntityId: o,
    status: "loading",
    index: Cu
  })), s = N.useRef(n), d = N.useRef(!1);
  N.useEffect(() => {
    s.current = n;
  }), N.useEffect(() => {
    let g = !0, v;
    d.current = !1;
    async function y() {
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
          index: zS(T, S.device_id, G1())
        }), d.current = !1;
      } catch (S) {
        if (!g) return;
        d.current || (ye.error(
          "Entity discovery failed. Companion controls stay hidden until the entity registry can be read.",
          S
        ), d.current = !0), l({
          vacuumEntityId: o,
          status: "error",
          index: Cu
        });
      }
    }
    return y().then(async () => {
      const k = s.current.connection;
      !g || !k || (v = await k.subscribeEvents(() => {
        y();
      }, "entity_registry_updated"), g || v());
    }), () => {
      g = !1, v?.();
    };
  }, [o]);
  const m = i.vacuumEntityId === o, f = m ? i.status : "loading", p = m ? i.index : Cu;
  return N.useMemo(() => {
    const g = f === "ready";
    return {
      status: f,
      get: (v, y) => g ? p.entities.get(fd(v, y)) : void 0,
      getRoom: (v, y, k) => g ? p.rooms.get(Ig(v, y, k)) : void 0,
      extras: g ? p.extras.flatMap((v) => {
        const y = n.states[v.entityId];
        return y ? [{ ...v, friendlyName: NS(y, v.translationKey) }] : [];
      }) : []
    };
  }, [n.states, p, f]);
}
const _d = N.createContext(null);
function Xo() {
  const n = N.useContext(_d);
  if (!n)
    throw new Error("useVacuumCardContext must be used within VacuumCardProvider");
  return n;
}
function mt() {
  return Xo().hass;
}
function Pt() {
  return Xo().entity;
}
function ts() {
  return Xo().config;
}
function pd() {
  return mt().config?.unit_system?.area ?? "m²";
}
function gd() {
  return Xo().isRtl;
}
function Xn() {
  return Xo().machineState;
}
function It() {
  return Xo().deviceEntities;
}
function hd() {
  const { get: n } = It();
  return N.useMemo(() => {
    const o = {};
    for (const [i, { platform: l, key: s }] of Object.entries(Xl))
      o[i] = n(l, s);
    return o;
  }, [n]);
}
function CS(n) {
  return n === "no_go" || n === "no_mop" ? n : "zone";
}
function MS(n) {
  try {
    return CS(localStorage.getItem(n));
  } catch {
    return "zone";
  }
}
function OS(n, o) {
  try {
    localStorage.setItem(n, o);
  } catch {
  }
}
function jS(n) {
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
function RS(n, o) {
  try {
    localStorage.setItem(n, String(o));
  } catch {
  }
}
function DS(n) {
  try {
    localStorage.removeItem(n);
  } catch {
  }
}
function LS({ vacuumEntityId: n, defaultMode: o = Kn.MODE }) {
  const i = Pu($u.AREA_SELECTION_MODE, n), l = Pu($u.REPEAT_COUNT, n), [s, d] = N.useState(o), [m, f] = N.useState(
    () => MS(i)
  ), [p, g] = N.useState(/* @__PURE__ */ new Map()), [v, y] = N.useState([]), [k, S] = N.useState(!1), [T, A] = N.useState(!1), [M, j] = N.useState(!1), [Z, D] = N.useState(() => jS(l)), Y = N.useCallback((K) => {
    ye.debug("UI", "Mode changed:", K), d(K), g(/* @__PURE__ */ new Map()), y([]);
  }, []), G = N.useCallback(
    (K) => {
      ye.debug("UI", "Area selection mode changed:", K), f(K), OS(i, K), y([]);
    },
    [i]
  ), te = N.useCallback((K, $) => {
    g((F) => {
      const w = new Map(F);
      return F.has(K) ? (ye.debug("UI", "Room deselected:", { roomId: K, roomName: $ }), w.delete(K)) : (ye.debug("UI", "Room selected:", { roomId: K, roomName: $ }), w.set(K, $)), w;
    });
  }, []), X = N.useCallback((K) => {
    ye.debug("UI", "Cleaning mode modal:", K ? "opened" : "closed"), S(K);
  }, []), W = N.useCallback((K) => {
    ye.debug("UI", "Shortcuts modal:", K ? "opened" : "closed"), A(K);
  }, []), re = N.useCallback((K) => {
    ye.debug("UI", "Settings panel:", K ? "opened" : "closed"), j(K);
  }, []), _e = N.useCallback((K) => {
    ye.debug("UI", "Zones changed:", K), y(K);
  }, []), ie = N.useCallback(() => {
    D((K) => {
      const $ = K % 3 + 1;
      return RS(l, $), ye.debug("UI", "Repeat count cycled to", $), $;
    });
  }, [l]), I = N.useCallback(() => {
    D(1), DS(l), ye.debug("UI", "Repeat count reset to 1");
  }, [l]);
  return {
    selectedMode: s,
    areaSelectionMode: m,
    selectedRooms: p,
    selectedZones: v,
    modalOpened: k,
    shortcutsModalOpened: T,
    settingsPanelOpened: M,
    repeatCount: Z,
    setSelectedMode: d,
    setSelectedRooms: g,
    setSelectedZones: _e,
    setModalOpened: X,
    setShortcutsModalOpened: W,
    setSettingsPanelOpened: re,
    handleModeChange: Y,
    handleAreaSelectionModeChange: G,
    handleRoomToggle: te,
    cycleRepeatCount: ie,
    resetRepeatCount: I
  };
}
const US = {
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
    selected_label: "Selected:"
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
    strong: "Turbo",
    turbo: "Max"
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
}, YS = {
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
    selected_label: "Seçili:"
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
    strong: "Güçlü",
    turbo: "Maksimum"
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
}, Gl = {
  en: US,
  tr: YS
}, Kp = new Set(Object.keys(Gl)), ZS = {
  en: "en",
  tr: "tr"
};
function HS(n) {
  return n.trim().toLowerCase().replace(/_/g, "-");
}
function Iu(n) {
  if (!n) return "en";
  const o = HS(n);
  if (Kp.has(o)) return o;
  const i = o.split("-")[0];
  return Kp.has(i) ? i : "en";
}
function BS(n, o) {
  return Iu(n && n !== "auto" ? n : o);
}
function GS(n, o) {
  return !n || n === "auto" ? o?.trim() ? o : "en" : ZS[Iu(n)];
}
const ns = "botslab_vacuum";
function KS(n) {
  return `component.${ns}.entity.sensor.state.state.${n}`;
}
function qp(n) {
  return `component.${ns}.entity.sensor.error_code.state.${n}`;
}
function qS(n, o) {
  return `component.${ns}.entity.${n}.${o}.name`;
}
function Fg(n) {
  return n ? n.charAt(0).toUpperCase() + n.slice(1).replace(/_/g, " ") : "";
}
function $l(n, o) {
  const i = n[o];
  return typeof i == "string" && i.length > 0 ? i : null;
}
function VS(n, o) {
  return $l(n, KS(o)) ?? Fg(o);
}
function XS(n, o, i) {
  if (o && o !== "0" && o !== "unknown") {
    const l = $l(n, qp(o));
    if (l) return l;
  }
  return typeof i == "string" && i.trim() && i !== "Normal" ? i.trim() : o && o !== "0" ? $l(n, qp(o)) ?? Fg(o) : null;
}
function $S({
  resources: n,
  platform: o,
  key: i,
  friendlyName: l,
  chromeLabel: s
}) {
  const d = o === "attribute" ? null : $l(n, qS(o, i)), m = l?.trim() ? l : null;
  return d ?? m ?? s;
}
async function PS(n, o) {
  return (await n({
    type: "frontend/get_translations",
    language: o,
    category: "entity",
    integration: [ns]
  })).resources ?? {};
}
function IS(n, o) {
  return o ? Object.entries(o).reduce((i, [l, s]) => i.replace(new RegExp(`{{${l}}}`, "g"), String(s)), n) : n;
}
function Vp(n, o) {
  return o.split(".").reduce((i, l) => {
    if (i && typeof i == "object" && l in i)
      return i[l];
  }, n);
}
function FS(n = "en") {
  const o = Gl[n] || Gl.en, i = Gl.en;
  return function(s, d) {
    let m = Vp(o, s);
    return typeof m != "string" && (m = Vp(i, s)), typeof m != "string" ? (ye.warn(`Translation key not found: ${s}`), s) : IS(m, d);
  };
}
function QS(n, o) {
  return o === 0 ? n("actions.select_rooms") : n(o === 1 ? "actions.clean_rooms" : "actions.clean_rooms_plural", { count: String(o) });
}
const WS = [];
function Qg(n) {
  return WS.includes(n);
}
function Be(n) {
  const o = N.useContext(_d), i = n ?? o?.language ?? "en", l = N.useMemo(() => FS(i), [i]);
  return {
    t: l,
    getRoomCountTranslation: (s) => QS(l, s)
  };
}
function JS(n, o, i, l) {
  if (![n, o, i, l].every((f) => Number.isFinite(f) && f > 0))
    return null;
  const s = Math.min(n / i, o / l), d = i * s, m = l * s;
  return { left: (n - d) / 2, top: (o - m) / 2, width: d, height: m };
}
const Xp = 5e4;
function vd(n, o, i, l) {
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
  if (p.some((A) => !Number.isFinite(A.x) || !Number.isFinite(A.y)))
    return { ok: !1, reason: "invalid_coordinates" };
  const g = Math.round(Math.min(...p.map((A) => A.x))), v = Math.round(Math.min(...p.map((A) => A.y))), y = Math.round(Math.max(...p.map((A) => A.x))), k = Math.round(Math.max(...p.map((A) => A.y))), S = y - g, T = k - v;
  return S <= 0 || T <= 0 || S > Xp || T > Xp ? { ok: !1, reason: "unsafe_zone" } : { ok: !0, zone: { x1: g, y1: v, x2: y, y2: k } };
}
function ek(n, o, i, l) {
  const s = [];
  for (const d of n) {
    const m = vd(d, o, i, l);
    if (!m.ok) return m;
    s.push([m.zone.x1, m.zone.y1, m.zone.x2, m.zone.y2]);
  }
  return { ok: !0, zones: s };
}
async function Sa(n, o, i, l, s, d) {
  try {
    return await n.callService(o, i, l), !0;
  } catch (m) {
    return ye.error(`Service call failed: ${o}.${i}`, m), s && d && s(d), !1;
  }
}
function tk({
  hass: n,
  entityId: o,
  mapEntityId: i,
  mapTransform: l,
  onSuccess: s,
  onError: d
}) {
  const { t: m } = Be(), f = N.useCallback(async () => {
    ye.debug("Vacuum", "Start full clean", o), await Sa(
      n,
      "vacuum",
      "start",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.starting_full_clean"));
  }, [n, o, s, d, m]), p = N.useCallback(async () => {
    ye.debug("Vacuum", "Resume", o), await Sa(
      n,
      "vacuum",
      "start",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.resuming"));
  }, [n, o, s, d, m]), g = N.useCallback(async () => {
    ye.debug("Vacuum", "Pause", o), await Sa(
      n,
      "vacuum",
      "pause",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.pausing_vacuum"));
  }, [n, o, s, d, m]), v = N.useCallback(
    async (M = "stop_and_dock") => {
      ye.debug("Vacuum", "Stop & Return to dock", { entityId: o }), await Sa(
        n,
        "vacuum",
        "return_to_base",
        { entity_id: o },
        d,
        m("errors.service_call_failed")
      ) && s?.(m("toast.stopping_and_docking"));
    },
    [n, o, s, d, m]
  ), y = N.useCallback(async () => {
    ye.debug("Vacuum", "Return to dock", o), await Sa(
      n,
      "vacuum",
      "return_to_base",
      { entity_id: o },
      d,
      m("errors.service_call_failed")
    ) && s?.(m("toast.vacuum_docking"));
  }, [n, o, s, d, m]), k = N.useCallback(
    async (M, j, Z = 1, D) => {
      ye.debug("Vacuum", "Clean segments", { entityId: o, segments: M, count: j, repeats: Z, roomsConfig: D });
      const Y = {
        entity_id: o,
        room_ids: M,
        repeat_times: Z
      };
      D && Object.keys(D).length > 0 && (Y.rooms_config = D), await Sa(
        n,
        "botslab_vacuum",
        "clean_rooms",
        Y,
        d,
        m("errors.service_call_failed")
      ) && s?.(m(j === 1 ? "toast.starting_room_clean" : "toast.starting_room_clean_plural", { count: String(j) }));
    },
    [n, o, s, d, m]
  ), S = N.useCallback(
    async (M, j, Z, D = 1) => {
      ye.debug("Vacuum", "Clean zones - input:", {
        uiZones: M,
        imageWidth: j,
        imageHeight: Z,
        mapEntityId: i,
        repeats: D,
        transformSource: l?.source
      });
      const Y = ek(M, l, j, Z);
      if (!Y.ok) {
        ye.warn("Vacuum", "Zone conversion blocked", {
          reason: Y.reason,
          mapEntityId: i,
          transformSource: l?.source
        }), d?.(m("errors.map_transform_unavailable"));
        return;
      }
      ye.debug("Vacuum", "Clean zones - converted:", Y.zones), await Sa(
        n,
        "botslab_vacuum",
        "clean_zone",
        {
          entity_id: o,
          zones: Y.zones,
          repeat_times: D
        },
        d,
        m("errors.service_call_failed")
      ) && s?.(m("toast.starting_zone_clean"));
    },
    [n, o, i, l, s, d, m]
  ), T = N.useCallback(
    async (M, j, Z, D) => {
      if (M.length === 0)
        return d?.(m("toast.select_zone_first")), !1;
      for (const Y of M) {
        const G = vd(Y, l, j, Z);
        if (!G.ok)
          return d?.(m("errors.map_transform_unavailable")), !1;
        if (!await Sa(
          n,
          "botslab_vacuum",
          "add_no_go_zone",
          {
            entity_id: o,
            zone_type: D,
            x1: G.zone.x1,
            y1: G.zone.y1,
            x2: G.zone.x2,
            y2: G.zone.y2
          },
          d,
          m("errors.service_call_failed")
        )) return !1;
      }
      return s?.(m(D === "mop" ? "toast.no_mop_zone_saved" : "toast.zone_saved")), !0;
    },
    [n, o, l, s, d, m]
  ), A = N.useCallback(
    async (M, j, Z, D, Y, G = 1, te) => {
      switch (ye.debug("Vacuum", "Handle clean", {
        mode: M,
        selectedRooms: Array.from(j.entries()),
        selectedZones: Z,
        imageWidth: D,
        imageHeight: Y,
        repeats: G,
        roomsConfig: te
      }), M) {
        case "all":
          await f();
          break;
        case "room":
          j.size > 0 ? await k(Array.from(j.keys()), j.size, G, te) : (ye.debug("Vacuum", "No rooms selected"), s?.(m("toast.select_rooms_first")));
          break;
        case "zone":
          Z.length > 0 && D && Y ? await S(Z, D, Y, G) : Z.length > 0 ? (ye.debug("Vacuum", "Zones selected but no image dimensions"), s?.(m("toast.cannot_determine_map"))) : (ye.debug("Vacuum", "No zone selected"), s?.(m("toast.select_zone_first")));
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
    handleDock: y,
    handleCleanSegments: k,
    handleCleanZone: S,
    handleSaveNoGoZone: T,
    handleClean: A
  };
}
function nk(n = 3e3) {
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
const ak = /* @__PURE__ */ new Set(["unknown", "unavailable", "none"]);
function Wg(n) {
  return ak.has(n.trim().toLowerCase());
}
function xn(n) {
  return Array.isArray(n) ? n.filter((o) => typeof o == "string" && !Wg(o)) : [];
}
function Jg(n, o) {
  return n.length === o.length && n.every((i, l) => i === o[l]);
}
function eh(n) {
  const o = xn(n.selectOptions);
  if (o.length > 0)
    return { options: o, clicksEnabled: !0, rememberedOptions: o };
  const i = n.rememberedOptions.length > 0 ? [...n.rememberedOptions] : xn(n.attributeList);
  return { options: i, clicksEnabled: !1, rememberedOptions: i };
}
function ok(n) {
  const o = eh(n);
  if (n.cleaning) {
    const i = xn(n.fanSpeedList);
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
function ar(n) {
  return n ? {
    value: Wg(n.state) ? null : n.state,
    options: xn(n.attributes.options)
  } : { value: null, options: [] };
}
function dn(n, o) {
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
function At(n) {
  return n.trim().toLowerCase().replace(/[\s-]+/g, "_");
}
function qn(n) {
  return n.trim().split(/[_\s-]+/).filter(Boolean).map((o) => o.charAt(0).toUpperCase() + o.slice(1).toLowerCase()).join(" ");
}
const $p = {
  sweeping_and_mopping: "cleaning_mode_button.vac_and_mop",
  mopping_after_sweeping: "cleaning_mode_button.mop_after_vac",
  sweeping: "cleaning_mode_button.vacuum",
  mopping: "cleaning_mode_button.mop",
  customize: "customize.title"
}, ik = {
  sweeping_and_mopping: "Vac & Mop",
  mopping_after_sweeping: "Mop after Vac",
  sweeping: "Vac",
  mopping: "Mop",
  customize: "Customize"
};
function th(n, o) {
  const i = At(n);
  return o && $p[i] ? o($p[i]) : ik[i] ?? qn(n);
}
const rk = {
  quiet: { key: "suction_levels.quiet", fallback: "Quiet" },
  silent: { key: "suction_levels.quiet", fallback: "Quiet" },
  standard: { key: "suction_levels.standard", fallback: "Standard" },
  strong: { key: "suction_levels.strong", fallback: "Turbo" },
  turbo: { key: "suction_levels.turbo", fallback: "Max" }
};
function nh(n, o) {
  const i = rk[At(n)];
  return i ? o ? o(i.key) : i.fallback : qn(n);
}
function ah(n) {
  switch (At(n)) {
    case "sweeping":
      return eS;
    case "mopping":
      return tS;
    case "sweeping_and_mopping":
      return Vg;
    case "mopping_after_sweeping":
      return nS;
    case "customize":
      return Xg;
    default:
      return "";
  }
}
function oh(n) {
  switch (At(n)) {
    case "quiet":
    case "silent":
      return aS;
    case "standard":
      return oS;
    case "strong":
      return iS;
    case "turbo":
      return rS;
    default:
      return "";
  }
}
function lk(n) {
  switch (At(n)) {
    case "quick":
      return uS;
    case "standard":
      return dS;
    case "intensive":
      return mS;
    case "deep":
      return fS;
    default:
      return "";
  }
}
function sk(n) {
  switch (At(n)) {
    case "by_area":
      return lS;
    case "by_time":
      return sS;
    case "by_room":
      return cS;
    default:
      return "⚙️";
  }
}
function ck(n) {
  return $g;
}
function uk(n, o) {
  const i = At(n);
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
function dk(n) {
  return $g;
}
function mk(n, o) {
  const i = At(n);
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
function V(n, o, i) {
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
    for (let y = 0; y < v.length; y++) {
      const k = v[y];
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
class Go extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class ih extends Error {
  constructor(o) {
    super(`Encountered unidirectional transform during encode: ${o}`), this.name = "ZodEncodeError";
  }
}
const rh = {};
function wa(n) {
  return rh;
}
function lh(n) {
  const o = Object.values(n).filter((l) => typeof l == "number");
  return Object.entries(n).filter(([l, s]) => o.indexOf(+l) === -1).map(([l, s]) => s);
}
function Fu(n, o) {
  return typeof o == "bigint" ? o.toString() : o;
}
function yd(n) {
  return {
    get value() {
      {
        const o = n();
        return Object.defineProperty(this, "value", { value: o }), o;
      }
    }
  };
}
function bd(n) {
  return n == null;
}
function Sd(n) {
  const o = n.startsWith("^") ? 1 : 0, i = n.endsWith("$") ? n.length - 1 : n.length;
  return n.slice(o, i);
}
function fk(n, o) {
  const i = (n.toString().split(".")[1] || "").length, l = o.toString();
  let s = (l.split(".")[1] || "").length;
  if (s === 0 && /\d?e-\d?/.test(l)) {
    const p = l.match(/\d?e-(\d?)/);
    p?.[1] && (s = Number.parseInt(p[1]));
  }
  const d = i > s ? i : s, m = Number.parseInt(n.toFixed(d).replace(".", "")), f = Number.parseInt(o.toFixed(d).replace(".", ""));
  return m % f / 10 ** d;
}
const Pp = /* @__PURE__ */ Symbol("evaluating");
function qe(n, o, i) {
  let l;
  Object.defineProperty(n, o, {
    get() {
      if (l !== Pp)
        return l === void 0 && (l = Pp, l = i()), l;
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
function za(...n) {
  const o = {};
  for (const i of n) {
    const l = Object.getOwnPropertyDescriptors(i);
    Object.assign(o, l);
  }
  return Object.defineProperties({}, o);
}
function Ip(n) {
  return JSON.stringify(n);
}
function _k(n) {
  return n.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const sh = "captureStackTrace" in Error ? Error.captureStackTrace : (...n) => {
};
function Pl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
const pk = yd(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const n = Function;
    return new n(""), !0;
  } catch {
    return !1;
  }
});
function Ko(n) {
  if (Pl(n) === !1)
    return !1;
  const o = n.constructor;
  if (o === void 0 || typeof o != "function")
    return !0;
  const i = o.prototype;
  return !(Pl(i) === !1 || Object.prototype.hasOwnProperty.call(i, "isPrototypeOf") === !1);
}
function ch(n) {
  return Ko(n) ? { ...n } : Array.isArray(n) ? [...n] : n;
}
const gk = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function qo(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Na(n, o, i) {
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
function hk(n) {
  return Object.keys(n).filter((o) => n[o]._zod.optin === "optional" && n[o]._zod.optout === "optional");
}
const vk = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function yk(n, o) {
  const i = n._zod.def, l = i.checks;
  if (l && l.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const d = za(n._zod.def, {
    get shape() {
      const m = {};
      for (const f in o) {
        if (!(f in i.shape))
          throw new Error(`Unrecognized key: "${f}"`);
        o[f] && (m[f] = i.shape[f]);
      }
      return Qa(this, "shape", m), m;
    },
    checks: []
  });
  return Na(n, d);
}
function bk(n, o) {
  const i = n._zod.def, l = i.checks;
  if (l && l.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const d = za(n._zod.def, {
    get shape() {
      const m = { ...n._zod.def.shape };
      for (const f in o) {
        if (!(f in i.shape))
          throw new Error(`Unrecognized key: "${f}"`);
        o[f] && delete m[f];
      }
      return Qa(this, "shape", m), m;
    },
    checks: []
  });
  return Na(n, d);
}
function Sk(n, o) {
  if (!Ko(o))
    throw new Error("Invalid input to extend: expected a plain object");
  const i = n._zod.def.checks;
  if (i && i.length > 0) {
    const d = n._zod.def.shape;
    for (const m in o)
      if (Object.getOwnPropertyDescriptor(d, m) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const s = za(n._zod.def, {
    get shape() {
      const d = { ...n._zod.def.shape, ...o };
      return Qa(this, "shape", d), d;
    }
  });
  return Na(n, s);
}
function kk(n, o) {
  if (!Ko(o))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const i = za(n._zod.def, {
    get shape() {
      const l = { ...n._zod.def.shape, ...o };
      return Qa(this, "shape", l), l;
    }
  });
  return Na(n, i);
}
function xk(n, o) {
  const i = za(n._zod.def, {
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
  return Na(n, i);
}
function wk(n, o, i) {
  const s = o._zod.def.checks;
  if (s && s.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  const m = za(o._zod.def, {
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
      return Qa(this, "shape", p), p;
    },
    checks: []
  });
  return Na(o, m);
}
function Ek(n, o, i) {
  const l = za(o._zod.def, {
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
      return Qa(this, "shape", d), d;
    }
  });
  return Na(o, l);
}
function Ho(n, o = 0) {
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
function Ea(n, o, i) {
  const l = { ...n, path: n.path ?? [] };
  if (!n.message) {
    const s = Al(n.inst?._zod.def?.error?.(n)) ?? Al(o?.error?.(n)) ?? Al(i.customError?.(n)) ?? Al(i.localeError?.(n)) ?? "Invalid input";
    l.message = s;
  }
  return delete l.inst, delete l.continue, o?.reportInput || delete l.input, l;
}
function kd(n) {
  return Array.isArray(n) ? "array" : typeof n == "string" ? "string" : "unknown";
}
function Wi(...n) {
  const [o, i, l] = n;
  return typeof o == "string" ? {
    message: o,
    code: "custom",
    input: i,
    inst: l
  } : { ...o };
}
const uh = (n, o) => {
  n.name = "$ZodError", Object.defineProperty(n, "_zod", {
    value: n._zod,
    enumerable: !1
  }), Object.defineProperty(n, "issues", {
    value: o,
    enumerable: !1
  }), n.message = JSON.stringify(o, Fu, 2), Object.defineProperty(n, "toString", {
    value: () => n.message,
    enumerable: !1
  });
}, dh = V("$ZodError", uh), mh = V("$ZodError", uh, { Parent: Error });
function Tk(n, o = (i) => i.message) {
  const i = {}, l = [];
  for (const s of n.issues)
    s.path.length > 0 ? (i[s.path[0]] = i[s.path[0]] || [], i[s.path[0]].push(o(s))) : l.push(o(s));
  return { formErrors: l, fieldErrors: i };
}
function zk(n, o = (i) => i.message) {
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
const xd = (n) => (o, i, l, s) => {
  const d = l ? Object.assign(l, { async: !1 }) : { async: !1 }, m = o._zod.run({ value: i, issues: [] }, d);
  if (m instanceof Promise)
    throw new Go();
  if (m.issues.length) {
    const f = new (s?.Err ?? n)(m.issues.map((p) => Ea(p, d, wa())));
    throw sh(f, s?.callee), f;
  }
  return m.value;
}, wd = (n) => async (o, i, l, s) => {
  const d = l ? Object.assign(l, { async: !0 }) : { async: !0 };
  let m = o._zod.run({ value: i, issues: [] }, d);
  if (m instanceof Promise && (m = await m), m.issues.length) {
    const f = new (s?.Err ?? n)(m.issues.map((p) => Ea(p, d, wa())));
    throw sh(f, s?.callee), f;
  }
  return m.value;
}, as = (n) => (o, i, l) => {
  const s = l ? { ...l, async: !1 } : { async: !1 }, d = o._zod.run({ value: i, issues: [] }, s);
  if (d instanceof Promise)
    throw new Go();
  return d.issues.length ? {
    success: !1,
    error: new (n ?? dh)(d.issues.map((m) => Ea(m, s, wa())))
  } : { success: !0, data: d.value };
}, Nk = /* @__PURE__ */ as(mh), os = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { async: !0 }) : { async: !0 };
  let d = o._zod.run({ value: i, issues: [] }, s);
  return d instanceof Promise && (d = await d), d.issues.length ? {
    success: !1,
    error: new n(d.issues.map((m) => Ea(m, s, wa())))
  } : { success: !0, data: d.value };
}, Ak = /* @__PURE__ */ os(mh), Ck = (n) => (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return xd(n)(o, i, s);
}, Mk = (n) => (o, i, l) => xd(n)(o, i, l), Ok = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return wd(n)(o, i, s);
}, jk = (n) => async (o, i, l) => wd(n)(o, i, l), Rk = (n) => (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return as(n)(o, i, s);
}, Dk = (n) => (o, i, l) => as(n)(o, i, l), Lk = (n) => async (o, i, l) => {
  const s = l ? Object.assign(l, { direction: "backward" }) : { direction: "backward" };
  return os(n)(o, i, s);
}, Uk = (n) => async (o, i, l) => os(n)(o, i, l), Yk = /^[cC][^\s-]{8,}$/, Zk = /^[0-9a-z]+$/, Hk = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Bk = /^[0-9a-vA-V]{20}$/, Gk = /^[A-Za-z0-9]{27}$/, Kk = /^[a-zA-Z0-9_-]{21}$/, qk = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Vk = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Fp = (n) => n ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Xk = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, $k = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Pk() {
  return new RegExp($k, "u");
}
const Ik = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Fk = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Qk = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Wk = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Jk = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, fh = /^[A-Za-z0-9_-]*$/, ex = /^\+[1-9]\d{6,14}$/, _h = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", tx = /* @__PURE__ */ new RegExp(`^${_h}$`);
function ph(n) {
  const o = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof n.precision == "number" ? n.precision === -1 ? `${o}` : n.precision === 0 ? `${o}:[0-5]\\d` : `${o}:[0-5]\\d\\.\\d{${n.precision}}` : `${o}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function nx(n) {
  return new RegExp(`^${ph(n)}$`);
}
function ax(n) {
  const o = ph({ precision: n.precision }), i = ["Z"];
  n.local && i.push(""), n.offset && i.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const l = `${o}(?:${i.join("|")})`;
  return new RegExp(`^${_h}T(?:${l})$`);
}
const ox = (n) => {
  const o = n ? `[\\s\\S]{${n?.minimum ?? 0},${n?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${o}$`);
}, ix = /^-?\d+$/, gh = /^-?\d+(?:\.\d+)?$/, rx = /^[^A-Z]*$/, lx = /^[^a-z]*$/, Ut = /* @__PURE__ */ V("$ZodCheck", (n, o) => {
  var i;
  n._zod ?? (n._zod = {}), n._zod.def = o, (i = n._zod).onattach ?? (i.onattach = []);
}), hh = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, vh = /* @__PURE__ */ V("$ZodCheckLessThan", (n, o) => {
  Ut.init(n, o);
  const i = hh[typeof o.value];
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
}), yh = /* @__PURE__ */ V("$ZodCheckGreaterThan", (n, o) => {
  Ut.init(n, o);
  const i = hh[typeof o.value];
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
}), sx = /* @__PURE__ */ V("$ZodCheckMultipleOf", (n, o) => {
  Ut.init(n, o), n._zod.onattach.push((i) => {
    var l;
    (l = i._zod.bag).multipleOf ?? (l.multipleOf = o.value);
  }), n._zod.check = (i) => {
    if (typeof i.value != typeof o.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof i.value == "bigint" ? i.value % o.value === BigInt(0) : fk(i.value, o.value) === 0) || i.issues.push({
      origin: typeof i.value,
      code: "not_multiple_of",
      divisor: o.value,
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), cx = /* @__PURE__ */ V("$ZodCheckNumberFormat", (n, o) => {
  Ut.init(n, o), o.format = o.format || "float64";
  const i = o.format?.includes("int"), l = i ? "int" : "number", [s, d] = vk[o.format];
  n._zod.onattach.push((m) => {
    const f = m._zod.bag;
    f.format = o.format, f.minimum = s, f.maximum = d, i && (f.pattern = ix);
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
}), ux = /* @__PURE__ */ V("$ZodCheckMaxLength", (n, o) => {
  var i;
  Ut.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !bd(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    o.maximum < s && (l._zod.bag.maximum = o.maximum);
  }), n._zod.check = (l) => {
    const s = l.value;
    if (s.length <= o.maximum)
      return;
    const m = kd(s);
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
}), dx = /* @__PURE__ */ V("$ZodCheckMinLength", (n, o) => {
  var i;
  Ut.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !bd(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    o.minimum > s && (l._zod.bag.minimum = o.minimum);
  }), n._zod.check = (l) => {
    const s = l.value;
    if (s.length >= o.minimum)
      return;
    const m = kd(s);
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
}), mx = /* @__PURE__ */ V("$ZodCheckLengthEquals", (n, o) => {
  var i;
  Ut.init(n, o), (i = n._zod.def).when ?? (i.when = (l) => {
    const s = l.value;
    return !bd(s) && s.length !== void 0;
  }), n._zod.onattach.push((l) => {
    const s = l._zod.bag;
    s.minimum = o.length, s.maximum = o.length, s.length = o.length;
  }), n._zod.check = (l) => {
    const s = l.value, d = s.length;
    if (d === o.length)
      return;
    const m = kd(s), f = d > o.length;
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
}), is = /* @__PURE__ */ V("$ZodCheckStringFormat", (n, o) => {
  var i, l;
  Ut.init(n, o), n._zod.onattach.push((s) => {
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
}), fx = /* @__PURE__ */ V("$ZodCheckRegex", (n, o) => {
  is.init(n, o), n._zod.check = (i) => {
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
}), _x = /* @__PURE__ */ V("$ZodCheckLowerCase", (n, o) => {
  o.pattern ?? (o.pattern = rx), is.init(n, o);
}), px = /* @__PURE__ */ V("$ZodCheckUpperCase", (n, o) => {
  o.pattern ?? (o.pattern = lx), is.init(n, o);
}), gx = /* @__PURE__ */ V("$ZodCheckIncludes", (n, o) => {
  Ut.init(n, o);
  const i = qo(o.includes), l = new RegExp(typeof o.position == "number" ? `^.{${o.position}}${i}` : i);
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
}), hx = /* @__PURE__ */ V("$ZodCheckStartsWith", (n, o) => {
  Ut.init(n, o);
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
}), vx = /* @__PURE__ */ V("$ZodCheckEndsWith", (n, o) => {
  Ut.init(n, o);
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
}), yx = /* @__PURE__ */ V("$ZodCheckOverwrite", (n, o) => {
  Ut.init(n, o), n._zod.check = (i) => {
    i.value = o.tx(i.value);
  };
});
class bx {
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
const Sx = {
  major: 4,
  minor: 3,
  patch: 6
}, nt = /* @__PURE__ */ V("$ZodType", (n, o) => {
  var i;
  n ?? (n = {}), n._zod.def = o, n._zod.bag = n._zod.bag || {}, n._zod.version = Sx;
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
      let g = Ho(m), v;
      for (const y of f) {
        if (y._zod.def.when) {
          if (!y._zod.def.when(m))
            continue;
        } else if (g)
          continue;
        const k = m.issues.length, S = y._zod.check(m);
        if (S instanceof Promise && p?.async === !1)
          throw new Go();
        if (v || S instanceof Promise)
          v = (v ?? Promise.resolve()).then(async () => {
            await S, m.issues.length !== k && (g || (g = Ho(m, k)));
          });
        else {
          if (m.issues.length === k)
            continue;
          g || (g = Ho(m, k));
        }
      }
      return v ? v.then(() => m) : m;
    }, d = (m, f, p) => {
      if (Ho(m))
        return m.aborted = !0, m;
      const g = s(f, l, p);
      if (g instanceof Promise) {
        if (p.async === !1)
          throw new Go();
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
          throw new Go();
        return p.then((g) => s(g, l, f));
      }
      return s(p, l, f);
    };
  }
  qe(n, "~standard", () => ({
    validate: (s) => {
      try {
        const d = Nk(n, s);
        return d.success ? { value: d.data } : { issues: d.error?.issues };
      } catch {
        return Ak(n, s).then((m) => m.success ? { value: m.data } : { issues: m.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), Ed = /* @__PURE__ */ V("$ZodString", (n, o) => {
  nt.init(n, o), n._zod.pattern = [...n?._zod.bag?.patterns ?? []].pop() ?? ox(n._zod.bag), n._zod.parse = (i, l) => {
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
}), We = /* @__PURE__ */ V("$ZodStringFormat", (n, o) => {
  is.init(n, o), Ed.init(n, o);
}), kx = /* @__PURE__ */ V("$ZodGUID", (n, o) => {
  o.pattern ?? (o.pattern = Vk), We.init(n, o);
}), xx = /* @__PURE__ */ V("$ZodUUID", (n, o) => {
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
    o.pattern ?? (o.pattern = Fp(l));
  } else
    o.pattern ?? (o.pattern = Fp());
  We.init(n, o);
}), wx = /* @__PURE__ */ V("$ZodEmail", (n, o) => {
  o.pattern ?? (o.pattern = Xk), We.init(n, o);
}), Ex = /* @__PURE__ */ V("$ZodURL", (n, o) => {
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
}), Tx = /* @__PURE__ */ V("$ZodEmoji", (n, o) => {
  o.pattern ?? (o.pattern = Pk()), We.init(n, o);
}), zx = /* @__PURE__ */ V("$ZodNanoID", (n, o) => {
  o.pattern ?? (o.pattern = Kk), We.init(n, o);
}), Nx = /* @__PURE__ */ V("$ZodCUID", (n, o) => {
  o.pattern ?? (o.pattern = Yk), We.init(n, o);
}), Ax = /* @__PURE__ */ V("$ZodCUID2", (n, o) => {
  o.pattern ?? (o.pattern = Zk), We.init(n, o);
}), Cx = /* @__PURE__ */ V("$ZodULID", (n, o) => {
  o.pattern ?? (o.pattern = Hk), We.init(n, o);
}), Mx = /* @__PURE__ */ V("$ZodXID", (n, o) => {
  o.pattern ?? (o.pattern = Bk), We.init(n, o);
}), Ox = /* @__PURE__ */ V("$ZodKSUID", (n, o) => {
  o.pattern ?? (o.pattern = Gk), We.init(n, o);
}), jx = /* @__PURE__ */ V("$ZodISODateTime", (n, o) => {
  o.pattern ?? (o.pattern = ax(o)), We.init(n, o);
}), Rx = /* @__PURE__ */ V("$ZodISODate", (n, o) => {
  o.pattern ?? (o.pattern = tx), We.init(n, o);
}), Dx = /* @__PURE__ */ V("$ZodISOTime", (n, o) => {
  o.pattern ?? (o.pattern = nx(o)), We.init(n, o);
}), Lx = /* @__PURE__ */ V("$ZodISODuration", (n, o) => {
  o.pattern ?? (o.pattern = qk), We.init(n, o);
}), Ux = /* @__PURE__ */ V("$ZodIPv4", (n, o) => {
  o.pattern ?? (o.pattern = Ik), We.init(n, o), n._zod.bag.format = "ipv4";
}), Yx = /* @__PURE__ */ V("$ZodIPv6", (n, o) => {
  o.pattern ?? (o.pattern = Fk), We.init(n, o), n._zod.bag.format = "ipv6", n._zod.check = (i) => {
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
}), Zx = /* @__PURE__ */ V("$ZodCIDRv4", (n, o) => {
  o.pattern ?? (o.pattern = Qk), We.init(n, o);
}), Hx = /* @__PURE__ */ V("$ZodCIDRv6", (n, o) => {
  o.pattern ?? (o.pattern = Wk), We.init(n, o), n._zod.check = (i) => {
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
function bh(n) {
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
const Bx = /* @__PURE__ */ V("$ZodBase64", (n, o) => {
  o.pattern ?? (o.pattern = Jk), We.init(n, o), n._zod.bag.contentEncoding = "base64", n._zod.check = (i) => {
    bh(i.value) || i.issues.push({
      code: "invalid_format",
      format: "base64",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
});
function Gx(n) {
  if (!fh.test(n))
    return !1;
  const o = n.replace(/[-_]/g, (l) => l === "-" ? "+" : "/"), i = o.padEnd(Math.ceil(o.length / 4) * 4, "=");
  return bh(i);
}
const Kx = /* @__PURE__ */ V("$ZodBase64URL", (n, o) => {
  o.pattern ?? (o.pattern = fh), We.init(n, o), n._zod.bag.contentEncoding = "base64url", n._zod.check = (i) => {
    Gx(i.value) || i.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), qx = /* @__PURE__ */ V("$ZodE164", (n, o) => {
  o.pattern ?? (o.pattern = ex), We.init(n, o);
});
function Vx(n, o = null) {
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
const Xx = /* @__PURE__ */ V("$ZodJWT", (n, o) => {
  We.init(n, o), n._zod.check = (i) => {
    Vx(i.value, o.alg) || i.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: i.value,
      inst: n,
      continue: !o.abort
    });
  };
}), Sh = /* @__PURE__ */ V("$ZodNumber", (n, o) => {
  nt.init(n, o), n._zod.pattern = n._zod.bag.pattern ?? gh, n._zod.parse = (i, l) => {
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
}), $x = /* @__PURE__ */ V("$ZodNumberFormat", (n, o) => {
  cx.init(n, o), Sh.init(n, o);
}), Px = /* @__PURE__ */ V("$ZodUnknown", (n, o) => {
  nt.init(n, o), n._zod.parse = (i) => i;
}), Ix = /* @__PURE__ */ V("$ZodNever", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => (i.issues.push({
    expected: "never",
    code: "invalid_type",
    input: i.value,
    inst: n
  }), i);
});
function Qp(n, o, i) {
  n.issues.length && o.issues.push(...Bo(i, n.issues)), o.value[i] = n.value;
}
const Fx = /* @__PURE__ */ V("$ZodArray", (n, o) => {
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
      p instanceof Promise ? d.push(p.then((g) => Qp(g, i, m))) : Qp(p, i, m);
    }
    return d.length ? Promise.all(d).then(() => i) : i;
  };
});
function Il(n, o, i, l, s) {
  if (n.issues.length) {
    if (s && !(i in l))
      return;
    o.issues.push(...Bo(i, n.issues));
  }
  n.value === void 0 ? i in l && (o.value[i] = void 0) : o.value[i] = n.value;
}
function kh(n) {
  const o = Object.keys(n.shape);
  for (const l of o)
    if (!n.shape?.[l]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${l}": expected a Zod schema`);
  const i = hk(n.shape);
  return {
    ...n,
    keys: o,
    keySet: new Set(o),
    numKeys: o.length,
    optionalKeys: new Set(i)
  };
}
function xh(n, o, i, l, s, d) {
  const m = [], f = s.keySet, p = s.catchall._zod, g = p.def.type, v = p.optout === "optional";
  for (const y in o) {
    if (f.has(y))
      continue;
    if (g === "never") {
      m.push(y);
      continue;
    }
    const k = p.run({ value: o[y], issues: [] }, l);
    k instanceof Promise ? n.push(k.then((S) => Il(S, i, y, o, v))) : Il(k, i, y, o, v);
  }
  return m.length && i.issues.push({
    code: "unrecognized_keys",
    keys: m,
    input: o,
    inst: d
  }), n.length ? Promise.all(n).then(() => i) : i;
}
const Qx = /* @__PURE__ */ V("$ZodObject", (n, o) => {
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
  const l = yd(() => kh(o));
  qe(n._zod, "propValues", () => {
    const f = o.shape, p = {};
    for (const g in f) {
      const v = f[g]._zod;
      if (v.values) {
        p[g] ?? (p[g] = /* @__PURE__ */ new Set());
        for (const y of v.values)
          p[g].add(y);
      }
    }
    return p;
  });
  const s = Pl, d = o.catchall;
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
    const v = [], y = m.shape;
    for (const k of m.keys) {
      const S = y[k], T = S._zod.optout === "optional", A = S._zod.run({ value: g[k], issues: [] }, p);
      A instanceof Promise ? v.push(A.then((M) => Il(M, f, k, g, T))) : Il(A, f, k, g, T);
    }
    return d ? xh(v, g, f, p, l.value, n) : v.length ? Promise.all(v).then(() => f) : f;
  };
}), Wx = /* @__PURE__ */ V("$ZodObjectJIT", (n, o) => {
  Qx.init(n, o);
  const i = n._zod.parse, l = yd(() => kh(o)), s = (k) => {
    const S = new bx(["shape", "payload", "ctx"]), T = l.value, A = (D) => {
      const Y = Ip(D);
      return `shape[${Y}]._zod.run({ value: input[${Y}], issues: [] }, ctx)`;
    };
    S.write("const input = payload.value;");
    const M = /* @__PURE__ */ Object.create(null);
    let j = 0;
    for (const D of T.keys)
      M[D] = `key_${j++}`;
    S.write("const newResult = {};");
    for (const D of T.keys) {
      const Y = M[D], G = Ip(D), X = k[D]?._zod?.optout === "optional";
      S.write(`const ${Y} = ${A(D)};`), X ? S.write(`
        if (${Y}.issues.length) {
          if (${G} in input) {
            payload.issues = payload.issues.concat(${Y}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${G}, ...iss.path] : [${G}]
            })));
          }
        }
        
        if (${Y}.value === undefined) {
          if (${G} in input) {
            newResult[${G}] = undefined;
          }
        } else {
          newResult[${G}] = ${Y}.value;
        }
        
      `) : S.write(`
        if (${Y}.issues.length) {
          payload.issues = payload.issues.concat(${Y}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${G}, ...iss.path] : [${G}]
          })));
        }
        
        if (${Y}.value === undefined) {
          if (${G} in input) {
            newResult[${G}] = undefined;
          }
        } else {
          newResult[${G}] = ${Y}.value;
        }
        
      `);
    }
    S.write("payload.value = newResult;"), S.write("return payload;");
    const Z = S.compile();
    return (D, Y) => Z(k, D, Y);
  };
  let d;
  const m = Pl, f = !rh.jitless, g = f && pk.value, v = o.catchall;
  let y;
  n._zod.parse = (k, S) => {
    y ?? (y = l.value);
    const T = k.value;
    return m(T) ? f && g && S?.async === !1 && S.jitless !== !0 ? (d || (d = s(o.shape)), k = d(k, S), v ? xh([], T, k, S, y, n) : k) : i(k, S) : (k.issues.push({
      expected: "object",
      code: "invalid_type",
      input: T,
      inst: n
    }), k);
  };
});
function Wp(n, o, i, l) {
  for (const d of n)
    if (d.issues.length === 0)
      return o.value = d.value, o;
  const s = n.filter((d) => !Ho(d));
  return s.length === 1 ? (o.value = s[0].value, s[0]) : (o.issues.push({
    code: "invalid_union",
    input: o.value,
    inst: i,
    errors: n.map((d) => d.issues.map((m) => Ea(m, l, wa())))
  }), o);
}
const Jx = /* @__PURE__ */ V("$ZodUnion", (n, o) => {
  nt.init(n, o), qe(n._zod, "optin", () => o.options.some((s) => s._zod.optin === "optional") ? "optional" : void 0), qe(n._zod, "optout", () => o.options.some((s) => s._zod.optout === "optional") ? "optional" : void 0), qe(n._zod, "values", () => {
    if (o.options.every((s) => s._zod.values))
      return new Set(o.options.flatMap((s) => Array.from(s._zod.values)));
  }), qe(n._zod, "pattern", () => {
    if (o.options.every((s) => s._zod.pattern)) {
      const s = o.options.map((d) => d._zod.pattern);
      return new RegExp(`^(${s.map((d) => Sd(d.source)).join("|")})$`);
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
    return m ? Promise.all(f).then((p) => Wp(p, s, n, d)) : Wp(f, s, n, d);
  };
}), e2 = /* @__PURE__ */ V("$ZodIntersection", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value, d = o.left._zod.run({ value: s, issues: [] }, l), m = o.right._zod.run({ value: s, issues: [] }, l);
    return d instanceof Promise || m instanceof Promise ? Promise.all([d, m]).then(([p, g]) => Jp(i, p, g)) : Jp(i, d, m);
  };
});
function Qu(n, o) {
  if (n === o)
    return { valid: !0, data: n };
  if (n instanceof Date && o instanceof Date && +n == +o)
    return { valid: !0, data: n };
  if (Ko(n) && Ko(o)) {
    const i = Object.keys(o), l = Object.keys(n).filter((d) => i.indexOf(d) !== -1), s = { ...n, ...o };
    for (const d of l) {
      const m = Qu(n[d], o[d]);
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
      const s = n[l], d = o[l], m = Qu(s, d);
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
function Jp(n, o, i) {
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
  if (d.length && s && n.issues.push({ ...s, keys: d }), Ho(n))
    return n;
  const m = Qu(o.value, i.value);
  if (!m.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(m.mergeErrorPath)}`);
  return n.value = m.data, n;
}
const t2 = /* @__PURE__ */ V("$ZodRecord", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    const s = i.value;
    if (!Ko(s))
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
          v instanceof Promise ? d.push(v.then((y) => {
            y.issues.length && i.issues.push(...Bo(g, y.issues)), i.value[g] = y.value;
          })) : (v.issues.length && i.issues.push(...Bo(g, v.issues)), i.value[g] = v.value);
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
        if (typeof f == "string" && gh.test(f) && p.issues.length) {
          const y = o.keyType._zod.run({ value: Number(f), issues: [] }, l);
          if (y instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          y.issues.length === 0 && (p = y);
        }
        if (p.issues.length) {
          o.mode === "loose" ? i.value[f] = s[f] : i.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: p.issues.map((y) => Ea(y, l, wa())),
            input: f,
            path: [f],
            inst: n
          });
          continue;
        }
        const v = o.valueType._zod.run({ value: s[f], issues: [] }, l);
        v instanceof Promise ? d.push(v.then((y) => {
          y.issues.length && i.issues.push(...Bo(f, y.issues)), i.value[p.value] = y.value;
        })) : (v.issues.length && i.issues.push(...Bo(f, v.issues)), i.value[p.value] = v.value);
      }
    }
    return d.length ? Promise.all(d).then(() => i) : i;
  };
}), n2 = /* @__PURE__ */ V("$ZodEnum", (n, o) => {
  nt.init(n, o);
  const i = lh(o.entries), l = new Set(i);
  n._zod.values = l, n._zod.pattern = new RegExp(`^(${i.filter((s) => gk.has(typeof s)).map((s) => typeof s == "string" ? qo(s) : s.toString()).join("|")})$`), n._zod.parse = (s, d) => {
    const m = s.value;
    return l.has(m) || s.issues.push({
      code: "invalid_value",
      values: i,
      input: m,
      inst: n
    }), s;
  };
}), a2 = /* @__PURE__ */ V("$ZodLiteral", (n, o) => {
  if (nt.init(n, o), o.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const i = new Set(o.values);
  n._zod.values = i, n._zod.pattern = new RegExp(`^(${o.values.map((l) => typeof l == "string" ? qo(l) : l ? qo(l.toString()) : String(l)).join("|")})$`), n._zod.parse = (l, s) => {
    const d = l.value;
    return i.has(d) || l.issues.push({
      code: "invalid_value",
      values: o.values,
      input: d,
      inst: n
    }), l;
  };
}), o2 = /* @__PURE__ */ V("$ZodTransform", (n, o) => {
  nt.init(n, o), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      throw new ih(n.constructor.name);
    const s = o.transform(i.value, i);
    if (l.async)
      return (s instanceof Promise ? s : Promise.resolve(s)).then((m) => (i.value = m, i));
    if (s instanceof Promise)
      throw new Go();
    return i.value = s, i;
  };
});
function eg(n, o) {
  return n.issues.length && o === void 0 ? { issues: [], value: void 0 } : n;
}
const wh = /* @__PURE__ */ V("$ZodOptional", (n, o) => {
  nt.init(n, o), n._zod.optin = "optional", n._zod.optout = "optional", qe(n._zod, "values", () => o.innerType._zod.values ? /* @__PURE__ */ new Set([...o.innerType._zod.values, void 0]) : void 0), qe(n._zod, "pattern", () => {
    const i = o.innerType._zod.pattern;
    return i ? new RegExp(`^(${Sd(i.source)})?$`) : void 0;
  }), n._zod.parse = (i, l) => {
    if (o.innerType._zod.optin === "optional") {
      const s = o.innerType._zod.run(i, l);
      return s instanceof Promise ? s.then((d) => eg(d, i.value)) : eg(s, i.value);
    }
    return i.value === void 0 ? i : o.innerType._zod.run(i, l);
  };
}), i2 = /* @__PURE__ */ V("$ZodExactOptional", (n, o) => {
  wh.init(n, o), qe(n._zod, "values", () => o.innerType._zod.values), qe(n._zod, "pattern", () => o.innerType._zod.pattern), n._zod.parse = (i, l) => o.innerType._zod.run(i, l);
}), r2 = /* @__PURE__ */ V("$ZodNullable", (n, o) => {
  nt.init(n, o), qe(n._zod, "optin", () => o.innerType._zod.optin), qe(n._zod, "optout", () => o.innerType._zod.optout), qe(n._zod, "pattern", () => {
    const i = o.innerType._zod.pattern;
    return i ? new RegExp(`^(${Sd(i.source)}|null)$`) : void 0;
  }), qe(n._zod, "values", () => o.innerType._zod.values ? /* @__PURE__ */ new Set([...o.innerType._zod.values, null]) : void 0), n._zod.parse = (i, l) => i.value === null ? i : o.innerType._zod.run(i, l);
}), l2 = /* @__PURE__ */ V("$ZodDefault", (n, o) => {
  nt.init(n, o), n._zod.optin = "optional", qe(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    if (i.value === void 0)
      return i.value = o.defaultValue, i;
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => tg(d, o)) : tg(s, o);
  };
});
function tg(n, o) {
  return n.value === void 0 && (n.value = o.defaultValue), n;
}
const s2 = /* @__PURE__ */ V("$ZodPrefault", (n, o) => {
  nt.init(n, o), n._zod.optin = "optional", qe(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => (l.direction === "backward" || i.value === void 0 && (i.value = o.defaultValue), o.innerType._zod.run(i, l));
}), c2 = /* @__PURE__ */ V("$ZodNonOptional", (n, o) => {
  nt.init(n, o), qe(n._zod, "values", () => {
    const i = o.innerType._zod.values;
    return i ? new Set([...i].filter((l) => l !== void 0)) : void 0;
  }), n._zod.parse = (i, l) => {
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => ng(d, n)) : ng(s, n);
  };
});
function ng(n, o) {
  return !n.issues.length && n.value === void 0 && n.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: n.value,
    inst: o
  }), n;
}
const u2 = /* @__PURE__ */ V("$ZodCatch", (n, o) => {
  nt.init(n, o), qe(n._zod, "optin", () => o.innerType._zod.optin), qe(n._zod, "optout", () => o.innerType._zod.optout), qe(n._zod, "values", () => o.innerType._zod.values), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then((d) => (i.value = d.value, d.issues.length && (i.value = o.catchValue({
      ...i,
      error: {
        issues: d.issues.map((m) => Ea(m, l, wa()))
      },
      input: i.value
    }), i.issues = []), i)) : (i.value = s.value, s.issues.length && (i.value = o.catchValue({
      ...i,
      error: {
        issues: s.issues.map((d) => Ea(d, l, wa()))
      },
      input: i.value
    }), i.issues = []), i);
  };
}), d2 = /* @__PURE__ */ V("$ZodPipe", (n, o) => {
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
const m2 = /* @__PURE__ */ V("$ZodReadonly", (n, o) => {
  nt.init(n, o), qe(n._zod, "propValues", () => o.innerType._zod.propValues), qe(n._zod, "values", () => o.innerType._zod.values), qe(n._zod, "optin", () => o.innerType?._zod?.optin), qe(n._zod, "optout", () => o.innerType?._zod?.optout), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      return o.innerType._zod.run(i, l);
    const s = o.innerType._zod.run(i, l);
    return s instanceof Promise ? s.then(ag) : ag(s);
  };
});
function ag(n) {
  return n.value = Object.freeze(n.value), n;
}
const f2 = /* @__PURE__ */ V("$ZodCustom", (n, o) => {
  Ut.init(n, o), nt.init(n, o), n._zod.parse = (i, l) => i, n._zod.check = (i) => {
    const l = i.value, s = o.fn(l);
    if (s instanceof Promise)
      return s.then((d) => og(d, i, l, n));
    og(s, i, l, n);
  };
});
function og(n, o, i, l) {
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
    l._zod.def.params && (s.params = l._zod.def.params), o.issues.push(Wi(s));
  }
}
var ig;
class _2 {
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
function p2() {
  return new _2();
}
(ig = globalThis).__zod_globalRegistry ?? (ig.__zod_globalRegistry = p2());
const $i = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function g2(n, o) {
  return new n({
    type: "string",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function h2(n, o) {
  return new n({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function rg(n, o) {
  return new n({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function v2(n, o) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function y2(n, o) {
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
function b2(n, o) {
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
function S2(n, o) {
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
function k2(n, o) {
  return new n({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function x2(n, o) {
  return new n({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function w2(n, o) {
  return new n({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function E2(n, o) {
  return new n({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function T2(n, o) {
  return new n({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function z2(n, o) {
  return new n({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function N2(n, o) {
  return new n({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function A2(n, o) {
  return new n({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function C2(n, o) {
  return new n({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function M2(n, o) {
  return new n({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function O2(n, o) {
  return new n({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function j2(n, o) {
  return new n({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function R2(n, o) {
  return new n({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function D2(n, o) {
  return new n({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function L2(n, o) {
  return new n({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function U2(n, o) {
  return new n({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function Y2(n, o) {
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
function Z2(n, o) {
  return new n({
    type: "string",
    format: "date",
    check: "string_format",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function H2(n, o) {
  return new n({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function B2(n, o) {
  return new n({
    type: "string",
    format: "duration",
    check: "string_format",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function G2(n, o) {
  return new n({
    type: "number",
    checks: [],
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function K2(n, o) {
  return new n({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function q2(n) {
  return new n({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function V2(n, o) {
  return new n({
    type: "never",
    ...he(o)
  });
}
// @__NO_SIDE_EFFECTS__
function lg(n, o) {
  return new vh({
    check: "less_than",
    ...he(o),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Mu(n, o) {
  return new vh({
    check: "less_than",
    ...he(o),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function sg(n, o) {
  return new yh({
    check: "greater_than",
    ...he(o),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ou(n, o) {
  return new yh({
    check: "greater_than",
    ...he(o),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function cg(n, o) {
  return new sx({
    check: "multiple_of",
    ...he(o),
    value: n
  });
}
// @__NO_SIDE_EFFECTS__
function Eh(n, o) {
  return new ux({
    check: "max_length",
    ...he(o),
    maximum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(n, o) {
  return new dx({
    check: "min_length",
    ...he(o),
    minimum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Th(n, o) {
  return new mx({
    check: "length_equals",
    ...he(o),
    length: n
  });
}
// @__NO_SIDE_EFFECTS__
function X2(n, o) {
  return new fx({
    check: "string_format",
    format: "regex",
    ...he(o),
    pattern: n
  });
}
// @__NO_SIDE_EFFECTS__
function $2(n) {
  return new _x({
    check: "string_format",
    format: "lowercase",
    ...he(n)
  });
}
// @__NO_SIDE_EFFECTS__
function P2(n) {
  return new px({
    check: "string_format",
    format: "uppercase",
    ...he(n)
  });
}
// @__NO_SIDE_EFFECTS__
function I2(n, o) {
  return new gx({
    check: "string_format",
    format: "includes",
    ...he(o),
    includes: n
  });
}
// @__NO_SIDE_EFFECTS__
function F2(n, o) {
  return new hx({
    check: "string_format",
    format: "starts_with",
    ...he(o),
    prefix: n
  });
}
// @__NO_SIDE_EFFECTS__
function Q2(n, o) {
  return new vx({
    check: "string_format",
    format: "ends_with",
    ...he(o),
    suffix: n
  });
}
// @__NO_SIDE_EFFECTS__
function $o(n) {
  return new yx({
    check: "overwrite",
    tx: n
  });
}
// @__NO_SIDE_EFFECTS__
function W2(n) {
  return /* @__PURE__ */ $o((o) => o.normalize(n));
}
// @__NO_SIDE_EFFECTS__
function J2() {
  return /* @__PURE__ */ $o((n) => n.trim());
}
// @__NO_SIDE_EFFECTS__
function ew() {
  return /* @__PURE__ */ $o((n) => n.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function tw() {
  return /* @__PURE__ */ $o((n) => n.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function nw() {
  return /* @__PURE__ */ $o((n) => _k(n));
}
// @__NO_SIDE_EFFECTS__
function aw(n, o, i) {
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
function ow(n, o, i) {
  return new n({
    type: "custom",
    check: "custom",
    fn: o,
    ...he(i)
  });
}
// @__NO_SIDE_EFFECTS__
function iw(n) {
  const o = /* @__PURE__ */ rw((i) => (i.addIssue = (l) => {
    if (typeof l == "string")
      i.issues.push(Wi(l, i.value, o._zod.def));
    else {
      const s = l;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = i.value), s.inst ?? (s.inst = o), s.continue ?? (s.continue = !o._zod.def.abort), i.issues.push(Wi(s));
    }
  }, n(i.value, i)));
  return o;
}
// @__NO_SIDE_EFFECTS__
function rw(n, o) {
  const i = new Ut({
    check: "custom",
    ...he(o)
  });
  return i._zod.check = n, i;
}
function zh(n) {
  let o = n?.target ?? "draft-2020-12";
  return o === "draft-4" && (o = "draft-04"), o === "draft-7" && (o = "draft-07"), {
    processors: n.processors ?? {},
    metadataRegistry: n?.metadata ?? $i,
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
function dt(n, o, i = { path: [], schemaPath: [] }) {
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
    const y = n._zod.parent;
    y && (m.ref || (m.ref = y), dt(y, o, v), o.seen.get(y).isParent = !0);
  }
  const p = o.metadataRegistry.get(n);
  return p && Object.assign(m.schema, p), o.io === "input" && zt(n) && (delete m.schema.examples, delete m.schema.default), o.io === "input" && m.schema._prefault && ((l = m.schema).default ?? (l.default = m.schema._prefault)), delete m.schema._prefault, o.seen.get(n).schema;
}
function Nh(n, o) {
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
      const y = n.external.registry.get(m[0])?.id, k = n.external.uri ?? ((T) => T);
      if (y)
        return { ref: k(y) };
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
    for (const y in v)
      delete v[y];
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
function Ah(n, o) {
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
        for (const A in p)
          A === "$ref" || A === "allOf" || A in g || delete p[A];
      if (S.$ref && k.def)
        for (const A in p)
          A === "$ref" || A === "allOf" || A in k.def && JSON.stringify(p[A]) === JSON.stringify(k.def[A]) && delete p[A];
    }
    const y = m._zod.parent;
    if (y && y !== v) {
      l(y);
      const k = n.seen.get(y);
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
          input: Ql(o, "input", n.processors),
          output: Ql(o, "output", n.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), m;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function zt(n, o) {
  const i = o ?? { seen: /* @__PURE__ */ new Set() };
  if (i.seen.has(n))
    return !1;
  i.seen.add(n);
  const l = n._zod.def;
  if (l.type === "transform")
    return !0;
  if (l.type === "array")
    return zt(l.element, i);
  if (l.type === "set")
    return zt(l.valueType, i);
  if (l.type === "lazy")
    return zt(l.getter(), i);
  if (l.type === "promise" || l.type === "optional" || l.type === "nonoptional" || l.type === "nullable" || l.type === "readonly" || l.type === "default" || l.type === "prefault")
    return zt(l.innerType, i);
  if (l.type === "intersection")
    return zt(l.left, i) || zt(l.right, i);
  if (l.type === "record" || l.type === "map")
    return zt(l.keyType, i) || zt(l.valueType, i);
  if (l.type === "pipe")
    return zt(l.in, i) || zt(l.out, i);
  if (l.type === "object") {
    for (const s in l.shape)
      if (zt(l.shape[s], i))
        return !0;
    return !1;
  }
  if (l.type === "union") {
    for (const s of l.options)
      if (zt(s, i))
        return !0;
    return !1;
  }
  if (l.type === "tuple") {
    for (const s of l.items)
      if (zt(s, i))
        return !0;
    return !!(l.rest && zt(l.rest, i));
  }
  return !1;
}
const lw = (n, o = {}) => (i) => {
  const l = zh({ ...i, processors: o });
  return dt(n, l), Nh(l, n), Ah(l, n);
}, Ql = (n, o, i = {}) => (l) => {
  const { libraryOptions: s, target: d } = l ?? {}, m = zh({ ...s ?? {}, target: d, io: o, processors: i });
  return dt(n, m), Nh(m, n), Ah(m, n);
}, sw = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, cw = (n, o, i, l) => {
  const s = i;
  s.type = "string";
  const { minimum: d, maximum: m, format: f, patterns: p, contentEncoding: g } = n._zod.bag;
  if (typeof d == "number" && (s.minLength = d), typeof m == "number" && (s.maxLength = m), f && (s.format = sw[f] ?? f, s.format === "" && delete s.format, f === "time" && delete s.format), g && (s.contentEncoding = g), p && p.size > 0) {
    const v = [...p];
    v.length === 1 ? s.pattern = v[0].source : v.length > 1 && (s.allOf = [
      ...v.map((y) => ({
        ...o.target === "draft-07" || o.target === "draft-04" || o.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: y.source
      }))
    ]);
  }
}, uw = (n, o, i, l) => {
  const s = i, { minimum: d, maximum: m, format: f, multipleOf: p, exclusiveMaximum: g, exclusiveMinimum: v } = n._zod.bag;
  typeof f == "string" && f.includes("int") ? s.type = "integer" : s.type = "number", typeof v == "number" && (o.target === "draft-04" || o.target === "openapi-3.0" ? (s.minimum = v, s.exclusiveMinimum = !0) : s.exclusiveMinimum = v), typeof d == "number" && (s.minimum = d, typeof v == "number" && o.target !== "draft-04" && (v >= d ? delete s.minimum : delete s.exclusiveMinimum)), typeof g == "number" && (o.target === "draft-04" || o.target === "openapi-3.0" ? (s.maximum = g, s.exclusiveMaximum = !0) : s.exclusiveMaximum = g), typeof m == "number" && (s.maximum = m, typeof g == "number" && o.target !== "draft-04" && (g <= m ? delete s.maximum : delete s.exclusiveMaximum)), typeof p == "number" && (s.multipleOf = p);
}, dw = (n, o, i, l) => {
  i.not = {};
}, mw = (n, o, i, l) => {
}, fw = (n, o, i, l) => {
  const s = n._zod.def, d = lh(s.entries);
  d.every((m) => typeof m == "number") && (i.type = "number"), d.every((m) => typeof m == "string") && (i.type = "string"), i.enum = d;
}, _w = (n, o, i, l) => {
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
}, pw = (n, o, i, l) => {
  if (o.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, gw = (n, o, i, l) => {
  if (o.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, hw = (n, o, i, l) => {
  const s = i, d = n._zod.def, { minimum: m, maximum: f } = n._zod.bag;
  typeof m == "number" && (s.minItems = m), typeof f == "number" && (s.maxItems = f), s.type = "array", s.items = dt(d.element, o, { ...l, path: [...l.path, "items"] });
}, vw = (n, o, i, l) => {
  const s = i, d = n._zod.def;
  s.type = "object", s.properties = {};
  const m = d.shape;
  for (const g in m)
    s.properties[g] = dt(m[g], o, {
      ...l,
      path: [...l.path, "properties", g]
    });
  const f = new Set(Object.keys(m)), p = new Set([...f].filter((g) => {
    const v = d.shape[g]._zod;
    return o.io === "input" ? v.optin === void 0 : v.optout === void 0;
  }));
  p.size > 0 && (s.required = Array.from(p)), d.catchall?._zod.def.type === "never" ? s.additionalProperties = !1 : d.catchall ? d.catchall && (s.additionalProperties = dt(d.catchall, o, {
    ...l,
    path: [...l.path, "additionalProperties"]
  })) : o.io === "output" && (s.additionalProperties = !1);
}, yw = (n, o, i, l) => {
  const s = n._zod.def, d = s.inclusive === !1, m = s.options.map((f, p) => dt(f, o, {
    ...l,
    path: [...l.path, d ? "oneOf" : "anyOf", p]
  }));
  d ? i.oneOf = m : i.anyOf = m;
}, bw = (n, o, i, l) => {
  const s = n._zod.def, d = dt(s.left, o, {
    ...l,
    path: [...l.path, "allOf", 0]
  }), m = dt(s.right, o, {
    ...l,
    path: [...l.path, "allOf", 1]
  }), f = (g) => "allOf" in g && Object.keys(g).length === 1, p = [
    ...f(d) ? d.allOf : [d],
    ...f(m) ? m.allOf : [m]
  ];
  i.allOf = p;
}, Sw = (n, o, i, l) => {
  const s = i, d = n._zod.def;
  s.type = "object";
  const m = d.keyType, p = m._zod.bag?.patterns;
  if (d.mode === "loose" && p && p.size > 0) {
    const v = dt(d.valueType, o, {
      ...l,
      path: [...l.path, "patternProperties", "*"]
    });
    s.patternProperties = {};
    for (const y of p)
      s.patternProperties[y.source] = v;
  } else
    (o.target === "draft-07" || o.target === "draft-2020-12") && (s.propertyNames = dt(d.keyType, o, {
      ...l,
      path: [...l.path, "propertyNames"]
    })), s.additionalProperties = dt(d.valueType, o, {
      ...l,
      path: [...l.path, "additionalProperties"]
    });
  const g = m._zod.values;
  if (g) {
    const v = [...g].filter((y) => typeof y == "string" || typeof y == "number");
    v.length > 0 && (s.required = v);
  }
}, kw = (n, o, i, l) => {
  const s = n._zod.def, d = dt(s.innerType, o, l), m = o.seen.get(n);
  o.target === "openapi-3.0" ? (m.ref = s.innerType, i.nullable = !0) : i.anyOf = [d, { type: "null" }];
}, xw = (n, o, i, l) => {
  const s = n._zod.def;
  dt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType;
}, ww = (n, o, i, l) => {
  const s = n._zod.def;
  dt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType, i.default = JSON.parse(JSON.stringify(s.defaultValue));
}, Ew = (n, o, i, l) => {
  const s = n._zod.def;
  dt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType, o.io === "input" && (i._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
}, Tw = (n, o, i, l) => {
  const s = n._zod.def;
  dt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType;
  let m;
  try {
    m = s.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  i.default = m;
}, zw = (n, o, i, l) => {
  const s = n._zod.def, d = o.io === "input" ? s.in._zod.def.type === "transform" ? s.out : s.in : s.out;
  dt(d, o, l);
  const m = o.seen.get(n);
  m.ref = d;
}, Nw = (n, o, i, l) => {
  const s = n._zod.def;
  dt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType, i.readOnly = !0;
}, Ch = (n, o, i, l) => {
  const s = n._zod.def;
  dt(s.innerType, o, l);
  const d = o.seen.get(n);
  d.ref = s.innerType;
}, Aw = /* @__PURE__ */ V("ZodISODateTime", (n, o) => {
  jx.init(n, o), Je.init(n, o);
});
function Cw(n) {
  return /* @__PURE__ */ Y2(Aw, n);
}
const Mw = /* @__PURE__ */ V("ZodISODate", (n, o) => {
  Rx.init(n, o), Je.init(n, o);
});
function Ow(n) {
  return /* @__PURE__ */ Z2(Mw, n);
}
const jw = /* @__PURE__ */ V("ZodISOTime", (n, o) => {
  Dx.init(n, o), Je.init(n, o);
});
function Rw(n) {
  return /* @__PURE__ */ H2(jw, n);
}
const Dw = /* @__PURE__ */ V("ZodISODuration", (n, o) => {
  Lx.init(n, o), Je.init(n, o);
});
function Lw(n) {
  return /* @__PURE__ */ B2(Dw, n);
}
const Uw = (n, o) => {
  dh.init(n, o), n.name = "ZodError", Object.defineProperties(n, {
    format: {
      value: (i) => zk(n, i)
      // enumerable: false,
    },
    flatten: {
      value: (i) => Tk(n, i)
      // enumerable: false,
    },
    addIssue: {
      value: (i) => {
        n.issues.push(i), n.message = JSON.stringify(n.issues, Fu, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (i) => {
        n.issues.push(...i), n.message = JSON.stringify(n.issues, Fu, 2);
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
}, mn = V("ZodError", Uw, {
  Parent: Error
}), Yw = /* @__PURE__ */ xd(mn), Zw = /* @__PURE__ */ wd(mn), Hw = /* @__PURE__ */ as(mn), Bw = /* @__PURE__ */ os(mn), Gw = /* @__PURE__ */ Ck(mn), Kw = /* @__PURE__ */ Mk(mn), qw = /* @__PURE__ */ Ok(mn), Vw = /* @__PURE__ */ jk(mn), Xw = /* @__PURE__ */ Rk(mn), $w = /* @__PURE__ */ Dk(mn), Pw = /* @__PURE__ */ Lk(mn), Iw = /* @__PURE__ */ Uk(mn), at = /* @__PURE__ */ V("ZodType", (n, o) => (nt.init(n, o), Object.assign(n["~standard"], {
  jsonSchema: {
    input: Ql(n, "input"),
    output: Ql(n, "output")
  }
}), n.toJSONSchema = lw(n, {}), n.def = o, n.type = o.type, Object.defineProperty(n, "_def", { value: o }), n.check = (...i) => n.clone(za(o, {
  checks: [
    ...o.checks ?? [],
    ...i.map((l) => typeof l == "function" ? { _zod: { check: l, def: { check: "custom" }, onattach: [] } } : l)
  ]
}), {
  parent: !0
}), n.with = n.check, n.clone = (i, l) => Na(n, i, l), n.brand = () => n, n.register = ((i, l) => (i.add(n, l), n)), n.parse = (i, l) => Yw(n, i, l, { callee: n.parse }), n.safeParse = (i, l) => Hw(n, i, l), n.parseAsync = async (i, l) => Zw(n, i, l, { callee: n.parseAsync }), n.safeParseAsync = async (i, l) => Bw(n, i, l), n.spa = n.safeParseAsync, n.encode = (i, l) => Gw(n, i, l), n.decode = (i, l) => Kw(n, i, l), n.encodeAsync = async (i, l) => qw(n, i, l), n.decodeAsync = async (i, l) => Vw(n, i, l), n.safeEncode = (i, l) => Xw(n, i, l), n.safeDecode = (i, l) => $w(n, i, l), n.safeEncodeAsync = async (i, l) => Pw(n, i, l), n.safeDecodeAsync = async (i, l) => Iw(n, i, l), n.refine = (i, l) => n.check(KE(i, l)), n.superRefine = (i) => n.check(qE(i)), n.overwrite = (i) => n.check(/* @__PURE__ */ $o(i)), n.optional = () => _g(n), n.exactOptional = () => CE(n), n.nullable = () => pg(n), n.nullish = () => _g(pg(n)), n.nonoptional = (i) => LE(n, i), n.array = () => Wu(n), n.or = (i) => Rh([n, i]), n.and = (i) => kE(n, i), n.transform = (i) => gg(n, NE(i)), n.default = (i) => jE(n, i), n.prefault = (i) => DE(n, i), n.catch = (i) => YE(n, i), n.pipe = (i) => gg(n, i), n.readonly = () => BE(n), n.describe = (i) => {
  const l = n.clone();
  return $i.add(l, { description: i }), l;
}, Object.defineProperty(n, "description", {
  get() {
    return $i.get(n)?.description;
  },
  configurable: !0
}), n.meta = (...i) => {
  if (i.length === 0)
    return $i.get(n);
  const l = n.clone();
  return $i.add(l, i[0]), l;
}, n.isOptional = () => n.safeParse(void 0).success, n.isNullable = () => n.safeParse(null).success, n.apply = (i) => i(n), n)), Mh = /* @__PURE__ */ V("_ZodString", (n, o) => {
  Ed.init(n, o), at.init(n, o), n._zod.processJSONSchema = (l, s, d) => cw(n, l, s);
  const i = n._zod.bag;
  n.format = i.format ?? null, n.minLength = i.minimum ?? null, n.maxLength = i.maximum ?? null, n.regex = (...l) => n.check(/* @__PURE__ */ X2(...l)), n.includes = (...l) => n.check(/* @__PURE__ */ I2(...l)), n.startsWith = (...l) => n.check(/* @__PURE__ */ F2(...l)), n.endsWith = (...l) => n.check(/* @__PURE__ */ Q2(...l)), n.min = (...l) => n.check(/* @__PURE__ */ Fl(...l)), n.max = (...l) => n.check(/* @__PURE__ */ Eh(...l)), n.length = (...l) => n.check(/* @__PURE__ */ Th(...l)), n.nonempty = (...l) => n.check(/* @__PURE__ */ Fl(1, ...l)), n.lowercase = (l) => n.check(/* @__PURE__ */ $2(l)), n.uppercase = (l) => n.check(/* @__PURE__ */ P2(l)), n.trim = () => n.check(/* @__PURE__ */ J2()), n.normalize = (...l) => n.check(/* @__PURE__ */ W2(...l)), n.toLowerCase = () => n.check(/* @__PURE__ */ ew()), n.toUpperCase = () => n.check(/* @__PURE__ */ tw()), n.slugify = () => n.check(/* @__PURE__ */ nw());
}), Fw = /* @__PURE__ */ V("ZodString", (n, o) => {
  Ed.init(n, o), Mh.init(n, o), n.email = (i) => n.check(/* @__PURE__ */ h2(Qw, i)), n.url = (i) => n.check(/* @__PURE__ */ k2(Ww, i)), n.jwt = (i) => n.check(/* @__PURE__ */ U2(fE, i)), n.emoji = (i) => n.check(/* @__PURE__ */ x2(Jw, i)), n.guid = (i) => n.check(/* @__PURE__ */ rg(ug, i)), n.uuid = (i) => n.check(/* @__PURE__ */ v2(Ml, i)), n.uuidv4 = (i) => n.check(/* @__PURE__ */ y2(Ml, i)), n.uuidv6 = (i) => n.check(/* @__PURE__ */ b2(Ml, i)), n.uuidv7 = (i) => n.check(/* @__PURE__ */ S2(Ml, i)), n.nanoid = (i) => n.check(/* @__PURE__ */ w2(eE, i)), n.guid = (i) => n.check(/* @__PURE__ */ rg(ug, i)), n.cuid = (i) => n.check(/* @__PURE__ */ E2(tE, i)), n.cuid2 = (i) => n.check(/* @__PURE__ */ T2(nE, i)), n.ulid = (i) => n.check(/* @__PURE__ */ z2(aE, i)), n.base64 = (i) => n.check(/* @__PURE__ */ R2(uE, i)), n.base64url = (i) => n.check(/* @__PURE__ */ D2(dE, i)), n.xid = (i) => n.check(/* @__PURE__ */ N2(oE, i)), n.ksuid = (i) => n.check(/* @__PURE__ */ A2(iE, i)), n.ipv4 = (i) => n.check(/* @__PURE__ */ C2(rE, i)), n.ipv6 = (i) => n.check(/* @__PURE__ */ M2(lE, i)), n.cidrv4 = (i) => n.check(/* @__PURE__ */ O2(sE, i)), n.cidrv6 = (i) => n.check(/* @__PURE__ */ j2(cE, i)), n.e164 = (i) => n.check(/* @__PURE__ */ L2(mE, i)), n.datetime = (i) => n.check(Cw(i)), n.date = (i) => n.check(Ow(i)), n.time = (i) => n.check(Rw(i)), n.duration = (i) => n.check(Lw(i));
});
function Pa(n) {
  return /* @__PURE__ */ g2(Fw, n);
}
const Je = /* @__PURE__ */ V("ZodStringFormat", (n, o) => {
  We.init(n, o), Mh.init(n, o);
}), Qw = /* @__PURE__ */ V("ZodEmail", (n, o) => {
  wx.init(n, o), Je.init(n, o);
}), ug = /* @__PURE__ */ V("ZodGUID", (n, o) => {
  kx.init(n, o), Je.init(n, o);
}), Ml = /* @__PURE__ */ V("ZodUUID", (n, o) => {
  xx.init(n, o), Je.init(n, o);
}), Ww = /* @__PURE__ */ V("ZodURL", (n, o) => {
  Ex.init(n, o), Je.init(n, o);
}), Jw = /* @__PURE__ */ V("ZodEmoji", (n, o) => {
  Tx.init(n, o), Je.init(n, o);
}), eE = /* @__PURE__ */ V("ZodNanoID", (n, o) => {
  zx.init(n, o), Je.init(n, o);
}), tE = /* @__PURE__ */ V("ZodCUID", (n, o) => {
  Nx.init(n, o), Je.init(n, o);
}), nE = /* @__PURE__ */ V("ZodCUID2", (n, o) => {
  Ax.init(n, o), Je.init(n, o);
}), aE = /* @__PURE__ */ V("ZodULID", (n, o) => {
  Cx.init(n, o), Je.init(n, o);
}), oE = /* @__PURE__ */ V("ZodXID", (n, o) => {
  Mx.init(n, o), Je.init(n, o);
}), iE = /* @__PURE__ */ V("ZodKSUID", (n, o) => {
  Ox.init(n, o), Je.init(n, o);
}), rE = /* @__PURE__ */ V("ZodIPv4", (n, o) => {
  Ux.init(n, o), Je.init(n, o);
}), lE = /* @__PURE__ */ V("ZodIPv6", (n, o) => {
  Yx.init(n, o), Je.init(n, o);
}), sE = /* @__PURE__ */ V("ZodCIDRv4", (n, o) => {
  Zx.init(n, o), Je.init(n, o);
}), cE = /* @__PURE__ */ V("ZodCIDRv6", (n, o) => {
  Hx.init(n, o), Je.init(n, o);
}), uE = /* @__PURE__ */ V("ZodBase64", (n, o) => {
  Bx.init(n, o), Je.init(n, o);
}), dE = /* @__PURE__ */ V("ZodBase64URL", (n, o) => {
  Kx.init(n, o), Je.init(n, o);
}), mE = /* @__PURE__ */ V("ZodE164", (n, o) => {
  qx.init(n, o), Je.init(n, o);
}), fE = /* @__PURE__ */ V("ZodJWT", (n, o) => {
  Xx.init(n, o), Je.init(n, o);
}), Oh = /* @__PURE__ */ V("ZodNumber", (n, o) => {
  Sh.init(n, o), at.init(n, o), n._zod.processJSONSchema = (l, s, d) => uw(n, l, s), n.gt = (l, s) => n.check(/* @__PURE__ */ sg(l, s)), n.gte = (l, s) => n.check(/* @__PURE__ */ Ou(l, s)), n.min = (l, s) => n.check(/* @__PURE__ */ Ou(l, s)), n.lt = (l, s) => n.check(/* @__PURE__ */ lg(l, s)), n.lte = (l, s) => n.check(/* @__PURE__ */ Mu(l, s)), n.max = (l, s) => n.check(/* @__PURE__ */ Mu(l, s)), n.int = (l) => n.check(mg(l)), n.safe = (l) => n.check(mg(l)), n.positive = (l) => n.check(/* @__PURE__ */ sg(0, l)), n.nonnegative = (l) => n.check(/* @__PURE__ */ Ou(0, l)), n.negative = (l) => n.check(/* @__PURE__ */ lg(0, l)), n.nonpositive = (l) => n.check(/* @__PURE__ */ Mu(0, l)), n.multipleOf = (l, s) => n.check(/* @__PURE__ */ cg(l, s)), n.step = (l, s) => n.check(/* @__PURE__ */ cg(l, s)), n.finite = () => n;
  const i = n._zod.bag;
  n.minValue = Math.max(i.minimum ?? Number.NEGATIVE_INFINITY, i.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, n.maxValue = Math.min(i.maximum ?? Number.POSITIVE_INFINITY, i.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, n.isInt = (i.format ?? "").includes("int") || Number.isSafeInteger(i.multipleOf ?? 0.5), n.isFinite = !0, n.format = i.format ?? null;
});
function dg(n) {
  return /* @__PURE__ */ G2(Oh, n);
}
const _E = /* @__PURE__ */ V("ZodNumberFormat", (n, o) => {
  $x.init(n, o), Oh.init(n, o);
});
function mg(n) {
  return /* @__PURE__ */ K2(_E, n);
}
const pE = /* @__PURE__ */ V("ZodUnknown", (n, o) => {
  Px.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => mw();
});
function fg() {
  return /* @__PURE__ */ q2(pE);
}
const gE = /* @__PURE__ */ V("ZodNever", (n, o) => {
  Ix.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => dw(n, i, l);
});
function hE(n) {
  return /* @__PURE__ */ V2(gE, n);
}
const vE = /* @__PURE__ */ V("ZodArray", (n, o) => {
  Fx.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => hw(n, i, l, s), n.element = o.element, n.min = (i, l) => n.check(/* @__PURE__ */ Fl(i, l)), n.nonempty = (i) => n.check(/* @__PURE__ */ Fl(1, i)), n.max = (i, l) => n.check(/* @__PURE__ */ Eh(i, l)), n.length = (i, l) => n.check(/* @__PURE__ */ Th(i, l)), n.unwrap = () => n.element;
});
function Wu(n, o) {
  return /* @__PURE__ */ aw(vE, n, o);
}
const yE = /* @__PURE__ */ V("ZodObject", (n, o) => {
  Wx.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => vw(n, i, l, s), qe(n, "shape", () => o.shape), n.keyof = () => Ii(Object.keys(n._zod.def.shape)), n.catchall = (i) => n.clone({ ...n._zod.def, catchall: i }), n.passthrough = () => n.clone({ ...n._zod.def, catchall: fg() }), n.loose = () => n.clone({ ...n._zod.def, catchall: fg() }), n.strict = () => n.clone({ ...n._zod.def, catchall: hE() }), n.strip = () => n.clone({ ...n._zod.def, catchall: void 0 }), n.extend = (i) => Sk(n, i), n.safeExtend = (i) => kk(n, i), n.merge = (i) => xk(n, i), n.pick = (i) => yk(n, i), n.omit = (i) => bk(n, i), n.partial = (...i) => wk(Dh, n, i[0]), n.required = (...i) => Ek(Lh, n, i[0]);
});
function jh(n, o) {
  const i = {
    type: "object",
    shape: n ?? {},
    ...he(o)
  };
  return new yE(i);
}
const bE = /* @__PURE__ */ V("ZodUnion", (n, o) => {
  Jx.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => yw(n, i, l, s), n.options = o.options;
});
function Rh(n, o) {
  return new bE({
    type: "union",
    options: n,
    ...he(o)
  });
}
const SE = /* @__PURE__ */ V("ZodIntersection", (n, o) => {
  e2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => bw(n, i, l, s);
});
function kE(n, o) {
  return new SE({
    type: "intersection",
    left: n,
    right: o
  });
}
const xE = /* @__PURE__ */ V("ZodRecord", (n, o) => {
  t2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Sw(n, i, l, s), n.keyType = o.keyType, n.valueType = o.valueType;
});
function wE(n, o, i) {
  return new xE({
    type: "record",
    keyType: n,
    valueType: o,
    ...he(i)
  });
}
const Ju = /* @__PURE__ */ V("ZodEnum", (n, o) => {
  n2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (l, s, d) => fw(n, l, s), n.enum = o.entries, n.options = Object.values(o.entries);
  const i = new Set(Object.keys(o.entries));
  n.extract = (l, s) => {
    const d = {};
    for (const m of l)
      if (i.has(m))
        d[m] = o.entries[m];
      else
        throw new Error(`Key ${m} not found in enum`);
    return new Ju({
      ...o,
      checks: [],
      ...he(s),
      entries: d
    });
  }, n.exclude = (l, s) => {
    const d = { ...o.entries };
    for (const m of l)
      if (i.has(m))
        delete d[m];
      else
        throw new Error(`Key ${m} not found in enum`);
    return new Ju({
      ...o,
      checks: [],
      ...he(s),
      entries: d
    });
  };
});
function Ii(n, o) {
  const i = Array.isArray(n) ? Object.fromEntries(n.map((l) => [l, l])) : n;
  return new Ju({
    type: "enum",
    entries: i,
    ...he(o)
  });
}
const EE = /* @__PURE__ */ V("ZodLiteral", (n, o) => {
  a2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => _w(n, i, l), n.values = new Set(o.values), Object.defineProperty(n, "value", {
    get() {
      if (o.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return o.values[0];
    }
  });
});
function TE(n, o) {
  return new EE({
    type: "literal",
    values: Array.isArray(n) ? n : [n],
    ...he(o)
  });
}
const zE = /* @__PURE__ */ V("ZodTransform", (n, o) => {
  o2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => gw(n, i), n._zod.parse = (i, l) => {
    if (l.direction === "backward")
      throw new ih(n.constructor.name);
    i.addIssue = (d) => {
      if (typeof d == "string")
        i.issues.push(Wi(d, i.value, o));
      else {
        const m = d;
        m.fatal && (m.continue = !1), m.code ?? (m.code = "custom"), m.input ?? (m.input = i.value), m.inst ?? (m.inst = n), i.issues.push(Wi(m));
      }
    };
    const s = o.transform(i.value, i);
    return s instanceof Promise ? s.then((d) => (i.value = d, i)) : (i.value = s, i);
  };
});
function NE(n) {
  return new zE({
    type: "transform",
    transform: n
  });
}
const Dh = /* @__PURE__ */ V("ZodOptional", (n, o) => {
  wh.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Ch(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function _g(n) {
  return new Dh({
    type: "optional",
    innerType: n
  });
}
const AE = /* @__PURE__ */ V("ZodExactOptional", (n, o) => {
  i2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Ch(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function CE(n) {
  return new AE({
    type: "optional",
    innerType: n
  });
}
const ME = /* @__PURE__ */ V("ZodNullable", (n, o) => {
  r2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => kw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function pg(n) {
  return new ME({
    type: "nullable",
    innerType: n
  });
}
const OE = /* @__PURE__ */ V("ZodDefault", (n, o) => {
  l2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => ww(n, i, l, s), n.unwrap = () => n._zod.def.innerType, n.removeDefault = n.unwrap;
});
function jE(n, o) {
  return new OE({
    type: "default",
    innerType: n,
    get defaultValue() {
      return typeof o == "function" ? o() : ch(o);
    }
  });
}
const RE = /* @__PURE__ */ V("ZodPrefault", (n, o) => {
  s2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Ew(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function DE(n, o) {
  return new RE({
    type: "prefault",
    innerType: n,
    get defaultValue() {
      return typeof o == "function" ? o() : ch(o);
    }
  });
}
const Lh = /* @__PURE__ */ V("ZodNonOptional", (n, o) => {
  c2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => xw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function LE(n, o) {
  return new Lh({
    type: "nonoptional",
    innerType: n,
    ...he(o)
  });
}
const UE = /* @__PURE__ */ V("ZodCatch", (n, o) => {
  u2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Tw(n, i, l, s), n.unwrap = () => n._zod.def.innerType, n.removeCatch = n.unwrap;
});
function YE(n, o) {
  return new UE({
    type: "catch",
    innerType: n,
    catchValue: typeof o == "function" ? o : () => o
  });
}
const ZE = /* @__PURE__ */ V("ZodPipe", (n, o) => {
  d2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => zw(n, i, l, s), n.in = o.in, n.out = o.out;
});
function gg(n, o) {
  return new ZE({
    type: "pipe",
    in: n,
    out: o
    // ...util.normalizeParams(params),
  });
}
const HE = /* @__PURE__ */ V("ZodReadonly", (n, o) => {
  m2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => Nw(n, i, l, s), n.unwrap = () => n._zod.def.innerType;
});
function BE(n) {
  return new HE({
    type: "readonly",
    innerType: n
  });
}
const GE = /* @__PURE__ */ V("ZodCustom", (n, o) => {
  f2.init(n, o), at.init(n, o), n._zod.processJSONSchema = (i, l, s) => pw(n, i);
});
function KE(n, o = {}) {
  return /* @__PURE__ */ ow(GE, n, o);
}
function qE(n) {
  return /* @__PURE__ */ iw(n);
}
function rt(n, o) {
  return typeof n == typeof o ? n : o;
}
function Ol(n) {
  return typeof n == "string";
}
function Pi(n) {
  return typeof n == "number";
}
const VE = /^[a-z][a-z0-9_]*\.[a-z0-9][a-z0-9_]*$/, Uh = Pa().regex(VE, "Invalid entity ID format. Expected: domain.object_id"), XE = Uh.refine((n) => n.startsWith("vacuum."), {
  message: "Expected vacuum.* entity"
}), $E = Uh.refine((n) => n.startsWith("camera."), {
  message: "Expected camera.* entity"
}), PE = jh({
  type: TE("stop"),
  action: Ii(["stop", "stop_and_dock"])
}), IE = ["theme", "custom_theme"], FE = jh({
  type: Pa(),
  entity: XE,
  map_entity: $E.optional(),
  title: Pa().optional(),
  language: Pa().optional(),
  default_mode: Ii(["room", "all", "zone"]).optional(),
  default_room_view: Ii(["map", "list"]).optional(),
  buttons: Wu(PE).optional(),
  map_overlays: Wu(Ii(["vacuum", "charger", "room_labels"])).optional(),
  room_names: wE(Pa(), Pa()).optional(),
  room_label_scale: dg().positive().optional(),
  map_height: Rh([Pa(), dg().positive()]).optional()
}).passthrough();
function QE(n) {
  const o = FE.safeParse(n);
  return o.success ? {
    valid: !0,
    errors: [],
    warnings: IE.filter((l) => l in o.data).map(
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
function hg(n) {
  if (typeof n == "string") return n;
  if (n && typeof n == "object" && typeof n.name == "string") return n.name;
}
const WE = 1e-6;
function vg(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function Wl(n) {
  if (!Array.isArray(n))
    return null;
  const o = n.flatMap((i) => !Array.isArray(i) || i.length !== 2 || !vg(i[0]) || !vg(i[1]) ? [] : [{ x: i[0], y: i[1] }]);
  return o.length >= 3 ? o : null;
}
function JE(n) {
  if (Array.isArray(n.outlines)) {
    const i = n.outlines.flatMap((l) => {
      const s = Wl(l);
      return s ? [s] : [];
    });
    if (i.length > 0)
      return i;
  }
  const o = Wl(n.outline);
  return o ? [o] : void 0;
}
function e5(n) {
  return Math.abs(
    n.reduce((o, i, l) => {
      const s = n[(l + 1) % n.length];
      return o + i.x * s.y - s.x * i.y;
    }, 0) / 2
  );
}
function ju(n, o) {
  const i = n.map(({ x: l, y: s }) => o.vacuumToMap({ x: l, y: s }));
  return i.every(({ x: l, y: s }) => Number.isFinite(l) && Number.isFinite(s)) && e5(i) > WE ? i : null;
}
function Ru(n) {
  return n.map(
    (o) => `M ${o[0].x} ${o[0].y} ${o.slice(1).map(({ x: i, y: l }) => `L ${i} ${l}`).join(" ")} Z`
  ).join(" ");
}
function yg(n, o, i) {
  return i ? i[String(n)] ?? i[o] ?? o : o;
}
function Td(n, o) {
  return n ? Array.isArray(n) ? n.map((i) => {
    const l = Number(i.id ?? i.room_id ?? 0), s = yg(l, i.name ?? `Room ${l}`, o), d = i.outline ?? i.vertexs, m = Wl(d), f = m && m.length >= 3 ? [m] : void 0;
    return {
      id: l,
      name: s,
      icon: hg(i.icon),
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
      name: yg(s, l.name ?? `Room ${s}`, o),
      icon: hg(l.icon),
      visibility: l.visibility,
      rings: JE(l),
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
function t5(n, o, i) {
  const l = n.states[o];
  return l?.attributes?.rooms ? Td(l.attributes.rooms, i) : (ye.debug("RoomParser", "No rooms found in camera entity:", o), []);
}
function n5(n, o) {
  if (n.rings?.length) {
    const s = n.rings.flatMap((d) => {
      const m = ju(d, o);
      return m ? [m] : [];
    });
    return s.length > 0 ? Ru(s) : "";
  }
  const i = n.outline;
  if (i && Array.isArray(i) && i.length >= 3) {
    const s = Wl(i);
    if (s) {
      const d = ju(s, o);
      if (d) return Ru([d]);
    }
  }
  if (n.x0 === void 0 || n.y0 === void 0 || n.x1 === void 0 || n.y1 === void 0)
    return ye.warn("Room missing coordinates:", n), "";
  const l = ju(
    [
      { x: n.x0, y: n.y0 },
      { x: n.x1, y: n.y0 },
      { x: n.x1, y: n.y1 },
      { x: n.x0, y: n.y1 }
    ],
    o
  );
  return l ? Ru([l]) : "";
}
function Yh(n, o, i, l) {
  if (n) return n;
  if (o) return o;
  if (!i || !l) return "";
  const s = l.replace(/^vacuum\./, "");
  return Object.keys(i.states).find(
    (m) => m.startsWith("camera.") && (m.includes(s) || m.includes("cleaning_map") || m.includes("map"))
  ) || "";
}
function a5(n, o) {
  const i = rt(n.attributes.status, ""), l = n.attributes.segment_cleaning || !1, s = n.attributes.zone_cleaning || !1;
  if (n.attributes.started) {
    if (l || i.toLowerCase().includes("room"))
      return "room";
    if (s || i.toLowerCase().includes("zone"))
      return "zone";
  }
  return o;
}
function o5(n, o, i, l) {
  const s = n.states[o], d = n.states[i], m = /* @__PURE__ */ new Map();
  if (!s) return m;
  const f = s.attributes.segment_cleaning === !0, p = s.attributes.active_segments;
  if (!f || !p || !Array.isArray(p))
    return m;
  const g = /* @__PURE__ */ new Map();
  if (d?.attributes?.rooms) {
    const v = Td(d.attributes.rooms, l);
    for (const y of v)
      g.set(y.id, y.name);
  }
  return p.forEach((v) => {
    const y = g.get(v) || `Room ${v}`;
    m.set(v, y);
  }), m;
}
const Zh = 1e-9, bg = 1e-6, jl = 0.05;
function Sg(n) {
  return Number.isFinite(n.x) && Number.isFinite(n.y);
}
function zd(n, o, i, l) {
  return n * l - i * o;
}
function kg(n, o, i, l) {
  const s = Math.abs(zd(n, o, i, l)), d = Math.max(Math.hypot(n, o) * Math.hypot(i, l), 1);
  return s <= Zh * d;
}
function Rl(n, o) {
  return {
    x: n.a * o.x + n.b * o.y + n.c,
    y: n.d * o.x + n.e * o.y + n.f
  };
}
function i5(n) {
  const o = zd(n.a, n.d, n.b, n.e), i = Math.max(Math.hypot(n.a, n.d) * Math.hypot(n.b, n.e), 1);
  if (Math.abs(o) <= Zh * i)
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
function xg(n, o) {
  return Math.hypot(n.x - o.x, n.y - o.y);
}
function Nd(n, o, i) {
  const l = n.filter((s) => Sg(s.vacuum) && Sg(s.map));
  if (l.length < 3)
    return null;
  for (let s = 0; s < l.length - 2; s += 1)
    for (let d = s + 1; d < l.length - 1; d += 1)
      for (let m = d + 1; m < l.length; m += 1) {
        const f = l[s], p = l[d], g = l[m], v = p.vacuum.x - f.vacuum.x, y = p.vacuum.y - f.vacuum.y, k = g.vacuum.x - f.vacuum.x, S = g.vacuum.y - f.vacuum.y, T = p.map.x - f.map.x, A = p.map.y - f.map.y, M = g.map.x - f.map.x, j = g.map.y - f.map.y;
        if (kg(v, y, k, S) || kg(T, A, M, j))
          continue;
        const Z = zd(v, y, k, S), D = {
          a: S / Z,
          b: -k / Z,
          d: -y / Z,
          e: v / Z
        }, Y = {
          a: T * D.a + M * D.d,
          b: T * D.b + M * D.e,
          c: 0,
          d: A * D.a + j * D.d,
          e: A * D.b + j * D.e,
          f: 0
        };
        Y.c = f.map.x - Y.a * f.vacuum.x - Y.b * f.vacuum.y, Y.f = f.map.y - Y.d * f.vacuum.x - Y.e * f.vacuum.y;
        const G = i5(Y);
        if (!(!G || l.some((X) => {
          const W = Rl(Y, X.vacuum), re = Rl(G, W);
          return xg(W, X.map) > bg || xg(re, X.vacuum) > bg;
        })))
          return {
            source: o,
            commandSafe: i,
            vacuumToMap: (X) => Rl(Y, X),
            mapToVacuum: (X) => Rl(G, X)
          };
      }
  return null;
}
function r5(n) {
  return Nd(n, "calibration", !0);
}
function l5(n, o, i) {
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
function s5(n, o, i) {
  const l = {
    x: (n.x - o.left) / o.gridSize * o.scale + o.padding[0] - o.crop[0],
    y: (o.height * o.gridSize - 1 - (n.y - o.top)) / o.gridSize * o.scale + o.padding[1] - o.crop[1]
  };
  return l5(l, o, i);
}
function c5(n, o) {
  const l = [
    { x: 0, y: 0 },
    { x: 1e3, y: 0 },
    { x: 0, y: 1e3 }
  ].map((s) => ({
    vacuum: s,
    map: s5(s, n, o)
  }));
  return Nd(l, "dimensions", !0);
}
function u5(n, o, i, l) {
  const s = n.flatMap((A) => A.x0 === void 0 || A.y0 === void 0 || A.x1 === void 0 || A.y1 === void 0 ? [] : [
    { x: A.x0, y: A.y0 },
    { x: A.x1, y: A.y1 }
  ]);
  if (s.length === 0 || o <= 0 || i <= 0)
    return null;
  const d = Math.min(...s.map((A) => A.x)), m = Math.max(...s.map((A) => A.x)), f = Math.min(...s.map((A) => A.y)), p = Math.max(...s.map((A) => A.y));
  if (d === m || f === p)
    return null;
  const g = o * jl, v = o * (1 - jl), y = i * jl, k = i * (1 - jl), S = [
    { x: d, y: f },
    { x: m, y: f },
    { x: d, y: p }
  ], T = {
    0: [
      { x: g, y: k },
      { x: v, y: k },
      { x: g, y }
    ],
    90: [
      { x: g, y },
      { x: g, y: k },
      { x: v, y }
    ],
    180: [
      { x: v, y },
      { x: g, y },
      { x: v, y: k }
    ],
    270: [
      { x: v, y: k },
      { x: v, y },
      { x: g, y: k }
    ]
  };
  return Nd(
    S.map((A, M) => ({ vacuum: A, map: T[l][M] })),
    "room_estimate",
    !1
  );
}
function d5({
  calibrationPoints: n,
  dimensions: o,
  rooms: i,
  rotation: l,
  imageWidth: s,
  imageHeight: d
}) {
  if (n) {
    const m = r5(n);
    if (m)
      return m;
  }
  if (o) {
    const m = c5(o, l);
    if (m)
      return m;
  }
  return u5(i, s, d, l);
}
function Du(n) {
  if (n == null) return null;
  const o = String(n).trim();
  return o.length > 0 && o !== "0" && o !== "null" && o !== "undefined" ? o : null;
}
function m5(n, o, i = null) {
  const l = Du(n), s = Du(o?.map_id), d = Du(o?.saved_map_id), m = o?.entity_picture, f = typeof m == "string" && m.length > 0 ? m : null, p = f === null ? null : `${s || "live"}:${d || "live"}`, g = !!(l === null || s === null || d === l || s === l || s && l && String(s) === String(l));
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
function f5(n, o) {
  if (n.size !== o.size) return !1;
  const i = [...n.keys()].sort(), l = [...o.keys()].sort();
  return i.every((s, d) => s === l[d]);
}
function _5({
  floorChanged: n,
  mapReady: o,
  isSegmentCleaning: i,
  selectedRooms: l,
  activeSegments: s
}) {
  if (!o || !i || s.size === 0)
    return { rooms: n ? /* @__PURE__ */ new Map() : null, clearZone: n, selectRoomMode: !1 };
  const d = n || !f5(l, s);
  return {
    rooms: d ? s : null,
    clearZone: n,
    selectRoomMode: d
  };
}
function p5({
  hasCamera: n,
  imageFailed: o,
  floorReady: i,
  imageReady: l,
  roomCount: s,
  hasTransform: d
}) {
  return n ? o ? "image_failed" : !i || !l ? null : s === 0 ? "no_rooms" : d ? null : "bad_calibration" : "no_camera";
}
const g5 = [
  { key: "start_auto_empty", labelKey: "settings.station_controls.start_auto_empty" },
  { key: "self_clean", labelKey: "settings.station_controls.self_clean" },
  { key: "manual_drying", labelKey: "settings.station_controls.manual_drying" }
];
function h5(n, o) {
  return !1;
}
function v5(n, o = !1) {
  return "good";
}
function y5(n, o) {
  const i = n ? _S[n] : void 0, l = o ? pS[o] : void 0;
  return i && i !== "other" ? i : l === "cleaning" || l === "paused" || l === "returning" ? l : i ?? l ?? gS;
}
function b5(n) {
  return n && Bp[n] ? Bp[n] : vS;
}
function S5(n, o, i) {
  const l = n === "cleaning", s = n === "paused", d = l || s, m = At(o), f = m === "mopping", p = m === "sweeping", g = m === "mopping_after_sweeping";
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
function k5(n, o) {
  return n || (typeof o == "string" ? o : "");
}
function x5(n, o, i, l) {
  return N.useMemo(() => {
    const s = dn(n, i), d = s.state ?? o.state ?? "unknown", m = y5(s.state, o.state), f = b5(s.state), p = o.attributes.customized_cleaning === !0, g = S5(m, l, p);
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
function w5({
  hass: n,
  entity: o,
  config: i,
  language: l,
  deviceEntities: s,
  children: d
}) {
  const m = N.useMemo(() => Qg(l), [l]), f = s.get("select", gn.CLEANING_MODE.key), p = k5(
    ar(f ? n.states[f] : void 0).value,
    o.attributes.cleaning_mode
  ), g = x5(n, o, s.get("sensor", "state"), p), v = N.useMemo(
    () => ({ hass: n, entity: o, config: i, language: l, isRtl: m, machineState: g, deviceEntities: s }),
    [n, o, i, l, m, g, s]
  );
  return /* @__PURE__ */ _.jsx(_d.Provider, { value: v, children: d });
}
function E5() {
  const n = ts();
  return { getStopAction: N.useCallback(() => n.buttons?.find((l) => l.type === "stop")?.action ?? "stop_and_dock", [n.buttons]) };
}
const wg = "standard", Eg = 2, Tg = "1", T5 = ["quiet", "standard", "powerful", "max"], z5 = ["1", "2"];
function Hh(n) {
  return `botslab_room_settings_${n}`;
}
function Kl(n) {
  try {
    const o = localStorage.getItem(Hh(n));
    return o ? JSON.parse(o) : {};
  } catch {
    return {};
  }
}
function N5(n, o) {
  try {
    localStorage.setItem(Hh(n), JSON.stringify(o));
  } catch {
  }
}
function A5({
  hass: n,
  vacuumEntityId: o,
  rooms: i
}) {
  const [l, s] = N.useState(() => ({
    entityId: o,
    configs: Kl(o)
  })), d = l.entityId === o ? l.configs : Kl(o), m = N.useCallback(
    (S, T) => {
      s((A) => {
        const M = A.entityId === o ? A.configs : Kl(o), j = M[S] || {
          suctionLevel: wg,
          wetnessLevel: Eg,
          cleaningTimes: Tg
        }, Z = { ...M, [S]: { ...j, ...T } };
        return N5(o, Z), ye.debug("RoomSettings", "Updated room config:", S, T), { entityId: o, configs: Z };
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
  }, []), y = N.useCallback((S, T) => {
  }, []), k = /* @__PURE__ */ new Map();
  for (const S of i) {
    const T = d[S.id] || {
      suctionLevel: wg,
      wetnessLevel: Eg,
      cleaningTimes: Tg
    };
    k.set(S.id, {
      roomId: S.id,
      roomName: S.name,
      suctionLevel: T.suctionLevel,
      suctionLevelOptions: T5,
      wetnessLevel: T.wetnessLevel,
      wetnessMin: 1,
      wetnessMax: 3,
      cleaningTimes: T.cleaningTimes,
      cleaningTimesOptions: z5,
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
    setMopTemperature: y
  };
}
const C5 = 4e3;
function Bh() {
  const [n, o] = N.useState(null);
  return N.useEffect(() => {
    if (n === null) return;
    const l = window.setTimeout(() => o(null), C5);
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
  const [i, l] = N.useState([]), s = eh({ selectOptions: n, attributeList: o, rememberedOptions: i });
  return Jg(i, s.rememberedOptions) || l(s.rememberedOptions), s;
}
function hn(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function zg(n) {
  return !Array.isArray(n) || n.length !== 4 || !n.every(hn) ? null : [n[0], n[1], n[2], n[3]];
}
function M5(n) {
  if (!Array.isArray(n))
    return null;
  const o = [];
  for (const i of n) {
    if (typeof i != "object" || i === null)
      return null;
    const l = i;
    if (!hn(l.vacuum?.x) || !hn(l.vacuum.y) || !hn(l.map?.x) || !hn(l.map.y))
      return null;
    o.push({
      vacuum: { x: l.vacuum.x, y: l.vacuum.y },
      map: { x: l.map.x, y: l.map.y }
    });
  }
  return o.length >= 3 ? o : null;
}
function O5(n) {
  const { top: o, left: i, height: l, width: s, grid_size: d } = n;
  if (!hn(o) || !hn(i) || !hn(l) || !hn(s) || !hn(d) || l <= 0 || s <= 0 || d <= 0)
    return null;
  const m = n.scale === void 0 ? 1 : n.scale;
  if (!hn(m) || m <= 0)
    return null;
  const f = n.padding === void 0 ? [0, 0, 0, 0] : zg(n.padding), p = n.crop === void 0 ? [0, 0, 0, 0] : zg(n.crop);
  return !f || !p ? null : { top: o, left: i, height: l, width: s, gridSize: d, scale: m, padding: f, crop: p };
}
function j5(n) {
  return n === 90 || n === 180 || n === 270 ? n : 0;
}
function R5({
  hass: n,
  mapEntityId: o,
  imageWidth: i,
  imageHeight: l,
  roomNames: s
}) {
  const m = n.states[o]?.attributes;
  return N.useMemo(() => {
    const f = Td(m?.rooms, s), p = j5(m?.rotation), g = d5({
      calibrationPoints: M5(m?.calibration_points),
      dimensions: O5(m ?? {}),
      rooms: f,
      rotation: p,
      imageWidth: i,
      imageHeight: l
    });
    return { rooms: f, rotation: p, transform: g };
  }, [m, i, l, s]);
}
const Ll = /* @__PURE__ */ new Map(), Ul = /* @__PURE__ */ new Map();
function Gh() {
  const n = mt(), o = ts(), i = GS(o.language, n.language), l = Ll.get(i), [s, d] = N.useState(l ?? {}), [m, f] = N.useState(l ? i : null);
  return l && m !== i && (f(i), d(l)), N.useEffect(() => {
    if (Ll.has(i)) return;
    let p = !0;
    const g = Ul.get(i) ?? PS((v) => n.callWS(v), i);
    return Ul.set(i, g), g.then((v) => {
      Ll.set(i, v), Ul.delete(i), p && (f(i), d(v));
    }).catch(() => {
      Ll.set(i, {}), Ul.delete(i), p && (f(i), d({}));
    }), () => {
      p = !1;
    };
  }, [i, n]), s;
}
function or(n, o) {
  const { t: i } = Be(), l = mt(), { get: s } = It(), d = Gh();
  if (o) return o;
  const m = n.platform === "attribute" ? void 0 : s(n.platform, n.key), f = m ? l.states[m]?.attributes.friendly_name : void 0;
  return $S({
    resources: d,
    platform: n.platform,
    key: n.key,
    friendlyName: f,
    chromeLabel: i(n.labelKey)
  });
}
function D5({ deviceName: n, onSettingsClick: o }) {
  const { t: i } = Be(), l = pd(), s = mt(), d = Pt(), { get: m } = It(), { phase: f, rawState: p } = Xn(), g = Gh(), v = VS(g, p), y = m("sensor", "error_code"), k = y ? s.states[y]?.state : void 0, S = d.attributes.error_code, T = typeof S == "number" && S > 0 ? String(S) : f === "error" ? "in_trouble" : void 0, A = f === "error" || p === "error" ? XS(g, k ?? T, d.attributes.error_type) : null, M = A ? `${v} — ${A}` : v, j = rt(d.attributes.cleaned_area ?? d.attributes.cleaning_area ?? d.attributes.cleaned_area_sqm, 0), Z = rt(d.attributes.cleaning_time ?? d.attributes.cleaning_time_minutes, 0), D = d.attributes.battery ?? d.attributes.battery_level, Y = rt(D, 0), G = () => {
    const X = D;
    return Pi(X) ? X >= 80 ? X1 : X >= 60 ? V1 : X >= 20 ? q1 : K1 : null;
  }, te = rt(d.attributes.cleaning_progress, 0) || rt(d.attributes.drying_progress, 0);
  return /* @__PURE__ */ _.jsxs("div", { className: "header", children: [
    /* @__PURE__ */ _.jsxs("div", { className: "header__top", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "header__title-wrapper", children: [
        /* @__PURE__ */ _.jsx("h2", { className: "header__title", children: n }),
        /* @__PURE__ */ _.jsx("p", { className: `header__status ${A ? "header__status--error" : ""}`, children: M })
      ] }),
      o && /* @__PURE__ */ _.jsx("button", { className: "header__settings-btn", onClick: o, type: "button", "aria-label": "Settings", children: /* @__PURE__ */ _.jsx(m1, {}) })
    ] }),
    p !== "sleeping" && te > 0 && /* @__PURE__ */ _.jsx("div", { className: "header__progress", children: /* @__PURE__ */ _.jsx("div", { className: "header__progress-bar", children: /* @__PURE__ */ _.jsx("div", { className: "header__progress-fill", style: { width: `${te}%` } }) }) }),
    /* @__PURE__ */ _.jsxs("div", { className: "header__stats", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ _.jsx("span", { className: "header__stat-icon", children: P1 }),
        /* @__PURE__ */ _.jsxs("span", { className: "header__stat-value", children: [
          j,
          " ",
          l
        ] })
      ] }),
      /* @__PURE__ */ _.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ _.jsx("span", { className: "header__stat-icon", children: $1 }),
        /* @__PURE__ */ _.jsxs("span", { className: "header__stat-value header__stat-value--cleaning-time", children: [
          Z,
          " ",
          i("units.minutes")
        ] })
      ] }),
      /* @__PURE__ */ _.jsxs("div", { className: "header__stat", children: [
        /* @__PURE__ */ _.jsx("span", { className: "header__stat-icon", children: G() }),
        /* @__PURE__ */ _.jsxs("span", { className: "header__stat-value", children: [
          Y,
          " ",
          i("units.percent")
        ] })
      ] })
    ] })
  ] });
}
function sn({ title: n, icon: o, defaultOpen: i = !1, children: l }) {
  const [s, d] = N.useState(i), m = N.useCallback(() => {
    d((f) => !f);
  }, []);
  return /* @__PURE__ */ _.jsxs("div", { className: `accordion ${s ? "accordion--open" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("button", { className: "accordion__header", onClick: m, type: "button", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "accordion__title-wrapper", children: [
        o && /* @__PURE__ */ _.jsx("span", { className: "accordion__icon", children: o }),
        /* @__PURE__ */ _.jsx("span", { className: "accordion__title", children: n })
      ] }),
      /* @__PURE__ */ _.jsx(ad, { className: "accordion__chevron" })
    ] }),
    /* @__PURE__ */ _.jsx("div", { className: "accordion__content", children: /* @__PURE__ */ _.jsx("div", { className: "accordion__content-inner", children: l }) })
  ] });
}
function Kh({ checked: n = !1, onChange: o, disabled: i = !1 }) {
  const l = (s) => {
    o && !i && o(s.target.checked);
  };
  return /* @__PURE__ */ _.jsxs("label", { className: `toggle ${i ? "toggle--disabled" : ""}`, children: [
    /* @__PURE__ */ _.jsx("input", { type: "checkbox", className: "toggle__input", checked: n, onChange: l, disabled: i }),
    /* @__PURE__ */ _.jsx("span", { className: "toggle__slider", children: /* @__PURE__ */ _.jsx("span", { className: "toggle__knob" }) })
  ] });
}
function Wa({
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
function ir({ opened: n, onClose: o, children: i, className: l }) {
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
function qh({ options: n, value: o, onChange: i, disabled: l = !1 }) {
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
function L5({ message: n, onClose: o }) {
  return /* @__PURE__ */ _.jsxs("div", { className: "toast", children: [
    /* @__PURE__ */ _.jsx("span", { className: "toast__message", children: n }),
    /* @__PURE__ */ _.jsx("button", { className: "toast__close", onClick: o, "aria-label": "Close", children: "×" })
  ] });
}
class U5 extends N.Component {
  constructor(o) {
    super(o), this.state = { hasError: !1, error: null };
  }
  static getDerivedStateFromError(o) {
    return { hasError: !0, error: o };
  }
  componentDidCatch(o, i) {
    ye.error("Caught error:", o), ye.error("Component stack:", i.componentStack);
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
function Y5(n, o) {
  if (n.custom_name && o.includes(n.custom_name)) return n.custom_name;
  if (o.includes(n.name)) return n.name;
  const i = `Map ${n.id}`;
  if (o.includes(i)) return i;
  const l = o.find((s) => s.startsWith(`${n.name} (`) || s.startsWith(`${i} (`));
  return l || (o.length === 1 ? o[0] : n.custom_name || n.name);
}
function ka(n, o) {
  if (n == null || o === void 0 || o === null) return !1;
  const i = String(n).trim(), l = String(o).trim();
  return i.length > 0 && i === l;
}
function Ng(n) {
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
function Z5(n) {
  if (!n || typeof n != "object") return !1;
  const o = String(n.code ?? "").toLowerCase(), i = String(n.message ?? "").toLowerCase();
  return o === "unknown_command" || i.includes("unknown command");
}
function H5({ onToast: n, isSwitchingFloor: o = !1, mapEntityId: i }) {
  const { t: l } = Be(), s = Pt(), d = mt(), [m, f] = N.useState(!1), [p, g] = N.useState(!1), [v, y] = N.useState(!1), [k, S] = N.useState({}), [T, A] = N.useState(!0), [M, j] = N.useState(null), [Z, D] = N.useState({}), [Y, G] = N.useState(0), te = N.useRef(/* @__PURE__ */ new Set()), { get: X } = It(), W = s.attributes, re = N.useMemo(() => {
    const oe = X(Xl.selectedMap.platform, Xl.selectedMap.key) ?? X("select", "active_floor");
    if (oe) return oe;
    const ce = s.entity_id.replace(/^vacuum\./, "");
    return Object.keys(d.states).find(
      (ue) => ue.startsWith("select.") && (ue.includes(ce) || ce.length === 0) && (ue.endsWith("_selected_map") || ue.endsWith("_active_floor") || ue.includes("selected_map"))
    );
  }, [s.entity_id, X, d.states]), _e = N.useMemo(() => {
    const oe = X("button", "sync_map");
    if (oe) return oe;
    const ce = s.entity_id.replace(/^vacuum\./, "");
    return Object.keys(d.states).find(
      (ue) => ue.startsWith("button.") && ue.includes(ce) && ue.includes("sync_map")
    );
  }, [s.entity_id, X, d.states]), ie = dn(d, re), I = N.useMemo(() => ar(ie.entity), [ie.entity]), K = i ? d.states[i] : void 0, $ = N.useMemo(() => {
    const oe = K?.attributes?.entity_picture;
    return typeof oe != "string" || !oe.trim() ? null : oe.startsWith("data:") || oe.startsWith("http://") || oe.startsWith("https://") ? oe : d.hassUrl ? d.hassUrl(oe) : oe;
  }, [d, K?.attributes?.entity_picture]), F = N.useMemo(() => {
    const oe = Ng(K?.attributes?.rooms);
    return oe.length > 0 ? oe : Ng(W.available_rooms ?? W.rooms);
  }, [W.available_rooms, W.rooms, K?.attributes?.rooms]), w = N.useMemo(() => {
    const oe = W.maps;
    return Array.isArray(oe) && oe.length > 0 ? oe.map((ce, ue) => {
      const be = ce.id ?? ce.map_id ?? ce.clean_id ?? ue, pe = String(ce.custom_name || ce.name || `Map ${be}`), Le = typeof ce.custom_name == "string" && ce.custom_name.trim() ? ce.custom_name : null;
      return { id: be, name: pe, custom_name: Le };
    }).filter((ce) => String(ce.id).trim().length > 0) : I.options.length > 0 ? I.options.map((ce) => ({
      id: ce,
      name: ce
    })) : [];
  }, [W.maps, I.options]), Q = W.selected_map_id ?? W.selected_map, ee = p || o, me = ie.unavailable && w.length === 0, ae = w.length > 1, x = N.useMemo(() => {
    const oe = w.find((ce) => ka(ce.id, Q));
    if (oe) return oe;
    if (I.value)
      return w.find((ce) => ce.name === I.value || ce.custom_name === I.value);
  }, [w, Q, I.value]), L = x?.custom_name || x?.name || I.value || typeof W.selected_map == "string" && W.selected_map || l("map_selector.unknown"), J = N.useCallback(() => {
    f(!1), j(null);
  }, []), ne = T && typeof d.callWS == "function";
  N.useEffect(() => {
    if (!m || !ae || !ne) return;
    let oe = !1;
    for (const ce of w) {
      const ue = String(ce.id), be = x ? ka(ce.id, x.id) : ka(ce.id, Q);
      be && $ || te.current.has(ue) || (te.current.add(ue), d.callWS({
        type: "botslab_vacuum/map_preview",
        entity_id: s.entity_id,
        map_id: ue
      }).then((pe) => {
        if (oe) {
          te.current.delete(ue);
          return;
        }
        const Le = pe?.status === "ok" || pe?.status === "expired" || pe?.status === "unavailable" ? pe.status : pe?.image ? "ok" : "unavailable", $n = Array.isArray(pe?.rooms) ? pe.rooms.filter((Pn) => typeof Pn == "string") : [];
        S((Pn) => ({
          ...Pn,
          [ue]: {
            status: Le,
            image: typeof pe?.image == "string" && pe.image ? pe.image : null,
            rooms: $n,
            room_count: typeof pe?.room_count == "number" ? pe.room_count : $n.length,
            date: typeof pe?.date == "string" ? pe.date : "",
            bookmark: !!pe?.bookmark,
            is_current: !!pe?.is_current
          }
        }));
      }).catch((pe) => {
        if (oe) {
          te.current.delete(ue);
          return;
        }
        Z5(pe) && A(!1), S((Le) => ({
          ...Le,
          [ue]: {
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
      oe = !0;
    };
  }, [ne, s.entity_id, ae, d, m, $, w, x, Q, Y]);
  const le = N.useCallback(
    (oe, ce) => {
      const ue = String(oe.id), be = k[ue];
      if (ce && $)
        return {
          status: "ok",
          image: $,
          rooms: F,
          room_count: F.length,
          date: be?.date ?? "",
          bookmark: be?.bookmark ?? !1,
          is_current: !0
        };
      if (be) return be;
      if (!ne)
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
    [ne, m, $, F, k]
  ), ve = N.useCallback(
    async (oe) => {
      if (J(), x && ka(x.id, oe.id))
        return;
      const ce = oe.custom_name || oe.name;
      g(!0), n?.(l("toast.switching_map", { name: ce }));
      try {
        re && d.states[re] && I.options.length > 0 ? await d.callService("select", "select_option", {
          entity_id: re,
          option: Y5(oe, I.options)
        }) : await d.callService("botslab_vacuum", "switch_floor_map", {
          entity_id: s.entity_id,
          map_id: String(oe.id)
        });
      } catch (ue) {
        ye.error("MapSelector", "Failed to switch floor map", ue), n?.(l("toast.map_switch_failed"));
      } finally {
        g(!1);
      }
    },
    [s.entity_id, J, d, n, I.options, re, x, l]
  ), xe = N.useCallback(async () => {
    if (!v) {
      y(!0), S({}), D({}), te.current.clear(), G((oe) => oe + 1), n?.(l("toast.syncing_map"));
      try {
        _e && d.states[_e] ? await d.callService("button", "press", { entity_id: _e }) : await d.callService("botslab_vacuum", "sync_map", { entity_id: s.entity_id });
      } catch (oe) {
        ye.error("MapSelector", "Failed to sync map", oe), n?.(l("toast.map_sync_failed"));
      } finally {
        window.setTimeout(() => y(!1), 900);
      }
    }
  }, [s.entity_id, d, v, n, _e, l]), Me = N.useMemo(
    () => M ? w.find((oe) => String(oe.id) === M) ?? null : null,
    [M, w]
  ), Oe = N.useCallback(
    (oe, ce) => {
      const ue = [];
      return oe ? ue.push(l("map_selector.active")) : ce?.bookmark && ue.push(l("map_selector.saved")), ce?.date && ue.push(ce.date), ce?.status === "ok" && ce.room_count > 0 ? ue.push(l("map_selector.rooms_count", { count: ce.room_count })) : ce?.status === "loading" ? ue.push(l("map_selector.preview_loading")) : ce?.status === "expired" && ue.push(l("map_selector.preview_expired")), ue;
    },
    [l]
  ), ft = (oe, ce, ue, be = !1) => {
    const pe = ue?.status === "ok" && ue.image && !Z[oe] ? ue.image : null;
    return pe ? /* @__PURE__ */ _.jsx(
      "img",
      {
        src: pe,
        alt: ce,
        className: be ? "map-selector-modal__stage-img" : "map-selector-modal__thumb-img",
        referrerPolicy: "no-referrer",
        loading: "lazy",
        onError: () => D((Le) => ({ ...Le, [oe]: !0 }))
      }
    ) : ue?.status === "loading" ? /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `map-selector-modal__thumb-fallback ${be ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: /* @__PURE__ */ _.jsx(qu, { size: be ? 22 : 16, className: "map-selector__spinner" })
      }
    ) : ue?.status === "expired" ? /* @__PURE__ */ _.jsxs(
      "div",
      {
        className: `map-selector-modal__thumb-fallback map-selector-modal__thumb-fallback--expired ${be ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ _.jsx(u0, { size: be ? 24 : 16 }),
          be && /* @__PURE__ */ _.jsx("span", { children: l("map_selector.preview_expired") })
        ]
      }
    ) : /* @__PURE__ */ _.jsxs(
      "div",
      {
        className: `map-selector-modal__thumb-fallback ${be ? "map-selector-modal__thumb-fallback--large" : ""}`,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ _.jsx(Fi, { size: be ? 24 : 16 }),
          be && /* @__PURE__ */ _.jsx("span", { children: l("map_selector.preview_unavailable") })
        ]
      }
    );
  };
  return /* @__PURE__ */ _.jsxs("div", { className: "map-selector", children: [
    /* @__PURE__ */ _.jsxs("div", { className: "map-selector__bar", children: [
      /* @__PURE__ */ _.jsx("div", { className: "map-selector__picker", children: /* @__PURE__ */ _.jsxs(
        "button",
        {
          className: `map-selector__button ${m ? "map-selector__button--open" : ""} ${me ? "map-selector__button--disabled" : ""} ${ae ? "" : "map-selector__button--static"}`,
          onClick: () => ae && !me && !p && f((oe) => !oe),
          type: "button",
          disabled: me || !ae,
          "aria-expanded": ae ? m : void 0,
          "aria-haspopup": ae ? "dialog" : void 0,
          children: [
            /* @__PURE__ */ _.jsx("span", { className: "map-selector__icon", children: ee ? /* @__PURE__ */ _.jsx(qu, { size: 15, className: "map-selector__spinner" }) : /* @__PURE__ */ _.jsx(Fi, { size: 15 }) }),
            /* @__PURE__ */ _.jsx("span", { className: "map-selector__label", children: p ? l("map_selector.switching") : L }),
            ae && /* @__PURE__ */ _.jsx(
              ad,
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
          children: /* @__PURE__ */ _.jsx(a1, { size: 15, className: v ? "map-selector__spinner" : void 0 })
        }
      )
    ] }),
    ae && /* @__PURE__ */ _.jsx(ir, { opened: m, onClose: J, className: "map-selector-modal", children: Me ? (() => {
      const oe = String(Me.id), ce = Me.custom_name || Me.name, ue = x ? ka(Me.id, x.id) : ka(Me.id, Q), be = le(Me, ue), pe = Oe(ue, be);
      return /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__body", children: [
        /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__header", children: [
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "map-selector-modal__icon-btn",
              onClick: () => j(null),
              "aria-label": l("map_selector.back"),
              children: /* @__PURE__ */ _.jsx(Bg, { size: 18 })
            }
          ),
          /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__title-wrap", children: [
            /* @__PURE__ */ _.jsx("h3", { className: "map-selector-modal__title", children: ce }),
            pe.length > 0 && /* @__PURE__ */ _.jsx("p", { className: "map-selector-modal__subtitle", children: pe.join(" · ") })
          ] }),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "map-selector-modal__icon-btn",
              onClick: J,
              "aria-label": l("map_selector.close"),
              children: /* @__PURE__ */ _.jsx(Qi, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__inspect", children: [
          /* @__PURE__ */ _.jsx("div", { className: "map-selector-modal__stage", children: ft(oe, ce, be, !0) }),
          /* @__PURE__ */ _.jsx("div", { className: "map-selector-modal__rooms-line", children: be?.rooms && be.rooms.length > 0 ? be.rooms.join(" · ") : be?.status === "expired" ? l("map_selector.preview_expired") : l("map_selector.no_rooms_named") }),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: `map-selector-modal__primary-cta ${ue ? "map-selector-modal__primary-cta--active" : ""}`,
              disabled: ue || p,
              onClick: () => {
                ve(Me);
              },
              children: ue ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                /* @__PURE__ */ _.jsx(Ku, { size: 16 }),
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
          /* @__PURE__ */ _.jsx("p", { className: "map-selector-modal__subtitle", children: l("map_selector.floors_count", { count: w.length }) })
        ] }),
        /* @__PURE__ */ _.jsx(
          "button",
          {
            type: "button",
            className: "map-selector-modal__icon-btn",
            onClick: J,
            "aria-label": l("map_selector.close"),
            children: /* @__PURE__ */ _.jsx(Qi, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ _.jsx("div", { className: "map-selector-modal__list", role: "listbox", "aria-label": l("map_selector.title"), children: w.map((oe) => {
        const ce = String(oe.id), ue = x ? ka(oe.id, x.id) : ka(oe.id, Q), be = oe.custom_name || oe.name, pe = le(oe, ue), Le = Oe(ue, pe), $n = pe?.status === "expired";
        return /* @__PURE__ */ _.jsxs(
          "div",
          {
            className: `map-selector-modal__item ${ue ? "map-selector-modal__item--selected" : ""} ${$n ? "map-selector-modal__item--expired" : ""}`,
            children: [
              /* @__PURE__ */ _.jsx(
                "button",
                {
                  type: "button",
                  className: "map-selector-modal__thumb-btn",
                  onClick: () => j(ce),
                  "aria-label": `${l("map_selector.inspect_map")}: ${be}`,
                  children: ft(ce, be, pe, !1)
                }
              ),
              /* @__PURE__ */ _.jsxs(
                "button",
                {
                  type: "button",
                  className: "map-selector-modal__select-btn",
                  onClick: () => {
                    ve(oe);
                  },
                  role: "option",
                  "aria-selected": ue,
                  children: [
                    /* @__PURE__ */ _.jsx("span", { className: "map-selector-modal__item-name", children: be }),
                    Le.length > 0 && /* @__PURE__ */ _.jsx("span", { className: "map-selector-modal__item-meta", children: Le.join(" · ") })
                  ]
                }
              ),
              /* @__PURE__ */ _.jsxs("div", { className: "map-selector-modal__item-actions", children: [
                ue && /* @__PURE__ */ _.jsx(Ku, { size: 16, className: "map-selector-modal__item-check" }),
                /* @__PURE__ */ _.jsx(
                  "button",
                  {
                    type: "button",
                    className: "map-selector-modal__inspect-btn",
                    onClick: () => j(ce),
                    "aria-label": `${l("map_selector.inspect_map")}: ${be}`,
                    title: l("map_selector.inspect_map"),
                    children: /* @__PURE__ */ _.jsx(K0, { size: 15 })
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
function B5({
  cleaningMode: n,
  onClick: o,
  onRepeatClick: i,
  repeatCount: l = 1
}) {
  const { t: s } = Be(), { phase: d, isCustomizedCleaning: m } = Xn(), p = d === "cleaning" || d === "paused", g = (k) => m ? Xg : ah(k) || Vg, v = (k) => m ? s("customize.title") : th(k, s) || s("cleaning_mode.custom"), y = (k) => {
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
        onClick: y,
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
}, G5 = function(n, o) {
  return o;
}, Ze = function(n, o, i) {
  i && typeof i == "function" && i(n, o);
}, K5 = function(n) {
  return -Math.cos(n * Math.PI) / 2 + 0.5;
}, q5 = function(n) {
  return n;
}, V5 = function(n) {
  return n * n;
}, X5 = function(n) {
  return n * (2 - n);
}, $5 = function(n) {
  return n < 0.5 ? 2 * n * n : -1 + (4 - 2 * n) * n;
}, P5 = function(n) {
  return n * n * n;
}, I5 = function(n) {
  return --n * n * n + 1;
}, F5 = function(n) {
  return n < 0.5 ? 4 * n * n * n : (n - 1) * (2 * n - 2) * (2 * n - 2) + 1;
}, Q5 = function(n) {
  return n * n * n * n;
}, W5 = function(n) {
  return 1 - --n * n * n * n;
}, J5 = function(n) {
  return n < 0.5 ? 8 * n * n * n * n : 1 - 8 * --n * n * n * n;
}, eT = function(n) {
  return n * n * n * n * n;
}, tT = function(n) {
  return 1 + --n * n * n * n * n;
}, nT = function(n) {
  return n < 0.5 ? 16 * n * n * n * n * n : 1 + 16 * --n * n * n * n * n;
}, Vh = {
  easeOut: K5,
  linear: q5,
  easeInQuad: V5,
  easeOutQuad: X5,
  easeInOutQuad: $5,
  easeInCubic: P5,
  easeOutCubic: I5,
  easeInOutCubic: F5,
  easeInQuart: Q5,
  easeOutQuart: W5,
  easeInOutQuart: J5,
  easeInQuint: eT,
  easeOutQuint: tT,
  easeInOutQuint: nT
}, Xh = function(n) {
  typeof n == "number" && cancelAnimationFrame(n);
}, vn = function(n) {
  n.mounted && (Xh(n.animation), n.isAnimating = !1, n.animation = null, n.velocity = null);
};
function $h(n, o, i, l) {
  if (n.mounted) {
    var s = (/* @__PURE__ */ new Date()).getTime(), d = 1;
    vn(n), n.animation = function() {
      if (!n.mounted)
        return Xh(n.animation);
      var m = (/* @__PURE__ */ new Date()).getTime() - s, f = m / i, p = Vh[o], g = p(f);
      m >= i ? (l(d), n.animation = null) : n.animation && (l(g), requestAnimationFrame(n.animation));
    }, requestAnimationFrame(n.animation);
  }
}
function aT(n) {
  var o = n.scale, i = n.positionX, l = n.positionY;
  return !(Number.isNaN(o) || Number.isNaN(i) || Number.isNaN(l));
}
function Aa(n, o, i, l) {
  var s = aT(o);
  if (!(!n.mounted || !s)) {
    var d = n.setState, m = n.state, f = m.scale, p = m.positionX, g = m.positionY, v = o.scale - f, y = o.positionX - p, k = o.positionY - g;
    i === 0 ? d(o.scale, o.positionX, o.positionY) : $h(n, l, i, function(S) {
      S !== 1 ? n.isAnimating = !0 : n.isAnimating = !1;
      var T = f + v * S, A = p + y * S, M = g + k * S;
      d(T, A, M);
    });
  }
}
function oT(n, o, i) {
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
var iT = function(n, o, i, l, s, d, m) {
  var f = n > o ? i * (m ? 0.5 : 1) : 0, p = l > s ? d * (m ? 0.5 : 1) : 0, g = n - o - f, v = f, y = l - s - p, k = p;
  return {
    minPositionX: g,
    maxPositionX: v,
    minPositionY: y,
    maxPositionY: k,
    scaleWidthFactor: f,
    scaleHeightFactor: p
  };
}, Ad = function(n, o) {
  var i = n.wrapperComponent, l = n.contentComponent, s = n.setup, d = s.centerZoomedOut, m = s.disablePadding;
  if (!i || !l)
    throw new Error("Components are not mounted");
  var f = oT(i, l, o), p = f.wrapperWidth, g = f.wrapperHeight, v = f.newContentWidth, y = f.newContentHeight, k = f.newDiffWidth, S = f.newDiffHeight, T = iT(p, v, k, g, y, S, !!d), A = p >= v && g >= y;
  m && A && !d && (T.minPositionX = 0, T.maxPositionX = 0, T.minPositionY = 0, T.maxPositionY = 0);
  var M = n.setup, j = M.minPositionX, Z = M.maxPositionX, D = M.minPositionY, Y = M.maxPositionY;
  return j != null && (T.minPositionX = p * (1 - o) + j * o), Z != null && (T.maxPositionX = Z * o), D != null && (T.minPositionY = g * (1 - o) + D * o), Y != null && (T.maxPositionY = Y * o), T;
}, Ji = function(n, o, i, l) {
  return l ? n < o ? Fa(o, 2) : n > i ? Fa(i, 2) : Fa(n, 2) : Fa(n, 2);
}, Vo = function(n, o) {
  var i = Ad(n, o);
  return n.bounds = i, i;
};
function rr(n, o, i, l, s, d, m) {
  var f = i.minPositionX, p = i.minPositionY, g = i.maxPositionX, v = i.maxPositionY, y = 0, k = 0;
  m && (y = s, k = d);
  var S = Ji(n, f - y, g + y, l), T = Ji(o, p - k, v + k, l);
  return { x: S, y: T };
}
function rs(n, o, i, l, s, d) {
  var m = n.state, f = m.scale, p = m.positionX, g = m.positionY, v = l - f;
  if (typeof o != "number" || typeof i != "number")
    return console.error("Mouse X and Y position were not provided!"), { x: p, y: g };
  var y = p - o * v, k = g - i * v, S = rr(y, k, s, d, 0, 0, null);
  return S;
}
var Ag = 1e-7;
function lr(n, o, i, l, s) {
  var d = s ? l : 0, m = Math.max(o - d, Ag), f = i + d;
  return !Number.isNaN(i) && n >= f ? f : !Number.isNaN(o) && n <= m ? m : Math.max(n, Ag);
}
var Cg = function(n, o) {
  var i = n.setup.panning.excluded, l = n.isInitialized, s = n.wrapperComponent, d = o.target, m = "shadowRoot" in d && "composedPath" in o, f = m ? o.composedPath().some(function(v) {
    return v instanceof Element ? s?.contains(v) : !1;
  }) : s?.contains(d), p = l && d && f;
  if (!p)
    return !1;
  var g = sr(d, i);
  return !(g || d.getAttribute("draggable") === "true" || d.getAttribute("contenteditable") === "true" || d.isContentEditable);
}, Mg = function(n) {
  var o = n.isInitialized, i = n.isPanning, l = n.setup, s = l.panning.disabled, d = o && i && !s;
  return !!d;
}, rT = function(n, o) {
  var i = n.state, l = i.positionX, s = i.positionY;
  n.isPanning = !0;
  var d = o.clientX, m = o.clientY;
  n.startCoords = { x: d - l, y: m - s };
}, lT = function(n, o) {
  var i = o.touches, l = n.state, s = l.positionX, d = l.positionY;
  n.isPanning = !0;
  var m = i.length === 1;
  if (m) {
    var f = i[0].clientX, p = i[0].clientY;
    n.startCoords = { x: f - s, y: p - d };
  }
};
function sT(n) {
  var o = n.state, i = o.positionX, l = o.positionY, s = o.scale, d = n.setup, m = d.disabled, f = d.limitToBounds, p = d.centerZoomedOut, g = n.wrapperComponent;
  if (!(m || !g || !n.bounds)) {
    var v = n.bounds, y = v.maxPositionX, k = v.minPositionX, S = v.maxPositionY, T = v.minPositionY, A = i > y || i < k, M = l > S || l < T, j = i > y ? g.offsetWidth : n.setup.minPositionX || 0, Z = l > S ? g.offsetHeight : n.setup.minPositionY || 0, D = rs(n, j, Z, s, n.bounds, f || p), Y = D.x, G = D.y;
    return {
      scale: s,
      positionX: A ? Y : i,
      positionY: M ? G : l
    };
  }
}
function Ph(n, o, i, l, s) {
  var d = n.setup.limitToBounds, m = n.wrapperComponent, f = n.bounds, p = n.state, g = p.scale, v = p.positionX, y = p.positionY;
  if (!(m === null || f === null || o === v && i === y)) {
    var k = rr(o, i, f, d, l, s, m), S = k.x, T = k.y;
    n.setState(g, S, T);
  }
}
var cT = function(n, o, i) {
  var l = n.startCoords, s = n.state, d = n.setup.panning, m = d.lockAxisX, f = d.lockAxisY, p = s.positionX, g = s.positionY;
  if (!l)
    return { x: p, y: g };
  var v = o - l.x, y = i - l.y, k = m ? p : v, S = f ? g : y;
  return { x: k, y: S };
}, Ta = function(n, o, i) {
  var l = n.setup, s = n.state, d = l.minScale, m = l.disablePadding, f = l.centerZoomedOut, p = i ?? s.scale;
  return o > 0 && p >= d && !m && !f ? o : 0;
}, xa;
(function(n) {
  n.TRACK_PAD = "track_pad", n.MOUSE = "mouse", n.TOUCH = "touch";
})(xa || (xa = {}));
var uT = function(n) {
  var o = n.mounted, i = n.wrapperComponent, l = n.contentComponent, s = n.setup, d = s.disabled, m = s.velocityAnimation, f = s.limitToBounds, p = n.state.scale, g = m.disabled;
  if (g || d || !o || !i || !l)
    return !1;
  if (!f)
    return !0;
  var v = i.offsetWidth < l.offsetWidth * p || i.offsetHeight < l.offsetHeight * p;
  return v;
}, dT = function(n) {
  var o = n.mounted, i = n.velocity, l = n.bounds, s = n.setup, d = s.disabled, m = s.velocityAnimation, f = m.disabled, p = !f && !d && o;
  return !(!p || !i || !l);
};
function mT(n, o) {
  var i = n.setup.velocityAnimation, l = i.animationTime, s = i.maxAnimationTime, d = i.inertia;
  return Math.min(l * Math.max(1, Math.abs(o / d)), s);
}
function Og(n, o, i, l, s, d, m, f, p, g) {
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
  return l ? o : Ji(n, d, m, s);
}
function fT(n) {
  var o = 1, i = n.offsetWidth / window.innerWidth;
  return Number.isNaN(i) ? o : Math.min(o, i);
}
var Lu = function(n, o, i) {
  var l = 0, s = n * i;
  return Number.isNaN(s) ? l : n < 0 ? Math.max(s, -o) : Math.min(s, o);
};
function _T(n, o, i) {
  var l, s, d = uT(n);
  if (d) {
    var m = n.lastMousePosition, f = n.velocityTime, p = n.setup, g = n.wrapperComponent, v = p.velocityAnimation, y = v.maxStrengthMouse, k = v.maxStrengthTouch, S = v.sensitivityTouch, T = v.sensitivityMouse, A = Date.now();
    if (m && f && g) {
      var M = fT(g), j = (l = {}, l[xa.TOUCH] = S, l[xa.MOUSE] = T, l)[i], Z = (s = {}, s[xa.TOUCH] = k, s[xa.MOUSE] = y, s)[i], D = o.x - m.x, Y = o.y - m.y, G = Lu(D / M, Z, j), te = Lu(Y / M, Z, j), X = A - f, W = D * D + Y * Y, re = Lu(Math.sqrt(W) / X, Z, j);
      n.velocity = { velocityX: G, velocityY: te, total: re };
    }
    n.lastMousePosition = o, n.velocityTime = A;
  }
}
function pT(n) {
  var o = n.velocity, i = n.bounds, l = n.setup, s = n.wrapperComponent, d = dT(n);
  if (!(!d || !o || !i || !s)) {
    var m = o.velocityX, f = o.velocityY, p = o.total, g = i.maxPositionX, v = i.minPositionX, y = i.maxPositionY, k = i.minPositionY, S = l.limitToBounds, T = l.autoAlignment, A = l.zoomAnimation, M = l.panning, j = M.lockAxisY, Z = M.lockAxisX, D = A.animationType, Y = T.sizeX, G = T.sizeY, te = T.velocityAlignmentTime, X = te, W = mT(n, p), re = Math.max(W, X), _e = Ta(n, Y), ie = Ta(n, G), I = _e * s.offsetWidth / 100, K = ie * s.offsetHeight / 100, $ = g + I, F = v - I, w = y + K, Q = k - K, ee = n.state, me = (/* @__PURE__ */ new Date()).getTime();
    $h(n, D, re, function(ae) {
      var x = n.state, L = x.scale, J = x.positionX, ne = x.positionY, le = (/* @__PURE__ */ new Date()).getTime() - me, ve = le / X, xe = Vh[T.animationType], Me = 1 - xe(Math.min(1, ve)), Oe = 1 - ae, ft = J + m * Oe, oe = ne + f * Oe, ce = Og(ft, ee.positionX, J, Z, S, v, g, F, $, Me), ue = Og(oe, ee.positionY, ne, j, S, k, y, Q, w, Me);
      if (J !== ft || ne !== oe) {
        n.setState(L, ce, ue);
        var be = n.props.onPanning;
        be && be(De(n), {});
      }
    });
  }
}
function jg(n, o) {
  var i = n.state, l = i.scale, s = i.positionX, d = i.positionY;
  n.panStartPosition = { x: s, y: d }, vn(n), Vo(n, l), window.TouchEvent !== void 0 && o instanceof TouchEvent ? lT(n, o) : rT(n, o);
}
function Ih(n, o) {
  var i = n.state.scale, l = n.setup, s = l.minScale, d = l.autoAlignment, m = d.disabled, f = d.sizeX, p = d.sizeY, g = d.animationTime, v = d.animationType, y = m || i < s || !f && !p;
  if (!y) {
    var k = sT(n);
    k && Aa(n, k, g, v);
  }
}
function Rg(n, o, i, l) {
  var s = n.startCoords, d = n.setup, m = d.autoAlignment, f = m.sizeX, p = m.sizeY;
  if (s) {
    var g = cT(n, o, i), v = g.x, y = g.y, k = Ta(n, f), S = Ta(n, p);
    _T(n, { x: v, y }, l), Ph(n, v, y, k, S);
  }
}
function gT(n, o) {
  if (n.isPanning) {
    var i = n.velocity, l = n.wrapperComponent, s = n.contentComponent;
    n.isPanning = !1;
    var d = n.state, m = d.positionX, f = d.positionY, p = d.scale, g = n.panStartPosition;
    if (n.panStartPosition = null, g) {
      var v = m - g.x, y = f - g.y;
      if (v * v + y * y <= 25)
        return;
    }
    n.isAnimating = !1, n.animation = null;
    var k = l?.offsetWidth || 0, S = l?.offsetHeight || 0, T = (s?.offsetWidth || 0) * p, A = (s?.offsetHeight || 0) * p, M = !n.setup.limitToBounds || k < T || S < A, j = !o && i && i.total > 0.1 && M;
    j ? pT(n) : Ih(n);
  }
}
function Cd(n, o, i, l) {
  var s = n.setup, d = s.minScale, m = s.maxScale, f = s.limitToBounds, p = lr(Fa(o, 2), d, m, 0, !1), g = Vo(n, p), v = rs(n, i, l, p, g, f), y = v.x, k = v.y;
  return { scale: p, positionX: y, positionY: k };
}
function Md(n, o, i) {
  var l = n.state.scale, s = n.wrapperComponent, d = n.setup, m = d.minScale, f = d.maxScale, p = d.limitToBounds, g = d.zoomAnimation, v = g.disabled, y = g.animationTime, k = g.animationType, S = l >= m && l <= f, T = v || S;
  if ((l >= 1 || p) && Ih(n), !(T || !s || !n.mounted)) {
    var A = o || s.offsetWidth / 2, M = i || s.offsetHeight / 2, j = l < m ? m : f, Z = Cd(n, j, A, M);
    Z && Aa(n, Z, y, k);
  }
}
var un = function() {
  return un = Object.assign || function(o) {
    for (var i, l = 1, s = arguments.length; l < s; l++) {
      i = arguments[l];
      for (var d in i) Object.prototype.hasOwnProperty.call(i, d) && (o[d] = i[d]);
    }
    return o;
  }, un.apply(this, arguments);
};
function Dg(n, o, i) {
  for (var l = 0, s = o.length, d; l < s; l++)
    (d || !(l in o)) && (d || (d = Array.prototype.slice.call(o, 0, l)), d[l] = o[l]);
  return n.concat(d || Array.prototype.slice.call(o));
}
var Uu = {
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
}, ed = {
  wrapperClass: "react-transform-wrapper",
  contentClass: "react-transform-component"
}, Fh = function(n) {
  var o, i, l, s, d, m, f, p, g, v = Math.max((o = n.minScale) !== null && o !== void 0 ? o : Ia.minScale, 1e-7), y = (i = n.maxScale) !== null && i !== void 0 ? i : Ia.maxScale, k = (l = n.initialScale) !== null && l !== void 0 ? l : Uu.scale, S = Math.min(Math.max(k, v), y), T = Ji((s = n.initialPositionX) !== null && s !== void 0 ? s : Uu.positionX, (d = n.minPositionX) !== null && d !== void 0 ? d : -1 / 0, (m = n.maxPositionX) !== null && m !== void 0 ? m : 1 / 0, n.minPositionX != null || n.maxPositionX != null), A = Ji((f = n.initialPositionY) !== null && f !== void 0 ? f : Uu.positionY, (p = n.minPositionY) !== null && p !== void 0 ? p : -1 / 0, (g = n.maxPositionY) !== null && g !== void 0 ? g : 1 / 0, n.minPositionY != null || n.maxPositionY != null);
  return {
    previousScale: S,
    scale: S,
    positionX: T,
    positionY: A
  };
}, Lg = function(n) {
  var o = un({}, Ia);
  return Object.keys(n).forEach(function(i) {
    var l = i, s = typeof n[l] < "u", d = typeof Ia[l] < "u";
    if (d && s) {
      var m = Object.prototype.toString.call(Ia[l]), f = m === "[object Object]", p = m === "[object Array]";
      f ? o[l] = un(un({}, Ia[l]), n[l]) : p ? o[l] = Dg(Dg([], Ia[l], !0), n[l]) : o[l] = n[l];
    }
  }), o.minScale <= 0 && (o.minScale = 1e-7), o;
}, Qh = function(n, o, i) {
  var l = n.state.scale, s = n.wrapperComponent, d = n.setup, m = d.maxScale, f = d.minScale, p = d.zoomAnimation, g = d.smooth, v = p.size;
  if (!s)
    throw new Error("Wrapper is not mounted");
  var y = g ? l * Math.exp(o * i) : l + o * i, k = lr(Fa(y, 3), f, m, v, !1);
  return k;
};
function Wh(n, o, i, l, s) {
  var d, m, f = n.wrapperComponent, p = n.state, g = p.scale, v = p.positionX, y = p.positionY, k = n.setup.zoomAnimation;
  if (!f)
    return console.error("No WrapperComponent found");
  var S = k.disabled ? 0 : l, T = f.offsetWidth, A = f.offsetHeight, M = (T / 2 - v) / g, j = (A / 2 - y) / g, Z = Qh(n, o, i), D = Cd(n, Z, M, j);
  if (!D)
    return console.error("Error during zoom event. New transformation state was not calculated.");
  var Y = n.props, G = Y.onZoomStart, te = Y.onZoom, X = Y.onZoomStop, W = new MouseEvent("mousemove", { bubbles: !0 }), re = De(n);
  Ze(re, W, G), Ze(re, W, te), Aa(n, D, S, s);
  var _e = (m = (d = f.ownerDocument) === null || d === void 0 ? void 0 : d.defaultView) !== null && m !== void 0 ? m : typeof window < "u" ? window : null;
  _e && _e.setTimeout(function() {
    n.mounted && Ze(De(n), W, X);
  }, S);
}
function Jh(n, o, i, l) {
  var s, d, m = n.setup, f = n.wrapperComponent, p = n.contentComponent, g = m.limitToBounds, v = m.centerOnInit, y = Fh(n.props), k = n.state, S = k.scale, T = k.positionX, A = k.positionY;
  if (f) {
    var M = y.positionX, j = y.positionY;
    if (v && p) {
      var Z = Od(y.scale, f, p);
      M = Z.positionX, j = Z.positionY;
    }
    var D = Ad(n, y.scale), Y = rr(M, j, D, g, 0, 0, f), G = {
      scale: y.scale,
      positionX: Y.x,
      positionY: Y.y
    };
    if (!(S === y.scale && T === y.positionX && A === y.positionY)) {
      l?.();
      var te = n.props, X = te.onZoomStart, W = te.onZoom, re = te.onZoomStop, _e = new MouseEvent("mousemove", { bubbles: !0 }), ie = De(n);
      Ze(ie, _e, X), Ze(ie, _e, W), Aa(n, G, o, i);
      var I = (d = (s = f.ownerDocument) === null || s === void 0 ? void 0 : s.defaultView) !== null && d !== void 0 ? d : typeof window < "u" ? window : null;
      I && I.setTimeout(function() {
        n.mounted && Ze(De(n), _e, re);
      }, o);
    }
  }
}
function hT(n, o, i, l) {
  var s = n.getBoundingClientRect(), d = o.getBoundingClientRect(), m = i.getBoundingClientRect(), f = d.x * l.scale, p = d.y * l.scale;
  return {
    x: (s.x - m.x + f) / l.scale,
    y: (s.y - m.y + p) / l.scale
  };
}
function vT(n, o, i, l, s) {
  l === void 0 && (l = 0), s === void 0 && (s = 0);
  var d = n.wrapperComponent, m = n.contentComponent, f = n.state, p = n.setup, g = p.limitToBounds, v = p.minScale, y = p.maxScale;
  if (!d || !m)
    return f;
  var k = d.getBoundingClientRect(), S = o.getBoundingClientRect(), T = hT(o, d, m, f), A = T.x, M = T.y, j = S.width / f.scale, Z = S.height / f.scale, D = d.offsetWidth / j, Y = d.offsetHeight / Z, G = lr(i || Math.min(D, Y), v, y, 0, !1), te = (k.width - j * G) / 2, X = (k.height - Z * G) / 2, W = (k.left - A) * G + te + l, re = (k.top - M) * G + X + s, _e = Ad(n, G), ie = rr(W, re, _e, g, 0, 0, d), I = ie.x, K = ie.y;
  return { positionX: I, positionY: K, scale: G };
}
var yT = function(n) {
  return function(o, i, l) {
    o === void 0 && (o = 0.5), i === void 0 && (i = 300), l === void 0 && (l = "easeOut"), Wh(n, 1, o, i, l);
  };
}, bT = function(n) {
  return function(o, i, l) {
    o === void 0 && (o = 0.5), i === void 0 && (i = 300), l === void 0 && (l = "easeOut"), Wh(n, -1, o, i, l);
  };
}, ST = function(n) {
  return function(o, i, l, s, d) {
    s === void 0 && (s = 300), d === void 0 && (d = "easeOut");
    var m = n.state, f = m.positionX, p = m.positionY, g = m.scale, v = n.wrapperComponent, y = n.contentComponent, k = n.setup.disabled;
    if (!(k || !v || !y)) {
      var S = {
        positionX: Number.isNaN(o) ? f : o,
        positionY: Number.isNaN(i) ? p : i,
        scale: Number.isNaN(l) ? g : l
      };
      Aa(n, S, s, d);
    }
  };
}, kT = function(n) {
  return function(o, i) {
    o === void 0 && (o = 200), i === void 0 && (i = "easeOut"), Jh(n, o, i);
  };
}, xT = function(n) {
  return function(o, i, l) {
    i === void 0 && (i = 200), l === void 0 && (l = "easeOut");
    var s = n.state, d = n.wrapperComponent, m = n.contentComponent;
    if (d && m) {
      var f = Od(o || s.scale, d, m);
      Aa(n, f, i, l);
    }
  };
}, wT = function(n) {
  return function(o, i, l, s, d, m) {
    l === void 0 && (l = 600), s === void 0 && (s = "easeOut"), d === void 0 && (d = 0), m === void 0 && (m = 0), vn(n);
    var f = n.wrapperComponent, p = typeof o == "string" ? document.getElementById(o) : o;
    if (f && p && f.contains(p)) {
      var g = vT(n, p, i, d, m);
      Aa(n, g, l, s);
    }
  };
}, Jl = function(n) {
  return {
    instance: n,
    state: n.state,
    zoomIn: yT(n),
    zoomOut: bT(n),
    setTransform: ST(n),
    resetTransform: kT(n),
    centerView: xT(n),
    zoomToElement: wT(n)
  };
}, ev = function(n) {
  return {
    instance: n,
    state: n.state
  };
}, De = function(n) {
  var o = {};
  return Object.assign(o, ev(n)), Object.assign(o, Jl(n)), o;
}, Yu = !1;
function Zu() {
  try {
    var n = {
      get passive() {
        return Yu = !0, !1;
      }
    };
    return n;
  } catch {
    return Yu = !1, Yu;
  }
}
var Yl = ".".concat(ed.wrapperClass), sr = function(n, o) {
  return o.some(function(i) {
    return n.matches("".concat(Yl, " ").concat(i, ", ").concat(Yl, " .").concat(i, ", ").concat(Yl, " ").concat(i, " *, ").concat(Yl, " .").concat(i, " *"));
  });
}, er = function(n) {
  n && clearTimeout(n);
}, ET = function(n) {
  return Number.parseFloat(n.toFixed(8));
}, tv = function(n, o, i) {
  var l = ET(i);
  return "translate(".concat(n, "px, ").concat(o, "px) scale(").concat(l, ")");
}, Od = function(n, o, i) {
  var l = i.offsetWidth * n, s = i.offsetHeight * n, d = (o.offsetWidth - l) / 2, m = (o.offsetHeight - s) / 2;
  return {
    scale: n,
    positionX: d,
    positionY: m
  };
};
function TT(n, o) {
  n != null && (typeof n == "function" ? n(o) : n.current = o);
}
function zT(n) {
  return function(o) {
    n.forEach(function(i) {
      typeof i == "function" ? i(o) : i != null && (i.current = o);
    });
  };
}
var nv = function(n, o) {
  var i = n.setup.wheel, l = i.disabled, s = i.wheelDisabled, d = i.touchPadDisabled, m = i.excluded, f = n.isInitialized, p = n.isPanning, g = o.target, v = f && !p && !l && g;
  if (!v || s && !o.ctrlKey || d && o.ctrlKey)
    return !1;
  var y = sr(g, m);
  if (y)
    return !1;
  var k = n.isPressingKeys(n.setup.wheel.activationKeys);
  return !!k;
}, NT = function(n, o) {
  var i = n.setup, l = i.disabled, s = i.trackPadPanning, d = s.activationKeys, m = s.excluded;
  if (!n.wrapperComponent || !n.contentComponent || l || s.disabled || o.ctrlKey)
    return !1;
  var f = nv(n, o);
  if (f)
    return !1;
  var p = o.target, g = sr(p, m);
  if (g)
    return !1;
  var v = n.isPressingKeys(d);
  return !!v;
}, AT = function(n) {
  return n ? n.deltaY < 0 ? 1 : -1 : 0;
};
function CT(n, o) {
  var i = AT(n), l = G5(o, i);
  return l;
}
function av(n, o, i) {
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
var MT = function(n, o, i, l, s) {
  var d = n.state.scale, m = n.wrapperComponent, f = n.setup, p = f.maxScale, g = f.minScale, v = f.zoomAnimation, y = f.disablePadding, k = v.size, S = v.disabled;
  if (!m)
    throw new Error("Wrapper is not mounted");
  var T = d + o * i, A = l ? !1 : !S, M = lr(T, g, p, k, A && !y);
  return M;
}, ov = function(n, o) {
  var i = n.previousWheelEvent, l = n.state.scale, s = n.setup, d = s.maxScale, m = s.minScale;
  return i ? l < d || l > m || Math.sign(i.deltaY) !== Math.sign(o.deltaY) || i.deltaY > 0 && i.deltaY < o.deltaY || i.deltaY < 0 && i.deltaY > o.deltaY || Math.sign(i.deltaY) !== Math.sign(o.deltaY) : !1;
}, OT = function(n, o) {
  var i = n.setup.pinch, l = i.disabled, s = i.excluded, d = n.isInitialized, m = o.target, f = d && !l && m;
  if (!f)
    return !1;
  var p = sr(m, s);
  return !p;
}, jT = function(n) {
  var o = n.setup.pinch.disabled, i = n.isInitialized, l = n.pinchStartDistance, s = i && !o && l !== null;
  return !!s;
}, RT = function(n, o, i) {
  var l = i.getBoundingClientRect(), s = n.touches, d = s[0].clientX - l.left, m = s[0].clientY - l.top, f = s[1].clientX - l.left, p = s[1].clientY - l.top;
  return {
    x: (d + f) / 2 / o,
    y: (m + p) / 2 / o
  };
}, iv = function(n) {
  return Math.sqrt(Math.pow(n.touches[0].pageX - n.touches[1].pageX, 2) + Math.pow(n.touches[0].pageY - n.touches[1].pageY, 2));
}, DT = 5, LT = function(n, o) {
  var i = n.pinchStartScale, l = n.pinchStartDistance, s = n.setup, d = s.maxScale, m = s.minScale, f = s.zoomAnimation, p = s.disablePadding, g = s.pinch, v = f.size, y = f.disabled, k = g.step;
  if (!i || l === null)
    throw new Error("Pinch touches distance was not provided");
  if (o < 0)
    return n.state.scale;
  var S = o / l, T = S * i, A = (T - i) * (k / DT), M = i + A, j = M === 1 / 0 ? 0 : Fa(M, 10);
  return lr(j, m, d, v, !y && !p);
}, rv = 160, lv = 100, UT = function(n, o) {
  var i = n.props, l = i.onWheelStart, s = i.onZoomStart;
  n.wheelStopEventTimer || (vn(n), Ze(De(n), o, l), Ze(De(n), o, s));
}, YT = function(n, o) {
  var i = n.props, l = i.onWheel, s = i.onZoom, d = n.contentComponent, m = n.setup, f = n.state, p = f.scale, g = m.limitToBounds, v = m.centerZoomedOut, y = m.zoomAnimation, k = m.wheel, S = m.disablePadding, T = m.smooth, A = y.size, M = y.disabled, j = k.step;
  if (!d)
    throw new Error("Component not mounted");
  o.preventDefault(), o.stopPropagation();
  var Z = CT(o, null), D = T ? j * Math.abs(o.deltaY) : j, Y = MT(n, Z, D, !o.ctrlKey);
  if (p !== Y) {
    var G = Vo(n, Y), te = av(o, d, p), X = M || A === 0 || v || S, W = g && X, re = rs(n, te.x, te.y, Y, G, W), _e = re.x, ie = re.y;
    n.previousWheelEvent = o, n.setState(Y, _e, ie), Ze(De(n), o, l), Ze(De(n), o, s);
  }
}, ZT = function(n, o) {
  var i = n.props, l = i.onWheelStop, s = i.onZoomStop;
  er(n.wheelAnimationTimer), n.wheelAnimationTimer = setTimeout(function() {
    n.mounted && (Md(n, o.x, o.y), n.wheelAnimationTimer = null);
  }, lv);
  var d = ov(n, o);
  d && (er(n.wheelStopEventTimer), n.wheelStopEventTimer = setTimeout(function() {
    n.mounted && (n.wheelStopEventTimer = null, Ze(De(n), o, l), Ze(De(n), o, s));
  }, rv));
}, HT = function(n, o) {
  var i = n.props, l = i.onWheelStart, s = i.onPanningStart;
  n.wheelStopEventTimer || (vn(n), Ze(De(n), o, l), Ze(De(n), o, s));
}, BT = function(n, o) {
  var i = n.props, l = i.onWheelStop, s = i.onPanningStop;
  er(n.wheelAnimationTimer), n.wheelAnimationTimer = setTimeout(function() {
    n.mounted && (Md(n, o.x, o.y), n.wheelAnimationTimer = null);
  }, lv);
  var d = ov(n, o);
  d && (er(n.wheelStopEventTimer), n.wheelStopEventTimer = setTimeout(function() {
    n.mounted && (n.wheelStopEventTimer = null, Ze(De(n), o, l), Ze(De(n), o, s));
  }, rv));
}, sv = function(n) {
  for (var o = 0, i = 0, l = 0; l < 2; l += 1)
    o += n.touches[l].clientX, i += n.touches[l].clientY;
  var s = o / 2, d = i / 2;
  return { x: s, y: d };
}, GT = function(n, o) {
  var i = iv(o);
  n.pinchStartDistance = i, n.lastDistance = i, n.pinchStartScale = n.state.scale, n.isPanning = !1, n.isPinching = !0, n.pinchPreviousCenter = sv(o), vn(n);
}, KT = function(n, o) {
  var i = n.contentComponent, l = n.pinchStartDistance, s = n.wrapperComponent, d = n.pinchPreviousCenter, m = n.state.scale, f = n.setup, p = f.limitToBounds, g = f.centerZoomedOut, v = f.zoomAnimation, y = f.autoAlignment, k = f.pinch, S = f.panning, T = v.disabled, A = v.size, M = k.allowPanning;
  if (!(l === null || !i)) {
    var j = RT(o, m, i);
    if (!(!Number.isFinite(j.x) || !Number.isFinite(j.y))) {
      var Z = iv(o), D = LT(n, Z), Y = sv(o), G = m / D, te = (Y.x - (d?.x || 0)) * G, X = (Y.y - (d?.y || 0)) * G;
      if (!(D === m && te === 0 && X === 0)) {
        n.pinchPreviousCenter = Y;
        var W = Vo(n, D), re = T || A === 0 || g, _e = p && re, ie = rs(n, j.x, j.y, D, W, _e), I = ie.x, K = ie.y;
        if (n.pinchMidpoint = j, n.lastDistance = Z, S.disabled || !M)
          n.setState(D, I, K);
        else {
          var $ = y.sizeX, F = y.sizeY, w = Ta(n, $, D), Q = Ta(n, F, D), ee = I + te, me = K + X, ae = rr(ee, me, W, p, w, Q, s), x = ae.x, L = ae.y;
          n.setState(D, x, L);
        }
      }
    }
  }
}, qT = function(n) {
  var o = n.pinchMidpoint;
  n.velocity = null, n.lastDistance = null, n.pinchMidpoint = null, n.pinchStartScale = null, n.pinchStartDistance = null, n.isPinching = !1, Md(n, o?.x, o?.y);
}, cv = function(n, o) {
  var i = n.props.onZoomStop, l = n.setup.doubleClick.animationTime;
  er(n.doubleClickStopEventTimer), n.doubleClickStopEventTimer = setTimeout(function() {
    n.doubleClickStopEventTimer = null, Ze(De(n), o, i);
  }, l);
}, VT = function(n, o) {
  var i = n.props, l = i.onZoomStart, s = i.onZoom, d = n.setup.doubleClick, m = d.animationTime, f = d.animationType;
  Ze(De(n), o, l), Jh(n, m, f, function() {
    return Ze(De(n), o, s);
  }), cv(n, o);
};
function XT(n, o) {
  return n === "toggle" ? o === 1 ? 1 : -1 : n === "zoomOut" ? -1 : 1;
}
function $T(n, o) {
  var i = n.setup, l = n.doubleClickStopEventTimer, s = n.state, d = n.contentComponent, m = s.scale, f = n.props, p = f.onZoomStart, g = f.onZoom, v = i.doubleClick, y = v.disabled, k = v.mode, S = v.step, T = v.animationTime, A = v.animationType;
  if (!y && !l) {
    if (k === "reset")
      return VT(n, o);
    if (!d)
      return console.error("No ContentComponent found");
    var M = XT(k, n.state.scale), j = Qh(n, M, S);
    if (m !== j) {
      Ze(De(n), o, p);
      var Z = av(o, d, m), D = Cd(n, j, Z.x, Z.y);
      if (!D)
        return console.error("Error during zoom event. New transformation state was not calculated.");
      Ze(De(n), o, g), Aa(n, D, T, A), cv(n, o);
    }
  }
}
var PT = function(n, o) {
  var i = n.isInitialized, l = n.setup, s = n.wrapperComponent, d = l.doubleClick, m = d.disabled, f = d.excluded, p = o.target, g = s?.contains(p), v = i && p && g && !m;
  if (!v)
    return !1;
  var y = sr(p, f);
  return !y;
}, IT = (
  /** @class */
  /* @__PURE__ */ (function() {
    function n(o) {
      var i = this;
      this.mounted = !0, this.onChangeCallbacks = /* @__PURE__ */ new Set(), this.onInitCallbacks = /* @__PURE__ */ new Set(), this.onTransformCallbacks = /* @__PURE__ */ new Set(), this.wrapperComponent = null, this.contentComponent = null, this.isInitialized = !1, this.bounds = null, this.previousWheelEvent = null, this.wheelStopEventTimer = null, this.wheelAnimationTimer = null, this.isPanning = !1, this.isWheelPanning = !1, this.startCoords = null, this.panStartPosition = null, this.lastTouch = null, this.isPinching = !1, this.distance = null, this.lastDistance = null, this.pinchStartDistance = null, this.pinchStartScale = null, this.pinchMidpoint = null, this.pinchPreviousCenter = null, this.doubleClickStopEventTimer = null, this.velocity = null, this.velocityTime = null, this.lastMousePosition = null, this.isAnimating = !1, this.animation = null, this.pressedKeys = {}, this.mount = function() {
        i.initializeWindowEvents();
      }, this.unmount = function() {
        i.cleanupWindowEvents();
      }, this.update = function(l) {
        i.props = l, i.wrapperComponent && i.contentComponent && Vo(i, i.state.scale), i.setup = Lg(l);
      }, this.initializeWindowEvents = function() {
        var l, s, d, m, f = Zu(), p = (l = i.wrapperComponent) === null || l === void 0 ? void 0 : l.ownerDocument, g = p?.defaultView;
        (s = i.wrapperComponent) === null || s === void 0 || s.addEventListener("wheel", i.onWheelPanning, f), (d = i.wrapperComponent) === null || d === void 0 || d.addEventListener("keyup", i.setKeyUnPressed, f), (m = i.wrapperComponent) === null || m === void 0 || m.addEventListener("keydown", i.setKeyPressed, f), g?.addEventListener("mousedown", i.onPanningStart, f), g?.addEventListener("mousemove", i.onPanning, f), g?.addEventListener("mouseup", i.onPanningStop, f), p?.addEventListener("mouseleave", i.clearPanning, f), g?.addEventListener("keyup", i.setKeyUnPressed, f), g?.addEventListener("keydown", i.setKeyPressed, f), g?.addEventListener("blur", i.handleWindowBlur);
      }, this.cleanupWindowEvents = function() {
        var l, s, d, m, f, p = Zu(), g = (l = i.wrapperComponent) === null || l === void 0 ? void 0 : l.ownerDocument, v = g?.defaultView;
        v?.removeEventListener("mousedown", i.onPanningStart, p), v?.removeEventListener("mousemove", i.onPanning, p), v?.removeEventListener("mouseup", i.onPanningStop, p), g?.removeEventListener("mouseleave", i.clearPanning, p), v?.removeEventListener("keyup", i.setKeyUnPressed, p), v?.removeEventListener("keydown", i.setKeyPressed, p), v?.removeEventListener("blur", i.handleWindowBlur), document.removeEventListener("mouseleave", i.clearPanning, p), (s = i.wrapperComponent) === null || s === void 0 || s.removeEventListener("wheel", i.onWheelPanning, p), (d = i.wrapperComponent) === null || d === void 0 || d.removeEventListener("keyup", i.setKeyUnPressed, p), (m = i.wrapperComponent) === null || m === void 0 || m.removeEventListener("keydown", i.setKeyPressed, p), vn(i), (f = i.observer) === null || f === void 0 || f.disconnect();
      }, this.handleInitializeWrapperEvents = function(l) {
        var s = Zu();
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
          var d = nv(i, l);
          d && (UT(i, l), YT(i, l), ZT(i, l));
        }
      }, this.onWheelPanning = function(l) {
        var s = i.props.onPanning, d = i.setup.trackPadPanning, m = d.lockAxisX, f = d.lockAxisY;
        i.syncModifierKeys(l);
        var p = NT(i, l);
        if (p) {
          l.preventDefault(), l.stopPropagation();
          var g = i.state, v = g.positionX, y = g.positionY, k = v - l.deltaX, S = y - l.deltaY, T = m ? v : k, A = f ? y : S, M = i.setup.autoAlignment, j = M.sizeX, Z = M.sizeY, D = Ta(i, j), Y = Ta(i, Z);
          T === v && A === y || (HT(i, l), Ph(i, T, A, D, Y), Ze(De(i), l, s), BT(i, l));
        }
      }, this.onPanningStart = function(l) {
        var s = i.setup.disabled, d = i.props.onPanningStart;
        if (!s) {
          i.syncModifierKeys(l);
          var m = Cg(i, l);
          if (m) {
            var f = i.isPressingKeys(i.setup.panning.activationKeys);
            f && (l.button === 0 && !i.setup.panning.allowLeftClickPan || l.button === 1 && !i.setup.panning.allowMiddleClickPan || l.button === 2 && !i.setup.panning.allowRightClickPan || (l.preventDefault(), l.stopPropagation(), vn(i), jg(i, l), Ze(De(i), l, d)));
          }
        }
      }, this.onPanning = function(l) {
        var s = i.setup.disabled, d = i.props.onPanning;
        if (!s) {
          if (i.syncModifierKeys(l), i.isPanning && l.buttons === 0) {
            i.clearPanning(l);
            return;
          }
          var m = Mg(i);
          if (m) {
            var f = i.isPressingKeys(i.setup.panning.activationKeys);
            f && (l.preventDefault(), l.stopPropagation(), Rg(i, l.clientX, l.clientY, xa.MOUSE), Ze(De(i), l, d));
          }
        }
      }, this.onPanningStop = function(l) {
        var s = i.setup.panning.velocityDisabled, d = i.props.onPanningStop;
        i.isPanning && (gT(i, s), Ze(De(i), l, d));
      }, this.onPinchStart = function(l) {
        var s = i.setup.disabled, d = i.props.onPinchStart;
        if (!s) {
          var m = OT(i, l);
          m && (GT(i, l), vn(i), Ze(De(i), l, d));
        }
      }, this.onPinch = function(l) {
        var s = i.setup.disabled, d = i.props.onPinch;
        if (!s) {
          var m = jT(i);
          m && (l.preventDefault(), l.stopPropagation(), KT(i, l), Ze(De(i), l, d));
        }
      }, this.onPinchStop = function(l) {
        var s = i.props.onPinchStop;
        i.pinchStartScale && (qT(i), Ze(De(i), l, s));
      }, this.onTouchPanningStart = function(l) {
        var s = i.setup, d = s.disabled, m = s.doubleClick, f = i.props.onPanningStart;
        if (!d) {
          var p = !m?.disabled, g = i.lastTouch && +/* @__PURE__ */ new Date() - i.lastTouch < 200;
          if (p && g && l.touches.length === 1)
            i.onDoubleClick(l);
          else {
            i.lastTouch = +/* @__PURE__ */ new Date(), vn(i);
            var v = l.touches, y = v.length === 1, k = v.length === 2, S = Cg(i, l);
            if (y) {
              if (!S)
                return;
              vn(i), jg(i, l), Ze(De(i), l, f);
            }
            k && i.onPinchStart(l);
          }
        }
      }, this.onTouchPanning = function(l) {
        var s = i.setup.disabled, d = i.props.onPanning;
        if (i.isPanning && l.touches.length === 1) {
          if (s)
            return;
          var m = Mg(i);
          if (!m)
            return;
          l.cancelable && l.preventDefault(), l.stopPropagation();
          var f = l.touches[0];
          Rg(i, f.clientX, f.clientY, xa.TOUCH), Ze(De(i), l, d);
        } else l.touches.length > 1 && i.onPinch(l);
      }, this.onTouchPanningStop = function(l) {
        i.onPanningStop(l), i.onPinchStop(l);
      }, this.onDoubleClick = function(l) {
        var s = i.setup.disabled;
        if (!s) {
          var d = PT(i, l);
          d && $T(i, l);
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
          var l = Od(i.state.scale, i.wrapperComponent, i.contentComponent);
          i.setState(l.scale, l.positionX, l.positionY);
        }
      }, this.handleTransformStyles = function(l, s, d) {
        return i.props.customTransform ? i.props.customTransform(l, s, d) : tv(l, s, d);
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
          }), Ze(p, { scale: i.state.scale, positionX: s, positionY: d }, m);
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
        i.cleanupWindowEvents(), i.wrapperComponent = l, i.contentComponent = s, Vo(i, i.state.scale), i.handleInitializeWrapperEvents(l), i.handleInitialize(s), i.initializeWindowEvents(), i.isInitialized = !0;
        var d = De(i);
        Ze(d, void 0, i.props.onInit), TT(i.props.ref, d);
      }, this.props = o, this.setup = Lg(this.props), this.state = Fh(this.props);
    }
    return n;
  })()
), cr = nr.createContext(null), FT = function(n, o) {
  return typeof n == "function" ? n(o) : n;
}, QT = nr.forwardRef(function(n, o) {
  var i = N.useRef(new IT(n)).current, l = FT(n.children, Jl(i));
  return N.useImperativeHandle(o, function() {
    return Jl(i);
  }, [i]), N.useEffect(function() {
    i.update(n);
  }, [i, n]), _.jsx(cr.Provider, un({ value: i }, { children: l }));
});
nr.forwardRef(function(n, o) {
  var i = N.useRef(null), l = N.useContext(cr);
  return N.useEffect(function() {
    return l.onChange(function(s) {
      if (i.current) {
        var d = 0, m = 0;
        i.current.style.transform = l.handleTransformStyles(d, m, 1 / s.instance.state.scale);
      }
    });
  }, [l]), _.jsx("div", un({}, n, { ref: zT([i, o]) }));
});
function WT(n, o) {
  o === void 0 && (o = {});
  var i = o.insertAt;
  if (!(typeof document > "u")) {
    var l = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
    s.type = "text/css", i === "top" && l.firstChild ? l.insertBefore(s, l.firstChild) : l.appendChild(s), s.styleSheet ? s.styleSheet.cssText = n : s.appendChild(document.createTextNode(n));
  }
}
var JT = `.transform-component-module_wrapper__SPB86 {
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
`, Hu = { wrapper: "transform-component-module_wrapper__SPB86", content: "transform-component-module_content__FBWxo", infiniteGrid: "transform-component-module_infiniteGrid__Z-aP3" };
WT(JT);
var ez = function(n) {
  var o = n.children, i = n.wrapperClass, l = i === void 0 ? "" : i, s = n.contentClass, d = s === void 0 ? "" : s, m = n.wrapperStyle, f = n.contentStyle, p = n.wrapperProps, g = p === void 0 ? {} : p, v = n.contentProps, y = v === void 0 ? {} : v, k = n.infinite, S = k === void 0 ? !1 : k, T = N.useContext(cr), A = T.init, M = T.cleanupWindowEvents, j = N.useRef(null), Z = N.useRef(null), D = N.useRef(null);
  return N.useEffect(function() {
    var Y = j.current, G = Z.current;
    return Y !== null && G !== null && A && A?.(Y, G), function() {
      M?.();
    };
  }, []), N.useEffect(function() {
    if (S) {
      var Y = D.current;
      if (Y) {
        var G = function() {
          var te = T.state, X = te.positionX, W = te.positionY;
          Y.style.backgroundPosition = "".concat(X, "px ").concat(W, "px");
        };
        return G(), T.onChange(G);
      }
    }
  }, [S, T]), _.jsxs("div", un({}, g, { ref: j, className: "".concat(ed.wrapperClass, " ").concat(Hu.wrapper, " ").concat(l), style: m }, { children: [S && _.jsx("div", { ref: D, className: Hu.infiniteGrid, "aria-hidden": !0 }), _.jsx("div", un({}, y, { ref: Z, className: "".concat(ed.contentClass, " ").concat(Hu.content, " ").concat(d), style: un(un({}, f), { transform: tv(T.state.positionX, T.state.positionY, T.state.scale) }) }, { children: o }))] }));
};
function tz(n, o) {
  var i = Math.max(0, Math.min(n.x + n.width, o.x + o.width) - Math.max(n.x, o.x)), l = Math.max(0, Math.min(n.y + n.height, o.y + o.height) - Math.max(n.y, o.y));
  return i * l;
}
function nz(n) {
  var o = n.elementX, i = n.elementY, l = n.elementWidth, s = n.elementHeight, d = n.scale, m = n.positionX, f = n.positionY, p = n.viewportWidth, g = n.viewportHeight, v = n.margin, y = v === void 0 ? 0 : v, k = n.threshold, S = k === void 0 ? 0 : k, T = {
    x: -y,
    y: -y,
    width: p + 2 * y,
    height: g + 2 * y
  }, A = {
    x: o * d + m,
    y: i * d + f,
    width: l * d,
    height: s * d
  };
  if (S <= 0) {
    var M = A.x < T.x + T.width && A.x + A.width > T.x, j = A.y < T.y + T.height && A.y + A.height > T.y;
    return M && j;
  }
  var Z = A.width * A.height;
  if (Z <= 0)
    return !1;
  var D = tz(T, A);
  return D / Z >= S;
}
nr.forwardRef(function(n, o) {
  var i = n.x, l = n.y, s = n.width, d = n.height, m = n.margin, f = m === void 0 ? 0 : m, p = n.threshold, g = p === void 0 ? 0 : p, v = n.placeholder, y = v === void 0 ? null : v, k = n.onShow, S = n.onHide, T = n.children, A = n.className, M = n.style, j = N.useContext(cr), Z = N.useState(!1), D = Z[0], Y = Z[1], G = N.useRef(!1), te = N.useRef(k), X = N.useRef(S);
  return te.current = k, X.current = S, N.useEffect(function() {
    var W = function() {
      var ie, I, K = j.wrapperComponent;
      if (K) {
        var $ = nz({
          elementX: i,
          elementY: l,
          elementWidth: s,
          elementHeight: d,
          scale: j.state.scale,
          positionX: j.state.positionX,
          positionY: j.state.positionY,
          viewportWidth: K.offsetWidth,
          viewportHeight: K.offsetHeight,
          margin: f,
          threshold: g
        });
        $ !== G.current && (G.current = $, Y($), $ ? (ie = te.current) === null || ie === void 0 || ie.call(te) : (I = X.current) === null || I === void 0 || I.call(X));
      }
    };
    W();
    var re = j.onChange(W), _e;
    return j.wrapperComponent || (_e = j.onInit(function() {
      return W();
    })), function() {
      re(), _e?.();
    };
  }, [j, i, l, s, d, f, g]), D ? _.jsx("div", un({ ref: o, className: A, style: M }, { children: T })) : y ? _.jsx(_.Fragment, { children: y }) : null;
});
var ls = function() {
  var n = N.useContext(cr);
  if (!n)
    throw new Error("Transform context must be placed inside TransformWrapper");
  return n;
}, az = function() {
  var n = ls();
  return Jl(n);
}, uv = function(n) {
  var o = ls();
  N.useEffect(function() {
    var i, l = o.onChange(function(s) {
      i = n(ev(s.instance));
    });
    return function() {
      l(), i?.();
    };
  }, [n, o]);
};
const oz = 10;
function iz({ room: n, path: o, isSelected: i, isBusy: l, onRoomToggle: s }) {
  const d = N.useRef(null), m = (y, k) => {
    d.current = null, y.hasPointerCapture(k) && y.releasePointerCapture(k);
  }, f = (y) => {
    !y.isPrimary || y.pointerType === "mouse" && y.button !== 0 || (d.current = { id: y.pointerId, x: y.clientX, y: y.clientY }, y.currentTarget.setPointerCapture(y.pointerId));
  }, p = (y) => {
    const k = d.current;
    if (!k || k.id !== y.pointerId)
      return;
    const S = Math.hypot(y.clientX - k.x, y.clientY - k.y) < oz;
    m(y.currentTarget, y.pointerId), S && !l && (ye.debug("RoomSegments", "Tap on room:", n.id, n.name), s(n.id, n.name));
  }, g = (y) => {
    d.current?.id === y.pointerId && m(y.currentTarget, y.pointerId);
  }, v = (y) => {
    d.current?.id === y.pointerId && (d.current = null);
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
function rz({
  rooms: n,
  selectedRooms: o,
  onRoomToggle: i,
  transform: l,
  imageWidth: s,
  imageHeight: d
}) {
  const { phase: m } = Xn(), f = Pt(), p = Pg(m, f.state);
  ye.debug("RoomSegments", "Render, selectedRooms:", Array.from(o.keys()));
  const g = N.useMemo(() => n.filter((v) => v.visibility !== "Hidden").sort((v, y) => {
    const k = Math.abs(((v.x1 ?? 0) - (v.x0 ?? 0)) * ((v.y1 ?? 0) - (v.y0 ?? 0)));
    return Math.abs(((y.x1 ?? 0) - (y.x0 ?? 0)) * ((y.y1 ?? 0) - (y.y0 ?? 0))) - k;
  }).map((v) => ({
    room: v,
    path: n5(v, l)
  })), [n, l]);
  return !s || !d ? null : /* @__PURE__ */ _.jsx(
    "svg",
    {
      className: "vacuum-map__room-segments",
      viewBox: `0 0 ${s} ${d}`,
      preserveAspectRatio: "xMidYMid meet",
      children: g.map(({ room: v, path: y }) => {
        const k = o.has(v.id);
        return y ? /* @__PURE__ */ _.jsx(
          iz,
          {
            room: v,
            path: y,
            isSelected: k,
            isBusy: p,
            onRoomToggle: i
          },
          v.id
        ) : (ye.warn("No path for room:", v.id, v.name), null);
      })
    }
  );
}
const lz = N.memo(rz);
function sz({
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
  const { t: g } = Be(), v = n === "map", y = n === "list", k = g(v ? "vacuum_map.switch_to_list" : "vacuum_map.switch_to_map"), S = v ? D0 : Fi, T = g(f ? "vacuum_map.unlock_map" : "vacuum_map.lock_map"), A = f ? H0 : Y0;
  return /* @__PURE__ */ _.jsxs("div", { className: "map-controls", children: [
    d && o && /* @__PURE__ */ _.jsx("button", { className: "map-controls__button", onClick: o, "aria-label": k, title: k, children: /* @__PURE__ */ _.jsx(S, { size: 18 }) }),
    m && !f && !y && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: i,
          "aria-label": g("vacuum_map.zoom_in"),
          title: g("vacuum_map.zoom_in"),
          children: /* @__PURE__ */ _.jsx(Gg, { size: 18 })
        }
      ),
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: l,
          "aria-label": g("vacuum_map.zoom_out"),
          title: g("vacuum_map.zoom_out"),
          children: /* @__PURE__ */ _.jsx(V0, { size: 18 })
        }
      ),
      /* @__PURE__ */ _.jsx(
        "button",
        {
          className: "map-controls__button",
          onClick: s,
          "aria-label": g("vacuum_map.zoom_reset"),
          title: g("vacuum_map.zoom_reset"),
          children: /* @__PURE__ */ _.jsx(i1, { size: 16 })
        }
      )
    ] }),
    !y && /* @__PURE__ */ _.jsx(
      "button",
      {
        className: `map-controls__button map-controls__button--lock${f ? " map-controls__button--locked" : ""}`,
        onClick: p,
        "aria-label": T,
        title: T,
        children: /* @__PURE__ */ _.jsx(A, { size: 16 })
      }
    )
  ] });
}
function cz({ rooms: n, selectedRooms: o, onRoomToggle: i }) {
  const { t: l } = Be();
  return n.length === 0 ? /* @__PURE__ */ _.jsx("div", { className: "room-list-view", children: /* @__PURE__ */ _.jsx("div", { className: "room-list-view__empty", children: l("vacuum_map.no_rooms") }) }) : /* @__PURE__ */ _.jsxs("div", { className: "room-list-view", children: [
    /* @__PURE__ */ _.jsx("div", { className: "room-list-view__header", children: l("vacuum_map.room_list_overlay") }),
    /* @__PURE__ */ _.jsx("div", { className: "room-list-view__list", children: n.map((s) => {
      const d = o.has(s.id);
      return /* @__PURE__ */ _.jsxs(
        "button",
        {
          className: `room-list-view__item ${d ? "room-list-view__item--selected" : ""}`,
          onClick: () => i(s.id, s.name),
          children: [
            /* @__PURE__ */ _.jsx("span", { className: "room-list-view__item-name", children: s.name }),
            /* @__PURE__ */ _.jsx("span", { className: "room-list-view__item-check", children: d && /* @__PURE__ */ _.jsx(Ku, { size: 18 }) })
          ]
        },
        s.id
      );
    }) })
  ] });
}
const Zo = 5, Xi = 18, Zl = 2.5, uz = 5;
function ln(n, o, i) {
  return Math.max(o, Math.min(i, n));
}
function Bu(n, o, i, l) {
  if (!o || !i || !l) return null;
  const s = vd(n, o, i, l);
  if (!s.ok) return null;
  const d = Math.abs(s.zone.x2 - s.zone.x1) / 1e3, m = Math.abs(s.zone.y2 - s.zone.y1) / 1e3;
  return !Number.isFinite(d) || !Number.isFinite(m) || d <= 0 || m <= 0 ? null : `${d.toFixed(1)}×${m.toFixed(1)}m`;
}
function dz({
  zones: n,
  onZonesChange: o,
  clearZoneLabel: i,
  mode: l = "zone",
  transform: s = null,
  imageWidth: d = 0,
  imageHeight: m = 0,
  maxZones: f = uz
}) {
  const p = ls(), g = N.useRef(null), { phase: v } = Xn(), y = v !== "cleaning" && v !== "paused", [k, S] = N.useState(null), T = N.useRef(null), [A, M] = N.useState(p.state.scale);
  uv(
    N.useCallback((I) => {
      M(I.state.scale);
    }, [])
  );
  const j = 1 / A, Z = N.useCallback((I) => {
    T.current = I, S(I);
  }, []), D = N.useCallback((I, K) => {
    const $ = g.current;
    if (!$) return null;
    const F = $.getBoundingClientRect();
    return F.width <= 0 || F.height <= 0 ? null : {
      x: ln((I - F.left) / F.width * 100, 0, 100),
      y: ln((K - F.top) / F.height * 100, 0, 100)
    };
  }, []), Y = N.useCallback(
    (I) => {
      if (!y || I.button !== 0 || n.length >= f) return;
      const K = D(I.clientX, I.clientY);
      K && (I.stopPropagation(), I.currentTarget.setPointerCapture(I.pointerId), Z({
        kind: "draw",
        pointerId: I.pointerId,
        startX: K.x,
        startY: K.y,
        currentX: K.x,
        currentY: K.y
      }));
    },
    [D, y, f, Z, n.length]
  ), G = N.useCallback(
    (I, K) => {
      if (!y || I.button !== 0) return;
      const $ = n[K], F = D(I.clientX, I.clientY);
      !$ || !F || (I.stopPropagation(), g.current?.setPointerCapture(I.pointerId), Z({
        kind: "move",
        pointerId: I.pointerId,
        index: K,
        startX: F.x,
        startY: F.y,
        originZone: $
      }));
    },
    [D, y, Z, n]
  ), te = N.useCallback(
    (I, K, $) => {
      if (!y || I.button !== 0) return;
      const F = n[K];
      F && (I.stopPropagation(), I.preventDefault(), g.current?.setPointerCapture(I.pointerId), Z({
        kind: "resize",
        pointerId: I.pointerId,
        index: K,
        handle: $,
        originZone: F
      }));
    },
    [y, Z, n]
  ), X = N.useCallback(
    (I) => {
      const K = T.current;
      if (!K || K.pointerId !== I.pointerId) return;
      const $ = D(I.clientX, I.clientY);
      if ($) {
        if (K.kind === "draw") {
          Z({
            ...K,
            currentX: $.x,
            currentY: $.y
          });
          return;
        }
        if (K.kind === "move") {
          const F = K.originZone.x2 - K.originZone.x1, w = K.originZone.y2 - K.originZone.y1, Q = $.x - K.startX, ee = $.y - K.startY, me = ln(K.originZone.x1 + Q, 0, 100 - F), ae = ln(K.originZone.y1 + ee, 0, 100 - w), x = {
            x1: me,
            y1: ae,
            x2: me + F,
            y2: ae + w
          };
          o(n.map((L, J) => J === K.index ? x : L));
          return;
        }
        if (K.kind === "resize") {
          const F = { ...K.originZone }, { handle: w } = K;
          (w === "top" || w === "nw" || w === "ne") && (F.y1 = ln($.y, 0, K.originZone.y2 - Zo)), (w === "bottom" || w === "sw" || w === "se") && (F.y2 = ln($.y, K.originZone.y1 + Zo, 100)), (w === "left" || w === "nw" || w === "sw") && (F.x1 = ln($.x, 0, K.originZone.x2 - Zo)), (w === "right" || w === "ne" || w === "se") && (F.x2 = ln($.x, K.originZone.x1 + Zo, 100)), o(n.map((Q, ee) => ee === K.index ? F : Q));
        }
      }
    },
    [D, o, Z, n]
  ), W = N.useCallback(
    (I, K) => {
      const $ = T.current;
      if (!(!$ || $.pointerId !== I.pointerId)) {
        if (I.currentTarget.hasPointerCapture(I.pointerId) && I.currentTarget.releasePointerCapture(I.pointerId), !K && $.kind === "draw" && n.length < f) {
          const F = Math.abs($.currentX - $.startX), w = Math.abs($.currentY - $.startY);
          let Q;
          if (F >= Zl || w >= Zl) {
            const ee = Math.min($.startX, $.currentX), me = Math.max($.startX, $.currentX), ae = Math.min($.startY, $.currentY), x = Math.max($.startY, $.currentY), L = Math.max(Zo, me - ee), J = Math.max(Zo, x - ae), ne = ln(ee, 0, 100 - L), le = ln(ae, 0, 100 - J);
            Q = {
              x1: ne,
              y1: le,
              x2: ne + L,
              y2: le + J
            };
          } else {
            const ee = Xi / 2, me = ln($.startX - ee, 0, 100 - Xi), ae = ln($.startY - ee, 0, 100 - Xi);
            Q = {
              x1: me,
              y1: ae,
              x2: me + Xi,
              y2: ae + Xi
            };
          }
          ye.debug("Zone", "Created zone:", Q), o([...n, Q]);
        }
        Z(null);
      }
    },
    [f, o, Z, n]
  ), re = (I, K) => {
    I.stopPropagation(), o(n.filter(($, F) => F !== K)), Z(null);
  }, _e = l === "no_go" ? "vacuum-map__zone--nogo" : l === "no_mop" ? "vacuum-map__zone--nomop" : "", ie = k?.kind === "draw" && (Math.abs(k.currentX - k.startX) >= Zl || Math.abs(k.currentY - k.startY) >= Zl) ? {
    x1: Math.min(k.startX, k.currentX),
    y1: Math.min(k.startY, k.currentY),
    x2: Math.max(k.startX, k.currentX),
    y2: Math.max(k.startY, k.currentY)
  } : null;
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: g,
      className: `vacuum-map__zone-container ${y && n.length < f ? "vacuum-map__zone-container--drawable" : ""}`,
      onPointerDown: Y,
      onPointerMove: X,
      onPointerUp: (I) => W(I, !1),
      onPointerCancel: (I) => W(I, !0),
      children: [
        n.map((I, K) => {
          const $ = (k?.kind === "move" || k?.kind === "resize") && k.index === K, F = Bu(I, s, d, m);
          return /* @__PURE__ */ _.jsxs(
            "div",
            {
              className: `vacuum-map__zone ${_e} ${$ ? "vacuum-map__zone--active" : ""} ${y ? "vacuum-map__zone--movable" : ""}`,
              style: {
                left: `${I.x1}%`,
                top: `${I.y1}%`,
                width: `${I.x2 - I.x1}%`,
                height: `${I.y2 - I.y1}%`
              },
              onPointerDown: (w) => G(w, K),
              onClick: (w) => w.stopPropagation(),
              children: [
                /* @__PURE__ */ _.jsxs(
                  "div",
                  {
                    className: "vacuum-map__zone-badge",
                    style: { transform: `scale(${j})` },
                    children: [
                      /* @__PURE__ */ _.jsxs("span", { className: "vacuum-map__zone-badge-index", children: [
                        "#",
                        K + 1
                      ] }),
                      F && /* @__PURE__ */ _.jsx("span", { className: "vacuum-map__zone-badge-size", children: F })
                    ]
                  }
                ),
                y && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--top",
                      style: { transform: `translateX(-50%) scale(${j})` },
                      onPointerDown: (w) => te(w, K, "top")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--right",
                      style: { transform: `translateY(-50%) scale(${j})` },
                      onPointerDown: (w) => te(w, K, "right")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--bottom",
                      style: { transform: `translateX(-50%) scale(${j})` },
                      onPointerDown: (w) => te(w, K, "bottom")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-handle vacuum-map__zone-handle--left",
                      style: { transform: `translateY(-50%) scale(${j})` },
                      onPointerDown: (w) => te(w, K, "left")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--nw",
                      style: { transform: `scale(${j})` },
                      onPointerDown: (w) => te(w, K, "nw")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--sw",
                      style: { transform: `scale(${j})` },
                      onPointerDown: (w) => te(w, K, "sw")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      className: "vacuum-map__zone-corner vacuum-map__zone-corner--se",
                      style: { transform: `scale(${j})` },
                      onPointerDown: (w) => te(w, K, "se")
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    "button",
                    {
                      type: "button",
                      className: "vacuum-map__zone-clear",
                      style: { transform: `scale(${j})` },
                      onPointerDown: (w) => w.stopPropagation(),
                      onClick: (w) => re(w, K),
                      title: i,
                      "aria-label": i,
                      children: /* @__PURE__ */ _.jsx(Qi, { size: 13, strokeWidth: 2.5 })
                    }
                  )
                ] })
              ]
            },
            `zone-${K}`
          );
        }),
        ie && /* @__PURE__ */ _.jsx(
          "div",
          {
            className: `vacuum-map__zone vacuum-map__zone--draft ${_e}`,
            style: {
              left: `${ie.x1}%`,
              top: `${ie.y1}%`,
              width: `${ie.x2 - ie.x1}%`,
              height: `${ie.y2 - ie.y1}%`
            },
            children: Bu(ie, s, d, m) && /* @__PURE__ */ _.jsx("div", { className: "vacuum-map__zone-badge", style: { transform: `scale(${j})` }, children: /* @__PURE__ */ _.jsx("span", { className: "vacuum-map__zone-badge-size", children: Bu(ie, s, d, m) }) })
          }
        )
      ]
    }
  );
}
const mz = "M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";
function fz({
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
        /* @__PURE__ */ _.jsx("g", { transform: `scale(${m / 24})`, children: /* @__PURE__ */ _.jsx("path", { d: mz, className: "vacuum-position-marker__icon" }) })
      ] })
    }
  );
}
const _z = "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";
function pz({ position: n, transform: o, imageWidth: i, imageHeight: l }) {
  const s = N.useMemo(() => o.vacuumToMap({ x: n.x, y: n.y }), [n.x, n.y, o]), d = Math.max(i, l) * 0.04, m = d / 2;
  return /* @__PURE__ */ _.jsx("svg", { className: "charger-marker", viewBox: `0 0 ${i} ${l}`, preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ _.jsxs("g", { transform: `translate(${s.x - m}, ${s.y - m})`, children: [
    /* @__PURE__ */ _.jsx("circle", { cx: m, cy: m, r: m * 0.9, className: "charger-marker__bg" }),
    /* @__PURE__ */ _.jsx("g", { transform: `scale(${d / 24})`, children: /* @__PURE__ */ _.jsx("path", { d: _z, className: "charger-marker__icon" }) })
  ] }) });
}
const gz = 0.025, hz = 0.2, vz = 3;
function yz({ rooms: n, transform: o, imageWidth: i, imageHeight: l, scale: s = 1 }) {
  const d = Number.isFinite(s) ? Math.min(Math.max(s, hz), vz) : 1, m = Math.max(i, l) * gz * d, f = m * 0.6, p = m * 0.4, g = m * 0.5, v = N.useMemo(() => n.filter((y) => y.visibility !== "Hidden").filter((y) => {
    const k = y.x !== void 0 && y.y !== void 0, S = y.x0 !== void 0 && y.y0 !== void 0 && y.x1 !== void 0 && y.y1 !== void 0;
    return k || S;
  }).map((y) => {
    const k = y.x ?? (y.x0 + y.x1) / 2, S = y.y ?? (y.y0 + y.y1) / 2, T = o.vacuumToMap({ x: k, y: S });
    return { id: y.id, name: y.name, x: T.x, y: T.y };
  }), [n, o]);
  return /* @__PURE__ */ _.jsx("svg", { className: "room-labels", viewBox: `0 0 ${i} ${l}`, preserveAspectRatio: "xMidYMid meet", children: v.map((y) => {
    const S = y.name.length * m * 0.6 + f * 2, T = m + p * 2;
    return /* @__PURE__ */ _.jsxs("g", { transform: `translate(${y.x}, ${y.y})`, children: [
      /* @__PURE__ */ _.jsx(
        "rect",
        {
          className: "room-labels__bg",
          x: -S / 2,
          y: -T / 2,
          width: S,
          height: T,
          rx: g
        }
      ),
      /* @__PURE__ */ _.jsx("text", { className: "room-labels__text", textAnchor: "middle", dominantBaseline: "middle", fontSize: m, children: y.name })
    ] }, y.id);
  }) });
}
function bz(n) {
  const o = String(n.type ?? "").toLowerCase();
  return o === "line" || o === "wall" || o === "virtual_wall" ? "wall" : o === "mop" || o === "no_mop" || o === "nomop" ? "nomop" : String(n.active ?? "").toLowerCase() === "line" ? "wall" : String(n.forbidType ?? "").toLowerCase() === "mop" ? "nomop" : "nogo";
}
function Sz({
  noGoZones: n,
  transform: o,
  imageWidth: i,
  imageHeight: l,
  editable: s,
  onZoneDeleted: d
}) {
  const m = mt(), f = Pt(), { t: p } = Be(), g = ls(), [v, y] = N.useState(null), [k, S] = N.useState(g.state.scale);
  uv(
    N.useCallback((M) => {
      S(M.state.scale);
    }, [])
  );
  const T = 1 / k, A = N.useCallback(
    async (M, j, Z) => {
      if (Z.stopPropagation(), Z.preventDefault(), v !== null) return;
      const D = Array.isArray(M.points) && M.points.length >= 4 ? M.points : M.x1 !== void 0 && M.y1 !== void 0 && M.x2 !== void 0 && M.y2 !== void 0 ? [Number(M.x1), Number(M.y1), Number(M.x2), Number(M.y2)] : void 0, Y = {
        entity_id: f.entity_id,
        zone_type: M.type,
        index: j
      };
      D && (Y.points = D), y(j);
      try {
        await m.callService("botslab_vacuum", "delete_no_go_zone", Y), d?.(p("toast.zone_deleted"));
      } catch (G) {
        ye.error("Failed to delete no-go zone", G);
        const te = G instanceof Error ? G.message : String(G);
        d?.(p("toast.operation_failed", { error: te }));
      } finally {
        y(null);
      }
    },
    [v, m, f.entity_id, d, p]
  );
  return !o || !i || !l || !Array.isArray(n) || n.length === 0 ? null : /* @__PURE__ */ _.jsx("div", { className: "vacuum-map__saved-zones-layer", children: n.map((M, j) => {
    const Z = bz(M), D = Z === "wall";
    let Y = 0, G = 0, te = 0, X = 0;
    if (Array.isArray(M.points) && M.points.length >= 4)
      Y = M.points[0], G = M.points[1], te = M.points[2], X = M.points[3];
    else if (Array.isArray(M.vertexs) && M.vertexs.length >= 2) {
      const ae = M.vertexs.map((L) => Array.isArray(L) ? L[0] : 0), x = M.vertexs.map((L) => Array.isArray(L) ? L[1] : 0);
      Y = Math.min(...ae), G = Math.min(...x), te = Math.max(...ae), X = Math.max(...x);
    } else if (M.x1 !== void 0 && M.y1 !== void 0)
      Y = Number(M.x1), G = Number(M.y1), te = Number(M.x2 ?? Y), X = Number(M.y2 ?? G);
    else
      return null;
    if (D && Array.isArray(M.vertexs) && M.vertexs.length >= 2) {
      const ae = M.vertexs[0], x = M.vertexs[1];
      Array.isArray(ae) && Array.isArray(x) && (Y = Number(ae[0]), G = Number(ae[1]), te = Number(x[0]), X = Number(x[1]));
    }
    const W = o.vacuumToMap({ x: Y, y: G }), re = o.vacuumToMap({ x: te, y: X });
    if (!Number.isFinite(W.x) || !Number.isFinite(W.y) || !Number.isFinite(re.x) || !Number.isFinite(re.y))
      return null;
    if (D) {
      const ae = Math.hypot(re.x - W.x, re.y - W.y);
      if (!Number.isFinite(ae) || ae <= 0)
        return null;
      const x = Math.atan2(re.y - W.y, re.x - W.x) * 180 / Math.PI;
      return /* @__PURE__ */ _.jsx(
        "div",
        {
          className: "vacuum-map__saved-zone vacuum-map__saved-zone--wall",
          style: {
            left: `${W.x / i * 100}%`,
            top: `${W.y / l * 100}%`,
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
                disabled: v === j,
                onPointerDown: (L) => L.stopPropagation(),
                onClick: (L) => A(M, j, L),
                title: p("vacuum_map.delete_zone"),
                "aria-label": p("vacuum_map.delete_zone"),
                children: /* @__PURE__ */ _.jsx(Qi, { size: 12, strokeWidth: 2.5 })
              }
            )
          ] })
        },
        `saved-wall-${j}-${Y}-${G}`
      );
    }
    const _e = Math.min(W.x, re.x), ie = Math.max(W.x, re.x), I = Math.min(W.y, re.y), K = Math.max(W.y, re.y), $ = _e / i * 100, F = I / l * 100, w = (ie - _e) / i * 100, Q = (K - I) / l * 100, ee = Z === "nomop", me = p(ee ? "vacuum_map.no_mop" : "vacuum_map.no_go");
    return /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `vacuum-map__saved-zone ${ee ? "vacuum-map__saved-zone--nomop" : "vacuum-map__saved-zone--nogo"}`,
        style: {
          left: `${$}%`,
          top: `${F}%`,
          width: `${Math.max(w, 2)}%`,
          height: `${Math.max(Q, 2)}%`
        },
        children: s && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
          /* @__PURE__ */ _.jsx(
            "span",
            {
              className: "vacuum-map__saved-zone-badge",
              style: { transform: `scale(${T})`, transformOrigin: "top left" },
              children: me
            }
          ),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "vacuum-map__saved-zone-delete",
              style: { transform: `scale(${T})`, transformOrigin: "top right" },
              disabled: v === j,
              onPointerDown: (ae) => ae.stopPropagation(),
              onClick: (ae) => A(M, j, ae),
              title: p("vacuum_map.delete_zone"),
              "aria-label": p("vacuum_map.delete_zone"),
              children: /* @__PURE__ */ _.jsx(Qi, { size: 12, strokeWidth: 2.5 })
            }
          )
        ] })
      },
      `saved-nogo-${j}-${$}-${F}`
    );
  }) });
}
function Ug(n) {
  const o = JS(n.offsetWidth, n.offsetHeight, n.naturalWidth, n.naturalHeight);
  return o && { ...o, left: n.offsetLeft + o.left, top: n.offsetTop + o.top };
}
function kz({
  showViewToggle: n,
  showZoomControls: o,
  viewMode: i,
  onViewToggle: l,
  isMapLocked: s,
  onToggleLock: d,
  onResetTransformReady: m
}) {
  const { zoomIn: f, zoomOut: p, resetTransform: g } = az();
  return N.useEffect(() => {
    m(g);
  }, [g, m]), /* @__PURE__ */ _.jsx(
    sz,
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
function xz({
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
  onZoneDeleted: y,
  isFloorSwitching: k = !1
}) {
  const { t: S } = Be(), T = mt(), A = ts(), { phase: M } = Xn(), j = Pt(), Z = !Pg(M, j.state), D = T.states[n], Y = D?.attributes?.entity_picture, G = typeof Y == "string" ? Y : void 0, te = N.useRef(null), X = N.useRef(null), [W, re] = N.useState({ width: 0, height: 0 }), [_e, ie] = N.useState(null), I = N.useCallback((pe) => {
    if (!pe) return;
    const Le = new ResizeObserver(() => ie(Ug(pe)));
    return Le.observe(pe), pe.parentElement && Le.observe(pe.parentElement), () => Le.disconnect();
  }, []), [K, $] = N.useState(v), F = Pu($u.MAP_LOCKED, A.entity), [w, Q] = N.useState(() => {
    try {
      const pe = localStorage.getItem(F);
      return pe === null ? !0 : pe === "true";
    } catch {
      return !0;
    }
  }), ee = N.useCallback((pe) => {
    X.current = pe;
  }, []), me = N.useCallback(() => {
    const pe = !w;
    pe && X.current && X.current(), Q(pe);
    try {
      localStorage.setItem(F, String(pe));
    } catch {
    }
  }, [w, F]), ae = i === "room" ? K : v, { rooms: x, transform: L } = o, J = D?.attributes?.vacuum_position, ne = D?.attributes?.charger_position, le = M === "cleaning", ve = A.map_overlays ?? [], xe = W.width > 0 && W.height > 0, Me = ve.includes("vacuum") && J && xe && L, Oe = ve.includes("charger") && ne && xe && L, ft = ve.includes("room_labels") && xe && L, oe = N.useCallback(
    (pe) => {
      const Le = pe.currentTarget;
      !G || !Le.naturalWidth || !Le.naturalHeight || (re({ width: Le.naturalWidth, height: Le.naturalHeight }), ie(Ug(Le)), p?.(Le.naturalWidth, Le.naturalHeight, G));
    },
    [G, p]
  ), ce = N.useCallback(() => {
    G && g?.(G);
  }, [G, g]), ue = !w && i !== "zone", be = `vacuum-map${w ? " vacuum-map--locked" : ""}`;
  return /* @__PURE__ */ _.jsxs("div", { className: be, ref: te, children: [
    D && G ? /* @__PURE__ */ _.jsxs(
      QT,
      {
        initialScale: 1,
        minScale: 0.5,
        maxScale: 4,
        centerOnInit: !0,
        centerZoomedOut: !1,
        limitToBounds: !1,
        wheel: {
          step: 0.05,
          disabled: w
        },
        pinch: {
          step: 0.5,
          disabled: w
        },
        panning: {
          disabled: !ue,
          velocityDisabled: !0
        },
        doubleClick: { disabled: !0 },
        children: [
          /* @__PURE__ */ _.jsx(
            kz,
            {
              showViewToggle: i === "room",
              showZoomControls: i !== "room" || ae === "map",
              viewMode: ae,
              onViewToggle: () => $((pe) => pe === "map" ? "list" : "map"),
              isMapLocked: w,
              onToggleLock: me,
              onResetTransformReady: ee
            }
          ),
          /* @__PURE__ */ _.jsx(
            ez,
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
                    ref: I,
                    src: T.hassUrl(G),
                    alt: "Vacuum Map",
                    className: `vacuum-map__image ${k ? "vacuum-map__image--switching" : ""}`,
                    onLoad: oe,
                    onError: ce,
                    draggable: !1
                  }
                ),
                _e && /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__picture-frame", style: _e, children: [
                  Oe && /* @__PURE__ */ _.jsx(
                    pz,
                    {
                      position: ne,
                      transform: L,
                      imageWidth: W.width,
                      imageHeight: W.height
                    }
                  ),
                  Me && /* @__PURE__ */ _.jsx(
                    fz,
                    {
                      position: J,
                      transform: L,
                      imageWidth: W.width,
                      imageHeight: W.height,
                      isCleaning: le
                    }
                  ),
                  ft && /* @__PURE__ */ _.jsx(
                    yz,
                    {
                      rooms: x,
                      transform: L,
                      imageWidth: W.width,
                      imageHeight: W.height,
                      scale: A.room_label_scale
                    }
                  ),
                  i === "room" && ae === "map" && Z && W.width > 0 && W.height > 0 && L && /* @__PURE__ */ _.jsx(
                    lz,
                    {
                      rooms: x,
                      selectedRooms: s,
                      onRoomToggle: d,
                      transform: L,
                      imageWidth: W.width,
                      imageHeight: W.height
                    }
                  ),
                  /* @__PURE__ */ _.jsx(
                    Sz,
                    {
                      noGoZones: D?.attributes?.no_go_zones || j?.attributes?.no_go_zones || [],
                      transform: L,
                      imageWidth: W.width,
                      imageHeight: W.height,
                      editable: i === "zone" && (l === "no_go" || l === "no_mop"),
                      onZoneDeleted: y
                    }
                  ),
                  i === "zone" && /* @__PURE__ */ _.jsx(
                    dz,
                    {
                      zones: m,
                      onZonesChange: f,
                      clearZoneLabel: S("vacuum_map.clear_zone"),
                      mode: l,
                      transform: L,
                      imageWidth: W.width,
                      imageHeight: W.height
                    }
                  )
                ] })
              ] })
            }
          )
        ]
      }
    ) : /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__placeholder", children: [
      /* @__PURE__ */ _.jsx(Fi, { size: 32, className: "vacuum-map__placeholder-icon" }),
      /* @__PURE__ */ _.jsx("p", { className: "vacuum-map__placeholder-title", children: S("vacuum_map.no_map") }),
      n && /* @__PURE__ */ _.jsx("small", { children: S("vacuum_map.looking_for", { entity: n }) })
    ] }),
    k && D && G && /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__switching", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ _.jsx(qu, { size: 16, className: "vacuum-map__switching-spinner" }),
      /* @__PURE__ */ _.jsx("span", { children: S("vacuum_map.switching_floor") })
    ] }),
    i === "room" && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      ae === "map" && Z && /* @__PURE__ */ _.jsx("div", { className: "vacuum-map__overlay", children: S("vacuum_map.room_overlay") }),
      ae === "list" && Z && /* @__PURE__ */ _.jsx(cz, { rooms: x, selectedRooms: s, onRoomToggle: d })
    ] }),
    i === "zone" && /* @__PURE__ */ _.jsxs("div", { className: "vacuum-map__zone-bar", children: [
      /* @__PURE__ */ _.jsx("span", { className: "vacuum-map__zone-bar-hint", children: l === "no_go" ? m.length > 0 ? S("vacuum_map.nogo_overlay_resize") : S("vacuum_map.nogo_overlay_create") : l === "no_mop" ? m.length > 0 ? S("vacuum_map.nomop_overlay_resize") : S("vacuum_map.nomop_overlay_create") : m.length > 0 ? S("vacuum_map.zone_overlay_resize") : S("vacuum_map.zone_overlay_create") }),
      m.length > 0 && Z && /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          className: "vacuum-map__zone-bar-clear",
          onClick: () => f([]),
          title: S("vacuum_map.clear_all_zones"),
          children: [
            /* @__PURE__ */ _.jsx(ql, { size: 13 }),
            /* @__PURE__ */ _.jsx("span", { children: S("vacuum_map.clear_all_zones") })
          ]
        }
      )
    ] })
  ] });
}
function wz({ selectedMode: n, areaSelectionMode: o = "zone", onModeChange: i, onAreaSelectionModeChange: l }) {
  const { t: s } = Be(), { phase: d } = Xn(), [m, f] = N.useState(!1), p = N.useRef(null), g = d === "cleaning" || d === "paused", v = [
    { value: "room", label: s("modes.room") },
    { value: "all", label: s("modes.all") }
  ];
  N.useEffect(() => {
    if (!m) return;
    const S = (A) => {
      (!p.current || !A.composedPath().includes(p.current)) && f(!1);
    }, T = (A) => {
      A.key === "Escape" && f(!1);
    };
    return document.addEventListener("mousedown", S), document.addEventListener("keydown", T), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("keydown", T);
    };
  }, [m]);
  const y = (S) => {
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
            /* @__PURE__ */ _.jsx(ad, { className: `mode-tabs__chevron ${m ? "mode-tabs__chevron--open" : ""}` })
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
          onClick: () => y(S),
          children: k(S)
        },
        S
      )) })
    ] })
  ] });
}
const Ez = {
  start_auto_empty: ql,
  self_clean: h0,
  manual_drying: N1
}, Tz = [
  { key: "clean_water_tank_status", labelKey: "dock_popup.clean_water_tank", warnWhenLow: !0 },
  { key: "dirty_water_tank_status", labelKey: "dock_popup.used_water_tank", warnWhenLow: !1 },
  { key: "dust_bag_status", labelKey: "dock_popup.dust_bag", warnWhenLow: !1 },
  { key: "detergent_status", labelKey: "dock_popup.detergent", warnWhenLow: !1 }
];
function zz({ opened: n, onClose: o }) {
  const i = mt(), { get: l } = It(), { t: s } = Be(), d = g5.flatMap((f) => {
    const p = l("button", f.key);
    return p ? [{ ...f, entityId: p, state: dn(i, p) }] : [];
  }), m = (f) => {
    i.callService("button", "press", { entity_id: f }), o();
  };
  return /* @__PURE__ */ _.jsx(ir, { opened: n, onClose: o, className: "dock-popup-modal", children: /* @__PURE__ */ _.jsxs("section", { className: "dock-popup", children: [
    /* @__PURE__ */ _.jsx("h2", { className: "dock-popup__title", children: s("dock_popup.information") }),
    /* @__PURE__ */ _.jsx("div", { className: "dock-popup__status-grid", children: Tz.map((f) => {
      const p = l("sensor", f.key), g = dn(i, p).state, v = v5(g, f.warnWhenLow);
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
        const p = Ez[f.key];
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
function Nz({ onClick: n, text: o, disabled: i = !1 }) {
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__clean ${i ? "action-buttons__clean--disabled" : ""}`,
      disabled: i,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: I1 }),
        /* @__PURE__ */ _.jsx("span", { children: o })
      ]
    }
  );
}
function Az({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Be();
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__pause ${o ? "action-buttons__pause--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: F1 }),
        /* @__PURE__ */ _.jsx("span", { children: i("actions.pause") })
      ]
    }
  );
}
function Cz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Be();
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__resume ${o ? "action-buttons__resume--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: Q1 }),
        /* @__PURE__ */ _.jsx("span", { children: i("actions.resume") })
      ]
    }
  );
}
function Yg({ onClick: n, action: o, disabled: i = !1 }) {
  const { t: l } = Be(), s = l(o === "stop_and_dock" ? "actions.stop_and_dock" : "actions.stop");
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__stop ${i ? "action-buttons__stop--disabled" : ""}`,
      disabled: i,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: W1 }),
        /* @__PURE__ */ _.jsx("span", { children: s })
      ]
    }
  );
}
function Mz({ onClick: n, disabled: o = !1 }) {
  const { t: i } = Be();
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      onClick: n,
      className: `action-buttons__dock ${o ? "action-buttons__dock--disabled" : ""}`,
      disabled: o,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "action-buttons__icon", children: J1 }),
        /* @__PURE__ */ _.jsx("span", { children: i("actions.dock") })
      ]
    }
  );
}
function Oz({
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
  const { t: g, getRoomCountTranslation: v } = Be(), { getStopAction: y } = E5(), k = Pt(), { phase: S, controls: T } = Xn(), [A, M] = N.useState(!1), j = y();
  h5(S, k.state);
  const Z = () => {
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
  }, D = () => f(j), Y = n !== "zone" || l > 0, G = () => {
    p();
  };
  return S === "cleaning" ? /* @__PURE__ */ _.jsxs("div", { className: "action-buttons", children: [
    /* @__PURE__ */ _.jsx(Az, { onClick: d, disabled: !T.canPause }),
    /* @__PURE__ */ _.jsx(Yg, { onClick: D, action: j, disabled: !T.canStop })
  ] }) : S === "paused" ? /* @__PURE__ */ _.jsxs("div", { className: "action-buttons", children: [
    /* @__PURE__ */ _.jsx(Cz, { onClick: m, disabled: !T.canResume }),
    /* @__PURE__ */ _.jsx(Yg, { onClick: D, action: j, disabled: !T.canStop })
  ] }) : /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsxs("div", { className: "action-buttons", children: [
      /* @__PURE__ */ _.jsx(
        Nz,
        {
          onClick: s,
          text: Z(),
          disabled: !T.canStartCleaning || !Y
        }
      ),
      /* @__PURE__ */ _.jsx(Mz, { onClick: G, disabled: !T.canDock && !0 })
    ] }),
    /* @__PURE__ */ _.jsx(zz, { opened: A, onClose: () => M(!1) })
  ] });
}
function jz({
  cleaningMode: n,
  cleaningModeList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: d = !1,
  customizeSelected: m = !1,
  hideCustomize: f = !1
}) {
  const p = f ? o.filter((g) => g !== Gp) : o;
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__power-grid ${d ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: p.map((g) => {
    const v = g === Gp ? m : g === n && !m;
    return /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__mode-option", children: [
      /* @__PURE__ */ _.jsx(
        Wa,
        {
          size: "small",
          selected: v,
          onClick: () => {
            d || i(l, g);
          },
          icon: ah(g)
        }
      ),
      /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__mode-option-label", children: th(g, s) })
    ] }, g);
  }) });
}
function Rz({
  suctionLevel: n,
  suctionLevelList: o,
  attributeList: i,
  fanSpeedList: l,
  fanSpeed: s,
  cleaning: d,
  maxSuctionPower: m,
  onSelectSuctionLevel: f,
  onToggleMaxPower: p,
  suctionLevelEntityId: g,
  maxSuctionPowerEntityId: v,
  maxPlusDescription: y,
  t: k,
  suctionLevelDisabled: S = !1,
  maxPowerDisabled: T = !1,
  hideMaxPower: A = !1
}) {
  const [M, j] = N.useState([]), Z = ok({
    cleaning: d,
    selectOptions: o,
    attributeList: i,
    rememberedOptions: M,
    fanSpeedList: l,
    fanSpeed: s,
    suctionLevel: n,
    maxSuctionPower: !A && m
  });
  Jg(M, Z.rememberedOptions) || j(Z.rememberedOptions);
  const D = !Z.clicksEnabled || S || !Z.sendFanSpeed && !A && m;
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__power-grid ${D ? "cleaning-mode-modal__power-grid--disabled" : ""}`,
        children: Z.options.map((Y) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
          /* @__PURE__ */ _.jsx(
            Wa,
            {
              size: "small",
              selected: Y === Z.highlight,
              onClick: () => !D && f(g, Y),
              icon: oh(Y),
              disabled: D
            }
          ),
          /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__power-label", children: nh(Y, k) })
        ] }, Y))
      }
    ),
    !A && /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__max-plus", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__max-plus-header", children: [
        /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__max-plus-title", children: "Max+" }),
        /* @__PURE__ */ _.jsx(
          Kh,
          {
            checked: m,
            disabled: T,
            onChange: (Y) => p(v, Y)
          }
        )
      ] }),
      /* @__PURE__ */ _.jsx("p", { className: "cleaning-mode-modal__max-plus-description", children: y })
    ] })
  ] });
}
function Dz({
  wetnessLevel: n,
  mopPadHumidity: o,
  onChangeWetness: i,
  entityId: l,
  slightlyDryLabel: s,
  moistLabel: d,
  wetLabel: m,
  disabled: f = !1
}) {
  const [p, g] = N.useState(null), v = p ?? n, y = gd(), { MIN: k, MAX: S } = bS.WETNESS, T = (v - k) / (S - k) * 100, A = 20, M = `calc(${T}% + ${A / 2 - T * A / 100}px)`, j = (G) => {
    f || g(parseInt(G.target.value, 10));
  }, Z = () => {
    !f && p !== null && p !== n && i(l, p), g(null);
  }, D = y ? "to left" : "to right", Y = [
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
              onChange: j,
              onMouseUp: Z,
              onTouchEnd: Z,
              onBlur: Z,
              disabled: f,
              className: "cleaning-mode-modal__slider",
              style: {
                background: `linear-gradient(${D}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${T}%, var(--accent-bg-secondary-hover) ${T}%, var(--accent-bg-secondary-hover) 100%)`
              }
            }
          ),
          /* @__PURE__ */ _.jsx(
            "div",
            {
              className: "cleaning-mode-modal__slider-tooltip",
              style: y ? { right: M } : { left: M },
              children: v
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__slider-labels", children: Y.map(({ humidity: G, text: te }) => /* @__PURE__ */ _.jsx(
      "span",
      {
        className: `cleaning-mode-modal__slider-label cleaning-mode-modal__slider-label--${At(o) === G ? "active" : "inactive"}`,
        children: te
      },
      G
    )) })
  ] });
}
function Lz({
  waterVolume: n,
  waterVolumeList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: d = !1
}) {
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__power-grid ${d ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
    /* @__PURE__ */ _.jsx(
      Wa,
      {
        size: "small",
        selected: m === n,
        onClick: () => !d && i(l, m),
        icon: ck(),
        disabled: d
      }
    ),
    /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__power-label", children: uk(m, s) })
  ] }, m)) });
}
function Uz({
  mopPadHumidity: n,
  mopPadHumidityList: o,
  onSelect: i,
  entityId: l,
  t: s,
  disabled: d = !1
}) {
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__power-grid ${d ? "cleaning-mode-modal__power-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__power-option", children: [
    /* @__PURE__ */ _.jsx(
      Wa,
      {
        size: "small",
        selected: m === n,
        onClick: () => !d && i(l, m),
        icon: dk(),
        disabled: d
      }
    ),
    /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__power-label", children: mk(m, s) })
  ] }, m)) });
}
function Yz(n, o) {
  if (!o) return qn(n);
  const i = `mop_washing_frequency.${At(n)}`, l = o(i);
  return l === i ? qn(n) : l;
}
function Zz({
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
  frequencyEntityId: y,
  areaEntityId: k,
  timeEntityId: S,
  t: T,
  frequencyDisabled: A = !1,
  areaDisabled: M = !1,
  timeDisabled: j = !1
}) {
  const [Z, D] = N.useState(null), [Y, G] = N.useState(null), te = Z ?? i, X = Y ?? d, W = pd(), re = gd(), _e = At(n), ie = _e === "by_area", I = _e === "by_time", K = ie || I, $ = ie ? te : X, F = ie ? l : m, w = ie ? s : f, Q = ($ - F) / (w - F) * 100, ee = 20, me = `calc(${Q}% + ${ee / 2 - Q * ee / 100}px)`, ae = T ? T("units.minutes_short") : "m", x = re ? "to left" : "to right", L = ie ? M : j, J = (le) => {
    if (L) return;
    const ve = parseInt(le.target.value, 10);
    ie ? D(ve) : G(ve);
  }, ne = () => {
    L || (ie ? (Z !== null && Z !== i && g(k, Z), D(null)) : I && (Y !== null && Y !== d && v(S, Y), G(null)));
  };
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__horizontal-scroll ${A ? "cleaning-mode-modal__horizontal-scroll--disabled" : ""}`,
        children: o.map((le) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__mode-option", children: [
          /* @__PURE__ */ _.jsx(
            Wa,
            {
              size: "small",
              selected: le === n,
              onClick: () => !A && p(y, le),
              icon: sk(le),
              disabled: A
            }
          ),
          /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__mode-option-label", children: Yz(le, T) })
        ] }, le))
      }
    ),
    K && /* @__PURE__ */ _.jsx(
      "div",
      {
        className: `cleaning-mode-modal__slider-container ${L ? "cleaning-mode-modal__slider-container--disabled" : ""}`,
        style: { marginTop: "1rem" },
        children: /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__slider-wrapper", children: [
          /* @__PURE__ */ _.jsx(
            "input",
            {
              type: "range",
              min: F,
              max: w,
              value: $,
              onChange: J,
              onMouseUp: ne,
              onTouchEnd: ne,
              onBlur: ne,
              disabled: L,
              className: "cleaning-mode-modal__slider",
              style: {
                background: `linear-gradient(${x}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${Q}%, var(--accent-bg-secondary-hover) ${Q}%, var(--accent-bg-secondary-hover) 100%)`
              }
            }
          ),
          /* @__PURE__ */ _.jsx(
            "div",
            {
              className: "cleaning-mode-modal__slider-tooltip",
              style: re ? { right: me } : { left: me },
              children: ie ? `${te}${W}` : `${X}${ae}`
            }
          )
        ] })
      }
    )
  ] });
}
function Hz(n, o) {
  const i = `cleaning_routes.${At(n)}`, l = o(i);
  return l === i ? qn(n) : l;
}
function Bz({
  cleaningRoute: n,
  cleaningRouteList: o,
  onSelect: i,
  entityId: l,
  disabled: s = !1
}) {
  const { t: d } = Be();
  return /* @__PURE__ */ _.jsx("div", { className: `cleaning-mode-modal__route-grid ${s ? "cleaning-mode-modal__route-grid--disabled" : ""}`, children: o.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__route-option", children: [
    /* @__PURE__ */ _.jsx(
      Wa,
      {
        size: "small",
        selected: m === n,
        onClick: () => !s && i(l, m),
        icon: lk(m),
        disabled: s
      }
    ),
    /* @__PURE__ */ _.jsx("span", { className: "cleaning-mode-modal__route-label", children: Hz(m, d) })
  ] }, m)) });
}
function Gz({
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
  maxSuctionPower: y,
  selfCleanArea: k,
  selfCleanFrequency: S,
  selfCleanFrequencyList: T,
  selfCleanAreaMin: A,
  selfCleanAreaMax: M,
  selfCleanTime: j,
  selfCleanTimeMin: Z,
  selfCleanTimeMax: D,
  onCleaningModeSelect: Y,
  showOnlyCleaningModeSelector: G = !1
}) {
  const te = mt(), X = Pt(), { controls: W, phase: re, isCustomizedCleaning: _e } = Xn(), { setSelectOption: ie, setSwitch: I, setNumber: K, setFanSpeed: $ } = xS(te), F = hd(), { t: w } = Be(), Q = !!F.wetnessLevel, ee = !!F.mopPadHumidity, me = !!F.waterVolume && !Q && !ee, ae = !!F.selfCleanFrequency, x = !!F.cleaningRoute, L = dn(te, F.cleaningMode), J = re === "cleaning" || re === "paused", ne = xn(X.attributes.suction_level_list), le = xn(X.attributes.fan_speed_list), ve = typeof X.attributes.fan_speed == "string" ? X.attributes.fan_speed : "", xe = Dl(p, xn(X.attributes.water_volume_list)), Me = Dl(
    m,
    xn(X.attributes.mop_pad_humidity_list)
  ), Oe = Dl(
    v,
    xn(X.attributes.cleaning_route_list)
  ), ft = Dl(
    T,
    xn(X.attributes.self_clean_frequency_list)
  ), oe = Y ?? ie, ce = N.useCallback(
    (pe, Le) => {
      J && !_e ? $(X.entity_id, Le) : !J && F.suctionLevel && ie(F.suctionLevel, Le);
    },
    [J, _e, $, ie, X.entity_id, F.suctionLevel]
  ), ue = J || !G && L.unavailable, be = At(n) === "sweeping";
  return /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal__content", children: [
    /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
      /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.cleaning_mode_title") }),
      F.cleaningMode && /* @__PURE__ */ _.jsx(
        jz,
        {
          cleaningMode: n,
          cleaningModeList: o,
          onSelect: oe,
          entityId: F.cleaningMode,
          t: w,
          customizeSelected: G,
          hideCustomize: J,
          disabled: ue
        }
      )
    ] }),
    !G && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
      F.suctionLevel && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.suction_power_title") }),
        /* @__PURE__ */ _.jsx(
          Rz,
          {
            suctionLevel: i,
            suctionLevelList: l,
            attributeList: ne,
            fanSpeedList: le,
            fanSpeed: ve,
            cleaning: J,
            maxSuctionPower: y,
            onSelectSuctionLevel: ce,
            onToggleMaxPower: I,
            suctionLevelEntityId: F.suctionLevel,
            maxSuctionPowerEntityId: F.maxSuctionPower ?? F.suctionLevel,
            maxPlusDescription: w("custom_mode.max_plus_description"),
            t: w,
            suctionLevelDisabled: !W.canChangeSuctionPower,
            maxPowerDisabled: !W.canToggleMaxPower,
            hideMaxPower: !F.maxSuctionPower
          }
        )
      ] }),
      me && F.waterVolume && !be && xe.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.water_volume_title") }),
        /* @__PURE__ */ _.jsx(
          Lz,
          {
            waterVolume: f,
            waterVolumeList: xe.options,
            onSelect: ie,
            entityId: F.waterVolume,
            t: w,
            disabled: !xe.clicksEnabled || !W.canChangeWetness
          }
        )
      ] }),
      Q && F.wetnessLevel && !be && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.wetness_title") }),
        /* @__PURE__ */ _.jsx(
          Dz,
          {
            wetnessLevel: s,
            mopPadHumidity: d,
            onChangeWetness: K,
            entityId: F.wetnessLevel,
            slightlyDryLabel: w("custom_mode.slightly_dry"),
            moistLabel: w("custom_mode.moist"),
            wetLabel: w("custom_mode.wet"),
            disabled: !W.canChangeWetness
          }
        )
      ] }),
      ee && F.mopPadHumidity && !be && Me.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.mop_pad_humidity_title") }),
        /* @__PURE__ */ _.jsx(
          Uz,
          {
            mopPadHumidity: d,
            mopPadHumidityList: Me.options,
            onSelect: ie,
            entityId: F.mopPadHumidity,
            t: w,
            disabled: !Me.clicksEnabled || !W.canChangeWetness
          }
        )
      ] }),
      ae && F.selfCleanFrequency && F.selfCleanArea && F.selfCleanTime && ft.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.mop_washing_frequency_title") }),
        /* @__PURE__ */ _.jsx(
          Zz,
          {
            selfCleanFrequency: S,
            selfCleanFrequencyList: ft.options,
            selfCleanArea: k,
            selfCleanAreaMin: A,
            selfCleanAreaMax: M,
            selfCleanTime: j,
            selfCleanTimeMin: Z,
            selfCleanTimeMax: D,
            onSelectFrequency: ie,
            onChangeArea: K,
            onChangeTime: K,
            frequencyEntityId: F.selfCleanFrequency,
            areaEntityId: F.selfCleanArea,
            timeEntityId: F.selfCleanTime,
            t: w,
            frequencyDisabled: !ft.clicksEnabled || !W.canChangeMopFrequency,
            areaDisabled: !1,
            timeDisabled: !1
          }
        )
      ] }),
      x && F.cleaningRoute && Oe.options.length > 0 && /* @__PURE__ */ _.jsxs("section", { className: "cleaning-mode-modal__section", children: [
        /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__section-header", children: /* @__PURE__ */ _.jsx("h3", { className: "cleaning-mode-modal__section-title", children: w("custom_mode.route_title") }) }),
        /* @__PURE__ */ _.jsx(
          Bz,
          {
            cleaningRoute: g,
            cleaningRouteList: Oe.options,
            onSelect: ie,
            entityId: F.cleaningRoute,
            disabled: !Oe.clicksEnabled || !W.canChangeRoute
          }
        )
      ] })
    ] })
  ] });
}
const Kz = {
  quiet: "Q",
  silent: "Q",
  standard: "S",
  strong: "P",
  powerful: "P",
  turbo: "P",
  max: "M"
};
function qz(n) {
  return n ? Kz[At(n)] ?? n.charAt(0).toUpperCase() : "-";
}
function Vz(n) {
  return n === null || !Number.isFinite(n) ? "-" : n <= 1 ? "L" : n === 2 ? "M" : "H";
}
function Xz({
  value: n,
  min: o,
  max: i,
  onChange: l,
  slightlyDryLabel: s,
  moistLabel: d,
  wetLabel: m,
  disabled: f = !1
}) {
  const [p, g] = N.useState(null), v = p ?? n, y = gd(), k = (v - o) / (i - o) * 100, S = 20, T = `calc(${k}% + ${S / 2 - k * S / 100}px)`, A = (D) => {
    f || g(parseInt(D.target.value, 10));
  }, M = () => {
    !f && p !== null && p !== n && l(p), g(null);
  }, j = y ? "to left" : "to right", Z = [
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
          onChange: A,
          onMouseUp: M,
          onTouchEnd: M,
          onBlur: M,
          disabled: f,
          className: "cleaning-mode-modal__slider",
          style: {
            background: `linear-gradient(${j}, var(--accent-bg-secondary) 0%, var(--accent-bg-secondary) ${k}%, var(--accent-bg-secondary-hover) ${k}%, var(--accent-bg-secondary-hover) 100%)`
          }
        }
      ),
      /* @__PURE__ */ _.jsx(
        "div",
        {
          className: "cleaning-mode-modal__slider-tooltip",
          style: y ? { right: T } : { left: T },
          children: v
        }
      )
    ] }) }),
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__slider-labels", children: Z.map(({ key: D, text: Y }) => /* @__PURE__ */ _.jsx(
      "span",
      {
        className: `cleaning-mode-modal__slider-label cleaning-mode-modal__slider-label--${v === D ? "active" : "inactive"}`,
        onClick: () => !f && l(D),
        style: { cursor: f ? "default" : "pointer" },
        children: Y
      },
      D
    )) })
  ] });
}
function $z({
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
          Wa,
          {
            size: "small",
            selected: n.suctionLevel === d,
            onClick: () => o(n.roomId, d),
            icon: oh(d)
          }
        ),
        /* @__PURE__ */ _.jsx("span", { className: "customize-mode__option-label", children: nh(d, s) })
      ] }, d)) })
    ] }),
    n.wetnessLevel !== null && Number.isFinite(n.wetnessLevel) && /* @__PURE__ */ _.jsxs("div", { className: "customize-mode__setting-group", children: [
      /* @__PURE__ */ _.jsx("span", { className: "customize-mode__setting-label", children: s("custom_mode.wetness_title") }),
      /* @__PURE__ */ _.jsx(
        Xz,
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
function Pz() {
  const { t: n } = Be(), o = mt(), i = ts(), { get: l } = It(), s = Yh(
    i.map_entity,
    l("camera", "cleaning_map") ?? l("camera", "map"),
    o,
    i.entity
  ), d = s ? t5(o, s, i.room_names) : [], { roomSettings: m, setSuctionLevel: f, setWetnessLevel: p, setCleaningTimes: g } = A5({
    hass: o,
    vacuumEntityId: i.entity,
    rooms: d.map((v) => ({ id: v.id, name: v.name }))
  });
  return d.length === 0 ? /* @__PURE__ */ _.jsx("div", { className: "customize-mode", children: /* @__PURE__ */ _.jsx("div", { className: "customize-mode__empty", children: /* @__PURE__ */ _.jsx("p", { children: n("customize.no_rooms") }) }) }) : /* @__PURE__ */ _.jsx("div", { className: "customize-mode", children: /* @__PURE__ */ _.jsx("div", { className: "customize-mode__room-accordions", children: d.map((v) => {
    const y = m.get(v.id);
    if (!y) return null;
    const k = [];
    return y.suctionLevel && k.push(qz(y.suctionLevel)), y.wetnessLevel !== null && Number.isFinite(y.wetnessLevel) && k.push(Vz(y.wetnessLevel)), y.cleaningTimes && k.push(`${y.cleaningTimes}x`), /* @__PURE__ */ _.jsx(
      sn,
      {
        title: v.name,
        icon: /* @__PURE__ */ _.jsx("span", { className: "customize-mode__badges", children: k.map((S, T) => /* @__PURE__ */ _.jsx("span", { className: "customize-mode__badge", children: S }, T)) }),
        children: /* @__PURE__ */ _.jsx(
          $z,
          {
            setting: y,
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
function Iz({ opened: n, onClose: o }) {
  const { t: i } = Be(), l = Pt(), s = mt(), { phase: d } = Xn(), m = hd(), f = d === "cleaning" || d === "paused", p = (w) => ar(w ? s.states[w] : void 0), g = p(m.cleaningMode), v = p(m.suctionLevel), y = p(m.waterVolume), k = p(m.mopPadHumidity), S = p(m.cleaningRoute), T = p(m.selfCleanFrequency), A = g.value ?? rt(l.attributes.cleaning_mode, ""), M = v.value ?? "", j = rt(l.attributes.wetness_level, Kn.WETNESS_LEVEL), Z = y.value ?? "", D = S.value ?? "", Y = rt(l.attributes.max_suction_power, Kn.MAX_SUCTION_POWER), G = rt(l.attributes.self_clean_area, Kn.SELF_CLEAN_AREA), te = T.value ?? "", X = k.value ?? "", W = rt(l.attributes.self_clean_area_min, Kn.SELF_CLEAN_AREA_MIN), re = rt(l.attributes.self_clean_area_max, Kn.SELF_CLEAN_AREA_MAX), _e = rt(l.attributes.previous_self_clean_time, Kn.SELF_CLEAN_TIME), ie = rt(l.attributes.self_clean_time_min, Kn.SELF_CLEAN_TIME_MIN), I = rt(l.attributes.self_clean_time_max, Kn.SELF_CLEAN_TIME_MAX), [K, $] = N.useState("standard"), F = [
    { value: "standard", label: i("cleaning_mode.custom") || "Standard" },
    { value: "room", label: i("customize.title") || "Room Customized" }
  ];
  return /* @__PURE__ */ _.jsx(ir, { opened: n, onClose: o, children: /* @__PURE__ */ _.jsxs("div", { className: "cleaning-mode-modal", children: [
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__header", children: /* @__PURE__ */ _.jsx(
      qh,
      {
        value: K,
        onChange: (w) => $(w),
        options: F,
        disabled: f
      }
    ) }),
    /* @__PURE__ */ _.jsx("div", { className: "cleaning-mode-modal__content-wrapper", children: K === "standard" ? /* @__PURE__ */ _.jsx(
      Gz,
      {
        cleaningMode: A,
        cleaningModeList: g.options,
        suctionLevel: M,
        suctionLevelList: v.options,
        wetnessLevel: j,
        mopPadHumidity: X,
        mopPadHumidityList: k.options,
        waterVolume: Z,
        waterVolumeList: y.options,
        cleaningRoute: D,
        cleaningRouteList: S.options,
        maxSuctionPower: Y,
        selfCleanArea: G,
        selfCleanFrequency: te,
        selfCleanFrequencyList: T.options,
        selfCleanAreaMin: W,
        selfCleanAreaMax: re,
        selfCleanTime: _e,
        selfCleanTimeMin: ie,
        selfCleanTimeMax: I
      }
    ) : /* @__PURE__ */ _.jsx(Pz, {}) })
  ] }) });
}
function Fz(n) {
  return !n || typeof n != "object" || Array.isArray(n) ? [] : Object.entries(n).flatMap(([o, i]) => {
    const l = Number(o);
    if (!Number.isSafeInteger(l) || l <= 0 || !i || typeof i != "object") return [];
    const s = "name" in i && typeof i.name == "string" ? i.name.trim() : "";
    return s ? [{ id: l, name: s }] : [];
  });
}
function Qz({ opened: n, onClose: o }) {
  const { t: i } = Be(), l = Pt(), s = mt(), d = Fz(l.attributes.shortcuts), [m, f] = N.useState("list"), [p, g] = N.useState(null), [v, y] = N.useState(null), [k, S] = N.useState(""), [T, A] = N.useState(!1), [M, j] = N.useState(null), Z = N.useRef(null), D = dn(s, l.entity_id).disabled;
  N.useEffect(() => {
    if (v === null) return;
    const $ = (w) => {
      (!Z.current || !w.composedPath().includes(Z.current)) && y(null);
    }, F = (w) => {
      w.key === "Escape" && (w.preventDefault(), y(null));
    };
    return document.addEventListener("mousedown", $), document.addEventListener("keydown", F, !0), () => {
      document.removeEventListener("mousedown", $), document.removeEventListener("keydown", F, !0);
    };
  }, [v]);
  const Y = () => {
    f("list"), g(null), y(null), S(""), A(!1), j(null), o();
  }, G = () => {
    T || (f("list"), g(null), S(""), j(null));
  }, te = async ($) => {
    if (!(D || T)) {
      g($), A(!0), j(null);
      try {
        await s.callService("dreame_vacuum", "vacuum_start_shortcut", {
          entity_id: l.entity_id,
          shortcut_id: $.id
        }), Y();
      } catch {
        j(i("shortcuts.action_failed")), A(!1);
      }
    }
  }, X = ($) => {
    g($), S($.name), y(null), j(null), f("rename");
  }, W = ($) => {
    g($), y(null), j(null), f("delete");
  }, re = async ($) => {
    $.preventDefault();
    const F = k.trim();
    if (!(!p || !F || F === p.name || T)) {
      A(!0), j(null);
      try {
        await s.callService("dreame_vacuum", "vacuum_rename_shortcut", {
          entity_id: l.entity_id,
          shortcut_id: p.id,
          shortcut_name: F
        }), A(!1), G();
      } catch {
        j(i("shortcuts.action_failed")), A(!1);
      }
    }
  }, _e = async () => {
    if (!(!p || T)) {
      A(!0), j(null);
      try {
        await s.callService("dreame_vacuum", "vacuum_delete_shortcut", {
          entity_id: l.entity_id,
          shortcut_id: p.id
        }), A(!1), G();
      } catch {
        j(i("shortcuts.action_failed")), A(!1);
      }
    }
  }, ie = i(m === "list" ? "shortcuts.title" : `shortcuts.${m}`), I = k.trim(), K = T || !I || !p || I === p.name || D;
  return /* @__PURE__ */ _.jsx(ir, { opened: n, onClose: T ? () => {
  } : Y, className: "shortcuts-modal-sheet", children: /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal", children: [
    /* @__PURE__ */ _.jsxs("header", { className: "shortcuts-modal__header", children: [
      m !== "list" && /* @__PURE__ */ _.jsx(
        "button",
        {
          type: "button",
          className: "shortcuts-modal__back",
          onClick: G,
          disabled: T,
          "aria-label": i("shortcuts.cancel"),
          children: /* @__PURE__ */ _.jsx(Bg, {})
        }
      ),
      /* @__PURE__ */ _.jsxs("div", { children: [
        /* @__PURE__ */ _.jsx("h2", { className: "shortcuts-modal__title", children: ie }),
        m === "list" && d.length > 0 && /* @__PURE__ */ _.jsx("p", { className: "shortcuts-modal__count", children: i("shortcuts.count", { count: d.length }) })
      ] })
    ] }),
    m === "list" && d.length === 0 ? /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal__empty", children: [
      /* @__PURE__ */ _.jsx("p", { children: i("shortcuts.no_shortcuts") }),
      /* @__PURE__ */ _.jsx("p", { className: "shortcuts-modal__empty-hint", children: i("shortcuts.create_hint") })
    ] }) : m === "list" ? /* @__PURE__ */ _.jsx("div", { className: "shortcuts-modal__grid", children: d.map(($) => /* @__PURE__ */ _.jsxs("article", { className: "shortcuts-modal__card", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal__menu-wrapper", ref: v === $.id ? Z : void 0, children: [
        /* @__PURE__ */ _.jsx(
          "button",
          {
            type: "button",
            className: "shortcuts-modal__menu-toggle",
            onClick: () => y((F) => F === $.id ? null : $.id),
            disabled: D || T,
            "aria-label": i("shortcuts.manage", { name: $.name }),
            "aria-expanded": v === $.id,
            children: /* @__PURE__ */ _.jsx(y0, {})
          }
        ),
        v === $.id && /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal__menu", role: "menu", children: [
          /* @__PURE__ */ _.jsxs("button", { type: "button", role: "menuitem", onClick: () => X($), children: [
            /* @__PURE__ */ _.jsx(J0, {}),
            i("shortcuts.rename")
          ] }),
          /* @__PURE__ */ _.jsxs(
            "button",
            {
              type: "button",
              role: "menuitem",
              className: "shortcuts-modal__menu-delete",
              onClick: () => W($),
              children: [
                /* @__PURE__ */ _.jsx(ql, {}),
                i("shortcuts.delete")
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ _.jsx("span", { className: "shortcuts-modal__card-icon", children: /* @__PURE__ */ _.jsx(Vu, {}) }),
      /* @__PURE__ */ _.jsx("h3", { className: "shortcuts-modal__card-name", children: $.name }),
      /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          className: "shortcuts-modal__start",
          onClick: () => {
            te($);
          },
          disabled: D || T,
          children: [
            /* @__PURE__ */ _.jsx(Vu, {}),
            T && p?.id === $.id ? i("shortcuts.working") : i("shortcuts.start")
          ]
        }
      )
    ] }, $.id)) }) : m === "rename" && p ? /* @__PURE__ */ _.jsxs("form", { className: "shortcuts-modal__form", onSubmit: ($) => {
      re($);
    }, children: [
      /* @__PURE__ */ _.jsx("label", { htmlFor: "shortcut-name", children: i("shortcuts.name") }),
      /* @__PURE__ */ _.jsx(
        "input",
        {
          id: "shortcut-name",
          value: k,
          onChange: ($) => S($.target.value),
          disabled: T,
          autoFocus: !0,
          maxLength: 100
        }
      ),
      M && /* @__PURE__ */ _.jsx("p", { className: "shortcuts-modal__error", children: M }),
      /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal__form-actions", children: [
        /* @__PURE__ */ _.jsx("button", { type: "button", onClick: G, disabled: T, children: i("shortcuts.cancel") }),
        /* @__PURE__ */ _.jsx("button", { type: "submit", className: "shortcuts-modal__primary", disabled: K, children: i(T ? "shortcuts.working" : "shortcuts.save") })
      ] })
    ] }) : p ? /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal__confirmation", children: [
      /* @__PURE__ */ _.jsx("span", { className: "shortcuts-modal__confirmation-icon", children: /* @__PURE__ */ _.jsx(ql, {}) }),
      /* @__PURE__ */ _.jsx("p", { children: i("shortcuts.delete_confirmation", { name: p.name }) }),
      M && /* @__PURE__ */ _.jsx("p", { className: "shortcuts-modal__error", children: M }),
      /* @__PURE__ */ _.jsxs("div", { className: "shortcuts-modal__form-actions", children: [
        /* @__PURE__ */ _.jsx("button", { type: "button", onClick: G, disabled: T, children: i("shortcuts.cancel") }),
        /* @__PURE__ */ _.jsx(
          "button",
          {
            type: "button",
            className: "shortcuts-modal__danger",
            onClick: () => {
              _e();
            },
            disabled: T || D,
            children: i(T ? "shortcuts.working" : "shortcuts.delete")
          }
        )
      ] })
    ] }) : null,
    m === "list" && M && /* @__PURE__ */ _.jsx("p", { className: "shortcuts-modal__error", children: M }),
    m === "list" && D && /* @__PURE__ */ _.jsx("p", { className: "shortcuts-modal__disabled", children: i("shortcuts.unavailable") })
  ] }) });
}
function Wz({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = or(n, i), d = mt(), { get: m } = It(), f = m(n.platform, n.key), p = dn(d, f), g = N.useCallback(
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
    /* @__PURE__ */ _.jsx(Kh, { checked: p.isOn, disabled: p.unavailable, onChange: g })
  ] });
}
function Jz({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = or(n, i), d = mt(), { get: m } = It(), f = m(n.platform, n.key), p = dn(d, f), { value: g, options: v } = ar(p.entity);
  function y(S) {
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
      label: qn(T)
    }));
    return /* @__PURE__ */ _.jsxs("div", { className: `entity-item entity-item--segmented ${o ? "entity-item--child" : ""}`, children: [
      /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
        /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
        n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
      ] }),
      /* @__PURE__ */ _.jsx(
        qh,
        {
          options: S,
          value: k,
          onChange: y,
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
        onChange: (S) => y(S.target.value),
        children: v.map((S) => /* @__PURE__ */ _.jsx("option", { value: S, children: qn(S) }, S))
      }
    )
  ] });
}
function Hl(n) {
  if (typeof n == "number") return Number.isFinite(n) ? n : null;
  if (typeof n != "string" || n.trim() === "") return null;
  const o = Number(n);
  return Number.isFinite(o) ? o : null;
}
function eN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = or(n, i), d = mt(), { get: m } = It(), f = m(n.platform, n.key), p = dn(d, f), g = Hl(p.state), v = n.min ?? Hl(p.attributes.min) ?? 0, y = n.max ?? Hl(p.attributes.max) ?? 100, k = n.step ?? Hl(p.attributes.step) ?? 1, [S, T] = N.useState(g ?? v), [A, M] = N.useState(g);
  Object.is(g, A) || (M(g), T(g ?? v));
  const j = N.useCallback(() => {
    !f || g === null || S === g || d.callService("number", "set_value", {
      entity_id: f,
      value: S
    });
  }, [f, d, S, g]);
  if (!f || p.disabled) return null;
  const Z = n.renderHint ?? "slider", D = Z === "volume" ? "entity-item__slider--volume" : Z === "brightness" ? "entity-item__slider--brightness" : "";
  return /* @__PURE__ */ _.jsxs("div", { className: `entity-item entity-item--slider ${o ? "entity-item--child" : ""}`, children: [
    /* @__PURE__ */ _.jsxs("div", { className: "entity-item__info", children: [
      /* @__PURE__ */ _.jsx("span", { className: "entity-item__label", children: s }),
      n.descriptionKey && /* @__PURE__ */ _.jsx("span", { className: "entity-item__description", children: l(n.descriptionKey) })
    ] }),
    /* @__PURE__ */ _.jsxs("div", { className: `entity-item__slider-container ${D}`, children: [
      /* @__PURE__ */ _.jsx(
        "input",
        {
          type: "range",
          className: "entity-item__slider",
          min: v,
          max: y,
          step: k,
          value: S,
          disabled: p.unavailable || g === null,
          onChange: (Y) => T(Number(Y.target.value)),
          onMouseUp: j,
          onTouchEnd: j,
          onKeyUp: j,
          onBlur: j
        }
      ),
      /* @__PURE__ */ _.jsxs("span", { className: "entity-item__slider-value", children: [
        Math.round(S),
        Z === "volume" || Z === "brightness" ? "%" : ""
      ] })
    ] })
  ] });
}
function tN({ definition: n, isChild: o = !1, buttonLabel: i, label: l }) {
  const { t: s } = Be(), d = or(n, l), m = mt(), { get: f } = It(), { armedKey: p, tap: g } = Bh(), v = f(n.platform, n.key), y = dn(m, v), k = N.useCallback(() => {
    v && m.callService("button", "press", {
      entity_id: v
    });
  }, [v, m]);
  if (!v || y.disabled) return null;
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
        disabled: y.unavailable,
        onClick: T,
        children: S ? s("common.confirm_tap") : i ?? s("common.run")
      }
    )
  ] });
}
const nN = /^\d{2}:\d{2}/;
function aN({ definition: n, isChild: o = !1, label: i }) {
  const { t: l } = Be(), s = or(n, i), d = mt(), { get: m } = It(), f = m(n.platform, n.key), p = dn(d, f), g = p.state?.match(nN)?.[0] ?? "", v = N.useCallback(
    (y) => {
      f && d.callService("time", "set_value", {
        entity_id: f,
        time: y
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
        onChange: (y) => v(y.target.value)
      }
    )
  ] });
}
function dv({ definition: n, isChild: o = !1, label: i }) {
  const l = mt(), { get: s } = It();
  if (n.parentKey && dn(l, s("switch", n.parentKey)).isOn === !!n.parentOff)
    return null;
  const d = o || !!n.parentKey;
  switch (n.platform) {
    case "switch":
      return /* @__PURE__ */ _.jsx(Wz, { definition: n, isChild: d, label: i });
    case "select":
      return /* @__PURE__ */ _.jsx(Jz, { definition: n, isChild: d, label: i });
    case "number":
      return /* @__PURE__ */ _.jsx(eN, { definition: n, isChild: d, label: i });
    case "button":
      return /* @__PURE__ */ _.jsx(tN, { definition: n, isChild: d, label: i });
    case "time":
      return /* @__PURE__ */ _.jsx(aN, { definition: n, isChild: d, label: i });
    default:
      return null;
  }
}
function Vn({ section: n, className: o }) {
  return /* @__PURE__ */ _.jsx("div", { className: `data-driven-section ${o ?? ""}`, children: n.entities.map((i) => /* @__PURE__ */ _.jsx(dv, { definition: i }, i.key)) });
}
function oN() {
  return /* @__PURE__ */ _.jsx(Vn, { section: dd, className: "ai-detection-section" });
}
function iN() {
  return /* @__PURE__ */ _.jsx(Vn, { section: rd, className: "carpet-settings-section" });
}
const rN = [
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
function mv(n) {
  return rN.filter((o) => {
    const i = n[o.percentKey];
    return i != null;
  });
}
function lN() {
  const { t: n } = Be(), o = Pt(), i = mt(), { armedKey: l, tap: s } = Bh(), d = o.attributes, m = N.useCallback(
    (p) => {
      i.callService("botslab_vacuum", "reset_consumable", {
        entity_id: o.entity_id,
        consumable_type: p,
        consumable: p
      });
    },
    [i, o.entity_id]
  ), f = (p) => p >= 50 ? "var(--consumable-good, #34c759)" : p >= 20 ? "var(--consumable-warning, #ff9500)" : "var(--consumable-critical, #ff3b30)";
  return /* @__PURE__ */ _.jsx("div", { className: "consumables-section", children: mv(d).map((p) => {
    const g = rt(d[p.percentKey] ?? d[`${p.key}_life_pct`], 0), v = Math.min(100, Math.max(0, g)), y = rt(
      d[p.hoursKey] ?? d[`${p.key}_left_hours`] ?? d[`${p.key}_time_left`],
      0
    ), k = f(v), S = l === p.key;
    return /* @__PURE__ */ _.jsxs("div", { className: "consumables-section__item", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "consumables-section__info", children: [
        /* @__PURE__ */ _.jsx("span", { className: "consumables-section__label", children: n(p.labelKey) }),
        /* @__PURE__ */ _.jsxs("span", { className: "consumables-section__stats", children: [
          v,
          "% · ",
          y,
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
function sN() {
  const { t: n } = Be(), o = pd(), l = Pt().attributes, s = l.firmware_version ?? l.sw_version ?? l.version, d = Ol(s) || Pi(s) ? s : "-", m = rt(l.total_cleaned_area ?? l.total_cleaning_area_sqm, 0), f = rt(l.total_cleaning_time ?? l.total_cleaning_time_minutes, 0), p = rt(l.cleaning_count ?? l.tasks_total_count, 0), g = l.ap && typeof l.ap == "object" ? l.ap : void 0, v = g?.ssid && g.ssid !== "-" ? g.ssid : l.wifi_ssid ?? l.ssid ?? "-", y = Ol(v) || Pi(v) ? v : "-", k = g?.rssi !== void 0 && g.rssi !== "-" ? g.rssi : l.wifi_rssi ?? l.rssi ?? "-", S = Ol(k) || Pi(k) ? k : "-", T = g?.ip && g.ip !== "-" ? g.ip : l.ip_address ?? l.ip ?? "-", A = Ol(T) || Pi(T) ? T : "-", M = S !== "-" && S !== "" && S !== void 0 && S !== null, j = [
    { labelKey: "settings.device_info.firmware", value: d },
    { labelKey: "settings.device_info.total_area", value: m, unit: o },
    { labelKey: "settings.device_info.total_time", value: f, unit: n("units.minutes") },
    { labelKey: "settings.device_info.total_cleans", value: p },
    { labelKey: "settings.device_info.wifi_ssid", value: y },
    { labelKey: "settings.device_info.wifi_signal", value: S, unit: M ? n("units.decibels") : void 0 },
    { labelKey: "settings.device_info.ip_address", value: A }
  ];
  return /* @__PURE__ */ _.jsx("div", { className: "device-info-section", children: j.map((Z) => /* @__PURE__ */ _.jsxs("div", { className: "device-info-section__item", children: [
    /* @__PURE__ */ _.jsx("span", { className: "device-info-section__label", children: n(Z.labelKey) }),
    /* @__PURE__ */ _.jsxs("span", { className: "device-info-section__value", children: [
      Z.value,
      Z.unit && ` ${Z.unit}`
    ] })
  ] }, Z.labelKey)) });
}
function cN() {
  return /* @__PURE__ */ _.jsx(Vn, { section: ud, className: "dock-settings-section" });
}
function uN() {
  return /* @__PURE__ */ _.jsx(Vn, { section: sd, className: "edge-corner-section" });
}
function dN() {
  return /* @__PURE__ */ _.jsx(Vn, { section: ld, className: "floor-settings-section" });
}
function mN() {
  return /* @__PURE__ */ _.jsx(Vn, { section: md, className: "map-settings-section" });
}
function fN() {
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(Vn, { section: od, className: "quick-settings-section" }),
    /* @__PURE__ */ _.jsx(
      Vn,
      {
        section: id,
        className: "quick-settings-section quick-settings-section--actions"
      }
    )
  ] });
}
function _N() {
  return /* @__PURE__ */ _.jsx(Vn, { section: cd, className: "volume-section" });
}
function Gn(n, o) {
  return n.entities.some((i) => o(i.platform, i.key));
}
function pN({ opened: n, onClose: o }) {
  const { t: i } = Be(), l = Pt(), { status: s, get: d, extras: m } = It(), f = s === "ready";
  return /* @__PURE__ */ _.jsx(ir, { opened: n, onClose: o, children: /* @__PURE__ */ _.jsxs("div", { className: "settings-panel", children: [
    /* @__PURE__ */ _.jsx("h2", { className: "settings-panel__title", children: i("settings.title") }),
    /* @__PURE__ */ _.jsx("div", { className: "settings-panel__scroll-wrapper", children: /* @__PURE__ */ _.jsxs("div", { className: "settings-panel__sections", children: [
      mv(l.attributes).length > 0 && /* @__PURE__ */ _.jsx(sn, { title: i("settings.consumables.title"), icon: /* @__PURE__ */ _.jsx(E0, {}), children: /* @__PURE__ */ _.jsx(lN, {}) }),
      f && (Gn(od, d) || Gn(id, d)) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.quick_settings.title"), icon: /* @__PURE__ */ _.jsx(u1, {}), children: /* @__PURE__ */ _.jsx(fN, {}) }),
      f && Gn(rd, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.carpet.title"), icon: /* @__PURE__ */ _.jsx(j0, {}), children: /* @__PURE__ */ _.jsx(iN, {}) }),
      f && Gn(ld, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.floor.title"), icon: /* @__PURE__ */ _.jsx(x0, {}), children: /* @__PURE__ */ _.jsx(dN, {}) }),
      f && Gn(sd, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.edge_corner.title"), icon: /* @__PURE__ */ _.jsx(m0, {}), children: /* @__PURE__ */ _.jsx(uN, {}) }),
      f && Gn(cd, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.volume.title"), icon: /* @__PURE__ */ _.jsx(j1, {}), children: /* @__PURE__ */ _.jsx(_N, {}) }),
      f && Gn(ud, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.dock.title"), icon: /* @__PURE__ */ _.jsx(_0, {}), children: /* @__PURE__ */ _.jsx(cN, {}) }),
      f && Gn(dd, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.ai_detection.title"), icon: /* @__PURE__ */ _.jsx(i0, {}), children: /* @__PURE__ */ _.jsx(oN, {}) }),
      f && Gn(md, d) && /* @__PURE__ */ _.jsx(sn, { title: i("settings.map.title"), icon: /* @__PURE__ */ _.jsx(Fi, {}), children: /* @__PURE__ */ _.jsx(mN, {}) }),
      m.length > 0 && /* @__PURE__ */ _.jsx(sn, { title: i("settings.more.title"), icon: /* @__PURE__ */ _.jsx(S0, {}), children: m.map((p) => /* @__PURE__ */ _.jsx(
        dv,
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
      /* @__PURE__ */ _.jsx(sn, { title: i("settings.device_info.title"), icon: /* @__PURE__ */ _.jsx(M0, {}), children: /* @__PURE__ */ _.jsx(sN, {}) })
    ] }) })
  ] }) });
}
function gN({ selectedRooms: n }) {
  const { t: o } = Be();
  if (n.size === 0)
    return null;
  const i = Array.from(n.values()).join(", ");
  return /* @__PURE__ */ _.jsxs("div", { className: "room-selection-display", children: [
    /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__label", children: o("room_display.selected_label") }),
    /* @__PURE__ */ _.jsx("span", { className: "room-selection-display__rooms", children: i })
  ] });
}
function Gu(n, o, i) {
  const l = ar(o ? n.states[o] : void 0).value;
  return l || (typeof i == "string" ? i : "");
}
function hN({
  onClick: n,
  onShortcutsClick: o,
  onRepeatClick: i,
  repeatCount: l
}) {
  const s = mt(), d = Pt(), m = hd();
  return /* @__PURE__ */ _.jsx(
    B5,
    {
      cleanGeniusMode: Gu(s, m.cleangeniusMode, d.attributes.cleangenius_mode),
      cleaningMode: Gu(s, m.cleaningMode, d.attributes.cleaning_mode),
      cleangenius: Gu(s, m.cleangenius, d.attributes.cleangenius),
      onClick: n,
      onShortcutsClick: o,
      onRepeatClick: i,
      repeatCount: l
    }
  );
}
function vN({ hass: n, config: o }) {
  const i = n.states[o.entity], l = AS(n, o.entity);
  ye.debug("DreameVacuumCard", "Loaded entity", i);
  const s = BS(o.language, n.language), d = Qg(s), { t: m } = Be(s), [f, p] = N.useState(null), [g, v] = N.useState(null), [y, k] = N.useState(null), {
    selectedMode: S,
    areaSelectionMode: T,
    selectedRooms: A,
    selectedZones: M,
    modalOpened: j,
    shortcutsModalOpened: Z,
    settingsPanelOpened: D,
    repeatCount: Y,
    setSelectedMode: G,
    setSelectedRooms: te,
    setSelectedZones: X,
    setModalOpened: W,
    setShortcutsModalOpened: re,
    setSettingsPanelOpened: _e,
    handleModeChange: ie,
    handleAreaSelectionModeChange: I,
    handleRoomToggle: K,
    cycleRepeatCount: $,
    resetRepeatCount: F
  } = LS({ vacuumEntityId: o.entity, defaultMode: o.default_mode }), w = Yh(
    o.map_entity,
    l.get("camera", "cleaning_map") ?? l.get("camera", "map"),
    n,
    o.entity
  ), Q = w ? n.states[w]?.attributes : void 0, ee = m5(i?.attributes.selected_map_id, Q, g), me = ee.floorReady && ee.imageReady, ae = ee.imageKey === g ? f : null, x = R5({
    hass: n,
    mapEntityId: w,
    imageWidth: ae?.width ?? 0,
    imageHeight: ae?.height ?? 0,
    roomNames: o.room_names
  }), L = me ? x : { rooms: [], rotation: x.rotation, transform: null }, J = i ? i.state === "cleaning" || rt(i.attributes.started, !1) : !1, ne = i ? i.attributes.segment_cleaning === !0 : !1, le = N.useRef(void 0);
  N.useEffect(() => {
    const Yt = le.current !== void 0 && le.current !== ee.floorId;
    (le.current === void 0 || Yt) && (le.current = ee.floorId);
    const Zt = o5(n, o.entity, w, o.room_names), xt = _5({
      floorChanged: Yt,
      mapReady: me,
      isSegmentCleaning: ne,
      selectedRooms: A,
      activeSegments: Zt
    });
    xt.clearZone && X([]), xt.rooms && (ye.debug("DreameVacuumCard", "Updating room selection for the current floor", [...xt.rooms.keys()]), te(xt.rooms)), xt.selectRoomMode && G("room");
  }, [
    ee.floorId,
    me,
    ne,
    n,
    o.entity,
    o.room_names,
    w,
    A,
    te,
    X,
    G
  ]), N.useEffect(() => {
    J || F();
  }, [J, F]);
  const { toast: ve, showToast: xe, hideToast: Me } = nk(), { handlePause: Oe, handleResume: ft, handleStop: oe, handleDock: ce, handleClean: ue, handleSaveNoGoZone: be } = tk({
    hass: n,
    entityId: o.entity,
    mapEntityId: w,
    mapTransform: L.transform,
    onSuccess: xe,
    onError: xe
  }), pe = N.useCallback(
    (Yt, Zt) => {
      const xt = A.has(Yt);
      K(Yt, Zt), xe(
        xt ? m("toast.deselected_room", { name: Zt }) : m("toast.selected_room", { name: Zt })
      );
    },
    [A, K, xe, m]
  ), Le = N.useRef(!1), $n = N.useCallback(async () => {
    if (!Le.current) {
      Le.current = !0;
      try {
        if (S === "zone" && (T === "no_go" || T === "no_mop")) {
          const Zt = T === "no_mop" ? "mop" : "forbid";
          await be(
            M,
            ae?.width ?? 0,
            ae?.height ?? 0,
            Zt
          ) && X([]);
          return;
        }
        let Yt;
        if (S === "room") {
          const Zt = Kl(o.entity), xt = {};
          for (const In of A.keys()) {
            const _t = Zt[In];
            _t && (xt[String(In)] = {
              fan_speed: _t.suctionLevel,
              water_level: _t.wetnessLevel === 1 ? "low" : _t.wetnessLevel === 2 ? "medium" : "high",
              repeat_times: Number(_t.cleaningTimes || 1)
            });
          }
          Object.keys(xt).length > 0 && (Yt = xt);
        }
        await ue(
          S,
          A,
          M,
          ae?.width,
          ae?.height,
          Y,
          Yt
        );
      } finally {
        Le.current = !1;
      }
    }
  }, [
    S,
    T,
    A,
    M,
    ae,
    Y,
    o.entity,
    ue,
    be,
    X
  ]), Pn = N.useCallback(() => _e(!0), [_e]), Po = N.useCallback(() => _e(!1), [_e]), Io = N.useCallback(() => W(!0), [W]), Fo = N.useCallback(() => W(!1), [W]), ss = N.useCallback(() => re(!0), [re]), cs = N.useCallback(() => re(!1), [re]), Et = N.useCallback(
    (Yt, Zt, xt) => {
      xt === ee.imageToken && (v(ee.imageKey), p({ width: Yt, height: Zt }));
    },
    [ee.imageToken, ee.imageKey]
  );
  if (!i)
    return /* @__PURE__ */ _.jsx("div", { className: "dreame-vacuum-card__error", children: m("errors.entity_not_found", { entity: o.entity }) });
  if (i.state === "unavailable" || i.state === "unknown")
    return /* @__PURE__ */ _.jsx("div", { className: "dreame-vacuum-card__error dreame-vacuum-card__error--unavailable", children: m("errors.entity_unavailable") });
  const us = o.title || i.attributes.friendly_name || "Dreame Vacuum", ur = a5(i, S), Qo = typeof o.map_height == "number" ? `${o.map_height}px` : o.map_height, Ja = (i.attributes.capabilities ?? []).includes(yS.SHORTCUTS), dr = p5({
    hasCamera: !!(w && n.states[w]),
    imageFailed: ee.imageToken !== null && y === ee.imageToken,
    floorReady: ee.floorReady,
    imageReady: ee.imageReady,
    roomCount: L.rooms.length,
    hasTransform: L.transform !== null
  });
  return /* @__PURE__ */ _.jsx(w5, { hass: n, entity: i, config: o, language: s, deviceEntities: l, children: /* @__PURE__ */ _.jsxs(
    "div",
    {
      className: "dreame-vacuum-card",
      dir: d ? "rtl" : "ltr",
      style: Qo ? { "--map-max-height": Qo } : void 0,
      children: [
        /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__container", children: [
          /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__header", children: [
            /* @__PURE__ */ _.jsx(D5, { deviceName: us, onSettingsClick: Pn }),
            /* @__PURE__ */ _.jsx(H5, { onToast: xe, isSwitchingFloor: !ee.floorReady, mapEntityId: w }),
            l.status === "error" && /* @__PURE__ */ _.jsx("p", { className: "dreame-vacuum-card__diagnostic", children: m("errors.entity_discovery_failed") }),
            dr && /* @__PURE__ */ _.jsx("p", { className: "dreame-vacuum-card__diagnostic", children: m(`vacuum_map.diagnostic_${dr}`) })
          ] }),
          /* @__PURE__ */ _.jsx("div", { className: "dreame-vacuum-card__map", children: /* @__PURE__ */ _.jsx(
            xz,
            {
              mapEntityId: w,
              geometry: L,
              selectedMode: S,
              areaSelectionMode: T,
              selectedRooms: A,
              onRoomToggle: pe,
              zone: me ? M : [],
              onZoneChange: X,
              onImageDimensionsChange: Et,
              onImageError: k,
              defaultRoomView: o.default_room_view,
              onZoneDeleted: xe,
              isFloorSwitching: !ee.floorReady
            }
          ) }),
          /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__footer", children: [
            /* @__PURE__ */ _.jsx(
              hN,
              {
                onClick: Io,
                onShortcutsClick: Ja ? ss : void 0,
                onRepeatClick: $,
                repeatCount: Y
              }
            ),
            /* @__PURE__ */ _.jsxs("div", { className: "dreame-vacuum-card__controls", children: [
              S === "room" && /* @__PURE__ */ _.jsx(gN, { selectedRooms: A }),
              /* @__PURE__ */ _.jsx(
                wz,
                {
                  selectedMode: ur,
                  areaSelectionMode: T,
                  onModeChange: ie,
                  onAreaSelectionModeChange: I
                }
              ),
              /* @__PURE__ */ _.jsx(
                Oz,
                {
                  selectedMode: S,
                  areaSelectionMode: T,
                  selectedRoomsCount: A.size,
                  selectedZonesCount: M.length,
                  onClean: $n,
                  onPause: Oe,
                  onResume: ft,
                  onStop: oe,
                  onDock: ce
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ _.jsx(Iz, { opened: j, onClose: Fo }),
        /* @__PURE__ */ _.jsx(Qz, { opened: Z, onClose: cs }),
        /* @__PURE__ */ _.jsx(pN, { opened: D, onClose: Po }),
        ve && /* @__PURE__ */ _.jsx(L5, { message: ve, onClose: Me })
      ]
    }
  ) });
}
const yN = `.accordion{border-radius:.75rem;background:var(--card-bg, rgba(255, 255, 255, .8));overflow:hidden;margin-bottom:.5rem}.accordion__header{display:flex;align-items:center;justify-content:space-between;width:100%;padding:.875rem 1rem;background:none;border:none;cursor:pointer;color:var(--text-primary, #000);font-size:.9375rem;font-weight:500;text-align:left}[dir=rtl] .accordion__header{text-align:right}.accordion__header{transition:background-color .2s ease}.accordion__header:hover{background:var(--hover-bg, rgba(0, 0, 0, .03))}.accordion__header:active{background:var(--active-bg, rgba(0, 0, 0, .06))}.accordion__title-wrapper{display:flex;align-items:center;gap:.625rem}.accordion__icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.accordion__icon svg{width:1.25rem;height:1.25rem}.accordion__title{font-weight:500}.accordion__chevron{width:1.25rem;height:1.25rem;color:var(--text-secondary, #666);transition:transform .3s ease}.accordion__content{max-height:0;overflow:hidden;transition:max-height .3s ease}.accordion__content-inner{padding:0 1rem 1rem}.accordion--open .accordion__chevron{transform:rotate(180deg)}.accordion--open .accordion__content{max-height:1000px}.toggle{position:relative;display:inline-block;width:3.1875rem;height:1.9375rem}.toggle__input{opacity:0;width:0;height:0}.toggle__slider{position:absolute;cursor:pointer;inset:0;background-color:var(--surface-tertiary, #e0e0e0);transition:.4s;border-radius:1.9375rem}.toggle__knob{position:absolute;height:1.6875rem;width:1.6875rem;left:.125rem}[dir=rtl] .toggle__knob{left:auto;right:.125rem}.toggle__knob{bottom:.125rem;background-color:var(--surface-bg, white);transition:.4s;border-radius:50%;box-shadow:0 .125rem .25rem var(--card-shadow, rgba(0, 0, 0, .2))}.toggle__input:checked+.toggle__slider{background-color:var(--toggle-active);border:.125rem solid var(--toggle-active-border);box-shadow:0 0 0 .25rem var(--toggle-active-shadow-color)}.toggle__input:checked+.toggle__slider .toggle__knob{transform:translate(1.25rem)}[dir=rtl] .toggle__input:checked+.toggle__slider .toggle__knob{transform:translate(-1.25rem)}.toggle--disabled{opacity:.5;pointer-events:none}.circular-button{display:flex;flex-direction:column;align-items:center;gap:.5rem}.circular-button:hover:not(.circular-button--disabled){transform:translateY(-.125rem)}.circular-button--disabled{opacity:.5;pointer-events:none}.circular-button__circle{border-radius:50%;background:var(--surface-secondary, #f5f5f5);display:flex;align-items:center;justify-content:center;cursor:pointer;border:.0625rem solid var(--text-primary, black);transition:all .2s ease;color:var(--text-primary)}[dir=rtl] .circular-button__circle>:nth-child(2):not(:last-child){rotate:180deg}.circular-button__circle--small{width:3.5rem;height:3.5rem;font-size:1.5rem}.circular-button__circle--medium{width:4.5rem;height:4.5rem;font-size:1.75rem}.circular-button__circle--large{width:5.5rem;height:5.5rem;font-size:2rem}.circular-button__circle--selected{background:var(--toggle-active);border:.1875rem solid var(--toggle-active-border);box-shadow:0 0 0 .25rem var(--toggle-active-shadow-color);color:var(--text-primary)}.circular-button__circle:hover:not(.circular-button__circle--selected){background:var(--surface-tertiary, #ebebeb)}.circular-button__circle:active{transform:scale(.95)}.circular-button__icon{display:flex;align-items:center;justify-content:center}.circular-button__icon--svg{width:100%;height:100%;color:var(--text-primary, #1a1a1a)}.circular-button__icon--svg svg{width:100%;height:100%;display:block}.circular-button__circle--selected .circular-button__icon--svg{color:var(--text-primary-invert)}.circular-button__label{font-size:.8125rem;color:var(--text-primary, #1a1a1a);text-align:center;line-height:1.2}.modal{position:absolute;inset:20% 0 0;background:var(--surface-bg);border-top:1px solid var(--border-color);border-radius:1.125rem 1.125rem 0 0;padding:0 1.25rem 1.25rem;z-index:1000;max-height:80vh;overflow-y:hidden;color:var(--text-primary);box-shadow:0 -.5rem 1.5rem var(--card-shadow)}.modal::-webkit-scrollbar{display:none}.modal__backdrop{position:absolute;inset:0;background:var(--backdrop-bg);z-index:999;border-radius:var(--ha-card-border-radius, 1rem)}.modal__handle{width:2.25rem;height:.25rem;background:var(--handle-bg);border-radius:.125rem;margin:.75rem auto 1.125rem}.modal__content{height:90%}.segmented-control{display:flex;gap:.5rem;background:var(--surface-tertiary, #e8e8e8);border-radius:.75rem;padding:.25rem}.segmented-control--disabled{opacity:.5;pointer-events:none}.segmented-control__button{flex:1;border:none;border-radius:.625rem;padding:.75rem;font-size:.9375rem;font-weight:500;cursor:pointer;background-color:transparent;color:var(--text-primary, #1a1a1a);transition:all .2s}.segmented-control__button--active{background-color:var(--surface-bg, white);box-shadow:0 .125rem .25rem var(--card-shadow, rgba(0, 0, 0, .08))}.segmented-control__button:hover:not(.segmented-control__button--active){background-color:var(--surface-bg-hover, rgba(255, 255, 255, .5))}.toast{position:absolute;top:1rem;left:50%;transform:translate(-50%);background:var(--surface-bg);border:1px solid var(--border-color);border-radius:.625rem;padding:.625rem .875rem;display:flex;align-items:center;gap:.75rem;box-shadow:0 .25rem .75rem var(--card-shadow-hover);animation:toast-slide-down .18s ease-out;z-index:1000;max-width:90%}@keyframes toast-slide-down{0%{transform:translate(-50%) translateY(-.75rem);opacity:0}to{transform:translate(-50%) translateY(0);opacity:1}}.toast__message{color:var(--text-primary);font-size:.875rem;line-height:1.35}.toast__close{background:none;border:none;border-radius:.375rem;color:var(--text-secondary);font-size:1.25rem;cursor:pointer;padding:0;width:1.75rem;height:1.75rem;display:flex;align-items:center;justify-content:center;line-height:1;transition:color .16s ease,background-color .16s ease}.toast__close:hover{color:var(--text-primary);background:var(--surface-secondary)}.toast__close:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.error-boundary{display:flex;align-items:center;justify-content:center;min-height:200px;padding:1.5rem;background:var(--surface-bg, #f5f5f5);border-radius:.75rem}.error-boundary__content{text-align:center;max-width:300px}.error-boundary__icon{width:48px;height:48px;margin:0 auto 1rem;background:var(--error-color, #ff3b30);color:var(--text-primary-invert, #fff);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700}.error-boundary__title{margin:0 0 .5rem;font-size:1.125rem;font-weight:600;color:var(--text-primary, #1a1a1a)}.error-boundary__message{margin:0 0 1rem;font-size:.875rem;color:var(--text-secondary, #666);line-height:1.4}.error-boundary__retry{padding:.5rem 1rem;background:var(--accent-color, #007aff);color:var(--text-primary-invert, #fff);border:none;border-radius:.5rem;font-size:.875rem;font-weight:500;cursor:pointer;transition:background .2s ease}.error-boundary__retry:hover{background:var(--accent-color-hover, #0056b3)}.header{padding:1.125rem 1.25rem 0;text-align:center}.header__top{display:flex;justify-content:space-between;align-items:center;gap:.5rem}.header__title-wrapper{flex:1;min-width:0;text-align:center;padding-left:2.5rem}[dir=rtl] .header__title-wrapper{padding-left:0;padding-right:2.5rem}.header__settings-btn{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;flex-shrink:0;padding:0;background:transparent;border:1px solid transparent;color:var(--text-secondary, #64748b);cursor:pointer;border-radius:.625rem;transition:background .15s ease,border-color .15s ease,color .15s ease}.header__settings-btn svg{width:1.1875rem;height:1.1875rem}.header__settings-btn:hover{background:var(--surface-bg-hover);color:var(--text-primary, #111827)}.header__settings-btn:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.header__settings-btn:active{background:var(--surface-tertiary)}.header__title{margin:0;font-size:1.0625rem;font-weight:600;letter-spacing:-.015em;line-height:1.3;color:var(--text-primary, #111827);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.header__status{margin:.125rem 0 0;font-size:.8125rem;font-weight:500;line-height:1.3;color:var(--text-secondary, #64748b)}.header__status--error{color:var(--error-color, #ef4444)}.header__progress{margin:.625rem auto 0;max-width:13.5rem}.header__progress-bar{width:100%;height:.25rem;background-color:var(--surface-tertiary, #e8e8e8);border-radius:.25rem;overflow:hidden}.header__progress-fill{height:100%;background-color:var(--accent-color, #03a9f4);transition:width .25s ease}.header__progress-text{margin:.25rem 0 0;font-size:.75rem;color:var(--text-tertiary, #94a3b8);font-variant-numeric:tabular-nums}.header__stats{display:flex;justify-content:center;align-items:center;gap:1rem;padding:.5rem .75rem;margin-top:.75rem;border-radius:.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);font-size:.875rem;color:var(--text-primary, #111827)}.header__stat{display:flex;align-items:center;gap:.3125rem;white-space:nowrap}.header__stat-icon{display:flex;align-items:center;color:var(--accent-color)}.header__stat-icon svg{width:1.125rem;height:1.125rem}.header__stat-icon--cleaning-time,.header__stat-icon--area{display:flex}.header__stat-value{display:flex;font-weight:600;font-variant-numeric:tabular-nums;unicode-bidi:plaintext}.header__stat-value--cleaning-time{unicode-bidi:unset}.map-selector{display:flex;justify-content:center;padding:0 1.25rem}.map-selector__bar{display:inline-flex;align-items:center;gap:.375rem;max-width:100%}.map-selector__picker{min-width:0}.map-selector__button{display:inline-flex;align-items:center;gap:.4375rem;min-height:2.75rem;padding:.4375rem .875rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;color:var(--text-primary);font-size:.875rem;font-weight:500;white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease}.map-selector__button:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.map-selector__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-selector__button--open{background:var(--surface-bg-hover);border-color:var(--accent-color)}.map-selector__button--static{cursor:default;opacity:1}.map-selector__button--disabled{opacity:.55;cursor:not-allowed}.map-selector__sync-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;padding:0;flex-shrink:0;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,border-color .15s ease,color .15s ease}.map-selector__sync-btn:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color));color:var(--accent-color)}.map-selector__sync-btn:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-selector__sync-btn--syncing,.map-selector__sync-btn:disabled{color:var(--accent-color);cursor:default}.map-selector__icon{display:flex;align-items:center;color:var(--accent-color);flex-shrink:0}.map-selector__spinner{animation:map-selector-spin .85s linear infinite}.map-selector__label{max-width:11.5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector__chevron{color:var(--text-secondary);flex-shrink:0;transition:transform .15s ease}.map-selector__chevron--open{transform:rotate(180deg)}.modal.map-selector-modal{top:auto;max-height:86%;height:auto;display:flex;flex-direction:column;padding:0 1rem max(1rem,env(safe-area-inset-bottom));animation:map-selector-sheet-in .2s cubic-bezier(.16,1,.3,1)}.modal.map-selector-modal .modal__handle{flex-shrink:0;margin:.625rem auto .75rem}.modal.map-selector-modal .modal__content{height:auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.map-selector-modal__body{display:flex;flex-direction:column;min-height:0;max-height:100%;gap:.75rem}.map-selector-modal__header{display:flex;align-items:center;gap:.5rem;flex-shrink:0;padding-bottom:.5rem;border-bottom:1px solid var(--border-color)}.map-selector-modal__title-wrap{flex:1;min-width:0}.map-selector-modal__title{margin:0;font-size:1rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__subtitle{margin:.125rem 0 0;font-size:.75rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__icon-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;flex-shrink:0;padding:0;border:none;border-radius:.625rem;background:transparent;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease}.map-selector-modal__icon-btn:hover{background:var(--surface-bg-hover);color:var(--text-primary)}.map-selector-modal__icon-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__list{display:flex;flex-direction:column;gap:.5rem;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:.125rem 0 .25rem;max-height:24rem}.map-selector-modal__item{display:flex;align-items:center;gap:.75rem;min-height:4.75rem;padding:.5rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);transition:background .15s ease,border-color .15s ease}.map-selector-modal__item:hover{background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 40%,var(--border-color))}.map-selector-modal__item--selected{background:var(--accent-bg-secondary);border-color:var(--accent-color)}.map-selector-modal__item--expired{opacity:.74}.map-selector-modal__thumb-btn{position:relative;display:flex;align-items:center;justify-content:center;width:5.25rem;height:3.75rem;flex-shrink:0;padding:.25rem;border:1px solid color-mix(in srgb,var(--border-color) 80%,transparent);border-radius:.5rem;background:#12161e;overflow:hidden;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:border-color .15s ease,transform .15s ease}.map-selector-modal__thumb-btn:hover{border-color:var(--accent-color)}.map-selector-modal__thumb-btn:active{transform:scale(.97)}.map-selector-modal__thumb-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__thumb-img{width:100%;height:100%;object-fit:contain;display:block}.map-selector-modal__thumb-fallback{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.375rem;width:100%;height:100%;color:#94a3b8;font-size:.75rem;text-align:center;padding:.25rem}.map-selector-modal__thumb-fallback--expired{color:#94a3b8}.map-selector-modal__thumb-fallback--large{min-height:11rem;font-size:.8125rem}.map-selector-modal__select-btn{flex:1;min-width:0;min-height:3.25rem;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:.25rem;padding:.25rem 0;border:none;background:transparent;color:inherit;text-align:start;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.map-selector-modal__select-btn:focus-visible{outline:none;border-radius:.375rem;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__item-name{width:100%;font-size:.9375rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__item-meta{width:100%;font-size:.75rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.map-selector-modal__item-actions{display:flex;align-items:center;gap:.25rem;flex-shrink:0}.map-selector-modal__item-check{color:var(--accent-color);flex-shrink:0}.map-selector-modal__inspect-btn{display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;padding:0;border:none;border-radius:.5rem;background:transparent;color:var(--text-secondary);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease}.map-selector-modal__inspect-btn:hover{background:var(--surface-bg-hover);color:var(--accent-color)}.map-selector-modal__inspect-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__inspect{display:flex;flex-direction:column;gap:.75rem;min-height:0;overflow-y:auto;overscroll-behavior:contain}.map-selector-modal__stage{display:flex;align-items:center;justify-content:center;width:100%;min-height:11.5rem;max-height:20rem;padding:.75rem;border:1px solid var(--border-color);border-radius:.75rem;background:#12161e;overflow:hidden;box-sizing:border-box}.map-selector-modal__stage-img{max-width:100%;max-height:18rem;width:auto;height:auto;object-fit:contain;display:block}.map-selector-modal__rooms-line{font-size:.8125rem;line-height:1.45;color:var(--text-secondary);text-align:center;padding:0 .25rem}.map-selector-modal__primary-cta{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;width:100%;min-height:3rem;padding:.625rem 1.25rem;border:none;border-radius:.75rem;background:var(--accent-color);color:var(--text-primary-invert);font-size:.9375rem;font-weight:600;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .15s ease,transform .12s ease,opacity .15s ease}.map-selector-modal__primary-cta:hover:not(:disabled){background:var(--accent-color-hover)}.map-selector-modal__primary-cta:active:not(:disabled){transform:scale(.985)}.map-selector-modal__primary-cta:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.map-selector-modal__primary-cta--active,.map-selector-modal__primary-cta:disabled{background:var(--surface-secondary);color:var(--text-secondary);border:1px solid var(--border-color);cursor:default}@container dreame-card (min-width: 40rem){.modal.map-selector-modal{left:50%;right:auto;transform:translate(-50%);width:min(38rem,100% - 2rem);bottom:1rem;border:1px solid var(--border-color);border-radius:1rem;box-shadow:0 12px 32px var(--card-shadow-hover)}.map-selector-modal__list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.625rem}}@media(prefers-reduced-motion:reduce){.modal.map-selector-modal{animation:none}}@keyframes map-selector-sheet-in{0%{opacity:0;transform:translateY(1rem)}to{opacity:1;transform:translateY(0)}}@keyframes map-selector-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.mode-tabs{display:flex;gap:.25rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.25rem;margin-bottom:.75rem}.mode-tabs--disabled{opacity:.5;pointer-events:none}.mode-tabs__button{flex:1;display:flex;align-items:center;justify-content:center;min-height:2.375rem;border:1px solid transparent;border-radius:.5625rem;padding:.5rem .625rem;font-weight:500;font-size:.875rem;white-space:nowrap;cursor:pointer;transition:background-color .15s ease,color .15s ease,border-color .15s ease,box-shadow .15s ease;background-color:transparent;color:var(--text-secondary)}.mode-tabs__button-icon svg{scale:.5;color:var(--text-secondary)}.mode-tabs__button--active{background-color:var(--surface-bg);border-color:var(--border-color);color:var(--text-primary);font-weight:600;box-shadow:0 1px 3px var(--card-shadow)}.mode-tabs__button:hover:not(.mode-tabs__button--active):not(:disabled){background-color:var(--surface-bg-hover);color:var(--text-primary)}.mode-tabs__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.mode-tabs__button:disabled{cursor:not-allowed}.mode-tabs__area-select{position:relative;flex:1}.mode-tabs__area-select .mode-tabs__button{width:100%;gap:.25rem}.mode-tabs__chevron{width:.9375rem;height:.9375rem;transition:transform .15s ease}.mode-tabs__chevron--open{transform:rotate(180deg)}.mode-tabs__menu{position:absolute;inset-block-end:calc(100% + .375rem);inset-inline-end:0;z-index:20;min-width:9rem;padding:.25rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-bg);box-shadow:0 8px 24px var(--card-shadow-hover)}.mode-tabs__menu-item{width:100%;padding:.5625rem .75rem;border:0;border-radius:.5rem;background:transparent;color:var(--text-primary);font:inherit;font-size:.875rem;text-align:start;white-space:nowrap;cursor:pointer;transition:background .14s ease}.mode-tabs__menu-item:hover{background:var(--surface-bg-hover)}.mode-tabs__menu-item--active{background:var(--accent-bg-secondary);color:var(--accent-color);font-weight:600}.action-buttons{display:flex;gap:.625rem;margin-top:.75rem}.action-buttons__clean,.action-buttons__dock,.action-buttons__pause,.action-buttons__resume,.action-buttons__stop{flex:1;min-height:2.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.625rem .875rem;font-size:.9375rem;font-weight:600;white-space:nowrap;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.4375rem;transition:background .15s ease,border-color .15s ease,transform .15s ease,box-shadow .15s ease;color:var(--text-primary)}.action-buttons__clean:hover:not(:disabled),.action-buttons__dock:hover:not(:disabled),.action-buttons__pause:hover:not(:disabled),.action-buttons__resume:hover:not(:disabled),.action-buttons__stop:hover:not(:disabled){transform:translateY(-1px)}.action-buttons__clean:active:not(:disabled),.action-buttons__dock:active:not(:disabled),.action-buttons__pause:active:not(:disabled),.action-buttons__resume:active:not(:disabled),.action-buttons__stop:active:not(:disabled){transform:translateY(0)}.action-buttons__clean:focus-visible,.action-buttons__dock:focus-visible,.action-buttons__pause:focus-visible,.action-buttons__resume:focus-visible,.action-buttons__stop:focus-visible{outline:none;box-shadow:0 0 0 2px var(--focus-ring)}.action-buttons__clean:disabled,.action-buttons__dock:disabled,.action-buttons__pause:disabled,.action-buttons__resume:disabled,.action-buttons__stop:disabled{opacity:.5;cursor:not-allowed}.action-buttons__clean--selected,.action-buttons__dock--selected,.action-buttons__pause--selected,.action-buttons__resume--selected,.action-buttons__stop--selected{border-color:var(--toggle-active-border);box-shadow:0 4px 12px var(--accent-color-shadow-color)}.action-buttons__clean{color:var(--text-primary-invert);background:var(--accent-color);border-color:var(--accent-color)}.action-buttons__clean:hover:not(:disabled){background:var(--accent-color-hover);border-color:var(--accent-color-hover)}.action-buttons__pause{background:var(--accent-bg-secondary);color:var(--accent-color);border-color:color-mix(in srgb,var(--accent-color) 40%,transparent)}.action-buttons__pause:hover:not(:disabled){background:var(--accent-bg)}.action-buttons__resume{background:color-mix(in srgb,var(--success-color, #22c55e) 12%,transparent);color:var(--success-color, #22c55e);border-color:color-mix(in srgb,var(--success-color, #22c55e) 40%,transparent)}.action-buttons__resume:hover:not(:disabled){background:color-mix(in srgb,var(--success-color, #22c55e) 20%,transparent)}.action-buttons__stop{background:color-mix(in srgb,var(--error-color, #ef4444) 10%,transparent);color:var(--error-color, #ef4444);border-color:color-mix(in srgb,var(--error-color, #ef4444) 38%,transparent)}.action-buttons__stop:hover:not(:disabled){background:color-mix(in srgb,var(--error-color, #ef4444) 18%,transparent)}.action-buttons__dock{background:var(--surface-secondary);color:var(--text-primary);border-color:var(--border-color)}.action-buttons__dock:hover:not(:disabled){background:var(--surface-bg-hover)}.cleaning-mode-button-wrapper{margin:.25rem 1.25rem 0;width:calc(100% - 2.5rem);display:flex;align-items:center;gap:.5rem}.cleaning-mode-button-wrapper__repeats,.cleaning-mode-button-wrapper__shortcuts{background:var(--surface-secondary);color:var(--accent-color);border:1px solid var(--border-color);border-radius:.75rem;width:2.75rem;height:2.75rem;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.875rem;font-weight:600;font-variant-numeric:tabular-nums;flex-shrink:0;transition:background .15s ease,border-color .15s ease,transform .15s ease}.cleaning-mode-button-wrapper__repeats:hover:not(:disabled),.cleaning-mode-button-wrapper__shortcuts:hover:not(:disabled){background:var(--accent-bg-secondary);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.cleaning-mode-button-wrapper__repeats:focus-visible,.cleaning-mode-button-wrapper__shortcuts:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.cleaning-mode-button-wrapper__repeats:active:not(:disabled),.cleaning-mode-button-wrapper__shortcuts:active:not(:disabled){transform:scale(.96)}.cleaning-mode-button-wrapper__repeats:disabled,.cleaning-mode-button-wrapper__shortcuts:disabled{opacity:.5;cursor:not-allowed}.cleaning-mode-button-wrapper__shortcuts{font-size:1rem}.cleaning-mode-button-wrapper__shortcuts svg{scale:.8}.cleaning-mode-button{flex:1;min-width:0;min-height:2.75rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.5rem .875rem .5rem .5rem;color:var(--text-primary);font-weight:500;font-size:.875rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:.5rem;transition:background .15s ease,border-color .15s ease,transform .15s ease}.cleaning-mode-button:hover:not(:disabled){background:var(--surface-bg-hover);border-color:color-mix(in srgb,var(--accent-color) 40%,var(--border-color))}.cleaning-mode-button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.cleaning-mode-button:active:not(:disabled){transform:scale(.99)}.cleaning-mode-button--disabled,.cleaning-mode-button:disabled{opacity:.5;cursor:not-allowed;pointer-events:none}.cleaning-mode-button__content{display:flex;align-items:center;min-width:0}.cleaning-mode-button__icon{scale:.7;display:flex;flex-shrink:0}.cleaning-mode-button__text{font-weight:500;font-size:.8125rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cleaning-mode-button__arrow{font-size:1.125rem;color:var(--text-tertiary);flex-shrink:0}.vacuum-position-marker{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:10}.vacuum-position-marker__bg{fill:var(--vacuum-marker-bg, rgba(255, 255, 255, .9));stroke:var(--vacuum-marker-stroke, #4caf50);stroke-width:2;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}.vacuum-position-marker__icon{fill:var(--vacuum-marker-color, #4caf50)}.vacuum-position-marker--cleaning .vacuum-position-marker__bg{animation:vacuum-pulse 1.5s ease-in-out infinite}.charger-marker{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5}.charger-marker__bg{fill:var(--charger-marker-bg, rgba(255, 255, 255, .9));stroke:var(--charger-marker-stroke, #ffc107);stroke-width:2;filter:drop-shadow(0 1px 3px rgba(0,0,0,.25))}.charger-marker__icon{fill:var(--charger-marker-color, #ffc107)}@keyframes vacuum-pulse{0%{opacity:1}50%{opacity:.7}to{opacity:1}}.vacuum-map{position:relative;margin:0 1.25rem;border-radius:.875rem;overflow:hidden;background:var(--surface-secondary);border:1px solid var(--border-color);min-height:18.75rem;display:flex;align-items:center;justify-content:center;--map-max-height-fallback: none}.vacuum-map--locked .react-transform-wrapper{touch-action:pan-y}.vacuum-map__content{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.vacuum-map__image{display:block;width:100%;height:auto;max-height:var(--map-max-height, var(--map-max-height-fallback, none));object-fit:contain;border-radius:.875rem;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;transition:opacity .18s ease}.vacuum-map__image--switching{opacity:.45}.vacuum-map__placeholder{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:2rem 1.25rem;color:var(--text-secondary);text-align:center;font-size:.875rem}.vacuum-map__placeholder-icon{color:var(--text-tertiary)}.vacuum-map__placeholder-title{margin:0;font-weight:500;color:var(--text-primary)}.vacuum-map__placeholder small{font-size:.75rem;color:var(--text-tertiary)}.vacuum-map__switching{position:absolute;inset-inline-start:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:.5rem;padding:.5rem .875rem;border-radius:.625rem;background:color-mix(in srgb,var(--surface-bg) 92%,transparent);border:1px solid var(--border-color);box-shadow:0 4px 16px var(--card-shadow-hover);color:var(--text-primary);font-size:.8125rem;font-weight:500;white-space:nowrap;pointer-events:none;z-index:12}.vacuum-map__switching-spinner{color:var(--accent-color);animation:vacuum-map-spin .85s linear infinite}.vacuum-map__overlay{position:absolute;inset-inline:.75rem;bottom:.75rem;background:color-mix(in srgb,var(--surface-bg) 88%,transparent);border:1px solid var(--border-color);border-radius:.625rem;padding:.375rem .75rem;width:fit-content;max-width:calc(100% - 1.5rem);margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:500;color:var(--text-secondary);text-align:center;pointer-events:none;z-index:4}.vacuum-map__zone-bar{position:absolute;inset-inline:.75rem;bottom:.75rem;background:color-mix(in srgb,var(--surface-bg) 92%,transparent);border:1px solid var(--border-color);border-radius:.625rem;padding:.375rem .625rem;width:fit-content;max-width:calc(100% - 1.5rem);margin:0 auto;display:flex;align-items:center;justify-content:center;gap:.625rem;box-shadow:0 2px 10px var(--card-shadow);z-index:12}.vacuum-map__zone-bar-hint{font-size:.75rem;font-weight:500;color:var(--text-secondary);text-align:center;line-height:1.3}.vacuum-map__zone-bar-clear{display:inline-flex;align-items:center;gap:.25rem;padding:.25rem .5rem;border-radius:.375rem;border:1px solid color-mix(in srgb,var(--error-color, #ef4444) 35%,transparent);background:color-mix(in srgb,var(--error-color, #ef4444) 10%,transparent);color:var(--error-color, #ef4444);font-size:.75rem;font-weight:600;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease}.vacuum-map__zone-bar-clear:hover{background:color-mix(in srgb,var(--error-color, #ef4444) 18%,transparent);border-color:color-mix(in srgb,var(--error-color, #ef4444) 55%,transparent)}.vacuum-map__zone-bar-clear:focus-visible{outline:2px solid var(--error-color, #ef4444);outline-offset:2px}.vacuum-map__cycles{position:absolute;right:1rem}[dir=rtl] .vacuum-map__cycles{right:auto;left:1rem}.vacuum-map__cycles{bottom:1rem;width:2.5rem;height:2.5rem;border-radius:.375rem}.vacuum-map__zone{position:absolute;border:2px solid var(--accent-color);background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--accent-color) 20%,transparent),color-mix(in srgb,var(--accent-color) 20%,transparent) .5rem,color-mix(in srgb,var(--accent-color) 6%,transparent) .5rem 1rem);pointer-events:auto;border-radius:.5rem;box-shadow:0 2px 10px var(--accent-shadow);touch-action:none;-webkit-user-select:none;user-select:none;box-sizing:border-box}.vacuum-map__zone--movable{cursor:grab}.vacuum-map__zone--active{cursor:grabbing;border-width:2.5px;box-shadow:0 4px 16px var(--accent-shadow);z-index:6}.vacuum-map__zone--draft{border-style:dashed;pointer-events:none;opacity:.9}.vacuum-map__zone--nogo{border-color:var(--error-color, #ef4444);background:repeating-linear-gradient(45deg,#ef444438,#ef444438 .5rem,#ef44440f .5rem 1rem);box-shadow:0 2px 10px #ef44444d}.vacuum-map__zone--nogo .vacuum-map__zone-handle,.vacuum-map__zone--nogo .vacuum-map__zone-corner{background:var(--error-color, #ef4444)}.vacuum-map__zone--nogo .vacuum-map__zone-badge{background:color-mix(in srgb,var(--error-color, #ef4444) 88%,#000)}.vacuum-map__zone--nomop{border-color:var(--warning-color, #f59e0b);background:repeating-linear-gradient(45deg,#f59e0b38,#f59e0b38 .5rem,#f59e0b0f .5rem 1rem);box-shadow:0 2px 10px #f59e0b4d}.vacuum-map__zone--nomop .vacuum-map__zone-handle,.vacuum-map__zone--nomop .vacuum-map__zone-corner{background:var(--warning-color, #f59e0b)}.vacuum-map__zone--nomop .vacuum-map__zone-badge{background:color-mix(in srgb,var(--warning-color, #f59e0b) 88%,#000)}.vacuum-map__zone-badge{position:absolute;top:.375rem;left:.375rem}[dir=rtl] .vacuum-map__zone-badge{left:auto;right:.375rem}.vacuum-map__zone-badge{transform-origin:top left;display:inline-flex;align-items:center;gap:.3125rem;padding:.125rem .4375rem;border-radius:.3125rem;background:color-mix(in srgb,var(--accent-color) 90%,#000);color:var(--text-primary-invert);font-size:.6875rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.25;white-space:nowrap;pointer-events:none;box-shadow:0 1px 4px #00000040}.vacuum-map__zone-badge-index{font-weight:700}.vacuum-map__zone-badge-size{opacity:.92;font-weight:500}.vacuum-map__picture-frame{position:absolute;pointer-events:none}.vacuum-map__zone-container{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:auto;touch-action:none}.vacuum-map__zone-container--drawable{cursor:crosshair}.vacuum-map__zone-handle{position:absolute;background:var(--accent-color);border:2px solid var(--text-primary-invert);border-radius:.25rem;pointer-events:auto;box-shadow:0 1px 4px var(--handle-shadow);transition:background .15s ease;z-index:10;touch-action:none}.vacuum-map__zone-handle:before{content:"";position:absolute;inset:-.625rem}.vacuum-map__zone-handle:hover,.vacuum-map__zone-handle:active{background:var(--accent-color-hover)}.vacuum-map__zone-handle--top,.vacuum-map__zone-handle--bottom{width:2rem;height:.4375rem;left:50%;cursor:ns-resize}.vacuum-map__zone-handle--top{top:-.25rem}.vacuum-map__zone-handle--bottom{bottom:-.25rem}.vacuum-map__zone-handle--left,.vacuum-map__zone-handle--right{width:.4375rem;height:2rem;top:50%;cursor:ew-resize}.vacuum-map__zone-handle--left{left:-.25rem}[dir=rtl] .vacuum-map__zone-handle--left{left:auto;right:-.25rem}.vacuum-map__zone-handle--right{right:-.25rem}[dir=rtl] .vacuum-map__zone-handle--right{right:auto;left:-.25rem}.vacuum-map__zone-corner{position:absolute;width:.75rem;height:.75rem;border-radius:50%;background:var(--accent-color);border:2px solid var(--text-primary-invert);box-shadow:0 1px 4px var(--handle-shadow);pointer-events:auto;touch-action:none;z-index:11;transition:background .15s ease}.vacuum-map__zone-corner:before{content:"";position:absolute;inset:-.625rem}.vacuum-map__zone-corner:hover,.vacuum-map__zone-corner:active{background:var(--accent-color-hover)}.vacuum-map__zone-corner--nw{top:-.4375rem;left:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--nw{left:auto;right:-.4375rem}.vacuum-map__zone-corner--nw{cursor:nwse-resize}.vacuum-map__zone-corner--sw{bottom:-.4375rem;left:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--sw{left:auto;right:-.4375rem}.vacuum-map__zone-corner--sw{cursor:nesw-resize}.vacuum-map__zone-corner--se{bottom:-.4375rem;right:-.4375rem}[dir=rtl] .vacuum-map__zone-corner--se{right:auto;left:-.4375rem}.vacuum-map__zone-corner--se{cursor:nwse-resize}.vacuum-map__zone-clear{position:absolute;top:-.75rem;right:-.75rem}[dir=rtl] .vacuum-map__zone-clear{right:auto;left:-.75rem}.vacuum-map__zone-clear{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--error-color, #ef4444);color:var(--text-primary-invert);border:2px solid var(--text-primary-invert);cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px var(--error-shadow);transition:background .15s ease;line-height:1;padding:0;z-index:12}.vacuum-map__zone-clear:before{content:"";position:absolute;inset:-.5rem}.vacuum-map__zone-clear:hover,.vacuum-map__zone-clear:active{background:var(--error-color-hover)}.vacuum-map__zone-clear:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.vacuum-map__room-segments{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}.vacuum-map__room-segments path{pointer-events:auto}.vacuum-map__room-segment{cursor:pointer;transition:fill .15s ease,stroke .15s ease}.vacuum-map__room-segment:hover:not(.vacuum-map__room-segment--selected){fill:#ffffff2e;stroke:#ffffffe6;stroke-width:3}.vacuum-map__room-segment--selected{fill:var(--accent-bg);stroke:var(--accent-color);stroke-width:3}.vacuum-map__room-segment--selected:hover{fill:var(--accent-bg-hover)}.vacuum-map__rooms{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}.vacuum-map__room{position:absolute;transform:translate(-50%,-50%);width:2rem;height:2rem;border-radius:50%;background:var(--surface-bg);border:2px solid var(--border-color);display:flex;align-items:center;justify-content:center;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--text-primary);cursor:pointer;pointer-events:auto;transition:transform .15s ease,background .15s ease,border-color .15s ease;box-shadow:0 2px 6px var(--card-shadow);z-index:2}.vacuum-map__room:hover{transform:translate(-50%,-50%) scale(1.08);border-color:var(--accent-color)}.vacuum-map__room--selected{background:var(--accent-color);color:var(--text-primary-invert);border-color:var(--accent-color);box-shadow:0 2px 8px var(--accent-shadow)}.vacuum-map__room--selected:hover{transform:translate(-50%,-50%) scale(1.08)}.vacuum-map__saved-zones-layer{position:absolute;inset:0;pointer-events:none;z-index:9}.vacuum-map__saved-zone{position:absolute;border-radius:.375rem;pointer-events:none;display:flex;align-items:flex-start;justify-content:space-between;padding:.25rem;box-sizing:border-box}.vacuum-map__saved-zone--nogo{border:2px dashed var(--error-color, #ef4444);background:repeating-linear-gradient(45deg,#ef44442e,#ef44442e .5rem,#ef44440a .5rem 1rem)}.vacuum-map__saved-zone--nomop{border:2px dashed var(--warning-color, #f59e0b);background:repeating-linear-gradient(45deg,#f59e0b2e,#f59e0b2e .5rem,#f59e0b0a .5rem 1rem)}.vacuum-map__saved-zone--wall{height:0;padding:0;border:0;border-top:3px dashed #3b82f6;border-radius:0;background:none;transform-origin:0 50%;justify-content:center}.vacuum-map__saved-zone--wall .vacuum-map__saved-zone-badge{position:absolute;left:50%;bottom:.25rem;pointer-events:none}.vacuum-map__saved-zone--wall .vacuum-map__saved-zone-delete{position:absolute;left:50%;top:0}.vacuum-map__saved-zone-badge{font-size:.6875rem;font-weight:700;padding:.125rem .375rem;border-radius:.25rem;background:#0f172ac7;color:#fff;-webkit-user-select:none;user-select:none;line-height:1.25;white-space:nowrap}.vacuum-map__saved-zone-delete{position:relative;width:1.375rem;height:1.375rem;border-radius:50%;background:var(--error-color, #ef4444);color:#fff;border:1.5px solid #fff;cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;line-height:1;padding:0;transition:background .15s ease,opacity .15s ease;box-shadow:0 1px 4px #00000059}.vacuum-map__saved-zone-delete:before{content:"";position:absolute;inset:-.5rem}.vacuum-map__saved-zone-delete:hover{background:var(--error-color-hover, #dc2626)}.vacuum-map__saved-zone-delete:disabled{opacity:.5;cursor:wait}.vacuum-map__saved-zone-delete:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}@keyframes vacuum-map-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.room-list-view{position:absolute;inset:0;background:var(--surface-bg);border-radius:.75rem;display:flex;flex-direction:column;overflow:hidden}.room-list-view__header{padding:.75rem 3.5rem .75rem 1rem}[dir=rtl] .room-list-view__header{padding-right:0;padding-left:3.5rem}.room-list-view__header{padding-left:1rem}[dir=rtl] .room-list-view__header{padding-left:0;padding-right:1rem}.room-list-view__header{font-size:.8125rem;font-weight:500;color:var(--text-secondary);background:var(--surface-secondary);border-bottom:1px solid var(--border-color);flex-shrink:0}.room-list-view__list{flex:1;overflow-y:auto;padding:.5rem;display:flex;flex-direction:column;gap:.375rem}.room-list-view__list::-webkit-scrollbar{width:.25rem}.room-list-view__list::-webkit-scrollbar-track{background:transparent}.room-list-view__list::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:.125rem}.room-list-view__empty{flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-tertiary);font-size:.875rem}.room-list-view__item{display:flex;align-items:center;gap:.75rem;min-height:2.75rem;padding:.625rem .875rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.625rem;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .12s ease;width:100%;text-align:left}[dir=rtl] .room-list-view__item{text-align:right}.room-list-view__item:hover{background:var(--surface-tertiary);border-color:var(--text-tertiary)}.room-list-view__item:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.room-list-view__item:active{transform:scale(.99)}.room-list-view__item--selected,.room-list-view__item--selected:hover{background:var(--accent-bg-transparent);border-color:var(--accent-color)}.room-list-view__item-name{flex:1;font-size:.875rem;font-weight:500;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.room-list-view__item-check{width:1.375rem;height:1.375rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--accent-color)}.map-controls{position:absolute;top:.625rem;right:.625rem}[dir=rtl] .map-controls{right:auto;left:.625rem}.map-controls{display:flex;flex-direction:column;gap:.3125rem;z-index:3}.map-controls__button{width:2.375rem;height:2.375rem;border-radius:.625rem;background:color-mix(in srgb,var(--surface-bg, #fff) 94%,transparent);border:1px solid var(--border-color);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text-primary);box-shadow:0 2px 8px var(--card-shadow);transition:background .15s ease,border-color .15s ease,color .15s ease,transform .15s ease}.map-controls__button:hover{background:var(--surface-secondary);border-color:color-mix(in srgb,var(--accent-color) 45%,var(--border-color))}.map-controls__button:focus-visible{outline:none;border-color:var(--accent-color);box-shadow:0 0 0 2px var(--focus-ring)}.map-controls__button:active{transform:scale(.95)}.map-controls__button svg{transition:transform .15s ease}.map-controls__button--lock{margin-top:.1875rem}.map-controls__button--locked{background:var(--accent-color);border-color:var(--accent-color);color:var(--text-primary-invert)}.map-controls__button--locked:hover{background:var(--accent-color-hover);border-color:var(--accent-color-hover)}.room-labels{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}.room-labels__bg{fill:var(--room-label-bg, rgba(15, 23, 42, .78))}.room-labels__text{fill:var(--room-label-color, #ffffff);font-weight:600;font-family:inherit}.cleaning-mode-modal{height:100%}.cleaning-mode-modal__header{margin-bottom:1.25rem}.cleaning-mode-modal__content-wrapper{height:calc(100% - 4rem);overflow-y:auto;width:100%;overflow-x:hidden}.cleaning-mode-modal__content-wrapper::-webkit-scrollbar{display:none}.cleaning-mode-modal__section{margin-bottom:1.375rem}.cleaning-mode-modal__section-title{font-size:.9375rem;color:var(--text-primary);font-weight:600;margin:0 0 .75rem}.cleaning-mode-modal__section-header{display:flex;align-items:center;gap:.375rem;margin-bottom:.75rem}.cleaning-mode-modal__help-icon{display:inline-flex;align-items:center;justify-content:center;width:1rem;height:1rem;border-radius:50%;border:1px solid var(--text-tertiary);font-size:.6875rem;color:var(--text-tertiary);font-weight:600}.cleaning-mode-modal__room-map{background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:1rem;display:flex;align-items:center;justify-content:center;min-height:7.5rem}.cleaning-mode-modal__placeholder{font-size:.8125rem;color:var(--text-tertiary)}.cleaning-mode-modal__mode-grid{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}.cleaning-mode-modal__mode-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__mode-card{position:relative;border:1px solid var(--border-color);border-radius:.75rem;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;background:var(--surface-secondary);padding:1.25rem .875rem;transition:border-color .16s ease,background-color .16s ease,box-shadow .16s ease}.cleaning-mode-modal__mode-card:hover:not(.cleaning-mode-modal__mode-card--disabled){border-color:var(--text-tertiary);background:var(--surface-tertiary)}.cleaning-mode-modal__mode-card:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.cleaning-mode-modal__mode-card--selected{border:2px solid var(--accent-color);background:var(--accent-bg-transparent);box-shadow:0 0 0 2px var(--accent-color-shadow-color)}.cleaning-mode-modal__mode-card--selected:hover:not(.cleaning-mode-modal__mode-card--disabled){border-color:var(--accent-color);background:var(--accent-bg-transparent)}.cleaning-mode-modal__mode-card--disabled{cursor:not-allowed;opacity:.5}.cleaning-mode-modal__mode-icon{border-radius:50%;margin-bottom:.625rem;display:flex;align-items:center;justify-content:center;font-size:1.625rem}[dir=rtl] .cleaning-mode-modal__mode-icon--mop-after>:nth-child(2),[dir=rtl] .cleaning-mode-modal__mode-icon--vac-mop>:nth-child(2){rotate:180deg}.cleaning-mode-modal__mode-label{font-size:.875rem;font-weight:500;color:var(--text-primary)}.cleaning-mode-modal__mode-checkmark{position:absolute;top:.625rem;right:.625rem}[dir=rtl] .cleaning-mode-modal__mode-checkmark{right:auto;left:.625rem}.cleaning-mode-modal__mode-checkmark{width:1.375rem;height:1.375rem;border-radius:50%;background:var(--accent-color);display:flex;align-items:center;justify-content:center;box-shadow:0 .125rem .25rem var(--handle-shadow);color:var(--text-primary-invert);font-size:.8125rem}.cleaning-mode-modal__horizontal-scroll{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:1.5rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar{height:.25rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-track{background:var(--surface-secondary);border-radius:.125rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:.125rem}.cleaning-mode-modal__horizontal-scroll::-webkit-scrollbar-thumb:hover{background:var(--border-color)}.cleaning-mode-modal__mode-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__mode-option-label{font-size:.75rem;color:var(--text-secondary);text-align:center;line-height:1.2}.cleaning-mode-modal__power-grid{display:flex;justify-content:flex-start;gap:1.5rem;overflow-x:auto;padding:.5rem 0}.cleaning-mode-modal__power-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__power-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__power-label{font-size:.8125rem;color:var(--text-primary);text-align:center}.cleaning-mode-modal__max-plus{background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;padding:.875rem 1rem}.cleaning-mode-modal__max-plus-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:.375rem}.cleaning-mode-modal__max-plus-title{font-size:.9375rem;color:var(--text-primary);font-weight:500}.cleaning-mode-modal__max-plus-description{font-size:.8125rem;color:var(--text-tertiary);margin:0;line-height:1.4}.cleaning-mode-modal__slider-container{position:relative;padding:0 .5rem;margin-bottom:.75rem}.cleaning-mode-modal__slider-container--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__slider-wrapper{position:relative;padding-top:2rem}.cleaning-mode-modal__slider{width:100%;height:.375rem;border-radius:.1875rem;outline:none;-webkit-appearance:none;appearance:none;cursor:pointer}.cleaning-mode-modal__slider:focus-visible{outline:2px solid var(--accent-color);outline-offset:4px}.cleaning-mode-modal__slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent-color);cursor:pointer;box-shadow:0 .125rem .25rem var(--handle-shadow)}.cleaning-mode-modal__slider::-moz-range-thumb{width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent-color);cursor:pointer;border:none;box-shadow:0 .125rem .25rem var(--handle-shadow)}.cleaning-mode-modal__slider-tooltip{position:absolute;top:-.5rem;transform:translate(-50%);background:var(--accent-color);color:var(--text-primary-invert);padding:.25rem .5rem;border-radius:.375rem;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;box-shadow:0 .125rem .375rem var(--handle-shadow)}[dir=rtl] .cleaning-mode-modal__slider-tooltip{transform:translate(50%)}.cleaning-mode-modal__slider-tooltip:after{content:"";position:absolute;top:100%;left:50%;transform:translate(-50%);width:0;height:0;border-left:.3125rem solid transparent;border-right:.3125rem solid transparent;border-top:.3125rem solid var(--accent-color)}.cleaning-mode-modal__slider-value{position:absolute;top:-2rem;transform:translate(-50%);background:var(--accent-color);border-radius:50%;width:2.25rem;height:2.25rem;display:flex;align-items:center;justify-content:center;font-size:.8125rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--text-primary-invert);box-shadow:0 .125rem .375rem var(--accent-color-shadow-color);pointer-events:none}.cleaning-mode-modal__slider-labels{display:flex;justify-content:space-between;padding:0 .5rem;margin-top:1.25rem}.cleaning-mode-modal__slider-label{font-size:.8125rem}.cleaning-mode-modal__slider-label--inactive{color:var(--text-tertiary)}.cleaning-mode-modal__slider-label--active{color:var(--text-primary);font-weight:500}.cleaning-mode-modal__setting{display:flex;align-items:center;justify-content:space-between;padding:.875rem 1rem;background:var(--surface-secondary);border:1px solid var(--border-color);border-radius:.75rem;margin-bottom:.75rem}.cleaning-mode-modal__setting--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__setting--clickable{cursor:pointer;transition:background-color .16s ease,border-color .16s ease}.cleaning-mode-modal__setting--clickable:hover{background:var(--surface-tertiary)}.cleaning-mode-modal__setting--clickable:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.cleaning-mode-modal__setting--clickable:active{background:var(--surface-tertiary)}.cleaning-mode-modal__setting-label{font-size:.9375rem;color:var(--text-primary)}.cleaning-mode-modal__setting-value{display:flex;align-items:center;gap:.5rem;font-size:.875rem;color:var(--text-secondary)}.cleaning-mode-modal__setting-arrow{font-size:1.125rem;color:var(--text-tertiary)}.cleaning-mode-modal__route-grid{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:1.5rem}.cleaning-mode-modal__route-grid--disabled{opacity:.5;pointer-events:none}.cleaning-mode-modal__route-option{min-width:4.375rem;display:flex;flex-direction:column;align-items:center;gap:.375rem}.cleaning-mode-modal__route-label{font-size:.8125rem;color:var(--text-primary);text-align:center}.customize-mode{display:flex;flex-direction:column;gap:.5rem}.customize-mode__empty{display:flex;align-items:center;justify-content:center;padding:2rem;color:var(--text-secondary);font-size:.875rem}.customize-mode__empty p{margin:0}.customize-mode__room-accordions{display:flex;flex-direction:column;gap:.25rem}.customize-mode__badges{display:flex;gap:.25rem}.customize-mode__badge{display:inline-flex;align-items:center;justify-content:center;min-width:1.25rem;padding:.125rem .25rem;border-radius:.25rem;background:var(--accent-bg);font-size:.8rem;font-weight:600;color:var(--accent-color);text-transform:uppercase}.customize-mode__badge:nth-child(3){text-transform:unset}.customize-mode__room-settings-content{display:flex;flex-direction:column;gap:1rem}.customize-mode__setting-group{display:flex;flex-direction:column;gap:.5rem}.customize-mode__setting-label{font-size:.75rem;font-weight:500;color:var(--text-secondary)}.customize-mode__options{display:flex;justify-content:flex-start;overflow-x:auto;padding-bottom:.5rem;padding-top:.5rem;gap:2rem}.customize-mode__options--pills{gap:1rem}.customize-mode__option{display:flex;flex-direction:column;align-items:center;gap:2rem}.customize-mode__option-label{font-size:.8rem;color:var(--text-secondary);text-align:center}.customize-mode__pill{padding:.375rem .75rem;border:1.5px solid var(--surface-border);border-radius:1.25rem;background:var(--surface-bg);color:var(--text-secondary);font-size:1rem;font-weight:500;cursor:pointer;transition:all .15s ease;min-width:3.5rem}.customize-mode__pill:hover{border-color:var(--accent-color);background:var(--accent-bg-secondary)}.customize-mode__pill--selected{border-color:var(--accent-color);background:var(--accent-color);color:var(--text-primary-invert)}.customize-mode__pill--cycle{font-weight:600}.customize-mode__wetness-slider{display:flex;flex-direction:column;gap:.25rem}.room-selection-display{padding:.625rem .875rem;background:var(--accent-bg-transparent);border:1px solid color-mix(in srgb,var(--accent-color) 28%,transparent);border-radius:.625rem;margin-bottom:.75rem;font-size:.8125rem;line-height:1.4;color:var(--text-primary)}.room-selection-display__label{font-weight:600;margin-right:.375rem}[dir=rtl] .room-selection-display__label{margin-right:0;margin-left:.375rem}.room-selection-display__label{color:var(--accent-color)}.room-selection-display__rooms{color:var(--text-secondary)}.shortcuts-modal{display:flex;flex-direction:column;min-height:0;height:100%}.shortcuts-modal-sheet{top:auto;height:min(80vh,34rem);min-height:22rem}.shortcuts-modal-sheet .modal__content{min-height:0}.shortcuts-modal__header{display:flex;align-items:center;gap:.75rem;margin-bottom:1rem}.shortcuts-modal__title,.shortcuts-modal__count{margin:0}.shortcuts-modal__title{color:var(--text-primary);font-size:1.25rem;font-weight:650}.shortcuts-modal__count{margin-top:.125rem;color:var(--text-tertiary);font-size:.75rem}.shortcuts-modal__back,.shortcuts-modal__menu-toggle{display:grid;place-items:center;padding:0;border:0;background:transparent;color:var(--text-secondary);cursor:pointer}.shortcuts-modal__back:hover:not(:disabled),.shortcuts-modal__menu-toggle:hover:not(:disabled){color:var(--text-primary);background:var(--surface-bg-hover)}.shortcuts-modal__back:disabled,.shortcuts-modal__menu-toggle:disabled{cursor:not-allowed;opacity:.45}.shortcuts-modal__back svg,.shortcuts-modal__menu-toggle svg{width:1.125rem;height:1.125rem}.shortcuts-modal__back{width:2rem;height:2rem;border-radius:50%}[dir=rtl] .shortcuts-modal__back svg{transform:rotate(180deg)}.shortcuts-modal__empty{display:grid;place-items:center;min-height:12rem;padding:2rem 1.5rem;text-align:center;color:var(--text-secondary)}.shortcuts-modal__empty p{margin:0;color:var(--text-primary)}.shortcuts-modal__empty-hint{max-width:24rem;font-size:.8125rem;color:var(--text-tertiary)}.shortcuts-modal__grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.75rem;min-height:0;padding:.125rem;overflow-y:auto}.shortcuts-modal__card{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:.75rem;min-width:0;padding:1rem;border:.0625rem solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);transition:border-color .2s ease,transform .2s ease,box-shadow .2s ease}.shortcuts-modal__card:hover{border-color:var(--accent-color);transform:translateY(-.0625rem);box-shadow:0 .25rem .75rem var(--card-shadow)}.shortcuts-modal__card-icon{display:grid;place-items:center;width:2.5rem;height:2.5rem;border-radius:.75rem;background:var(--accent-bg);color:var(--accent-color)}.shortcuts-modal__card-icon svg{width:1.25rem;height:1.25rem;fill:currentcolor}.shortcuts-modal__card-name{min-height:2.5em;margin:0;overflow-wrap:anywhere;color:var(--text-primary);font-size:.9375rem;font-weight:600;line-height:1.25}.shortcuts-modal__start{display:flex;align-items:center;justify-content:center;gap:.375rem;width:100%;margin-top:auto;padding:.5rem .75rem;border:0;border-radius:.625rem;background:var(--accent-color);color:var(--text-primary-invert);font:inherit;font-size:.8125rem;font-weight:600;cursor:pointer}.shortcuts-modal__start:hover:not(:disabled){background:var(--accent-color-hover)}.shortcuts-modal__start:disabled{cursor:not-allowed;opacity:.5}.shortcuts-modal__start svg{width:.875rem;height:.875rem;fill:currentcolor}.shortcuts-modal__menu-wrapper{position:absolute;inset-block-start:.625rem;inset-inline-end:.625rem}.shortcuts-modal__menu-toggle{width:1.875rem;height:1.875rem;border-radius:50%}.shortcuts-modal__menu{position:absolute;inset-block-start:calc(100% + .25rem);inset-inline-end:0;z-index:2;min-width:8.5rem;padding:.25rem;border:.0625rem solid var(--border-color);border-radius:.625rem;background:var(--surface-bg);box-shadow:0 .375rem 1rem var(--card-shadow-hover)}.shortcuts-modal__menu button{display:flex;align-items:center;gap:.5rem;width:100%;padding:.5rem .625rem;border:0;border-radius:.375rem;background:transparent;color:var(--text-primary);font:inherit;font-size:.8125rem;text-align:start;cursor:pointer}.shortcuts-modal__menu button:hover{background:var(--surface-bg-hover)}.shortcuts-modal__menu button svg{width:.875rem;height:.875rem}.shortcuts-modal__menu .shortcuts-modal__menu-delete{color:var(--error-color)}.shortcuts-modal__form,.shortcuts-modal__confirmation{max-width:28rem;margin:auto;padding:1.25rem 0}.shortcuts-modal__form label{display:block;margin-bottom:.5rem;color:var(--text-secondary);font-size:.8125rem;font-weight:500}.shortcuts-modal__form input{box-sizing:border-box;width:100%;padding:.7rem .75rem;border:.0625rem solid var(--border-color);border-radius:.625rem;outline:none;background:var(--surface-secondary);color:var(--text-primary);font:inherit}.shortcuts-modal__form input:focus{border-color:var(--accent-color);box-shadow:0 0 0 .1875rem var(--accent-bg)}.shortcuts-modal__confirmation{text-align:center}.shortcuts-modal__confirmation p{color:var(--text-primary);line-height:1.45}.shortcuts-modal__confirmation-icon{display:grid;place-items:center;width:3rem;height:3rem;margin:0 auto;border-radius:50%;background:color-mix(in srgb,var(--error-color) 15%,transparent);color:var(--error-color)}.shortcuts-modal__form-actions{display:flex;justify-content:flex-end;gap:.5rem;margin-top:1.25rem}.shortcuts-modal__form-actions button{padding:.575rem .875rem;border:0;border-radius:.625rem;background:var(--surface-secondary);color:var(--text-primary);font:inherit;font-size:.8125rem;font-weight:600;cursor:pointer}.shortcuts-modal__form-actions button:disabled{cursor:not-allowed;opacity:.5}.shortcuts-modal__form-actions .shortcuts-modal__primary{background:var(--accent-color);color:var(--text-primary-invert)}.shortcuts-modal__form-actions .shortcuts-modal__danger{background:var(--error-color);color:var(--text-primary-invert)}.shortcuts-modal__error,.shortcuts-modal__disabled{margin:.75rem 0 0;font-size:.75rem;text-align:center}.shortcuts-modal__error{color:var(--error-color)}.shortcuts-modal__disabled{color:var(--text-tertiary)}.dock-popup-modal{top:auto;height:fit-content}.dock-popup-modal .modal__content{height:auto}.dock-popup__title{margin:0 0 1rem;color:var(--text-primary);font-size:1.0625rem;font-weight:600;letter-spacing:-.015em}.dock-popup__status-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.875rem}.dock-popup__status{display:flex;align-items:flex-start;gap:.625rem;min-width:0}.dock-popup__status-dot{width:.5625rem;height:.5625rem;margin-top:.25rem;border-radius:50%;flex:0 0 auto;background:var(--text-tertiary)}.dock-popup__status-dot--good{background:var(--success-color, #43a047)}.dock-popup__status-dot--warning{background:var(--warning-color, #ffa600)}.dock-popup__status-dot--bad{background:var(--error-color, #db4437)}.dock-popup__status-label,.dock-popup__status-value{display:block}.dock-popup__status-label{color:var(--text-primary);font-size:.8125rem;font-weight:500}.dock-popup__status-value{margin-top:.125rem;color:var(--text-secondary);font-size:.75rem;text-transform:capitalize}.dock-popup__status-value--good{color:var(--success-color, #43a047)}.dock-popup__status-value--warning{color:var(--warning-color, #ffa600)}.dock-popup__status-value--bad{color:var(--error-color, #db4437)}.dock-popup__divider{height:1px;margin:1.125rem 0;background:var(--border-color)}.dock-popup__tasks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.625rem}.dock-popup__task{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:.5rem;min-width:0;min-height:4.75rem;padding:.75rem .5rem;border:1px solid var(--border-color);border-radius:.75rem;background:var(--surface-secondary);color:var(--text-primary);font:inherit;font-size:.75rem;font-weight:500;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .12s ease}.dock-popup__task:hover:not(:disabled){background:var(--surface-tertiary);border-color:var(--text-tertiary)}.dock-popup__task:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.dock-popup__task:active:not(:disabled){transform:scale(.98)}.dock-popup__task:disabled{cursor:not-allowed;opacity:.5}.dock-popup__task-icon{width:1.625rem;height:1.625rem;stroke-width:1.75}.entity-item{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--divider-color, rgba(0, 0, 0, .1));gap:16px}.entity-item:last-child{border-bottom:none}.entity-item--child{padding-left:16px;opacity:.9}.entity-item__info{display:flex;flex-direction:column;flex:1;min-width:0}.entity-item__label{font-size:14px;font-weight:500;color:var(--text-primary, #000)}.entity-item__description{font-size:12px;color:var(--text-secondary, #666);margin-top:2px}.entity-item--select{flex-direction:column;align-items:stretch;gap:8px}.entity-item--select .entity-item__info{flex:none}.entity-item--segmented{flex-direction:column;align-items:stretch;gap:8px}.entity-item--segmented .entity-item__info{flex:none}.entity-item--slider{flex-direction:column;align-items:stretch;gap:8px}.entity-item--slider .entity-item__info{flex:none}.entity-item__select{padding:8px 12px;border-radius:8px;border:1px solid var(--divider-color, rgba(0, 0, 0, .2));background:var(--surface-bg, #fff);color:var(--text-primary, #000);font-size:14px;cursor:pointer;min-width:120px}.entity-item__select:disabled{opacity:.5;cursor:not-allowed}.entity-item__button{padding:8px 16px;border-radius:8px;border:none;background:var(--accent-color, #007aff);color:var(--text-primary-invert);font-size:14px;font-weight:500;cursor:pointer;transition:opacity .2s ease}.entity-item__button:hover:not(:disabled){opacity:.9}.entity-item__button:active:not(:disabled){opacity:.8}.entity-item__button:disabled{opacity:.5;cursor:not-allowed}.entity-item__button--armed{background:var(--error-color, #db4437)}.entity-item__slider-container{display:flex;align-items:center;gap:12px}.entity-item__slider{flex:1;height:6px;border-radius:3px;appearance:none;background:var(--divider-color, rgba(0, 0, 0, .2));cursor:pointer}.entity-item__slider::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer}.entity-item__slider::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--accent-color, #007aff);border:none;cursor:pointer}.entity-item__slider:disabled{opacity:.5;cursor:not-allowed}.entity-item__slider:disabled::-webkit-slider-thumb{cursor:not-allowed}.entity-item__slider:disabled::-moz-range-thumb{cursor:not-allowed}.entity-item__slider-value{font-size:14px;font-weight:500;color:var(--text-primary, #000);min-width:40px;text-align:right}.entity-item__slider--volume .entity-item__slider::-webkit-slider-thumb,.entity-item__slider--brightness .entity-item__slider::-webkit-slider-thumb{background:var(--accent-color, #007aff)}.entity-item__time-input{padding:8px 12px;border-radius:8px;border:1px solid var(--divider-color, rgba(0, 0, 0, .2));background:var(--surface-bg, #fff);color:var(--text-primary, #000);font-size:14px;font-family:inherit;cursor:pointer;min-width:100px}.entity-item__time-input:disabled{opacity:.5;cursor:not-allowed}.entity-item__time-input::-webkit-calendar-picker-indicator{cursor:pointer;filter:var(--time-picker-filter, none)}.ai-detection-section{display:flex;flex-direction:column;gap:.75rem}.ai-detection-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.ai-detection-section__item--slider{flex-direction:column;align-items:stretch;gap:.5rem}.ai-detection-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.ai-detection-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.ai-detection-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.ai-detection-section__slider-container{display:flex;align-items:center;gap:.75rem}.ai-detection-section__slider{flex:1;height:4px;appearance:none;background:var(--surface-secondary, #e0e0e0);border-radius:2px;cursor:pointer}.ai-detection-section__slider::-webkit-slider-thumb{appearance:none;width:16px;height:16px;background:var(--accent-color, #007aff);border-radius:50%;cursor:pointer}.ai-detection-section__slider:disabled{opacity:.5;cursor:not-allowed}.ai-detection-section__slider-value{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);min-width:36px;text-align:right}.carpet-settings-section{display:flex;flex-direction:column;gap:.75rem}.carpet-settings-section__mode-selector{display:flex;flex-direction:column;gap:.75rem;padding-bottom:.5rem;border-bottom:1px solid var(--border-color, #e0e0e0);margin-bottom:.25rem}.carpet-settings-section__sub-options{display:flex;flex-direction:column;gap:.5rem;padding-left:.25rem}.carpet-settings-section__sub-label{font-size:.75rem;color:var(--text-secondary, #666);font-weight:500}.carpet-settings-section__sub-buttons{display:flex;gap:.5rem}.carpet-settings-section__sub-button{flex:1;padding:.5rem .75rem;font-size:.8125rem;font-weight:500;border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;background:var(--surface-secondary, #f5f5f5);color:var(--text-primary, #333);cursor:pointer;transition:all .2s ease}.carpet-settings-section__sub-button:hover:not(.carpet-settings-section__sub-button--active){background:var(--surface-tertiary, #eee)}.carpet-settings-section__sub-button--active{background:var(--accent-color, #007aff);border-color:var(--accent-color, #007aff);color:var(--text-primary-invert)}.carpet-settings-section__sub-button:disabled{opacity:.5;cursor:not-allowed}.carpet-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.carpet-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.carpet-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.carpet-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.carpet-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.carpet-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.carpet-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.carpet-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.carpet-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.consumables-section{display:flex;flex-direction:column;gap:1rem}.consumables-section__item{display:flex;flex-direction:column;gap:.375rem}.consumables-section__info{display:flex;justify-content:space-between;align-items:center}.consumables-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #000)}.consumables-section__stats{font-size:.75rem;color:var(--text-secondary, #666)}.consumables-section__progress{height:.375rem;background:var(--progress-bg, rgba(0, 0, 0, .1));border-radius:.1875rem;overflow:hidden}.consumables-section__progress-bar{height:100%;border-radius:.1875rem;transition:width .3s ease}.consumables-section__reset{align-self:flex-end;padding:.25rem .75rem;font-size:.75rem;font-weight:500;color:var(--accent-color, #007aff);background:none;border:1px solid var(--accent-color, #007aff);border-radius:.375rem;cursor:pointer;transition:all .2s ease}.consumables-section__reset:hover{background:var(--accent-color, #007aff);color:var(--text-primary-invert)}.consumables-section__reset:active{opacity:.8}.consumables-section__reset--armed,.consumables-section__reset--armed:hover{color:var(--text-primary-invert);background:var(--error-color, #db4437);border-color:var(--error-color, #db4437)}.device-info-section{display:flex;flex-direction:column;gap:.75rem}.device-info-section__item{display:flex;justify-content:space-between;align-items:center;padding:.25rem 0;border-bottom:1px solid var(--divider-color, rgba(0, 0, 0, .06))}.device-info-section__item:last-child{border-bottom:none}.device-info-section__label{font-size:.875rem;color:var(--text-secondary, #666)}.device-info-section__value{font-size:.875rem;font-weight:500;color:var(--text-primary, #000);unicode-bidi:plaintext}.quick-settings-section{display:flex;flex-direction:column;gap:.75rem}.quick-settings-section__item{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.5rem 0}.quick-settings-section__item--child{margin-left:1rem;padding-left:.75rem;border-left:2px solid var(--accent-color, #007aff)}.quick-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.quick-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.quick-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.quick-settings-section__actions{display:flex;flex-direction:column;gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.quick-settings-section__actions-label{font-size:.75rem;font-weight:500;color:var(--text-secondary, #666);text-transform:uppercase;letter-spacing:.5px}.quick-settings-section__actions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:.5rem}.quick-settings-section__action-button{display:flex;flex-direction:column;align-items:center;gap:.375rem;padding:.75rem .5rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;transition:all .2s ease}.quick-settings-section__action-button:hover{background:var(--surface-tertiary, #eee);border-color:var(--accent-color, #007aff)}.quick-settings-section__action-button:active{transform:scale(.98)}.quick-settings-section__action-icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.quick-settings-section__action-label{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);text-align:center;line-height:1.2}.volume-section{display:flex;flex-direction:column;gap:.75rem}.volume-section__row{display:flex;flex-direction:row;gap:1rem}.volume-section__item{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.5rem 0}.volume-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.volume-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.volume-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.volume-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.volume-section__select{width:100%;padding:.5rem 2.5rem .5rem .75rem;font-size:.875rem;font-weight:500;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;appearance:none;background-image:url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");background-repeat:no-repeat;background-position:right .75rem center;background-size:1rem}.volume-section__select:hover{border-color:var(--accent-color, #007aff)}.volume-section__select:focus{outline:none;border-color:var(--accent-color, #007aff);box-shadow:0 0 0 2px #007aff33}.volume-section__select:disabled{opacity:.5;cursor:not-allowed}.volume-section__control{display:flex;align-items:center;gap:.75rem;flex:1}.volume-section__icon{display:flex;align-items:center;justify-content:center;color:var(--text-secondary, #666);flex-shrink:0}.volume-section__slider-container{flex:1;padding-top:1.5rem;margin-top:1rem}.volume-section__slider-wrapper{position:relative;width:100%}.volume-section__slider{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;outline:none;cursor:pointer}.volume-section__slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer;box-shadow:0 2px 4px #0003;transition:transform .1s ease}.volume-section__slider::-webkit-slider-thumb:hover{transform:scale(1.1)}.volume-section__slider::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--accent-color, #007aff);cursor:pointer;border:none;box-shadow:0 2px 4px #0003;transition:transform .1s ease}.volume-section__slider::-moz-range-thumb:hover{transform:scale(1.1)}.volume-section__tooltip{position:absolute;top:-1.75rem;transform:translate(-50%);background:var(--accent-color, #007aff);color:var(--text-primary-invert);padding:.25rem .5rem;border-radius:4px;font-size:.75rem;font-weight:500;white-space:nowrap;pointer-events:none}[dir=rtl] .volume-section__tooltip{transform:translate(50%)}.volume-section__tooltip:after{content:"";position:absolute;top:100%;left:50%;transform:translate(-50%);border:4px solid transparent;border-top-color:var(--accent-color, #007aff)}.volume-section__test-button{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.625rem 1rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;color:var(--text-primary, #333);font-size:.875rem;font-weight:500;cursor:pointer;transition:all .2s ease}.volume-section__test-button:hover{background:var(--surface-tertiary, #eee)}.volume-section__test-button:active{transform:scale(.98)}.volume-section__test-button svg{color:var(--accent-color, #007aff)}.floor-settings-section{display:flex;flex-direction:column;gap:.75rem}.floor-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.floor-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.floor-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.floor-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.floor-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.floor-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.floor-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.floor-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.floor-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.edge-corner-section{display:flex;flex-direction:column;gap:.75rem}.edge-corner-section__sub-settings{display:flex;flex-direction:column;gap:.5rem;margin-top:-.25rem}.edge-corner-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.edge-corner-section__item--indented{padding-left:1rem;border-left:2px solid var(--border-color, #e0e0e0);margin-left:.5rem}.edge-corner-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.edge-corner-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.edge-corner-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.edge-corner-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.edge-corner-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.edge-corner-section__select:focus{border-color:var(--accent-color, #007aff)}.edge-corner-section__select:hover{background:var(--surface-tertiary, #eee)}.edge-corner-section__select:disabled{opacity:.5;cursor:not-allowed}.dock-settings-section{display:flex;flex-direction:column;gap:.75rem}.dock-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.dock-settings-section__item--select,.dock-settings-section__item--segmented{flex-direction:column;align-items:stretch;gap:.5rem}.dock-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.dock-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.dock-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.dock-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.dock-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.dock-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.dock-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.dock-settings-section__button{padding:.5rem 1rem;font-size:.8125rem;font-weight:500;border:1px solid var(--accent-color, #007aff);border-radius:.5rem;background:var(--accent-color, #007aff);color:var(--text-primary-invert);cursor:pointer;transition:all .2s ease;white-space:nowrap}.dock-settings-section__button:hover:not(:disabled){background:var(--accent-color-hover, #0056b3)}.dock-settings-section__button:disabled{opacity:.5;cursor:not-allowed}.map-settings-section{display:flex;flex-direction:column;gap:.75rem}.map-settings-section__item{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.5rem 0}.map-settings-section__item--select{flex-direction:column;align-items:stretch;gap:.5rem}.map-settings-section__info{display:flex;flex-direction:column;gap:.125rem;flex:1;min-width:0}.map-settings-section__label{font-size:.875rem;font-weight:500;color:var(--text-primary, #333)}.map-settings-section__description{font-size:.75rem;color:var(--text-secondary, #666);line-height:1.3}.map-settings-section__select{width:100%;padding:.625rem .75rem;font-size:.875rem;color:var(--text-primary, #333);background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:8px;cursor:pointer;outline:none;transition:border-color .2s ease}.map-settings-section__select:focus{border-color:var(--accent-color, #007aff)}.map-settings-section__select:hover{background:var(--surface-tertiary, #eee)}.map-settings-section__select:disabled{opacity:.5;cursor:not-allowed}.map-settings-section__actions{display:flex;flex-direction:column;gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.map-settings-section__actions-label{font-size:.75rem;font-weight:500;color:var(--text-secondary, #666);text-transform:uppercase;letter-spacing:.5px}.map-settings-section__actions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:.5rem}.map-settings-section__action-button{display:flex;flex-direction:column;align-items:center;gap:.375rem;padding:.75rem .5rem;background:var(--surface-secondary, #f5f5f5);border:1px solid var(--border-color, #e0e0e0);border-radius:.5rem;cursor:pointer;transition:all .2s ease}.map-settings-section__action-button:hover{background:var(--surface-tertiary, #eee);border-color:var(--accent-color, #007aff)}.map-settings-section__action-button:active{transform:scale(.98)}.map-settings-section__action-button:disabled{opacity:.5;cursor:not-allowed}.map-settings-section__action-icon{display:flex;align-items:center;justify-content:center;color:var(--accent-color, #007aff)}.map-settings-section__action-label{font-size:.75rem;font-weight:500;color:var(--text-primary, #333);text-align:center;line-height:1.2}.settings-panel{height:100%}.settings-panel__title{font-size:1.125rem;font-weight:600;letter-spacing:-.015em;margin:0 0 1rem;text-align:center;color:var(--text-primary)}.settings-panel__scroll-wrapper{height:90%;overflow-y:auto}.settings-panel__sections{display:flex;flex-direction:column;gap:.25rem;padding-right:.25rem}[dir=rtl] .settings-panel__sections{padding-right:0;padding-left:.25rem}.settings-panel__sections::-webkit-scrollbar{width:4px}.settings-panel__sections::-webkit-scrollbar-track{background:transparent}.settings-panel__sections::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:2px}.dreame-vacuum-card{--card-bg: var(--ha-card-background, var(--card-background-color, #fff));--surface-bg: var(--card-background-color, #fff);--surface-elevated: color-mix(in srgb, var(--card-background-color, #fff) 96%, var(--primary-text-color, #000));--surface-secondary: var(--secondary-background-color, #f4f5f7);--surface-tertiary: color-mix(in srgb, var(--primary-text-color, #000) 6%, var(--card-background-color, #fff));--surface-bg-hover: color-mix(in srgb, var(--primary-text-color, #000) 7%, transparent);--text-primary: var(--primary-text-color, #111827);--text-primary-invert: var(--text-primary-color, #fff);--text-secondary: var(--secondary-text-color, #64748b);--text-tertiary: var(--disabled-text-color, #94a3b8);--accent-color: var(--primary-color, #03a9f4);--accent-color-hover: color-mix(in srgb, var(--accent-color) 86%, var(--primary-text-color, #000));--accent-bg: color-mix(in srgb, var(--accent-color) 16%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent-color) 26%, transparent);--accent-bg-secondary: color-mix(in srgb, var(--accent-color) 10%, transparent);--accent-bg-secondary-hover: color-mix(in srgb, var(--accent-color) 18%, transparent);--accent-bg-transparent: color-mix(in srgb, var(--accent-color) 16%, transparent);--accent-shadow: color-mix(in srgb, var(--accent-color) 32%, transparent);--accent-color-shadow-color: color-mix(in srgb, var(--accent-color) 22%, transparent);--warning-shadow: color-mix(in srgb, var(--warning-color, #f59e0b) 35%, transparent);--error-color-hover: color-mix(in srgb, var(--error-color, #ef4444) 85%, var(--primary-text-color, #000));--error-shadow: color-mix(in srgb, var(--error-color, #ef4444) 35%, transparent);--border-color: color-mix(in srgb, var(--divider-color, #cbd5e1) 75%, transparent);--focus-ring: color-mix(in srgb, var(--accent-color) 45%, transparent);--overlay-bg: transparent;--card-shadow: rgba(0, 0, 0, .09);--card-shadow-hover: rgba(0, 0, 0, .15);--handle-shadow: rgba(0, 0, 0, .2);--handle-bg: color-mix(in srgb, var(--primary-text-color, #000) 15%, transparent);--backdrop-bg: rgba(0, 0, 0, .5);--toggle-active: color-mix(in srgb, var(--accent-color) 22%, transparent);--toggle-active-border: var(--accent-color);--toggle-active-shadow-color: var(--accent-color-shadow-color);position:relative;container-name:dreame-card;container-type:inline-size;background:var(--card-bg);color:var(--text-primary);border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--border-color));border-radius:var(--ha-card-border-radius, 1rem);overflow:hidden;box-shadow:var(--ha-card-box-shadow, 0 1px 2px rgba(0, 0, 0, .04));font-family:inherit;-webkit-font-smoothing:antialiased}.dreame-vacuum-card__error{padding:1.5rem 1.25rem;color:var(--error-color, #ef4444);text-align:center;font-size:.875rem;font-weight:500}.dreame-vacuum-card__diagnostic{margin:0 1.25rem;padding:.5rem .75rem;border-radius:.625rem;background:var(--surface-secondary);border:1px solid var(--border-color);color:var(--text-secondary);font-size:.8125rem;line-height:1.35;text-align:center}.dreame-vacuum-card__container{display:flex;flex-direction:column;gap:.875rem}.dreame-vacuum-card__header,.dreame-vacuum-card__footer{display:flex;flex-direction:column;gap:.75rem;min-width:0}.dreame-vacuum-card__map{min-width:0}.dreame-vacuum-card__controls{padding:0 1.25rem 1.25rem}@container dreame-card (min-width: 48rem){.dreame-vacuum-card__container{--wide-max-height: calc(100dvh - var(--header-height, 56px) - 1rem);display:grid;grid-template-columns:minmax(19rem,26rem) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);grid-template-areas:"header map" "footer map";align-items:stretch;max-height:var(--wide-max-height)}.dreame-vacuum-card__header{grid-area:header;align-self:start}.dreame-vacuum-card__footer{grid-area:footer;justify-content:safe flex-end;min-height:0;overflow-y:auto}.dreame-vacuum-card__map{display:flex;grid-area:map;padding-block:1.25rem;padding-inline-end:1.25rem}.dreame-vacuum-card__map .vacuum-map{flex:1;margin:0}.dreame-vacuum-card__map .vacuum-map__image{max-height:min(var(--map-max-height, 100dvh),var(--wide-max-height) - 2.5rem)}}`;
kS();
const tr = "botslab-vacuum-map-card", bN = [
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
], SN = {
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
class kN extends HTMLElement {
  _root = null;
  _unmountTimer;
  _hass;
  _config;
  constructor() {
    super(), this.attachShadow({ mode: "open" });
    const o = document.createElement("style");
    o.textContent = yN, this.shadowRoot.appendChild(o);
  }
  setConfig(o) {
    const i = QE(o);
    if (!i.valid)
      throw new Error(`Invalid configuration: ${i.errors.join("; ")}`);
    i.warnings.length > 0 && ye.warn("Configuration warnings:", i.warnings), this._config = o, this.render();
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
    o || (o = document.createElement("div"), o.id = "react-root", this.shadowRoot.appendChild(o)), this._root || (this._root = Zb.createRoot(o)), this._root.render(
      /* @__PURE__ */ _.jsx(nr.StrictMode, { children: /* @__PURE__ */ _.jsx(U5, { children: /* @__PURE__ */ _.jsx(vN, { hass: this._hass, config: this._config }, this._config.entity) }) })
    );
  }
  getCardSize() {
    return 4;
  }
  static getStubConfig(o) {
    const i = Object.keys(o?.states ?? {}).find((l) => l.startsWith("vacuum."));
    return {
      type: `custom:${tr}`,
      entity: i ?? "vacuum.botslab_vacuum",
      title: "Botslab Vacuum"
    };
  }
  static getConfigForm() {
    return {
      schema: bN,
      computeLabel: (o) => SN[o.name]
    };
  }
}
customElements.get(tr) || customElements.define(tr, kN);
window.customCards = window.customCards || [];
window.customCards.some((n) => n.type === tr) || window.customCards.push({
  type: tr,
  name: "Botslab Vacuum Map Card",
  description: "Interactive map card for Botslab & 360 robot vacuums with room and zone cleaning"
});
ye.info("Botslab Vacuum Map Card (React) loaded");
export {
  kN as default
};

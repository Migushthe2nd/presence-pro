var qp = Object.defineProperty;
var Jp = (r, l, o) => l in r ? qp(r, l, { enumerable: !0, configurable: !0, writable: !0, value: o }) : r[l] = o;
var Ls = (r, l, o) => Jp(r, typeof l != "symbol" ? l + "" : l, o);
var Fa = { exports: {} }, Rs = {}, Wa = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ph;
function ex() {
  if (ph) return ve;
  ph = 1;
  var r = Symbol.for("react.element"), l = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), u = Symbol.for("react.provider"), f = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), k = Symbol.iterator;
  function C(E) {
    return E === null || typeof E != "object" ? null : (E = k && E[k] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var N = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, D = {};
  function W(E, B, ge) {
    this.props = E, this.context = B, this.refs = D, this.updater = ge || N;
  }
  W.prototype.isReactComponent = {}, W.prototype.setState = function(E, B) {
    if (typeof E != "object" && typeof E != "function" && E != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, E, B, "setState");
  }, W.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function M() {
  }
  M.prototype = W.prototype;
  function Y(E, B, ge) {
    this.props = E, this.context = B, this.refs = D, this.updater = ge || N;
  }
  var me = Y.prototype = new M();
  me.constructor = Y, A(me, W.prototype), me.isPureReactComponent = !0;
  var le = Array.isArray, H = Object.prototype.hasOwnProperty, ae = { current: null }, de = { key: !0, ref: !0, __self: !0, __source: !0 };
  function _e(E, B, ge) {
    var ye, we = {}, ke = null, Ae = null;
    if (B != null) for (ye in B.ref !== void 0 && (Ae = B.ref), B.key !== void 0 && (ke = "" + B.key), B) H.call(B, ye) && !de.hasOwnProperty(ye) && (we[ye] = B[ye]);
    var Ce = arguments.length - 2;
    if (Ce === 1) we.children = ge;
    else if (1 < Ce) {
      for (var Pe = Array(Ce), rt = 0; rt < Ce; rt++) Pe[rt] = arguments[rt + 2];
      we.children = Pe;
    }
    if (E && E.defaultProps) for (ye in Ce = E.defaultProps, Ce) we[ye] === void 0 && (we[ye] = Ce[ye]);
    return { $$typeof: r, type: E, key: ke, ref: Ae, props: we, _owner: ae.current };
  }
  function xe(E, B) {
    return { $$typeof: r, type: E.type, key: B, ref: E.ref, props: E.props, _owner: E._owner };
  }
  function Xe(E) {
    return typeof E == "object" && E !== null && E.$$typeof === r;
  }
  function Wt(E) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(ge) {
      return B[ge];
    });
  }
  var Me = /\/+/g;
  function Ie(E, B) {
    return typeof E == "object" && E !== null && E.key != null ? Wt("" + E.key) : B.toString(36);
  }
  function wt(E, B, ge, ye, we) {
    var ke = typeof E;
    (ke === "undefined" || ke === "boolean") && (E = null);
    var Ae = !1;
    if (E === null) Ae = !0;
    else switch (ke) {
      case "string":
      case "number":
        Ae = !0;
        break;
      case "object":
        switch (E.$$typeof) {
          case r:
          case l:
            Ae = !0;
        }
    }
    if (Ae) return Ae = E, we = we(Ae), E = ye === "" ? "." + Ie(Ae, 0) : ye, le(we) ? (ge = "", E != null && (ge = E.replace(Me, "$&/") + "/"), wt(we, B, ge, "", function(rt) {
      return rt;
    })) : we != null && (Xe(we) && (we = xe(we, ge + (!we.key || Ae && Ae.key === we.key ? "" : ("" + we.key).replace(Me, "$&/") + "/") + E)), B.push(we)), 1;
    if (Ae = 0, ye = ye === "" ? "." : ye + ":", le(E)) for (var Ce = 0; Ce < E.length; Ce++) {
      ke = E[Ce];
      var Pe = ye + Ie(ke, Ce);
      Ae += wt(ke, B, ge, Pe, we);
    }
    else if (Pe = C(E), typeof Pe == "function") for (E = Pe.call(E), Ce = 0; !(ke = E.next()).done; ) ke = ke.value, Pe = ye + Ie(ke, Ce++), Ae += wt(ke, B, ge, Pe, we);
    else if (ke === "object") throw B = String(E), Error("Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead.");
    return Ae;
  }
  function Ke(E, B, ge) {
    if (E == null) return E;
    var ye = [], we = 0;
    return wt(E, ye, "", "", function(ke) {
      return B.call(ge, ke, we++);
    }), ye;
  }
  function ct(E) {
    if (E._status === -1) {
      var B = E._result;
      B = B(), B.then(function(ge) {
        (E._status === 0 || E._status === -1) && (E._status = 1, E._result = ge);
      }, function(ge) {
        (E._status === 0 || E._status === -1) && (E._status = 2, E._result = ge);
      }), E._status === -1 && (E._status = 0, E._result = B);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var Be = { current: null }, U = { transition: null }, re = { ReactCurrentDispatcher: Be, ReactCurrentBatchConfig: U, ReactCurrentOwner: ae };
  function X() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ve.Children = { map: Ke, forEach: function(E, B, ge) {
    Ke(E, function() {
      B.apply(this, arguments);
    }, ge);
  }, count: function(E) {
    var B = 0;
    return Ke(E, function() {
      B++;
    }), B;
  }, toArray: function(E) {
    return Ke(E, function(B) {
      return B;
    }) || [];
  }, only: function(E) {
    if (!Xe(E)) throw Error("React.Children.only expected to receive a single React element child.");
    return E;
  } }, ve.Component = W, ve.Fragment = o, ve.Profiler = d, ve.PureComponent = Y, ve.StrictMode = c, ve.Suspense = g, ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = re, ve.act = X, ve.cloneElement = function(E, B, ge) {
    if (E == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + E + ".");
    var ye = A({}, E.props), we = E.key, ke = E.ref, Ae = E._owner;
    if (B != null) {
      if (B.ref !== void 0 && (ke = B.ref, Ae = ae.current), B.key !== void 0 && (we = "" + B.key), E.type && E.type.defaultProps) var Ce = E.type.defaultProps;
      for (Pe in B) H.call(B, Pe) && !de.hasOwnProperty(Pe) && (ye[Pe] = B[Pe] === void 0 && Ce !== void 0 ? Ce[Pe] : B[Pe]);
    }
    var Pe = arguments.length - 2;
    if (Pe === 1) ye.children = ge;
    else if (1 < Pe) {
      Ce = Array(Pe);
      for (var rt = 0; rt < Pe; rt++) Ce[rt] = arguments[rt + 2];
      ye.children = Ce;
    }
    return { $$typeof: r, type: E.type, key: we, ref: ke, props: ye, _owner: Ae };
  }, ve.createContext = function(E) {
    return E = { $$typeof: f, _currentValue: E, _currentValue2: E, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, E.Provider = { $$typeof: u, _context: E }, E.Consumer = E;
  }, ve.createElement = _e, ve.createFactory = function(E) {
    var B = _e.bind(null, E);
    return B.type = E, B;
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(E) {
    return { $$typeof: x, render: E };
  }, ve.isValidElement = Xe, ve.lazy = function(E) {
    return { $$typeof: w, _payload: { _status: -1, _result: E }, _init: ct };
  }, ve.memo = function(E, B) {
    return { $$typeof: y, type: E, compare: B === void 0 ? null : B };
  }, ve.startTransition = function(E) {
    var B = U.transition;
    U.transition = {};
    try {
      E();
    } finally {
      U.transition = B;
    }
  }, ve.unstable_act = X, ve.useCallback = function(E, B) {
    return Be.current.useCallback(E, B);
  }, ve.useContext = function(E) {
    return Be.current.useContext(E);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(E) {
    return Be.current.useDeferredValue(E);
  }, ve.useEffect = function(E, B) {
    return Be.current.useEffect(E, B);
  }, ve.useId = function() {
    return Be.current.useId();
  }, ve.useImperativeHandle = function(E, B, ge) {
    return Be.current.useImperativeHandle(E, B, ge);
  }, ve.useInsertionEffect = function(E, B) {
    return Be.current.useInsertionEffect(E, B);
  }, ve.useLayoutEffect = function(E, B) {
    return Be.current.useLayoutEffect(E, B);
  }, ve.useMemo = function(E, B) {
    return Be.current.useMemo(E, B);
  }, ve.useReducer = function(E, B, ge) {
    return Be.current.useReducer(E, B, ge);
  }, ve.useRef = function(E) {
    return Be.current.useRef(E);
  }, ve.useState = function(E) {
    return Be.current.useState(E);
  }, ve.useSyncExternalStore = function(E, B, ge) {
    return Be.current.useSyncExternalStore(E, B, ge);
  }, ve.useTransition = function() {
    return Be.current.useTransition();
  }, ve.version = "18.3.1", ve;
}
var xh;
function sc() {
  return xh || (xh = 1, Wa.exports = ex()), Wa.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gh;
function tx() {
  if (gh) return Rs;
  gh = 1;
  var r = sc(), l = Symbol.for("react.element"), o = Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, u = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(x, g, y) {
    var w, k = {}, C = null, N = null;
    y !== void 0 && (C = "" + y), g.key !== void 0 && (C = "" + g.key), g.ref !== void 0 && (N = g.ref);
    for (w in g) c.call(g, w) && !u.hasOwnProperty(w) && (k[w] = g[w]);
    if (x && x.defaultProps) for (w in g = x.defaultProps, g) k[w] === void 0 && (k[w] = g[w]);
    return { $$typeof: l, type: x, key: C, ref: N, props: k, _owner: d.current };
  }
  return Rs.Fragment = o, Rs.jsx = f, Rs.jsxs = f, Rs;
}
var mh;
function nx() {
  return mh || (mh = 1, Fa.exports = tx()), Fa.exports;
}
var s = nx(), di = {}, Na = { exports: {} }, At = {}, Ma = { exports: {} }, _a = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yh;
function rx() {
  return yh || (yh = 1, (function(r) {
    function l(U, re) {
      var X = U.length;
      U.push(re);
      e: for (; 0 < X; ) {
        var E = X - 1 >>> 1, B = U[E];
        if (0 < d(B, re)) U[E] = re, U[X] = B, X = E;
        else break e;
      }
    }
    function o(U) {
      return U.length === 0 ? null : U[0];
    }
    function c(U) {
      if (U.length === 0) return null;
      var re = U[0], X = U.pop();
      if (X !== re) {
        U[0] = X;
        e: for (var E = 0, B = U.length, ge = B >>> 1; E < ge; ) {
          var ye = 2 * (E + 1) - 1, we = U[ye], ke = ye + 1, Ae = U[ke];
          if (0 > d(we, X)) ke < B && 0 > d(Ae, we) ? (U[E] = Ae, U[ke] = X, E = ke) : (U[E] = we, U[ye] = X, E = ye);
          else if (ke < B && 0 > d(Ae, X)) U[E] = Ae, U[ke] = X, E = ke;
          else break e;
        }
      }
      return re;
    }
    function d(U, re) {
      var X = U.sortIndex - re.sortIndex;
      return X !== 0 ? X : U.id - re.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      r.unstable_now = function() {
        return u.now();
      };
    } else {
      var f = Date, x = f.now();
      r.unstable_now = function() {
        return f.now() - x;
      };
    }
    var g = [], y = [], w = 1, k = null, C = 3, N = !1, A = !1, D = !1, W = typeof setTimeout == "function" ? setTimeout : null, M = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function me(U) {
      for (var re = o(y); re !== null; ) {
        if (re.callback === null) c(y);
        else if (re.startTime <= U) c(y), re.sortIndex = re.expirationTime, l(g, re);
        else break;
        re = o(y);
      }
    }
    function le(U) {
      if (D = !1, me(U), !A) if (o(g) !== null) A = !0, ct(H);
      else {
        var re = o(y);
        re !== null && Be(le, re.startTime - U);
      }
    }
    function H(U, re) {
      A = !1, D && (D = !1, M(_e), _e = -1), N = !0;
      var X = C;
      try {
        for (me(re), k = o(g); k !== null && (!(k.expirationTime > re) || U && !Wt()); ) {
          var E = k.callback;
          if (typeof E == "function") {
            k.callback = null, C = k.priorityLevel;
            var B = E(k.expirationTime <= re);
            re = r.unstable_now(), typeof B == "function" ? k.callback = B : k === o(g) && c(g), me(re);
          } else c(g);
          k = o(g);
        }
        if (k !== null) var ge = !0;
        else {
          var ye = o(y);
          ye !== null && Be(le, ye.startTime - re), ge = !1;
        }
        return ge;
      } finally {
        k = null, C = X, N = !1;
      }
    }
    var ae = !1, de = null, _e = -1, xe = 5, Xe = -1;
    function Wt() {
      return !(r.unstable_now() - Xe < xe);
    }
    function Me() {
      if (de !== null) {
        var U = r.unstable_now();
        Xe = U;
        var re = !0;
        try {
          re = de(!0, U);
        } finally {
          re ? Ie() : (ae = !1, de = null);
        }
      } else ae = !1;
    }
    var Ie;
    if (typeof Y == "function") Ie = function() {
      Y(Me);
    };
    else if (typeof MessageChannel < "u") {
      var wt = new MessageChannel(), Ke = wt.port2;
      wt.port1.onmessage = Me, Ie = function() {
        Ke.postMessage(null);
      };
    } else Ie = function() {
      W(Me, 0);
    };
    function ct(U) {
      de = U, ae || (ae = !0, Ie());
    }
    function Be(U, re) {
      _e = W(function() {
        U(r.unstable_now());
      }, re);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, r.unstable_continueExecution = function() {
      A || N || (A = !0, ct(H));
    }, r.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : xe = 0 < U ? Math.floor(1e3 / U) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(g);
    }, r.unstable_next = function(U) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var re = 3;
          break;
        default:
          re = C;
      }
      var X = C;
      C = re;
      try {
        return U();
      } finally {
        C = X;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(U, re) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var X = C;
      C = U;
      try {
        return re();
      } finally {
        C = X;
      }
    }, r.unstable_scheduleCallback = function(U, re, X) {
      var E = r.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? E + X : E) : X = E, U) {
        case 1:
          var B = -1;
          break;
        case 2:
          B = 250;
          break;
        case 5:
          B = 1073741823;
          break;
        case 4:
          B = 1e4;
          break;
        default:
          B = 5e3;
      }
      return B = X + B, U = { id: w++, callback: re, priorityLevel: U, startTime: X, expirationTime: B, sortIndex: -1 }, X > E ? (U.sortIndex = X, l(y, U), o(g) === null && U === o(y) && (D ? (M(_e), _e = -1) : D = !0, Be(le, X - E))) : (U.sortIndex = B, l(g, U), A || N || (A = !0, ct(H))), U;
    }, r.unstable_shouldYield = Wt, r.unstable_wrapCallback = function(U) {
      var re = C;
      return function() {
        var X = C;
        C = re;
        try {
          return U.apply(this, arguments);
        } finally {
          C = X;
        }
      };
    };
  })(_a)), _a;
}
var vh;
function sx() {
  return vh || (vh = 1, Ma.exports = rx()), Ma.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wh;
function lx() {
  if (wh) return At;
  wh = 1;
  var r = sc(), l = sx();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), d = {};
  function u(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var x = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, w = {}, k = {};
  function C(e) {
    return g.call(k, e) ? !0 : g.call(w, e) ? !1 : y.test(e) ? k[e] = !0 : (w[e] = !0, !1);
  }
  function N(e, t, n, i) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return i ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function A(e, t, n, i) {
    if (t === null || typeof t > "u" || N(e, t, n, i)) return !0;
    if (i) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function D(e, t, n, i, a, h, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = p;
  }
  var W = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    W[e] = new D(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    W[t] = new D(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    W[e] = new D(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    W[e] = new D(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    W[e] = new D(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    W[e] = new D(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    W[e] = new D(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    W[e] = new D(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    W[e] = new D(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var M = /[\-:]([a-z])/g;
  function Y(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      M,
      Y
    );
    W[t] = new D(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(M, Y);
    W[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(M, Y);
    W[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    W[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), W.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    W[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function me(e, t, n, i) {
    var a = W.hasOwnProperty(t) ? W[t] : null;
    (a !== null ? a.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, n, a, i) && (n = null), i || a === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, i = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var le = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, H = Symbol.for("react.element"), ae = Symbol.for("react.portal"), de = Symbol.for("react.fragment"), _e = Symbol.for("react.strict_mode"), xe = Symbol.for("react.profiler"), Xe = Symbol.for("react.provider"), Wt = Symbol.for("react.context"), Me = Symbol.for("react.forward_ref"), Ie = Symbol.for("react.suspense"), wt = Symbol.for("react.suspense_list"), Ke = Symbol.for("react.memo"), ct = Symbol.for("react.lazy"), Be = Symbol.for("react.offscreen"), U = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var X = Object.assign, E;
  function B(e) {
    if (E === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      E = t && t[1] || "";
    }
    return `
` + E + e;
  }
  var ge = !1;
  function ye(e, t) {
    if (!e || ge) return "";
    ge = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (F) {
          var i = F;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (F) {
          i = F;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (F) {
          i = F;
        }
        e();
      }
    } catch (F) {
      if (F && i && typeof F.stack == "string") {
        for (var a = F.stack.split(`
`), h = i.stack.split(`
`), p = a.length - 1, m = h.length - 1; 1 <= p && 0 <= m && a[p] !== h[m]; ) m--;
        for (; 1 <= p && 0 <= m; p--, m--) if (a[p] !== h[m]) {
          if (p !== 1 || m !== 1)
            do
              if (p--, m--, 0 > m || a[p] !== h[m]) {
                var v = `
` + a[p].replace(" at new ", " at ");
                return e.displayName && v.includes("<anonymous>") && (v = v.replace("<anonymous>", e.displayName)), v;
              }
            while (1 <= p && 0 <= m);
          break;
        }
      }
    } finally {
      ge = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? B(e) : "";
  }
  function we(e) {
    switch (e.tag) {
      case 5:
        return B(e.type);
      case 16:
        return B("Lazy");
      case 13:
        return B("Suspense");
      case 19:
        return B("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ye(e.type, !1), e;
      case 11:
        return e = ye(e.type.render, !1), e;
      case 1:
        return e = ye(e.type, !0), e;
      default:
        return "";
    }
  }
  function ke(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case de:
        return "Fragment";
      case ae:
        return "Portal";
      case xe:
        return "Profiler";
      case _e:
        return "StrictMode";
      case Ie:
        return "Suspense";
      case wt:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Wt:
        return (e.displayName || "Context") + ".Consumer";
      case Xe:
        return (e._context.displayName || "Context") + ".Provider";
      case Me:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ke:
        return t = e.displayName || null, t !== null ? t : ke(e.type) || "Memo";
      case ct:
        t = e._payload, e = e._init;
        try {
          return ke(e(t));
        } catch {
        }
    }
    return null;
  }
  function Ae(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ke(t);
      case 8:
        return t === _e ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function Ce(e) {
    switch (typeof e) {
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
  function Pe(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function rt(e) {
    var t = Pe(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, h = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(p) {
        i = "" + p, h.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(p) {
        i = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function nr(e) {
    e._valueTracker || (e._valueTracker = rt(e));
  }
  function Xt(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Pe(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function dn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function jr(e, t) {
    var n = t.checked;
    return X({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function R(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = Ce(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function $(e, t) {
    t = t.checked, t != null && me(e, "checked", t, !1);
  }
  function _(e, t) {
    $(e, t);
    var n = Ce(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? G(e, t.type, n) : t.hasOwnProperty("defaultValue") && G(e, t.type, Ce(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function L(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function G(e, t, n) {
    (t !== "number" || dn(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var te = Array.isArray;
  function Q(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Ce(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, i && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ce(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return X({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Z(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (te(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: Ce(n) };
  }
  function fe(e, t) {
    var n = Ce(t.value), i = Ce(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
  }
  function Fe(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ge(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function be(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ge(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var De, pe = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, i, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (De = De || document.createElement("div"), De.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = De.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Ue(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ye = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Nt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ye).forEach(function(e) {
    Nt.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Ye[t] = Ye[e];
    });
  });
  function Mt(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ye.hasOwnProperty(e) && Ye[e] ? ("" + t).trim() : t + "px";
  }
  function Dn(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, a = Mt(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var Li = X({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ri(e, t) {
    if (t) {
      if (Li[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Oi(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
  var Ii = null;
  function Ui(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Hi = null, Cr = null, Er = null;
  function Nc(e) {
    if (e = Es(e)) {
      if (typeof Hi != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Al(t), Hi(e.stateNode, e.type, t));
    }
  }
  function Mc(e) {
    Cr ? Er ? Er.push(e) : Er = [e] : Cr = e;
  }
  function _c() {
    if (Cr) {
      var e = Cr, t = Er;
      if (Er = Cr = null, Nc(e), t) for (e = 0; e < t.length; e++) Nc(t[e]);
    }
  }
  function Bc(e, t) {
    return e(t);
  }
  function Pc() {
  }
  var Vi = !1;
  function $c(e, t, n) {
    if (Vi) return e(t, n);
    Vi = !0;
    try {
      return Bc(e, t, n);
    } finally {
      Vi = !1, (Cr !== null || Er !== null) && (Pc(), _c());
    }
  }
  function rs(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = Al(n);
    if (i === null) return null;
    n = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
    return n;
  }
  var Yi = !1;
  if (x) try {
    var ss = {};
    Object.defineProperty(ss, "passive", { get: function() {
      Yi = !0;
    } }), window.addEventListener("test", ss, ss), window.removeEventListener("test", ss, ss);
  } catch {
    Yi = !1;
  }
  function s0(e, t, n, i, a, h, p, m, v) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (z) {
      this.onError(z);
    }
  }
  var ls = !1, sl = null, ll = !1, Qi = null, l0 = { onError: function(e) {
    ls = !0, sl = e;
  } };
  function i0(e, t, n, i, a, h, p, m, v) {
    ls = !1, sl = null, s0.apply(l0, arguments);
  }
  function o0(e, t, n, i, a, h, p, m, v) {
    if (i0.apply(this, arguments), ls) {
      if (ls) {
        var F = sl;
        ls = !1, sl = null;
      } else throw Error(o(198));
      ll || (ll = !0, Qi = F);
    }
  }
  function rr(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function zc(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Tc(e) {
    if (rr(e) !== e) throw Error(o(188));
  }
  function a0(e) {
    var t = e.alternate;
    if (!t) {
      if (t = rr(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var h = a.alternate;
      if (h === null) {
        if (i = a.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (a.child === h.child) {
        for (h = a.child; h; ) {
          if (h === n) return Tc(a), e;
          if (h === i) return Tc(a), t;
          h = h.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = a, i = h;
      else {
        for (var p = !1, m = a.child; m; ) {
          if (m === n) {
            p = !0, n = a, i = h;
            break;
          }
          if (m === i) {
            p = !0, i = a, n = h;
            break;
          }
          m = m.sibling;
        }
        if (!p) {
          for (m = h.child; m; ) {
            if (m === n) {
              p = !0, n = h, i = a;
              break;
            }
            if (m === i) {
              p = !0, i = h, n = a;
              break;
            }
            m = m.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== i) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Lc(e) {
    return e = a0(e), e !== null ? Rc(e) : null;
  }
  function Rc(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Rc(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Oc = l.unstable_scheduleCallback, Ic = l.unstable_cancelCallback, c0 = l.unstable_shouldYield, u0 = l.unstable_requestPaint, Ze = l.unstable_now, d0 = l.unstable_getCurrentPriorityLevel, Xi = l.unstable_ImmediatePriority, Uc = l.unstable_UserBlockingPriority, il = l.unstable_NormalPriority, h0 = l.unstable_LowPriority, Hc = l.unstable_IdlePriority, ol = null, nn = null;
  function f0(e) {
    if (nn && typeof nn.onCommitFiberRoot == "function") try {
      nn.onCommitFiberRoot(ol, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Kt = Math.clz32 ? Math.clz32 : g0, p0 = Math.log, x0 = Math.LN2;
  function g0(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (p0(e) / x0 | 0) | 0;
  }
  var al = 64, cl = 4194304;
  function is(e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function ul(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, a = e.suspendedLanes, h = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var m = p & ~a;
      m !== 0 ? i = is(m) : (h &= p, h !== 0 && (i = is(h)));
    } else p = n & ~a, p !== 0 ? i = is(p) : h !== 0 && (i = is(h));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, h = t & -t, a >= h || a === 16 && (h & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - Kt(t), a = 1 << n, i |= e[n], t &= ~a;
    return i;
  }
  function m0(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function y0(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, a = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var p = 31 - Kt(h), m = 1 << p, v = a[p];
      v === -1 ? ((m & n) === 0 || (m & i) !== 0) && (a[p] = m0(m, t)) : v <= t && (e.expiredLanes |= m), h &= ~m;
    }
  }
  function Ki(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Vc() {
    var e = al;
    return al <<= 1, (al & 4194240) === 0 && (al = 64), e;
  }
  function Gi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function os(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Kt(t), e[t] = n;
  }
  function v0(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - Kt(n), h = 1 << a;
      t[a] = 0, i[a] = -1, e[a] = -1, n &= ~h;
    }
  }
  function Zi(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - Kt(n), a = 1 << i;
      a & t | e[i] & t && (e[i] |= t), n &= ~a;
    }
  }
  var We = 0;
  function Yc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Qc, qi, Xc, Kc, Gc, Ji = !1, dl = [], Fn = null, Wn = null, Nn = null, as = /* @__PURE__ */ new Map(), cs = /* @__PURE__ */ new Map(), Mn = [], w0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Zc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Fn = null;
        break;
      case "dragenter":
      case "dragleave":
        Wn = null;
        break;
      case "mouseover":
      case "mouseout":
        Nn = null;
        break;
      case "pointerover":
      case "pointerout":
        as.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cs.delete(t.pointerId);
    }
  }
  function us(e, t, n, i, a, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: h, targetContainers: [a] }, t !== null && (t = Es(t), t !== null && qi(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function k0(e, t, n, i, a) {
    switch (t) {
      case "focusin":
        return Fn = us(Fn, e, t, n, i, a), !0;
      case "dragenter":
        return Wn = us(Wn, e, t, n, i, a), !0;
      case "mouseover":
        return Nn = us(Nn, e, t, n, i, a), !0;
      case "pointerover":
        var h = a.pointerId;
        return as.set(h, us(as.get(h) || null, e, t, n, i, a)), !0;
      case "gotpointercapture":
        return h = a.pointerId, cs.set(h, us(cs.get(h) || null, e, t, n, i, a)), !0;
    }
    return !1;
  }
  function qc(e) {
    var t = sr(e.target);
    if (t !== null) {
      var n = rr(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = zc(n), t !== null) {
            e.blockedOn = t, Gc(e.priority, function() {
              Xc(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function hl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = to(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        Ii = i, n.target.dispatchEvent(i), Ii = null;
      } else return t = Es(n), t !== null && qi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Jc(e, t, n) {
    hl(e) && n.delete(t);
  }
  function j0() {
    Ji = !1, Fn !== null && hl(Fn) && (Fn = null), Wn !== null && hl(Wn) && (Wn = null), Nn !== null && hl(Nn) && (Nn = null), as.forEach(Jc), cs.forEach(Jc);
  }
  function ds(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ji || (Ji = !0, l.unstable_scheduleCallback(l.unstable_NormalPriority, j0)));
  }
  function hs(e) {
    function t(a) {
      return ds(a, e);
    }
    if (0 < dl.length) {
      ds(dl[0], e);
      for (var n = 1; n < dl.length; n++) {
        var i = dl[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (Fn !== null && ds(Fn, e), Wn !== null && ds(Wn, e), Nn !== null && ds(Nn, e), as.forEach(t), cs.forEach(t), n = 0; n < Mn.length; n++) i = Mn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < Mn.length && (n = Mn[0], n.blockedOn === null); ) qc(n), n.blockedOn === null && Mn.shift();
  }
  var Sr = le.ReactCurrentBatchConfig, fl = !0;
  function C0(e, t, n, i) {
    var a = We, h = Sr.transition;
    Sr.transition = null;
    try {
      We = 1, eo(e, t, n, i);
    } finally {
      We = a, Sr.transition = h;
    }
  }
  function E0(e, t, n, i) {
    var a = We, h = Sr.transition;
    Sr.transition = null;
    try {
      We = 4, eo(e, t, n, i);
    } finally {
      We = a, Sr.transition = h;
    }
  }
  function eo(e, t, n, i) {
    if (fl) {
      var a = to(e, t, n, i);
      if (a === null) vo(e, t, i, pl, n), Zc(e, i);
      else if (k0(a, e, t, n, i)) i.stopPropagation();
      else if (Zc(e, i), t & 4 && -1 < w0.indexOf(e)) {
        for (; a !== null; ) {
          var h = Es(a);
          if (h !== null && Qc(h), h = to(e, t, n, i), h === null && vo(e, t, i, pl, n), h === a) break;
          a = h;
        }
        a !== null && i.stopPropagation();
      } else vo(e, t, i, null, n);
    }
  }
  var pl = null;
  function to(e, t, n, i) {
    if (pl = null, e = Ui(i), e = sr(e), e !== null) if (t = rr(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = zc(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return pl = e, null;
  }
  function eu(e) {
    switch (e) {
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
        return 1;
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
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (d0()) {
          case Xi:
            return 1;
          case Uc:
            return 4;
          case il:
          case h0:
            return 16;
          case Hc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var _n = null, no = null, xl = null;
  function tu() {
    if (xl) return xl;
    var e, t = no, n = t.length, i, a = "value" in _n ? _n.value : _n.textContent, h = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var p = n - e;
    for (i = 1; i <= p && t[n - i] === a[h - i]; i++) ;
    return xl = a.slice(e, 1 < i ? 1 - i : void 0);
  }
  function gl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ml() {
    return !0;
  }
  function nu() {
    return !1;
  }
  function _t(e) {
    function t(n, i, a, h, p) {
      this._reactName = n, this._targetInst = a, this.type = i, this.nativeEvent = h, this.target = p, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(h) : h[m]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? ml : nu, this.isPropagationStopped = nu, this;
    }
    return X(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ml);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ml);
    }, persist: function() {
    }, isPersistent: ml }), t;
  }
  var Ar = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ro = _t(Ar), fs = X({}, Ar, { view: 0, detail: 0 }), S0 = _t(fs), so, lo, ps, yl = X({}, fs, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: oo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ps && (ps && e.type === "mousemove" ? (so = e.screenX - ps.screenX, lo = e.screenY - ps.screenY) : lo = so = 0, ps = e), so);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : lo;
  } }), ru = _t(yl), A0 = X({}, yl, { dataTransfer: 0 }), b0 = _t(A0), D0 = X({}, fs, { relatedTarget: 0 }), io = _t(D0), F0 = X({}, Ar, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), W0 = _t(F0), N0 = X({}, Ar, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), M0 = _t(N0), _0 = X({}, Ar, { data: 0 }), su = _t(_0), B0 = {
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
  }, P0 = {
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
  }, $0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function z0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = $0[e]) ? !!t[e] : !1;
  }
  function oo() {
    return z0;
  }
  var T0 = X({}, fs, { key: function(e) {
    if (e.key) {
      var t = B0[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = gl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? P0[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: oo, charCode: function(e) {
    return e.type === "keypress" ? gl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? gl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), L0 = _t(T0), R0 = X({}, yl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), lu = _t(R0), O0 = X({}, fs, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: oo }), I0 = _t(O0), U0 = X({}, Ar, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), H0 = _t(U0), V0 = X({}, yl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Y0 = _t(V0), Q0 = [9, 13, 27, 32], ao = x && "CompositionEvent" in window, xs = null;
  x && "documentMode" in document && (xs = document.documentMode);
  var X0 = x && "TextEvent" in window && !xs, iu = x && (!ao || xs && 8 < xs && 11 >= xs), ou = " ", au = !1;
  function cu(e, t) {
    switch (e) {
      case "keyup":
        return Q0.indexOf(t.keyCode) !== -1;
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
  function uu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var br = !1;
  function K0(e, t) {
    switch (e) {
      case "compositionend":
        return uu(t);
      case "keypress":
        return t.which !== 32 ? null : (au = !0, ou);
      case "textInput":
        return e = t.data, e === ou && au ? null : e;
      default:
        return null;
    }
  }
  function G0(e, t) {
    if (br) return e === "compositionend" || !ao && cu(e, t) ? (e = tu(), xl = no = _n = null, br = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return iu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Z0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function du(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Z0[e.type] : t === "textarea";
  }
  function hu(e, t, n, i) {
    Mc(i), t = Cl(t, "onChange"), 0 < t.length && (n = new ro("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var gs = null, ms = null;
  function q0(e) {
    Wu(e, 0);
  }
  function vl(e) {
    var t = Mr(e);
    if (Xt(t)) return e;
  }
  function J0(e, t) {
    if (e === "change") return t;
  }
  var fu = !1;
  if (x) {
    var co;
    if (x) {
      var uo = "oninput" in document;
      if (!uo) {
        var pu = document.createElement("div");
        pu.setAttribute("oninput", "return;"), uo = typeof pu.oninput == "function";
      }
      co = uo;
    } else co = !1;
    fu = co && (!document.documentMode || 9 < document.documentMode);
  }
  function xu() {
    gs && (gs.detachEvent("onpropertychange", gu), ms = gs = null);
  }
  function gu(e) {
    if (e.propertyName === "value" && vl(ms)) {
      var t = [];
      hu(t, ms, e, Ui(e)), $c(q0, t);
    }
  }
  function ep(e, t, n) {
    e === "focusin" ? (xu(), gs = t, ms = n, gs.attachEvent("onpropertychange", gu)) : e === "focusout" && xu();
  }
  function tp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return vl(ms);
  }
  function np(e, t) {
    if (e === "click") return vl(t);
  }
  function rp(e, t) {
    if (e === "input" || e === "change") return vl(t);
  }
  function sp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Gt = typeof Object.is == "function" ? Object.is : sp;
  function ys(e, t) {
    if (Gt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var a = n[i];
      if (!g.call(t, a) || !Gt(e[a], t[a])) return !1;
    }
    return !0;
  }
  function mu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function yu(e, t) {
    var n = mu(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t) return { node: n, offset: t - e };
        e = i;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = mu(n);
    }
  }
  function vu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function wu() {
    for (var e = window, t = dn(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = dn(e.document);
    }
    return t;
  }
  function ho(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function lp(e) {
    var t = wu(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && vu(n.ownerDocument.documentElement, n)) {
      if (i !== null && ho(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, h = Math.min(i.start, a);
          i = i.end === void 0 ? h : Math.min(i.end, a), !e.extend && h > i && (a = i, i = h, h = a), a = yu(n, h);
          var p = yu(
            n,
            i
          );
          a && p && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), h > i ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var ip = x && "documentMode" in document && 11 >= document.documentMode, Dr = null, fo = null, vs = null, po = !1;
  function ku(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    po || Dr == null || Dr !== dn(i) || (i = Dr, "selectionStart" in i && ho(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), vs && ys(vs, i) || (vs = i, i = Cl(fo, "onSelect"), 0 < i.length && (t = new ro("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = Dr)));
  }
  function wl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Fr = { animationend: wl("Animation", "AnimationEnd"), animationiteration: wl("Animation", "AnimationIteration"), animationstart: wl("Animation", "AnimationStart"), transitionend: wl("Transition", "TransitionEnd") }, xo = {}, ju = {};
  x && (ju = document.createElement("div").style, "AnimationEvent" in window || (delete Fr.animationend.animation, delete Fr.animationiteration.animation, delete Fr.animationstart.animation), "TransitionEvent" in window || delete Fr.transitionend.transition);
  function kl(e) {
    if (xo[e]) return xo[e];
    if (!Fr[e]) return e;
    var t = Fr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ju) return xo[e] = t[n];
    return e;
  }
  var Cu = kl("animationend"), Eu = kl("animationiteration"), Su = kl("animationstart"), Au = kl("transitionend"), bu = /* @__PURE__ */ new Map(), Du = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Bn(e, t) {
    bu.set(e, t), u(t, [e]);
  }
  for (var go = 0; go < Du.length; go++) {
    var mo = Du[go], op = mo.toLowerCase(), ap = mo[0].toUpperCase() + mo.slice(1);
    Bn(op, "on" + ap);
  }
  Bn(Cu, "onAnimationEnd"), Bn(Eu, "onAnimationIteration"), Bn(Su, "onAnimationStart"), Bn("dblclick", "onDoubleClick"), Bn("focusin", "onFocus"), Bn("focusout", "onBlur"), Bn(Au, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), u("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), u("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), u("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), u("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), u("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ws = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), cp = new Set("cancel close invalid load scroll toggle".split(" ").concat(ws));
  function Fu(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, o0(i, t, void 0, e), e.currentTarget = null;
  }
  function Wu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], a = i.event;
      i = i.listeners;
      e: {
        var h = void 0;
        if (t) for (var p = i.length - 1; 0 <= p; p--) {
          var m = i[p], v = m.instance, F = m.currentTarget;
          if (m = m.listener, v !== h && a.isPropagationStopped()) break e;
          Fu(a, m, F), h = v;
        }
        else for (p = 0; p < i.length; p++) {
          if (m = i[p], v = m.instance, F = m.currentTarget, m = m.listener, v !== h && a.isPropagationStopped()) break e;
          Fu(a, m, F), h = v;
        }
      }
    }
    if (ll) throw e = Qi, ll = !1, Qi = null, e;
  }
  function ze(e, t) {
    var n = t[So];
    n === void 0 && (n = t[So] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Nu(t, e, 2, !1), n.add(i));
  }
  function yo(e, t, n) {
    var i = 0;
    t && (i |= 4), Nu(n, e, i, t);
  }
  var jl = "_reactListening" + Math.random().toString(36).slice(2);
  function ks(e) {
    if (!e[jl]) {
      e[jl] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (cp.has(n) || yo(n, !1, e), yo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[jl] || (t[jl] = !0, yo("selectionchange", !1, t));
    }
  }
  function Nu(e, t, n, i) {
    switch (eu(t)) {
      case 1:
        var a = C0;
        break;
      case 4:
        a = E0;
        break;
      default:
        a = eo;
    }
    n = a.bind(null, t, n, e), a = void 0, !Yi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), i ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function vo(e, t, n, i, a) {
    var h = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var p = i.tag;
      if (p === 3 || p === 4) {
        var m = i.stateNode.containerInfo;
        if (m === a || m.nodeType === 8 && m.parentNode === a) break;
        if (p === 4) for (p = i.return; p !== null; ) {
          var v = p.tag;
          if ((v === 3 || v === 4) && (v = p.stateNode.containerInfo, v === a || v.nodeType === 8 && v.parentNode === a)) return;
          p = p.return;
        }
        for (; m !== null; ) {
          if (p = sr(m), p === null) return;
          if (v = p.tag, v === 5 || v === 6) {
            i = h = p;
            continue e;
          }
          m = m.parentNode;
        }
      }
      i = i.return;
    }
    $c(function() {
      var F = h, z = Ui(n), T = [];
      e: {
        var P = bu.get(e);
        if (P !== void 0) {
          var V = ro, J = e;
          switch (e) {
            case "keypress":
              if (gl(n) === 0) break e;
            case "keydown":
            case "keyup":
              V = L0;
              break;
            case "focusin":
              J = "focus", V = io;
              break;
            case "focusout":
              J = "blur", V = io;
              break;
            case "beforeblur":
            case "afterblur":
              V = io;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              V = ru;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = b0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = I0;
              break;
            case Cu:
            case Eu:
            case Su:
              V = W0;
              break;
            case Au:
              V = H0;
              break;
            case "scroll":
              V = S0;
              break;
            case "wheel":
              V = Y0;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = M0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = lu;
          }
          var ne = (t & 4) !== 0, qe = !ne && e === "scroll", S = ne ? P !== null ? P + "Capture" : null : P;
          ne = [];
          for (var j = F, b; j !== null; ) {
            b = j;
            var O = b.stateNode;
            if (b.tag === 5 && O !== null && (b = O, S !== null && (O = rs(j, S), O != null && ne.push(js(j, O, b)))), qe) break;
            j = j.return;
          }
          0 < ne.length && (P = new V(P, J, null, n, z), T.push({ event: P, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (P = e === "mouseover" || e === "pointerover", V = e === "mouseout" || e === "pointerout", P && n !== Ii && (J = n.relatedTarget || n.fromElement) && (sr(J) || J[hn])) break e;
          if ((V || P) && (P = z.window === z ? z : (P = z.ownerDocument) ? P.defaultView || P.parentWindow : window, V ? (J = n.relatedTarget || n.toElement, V = F, J = J ? sr(J) : null, J !== null && (qe = rr(J), J !== qe || J.tag !== 5 && J.tag !== 6) && (J = null)) : (V = null, J = F), V !== J)) {
            if (ne = ru, O = "onMouseLeave", S = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (ne = lu, O = "onPointerLeave", S = "onPointerEnter", j = "pointer"), qe = V == null ? P : Mr(V), b = J == null ? P : Mr(J), P = new ne(O, j + "leave", V, n, z), P.target = qe, P.relatedTarget = b, O = null, sr(z) === F && (ne = new ne(S, j + "enter", J, n, z), ne.target = b, ne.relatedTarget = qe, O = ne), qe = O, V && J) t: {
              for (ne = V, S = J, j = 0, b = ne; b; b = Wr(b)) j++;
              for (b = 0, O = S; O; O = Wr(O)) b++;
              for (; 0 < j - b; ) ne = Wr(ne), j--;
              for (; 0 < b - j; ) S = Wr(S), b--;
              for (; j--; ) {
                if (ne === S || S !== null && ne === S.alternate) break t;
                ne = Wr(ne), S = Wr(S);
              }
              ne = null;
            }
            else ne = null;
            V !== null && Mu(T, P, V, ne, !1), J !== null && qe !== null && Mu(T, qe, J, ne, !0);
          }
        }
        e: {
          if (P = F ? Mr(F) : window, V = P.nodeName && P.nodeName.toLowerCase(), V === "select" || V === "input" && P.type === "file") var se = J0;
          else if (du(P)) if (fu) se = rp;
          else {
            se = tp;
            var ie = ep;
          }
          else (V = P.nodeName) && V.toLowerCase() === "input" && (P.type === "checkbox" || P.type === "radio") && (se = np);
          if (se && (se = se(e, F))) {
            hu(T, se, n, z);
            break e;
          }
          ie && ie(e, P, F), e === "focusout" && (ie = P._wrapperState) && ie.controlled && P.type === "number" && G(P, "number", P.value);
        }
        switch (ie = F ? Mr(F) : window, e) {
          case "focusin":
            (du(ie) || ie.contentEditable === "true") && (Dr = ie, fo = F, vs = null);
            break;
          case "focusout":
            vs = fo = Dr = null;
            break;
          case "mousedown":
            po = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            po = !1, ku(T, n, z);
            break;
          case "selectionchange":
            if (ip) break;
          case "keydown":
          case "keyup":
            ku(T, n, z);
        }
        var oe;
        if (ao) e: {
          switch (e) {
            case "compositionstart":
              var he = "onCompositionStart";
              break e;
            case "compositionend":
              he = "onCompositionEnd";
              break e;
            case "compositionupdate":
              he = "onCompositionUpdate";
              break e;
          }
          he = void 0;
        }
        else br ? cu(e, n) && (he = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (he = "onCompositionStart");
        he && (iu && n.locale !== "ko" && (br || he !== "onCompositionStart" ? he === "onCompositionEnd" && br && (oe = tu()) : (_n = z, no = "value" in _n ? _n.value : _n.textContent, br = !0)), ie = Cl(F, he), 0 < ie.length && (he = new su(he, e, null, n, z), T.push({ event: he, listeners: ie }), oe ? he.data = oe : (oe = uu(n), oe !== null && (he.data = oe)))), (oe = X0 ? K0(e, n) : G0(e, n)) && (F = Cl(F, "onBeforeInput"), 0 < F.length && (z = new su("onBeforeInput", "beforeinput", null, n, z), T.push({ event: z, listeners: F }), z.data = oe));
      }
      Wu(T, t);
    });
  }
  function js(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Cl(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var a = e, h = a.stateNode;
      a.tag === 5 && h !== null && (a = h, h = rs(e, n), h != null && i.unshift(js(e, h, a)), h = rs(e, t), h != null && i.push(js(e, h, a))), e = e.return;
    }
    return i;
  }
  function Wr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Mu(e, t, n, i, a) {
    for (var h = t._reactName, p = []; n !== null && n !== i; ) {
      var m = n, v = m.alternate, F = m.stateNode;
      if (v !== null && v === i) break;
      m.tag === 5 && F !== null && (m = F, a ? (v = rs(n, h), v != null && p.unshift(js(n, v, m))) : a || (v = rs(n, h), v != null && p.push(js(n, v, m)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var up = /\r\n?/g, dp = /\u0000|\uFFFD/g;
  function _u(e) {
    return (typeof e == "string" ? e : "" + e).replace(up, `
`).replace(dp, "");
  }
  function El(e, t, n) {
    if (t = _u(t), _u(e) !== t && n) throw Error(o(425));
  }
  function Sl() {
  }
  var wo = null, ko = null;
  function jo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Co = typeof setTimeout == "function" ? setTimeout : void 0, hp = typeof clearTimeout == "function" ? clearTimeout : void 0, Bu = typeof Promise == "function" ? Promise : void 0, fp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bu < "u" ? function(e) {
    return Bu.resolve(null).then(e).catch(pp);
  } : Co;
  function pp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Eo(e, t) {
    var n = t, i = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (i === 0) {
          e.removeChild(a), hs(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = a;
    } while (n);
    hs(t);
  }
  function Pn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Pu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Nr = Math.random().toString(36).slice(2), rn = "__reactFiber$" + Nr, Cs = "__reactProps$" + Nr, hn = "__reactContainer$" + Nr, So = "__reactEvents$" + Nr, xp = "__reactListeners$" + Nr, gp = "__reactHandles$" + Nr;
  function sr(e) {
    var t = e[rn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[hn] || n[rn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Pu(e); e !== null; ) {
          if (n = e[rn]) return n;
          e = Pu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Es(e) {
    return e = e[rn] || e[hn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Mr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Al(e) {
    return e[Cs] || null;
  }
  var Ao = [], _r = -1;
  function $n(e) {
    return { current: e };
  }
  function Te(e) {
    0 > _r || (e.current = Ao[_r], Ao[_r] = null, _r--);
  }
  function $e(e, t) {
    _r++, Ao[_r] = e.current, e.current = t;
  }
  var zn = {}, ht = $n(zn), kt = $n(!1), lr = zn;
  function Br(e, t) {
    var n = e.type.contextTypes;
    if (!n) return zn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var a = {}, h;
    for (h in n) a[h] = t[h];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function jt(e) {
    return e = e.childContextTypes, e != null;
  }
  function bl() {
    Te(kt), Te(ht);
  }
  function $u(e, t, n) {
    if (ht.current !== zn) throw Error(o(168));
    $e(ht, t), $e(kt, n);
  }
  function zu(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var a in i) if (!(a in t)) throw Error(o(108, Ae(e) || "Unknown", a));
    return X({}, n, i);
  }
  function Dl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || zn, lr = ht.current, $e(ht, e), $e(kt, kt.current), !0;
  }
  function Tu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = zu(e, t, lr), i.__reactInternalMemoizedMergedChildContext = e, Te(kt), Te(ht), $e(ht, e)) : Te(kt), $e(kt, n);
  }
  var fn = null, Fl = !1, bo = !1;
  function Lu(e) {
    fn === null ? fn = [e] : fn.push(e);
  }
  function mp(e) {
    Fl = !0, Lu(e);
  }
  function Tn() {
    if (!bo && fn !== null) {
      bo = !0;
      var e = 0, t = We;
      try {
        var n = fn;
        for (We = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        fn = null, Fl = !1;
      } catch (a) {
        throw fn !== null && (fn = fn.slice(e + 1)), Oc(Xi, Tn), a;
      } finally {
        We = t, bo = !1;
      }
    }
    return null;
  }
  var Pr = [], $r = 0, Wl = null, Nl = 0, Lt = [], Rt = 0, ir = null, pn = 1, xn = "";
  function or(e, t) {
    Pr[$r++] = Nl, Pr[$r++] = Wl, Wl = e, Nl = t;
  }
  function Ru(e, t, n) {
    Lt[Rt++] = pn, Lt[Rt++] = xn, Lt[Rt++] = ir, ir = e;
    var i = pn;
    e = xn;
    var a = 32 - Kt(i) - 1;
    i &= ~(1 << a), n += 1;
    var h = 32 - Kt(t) + a;
    if (30 < h) {
      var p = a - a % 5;
      h = (i & (1 << p) - 1).toString(32), i >>= p, a -= p, pn = 1 << 32 - Kt(t) + a | n << a | i, xn = h + e;
    } else pn = 1 << h | n << a | i, xn = e;
  }
  function Do(e) {
    e.return !== null && (or(e, 1), Ru(e, 1, 0));
  }
  function Fo(e) {
    for (; e === Wl; ) Wl = Pr[--$r], Pr[$r] = null, Nl = Pr[--$r], Pr[$r] = null;
    for (; e === ir; ) ir = Lt[--Rt], Lt[Rt] = null, xn = Lt[--Rt], Lt[Rt] = null, pn = Lt[--Rt], Lt[Rt] = null;
  }
  var Bt = null, Pt = null, Le = !1, Zt = null;
  function Ou(e, t) {
    var n = Ht(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Iu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Bt = e, Pt = Pn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Bt = e, Pt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ir !== null ? { id: pn, overflow: xn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ht(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Bt = e, Pt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Wo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function No(e) {
    if (Le) {
      var t = Pt;
      if (t) {
        var n = t;
        if (!Iu(e, t)) {
          if (Wo(e)) throw Error(o(418));
          t = Pn(n.nextSibling);
          var i = Bt;
          t && Iu(e, t) ? Ou(i, n) : (e.flags = e.flags & -4097 | 2, Le = !1, Bt = e);
        }
      } else {
        if (Wo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Le = !1, Bt = e;
      }
    }
  }
  function Uu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Bt = e;
  }
  function Ml(e) {
    if (e !== Bt) return !1;
    if (!Le) return Uu(e), Le = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !jo(e.type, e.memoizedProps)), t && (t = Pt)) {
      if (Wo(e)) throw Hu(), Error(o(418));
      for (; t; ) Ou(e, t), t = Pn(t.nextSibling);
    }
    if (Uu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Pt = Pn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Pt = null;
      }
    } else Pt = Bt ? Pn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hu() {
    for (var e = Pt; e; ) e = Pn(e.nextSibling);
  }
  function zr() {
    Pt = Bt = null, Le = !1;
  }
  function Mo(e) {
    Zt === null ? Zt = [e] : Zt.push(e);
  }
  var yp = le.ReactCurrentBatchConfig;
  function Ss(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var i = n.stateNode;
        }
        if (!i) throw Error(o(147, e));
        var a = i, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(p) {
          var m = a.refs;
          p === null ? delete m[h] : m[h] = p;
        }, t._stringRef = h, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function _l(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Vu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Yu(e) {
    function t(S, j) {
      if (e) {
        var b = S.deletions;
        b === null ? (S.deletions = [j], S.flags |= 16) : b.push(j);
      }
    }
    function n(S, j) {
      if (!e) return null;
      for (; j !== null; ) t(S, j), j = j.sibling;
      return null;
    }
    function i(S, j) {
      for (S = /* @__PURE__ */ new Map(); j !== null; ) j.key !== null ? S.set(j.key, j) : S.set(j.index, j), j = j.sibling;
      return S;
    }
    function a(S, j) {
      return S = Yn(S, j), S.index = 0, S.sibling = null, S;
    }
    function h(S, j, b) {
      return S.index = b, e ? (b = S.alternate, b !== null ? (b = b.index, b < j ? (S.flags |= 2, j) : b) : (S.flags |= 2, j)) : (S.flags |= 1048576, j);
    }
    function p(S) {
      return e && S.alternate === null && (S.flags |= 2), S;
    }
    function m(S, j, b, O) {
      return j === null || j.tag !== 6 ? (j = Ca(b, S.mode, O), j.return = S, j) : (j = a(j, b), j.return = S, j);
    }
    function v(S, j, b, O) {
      var se = b.type;
      return se === de ? z(S, j, b.props.children, O, b.key) : j !== null && (j.elementType === se || typeof se == "object" && se !== null && se.$$typeof === ct && Vu(se) === j.type) ? (O = a(j, b.props), O.ref = Ss(S, j, b), O.return = S, O) : (O = ri(b.type, b.key, b.props, null, S.mode, O), O.ref = Ss(S, j, b), O.return = S, O);
    }
    function F(S, j, b, O) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== b.containerInfo || j.stateNode.implementation !== b.implementation ? (j = Ea(b, S.mode, O), j.return = S, j) : (j = a(j, b.children || []), j.return = S, j);
    }
    function z(S, j, b, O, se) {
      return j === null || j.tag !== 7 ? (j = xr(b, S.mode, O, se), j.return = S, j) : (j = a(j, b), j.return = S, j);
    }
    function T(S, j, b) {
      if (typeof j == "string" && j !== "" || typeof j == "number") return j = Ca("" + j, S.mode, b), j.return = S, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case H:
            return b = ri(j.type, j.key, j.props, null, S.mode, b), b.ref = Ss(S, null, j), b.return = S, b;
          case ae:
            return j = Ea(j, S.mode, b), j.return = S, j;
          case ct:
            var O = j._init;
            return T(S, O(j._payload), b);
        }
        if (te(j) || re(j)) return j = xr(j, S.mode, b, null), j.return = S, j;
        _l(S, j);
      }
      return null;
    }
    function P(S, j, b, O) {
      var se = j !== null ? j.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number") return se !== null ? null : m(S, j, "" + b, O);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case H:
            return b.key === se ? v(S, j, b, O) : null;
          case ae:
            return b.key === se ? F(S, j, b, O) : null;
          case ct:
            return se = b._init, P(
              S,
              j,
              se(b._payload),
              O
            );
        }
        if (te(b) || re(b)) return se !== null ? null : z(S, j, b, O, null);
        _l(S, b);
      }
      return null;
    }
    function V(S, j, b, O, se) {
      if (typeof O == "string" && O !== "" || typeof O == "number") return S = S.get(b) || null, m(j, S, "" + O, se);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case H:
            return S = S.get(O.key === null ? b : O.key) || null, v(j, S, O, se);
          case ae:
            return S = S.get(O.key === null ? b : O.key) || null, F(j, S, O, se);
          case ct:
            var ie = O._init;
            return V(S, j, b, ie(O._payload), se);
        }
        if (te(O) || re(O)) return S = S.get(b) || null, z(j, S, O, se, null);
        _l(j, O);
      }
      return null;
    }
    function J(S, j, b, O) {
      for (var se = null, ie = null, oe = j, he = j = 0, at = null; oe !== null && he < b.length; he++) {
        oe.index > he ? (at = oe, oe = null) : at = oe.sibling;
        var Ee = P(S, oe, b[he], O);
        if (Ee === null) {
          oe === null && (oe = at);
          break;
        }
        e && oe && Ee.alternate === null && t(S, oe), j = h(Ee, j, he), ie === null ? se = Ee : ie.sibling = Ee, ie = Ee, oe = at;
      }
      if (he === b.length) return n(S, oe), Le && or(S, he), se;
      if (oe === null) {
        for (; he < b.length; he++) oe = T(S, b[he], O), oe !== null && (j = h(oe, j, he), ie === null ? se = oe : ie.sibling = oe, ie = oe);
        return Le && or(S, he), se;
      }
      for (oe = i(S, oe); he < b.length; he++) at = V(oe, S, he, b[he], O), at !== null && (e && at.alternate !== null && oe.delete(at.key === null ? he : at.key), j = h(at, j, he), ie === null ? se = at : ie.sibling = at, ie = at);
      return e && oe.forEach(function(Qn) {
        return t(S, Qn);
      }), Le && or(S, he), se;
    }
    function ne(S, j, b, O) {
      var se = re(b);
      if (typeof se != "function") throw Error(o(150));
      if (b = se.call(b), b == null) throw Error(o(151));
      for (var ie = se = null, oe = j, he = j = 0, at = null, Ee = b.next(); oe !== null && !Ee.done; he++, Ee = b.next()) {
        oe.index > he ? (at = oe, oe = null) : at = oe.sibling;
        var Qn = P(S, oe, Ee.value, O);
        if (Qn === null) {
          oe === null && (oe = at);
          break;
        }
        e && oe && Qn.alternate === null && t(S, oe), j = h(Qn, j, he), ie === null ? se = Qn : ie.sibling = Qn, ie = Qn, oe = at;
      }
      if (Ee.done) return n(
        S,
        oe
      ), Le && or(S, he), se;
      if (oe === null) {
        for (; !Ee.done; he++, Ee = b.next()) Ee = T(S, Ee.value, O), Ee !== null && (j = h(Ee, j, he), ie === null ? se = Ee : ie.sibling = Ee, ie = Ee);
        return Le && or(S, he), se;
      }
      for (oe = i(S, oe); !Ee.done; he++, Ee = b.next()) Ee = V(oe, S, he, Ee.value, O), Ee !== null && (e && Ee.alternate !== null && oe.delete(Ee.key === null ? he : Ee.key), j = h(Ee, j, he), ie === null ? se = Ee : ie.sibling = Ee, ie = Ee);
      return e && oe.forEach(function(Zp) {
        return t(S, Zp);
      }), Le && or(S, he), se;
    }
    function qe(S, j, b, O) {
      if (typeof b == "object" && b !== null && b.type === de && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case H:
            e: {
              for (var se = b.key, ie = j; ie !== null; ) {
                if (ie.key === se) {
                  if (se = b.type, se === de) {
                    if (ie.tag === 7) {
                      n(S, ie.sibling), j = a(ie, b.props.children), j.return = S, S = j;
                      break e;
                    }
                  } else if (ie.elementType === se || typeof se == "object" && se !== null && se.$$typeof === ct && Vu(se) === ie.type) {
                    n(S, ie.sibling), j = a(ie, b.props), j.ref = Ss(S, ie, b), j.return = S, S = j;
                    break e;
                  }
                  n(S, ie);
                  break;
                } else t(S, ie);
                ie = ie.sibling;
              }
              b.type === de ? (j = xr(b.props.children, S.mode, O, b.key), j.return = S, S = j) : (O = ri(b.type, b.key, b.props, null, S.mode, O), O.ref = Ss(S, j, b), O.return = S, S = O);
            }
            return p(S);
          case ae:
            e: {
              for (ie = b.key; j !== null; ) {
                if (j.key === ie) if (j.tag === 4 && j.stateNode.containerInfo === b.containerInfo && j.stateNode.implementation === b.implementation) {
                  n(S, j.sibling), j = a(j, b.children || []), j.return = S, S = j;
                  break e;
                } else {
                  n(S, j);
                  break;
                }
                else t(S, j);
                j = j.sibling;
              }
              j = Ea(b, S.mode, O), j.return = S, S = j;
            }
            return p(S);
          case ct:
            return ie = b._init, qe(S, j, ie(b._payload), O);
        }
        if (te(b)) return J(S, j, b, O);
        if (re(b)) return ne(S, j, b, O);
        _l(S, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" ? (b = "" + b, j !== null && j.tag === 6 ? (n(S, j.sibling), j = a(j, b), j.return = S, S = j) : (n(S, j), j = Ca(b, S.mode, O), j.return = S, S = j), p(S)) : n(S, j);
    }
    return qe;
  }
  var Tr = Yu(!0), Qu = Yu(!1), Bl = $n(null), Pl = null, Lr = null, _o = null;
  function Bo() {
    _o = Lr = Pl = null;
  }
  function Po(e) {
    var t = Bl.current;
    Te(Bl), e._currentValue = t;
  }
  function $o(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Rr(e, t) {
    Pl = e, _o = Lr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ct = !0), e.firstContext = null);
  }
  function Ot(e) {
    var t = e._currentValue;
    if (_o !== e) if (e = { context: e, memoizedValue: t, next: null }, Lr === null) {
      if (Pl === null) throw Error(o(308));
      Lr = e, Pl.dependencies = { lanes: 0, firstContext: e };
    } else Lr = Lr.next = e;
    return t;
  }
  var ar = null;
  function zo(e) {
    ar === null ? ar = [e] : ar.push(e);
  }
  function Xu(e, t, n, i) {
    var a = t.interleaved;
    return a === null ? (n.next = n, zo(t)) : (n.next = a.next, a.next = n), t.interleaved = n, gn(e, i);
  }
  function gn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Ln = !1;
  function To(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ku(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function mn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Rn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (je & 2) !== 0) {
      var a = i.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), i.pending = t, gn(e, n);
    }
    return a = i.interleaved, a === null ? (t.next = t, zo(i)) : (t.next = a.next, a.next = t), i.interleaved = t, gn(e, n);
  }
  function $l(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Zi(e, n);
    }
  }
  function Gu(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var a = null, h = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          h === null ? a = h = p : h = h.next = p, n = n.next;
        } while (n !== null);
        h === null ? a = h = t : h = h.next = t;
      } else a = h = t;
      n = { baseState: i.baseState, firstBaseUpdate: a, lastBaseUpdate: h, shared: i.shared, effects: i.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function zl(e, t, n, i) {
    var a = e.updateQueue;
    Ln = !1;
    var h = a.firstBaseUpdate, p = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var v = m, F = v.next;
      v.next = null, p === null ? h = F : p.next = F, p = v;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, m = z.lastBaseUpdate, m !== p && (m === null ? z.firstBaseUpdate = F : m.next = F, z.lastBaseUpdate = v));
    }
    if (h !== null) {
      var T = a.baseState;
      p = 0, z = F = v = null, m = h;
      do {
        var P = m.lane, V = m.eventTime;
        if ((i & P) === P) {
          z !== null && (z = z.next = {
            eventTime: V,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var J = e, ne = m;
            switch (P = t, V = n, ne.tag) {
              case 1:
                if (J = ne.payload, typeof J == "function") {
                  T = J.call(V, T, P);
                  break e;
                }
                T = J;
                break e;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = ne.payload, P = typeof J == "function" ? J.call(V, T, P) : J, P == null) break e;
                T = X({}, T, P);
                break e;
              case 2:
                Ln = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, P = a.effects, P === null ? a.effects = [m] : P.push(m));
        } else V = { eventTime: V, lane: P, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, z === null ? (F = z = V, v = T) : z = z.next = V, p |= P;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null) break;
          P = m, m = P.next, P.next = null, a.lastBaseUpdate = P, a.shared.pending = null;
        }
      } while (!0);
      if (z === null && (v = T), a.baseState = v, a.firstBaseUpdate = F, a.lastBaseUpdate = z, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          p |= a.lane, a = a.next;
        while (a !== t);
      } else h === null && (a.shared.lanes = 0);
      dr |= p, e.lanes = p, e.memoizedState = T;
    }
  }
  function Zu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], a = i.callback;
      if (a !== null) {
        if (i.callback = null, i = n, typeof a != "function") throw Error(o(191, a));
        a.call(i);
      }
    }
  }
  var As = {}, sn = $n(As), bs = $n(As), Ds = $n(As);
  function cr(e) {
    if (e === As) throw Error(o(174));
    return e;
  }
  function Lo(e, t) {
    switch ($e(Ds, t), $e(bs, e), $e(sn, As), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : be(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = be(t, e);
    }
    Te(sn), $e(sn, t);
  }
  function Or() {
    Te(sn), Te(bs), Te(Ds);
  }
  function qu(e) {
    cr(Ds.current);
    var t = cr(sn.current), n = be(t, e.type);
    t !== n && ($e(bs, e), $e(sn, n));
  }
  function Ro(e) {
    bs.current === e && (Te(sn), Te(bs));
  }
  var He = $n(0);
  function Tl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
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
  var Oo = [];
  function Io() {
    for (var e = 0; e < Oo.length; e++) Oo[e]._workInProgressVersionPrimary = null;
    Oo.length = 0;
  }
  var Ll = le.ReactCurrentDispatcher, Uo = le.ReactCurrentBatchConfig, ur = 0, Ve = null, st = null, it = null, Rl = !1, Fs = !1, Ws = 0, vp = 0;
  function ft() {
    throw Error(o(321));
  }
  function Ho(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Gt(e[n], t[n])) return !1;
    return !0;
  }
  function Vo(e, t, n, i, a, h) {
    if (ur = h, Ve = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ll.current = e === null || e.memoizedState === null ? Cp : Ep, e = n(i, a), Fs) {
      h = 0;
      do {
        if (Fs = !1, Ws = 0, 25 <= h) throw Error(o(301));
        h += 1, it = st = null, t.updateQueue = null, Ll.current = Sp, e = n(i, a);
      } while (Fs);
    }
    if (Ll.current = Ul, t = st !== null && st.next !== null, ur = 0, it = st = Ve = null, Rl = !1, t) throw Error(o(300));
    return e;
  }
  function Yo() {
    var e = Ws !== 0;
    return Ws = 0, e;
  }
  function ln() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return it === null ? Ve.memoizedState = it = e : it = it.next = e, it;
  }
  function It() {
    if (st === null) {
      var e = Ve.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = st.next;
    var t = it === null ? Ve.memoizedState : it.next;
    if (t !== null) it = t, st = e;
    else {
      if (e === null) throw Error(o(310));
      st = e, e = { memoizedState: st.memoizedState, baseState: st.baseState, baseQueue: st.baseQueue, queue: st.queue, next: null }, it === null ? Ve.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function Ns(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Qo(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = st, a = i.baseQueue, h = n.pending;
    if (h !== null) {
      if (a !== null) {
        var p = a.next;
        a.next = h.next, h.next = p;
      }
      i.baseQueue = a = h, n.pending = null;
    }
    if (a !== null) {
      h = a.next, i = i.baseState;
      var m = p = null, v = null, F = h;
      do {
        var z = F.lane;
        if ((ur & z) === z) v !== null && (v = v.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), i = F.hasEagerState ? F.eagerState : e(i, F.action);
        else {
          var T = {
            lane: z,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          v === null ? (m = v = T, p = i) : v = v.next = T, Ve.lanes |= z, dr |= z;
        }
        F = F.next;
      } while (F !== null && F !== h);
      v === null ? p = i : v.next = m, Gt(i, t.memoizedState) || (Ct = !0), t.memoizedState = i, t.baseState = p, t.baseQueue = v, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        h = a.lane, Ve.lanes |= h, dr |= h, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Xo(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, a = n.pending, h = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var p = a = a.next;
      do
        h = e(h, p.action), p = p.next;
      while (p !== a);
      Gt(h, t.memoizedState) || (Ct = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), n.lastRenderedState = h;
    }
    return [h, i];
  }
  function Ju() {
  }
  function ed(e, t) {
    var n = Ve, i = It(), a = t(), h = !Gt(i.memoizedState, a);
    if (h && (i.memoizedState = a, Ct = !0), i = i.queue, Ko(rd.bind(null, n, i, e), [e]), i.getSnapshot !== t || h || it !== null && it.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ms(9, nd.bind(null, n, i, a, t), void 0, null), ot === null) throw Error(o(349));
      (ur & 30) !== 0 || td(n, t, a);
    }
    return a;
  }
  function td(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ve.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ve.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function nd(e, t, n, i) {
    t.value = n, t.getSnapshot = i, sd(t) && ld(e);
  }
  function rd(e, t, n) {
    return n(function() {
      sd(t) && ld(e);
    });
  }
  function sd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Gt(e, n);
    } catch {
      return !0;
    }
  }
  function ld(e) {
    var t = gn(e, 1);
    t !== null && tn(t, e, 1, -1);
  }
  function id(e) {
    var t = ln();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ns, lastRenderedState: e }, t.queue = e, e = e.dispatch = jp.bind(null, Ve, e), [t.memoizedState, e];
  }
  function Ms(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = Ve.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ve.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function od() {
    return It().memoizedState;
  }
  function Ol(e, t, n, i) {
    var a = ln();
    Ve.flags |= e, a.memoizedState = Ms(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function Il(e, t, n, i) {
    var a = It();
    i = i === void 0 ? null : i;
    var h = void 0;
    if (st !== null) {
      var p = st.memoizedState;
      if (h = p.destroy, i !== null && Ho(i, p.deps)) {
        a.memoizedState = Ms(t, n, h, i);
        return;
      }
    }
    Ve.flags |= e, a.memoizedState = Ms(1 | t, n, h, i);
  }
  function ad(e, t) {
    return Ol(8390656, 8, e, t);
  }
  function Ko(e, t) {
    return Il(2048, 8, e, t);
  }
  function cd(e, t) {
    return Il(4, 2, e, t);
  }
  function ud(e, t) {
    return Il(4, 4, e, t);
  }
  function dd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function hd(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Il(4, 4, dd.bind(null, t, e), n);
  }
  function Go() {
  }
  function fd(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Ho(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function pd(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Ho(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function xd(e, t, n) {
    return (ur & 21) === 0 ? (e.baseState && (e.baseState = !1, Ct = !0), e.memoizedState = n) : (Gt(n, t) || (n = Vc(), Ve.lanes |= n, dr |= n, e.baseState = !0), t);
  }
  function wp(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Uo.transition;
    Uo.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Uo.transition = i;
    }
  }
  function gd() {
    return It().memoizedState;
  }
  function kp(e, t, n) {
    var i = Hn(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, md(e)) yd(t, n);
    else if (n = Xu(e, t, n, i), n !== null) {
      var a = mt();
      tn(n, e, i, a), vd(n, t, i);
    }
  }
  function jp(e, t, n) {
    var i = Hn(e), a = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (md(e)) yd(t, a);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var p = t.lastRenderedState, m = h(p, n);
        if (a.hasEagerState = !0, a.eagerState = m, Gt(m, p)) {
          var v = t.interleaved;
          v === null ? (a.next = a, zo(t)) : (a.next = v.next, v.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = Xu(e, t, a, i), n !== null && (a = mt(), tn(n, e, i, a), vd(n, t, i));
    }
  }
  function md(e) {
    var t = e.alternate;
    return e === Ve || t !== null && t === Ve;
  }
  function yd(e, t) {
    Fs = Rl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function vd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Zi(e, n);
    }
  }
  var Ul = { readContext: Ot, useCallback: ft, useContext: ft, useEffect: ft, useImperativeHandle: ft, useInsertionEffect: ft, useLayoutEffect: ft, useMemo: ft, useReducer: ft, useRef: ft, useState: ft, useDebugValue: ft, useDeferredValue: ft, useTransition: ft, useMutableSource: ft, useSyncExternalStore: ft, useId: ft, unstable_isNewReconciler: !1 }, Cp = { readContext: Ot, useCallback: function(e, t) {
    return ln().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Ot, useEffect: ad, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ol(
      4194308,
      4,
      dd.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Ol(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Ol(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = ln();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = ln();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = kp.bind(null, Ve, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = ln();
    return e = { current: e }, t.memoizedState = e;
  }, useState: id, useDebugValue: Go, useDeferredValue: function(e) {
    return ln().memoizedState = e;
  }, useTransition: function() {
    var e = id(!1), t = e[0];
    return e = wp.bind(null, e[1]), ln().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = Ve, a = ln();
    if (Le) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), ot === null) throw Error(o(349));
      (ur & 30) !== 0 || td(i, t, n);
    }
    a.memoizedState = n;
    var h = { value: n, getSnapshot: t };
    return a.queue = h, ad(rd.bind(
      null,
      i,
      h,
      e
    ), [e]), i.flags |= 2048, Ms(9, nd.bind(null, i, h, n, t), void 0, null), n;
  }, useId: function() {
    var e = ln(), t = ot.identifierPrefix;
    if (Le) {
      var n = xn, i = pn;
      n = (i & ~(1 << 32 - Kt(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ws++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = vp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Ep = {
    readContext: Ot,
    useCallback: fd,
    useContext: Ot,
    useEffect: Ko,
    useImperativeHandle: hd,
    useInsertionEffect: cd,
    useLayoutEffect: ud,
    useMemo: pd,
    useReducer: Qo,
    useRef: od,
    useState: function() {
      return Qo(Ns);
    },
    useDebugValue: Go,
    useDeferredValue: function(e) {
      var t = It();
      return xd(t, st.memoizedState, e);
    },
    useTransition: function() {
      var e = Qo(Ns)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: Ju,
    useSyncExternalStore: ed,
    useId: gd,
    unstable_isNewReconciler: !1
  }, Sp = { readContext: Ot, useCallback: fd, useContext: Ot, useEffect: Ko, useImperativeHandle: hd, useInsertionEffect: cd, useLayoutEffect: ud, useMemo: pd, useReducer: Xo, useRef: od, useState: function() {
    return Xo(Ns);
  }, useDebugValue: Go, useDeferredValue: function(e) {
    var t = It();
    return st === null ? t.memoizedState = e : xd(t, st.memoizedState, e);
  }, useTransition: function() {
    var e = Xo(Ns)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: Ju, useSyncExternalStore: ed, useId: gd, unstable_isNewReconciler: !1 };
  function qt(e, t) {
    if (e && e.defaultProps) {
      t = X({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Zo(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : X({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Hl = { isMounted: function(e) {
    return (e = e._reactInternals) ? rr(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = mt(), a = Hn(e), h = mn(i, a);
    h.payload = t, n != null && (h.callback = n), t = Rn(e, h, a), t !== null && (tn(t, e, a, i), $l(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = mt(), a = Hn(e), h = mn(i, a);
    h.tag = 1, h.payload = t, n != null && (h.callback = n), t = Rn(e, h, a), t !== null && (tn(t, e, a, i), $l(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), i = Hn(e), a = mn(n, i);
    a.tag = 2, t != null && (a.callback = t), t = Rn(e, a, i), t !== null && (tn(t, e, i, n), $l(t, e, i));
  } };
  function wd(e, t, n, i, a, h, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, h, p) : t.prototype && t.prototype.isPureReactComponent ? !ys(n, i) || !ys(a, h) : !0;
  }
  function kd(e, t, n) {
    var i = !1, a = zn, h = t.contextType;
    return typeof h == "object" && h !== null ? h = Ot(h) : (a = jt(t) ? lr : ht.current, i = t.contextTypes, h = (i = i != null) ? Br(e, a) : zn), t = new t(n, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Hl, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function jd(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && Hl.enqueueReplaceState(t, t.state, null);
  }
  function qo(e, t, n, i) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, To(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? a.context = Ot(h) : (h = jt(t) ? lr : ht.current, a.context = Br(e, h)), a.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (Zo(e, t, h, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Hl.enqueueReplaceState(a, a.state, null), zl(e, n, a, i), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Ir(e, t) {
    try {
      var n = "", i = t;
      do
        n += we(i), i = i.return;
      while (i);
      var a = n;
    } catch (h) {
      a = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function Jo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function ea(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Ap = typeof WeakMap == "function" ? WeakMap : Map;
  function Cd(e, t, n) {
    n = mn(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      Zl || (Zl = !0, xa = i), ea(e, t);
    }, n;
  }
  function Ed(e, t, n) {
    n = mn(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var a = t.value;
      n.payload = function() {
        return i(a);
      }, n.callback = function() {
        ea(e, t);
      };
    }
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (n.callback = function() {
      ea(e, t), typeof i != "function" && (In === null ? In = /* @__PURE__ */ new Set([this]) : In.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function Sd(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Ap();
      var a = /* @__PURE__ */ new Set();
      i.set(t, a);
    } else a = i.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a));
    a.has(n) || (a.add(n), e = Rp.bind(null, e, t, n), t.then(e, e));
  }
  function Ad(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function bd(e, t, n, i, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = mn(-1, 1), t.tag = 2, Rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var bp = le.ReactCurrentOwner, Ct = !1;
  function gt(e, t, n, i) {
    t.child = e === null ? Qu(t, null, n, i) : Tr(t, e.child, n, i);
  }
  function Dd(e, t, n, i, a) {
    n = n.render;
    var h = t.ref;
    return Rr(t, a), i = Vo(e, t, n, i, h, a), n = Yo(), e !== null && !Ct ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, yn(e, t, a)) : (Le && n && Do(t), t.flags |= 1, gt(e, t, i, a), t.child);
  }
  function Fd(e, t, n, i, a) {
    if (e === null) {
      var h = n.type;
      return typeof h == "function" && !ja(h) && h.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = h, Wd(e, t, h, i, a)) : (e = ri(n.type, null, i, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & a) === 0) {
      var p = h.memoizedProps;
      if (n = n.compare, n = n !== null ? n : ys, n(p, i) && e.ref === t.ref) return yn(e, t, a);
    }
    return t.flags |= 1, e = Yn(h, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Wd(e, t, n, i, a) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (ys(h, i) && e.ref === t.ref) if (Ct = !1, t.pendingProps = i = h, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Ct = !0);
      else return t.lanes = e.lanes, yn(e, t, a);
    }
    return ta(e, t, n, i, a);
  }
  function Nd(e, t, n) {
    var i = t.pendingProps, a = i.children, h = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, $e(Hr, $t), $t |= n;
    else {
      if ((n & 1073741824) === 0) return e = h !== null ? h.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, $e(Hr, $t), $t |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = h !== null ? h.baseLanes : n, $e(Hr, $t), $t |= i;
    }
    else h !== null ? (i = h.baseLanes | n, t.memoizedState = null) : i = n, $e(Hr, $t), $t |= i;
    return gt(e, t, a, n), t.child;
  }
  function Md(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ta(e, t, n, i, a) {
    var h = jt(n) ? lr : ht.current;
    return h = Br(t, h), Rr(t, a), n = Vo(e, t, n, i, h, a), i = Yo(), e !== null && !Ct ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, yn(e, t, a)) : (Le && i && Do(t), t.flags |= 1, gt(e, t, n, a), t.child);
  }
  function _d(e, t, n, i, a) {
    if (jt(n)) {
      var h = !0;
      Dl(t);
    } else h = !1;
    if (Rr(t, a), t.stateNode === null) Yl(e, t), kd(t, n, i), qo(t, n, i, a), i = !0;
    else if (e === null) {
      var p = t.stateNode, m = t.memoizedProps;
      p.props = m;
      var v = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = Ot(F) : (F = jt(n) ? lr : ht.current, F = Br(t, F));
      var z = n.getDerivedStateFromProps, T = typeof z == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      T || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (m !== i || v !== F) && jd(t, p, i, F), Ln = !1;
      var P = t.memoizedState;
      p.state = P, zl(t, i, p, a), v = t.memoizedState, m !== i || P !== v || kt.current || Ln ? (typeof z == "function" && (Zo(t, n, z, i), v = t.memoizedState), (m = Ln || wd(t, n, m, i, P, v, F)) ? (T || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = v), p.props = i, p.state = v, p.context = F, i = m) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      p = t.stateNode, Ku(e, t), m = t.memoizedProps, F = t.type === t.elementType ? m : qt(t.type, m), p.props = F, T = t.pendingProps, P = p.context, v = n.contextType, typeof v == "object" && v !== null ? v = Ot(v) : (v = jt(n) ? lr : ht.current, v = Br(t, v));
      var V = n.getDerivedStateFromProps;
      (z = typeof V == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (m !== T || P !== v) && jd(t, p, i, v), Ln = !1, P = t.memoizedState, p.state = P, zl(t, i, p, a);
      var J = t.memoizedState;
      m !== T || P !== J || kt.current || Ln ? (typeof V == "function" && (Zo(t, n, V, i), J = t.memoizedState), (F = Ln || wd(t, n, F, i, P, J, v) || !1) ? (z || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(i, J, v), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(i, J, v)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = J), p.props = i, p.state = J, p.context = v, i = F) : (typeof p.componentDidUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return na(e, t, n, i, h, a);
  }
  function na(e, t, n, i, a, h) {
    Md(e, t);
    var p = (t.flags & 128) !== 0;
    if (!i && !p) return a && Tu(t, n, !1), yn(e, t, h);
    i = t.stateNode, bp.current = t;
    var m = p && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && p ? (t.child = Tr(t, e.child, null, h), t.child = Tr(t, null, m, h)) : gt(e, t, m, h), t.memoizedState = i.state, a && Tu(t, n, !0), t.child;
  }
  function Bd(e) {
    var t = e.stateNode;
    t.pendingContext ? $u(e, t.pendingContext, t.pendingContext !== t.context) : t.context && $u(e, t.context, !1), Lo(e, t.containerInfo);
  }
  function Pd(e, t, n, i, a) {
    return zr(), Mo(a), t.flags |= 256, gt(e, t, n, i), t.child;
  }
  var ra = { dehydrated: null, treeContext: null, retryLane: 0 };
  function sa(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function $d(e, t, n) {
    var i = t.pendingProps, a = He.current, h = !1, p = (t.flags & 128) !== 0, m;
    if ((m = p) || (m = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), m ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), $e(He, a & 1), e === null)
      return No(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = i.children, e = i.fallback, h ? (i = t.mode, h = t.child, p = { mode: "hidden", children: p }, (i & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = p) : h = si(p, i, 0, null), e = xr(e, i, n, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = sa(n), t.memoizedState = ra, e) : la(t, p));
    if (a = e.memoizedState, a !== null && (m = a.dehydrated, m !== null)) return Dp(e, t, p, i, m, a, n);
    if (h) {
      h = i.fallback, p = t.mode, a = e.child, m = a.sibling;
      var v = { mode: "hidden", children: i.children };
      return (p & 1) === 0 && t.child !== a ? (i = t.child, i.childLanes = 0, i.pendingProps = v, t.deletions = null) : (i = Yn(a, v), i.subtreeFlags = a.subtreeFlags & 14680064), m !== null ? h = Yn(m, h) : (h = xr(h, p, n, null), h.flags |= 2), h.return = t, i.return = t, i.sibling = h, t.child = i, i = h, h = t.child, p = e.child.memoizedState, p = p === null ? sa(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, h.memoizedState = p, h.childLanes = e.childLanes & ~n, t.memoizedState = ra, i;
    }
    return h = e.child, e = h.sibling, i = Yn(h, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function la(e, t) {
    return t = si({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Vl(e, t, n, i) {
    return i !== null && Mo(i), Tr(t, e.child, null, n), e = la(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Dp(e, t, n, i, a, h, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Jo(Error(o(422))), Vl(e, t, p, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = i.fallback, a = t.mode, i = si({ mode: "visible", children: i.children }, a, 0, null), h = xr(h, a, p, null), h.flags |= 2, i.return = t, h.return = t, i.sibling = h, t.child = i, (t.mode & 1) !== 0 && Tr(t, e.child, null, p), t.child.memoizedState = sa(p), t.memoizedState = ra, h);
    if ((t.mode & 1) === 0) return Vl(e, t, p, null);
    if (a.data === "$!") {
      if (i = a.nextSibling && a.nextSibling.dataset, i) var m = i.dgst;
      return i = m, h = Error(o(419)), i = Jo(h, i, void 0), Vl(e, t, p, i);
    }
    if (m = (p & e.childLanes) !== 0, Ct || m) {
      if (i = ot, i !== null) {
        switch (p & -p) {
          case 4:
            a = 2;
            break;
          case 16:
            a = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            a = 32;
            break;
          case 536870912:
            a = 268435456;
            break;
          default:
            a = 0;
        }
        a = (a & (i.suspendedLanes | p)) !== 0 ? 0 : a, a !== 0 && a !== h.retryLane && (h.retryLane = a, gn(e, a), tn(i, e, a, -1));
      }
      return ka(), i = Jo(Error(o(421))), Vl(e, t, p, i);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Op.bind(null, e), a._reactRetry = t, null) : (e = h.treeContext, Pt = Pn(a.nextSibling), Bt = t, Le = !0, Zt = null, e !== null && (Lt[Rt++] = pn, Lt[Rt++] = xn, Lt[Rt++] = ir, pn = e.id, xn = e.overflow, ir = t), t = la(t, i.children), t.flags |= 4096, t);
  }
  function zd(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), $o(e.return, t, n);
  }
  function ia(e, t, n, i, a) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: a } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = i, h.tail = n, h.tailMode = a);
  }
  function Td(e, t, n) {
    var i = t.pendingProps, a = i.revealOrder, h = i.tail;
    if (gt(e, t, i.children, n), i = He.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && zd(e, n, t);
        else if (e.tag === 19) zd(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      i &= 1;
    }
    if ($e(He, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && Tl(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), ia(t, !1, a, n, h);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Tl(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        ia(t, !0, n, null, h);
        break;
      case "together":
        ia(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Yl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function yn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), dr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = Yn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Yn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Fp(e, t, n) {
    switch (t.tag) {
      case 3:
        Bd(t), zr();
        break;
      case 5:
        qu(t);
        break;
      case 1:
        jt(t.type) && Dl(t);
        break;
      case 4:
        Lo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, a = t.memoizedProps.value;
        $e(Bl, i._currentValue), i._currentValue = a;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? ($e(He, He.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? $d(e, t, n) : ($e(He, He.current & 1), e = yn(e, t, n), e !== null ? e.sibling : null);
        $e(He, He.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return Td(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), $e(He, He.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Nd(e, t, n);
    }
    return yn(e, t, n);
  }
  var Ld, oa, Rd, Od;
  Ld = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, oa = function() {
  }, Rd = function(e, t, n, i) {
    var a = e.memoizedProps;
    if (a !== i) {
      e = t.stateNode, cr(sn.current);
      var h = null;
      switch (n) {
        case "input":
          a = jr(e, a), i = jr(e, i), h = [];
          break;
        case "select":
          a = X({}, a, { value: void 0 }), i = X({}, i, { value: void 0 }), h = [];
          break;
        case "textarea":
          a = ce(e, a), i = ce(e, i), h = [];
          break;
        default:
          typeof a.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Sl);
      }
      Ri(n, i);
      var p;
      n = null;
      for (F in a) if (!i.hasOwnProperty(F) && a.hasOwnProperty(F) && a[F] != null) if (F === "style") {
        var m = a[F];
        for (p in m) m.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (d.hasOwnProperty(F) ? h || (h = []) : (h = h || []).push(F, null));
      for (F in i) {
        var v = i[F];
        if (m = a != null ? a[F] : void 0, i.hasOwnProperty(F) && v !== m && (v != null || m != null)) if (F === "style") if (m) {
          for (p in m) !m.hasOwnProperty(p) || v && v.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in v) v.hasOwnProperty(p) && m[p] !== v[p] && (n || (n = {}), n[p] = v[p]);
        } else n || (h || (h = []), h.push(
          F,
          n
        )), n = v;
        else F === "dangerouslySetInnerHTML" ? (v = v ? v.__html : void 0, m = m ? m.__html : void 0, v != null && m !== v && (h = h || []).push(F, v)) : F === "children" ? typeof v != "string" && typeof v != "number" || (h = h || []).push(F, "" + v) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (d.hasOwnProperty(F) ? (v != null && F === "onScroll" && ze("scroll", e), h || m === v || (h = [])) : (h = h || []).push(F, v));
      }
      n && (h = h || []).push("style", n);
      var F = h;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, Od = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function _s(e, t) {
    if (!Le) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var i = null; n !== null; ) n.alternate !== null && (i = n), n = n.sibling;
        i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
    }
  }
  function pt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags & 14680064, i |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags, i |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Wp(e, t, n) {
    var i = t.pendingProps;
    switch (Fo(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return pt(t), null;
      case 1:
        return jt(t.type) && bl(), pt(t), null;
      case 3:
        return i = t.stateNode, Or(), Te(kt), Te(ht), Io(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Ml(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Zt !== null && (ya(Zt), Zt = null))), oa(e, t), pt(t), null;
      case 5:
        Ro(t);
        var a = cr(Ds.current);
        if (n = t.type, e !== null && t.stateNode != null) Rd(e, t, n, i, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return pt(t), null;
          }
          if (e = cr(sn.current), Ml(t)) {
            i = t.stateNode, n = t.type;
            var h = t.memoizedProps;
            switch (i[rn] = t, i[Cs] = h, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ze("cancel", i), ze("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                ze("load", i);
                break;
              case "video":
              case "audio":
                for (a = 0; a < ws.length; a++) ze(ws[a], i);
                break;
              case "source":
                ze("error", i);
                break;
              case "img":
              case "image":
              case "link":
                ze(
                  "error",
                  i
                ), ze("load", i);
                break;
              case "details":
                ze("toggle", i);
                break;
              case "input":
                R(i, h), ze("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!h.multiple }, ze("invalid", i);
                break;
              case "textarea":
                Z(i, h), ze("invalid", i);
            }
            Ri(n, h), a = null;
            for (var p in h) if (h.hasOwnProperty(p)) {
              var m = h[p];
              p === "children" ? typeof m == "string" ? i.textContent !== m && (h.suppressHydrationWarning !== !0 && El(i.textContent, m, e), a = ["children", m]) : typeof m == "number" && i.textContent !== "" + m && (h.suppressHydrationWarning !== !0 && El(
                i.textContent,
                m,
                e
              ), a = ["children", "" + m]) : d.hasOwnProperty(p) && m != null && p === "onScroll" && ze("scroll", i);
            }
            switch (n) {
              case "input":
                nr(i), L(i, h, !0);
                break;
              case "textarea":
                nr(i), Fe(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (i.onclick = Sl);
            }
            i = a, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            p = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ge(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = p.createElement(n, { is: i.is }) : (e = p.createElement(n), n === "select" && (p = e, i.multiple ? p.multiple = !0 : i.size && (p.size = i.size))) : e = p.createElementNS(e, n), e[rn] = t, e[Cs] = i, Ld(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = Oi(n, i), n) {
                case "dialog":
                  ze("cancel", e), ze("close", e), a = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ze("load", e), a = i;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < ws.length; a++) ze(ws[a], e);
                  a = i;
                  break;
                case "source":
                  ze("error", e), a = i;
                  break;
                case "img":
                case "image":
                case "link":
                  ze(
                    "error",
                    e
                  ), ze("load", e), a = i;
                  break;
                case "details":
                  ze("toggle", e), a = i;
                  break;
                case "input":
                  R(e, i), a = jr(e, i), ze("invalid", e);
                  break;
                case "option":
                  a = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, a = X({}, i, { value: void 0 }), ze("invalid", e);
                  break;
                case "textarea":
                  Z(e, i), a = ce(e, i), ze("invalid", e);
                  break;
                default:
                  a = i;
              }
              Ri(n, a), m = a;
              for (h in m) if (m.hasOwnProperty(h)) {
                var v = m[h];
                h === "style" ? Dn(e, v) : h === "dangerouslySetInnerHTML" ? (v = v ? v.__html : void 0, v != null && pe(e, v)) : h === "children" ? typeof v == "string" ? (n !== "textarea" || v !== "") && Ue(e, v) : typeof v == "number" && Ue(e, "" + v) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (d.hasOwnProperty(h) ? v != null && h === "onScroll" && ze("scroll", e) : v != null && me(e, h, v, p));
              }
              switch (n) {
                case "input":
                  nr(e), L(e, i, !1);
                  break;
                case "textarea":
                  nr(e), Fe(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + Ce(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, h = i.value, h != null ? Q(e, !!i.multiple, h, !1) : i.defaultValue != null && Q(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = Sl);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  i = !!i.autoFocus;
                  break e;
                case "img":
                  i = !0;
                  break e;
                default:
                  i = !1;
              }
            }
            i && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return pt(t), null;
      case 6:
        if (e && t.stateNode != null) Od(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = cr(Ds.current), cr(sn.current), Ml(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[rn] = t, (h = i.nodeValue !== n) && (e = Bt, e !== null)) switch (e.tag) {
              case 3:
                El(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && El(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[rn] = t, t.stateNode = i;
        }
        return pt(t), null;
      case 13:
        if (Te(He), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Le && Pt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Hu(), zr(), t.flags |= 98560, h = !1;
          else if (h = Ml(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(o(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(o(317));
              h[rn] = t;
            } else zr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            pt(t), h = !1;
          } else Zt !== null && (ya(Zt), Zt = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (He.current & 1) !== 0 ? lt === 0 && (lt = 3) : ka())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
      case 4:
        return Or(), oa(e, t), e === null && ks(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return Po(t.type._context), pt(t), null;
      case 17:
        return jt(t.type) && bl(), pt(t), null;
      case 19:
        if (Te(He), h = t.memoizedState, h === null) return pt(t), null;
        if (i = (t.flags & 128) !== 0, p = h.rendering, p === null) if (i) _s(h, !1);
        else {
          if (lt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Tl(e), p !== null) {
              for (t.flags |= 128, _s(h, !1), i = p.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) h = n, e = i, h.flags &= 14680066, p = h.alternate, p === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = p.childLanes, h.lanes = p.lanes, h.child = p.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = p.memoizedProps, h.memoizedState = p.memoizedState, h.updateQueue = p.updateQueue, h.type = p.type, e = p.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return $e(He, He.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && Ze() > Vr && (t.flags |= 128, i = !0, _s(h, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Tl(p), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), _s(h, !0), h.tail === null && h.tailMode === "hidden" && !p.alternate && !Le) return pt(t), null;
          } else 2 * Ze() - h.renderingStartTime > Vr && n !== 1073741824 && (t.flags |= 128, i = !0, _s(h, !1), t.lanes = 4194304);
          h.isBackwards ? (p.sibling = t.child, t.child = p) : (n = h.last, n !== null ? n.sibling = p : t.child = p, h.last = p);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = Ze(), t.sibling = null, n = He.current, $e(He, i ? n & 1 | 2 : n & 1), t) : (pt(t), null);
      case 22:
      case 23:
        return wa(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? ($t & 1073741824) !== 0 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Np(e, t) {
    switch (Fo(t), t.tag) {
      case 1:
        return jt(t.type) && bl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Or(), Te(kt), Te(ht), Io(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ro(t), null;
      case 13:
        if (Te(He), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          zr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Te(He), null;
      case 4:
        return Or(), null;
      case 10:
        return Po(t.type._context), null;
      case 22:
      case 23:
        return wa(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ql = !1, xt = !1, Mp = typeof WeakSet == "function" ? WeakSet : Set, q = null;
  function Ur(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      Qe(e, t, i);
    }
    else n.current = null;
  }
  function aa(e, t, n) {
    try {
      n();
    } catch (i) {
      Qe(e, t, i);
    }
  }
  var Id = !1;
  function _p(e, t) {
    if (wo = fl, e = wu(), ho(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var a = i.anchorOffset, h = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, h.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, m = -1, v = -1, F = 0, z = 0, T = e, P = null;
          t: for (; ; ) {
            for (var V; T !== n || a !== 0 && T.nodeType !== 3 || (m = p + a), T !== h || i !== 0 && T.nodeType !== 3 || (v = p + i), T.nodeType === 3 && (p += T.nodeValue.length), (V = T.firstChild) !== null; )
              P = T, T = V;
            for (; ; ) {
              if (T === e) break t;
              if (P === n && ++F === a && (m = p), P === h && ++z === i && (v = p), (V = T.nextSibling) !== null) break;
              T = P, P = T.parentNode;
            }
            T = V;
          }
          n = m === -1 || v === -1 ? null : { start: m, end: v };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ko = { focusedElem: e, selectionRange: n }, fl = !1, q = t; q !== null; ) if (t = q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, q = e;
    else for (; q !== null; ) {
      t = q;
      try {
        var J = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (J !== null) {
              var ne = J.memoizedProps, qe = J.memoizedState, S = t.stateNode, j = S.getSnapshotBeforeUpdate(t.elementType === t.type ? ne : qt(t.type, ne), qe);
              S.__reactInternalSnapshotBeforeUpdate = j;
            }
            break;
          case 3:
            var b = t.stateNode.containerInfo;
            b.nodeType === 1 ? b.textContent = "" : b.nodeType === 9 && b.documentElement && b.removeChild(b.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (O) {
        Qe(t, t.return, O);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, q = e;
        break;
      }
      q = t.return;
    }
    return J = Id, Id = !1, J;
  }
  function Bs(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & e) === e) {
          var h = a.destroy;
          a.destroy = void 0, h !== void 0 && aa(t, n, h);
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function Xl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var i = n.create;
          n.destroy = i();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function ca(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Ud(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ud(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[rn], delete t[Cs], delete t[So], delete t[xp], delete t[gp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Hd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Vd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ua(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Sl));
    else if (i !== 4 && (e = e.child, e !== null)) for (ua(e, t, n), e = e.sibling; e !== null; ) ua(e, t, n), e = e.sibling;
  }
  function da(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (da(e, t, n), e = e.sibling; e !== null; ) da(e, t, n), e = e.sibling;
  }
  var ut = null, Jt = !1;
  function On(e, t, n) {
    for (n = n.child; n !== null; ) Yd(e, t, n), n = n.sibling;
  }
  function Yd(e, t, n) {
    if (nn && typeof nn.onCommitFiberUnmount == "function") try {
      nn.onCommitFiberUnmount(ol, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        xt || Ur(n, t);
      case 6:
        var i = ut, a = Jt;
        ut = null, On(e, t, n), ut = i, Jt = a, ut !== null && (Jt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Jt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? Eo(e.parentNode, n) : e.nodeType === 1 && Eo(e, n), hs(e)) : Eo(ut, n.stateNode));
        break;
      case 4:
        i = ut, a = Jt, ut = n.stateNode.containerInfo, Jt = !0, On(e, t, n), ut = i, Jt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!xt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          a = i = i.next;
          do {
            var h = a, p = h.destroy;
            h = h.tag, p !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && aa(n, t, p), a = a.next;
          } while (a !== i);
        }
        On(e, t, n);
        break;
      case 1:
        if (!xt && (Ur(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (m) {
          Qe(n, t, m);
        }
        On(e, t, n);
        break;
      case 21:
        On(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (xt = (i = xt) || n.memoizedState !== null, On(e, t, n), xt = i) : On(e, t, n);
        break;
      default:
        On(e, t, n);
    }
  }
  function Qd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Mp()), t.forEach(function(i) {
        var a = Ip.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(a, a));
      });
    }
  }
  function en(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var a = n[i];
      try {
        var h = e, p = t, m = p;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 5:
              ut = m.stateNode, Jt = !1;
              break e;
            case 3:
              ut = m.stateNode.containerInfo, Jt = !0;
              break e;
            case 4:
              ut = m.stateNode.containerInfo, Jt = !0;
              break e;
          }
          m = m.return;
        }
        if (ut === null) throw Error(o(160));
        Yd(h, p, a), ut = null, Jt = !1;
        var v = a.alternate;
        v !== null && (v.return = null), a.return = null;
      } catch (F) {
        Qe(a, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Xd(t, e), t = t.sibling;
  }
  function Xd(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (en(t, e), on(e), i & 4) {
          try {
            Bs(3, e, e.return), Xl(3, e);
          } catch (ne) {
            Qe(e, e.return, ne);
          }
          try {
            Bs(5, e, e.return);
          } catch (ne) {
            Qe(e, e.return, ne);
          }
        }
        break;
      case 1:
        en(t, e), on(e), i & 512 && n !== null && Ur(n, n.return);
        break;
      case 5:
        if (en(t, e), on(e), i & 512 && n !== null && Ur(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Ue(a, "");
          } catch (ne) {
            Qe(e, e.return, ne);
          }
        }
        if (i & 4 && (a = e.stateNode, a != null)) {
          var h = e.memoizedProps, p = n !== null ? n.memoizedProps : h, m = e.type, v = e.updateQueue;
          if (e.updateQueue = null, v !== null) try {
            m === "input" && h.type === "radio" && h.name != null && $(a, h), Oi(m, p);
            var F = Oi(m, h);
            for (p = 0; p < v.length; p += 2) {
              var z = v[p], T = v[p + 1];
              z === "style" ? Dn(a, T) : z === "dangerouslySetInnerHTML" ? pe(a, T) : z === "children" ? Ue(a, T) : me(a, z, T, F);
            }
            switch (m) {
              case "input":
                _(a, h);
                break;
              case "textarea":
                fe(a, h);
                break;
              case "select":
                var P = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!h.multiple;
                var V = h.value;
                V != null ? Q(a, !!h.multiple, V, !1) : P !== !!h.multiple && (h.defaultValue != null ? Q(
                  a,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Q(a, !!h.multiple, h.multiple ? [] : "", !1));
            }
            a[Cs] = h;
          } catch (ne) {
            Qe(e, e.return, ne);
          }
        }
        break;
      case 6:
        if (en(t, e), on(e), i & 4) {
          if (e.stateNode === null) throw Error(o(162));
          a = e.stateNode, h = e.memoizedProps;
          try {
            a.nodeValue = h;
          } catch (ne) {
            Qe(e, e.return, ne);
          }
        }
        break;
      case 3:
        if (en(t, e), on(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          hs(t.containerInfo);
        } catch (ne) {
          Qe(e, e.return, ne);
        }
        break;
      case 4:
        en(t, e), on(e);
        break;
      case 13:
        en(t, e), on(e), a = e.child, a.flags & 8192 && (h = a.memoizedState !== null, a.stateNode.isHidden = h, !h || a.alternate !== null && a.alternate.memoizedState !== null || (pa = Ze())), i & 4 && Qd(e);
        break;
      case 22:
        if (z = n !== null && n.memoizedState !== null, e.mode & 1 ? (xt = (F = xt) || z, en(t, e), xt = F) : en(t, e), on(e), i & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !z && (e.mode & 1) !== 0) for (q = e, z = e.child; z !== null; ) {
            for (T = q = z; q !== null; ) {
              switch (P = q, V = P.child, P.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Bs(4, P, P.return);
                  break;
                case 1:
                  Ur(P, P.return);
                  var J = P.stateNode;
                  if (typeof J.componentWillUnmount == "function") {
                    i = P, n = P.return;
                    try {
                      t = i, J.props = t.memoizedProps, J.state = t.memoizedState, J.componentWillUnmount();
                    } catch (ne) {
                      Qe(i, n, ne);
                    }
                  }
                  break;
                case 5:
                  Ur(P, P.return);
                  break;
                case 22:
                  if (P.memoizedState !== null) {
                    Zd(T);
                    continue;
                  }
              }
              V !== null ? (V.return = P, q = V) : Zd(T);
            }
            z = z.sibling;
          }
          e: for (z = null, T = e; ; ) {
            if (T.tag === 5) {
              if (z === null) {
                z = T;
                try {
                  a = T.stateNode, F ? (h = a.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (m = T.stateNode, v = T.memoizedProps.style, p = v != null && v.hasOwnProperty("display") ? v.display : null, m.style.display = Mt("display", p));
                } catch (ne) {
                  Qe(e, e.return, ne);
                }
              }
            } else if (T.tag === 6) {
              if (z === null) try {
                T.stateNode.nodeValue = F ? "" : T.memoizedProps;
              } catch (ne) {
                Qe(e, e.return, ne);
              }
            } else if ((T.tag !== 22 && T.tag !== 23 || T.memoizedState === null || T === e) && T.child !== null) {
              T.child.return = T, T = T.child;
              continue;
            }
            if (T === e) break e;
            for (; T.sibling === null; ) {
              if (T.return === null || T.return === e) break e;
              z === T && (z = null), T = T.return;
            }
            z === T && (z = null), T.sibling.return = T.return, T = T.sibling;
          }
        }
        break;
      case 19:
        en(t, e), on(e), i & 4 && Qd(e);
        break;
      case 21:
        break;
      default:
        en(
          t,
          e
        ), on(e);
    }
  }
  function on(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Hd(n)) {
              var i = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (i.tag) {
          case 5:
            var a = i.stateNode;
            i.flags & 32 && (Ue(a, ""), i.flags &= -33);
            var h = Vd(e);
            da(e, h, a);
            break;
          case 3:
          case 4:
            var p = i.stateNode.containerInfo, m = Vd(e);
            ua(e, m, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (v) {
        Qe(e, e.return, v);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Bp(e, t, n) {
    q = e, Kd(e);
  }
  function Kd(e, t, n) {
    for (var i = (e.mode & 1) !== 0; q !== null; ) {
      var a = q, h = a.child;
      if (a.tag === 22 && i) {
        var p = a.memoizedState !== null || Ql;
        if (!p) {
          var m = a.alternate, v = m !== null && m.memoizedState !== null || xt;
          m = Ql;
          var F = xt;
          if (Ql = p, (xt = v) && !F) for (q = a; q !== null; ) p = q, v = p.child, p.tag === 22 && p.memoizedState !== null ? qd(a) : v !== null ? (v.return = p, q = v) : qd(a);
          for (; h !== null; ) q = h, Kd(h), h = h.sibling;
          q = a, Ql = m, xt = F;
        }
        Gd(e);
      } else (a.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = a, q = h) : Gd(e);
    }
  }
  function Gd(e) {
    for (; q !== null; ) {
      var t = q;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              xt || Xl(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !xt) if (n === null) i.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : qt(t.type, n.memoizedProps);
                i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Zu(t, h, i);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Zu(t, p, n);
              }
              break;
            case 5:
              var m = t.stateNode;
              if (n === null && t.flags & 4) {
                n = m;
                var v = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    v.autoFocus && n.focus();
                    break;
                  case "img":
                    v.src && (n.src = v.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var F = t.alternate;
                if (F !== null) {
                  var z = F.memoizedState;
                  if (z !== null) {
                    var T = z.dehydrated;
                    T !== null && hs(T);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(o(163));
          }
          xt || t.flags & 512 && ca(t);
        } catch (P) {
          Qe(t, t.return, P);
        }
      }
      if (t === e) {
        q = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, q = n;
        break;
      }
      q = t.return;
    }
  }
  function Zd(e) {
    for (; q !== null; ) {
      var t = q;
      if (t === e) {
        q = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, q = n;
        break;
      }
      q = t.return;
    }
  }
  function qd(e) {
    for (; q !== null; ) {
      var t = q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Xl(4, t);
            } catch (v) {
              Qe(t, n, v);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var a = t.return;
              try {
                i.componentDidMount();
              } catch (v) {
                Qe(t, a, v);
              }
            }
            var h = t.return;
            try {
              ca(t);
            } catch (v) {
              Qe(t, h, v);
            }
            break;
          case 5:
            var p = t.return;
            try {
              ca(t);
            } catch (v) {
              Qe(t, p, v);
            }
        }
      } catch (v) {
        Qe(t, t.return, v);
      }
      if (t === e) {
        q = null;
        break;
      }
      var m = t.sibling;
      if (m !== null) {
        m.return = t.return, q = m;
        break;
      }
      q = t.return;
    }
  }
  var Pp = Math.ceil, Kl = le.ReactCurrentDispatcher, ha = le.ReactCurrentOwner, Ut = le.ReactCurrentBatchConfig, je = 0, ot = null, tt = null, dt = 0, $t = 0, Hr = $n(0), lt = 0, Ps = null, dr = 0, Gl = 0, fa = 0, $s = null, Et = null, pa = 0, Vr = 1 / 0, vn = null, Zl = !1, xa = null, In = null, ql = !1, Un = null, Jl = 0, zs = 0, ga = null, ei = -1, ti = 0;
  function mt() {
    return (je & 6) !== 0 ? Ze() : ei !== -1 ? ei : ei = Ze();
  }
  function Hn(e) {
    return (e.mode & 1) === 0 ? 1 : (je & 2) !== 0 && dt !== 0 ? dt & -dt : yp.transition !== null ? (ti === 0 && (ti = Vc()), ti) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : eu(e.type)), e);
  }
  function tn(e, t, n, i) {
    if (50 < zs) throw zs = 0, ga = null, Error(o(185));
    os(e, n, i), ((je & 2) === 0 || e !== ot) && (e === ot && ((je & 2) === 0 && (Gl |= n), lt === 4 && Vn(e, dt)), St(e, i), n === 1 && je === 0 && (t.mode & 1) === 0 && (Vr = Ze() + 500, Fl && Tn()));
  }
  function St(e, t) {
    var n = e.callbackNode;
    y0(e, t);
    var i = ul(e, e === ot ? dt : 0);
    if (i === 0) n !== null && Ic(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && Ic(n), t === 1) e.tag === 0 ? mp(eh.bind(null, e)) : Lu(eh.bind(null, e)), fp(function() {
        (je & 6) === 0 && Tn();
      }), n = null;
      else {
        switch (Yc(i)) {
          case 1:
            n = Xi;
            break;
          case 4:
            n = Uc;
            break;
          case 16:
            n = il;
            break;
          case 536870912:
            n = Hc;
            break;
          default:
            n = il;
        }
        n = ah(n, Jd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Jd(e, t) {
    if (ei = -1, ti = 0, (je & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (Yr() && e.callbackNode !== n) return null;
    var i = ul(e, e === ot ? dt : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = ni(e, i);
    else {
      t = i;
      var a = je;
      je |= 2;
      var h = nh();
      (ot !== e || dt !== t) && (vn = null, Vr = Ze() + 500, fr(e, t));
      do
        try {
          Tp();
          break;
        } catch (m) {
          th(e, m);
        }
      while (!0);
      Bo(), Kl.current = h, je = a, tt !== null ? t = 0 : (ot = null, dt = 0, t = lt);
    }
    if (t !== 0) {
      if (t === 2 && (a = Ki(e), a !== 0 && (i = a, t = ma(e, a))), t === 1) throw n = Ps, fr(e, 0), Vn(e, i), St(e, Ze()), n;
      if (t === 6) Vn(e, i);
      else {
        if (a = e.current.alternate, (i & 30) === 0 && !$p(a) && (t = ni(e, i), t === 2 && (h = Ki(e), h !== 0 && (i = h, t = ma(e, h))), t === 1)) throw n = Ps, fr(e, 0), Vn(e, i), St(e, Ze()), n;
        switch (e.finishedWork = a, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            pr(e, Et, vn);
            break;
          case 3:
            if (Vn(e, i), (i & 130023424) === i && (t = pa + 500 - Ze(), 10 < t)) {
              if (ul(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & i) !== i) {
                mt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = Co(pr.bind(null, e, Et, vn), t);
              break;
            }
            pr(e, Et, vn);
            break;
          case 4:
            if (Vn(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, a = -1; 0 < i; ) {
              var p = 31 - Kt(i);
              h = 1 << p, p = t[p], p > a && (a = p), i &= ~h;
            }
            if (i = a, i = Ze() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Pp(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = Co(pr.bind(null, e, Et, vn), i);
              break;
            }
            pr(e, Et, vn);
            break;
          case 5:
            pr(e, Et, vn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return St(e, Ze()), e.callbackNode === n ? Jd.bind(null, e) : null;
  }
  function ma(e, t) {
    var n = $s;
    return e.current.memoizedState.isDehydrated && (fr(e, t).flags |= 256), e = ni(e, t), e !== 2 && (t = Et, Et = n, t !== null && ya(t)), e;
  }
  function ya(e) {
    Et === null ? Et = e : Et.push.apply(Et, e);
  }
  function $p(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var a = n[i], h = a.getSnapshot;
          a = a.value;
          try {
            if (!Gt(h(), a)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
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
  function Vn(e, t) {
    for (t &= ~fa, t &= ~Gl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Kt(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function eh(e) {
    if ((je & 6) !== 0) throw Error(o(327));
    Yr();
    var t = ul(e, 0);
    if ((t & 1) === 0) return St(e, Ze()), null;
    var n = ni(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Ki(e);
      i !== 0 && (t = i, n = ma(e, i));
    }
    if (n === 1) throw n = Ps, fr(e, 0), Vn(e, t), St(e, Ze()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, pr(e, Et, vn), St(e, Ze()), null;
  }
  function va(e, t) {
    var n = je;
    je |= 1;
    try {
      return e(t);
    } finally {
      je = n, je === 0 && (Vr = Ze() + 500, Fl && Tn());
    }
  }
  function hr(e) {
    Un !== null && Un.tag === 0 && (je & 6) === 0 && Yr();
    var t = je;
    je |= 1;
    var n = Ut.transition, i = We;
    try {
      if (Ut.transition = null, We = 1, e) return e();
    } finally {
      We = i, Ut.transition = n, je = t, (je & 6) === 0 && Tn();
    }
  }
  function wa() {
    $t = Hr.current, Te(Hr);
  }
  function fr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, hp(n)), tt !== null) for (n = tt.return; n !== null; ) {
      var i = n;
      switch (Fo(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && bl();
          break;
        case 3:
          Or(), Te(kt), Te(ht), Io();
          break;
        case 5:
          Ro(i);
          break;
        case 4:
          Or();
          break;
        case 13:
          Te(He);
          break;
        case 19:
          Te(He);
          break;
        case 10:
          Po(i.type._context);
          break;
        case 22:
        case 23:
          wa();
      }
      n = n.return;
    }
    if (ot = e, tt = e = Yn(e.current, null), dt = $t = t, lt = 0, Ps = null, fa = Gl = dr = 0, Et = $s = null, ar !== null) {
      for (t = 0; t < ar.length; t++) if (n = ar[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var a = i.next, h = n.pending;
        if (h !== null) {
          var p = h.next;
          h.next = a, i.next = p;
        }
        n.pending = i;
      }
      ar = null;
    }
    return e;
  }
  function th(e, t) {
    do {
      var n = tt;
      try {
        if (Bo(), Ll.current = Ul, Rl) {
          for (var i = Ve.memoizedState; i !== null; ) {
            var a = i.queue;
            a !== null && (a.pending = null), i = i.next;
          }
          Rl = !1;
        }
        if (ur = 0, it = st = Ve = null, Fs = !1, Ws = 0, ha.current = null, n === null || n.return === null) {
          lt = 1, Ps = t, tt = null;
          break;
        }
        e: {
          var h = e, p = n.return, m = n, v = t;
          if (t = dt, m.flags |= 32768, v !== null && typeof v == "object" && typeof v.then == "function") {
            var F = v, z = m, T = z.tag;
            if ((z.mode & 1) === 0 && (T === 0 || T === 11 || T === 15)) {
              var P = z.alternate;
              P ? (z.updateQueue = P.updateQueue, z.memoizedState = P.memoizedState, z.lanes = P.lanes) : (z.updateQueue = null, z.memoizedState = null);
            }
            var V = Ad(p);
            if (V !== null) {
              V.flags &= -257, bd(V, p, m, h, t), V.mode & 1 && Sd(h, F, t), t = V, v = F;
              var J = t.updateQueue;
              if (J === null) {
                var ne = /* @__PURE__ */ new Set();
                ne.add(v), t.updateQueue = ne;
              } else J.add(v);
              break e;
            } else {
              if ((t & 1) === 0) {
                Sd(h, F, t), ka();
                break e;
              }
              v = Error(o(426));
            }
          } else if (Le && m.mode & 1) {
            var qe = Ad(p);
            if (qe !== null) {
              (qe.flags & 65536) === 0 && (qe.flags |= 256), bd(qe, p, m, h, t), Mo(Ir(v, m));
              break e;
            }
          }
          h = v = Ir(v, m), lt !== 4 && (lt = 2), $s === null ? $s = [h] : $s.push(h), h = p;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var S = Cd(h, v, t);
                Gu(h, S);
                break e;
              case 1:
                m = v;
                var j = h.type, b = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof j.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (In === null || !In.has(b)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var O = Ed(h, m, t);
                  Gu(h, O);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        sh(n);
      } catch (se) {
        t = se, tt === n && n !== null && (tt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function nh() {
    var e = Kl.current;
    return Kl.current = Ul, e === null ? Ul : e;
  }
  function ka() {
    (lt === 0 || lt === 3 || lt === 2) && (lt = 4), ot === null || (dr & 268435455) === 0 && (Gl & 268435455) === 0 || Vn(ot, dt);
  }
  function ni(e, t) {
    var n = je;
    je |= 2;
    var i = nh();
    (ot !== e || dt !== t) && (vn = null, fr(e, t));
    do
      try {
        zp();
        break;
      } catch (a) {
        th(e, a);
      }
    while (!0);
    if (Bo(), je = n, Kl.current = i, tt !== null) throw Error(o(261));
    return ot = null, dt = 0, lt;
  }
  function zp() {
    for (; tt !== null; ) rh(tt);
  }
  function Tp() {
    for (; tt !== null && !c0(); ) rh(tt);
  }
  function rh(e) {
    var t = oh(e.alternate, e, $t);
    e.memoizedProps = e.pendingProps, t === null ? sh(e) : tt = t, ha.current = null;
  }
  function sh(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Wp(n, t, $t), n !== null) {
          tt = n;
          return;
        }
      } else {
        if (n = Np(n, t), n !== null) {
          n.flags &= 32767, tt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          lt = 6, tt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        tt = t;
        return;
      }
      tt = t = e;
    } while (t !== null);
    lt === 0 && (lt = 5);
  }
  function pr(e, t, n) {
    var i = We, a = Ut.transition;
    try {
      Ut.transition = null, We = 1, Lp(e, t, n, i);
    } finally {
      Ut.transition = a, We = i;
    }
    return null;
  }
  function Lp(e, t, n, i) {
    do
      Yr();
    while (Un !== null);
    if ((je & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = n.lanes | n.childLanes;
    if (v0(e, h), e === ot && (tt = ot = null, dt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ql || (ql = !0, ah(il, function() {
      return Yr(), null;
    })), h = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || h) {
      h = Ut.transition, Ut.transition = null;
      var p = We;
      We = 1;
      var m = je;
      je |= 4, ha.current = null, _p(e, n), Xd(n, e), lp(ko), fl = !!wo, ko = wo = null, e.current = n, Bp(n), u0(), je = m, We = p, Ut.transition = h;
    } else e.current = n;
    if (ql && (ql = !1, Un = e, Jl = a), h = e.pendingLanes, h === 0 && (In = null), f0(n.stateNode), St(e, Ze()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, { componentStack: a.stack, digest: a.digest });
    if (Zl) throw Zl = !1, e = xa, xa = null, e;
    return (Jl & 1) !== 0 && e.tag !== 0 && Yr(), h = e.pendingLanes, (h & 1) !== 0 ? e === ga ? zs++ : (zs = 0, ga = e) : zs = 0, Tn(), null;
  }
  function Yr() {
    if (Un !== null) {
      var e = Yc(Jl), t = Ut.transition, n = We;
      try {
        if (Ut.transition = null, We = 16 > e ? 16 : e, Un === null) var i = !1;
        else {
          if (e = Un, Un = null, Jl = 0, (je & 6) !== 0) throw Error(o(331));
          var a = je;
          for (je |= 4, q = e.current; q !== null; ) {
            var h = q, p = h.child;
            if ((q.flags & 16) !== 0) {
              var m = h.deletions;
              if (m !== null) {
                for (var v = 0; v < m.length; v++) {
                  var F = m[v];
                  for (q = F; q !== null; ) {
                    var z = q;
                    switch (z.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Bs(8, z, h);
                    }
                    var T = z.child;
                    if (T !== null) T.return = z, q = T;
                    else for (; q !== null; ) {
                      z = q;
                      var P = z.sibling, V = z.return;
                      if (Ud(z), z === F) {
                        q = null;
                        break;
                      }
                      if (P !== null) {
                        P.return = V, q = P;
                        break;
                      }
                      q = V;
                    }
                  }
                }
                var J = h.alternate;
                if (J !== null) {
                  var ne = J.child;
                  if (ne !== null) {
                    J.child = null;
                    do {
                      var qe = ne.sibling;
                      ne.sibling = null, ne = qe;
                    } while (ne !== null);
                  }
                }
                q = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && p !== null) p.return = h, q = p;
            else e: for (; q !== null; ) {
              if (h = q, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Bs(9, h, h.return);
              }
              var S = h.sibling;
              if (S !== null) {
                S.return = h.return, q = S;
                break e;
              }
              q = h.return;
            }
          }
          var j = e.current;
          for (q = j; q !== null; ) {
            p = q;
            var b = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && b !== null) b.return = p, q = b;
            else e: for (p = j; q !== null; ) {
              if (m = q, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Xl(9, m);
                }
              } catch (se) {
                Qe(m, m.return, se);
              }
              if (m === p) {
                q = null;
                break e;
              }
              var O = m.sibling;
              if (O !== null) {
                O.return = m.return, q = O;
                break e;
              }
              q = m.return;
            }
          }
          if (je = a, Tn(), nn && typeof nn.onPostCommitFiberRoot == "function") try {
            nn.onPostCommitFiberRoot(ol, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        We = n, Ut.transition = t;
      }
    }
    return !1;
  }
  function lh(e, t, n) {
    t = Ir(n, t), t = Cd(e, t, 1), e = Rn(e, t, 1), t = mt(), e !== null && (os(e, 1, t), St(e, t));
  }
  function Qe(e, t, n) {
    if (e.tag === 3) lh(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        lh(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (In === null || !In.has(i))) {
          e = Ir(n, e), e = Ed(t, e, 1), t = Rn(t, e, 1), e = mt(), t !== null && (os(t, 1, e), St(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Rp(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, ot === e && (dt & n) === n && (lt === 4 || lt === 3 && (dt & 130023424) === dt && 500 > Ze() - pa ? fr(e, 0) : fa |= n), St(e, t);
  }
  function ih(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = cl, cl <<= 1, (cl & 130023424) === 0 && (cl = 4194304)));
    var n = mt();
    e = gn(e, t), e !== null && (os(e, t, n), St(e, n));
  }
  function Op(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ih(e, n);
  }
  function Ip(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var i = e.stateNode, a = e.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    i !== null && i.delete(t), ih(e, n);
  }
  var oh;
  oh = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) Ct = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ct = !1, Fp(e, t, n);
      Ct = (e.flags & 131072) !== 0;
    }
    else Ct = !1, Le && (t.flags & 1048576) !== 0 && Ru(t, Nl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        Yl(e, t), e = t.pendingProps;
        var a = Br(t, ht.current);
        Rr(t, n), a = Vo(null, t, i, e, a, n);
        var h = Yo();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, jt(i) ? (h = !0, Dl(t)) : h = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, To(t), a.updater = Hl, t.stateNode = a, a._reactInternals = t, qo(t, i, e, n), t = na(null, t, i, !0, h, n)) : (t.tag = 0, Le && h && Do(t), gt(null, t, a, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (Yl(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = Hp(i), e = qt(i, e), a) {
            case 0:
              t = ta(null, t, i, e, n);
              break e;
            case 1:
              t = _d(null, t, i, e, n);
              break e;
            case 11:
              t = Dd(null, t, i, e, n);
              break e;
            case 14:
              t = Fd(null, t, i, qt(i.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            i,
            ""
          ));
        }
        return t;
      case 0:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : qt(i, a), ta(e, t, i, a, n);
      case 1:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : qt(i, a), _d(e, t, i, a, n);
      case 3:
        e: {
          if (Bd(t), e === null) throw Error(o(387));
          i = t.pendingProps, h = t.memoizedState, a = h.element, Ku(e, t), zl(t, i, null, n);
          var p = t.memoizedState;
          if (i = p.element, h.isDehydrated) if (h = { element: i, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            a = Ir(Error(o(423)), t), t = Pd(e, t, i, n, a);
            break e;
          } else if (i !== a) {
            a = Ir(Error(o(424)), t), t = Pd(e, t, i, n, a);
            break e;
          } else for (Pt = Pn(t.stateNode.containerInfo.firstChild), Bt = t, Le = !0, Zt = null, n = Qu(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (zr(), i === a) {
              t = yn(e, t, n);
              break e;
            }
            gt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return qu(t), e === null && No(t), i = t.type, a = t.pendingProps, h = e !== null ? e.memoizedProps : null, p = a.children, jo(i, a) ? p = null : h !== null && jo(i, h) && (t.flags |= 32), Md(e, t), gt(e, t, p, n), t.child;
      case 6:
        return e === null && No(t), null;
      case 13:
        return $d(e, t, n);
      case 4:
        return Lo(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Tr(t, null, i, n) : gt(e, t, i, n), t.child;
      case 11:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : qt(i, a), Dd(e, t, i, a, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, a = t.pendingProps, h = t.memoizedProps, p = a.value, $e(Bl, i._currentValue), i._currentValue = p, h !== null) if (Gt(h.value, p)) {
            if (h.children === a.children && !kt.current) {
              t = yn(e, t, n);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var m = h.dependencies;
            if (m !== null) {
              p = h.child;
              for (var v = m.firstContext; v !== null; ) {
                if (v.context === i) {
                  if (h.tag === 1) {
                    v = mn(-1, n & -n), v.tag = 2;
                    var F = h.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var z = F.pending;
                      z === null ? v.next = v : (v.next = z.next, z.next = v), F.pending = v;
                    }
                  }
                  h.lanes |= n, v = h.alternate, v !== null && (v.lanes |= n), $o(
                    h.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                v = v.next;
              }
            } else if (h.tag === 10) p = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (p = h.return, p === null) throw Error(o(341));
              p.lanes |= n, m = p.alternate, m !== null && (m.lanes |= n), $o(p, n, t), p = h.sibling;
            } else p = h.child;
            if (p !== null) p.return = h;
            else for (p = h; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (h = p.sibling, h !== null) {
                h.return = p.return, p = h;
                break;
              }
              p = p.return;
            }
            h = p;
          }
          gt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, i = t.pendingProps.children, Rr(t, n), a = Ot(a), i = i(a), t.flags |= 1, gt(e, t, i, n), t.child;
      case 14:
        return i = t.type, a = qt(i, t.pendingProps), a = qt(i.type, a), Fd(e, t, i, a, n);
      case 15:
        return Wd(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : qt(i, a), Yl(e, t), t.tag = 1, jt(i) ? (e = !0, Dl(t)) : e = !1, Rr(t, n), kd(t, i, a), qo(t, i, a, n), na(null, t, i, !0, e, n);
      case 19:
        return Td(e, t, n);
      case 22:
        return Nd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function ah(e, t) {
    return Oc(e, t);
  }
  function Up(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ht(e, t, n, i) {
    return new Up(e, t, n, i);
  }
  function ja(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Hp(e) {
    if (typeof e == "function") return ja(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Me) return 11;
      if (e === Ke) return 14;
    }
    return 2;
  }
  function Yn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ht(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ri(e, t, n, i, a, h) {
    var p = 2;
    if (i = e, typeof e == "function") ja(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case de:
        return xr(n.children, a, h, t);
      case _e:
        p = 8, a |= 8;
        break;
      case xe:
        return e = Ht(12, n, t, a | 2), e.elementType = xe, e.lanes = h, e;
      case Ie:
        return e = Ht(13, n, t, a), e.elementType = Ie, e.lanes = h, e;
      case wt:
        return e = Ht(19, n, t, a), e.elementType = wt, e.lanes = h, e;
      case Be:
        return si(n, a, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Xe:
            p = 10;
            break e;
          case Wt:
            p = 9;
            break e;
          case Me:
            p = 11;
            break e;
          case Ke:
            p = 14;
            break e;
          case ct:
            p = 16, i = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Ht(p, n, t, a), t.elementType = e, t.type = i, t.lanes = h, t;
  }
  function xr(e, t, n, i) {
    return e = Ht(7, e, i, t), e.lanes = n, e;
  }
  function si(e, t, n, i) {
    return e = Ht(22, e, i, t), e.elementType = Be, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ca(e, t, n) {
    return e = Ht(6, e, null, t), e.lanes = n, e;
  }
  function Ea(e, t, n) {
    return t = Ht(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Vp(e, t, n, i, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gi(0), this.expirationTimes = Gi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gi(0), this.identifierPrefix = i, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function Sa(e, t, n, i, a, h, p, m, v) {
    return e = new Vp(e, t, n, m, v), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = Ht(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, To(h), e;
  }
  function Yp(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ae, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function ch(e) {
    if (!e) return zn;
    e = e._reactInternals;
    e: {
      if (rr(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (jt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (jt(n)) return zu(e, n, t);
    }
    return t;
  }
  function uh(e, t, n, i, a, h, p, m, v) {
    return e = Sa(n, i, !0, e, a, h, p, m, v), e.context = ch(null), n = e.current, i = mt(), a = Hn(n), h = mn(i, a), h.callback = t ?? null, Rn(n, h, a), e.current.lanes = a, os(e, a, i), St(e, i), e;
  }
  function li(e, t, n, i) {
    var a = t.current, h = mt(), p = Hn(a);
    return n = ch(n), t.context === null ? t.context = n : t.pendingContext = n, t = mn(h, p), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Rn(a, t, p), e !== null && (tn(e, a, p, h), $l(e, a, p)), p;
  }
  function ii(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function dh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Aa(e, t) {
    dh(e, t), (e = e.alternate) && dh(e, t);
  }
  function Qp() {
    return null;
  }
  var hh = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ba(e) {
    this._internalRoot = e;
  }
  oi.prototype.render = ba.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    li(e, t, null, null);
  }, oi.prototype.unmount = ba.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      hr(function() {
        li(null, e, null, null);
      }), t[hn] = null;
    }
  };
  function oi(e) {
    this._internalRoot = e;
  }
  oi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Kc();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Mn.length && t !== 0 && t < Mn[n].priority; n++) ;
      Mn.splice(n, 0, e), n === 0 && qc(e);
    }
  };
  function Da(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ai(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function fh() {
  }
  function Xp(e, t, n, i, a) {
    if (a) {
      if (typeof i == "function") {
        var h = i;
        i = function() {
          var F = ii(p);
          h.call(F);
        };
      }
      var p = uh(t, i, e, 0, null, !1, !1, "", fh);
      return e._reactRootContainer = p, e[hn] = p.current, ks(e.nodeType === 8 ? e.parentNode : e), hr(), p;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof i == "function") {
      var m = i;
      i = function() {
        var F = ii(v);
        m.call(F);
      };
    }
    var v = Sa(e, 0, !1, null, null, !1, !1, "", fh);
    return e._reactRootContainer = v, e[hn] = v.current, ks(e.nodeType === 8 ? e.parentNode : e), hr(function() {
      li(t, v, n, i);
    }), v;
  }
  function ci(e, t, n, i, a) {
    var h = n._reactRootContainer;
    if (h) {
      var p = h;
      if (typeof a == "function") {
        var m = a;
        a = function() {
          var v = ii(p);
          m.call(v);
        };
      }
      li(t, p, e, a);
    } else p = Xp(n, t, e, a, i);
    return ii(p);
  }
  Qc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = is(t.pendingLanes);
          n !== 0 && (Zi(t, n | 1), St(t, Ze()), (je & 6) === 0 && (Vr = Ze() + 500, Tn()));
        }
        break;
      case 13:
        hr(function() {
          var i = gn(e, 1);
          if (i !== null) {
            var a = mt();
            tn(i, e, 1, a);
          }
        }), Aa(e, 1);
    }
  }, qi = function(e) {
    if (e.tag === 13) {
      var t = gn(e, 134217728);
      if (t !== null) {
        var n = mt();
        tn(t, e, 134217728, n);
      }
      Aa(e, 134217728);
    }
  }, Xc = function(e) {
    if (e.tag === 13) {
      var t = Hn(e), n = gn(e, t);
      if (n !== null) {
        var i = mt();
        tn(n, e, t, i);
      }
      Aa(e, t);
    }
  }, Kc = function() {
    return We;
  }, Gc = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, Hi = function(e, t, n) {
    switch (t) {
      case "input":
        if (_(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var a = Al(i);
              if (!a) throw Error(o(90));
              Xt(i), _(i, a);
            }
          }
        }
        break;
      case "textarea":
        fe(e, n);
        break;
      case "select":
        t = n.value, t != null && Q(e, !!n.multiple, t, !1);
    }
  }, Bc = va, Pc = hr;
  var Kp = { usingClientEntryPoint: !1, Events: [Es, Mr, Al, Mc, _c, va] }, Ts = { findFiberByHostInstance: sr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Gp = { bundleType: Ts.bundleType, version: Ts.version, rendererPackageName: Ts.rendererPackageName, rendererConfig: Ts.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: le.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Lc(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ts.findFiberByHostInstance || Qp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ui = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ui.isDisabled && ui.supportsFiber) try {
      ol = ui.inject(Gp), nn = ui;
    } catch {
    }
  }
  return At.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kp, At.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Da(t)) throw Error(o(200));
    return Yp(e, t, null, n);
  }, At.createRoot = function(e, t) {
    if (!Da(e)) throw Error(o(299));
    var n = !1, i = "", a = hh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = Sa(e, 1, !1, null, null, n, !1, i, a), e[hn] = t.current, ks(e.nodeType === 8 ? e.parentNode : e), new ba(t);
  }, At.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Lc(t), e = e === null ? null : e.stateNode, e;
  }, At.flushSync = function(e) {
    return hr(e);
  }, At.hydrate = function(e, t, n) {
    if (!ai(t)) throw Error(o(200));
    return ci(null, e, t, !0, n);
  }, At.hydrateRoot = function(e, t, n) {
    if (!Da(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, a = !1, h = "", p = hh;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (h = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = uh(t, null, e, 1, n ?? null, a, !1, h, p), e[hn] = t.current, ks(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new oi(t);
  }, At.render = function(e, t, n) {
    if (!ai(t)) throw Error(o(200));
    return ci(null, e, t, !1, n);
  }, At.unmountComponentAtNode = function(e) {
    if (!ai(e)) throw Error(o(40));
    return e._reactRootContainer ? (hr(function() {
      ci(null, null, e, !1, function() {
        e._reactRootContainer = null, e[hn] = null;
      });
    }), !0) : !1;
  }, At.unstable_batchedUpdates = va, At.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!ai(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ci(e, t, n, !1, i);
  }, At.version = "18.3.1-next-f1338f8080-20240426", At;
}
var kh;
function ix() {
  if (kh) return Na.exports;
  kh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (l) {
        console.error(l);
      }
  }
  return r(), Na.exports = lx(), Na.exports;
}
var jh;
function ox() {
  if (jh) return di;
  jh = 1;
  var r = ix();
  return di.createRoot = r.createRoot, di.hydrateRoot = r.hydrateRoot, di;
}
var ax = ox();
let qn = null, qh;
const Ia = new Promise((r) => qh = r), cx = (r) => {
  qn || qh(r.connection), qn = r;
}, ux = (r) => {
  var l;
  return ((l = qn == null ? void 0 : qn.states[r]) == null ? void 0 : l.attributes.friendly_name) ?? r;
};
class Ys extends Error {
  constructor(l, o) {
    super(l), this.code = o;
  }
}
const Jh = (r) => {
  const { message: l, code: o } = r ?? {};
  return o === "unknown_command" || o === "not_found" ? new Ys("Presence Pro is not running yet", o) : !l || typeof o != "string" ? new Ys("The connection to Home Assistant was lost", "connection") : new Ys(l, o);
}, Xn = async (r, l = {}) => {
  try {
    return await ((qn == null ? void 0 : qn.connection) ?? await Ia).sendMessagePromise({ type: r, ...l });
  } catch (o) {
    throw Jh(o);
  }
}, hi = (r, l, o, c = {}) => Xn("call_service", { domain: r, service: l, service_data: c, target: { entity_id: o } }), vt = {
  onConnection: async (r, l) => (await Ia).addEventListener(r, l),
  /** Has to be called again after a lost connection. */
  subscribe: async (r) => {
    try {
      await (await Ia).subscribeMessage(r, { type: "presence_pro/subscribe" }, { resubscribe: !1 });
    } catch (l) {
      throw Jh(l);
    }
  },
  getPlan: () => Xn("presence_pro/plan/get"),
  savePlan: (r, l, o = !1) => Xn("presence_pro/plan/save", { plan: r, revision: l, replace: o }),
  applyPlan: (r) => Xn("presence_pro/plan/apply", { revision: r }),
  importable: () => Xn("presence_pro/import"),
  areas: () => Xn("config/area_registry/list"),
  /** Automations, scripts and the like that use an entity. */
  usedBy: async (r) => {
    const l = await Xn("search/related", { item_type: "entity", item_id: r });
    return ["automation", "script", "scene", "group"].flatMap((o) => l[o] ?? []);
  },
  changeSetting: (r, l, o) => {
    const c = r.entities[l.key];
    switch (l.control) {
      case "number":
        return hi("number", "set_value", c, { value: o });
      case "select":
        return hi("select", "select_option", c, { option: o });
      case "button":
        return hi("button", "press", c);
      default:
        return hi(l.control, o ? "turn_on" : "turn_off", c);
    }
  },
  history: async (r, l, o) => {
    const c = await Xn("history/history_during_period", {
      start_time: new Date(l).toISOString(),
      end_time: new Date(o).toISOString(),
      entity_ids: r,
      include_start_time_state: !0,
      significant_changes_only: !1,
      minimal_response: !0,
      no_attributes: !0
    });
    return Object.fromEntries(Object.entries(c).map(([d, u]) => [d, u.map((f) => [f.lc ?? f.lu, f.s])]));
  }
};
var K = sc();
const ef = ["regular", "exclusion"], dx = ["single", "double", "sliding", "opening"], Wi = ["updateSpeed", "targetUpdateRate", "trackingBehaviour", "staleTargetReset", "staleTargetResetTimeout"], hx = (r, l) => ({
  id: r,
  name: l,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: []
});
class fx extends Error {
}
const mr = 100, Ba = 15, wi = 3600, Pa = 120, ki = 720, Ch = 1e6, Vt = (r, l) => {
  throw new fx(`${r} ${l}`);
}, cn = (r, l) => r !== null && typeof r == "object" && !Array.isArray(r) ? r : Vt(l, "must be an object"), Kn = (r, l, o, c) => Array.isArray(r) ? r.length > o ? Vt(l, `has more than ${o} items`) : r.map((d, u) => c(d, `${l}[${u}]`)) : Vt(l, "must be a list"), gr = (r, l, o = 100) => typeof r == "string" && r.length <= o ? r : Vt(l, `must be text of at most ${o} characters`), Hs = (r, l) => gr(r, l) || Vt(l, "must not be empty"), yt = (r, l, o = -Ch, c = Ch) => typeof r == "number" && Number.isFinite(r) && r >= o && r <= c ? r : Vt(l, `must be a number between ${o} and ${c}`), fi = (r, l, o) => o.includes(r) ? r : Vt(l, `must be one of ${o.join(", ")}`), px = (r, l) => {
  const o = cn(r, l);
  return { x: yt(o.x, `${l}.x`), y: yt(o.y, `${l}.y`) };
}, Eh = (r, l, o) => {
  const c = Kn(r, l, o, px);
  return c.length >= 3 ? c : Vt(l, "needs at least 3 points");
}, Sh = (r, l) => {
  const o = r === void 0 ? {} : cn(r, l);
  return Object.fromEntries(
    Wi.filter((c) => o[c] !== void 0).map((c) => {
      const d = o[c];
      return [c, typeof d == "boolean" ? d : typeof d == "number" ? yt(d, `${l}.${c}`, 0) : Hs(d, `${l}.${c}`)];
    })
  );
}, tf = (r) => {
  const l = cn(r, "plan");
  l.version !== 2 && Vt("plan.version", "must be 2");
  const o = l.delays === void 0, c = o ? {} : cn(l.delays, "plan.delays"), d = (k, C, N, A) => {
    const D = k == null ? null : yt(k, C, 0, N);
    return o && D === A ? null : D;
  }, u = (k, C) => ({
    areaId: k.areaId == null ? null : gr(k.areaId, `${C}.areaId`),
    offDelay: d(k.offDelay, `${C}.offDelay`, wi, Ba)
  }), f = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), g = (k, C) => {
    const N = Hs(k, C);
    return f.has(N) && Vt(C, "is used twice"), f.add(N), N;
  }, y = Kn(l.floors, "plan.floors", 50, (k, C) => {
    const N = cn(k, C), A = Kn(N.sensors, `${C}.sensors`, 100, (D, W) => {
      const M = cn(D, W), Y = Hs(M.id, `${W}.id`);
      return x.has(Y) && Vt(`${W}.id`, "is placed twice"), x.add(Y), {
        id: Y,
        x: yt(M.x, `${W}.x`),
        y: yt(M.y, `${W}.y`),
        rotation: yt(M.rotation, `${W}.rotation`, -360, 360),
        settings: Sh(M.settings, `${W}.settings`)
      };
    });
    return {
      id: g(N.id, `${C}.id`),
      name: gr(N.name, `${C}.name`),
      rooms: Kn(N.rooms, `${C}.rooms`, 200, (D, W) => {
        const M = cn(D, W), Y = Eh(M.points, `${W}.points`, mr);
        return {
          id: g(M.id, `${W}.id`),
          name: gr(M.name, `${W}.name`),
          points: Y,
          material: gr(M.material, `${W}.material`),
          doors: Kn(M.doors, `${W}.doors`, 100, (me, le) => {
            const H = cn(me, le), ae = yt(H.segment, `${le}.segment`, 0, Y.length - 1);
            return Number.isInteger(ae) || Vt(`${le}.segment`, "must be a whole number"), {
              id: g(H.id, `${le}.id`),
              segment: ae,
              position: yt(H.position, `${le}.position`, 0, 1),
              width: yt(H.width, `${le}.width`, 100, 2e4),
              style: fi(H.style, `${le}.style`, dx),
              swing: fi(H.swing, `${le}.swing`, ["in", "out"]),
              hinge: fi(H.hinge, `${le}.hinge`, ["left", "right"]),
              stairs: H.stairs == null ? null : Hs(H.stairs, `${le}.stairs`)
            };
          }),
          hold: d(M.hold, `${W}.hold`, ki, Pa),
          ...u(M, W)
        };
      }),
      furniture: Kn(N.furniture, `${C}.furniture`, 1e3, (D, W) => {
        const M = cn(D, W);
        return {
          id: g(M.id, `${W}.id`),
          typeId: gr(M.typeId, `${W}.typeId`),
          x: yt(M.x, `${W}.x`),
          y: yt(M.y, `${W}.y`),
          width: yt(M.width, `${W}.width`, 10, 5e4),
          depth: yt(M.depth, `${W}.depth`, 10, 5e4),
          rotation: yt(M.rotation, `${W}.rotation`, -360, 360),
          mirrored: M.mirrored === !0
        };
      }),
      sensors: A,
      zones: Kn(N.zones, `${C}.zones`, 1e3, (D, W) => {
        const M = cn(D, W);
        return {
          id: g(M.id, `${W}.id`),
          name: gr(M.name, `${W}.name`),
          type: fi(M.type, `${W}.type`, ef),
          points: Eh(M.points, `${W}.points`, mr),
          sensorIds: M.sensorIds == null ? null : Kn(M.sensorIds, `${W}.sensorIds`, 100, Hs),
          ...u(M, W)
        };
      })
    };
  }), w = new Map(y.flatMap((k) => k.rooms.flatMap((C) => C.doors.map((N) => [N.id, { floor: k, door: N }]))));
  for (const { floor: k, door: C } of w.values()) {
    const N = C.stairs === null ? void 0 : w.get(C.stairs);
    (!N || N.floor === k || N.door.stairs !== C.id) && (C.stairs = null);
  }
  return {
    version: 2,
    delays: {
      offDelay: d(c.offDelay, "plan.delays.offDelay", wi, Ba) ?? Ba,
      hold: d(c.hold, "plan.delays.hold", ki, Pa) ?? Pa
    },
    settings: Sh(l.settings, "plan.settings"),
    floors: y
  };
}, Ne = (r, l) => ({ x: r.x + l.x, y: r.y + l.y }), Je = (r, l) => ({ x: r.x - l.x, y: r.y - l.y }), Se = (r, l) => Math.hypot(r.x - l.x, r.y - l.y), bt = (r, l) => {
  const o = l * Math.PI / 180, c = Math.cos(o), d = Math.sin(o);
  return { x: r.x * c - r.y * d, y: r.x * d + r.y * c };
}, xx = (r, l, o) => Ne(bt(Je(r, l), o), l), vr = (r) => {
  const l = (r % 360 + 360) % 360;
  return l > 180 ? l - 360 : l;
}, gx = (r, l, o) => Ne(bt(o, r.rotation + l), r), lc = (r) => bt({ x: 0, y: 1 }, r), Qt = (r) => {
  let l = 1 / 0, o = 1 / 0, c = -1 / 0, d = -1 / 0;
  for (const u of r)
    l = Math.min(l, u.x), o = Math.min(o, u.y), c = Math.max(c, u.x), d = Math.max(d, u.y);
  return { minX: l, minY: o, maxX: c, maxY: d };
}, Sn = (r) => {
  let l = 0;
  return r.forEach((o, c) => {
    const d = r[(c + 1) % r.length];
    l += o.x * d.y - d.x * o.y;
  }), l / 2;
}, Gr = (r, l) => {
  let o = !1;
  for (let c = 0, d = l.length - 1; c < l.length; d = c++) {
    const u = l[c], f = l[d];
    u.y > r.y != f.y > r.y && r.x < (f.x - u.x) * (r.y - u.y) / (f.y - u.y) + u.x && (o = !o);
  }
  return o;
}, Qs = (r, l, o) => {
  const c = Je(o, l), d = c.x * c.x + c.y * c.y, u = d === 0 ? 0 : Math.min(1, Math.max(0, ((r.x - l.x) * c.x + (r.y - l.y) * c.y) / d)), f = { x: l.x + c.x * u, y: l.y + c.y * u };
  return { point: f, t: u, distance: Se(r, f) };
}, nf = (r) => {
  const l = Sn(r);
  if (Math.abs(l) > 1) {
    let u = 0, f = 0;
    r.forEach((g, y) => {
      const w = r[(y + 1) % r.length], k = g.x * w.y - w.x * g.y;
      u += (g.x + w.x) * k, f += (g.y + w.y) * k;
    });
    const x = { x: u / (6 * l), y: f / (6 * l) };
    if (Gr(x, r)) return x;
  }
  const o = Qt(r);
  let c = { x: (o.minX + o.maxX) / 2, y: (o.minY + o.maxY) / 2 }, d = 0;
  for (let u = 1; u < 10; u++) {
    const f = o.minY + (o.maxY - o.minY) * u / 10, x = [];
    r.forEach((g, y) => {
      const w = r[(y + 1) % r.length];
      g.y > f != w.y > f && x.push(g.x + (f - g.y) / (w.y - g.y) * (w.x - g.x));
    }), x.sort((g, y) => g - y);
    for (let g = 0; g + 1 < x.length; g += 2)
      x[g + 1] - x[g] > d && (d = x[g + 1] - x[g], c = { x: (x[g] + x[g + 1]) / 2, y: f });
  }
  return c;
}, mx = (r, l, o, c) => {
  const d = bt(Je(r, l), -l.rotation), u = Math.hypot(d.x, d.y);
  return u > o ? !1 : u < 1 ? !0 : Math.abs(Math.atan2(d.x, d.y) * 180 / Math.PI) <= c / 2;
}, rf = (r, l = 20) => {
  const o = Qt(r), c = [];
  for (let d = 0; d < l; d++)
    for (let u = 0; u < l; u++) {
      const f = {
        x: o.minX + (d + 0.5) / l * (o.maxX - o.minX),
        y: o.minY + (u + 0.5) / l * (o.maxY - o.minY)
      };
      Gr(f, r) && c.push(f);
    }
  return c;
}, yx = (r, l, o, c) => {
  const d = rf(r);
  return d.length === 0 ? 0 : d.filter((u) => mx(u, l, o, c)).length / d.length;
}, pi = (r, l, o) => (l.x - r.x) * (o.y - r.y) - (l.y - r.y) * (o.x - r.x), vx = (r) => {
  const l = r.length;
  for (let o = 0; o < l; o++)
    for (let c = o + 2; c < l; c++) {
      if (o === 0 && c === l - 1) continue;
      const d = r[o], u = r[(o + 1) % l], f = r[c], x = r[(c + 1) % l];
      if (pi(d, u, f) * pi(d, u, x) < 0 && pi(f, x, d) * pi(f, x, u) < 0) return !0;
    }
  return !1;
}, ic = (r, l, o) => ({
  ...r,
  rooms: r.rooms.map((c) => c.id === l ? o(c) : c)
}), oc = (r, l, o) => ({
  ...r,
  zones: r.zones.map((c) => c.id === l ? { ...c, ...o } : c)
}), Xs = (r, l, o) => ({
  ...r,
  sensors: r.sensors.map((c) => c.id === l ? { ...c, ...o } : c)
}), Ua = (r, l, o) => ({
  ...r,
  furniture: r.furniture.map((c) => c.id === l ? { ...c, ...o } : c)
}), wx = (r, l, o) => ({
  ...r,
  rooms: r.rooms.map((c) => ({ ...c, doors: c.doors.map((d) => d.id === l ? { ...d, ...o } : d) }))
}), Ha = (r, l, o, c) => l === "furniture" ? { ...r, furniture: r.furniture.map((d) => o.includes(d.id) ? { ...d, ...Ne(d, c) } : d) } : { ...r, zones: r.zones.map((d) => o.includes(d.id) ? { ...d, points: d.points.map((u) => Ne(u, c)) } : d) }, kx = (r, l, o, c) => {
  const d = Qt([o, c]), u = (x) => {
    const { minX: g, minY: y, maxX: w, maxY: k } = Qt(x);
    return { x: (g + w) / 2, y: (y + k) / 2 };
  };
  return (l === "furniture" ? r.furniture.map((x) => ({ id: x.id, at: x })) : r.zones.map((x) => ({ id: x.id, at: u(x.points) }))).filter(({ at: x }) => x.x >= d.minX && x.x <= d.maxX && x.y >= d.minY && x.y <= d.maxY).map((x) => x.id);
}, jx = (r, l, o) => {
  const c = [l, o], d = (u) => c.includes(u.id) ? u.id === l ? o : l : c.includes(u.stairs) ? null : u.stairs;
  return {
    ...r,
    floors: r.floors.map((u) => ({ ...u, rooms: u.rooms.map((f) => ({ ...f, doors: f.doors.map((x) => ({ ...x, stairs: d(x) })) })) }))
  };
}, Tt = (r, l) => {
  const o = r.points[l], c = r.points[(l + 1) % r.points.length];
  return { a: o, b: c, length: Se(o, c) };
}, ac = (r, l, o) => {
  const c = o > 0 ? l / o / 2 : 1;
  return c >= 0.5 ? 0.5 : Math.min(1 - c, Math.max(c, r));
}, Ks = (r, l) => {
  const { a: o, b: c } = Tt(r, l.segment);
  return { x: o.x + (c.x - o.x) * l.position, y: o.y + (c.y - o.y) * l.position };
}, Zs = (r, l, o) => {
  let c = null;
  const d = (u) => u.id === o ? 2 : Gr(l, u.points) ? 1 : 0;
  for (const u of [...r].sort((f, x) => d(x) - d(f)))
    u.points.forEach((f, x) => {
      const { a: g, b: y } = Tt(u, x), w = Qs(l, g, y);
      (!c || w.distance < c.distance - 1) && (c = { room: u, segment: x, position: w.t, point: w.point, distance: w.distance });
    });
  return c;
}, sf = (r, l, o, c) => {
  const d = r.rooms.find((g) => g.doors.some((y) => y.id === l.id)), u = Zs(r.rooms, o, d == null ? void 0 : d.id);
  if (!u || u.distance > c) return null;
  const { length: f } = Tt(u.room, u.segment), x = { ...l, segment: u.segment, position: ac(u.position, l.width, f) };
  return {
    ...r,
    rooms: r.rooms.map((g) => {
      const y = g.doors.filter((w) => w.id !== l.id);
      return g.id === u.room.id ? { ...g, doors: [...y, x] } : { ...g, doors: y };
    })
  };
}, cc = (r, l) => {
  const o = { ...r, points: l }, c = l.length === r.points.length;
  return {
    ...o,
    doors: r.doors.map((d) => {
      const u = c ? { segment: d.segment, position: d.position } : Zs([o], Ks(r, d)), { length: f } = Tt(o, u.segment);
      return { ...d, segment: u.segment, position: ac(u.position, d.width, f) };
    })
  };
}, Cx = (r, l, o) => [...r.slice(0, l + 1), o, ...r.slice(l + 1)], Ah = (r, l) => r.length <= 3 ? r : r.filter((o, c) => c !== l), ji = (r, l) => {
  const o = Se(r, l) || 1;
  return { x: (l.x - r.x) / o, y: (l.y - r.y) / o };
}, bh = (r, l, o) => {
  const c = (l + 1) % r.length, d = ji(r[l], r[c]), u = o.x * -d.y + o.y * d.x, f = { x: -d.y * u, y: d.x * u };
  return r.map((x, g) => g === l || g === c ? Ne(x, f) : x);
}, Ex = (r, l, o) => {
  const c = r.length, d = (l + 1) % c, u = (l + 2) % c, f = ji(r[l], r[d]), x = o - Se(r[l], r[d]), g = { x: f.x * x, y: f.y * x }, y = ji(r[d], r[u]), w = Math.abs(f.x * y.x + f.y * y.y) < 0.01;
  return r.map((k, C) => C === d || w && c > 3 && C === u ? Ne(k, g) : k);
}, lf = (r, l) => {
  const o = Qt([r, l]);
  return [
    { x: o.minX, y: o.minY },
    { x: o.maxX, y: o.minY },
    { x: o.maxX, y: o.maxY },
    { x: o.minX, y: o.maxY }
  ];
}, of = (r) => r.toSorted((l, o) => Math.abs(Sn(l.points)) - Math.abs(Sn(o.points))), mi = (r, l) => of(r.rooms).find((o) => Gr(l, o.points)), af = (r, l) => {
  const o = lc(l.rotation);
  return mi(r, { x: l.x + o.x * 300, y: l.y + o.y * 300 });
}, qs = (r, l) => {
  const o = rf(l.points);
  let c, d = 0;
  for (const u of of(r.rooms)) {
    const f = o.filter((x) => Gr(x, u.points)).length;
    f > d && ([c, d] = [u, f]);
  }
  return c;
}, uc = (r, l) => ({
  furniture: new Set(r.furniture.filter((o) => Gr(o, l.points)).map((o) => o.id)),
  sensors: new Set(r.sensors.filter((o) => {
    var c;
    return ((c = af(r, o)) == null ? void 0 : c.id) === l.id;
  }).map((o) => o.id)),
  zones: new Set(r.zones.filter((o) => {
    var c;
    return ((c = qs(r, o)) == null ? void 0 : c.id) === l.id;
  }).map((o) => o.id))
}), cf = (r, l, o, c, d) => ({
  ...r,
  rooms: r.rooms.map((u) => u.id === l ? { ...u, points: u.points.map(c) } : u),
  furniture: r.furniture.map(
    (u) => o.furniture.has(u.id) ? { ...u, ...c(u), rotation: vr(u.rotation + d) } : u
  ),
  sensors: r.sensors.map(
    (u) => o.sensors.has(u.id) ? { ...u, ...c(u), rotation: vr(u.rotation + d) } : u
  ),
  zones: r.zones.map((u) => o.zones.has(u.id) ? { ...u, points: u.points.map(c) } : u)
}), dc = (r, l, o, c) => cf(r, l, o, (d) => ({ x: d.x + c.x, y: d.y + c.y }), 0), Dh = 1e3, Sx = (r, l, o) => {
  const c = new Set(o);
  return l.reduce((d, u) => {
    const [f] = u.rooms, x = Qt(d.rooms.length > 0 ? d.rooms.flatMap((C) => C.points) : [{ x: -Dh, y: 0 }]), g = Qt(f.points), y = { furniture: new Set(u.furniture.map((C) => C.id)), sensors: new Set(u.sensors.map((C) => C.id)), zones: new Set(u.zones.map((C) => C.id)) }, w = dc(u, f.id, y, { x: x.maxX + Dh - g.minX, y: x.minY - g.minY }), k = w.sensors.some((C) => c.has(C.id));
    return w.sensors.forEach((C) => c.add(C.id)), {
      ...d,
      rooms: [...d.rooms, ...w.rooms],
      furniture: [...d.furniture, ...w.furniture],
      sensors: k ? d.sensors : [...d.sensors, ...w.sensors],
      zones: k ? d.zones : [...d.zones, ...w.zones]
    };
  }, r);
}, Ax = (r, l, o) => {
  const c = r.rooms.find((x) => x.id === l);
  if (!c) return r;
  const d = Qt(c.points), u = { x: (d.minX + d.maxX) / 2, y: (d.minY + d.maxY) / 2 }, f = (x) => ({ x: Math.round(x.x * 10) / 10, y: Math.round(x.y * 10) / 10 });
  return cf(r, l, uc(r, c), (x) => f(xx(x, u, o)), o);
}, uf = (r, l, o) => {
  const c = Zs(r, l);
  if (!c || c.distance > o) return null;
  const { room: d, segment: u } = c, f = Sn(d.points) > 0 ? 1 : -1, x = d.points.length, g = (C) => {
    const { a: N, b: A } = Tt(d, C), D = ji(N, A);
    return { x: -D.y * f, y: D.x * f };
  }, y = [u, (u + 1) % x].find((C) => Se(d.points[C], c.point) <= o), w = y === void 0 ? c.point : d.points[y], k = y === void 0 ? g(u) : Ne(g((y + x - 1) % x), g(y));
  return { x: w.x, y: w.y, rotation: vr(Math.atan2(-k.x, k.y) * 180 / Math.PI) };
}, bx = { regular: "Zone", exclusion: "Exclusion" }, hc = (r) => bx[r], Zr = (r) => {
  let l = r;
  const o = /* @__PURE__ */ new Set(), c = (d) => (o.add(d), () => o.delete(d));
  return {
    get: () => l,
    set: (d) => {
      l = { ...l, ...d }, o.forEach((u) => u());
    },
    subscribe: c,
    use: (d) => K.useSyncExternalStore(c, () => d(l))
  };
}, qr = () => (
  // crypto.randomUUID only exists on https, and many Home Assistant installs are plain http.
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (r) => r.toString(16).padStart(2, "0")).join("")
), Dx = 500, Fx = 5e3, ee = Zr({ plan: null, applied: null, save: "saved", error: null, past: [], future: [] });
let er = 0, An = null, Va, Os = null, wr = null;
const Ya = "presence-pro-unsaved", Wx = () => {
  try {
    const r = JSON.parse(localStorage.getItem(Ya) ?? "null");
    return r && { plan: tf(r.plan), revision: r.revision };
  } catch {
    return null;
  }
}, Ni = () => {
  try {
    const { plan: r } = ee.get();
    Js() ? localStorage.setItem(Ya, JSON.stringify({ plan: r, revision: er })) : localStorage.removeItem(Ya);
  } catch {
  }
}, Ci = async (r = !1) => {
  const { plan: l, save: o } = ee.get();
  if (Os) return Os;
  if (!(wr || !l || o === "conflict")) {
    if (l === An) {
      o === "failed" && ee.set({ save: "saved", error: null });
      return;
    }
    Os = Nx(l, r).finally(() => Os = null), await Os, ee.get().save === "saved" && ee.get().plan !== An && Jr();
  }
}, Nx = async (r, l) => {
  ee.set({ save: "saving" });
  try {
    er = (await vt.savePlan(r, er, l)).revision, An = r, ee.set({ save: "saved", error: null });
  } catch (o) {
    const c = o instanceof Ys && o.code === "conflict";
    ee.set({ save: c ? "conflict" : "failed", error: o.message }), c || Jr(Fx);
  }
  Ni();
}, fc = async () => {
  clearTimeout(Va), await Ci(), Js() && await Ci();
}, Mx = (r) => ee.set({ applied: r }), _x = async () => {
  await fc();
  const { plan: r, error: l } = ee.get();
  if (!r || Js()) throw new Error(l ?? "The plan could not be saved");
  try {
    await vt.applyPlan(er);
  } catch (o) {
    throw o instanceof Ys && o.code === "conflict" && (An = null, ee.set({ save: "conflict", error: o.message })), o;
  }
  ee.set({ applied: r });
}, Bx = () => un((r) => ee.get().applied ?? r), Jr = (r = Dx) => {
  clearTimeout(Va), Va = setTimeout(() => void Ci(), r);
}, Js = () => ee.get().plan !== An, Ei = async () => {
  try {
    const r = await vt.getPlan();
    er = r.revision, An = r.plan, ee.set({ plan: r.plan, applied: r.applied, save: "saved", error: null, past: [], future: [] });
    const l = Wx();
    if (!l) return;
    l.revision === er ? (ee.set({ plan: l.plan, past: [r.plan] }), Jr()) : (An = null, ee.set({ plan: l.plan, save: "conflict" }));
  } catch (r) {
    ee.set({ save: "failed", error: r.message });
  }
}, df = async () => {
  if (!ee.get().plan) return Ei();
  const r = await vt.getPlan();
  if (r.revision !== er && !Js()) return Ei();
  ee.set({ applied: r.applied });
}, Px = async () => {
  An = ee.get().plan, Ni(), await Ei();
}, $x = async () => {
  er = (await vt.getPlan()).revision, An = null, ee.set({ save: "failed" }), await Ci(!0);
}, un = (r) => {
  const { plan: l, past: o } = ee.get();
  if (!l) return;
  const c = r(l);
  c !== l && (ee.set({ plan: c, past: [...o, l].slice(-100), future: [] }), Jr());
}, et = (r, l) => un((o) => hf(o, r, l)), hf = (r, l, o) => {
  const c = r.floors.map((d) => d.id === l ? o(d) : d);
  return c.some((d, u) => d !== r.floors[u]) ? { ...r, floors: c } : r;
}, zx = () => {
  wr = ee.get().plan;
}, Tx = (r, l) => {
  wr && ee.set({ plan: hf(wr, r, l) });
}, Fh = (r) => {
  const l = wr;
  if (wr = null, !l) return;
  const { plan: o, past: c } = ee.get();
  r ? o !== l && ee.set({ past: [...c, l].slice(-100), future: [] }) : ee.set({ plan: l }), Jr();
}, ff = (r, l) => {
  const o = ee.get(), c = o[r].at(-1);
  !c || !o.plan || wr || (ee.set({
    plan: c,
    [r]: o[r].slice(0, -1),
    [l]: [...o[l], o.plan]
  }), Jr());
}, pf = () => ff("past", "future"), Qa = () => ff("future", "past"), Lx = (r, l) => un((o) => ({ ...o, floors: [...o.floors, hx(r, l)] })), Rx = 3e3, Ox = { people: [], ghosts: [], areas: {} }, ue = Zr({ online: !1, error: null, sensors: null, states: {}, tracking: Ox, entities: {} }), Ix = (r) => {
  switch (r.type) {
    case "init":
      return ue.set({ online: !0, error: null, sensors: r.sensors, states: r.states, tracking: r.live, entities: r.entities });
    case "states": {
      const l = { ...ue.get().states };
      for (const [o, c] of Object.entries(r.states))
        c ? l[o] = c : delete l[o];
      return ue.set({ states: l });
    }
    case "live":
      return ue.set({ tracking: r });
    case "applied":
      return Mx(r.plan), void df().catch(() => {
      });
    case "stopped":
      return ue.set({ online: !1 }), void Si();
  }
};
let Vs = 0;
const Si = async () => {
  const r = ++Vs;
  try {
    await vt.subscribe((l) => r === Vs && Ix(l)), await df();
  } catch (l) {
    if (r !== Vs) return;
    ue.set({ online: !1, error: l.message }), setTimeout(() => r === Vs && void Si(), Rx);
  }
}, Ux = async () => {
  await vt.onConnection("disconnected", () => {
    Vs++, ue.set({ online: !1, error: null });
  }), await vt.onConnection("ready", () => void Si()), await Si();
}, Hx = (r) => ue.use((l) => r ? l.states[r] : void 0), pc = (r) => ue.use((l) => {
  var o;
  return (o = l.sensors) == null ? void 0 : o.find((c) => c.id === r);
}), Vx = { mm: 1, cm: 10, m: 1e3, in: 25.4, ft: 304.8, yd: 914.4 }, Xa = (r) => {
  const l = Number(r == null ? void 0 : r.state);
  return r && r.state !== "" && Number.isFinite(l) ? l * (Vx[r.unit ?? "mm"] ?? 1) : null;
}, xf = (r) => !r || r.state === "unavailable", tr = (r, l) => !r.online || !l || xf(r.states[l.entities.presence ?? l.entities.target1X]), gf = (r) => r.disabled.includes("installationAngle"), Ai = (r, l) => {
  var d;
  const o = l.entities.installationAngle;
  if (!o) return gf(l) ? null : 0;
  const c = Number((d = r[o]) == null ? void 0 : d.state);
  return r[o] && Number.isFinite(c) ? c : null;
}, xc = (r, l) => Xa(r[l.entities.maxDistance]) || l.maxRangeMm, Yx = 0.6, Ka = (r, l) => {
  var f, x, g, y, w;
  const o = (k) => r[l.entities[k]], c = (k, C, N) => {
    var W, M;
    const A = l.settings.find((Y) => Y.key === k), D = (M = (W = o(k)) == null ? void 0 : W.options) == null ? void 0 : M.find((Y) => C.test(Y));
    return A && D ? [{ setting: A, value: D, why: N }] : [];
  }, d = Number(((x = /\d+/.exec(((f = o("targetUpdateRate")) == null ? void 0 : f.state) ?? "")) == null ? void 0 : x[0]) ?? 1), u = Number(((y = /[\d.]+(?=s)/.exec(((g = o("updateSpeed")) == null ? void 0 : g.state) ?? "")) == null ? void 0 : y[0]) ?? 0.3);
  return [
    ...((w = o("trackingBehaviour")) == null ? void 0 : w.state) === "None" ? c("trackingBehaviour", /position/i, "It does not send positions, so Presence Pro sees nobody here.") : [],
    ...d * u > Yx ? c("targetUpdateRate", /^every update$/i, "It sends positions too slowly to follow someone who walks.") : []
  ];
}, mf = (r, l, o, c) => {
  const d = [];
  for (let u = 1; u <= l.targets; u++) {
    const { [`target${u}X`]: f, [`target${u}Y`]: x } = l.entities, g = f ? Xa(c(f)) : null, y = x ? Xa(c(x)) : null;
    g === null || y === null || g === 0 && y === 0 || d.push({ key: `${r.id}-${u}`, sensorId: r.id, at: gx(r, o, { x: g, y }) });
  }
  return d;
}, gc = (r, l) => r.flatMap((o) => {
  var u;
  const c = (u = l.sensors) == null ? void 0 : u.find((f) => f.id === o.id), d = c ? Ai(l.states, c) : null;
  return !c || d === null || tr(l, c) ? [] : mf(o, c, d, (f) => l.states[f]);
}), Qx = (r, l) => r.online ? r.tracking.people.filter((o) => o.floor === l) : [], Xx = 36e5, Kx = 6e4, Gx = 9 * 6e4, mc = {
  open: !1,
  loading: !1,
  error: null,
  hours: 24,
  start: 0,
  end: 0,
  occupancy: {},
  at: null,
  speed: 1,
  playing: !1,
  states: null
}, Re = Zr(mc);
let kn = null, Ga = [], yi = 0, Gn = null;
const Zx = 200, yc = () => {
  clearTimeout(Gn == null ? void 0 : Gn.timer), Gn == null || Gn.abort.abort(), Gn = null;
}, qx = (r) => (ue.get().sensors ?? []).filter((l) => r.sensors.some((o) => o.id === l.id)), Jx = (r, l) => {
  var d;
  if (!r) return;
  let o = 0, c = r.length;
  for (; o < c; ) {
    const u = o + c >> 1;
    r[u][0] * 1e3 <= l ? o = u + 1 : c = u;
  }
  return (d = r[o - 1]) == null ? void 0 : d[1];
}, yf = (r, l) => {
  const o = [];
  return (r ?? []).forEach(([c, d], u) => {
    d === "on" && o.push([c * 1e3, r[u + 1] ? r[u + 1][0] * 1e3 : l]);
  }), o;
}, Za = async (r, l = 24) => {
  const o = qx(r), c = [r, ...r.rooms, ...r.zones].flatMap((x) => ue.get().entities[`${x.id}-occupancy`] ?? []);
  Ga = o.flatMap(
    (x) => Object.entries(x.entities).flatMap(([g, y]) => /^(target\d+(X|Y)|installationAngle)$/.test(g) ? [y] : [])
  ), kn = null, yc();
  const d = ++yi, u = Date.now(), f = u - l * Xx;
  if (Re.set({ ...mc, open: !0, loading: c.length > 0, hours: l, start: f, end: u }), c.length !== 0)
    try {
      const x = await vt.history(c, f, u);
      d === yi && Re.set({ occupancy: x, loading: !1 });
    } catch (x) {
      d === yi && Re.set({ error: x.message, loading: !1 });
    }
}, Mi = () => {
  Re.get().open && (yi++, yc(), kn = null, Re.set(mc));
}, Wh = (r) => {
  var c;
  const l = ue.get().states, o = {};
  for (const d of [Re.get().occupancy, (kn == null ? void 0 : kn.rows) ?? {}])
    for (const u of Object.keys(d)) o[u] = { unit: (c = l[u]) == null ? void 0 : c.unit, state: Jx(d[u], r) ?? "unknown" };
  Re.set({ at: r, states: o });
}, Qr = (r) => {
  const { start: l, end: o } = Re.get(), c = Math.min(o, Math.max(l, r));
  if (Wh(c), kn && c >= kn.from && c <= kn.to) return;
  yc();
  const d = c - Kx, u = Math.max(Math.min(o, c + Gx), d + 1e3), f = new AbortController();
  Re.set({ loading: !0, error: null }), Gn = { timer: setTimeout(async () => {
    try {
      const g = Ga.length > 0 ? await vt.history(Ga, d, u) : {};
      if (f.signal.aborted) return;
      kn = { from: d, to: u, rows: g }, Re.set({ loading: !1 }), Wh(Re.get().at ?? c);
    } catch (g) {
      f.signal.aborted || Re.set({ error: g.message, loading: !1, playing: !1 });
    }
  }, Zx), abort: f };
}, $a = (r) => {
  const { occupancy: l, end: o, at: c } = Re.get(), d = c ?? o, f = Object.values(l).flatMap((x) => yf(x, o).map(([g]) => g)).filter((x) => r === 1 ? x > d + 500 : x < d - 500);
  return f.length === 0 ? null : r === 1 ? Math.min(...f) : Math.max(...f);
};
setInterval(() => {
  const { playing: r, loading: l, at: o, end: c, speed: d } = Re.get();
  !r || l || o === null || (o >= c ? Re.set({ playing: !1 }) : Qr(o + 100 * d));
}, 100);
const es = (r) => {
  const l = ue.use((d) => d.entities[`${r}-occupancy`]), o = Re.use((d) => {
    var u;
    return d.states ? ((u = d.states[l ?? ""]) == null ? void 0 : u.state) ?? "unknown" : void 0;
  }), c = ue.use((d) => d.online ? d.tracking.areas[r] ?? null : null);
  return o === void 0 ? c : o === "on" ? 1 : o === "off" ? 0 : null;
}, qa = {
  live: [],
  layout: ["room", "door", "furniture"],
  sensors: ["sensor"],
  zones: ["zone"]
}, vc = (r) => qa[I.get().mode].includes(r), el = { kind: "select" }, tl = { selection: null, also: [], corner: null }, vf = "presence-pro-view", eg = () => {
  try {
    return JSON.parse(localStorage.getItem(vf) ?? "{}");
  } catch {
    return {};
  }
}, I = Zr({
  mode: "live",
  floorId: null,
  snap: !0,
  coverage: !0,
  furniture: !0,
  ...eg(),
  ...tl,
  tool: el,
  draft: [],
  dialog: null,
  trails: !1,
  raw: !1,
  menuButton: !1,
  fit: 0,
  notice: null
});
I.subscribe(() => {
  const { mode: r, floorId: l, snap: o, coverage: c, furniture: d } = I.get();
  try {
    localStorage.setItem(vf, JSON.stringify({ mode: r, floorId: l, snap: o, coverage: c, furniture: d }));
  } catch {
  }
});
const bn = (r) => {
  r !== "live" && Mi(), I.set({ mode: r, tool: el, draft: [], ...tl });
}, kr = (r) => I.set({ tool: r, draft: [], ...tl }), nl = () => I.set({ tool: el, draft: [] }), Ft = (r, l) => I.set({ selection: { kind: r, id: l }, also: [], corner: null, tool: el, draft: [] }), Nh = () => ({ live: null, layout: "furniture", sensors: null, zones: "zone" })[I.get().mode], jn = (r) => {
  const { selection: l, also: o } = I.get();
  return (l == null ? void 0 : l.kind) === r ? [l.id, ...o] : [];
}, bi = (r, l) => {
  if (l.length === 0) return Jn();
  Ft(r, l[0]), I.set({ also: l.slice(1) });
}, tg = (r, l) => {
  const o = jn(r);
  bi(r, o.includes(l) ? o.filter((c) => c !== l) : [...o, l]);
}, wc = (r, l) => {
  bn(Object.keys(qa).find((o) => qa[o].includes(r))), Ft(r, l);
}, Jn = () => I.set(tl), kc = (r) => {
  Mi(), I.set({ floorId: r, ...tl, tool: el, draft: [], fit: I.get().fit + 1 });
};
let Mh;
const nt = (r, l = !1) => {
  clearTimeout(Mh), I.set({ notice: { text: r, bad: l } }), Mh = setTimeout(() => I.set({ notice: null }), l ? 9e3 : 4e3);
}, wf = (r, l) => (r == null ? void 0 : r.floors.find((o) => o.id === l)) ?? (r == null ? void 0 : r.floors[0]) ?? null, vi = () => wf(ee.get().plan, I.get().floorId), kf = () => {
  const r = I.use((l) => l.floorId);
  return ee.use((l) => wf(l.plan, r));
}, _h = ["#2b7bd6", "#d9602a", "#23936b", "#a64bbd", "#b8860b", "#cc3b5e", "#2c93a8", "#6d62d8"], _i = (r, l) => {
  const o = (r == null ? void 0 : r.floors.flatMap((c) => c.sensors).findIndex((c) => c.id === l)) ?? -1;
  return o < 0 ? "#80868f" : _h[o % _h.length];
}, jf = (r, l) => {
  const o = qr();
  et(r.id, (c) => ({
    ...c,
    rooms: [...c.rooms, { id: o, name: `Room ${c.rooms.length + 1}`, points: l, material: "none", doors: [], areaId: null, offDelay: null, hold: null }]
  })), Ft("room", o);
}, Cf = (r, l, o) => {
  const c = qr(), d = `${hc(l)} ${r.zones.filter((u) => u.type === l).length + 1}`;
  et(r.id, (u) => ({
    ...u,
    zones: [...u.zones, { id: c, name: d, type: l, points: o, areaId: null, offDelay: null, sensorIds: null }]
  })), Ft("zone", c);
}, ng = (r, l, o, c) => {
  var u;
  if ((u = ee.get().plan) != null && u.floors.some((f) => f.sensors.some((x) => x.id === l))) return Ft("sensor", l);
  const d = uf(r.rooms, o, c) ?? { x: o.x, y: o.y, rotation: 0 };
  et(r.id, (f) => ({ ...f, sensors: [...f.sensors, { id: l, ...d, settings: {} }] })), Ft("sensor", l);
}, rg = (r, l, o, c) => {
  const d = qr(), u = I.get().snap ? 50 : 1, [f, x] = [c.x, c.y].map((g) => Math.round(g / u) * u);
  et(r.id, (g) => ({
    ...g,
    furniture: [...g.furniture, { id: d, typeId: l, x: f, y: x, ...o, rotation: 0, mirrored: !1 }]
  })), Ft("furniture", d);
}, sg = (r, l, o) => {
  const c = qr(), d = sf(r, { id: c, width: 800, style: "single", swing: "in", hinge: "left", stairs: null }, l, o);
  return d ? (et(r.id, () => d), Ft("door", c), !0) : !1;
}, jc = (r, l) => {
  const o = r.furniture.filter((c) => l.includes(c.id)).map((c) => ({ ...c, id: qr(), x: c.x + 200, y: c.y + 200 }));
  o.length !== 0 && (et(r.id, (c) => ({ ...c, furniture: [...c.furniture, ...o] })), bi("furniture", o.map((c) => c.id)));
}, Cc = [
  // ========== BEDROOM ==========
  {
    id: "bed-single",
    label: "Single Bed",
    category: "bedroom",
    defaultWidth: 900,
    defaultDepth: 2e3
  },
  {
    id: "bed-double",
    label: "Double Bed",
    category: "bedroom",
    defaultWidth: 1350,
    defaultDepth: 1900
  },
  {
    id: "bed-queen",
    label: "Queen Bed",
    category: "bedroom",
    defaultWidth: 1600,
    defaultDepth: 2e3
  },
  {
    id: "bed-king",
    label: "King Bed",
    category: "bedroom",
    defaultWidth: 1800,
    defaultDepth: 2e3
  },
  {
    id: "nightstand",
    label: "Nightstand",
    category: "bedroom",
    defaultWidth: 450,
    defaultDepth: 450
  },
  {
    id: "dresser",
    label: "Dresser",
    category: "bedroom",
    defaultWidth: 1200,
    defaultDepth: 500
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    category: "bedroom",
    defaultWidth: 1e3,
    defaultDepth: 600
  },
  {
    id: "bed-super-king",
    label: "Super King Bed",
    category: "bedroom",
    defaultWidth: 1800,
    defaultDepth: 2200
  },
  {
    id: "bed-bunk",
    label: "Bunk Bed",
    category: "bedroom",
    defaultWidth: 1e3,
    defaultDepth: 2e3
  },
  {
    id: "crib",
    label: "Crib / Cot",
    category: "bedroom",
    defaultWidth: 700,
    defaultDepth: 1400
  },
  {
    id: "vanity",
    label: "Vanity / Dressing Table",
    category: "bedroom",
    defaultWidth: 1e3,
    defaultDepth: 450
  },
  {
    id: "chest-of-drawers",
    label: "Chest of Drawers",
    category: "bedroom",
    defaultWidth: 800,
    defaultDepth: 450
  },
  {
    id: "wardrobe-double",
    label: "Double Wardrobe",
    category: "bedroom",
    defaultWidth: 1800,
    defaultDepth: 600
  },
  {
    id: "ottoman-bedroom",
    label: "Bedroom Ottoman",
    category: "bedroom",
    defaultWidth: 1200,
    defaultDepth: 450
  },
  {
    id: "changing-table",
    label: "Changing Table",
    category: "bedroom",
    defaultWidth: 900,
    defaultDepth: 500
  },
  // ========== LIVING ROOM ==========
  {
    id: "sofa-2seat",
    label: "2-Seat Sofa",
    category: "living-room",
    defaultWidth: 1500,
    defaultDepth: 900
  },
  {
    id: "sofa-3seat",
    label: "3-Seat Sofa",
    category: "living-room",
    defaultWidth: 2e3,
    defaultDepth: 900
  },
  {
    id: "sofa-lshaped",
    label: "L-Shaped Sofa",
    category: "living-room",
    defaultWidth: 2500,
    defaultDepth: 1800
  },
  {
    id: "armchair",
    label: "Armchair",
    category: "living-room",
    defaultWidth: 900,
    defaultDepth: 900
  },
  {
    id: "coffee-table",
    label: "Coffee Table",
    category: "living-room",
    defaultWidth: 1200,
    defaultDepth: 600
  },
  {
    id: "tv-stand",
    label: "TV Stand",
    category: "living-room",
    defaultWidth: 1500,
    defaultDepth: 450
  },
  {
    id: "bookshelf",
    label: "Bookshelf",
    category: "living-room",
    defaultWidth: 800,
    defaultDepth: 300
  },
  {
    id: "recliner",
    label: "Recliner Chair",
    category: "living-room",
    defaultWidth: 900,
    defaultDepth: 1e3
  },
  {
    id: "ottoman",
    label: "Ottoman / Footstool",
    category: "living-room",
    defaultWidth: 600,
    defaultDepth: 600
  },
  {
    id: "side-table",
    label: "Side Table",
    category: "living-room",
    defaultWidth: 500,
    defaultDepth: 500
  },
  {
    id: "console-table",
    label: "Console Table",
    category: "living-room",
    defaultWidth: 1200,
    defaultDepth: 350
  },
  {
    id: "entertainment-center",
    label: "Entertainment Center",
    category: "living-room",
    defaultWidth: 2e3,
    defaultDepth: 500
  },
  {
    id: "chaise-lounge",
    label: "Chaise Lounge",
    category: "living-room",
    defaultWidth: 800,
    defaultDepth: 1600
  },
  {
    id: "bean-bag",
    label: "Bean Bag",
    category: "living-room",
    defaultWidth: 900,
    defaultDepth: 900
  },
  {
    id: "floor-lamp",
    label: "Floor Lamp",
    category: "living-room",
    defaultWidth: 400,
    defaultDepth: 400
  },
  {
    id: "plant-large",
    label: "Large Plant / Pot",
    category: "living-room",
    defaultWidth: 500,
    defaultDepth: 500
  },
  {
    id: "fireplace",
    label: "Fireplace",
    category: "living-room",
    defaultWidth: 1200,
    defaultDepth: 400
  },
  {
    id: "storage-cabinet",
    label: "Storage Cabinet",
    category: "living-room",
    defaultWidth: 1e3,
    defaultDepth: 450
  },
  {
    id: "room-divider",
    label: "Room Divider",
    category: "living-room",
    defaultWidth: 1500,
    defaultDepth: 100
  },
  // ========== OFFICE ==========
  {
    id: "desk-standard",
    label: "Standard Desk",
    category: "office",
    defaultWidth: 1200,
    defaultDepth: 600
  },
  {
    id: "desk-lshaped",
    label: "L-Shaped Desk",
    category: "office",
    defaultWidth: 1500,
    defaultDepth: 1500
  },
  {
    id: "desk-gaming",
    label: "Gaming Desk",
    category: "office",
    defaultWidth: 1400,
    defaultDepth: 700
  },
  {
    id: "chair-office",
    label: "Office Chair",
    category: "office",
    defaultWidth: 600,
    defaultDepth: 600
  },
  {
    id: "bookshelf-office",
    label: "Bookshelf",
    category: "office",
    defaultWidth: 800,
    defaultDepth: 300
  },
  {
    id: "desk-standing",
    label: "Standing Desk",
    category: "office",
    defaultWidth: 1400,
    defaultDepth: 700
  },
  {
    id: "filing-cabinet",
    label: "Filing Cabinet",
    category: "office",
    defaultWidth: 400,
    defaultDepth: 600
  },
  {
    id: "printer-stand",
    label: "Printer Stand",
    category: "office",
    defaultWidth: 600,
    defaultDepth: 500
  },
  {
    id: "meeting-table",
    label: "Meeting Table",
    category: "office",
    defaultWidth: 2400,
    defaultDepth: 1200
  },
  {
    id: "conference-chair",
    label: "Conference Chair",
    category: "office",
    defaultWidth: 600,
    defaultDepth: 600
  },
  {
    id: "credenza",
    label: "Credenza / Sideboard",
    category: "office",
    defaultWidth: 1500,
    defaultDepth: 450
  },
  {
    id: "whiteboard",
    label: "Whiteboard",
    category: "office",
    defaultWidth: 1200,
    defaultDepth: 100
  },
  {
    id: "server-rack",
    label: "Server Rack",
    category: "office",
    defaultWidth: 600,
    defaultDepth: 800
  },
  // ========== DINING ==========
  {
    id: "dining-table-4",
    label: "Dining Table (4-seat)",
    category: "dining",
    defaultWidth: 1200,
    defaultDepth: 800
  },
  {
    id: "dining-table-6",
    label: "Dining Table (6-seat)",
    category: "dining",
    defaultWidth: 1800,
    defaultDepth: 900
  },
  {
    id: "chair-dining",
    label: "Dining Chair",
    category: "dining",
    defaultWidth: 450,
    defaultDepth: 450
  },
  {
    id: "dining-table-8",
    label: "Dining Table (8-seat)",
    category: "dining",
    defaultWidth: 2400,
    defaultDepth: 1e3
  },
  {
    id: "dining-table-round",
    label: "Round Dining Table",
    category: "dining",
    defaultWidth: 1200,
    defaultDepth: 1200
  },
  {
    id: "bar-table",
    label: "Bar / High Table",
    category: "dining",
    defaultWidth: 1200,
    defaultDepth: 600
  },
  {
    id: "bar-stool",
    label: "Bar Stool",
    category: "dining",
    defaultWidth: 400,
    defaultDepth: 400
  },
  {
    id: "sideboard",
    label: "Sideboard / Buffet",
    category: "dining",
    defaultWidth: 1600,
    defaultDepth: 500
  },
  {
    id: "dining-bench",
    label: "Dining Bench",
    category: "dining",
    defaultWidth: 1400,
    defaultDepth: 400
  },
  {
    id: "china-cabinet",
    label: "China Cabinet",
    category: "dining",
    defaultWidth: 1200,
    defaultDepth: 450
  },
  {
    id: "kitchen-island",
    label: "Kitchen Island",
    category: "dining",
    defaultWidth: 1800,
    defaultDepth: 900
  },
  {
    id: "breakfast-bar",
    label: "Breakfast Bar",
    category: "dining",
    defaultWidth: 2e3,
    defaultDepth: 500
  },
  // ========== RUGS ==========
  {
    id: "rug-small-round",
    label: "Small Round Rug",
    category: "all",
    defaultWidth: 1200,
    defaultDepth: 1200
  },
  {
    id: "rug-medium-round",
    label: "Medium Round Rug",
    category: "all",
    defaultWidth: 1800,
    defaultDepth: 1800
  },
  {
    id: "rug-small-rect",
    label: "Small Rectangular Rug",
    category: "all",
    defaultWidth: 1500,
    defaultDepth: 2e3
  },
  {
    id: "rug-medium-rect",
    label: "Medium Rectangular Rug",
    category: "all",
    defaultWidth: 2e3,
    defaultDepth: 3e3
  },
  {
    id: "rug-large-rect",
    label: "Large Rectangular Rug",
    category: "all",
    defaultWidth: 2500,
    defaultDepth: 3500
  },
  {
    id: "rug-runner",
    label: "Runner Rug",
    category: "all",
    defaultWidth: 800,
    defaultDepth: 3e3
  },
  // ========== BATHROOM ==========
  {
    id: "bathtub",
    label: "Bathtub",
    category: "all",
    defaultWidth: 1700,
    defaultDepth: 750
  },
  {
    id: "shower-enclosure",
    label: "Shower Enclosure",
    category: "all",
    defaultWidth: 900,
    defaultDepth: 900
  },
  {
    id: "shower-walk-in",
    label: "Walk-in Shower",
    category: "all",
    defaultWidth: 1200,
    defaultDepth: 900
  },
  {
    id: "toilet",
    label: "Toilet",
    category: "all",
    defaultWidth: 400,
    defaultDepth: 700
  },
  {
    id: "sink-bathroom",
    label: "Bathroom Sink / Vanity",
    category: "all",
    defaultWidth: 600,
    defaultDepth: 500
  },
  {
    id: "double-vanity",
    label: "Double Vanity",
    category: "all",
    defaultWidth: 1500,
    defaultDepth: 550
  },
  // ========== UTILITY / HALLWAY ==========
  {
    id: "shoe-rack",
    label: "Shoe Rack",
    category: "all",
    defaultWidth: 800,
    defaultDepth: 350
  },
  {
    id: "coat-rack",
    label: "Coat Rack / Stand",
    category: "all",
    defaultWidth: 500,
    defaultDepth: 500
  },
  {
    id: "hallway-console",
    label: "Hallway Console",
    category: "all",
    defaultWidth: 1e3,
    defaultDepth: 350
  },
  {
    id: "umbrella-stand",
    label: "Umbrella Stand",
    category: "all",
    defaultWidth: 250,
    defaultDepth: 250
  },
  {
    id: "storage-bench",
    label: "Storage Bench",
    category: "all",
    defaultWidth: 1e3,
    defaultDepth: 400
  },
  // ========== APPLIANCES / MISC ==========
  {
    id: "washing-machine",
    label: "Washing Machine",
    category: "all",
    defaultWidth: 600,
    defaultDepth: 600
  },
  {
    id: "dryer",
    label: "Dryer",
    category: "all",
    defaultWidth: 600,
    defaultDepth: 600
  },
  {
    id: "refrigerator",
    label: "Refrigerator",
    category: "all",
    defaultWidth: 700,
    defaultDepth: 700
  },
  {
    id: "exercise-bike",
    label: "Exercise Bike",
    category: "all",
    defaultWidth: 500,
    defaultDepth: 1e3
  },
  {
    id: "treadmill",
    label: "Treadmill",
    category: "all",
    defaultWidth: 800,
    defaultDepth: 1800
  },
  {
    id: "piano-upright",
    label: "Upright Piano",
    category: "all",
    defaultWidth: 1500,
    defaultDepth: 600
  },
  {
    id: "piano-grand",
    label: "Grand Piano",
    category: "all",
    defaultWidth: 1500,
    defaultDepth: 2200
  },
  {
    id: "chest-storage",
    label: "Storage Chest / Trunk",
    category: "all",
    defaultWidth: 1e3,
    defaultDepth: 500
  },
  {
    id: "floor-mirror",
    label: "Floor Mirror",
    category: "all",
    defaultWidth: 600,
    defaultDepth: 100
  },
  {
    id: "pet-bed-small",
    label: "Pet Bed (Small)",
    category: "all",
    defaultWidth: 500,
    defaultDepth: 400
  },
  {
    id: "pet-bed-large",
    label: "Pet Bed (Large)",
    category: "all",
    defaultWidth: 900,
    defaultDepth: 700
  },
  {
    id: "baby-gate",
    label: "Baby Gate",
    category: "all",
    defaultWidth: 900,
    defaultDepth: 50
  }
], lg = new Map(Cc.map((r) => [r.id, r])), Ef = (r) => {
  var l;
  return ((l = lg.get(r)) == null ? void 0 : l.label) ?? "Furniture";
}, ig = [
  { id: "living-room", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "office", label: "Office" },
  { id: "dining", label: "Kitchen and dining" },
  { id: "all", label: "Other" }
], Is = (r, l, o) => {
  const c = [
    ...r.rooms.filter((d) => !l.has(d.id)).flatMap((d) => d.points),
    ...o ? r.zones.filter((d) => !l.has(d.id)).flatMap((d) => d.points) : []
  ];
  return { xs: c.map((d) => d.x), ys: c.map((d) => d.y) };
}, Bh = (r, l) => r.rooms.filter((o) => l(o.id)).flatMap((o) => o.doors.map((c) => Ks(o, c))), Ph = (r, l, o) => {
  let c = null;
  for (const d of r)
    for (const u of l) {
      const f = u - d;
      Math.abs(f) <= o && (!c || Math.abs(f) < Math.abs(c.shift)) && (c = { shift: f, line: u });
    }
  return c;
}, $h = (r, l) => l > 0 ? Math.round(r / l) * l - r : 0, og = (r, l, o, c) => {
  const d = Ph(r.map((f) => f.x), l.xs, o), u = Ph(r.map((f) => f.y), l.ys, o);
  return {
    delta: { x: (d == null ? void 0 : d.shift) ?? $h(r[0].x, c), y: (u == null ? void 0 : u.shift) ?? $h(r[0].y, c) },
    x: (d == null ? void 0 : d.line) ?? null,
    y: (u == null ? void 0 : u.line) ?? null
  };
}, Sf = { spots: [], busy: null, picked: null, skipped: [], cross: !1, checked: !1 }, Oe = Zr(Sf), ag = 55, cg = 36, ug = 42, Af = 500, Bi = (r) => Math.abs(Math.atan2(r.x, r.y) * 180 / Math.PI), Ec = (r, l, o, c = !1) => {
  if (Bi(bt(Je(o, l), -l.rotation)) > ag) return !1;
  const d = lc(l.rotation), u = Ne(l, { x: d.x * 50, y: d.y * 50 }), f = r.rooms.flatMap(
    (g) => g.doors.filter((y) => !c || y.style === "opening").map((y) => {
      const { a: w, b: k, length: C } = Tt(g, y.segment);
      return { at: Ks(g, y), half: y.width / 2 + 100, along: { x: (k.x - w.x) / (C || 1), y: (k.y - w.y) / (C || 1) } };
    })
  ), x = (g, y) => f.some(({ at: w, half: k, along: C }) => {
    const N = Je(g, w);
    return Math.abs(y.x * C.y - y.y * C.x) < 0.3 * Math.hypot(y.x, y.y) && Math.abs(N.x * C.x + N.y * C.y) <= k && Math.abs(N.x * C.y - N.y * C.x) < Af;
  });
  return r.rooms.every(
    (g) => g.points.every((y, w) => {
      const k = g.points[(w + 1) % g.points.length], C = dg(u, o, y, k);
      return !C || Se(C, o) < 50 || x(C, Je(k, y));
    })
  );
}, dg = (r, l, o, c) => {
  const d = Je(l, r), u = Je(c, o), f = d.x * u.y - d.y * u.x;
  if (Math.abs(f) < 1e-9) return null;
  const x = ((o.x - r.x) * u.y - (o.y - r.y) * u.x) / f, g = ((o.x - r.x) * d.y - (o.y - r.y) * d.x) / f;
  return x > 0 && x < 1 && g >= 0 && g <= 1 ? { x: r.x + d.x * x, y: r.y + d.y * x } : null;
}, xi = (r, l) => {
  const o = r.reduce((y, w) => y + w.weight, 0), c = (y) => ({
    x: r.reduce((w, k) => w + k.weight * y(k).x, 0) / o,
    y: r.reduce((w, k) => w + k.weight * y(k).y, 0) / o
  }), d = l ? { x: 0, y: 0 } : c((y) => y.from), u = l ?? c((y) => y.to);
  let f = 0, x = 0;
  for (const y of r) {
    const w = Je(y.from, d), k = Je(y.to, u);
    f += y.weight * (w.x * k.x + w.y * k.y), x += y.weight * (w.x * k.y - w.y * k.x);
  }
  const g = Math.atan2(x, f) * 180 / Math.PI;
  return { ...Je(u, bt(d, g)), rotation: g };
}, hg = (r) => 100 + 0.04 * Math.hypot(r.x, r.y) + 12 * Math.max(0, Bi(r) - 30), zh = 150, fg = 3, pg = 150, xg = 6, gg = 60, mg = 500, yg = 900, vg = 45, wg = 600, kg = (r, l) => {
  const o = l.map((d) => Ne(bt(d.from, r.rotation), r)), c = (d) => {
    const u = (y) => y.reduce((w, k) => w + k[d], 0) / y.length, [f, x] = [u(l.map((y) => y.to)), u(o)], g = l.reduce((y, w) => y + (w.to[d] - f) ** 2, 0);
    return l.length < 3 || Math.sqrt(g / l.length) < wg ? 1 : l.reduce((y, w, k) => y + (w.to[d] - f) * (o[k][d] - x), 0) / g;
  };
  return { x: c("x"), y: c("y") };
}, jg = 1.2, Cg = 0.83, Eg = 400, bf = ({ stretch: r, odd: l, spots: o, error: c }) => {
  const d = ["x", "y"].filter((f) => r[f] > jg || r[f] < Cg);
  return d.length === 0 ? l ? "One place does not fit the others. Was it the right one, and is the room drawn in the right size?" : o > 1 && c > Eg ? `The places do not fit together, ${(c / 10).toFixed(0)} cm off. Were they the right ones, and is the room drawn in the right size?` : null : `This looks about ${d.map((f) => `${Math.round(Math.abs(r[f] - 1) * 20) * 5}% ${r[f] > 1 ? "larger" : "smaller"} from ${f === "x" ? "left to right" : "top to bottom"}`).join(" and ")} than you drew it. Check the wall lengths in Layout.`;
}, Sg = (r, l, o) => {
  let c = o.flatMap((A) => A.seen[l.id] ? [{ from: A.seen[l.id], to: A.at, weight: hg(A.seen[l.id]) ** -2 }] : []);
  if (c.length === 0) return null;
  const d = (A, D) => Se(Ne(bt(D.from, A.rotation), A), D.to), u = { from: { x: 0, y: 0 }, to: { x: l.x, y: l.y }, weight: zh ** -2 }, f = () => {
    let A = xi([...c, u]);
    for (let D = 0; c.length >= 3 && D < 10; D++) {
      const W = Se(xi(c), l);
      A = xi([...c, { ...u, weight: u.weight / (1 + (W / (fg * zh)) ** 4) }]);
    }
    return A;
  };
  let x = f(), g = !1;
  const y = c.toSorted((A, D) => d(x, D) - d(x, A))[0];
  c.length >= 3 && d(x, y) > yg && (c = c.filter((A) => A !== y), g = !0, x = f());
  const w = Zs(r.rooms, l);
  if (w && w.distance <= gg) {
    const { a: A, b: D } = Tt(w.room, w.segment), W = Qs(x, A, D);
    W.distance <= mg && (x = xi(c, W.point));
  }
  const k = (A) => c.reduce((D, W) => D + (d(A, W) / pg) ** 2, 0), C = k(l) - k(x) < xg;
  C && (x = { x: l.x, y: l.y, rotation: l.rotation });
  const N = Math.sqrt(c.reduce((A, D) => A + d(x, D) ** 2, 0) / c.length);
  return {
    ...C ? x : { x: Math.round(x.x), y: Math.round(x.y), rotation: Math.round(vr(x.rotation) * 10) / 10 },
    kept: C,
    error: N,
    spots: c.length,
    sure: c.length > 1 || Math.abs(vr(x.rotation - l.rotation)) <= vg,
    odd: g,
    stretch: kg(x, c)
  };
}, gi = 300, Ag = 600, Ja = 500, Th = 400, bg = 1500, Dg = 1500, Fg = /^(bed-(single|double|queen|king|super-king)|sofa-[23]seat|armchair|recliner|toilet)$/, Df = (r) => {
  const l = [], o = r.rooms.flatMap(
    (u) => u.doors.map((f) => {
      const { a: x, b: g, length: y } = Tt(u, f.segment), w = Ks(u, f), k = { x: (g.x - x.x) / (y || 1) * (f.width / 2), y: (g.y - x.y) / (y || 1) * (f.width / 2) };
      return [Je(w, k), Ne(w, k)];
    })
  ), c = (u) => l.every((f) => Se(f.at, u.at) >= Ja) && l.push(u);
  for (const u of r.rooms)
    for (const f of u.doors) {
      if (f.width > bg) continue;
      const x = Ks(u, f), g = r.rooms.filter((w) => w === u || w.points.some((k, C) => Qs(x, Tt(w, C).a, Tt(w, C).b).distance < Af)), y = g.length > 1 ? `between ${g[0].name} and ${g[1].name}` : `of ${u.name}`;
      c({ id: f.id, at: x, name: `Stand in the middle of the doorway ${y}`, rooms: g.map((w) => w.id), rough: !1 });
    }
  const d = (u) => r.furniture.some((f) => {
    const x = bt(Je(u, f), -f.rotation);
    return !f.typeId.startsWith("rug") && Math.abs(x.x) < f.width / 2 + 200 && Math.abs(x.y) < f.depth / 2 + 200;
  });
  for (const u of r.rooms)
    u.points.forEach((f, x) => {
      const g = [u.points.at(x - 1), u.points[(x + 1) % u.points.length]].map((C) => ({ length: Se(C, f), to: Je(C, f) }));
      if (g.some((C) => C.length < Ag) || o.some(([C, N]) => Qs(f, C, N).distance < Th)) return;
      const [y, w] = g.map((C) => ({ x: C.to.x / C.length, y: C.to.y / C.length }));
      if (Math.abs(y.x * w.x + y.y * w.y) > 0.3) return;
      const k = { x: f.x + (y.x + w.x) * gi, y: f.y + (y.y + w.y) * gi };
      !d(k) && mi(r, k) === u && c({ id: `${u.id}/${x}`, at: k, name: `Stand with your back in the marked corner of ${u.name}`, rooms: [u.id], rough: !1 });
    });
  for (const u of r.rooms)
    u.points.forEach((f, x) => {
      const { a: g, b: y, length: w } = Tt(u, x), k = { x: (g.x + y.x) / 2, y: (g.y + y.y) / 2 };
      if (w < Dg || o.some(([A, D]) => Qs(k, A, D).distance < Th)) return;
      const C = { x: (g.y - y.y) / w * gi, y: (y.x - g.x) / w * gi }, N = [Ne(k, C), Je(k, C)].find((A) => mi(r, A) === u);
      N && !d(N) && c({ id: `${u.id}/wall${x}`, at: N, name: `Stand with your back against the middle of the marked wall of ${u.name}`, rooms: [u.id], rough: !0 });
    });
  for (const u of r.furniture) {
    const f = Fg.test(u.typeId) && mi(r, u);
    f && c({ id: u.id, at: { x: u.x, y: u.y }, name: `Sit in the middle of the marked ${Ef(u.typeId).toLowerCase()} in ${f.name}`, rooms: [f.id], rough: !0 });
  }
  return l;
}, Wg = 4, Ff = 700, Lh = 3e3, Wf = (r, l, o, c) => {
  const d = Se(l, o);
  return d >= Ff && d <= c(l) && Ec(r, l, o);
}, Nf = (r, l, o, c) => Wf(r, l, o, c) && Ec(r, l, o, !0) && Bi(bt(Je(o, l), -l.rotation)) <= cg, Mf = (r, l, o) => Df(r).filter((c) => l.some((d) => Nf(r, d, c.at, o))), Ng = (r, l, { spots: o, skipped: c }, d) => {
  var w, k;
  const u = (w = o.at(-1)) == null ? void 0 : w.at;
  let f = null, x = 0.15;
  const g = Df(r), y = ((k = g.find((C) => u && Se(C.at, u) < Ja)) == null ? void 0 : k.rooms) ?? [];
  for (const C of g) {
    if (c.includes(C.id) || o.some((D) => Se(D.at, C.at) < Ja)) continue;
    const A = l.reduce((D, W) => {
      const M = o.filter((me) => me.seen[W.id]);
      if (M.length >= Wg || !Nf(r, W, C.at, d)) return D;
      const Y = Math.min(Lh, ...M.map((me) => Se(me.at, C.at))) / Lh;
      return D + Y * 3 / (2 + M.length);
    }, 0) * (C.rooms.some((D) => y.includes(D)) ? 1.3 : 1) * (C.rough ? 0.6 : 1);
    A > x && ([f, x] = [C, A]);
  }
  return f;
}, Pi = (r, l) => l ? r.sensors.filter((o) => o.id === l) : r.sensors, Di = (r, l, o = ue.get()) => Pi(r, l).filter((c) => {
  var u;
  const d = (u = o.sensors) == null ? void 0 : u.find((f) => f.id === c.id);
  return d && !tr(o, d) && Ai(o.states, d) !== null;
}), _f = (r, l) => {
  const { spots: o, skipped: c, picked: d } = Oe.use((f) => f), u = ue.use((f) => Di(r, l, f).map((x) => x.id).join());
  return K.useMemo(() => {
    const f = Di(r, l), x = Mf(r, f, Fi);
    return { next: x.find((g) => g.id === d) ?? Ng(r, f, { spots: o, skipped: c }, Fi), places: x, sensors: f };
  }, [r, l, u, o, c, d]);
}, Sc = () => {
  const { spots: r, busy: l } = Oe.get();
  l || Oe.set({ spots: r.slice(0, -1) });
}, Fi = (r) => {
  const { sensors: l, states: o } = ue.get(), c = l == null ? void 0 : l.find((d) => d.id === r.id);
  return c ? xc(o, c) : 6e3;
}, Mg = 1500, za = 3e3, Rh = 100, _g = 400, Bg = async (r, l, o = r.sensors) => {
  var y;
  Oe.set({ busy: l });
  const c = {}, d = Date.now() + Mg + za;
  for (; Date.now() < d; ) {
    if (await new Promise((w) => setTimeout(w, Rh)), Oe.get().busy !== l) return "stopped";
    if (!(Date.now() < d - za))
      for (const w of o) {
        const k = gc([w], ue.get());
        k.length === 1 && Se(w, l) >= Ff && Ec(r, w, l) && (c[y = w.id] ?? (c[y] = [])).push(bt(Je(k[0].at, w), -w.rotation));
      }
  }
  Oe.set({ busy: null });
  const u = (w) => w.toSorted((k, C) => k - C)[w.length >> 1], f = {};
  let x = !1, g = !1;
  for (const [w, k] of Object.entries(c)) {
    if (k.length < za / Rh / 2) continue;
    const C = { x: u(k.map((N) => N.x)), y: u(k.map((N) => N.y)) };
    k.filter((N) => Se(N, C) > _g).length > k.length / 4 ? x = !0 : Bi(C) > ug ? g = !0 : f[w] = C;
  }
  return Object.keys(f).length === 0 ? x ? "moved" : g ? "edge" : "nobody" : (Oe.set({ spots: [...Oe.get().spots, { at: l, seen: f }] }), "ok");
}, Ta = {
  // ========== BEDROOM ==========
  "bed-single": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "18", fill: "#A88B6A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "15", width: "90", height: "80", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "20", width: "70", height: "25", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "3" })
  ] }),
  "bed-double": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "18", fill: "#A88B6A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "3", y: "15", width: "94", height: "80", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "15", x2: "50", y2: "95", stroke: "#D4C2B1", strokeWidth: "1", opacity: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "20", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "20", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-queen": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "16", fill: "#A88B6A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "3", y: "14", width: "94", height: "83", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "18", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "18", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-king": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "16", fill: "#A88B6A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "2", y: "14", width: "96", height: "83", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "18", width: "38", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "18", width: "38", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  nightstand: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "25", y: "42", width: "50", height: "16", fill: "#8B6F5C", rx: "3" })
  ] }),
  dresser: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "12", y: "25", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "58", y: "25", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "12", y: "55", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "58", y: "55", width: "30", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  wardrobe: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E3C08C", stroke: "#D4B07F", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "42", width: "8", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "42", width: "8", height: "16", fill: "#B89968", rx: "2" })
  ] }),
  "bed-super-king": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "14", fill: "#A88B6A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "2", y: "12", width: "96", height: "85", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "6", y: "16", width: "40", height: "18", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "16", width: "40", height: "18", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-bunk": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "10", width: "30", height: "12", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "60", width: "30", height: "12", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  crib: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "20", width: "84", height: "60", fill: "#FFFAF5", stroke: "#E8E0D8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "20", y1: "0", x2: "20", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "40", y1: "0", x2: "40", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "60", y1: "0", x2: "60", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "80", y1: "0", x2: "80", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" })
  ] }),
  vanity: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "25", rx: "30", ry: "20", fill: "#B8D4E8", stroke: "#A0C0D8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "55", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "55", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "75", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "75", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  "chest-of-drawers": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "8", width: "84", height: "20", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "32", width: "84", height: "20", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "56", width: "84", height: "20", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "80", width: "84", height: "16", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "42", y: "14", width: "16", height: "8", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "42", y: "38", width: "16", height: "8", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "42", y: "62", width: "16", height: "8", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "42", y: "84", width: "16", height: "8", fill: "#8B6F5C", rx: "2" })
  ] }),
  "wardrobe-double": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E3C08C", stroke: "#D4B07F", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "25", y1: "0", x2: "25", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "75", y1: "0", x2: "75", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "32", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "62", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "84", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" })
  ] }),
  "ottoman-bedroom": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8B8A8", stroke: "#B0A090", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#D8C8B8", stroke: "#C8B8A8", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "25", cy: "50", r: "3", fill: "#B0A090" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "3", fill: "#B0A090" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "75", cy: "50", r: "3", fill: "#B0A090" })
  ] }),
  "changing-table": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "45", fill: "#A8D8B8", stroke: "#90C0A0", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "55", width: "90", height: "20", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "78", width: "90", height: "18", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  // ========== LIVING ROOM ==========
  "sofa-2seat": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#707070", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "20", width: "12", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ s.jsx("rect", { x: "88", y: "20", width: "12", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ s.jsx("rect", { x: "16", y: "30", width: "30", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "30", width: "30", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "18", y: "5", width: "26", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "56", y: "5", width: "26", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" })
  ] }),
  "sofa-3seat": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#707070", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "20", width: "10", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ s.jsx("rect", { x: "90", y: "20", width: "10", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ s.jsx("rect", { x: "13", y: "30", width: "22", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "39", y: "30", width: "22", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "65", y: "30", width: "22", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "14", y: "5", width: "20", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "5", width: "20", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "66", y: "5", width: "20", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" })
  ] }),
  "sofa-lshaped": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "55", width: "100", height: "45", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "45", height: "100", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "55", width: "100", height: "18", fill: "#3A3A3A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "18", height: "100", fill: "#3A3A3A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "22", y: "75", width: "24", height: "20", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "52", y: "75", width: "24", height: "20", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "78", y: "75", width: "18", height: "20", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "22", y: "8", width: "20", height: "24", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "22", y: "35", width: "20", height: "24", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" })
  ] }),
  armchair: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "30", fill: "#3D5A87", stroke: "#2C4A6A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "25", width: "18", height: "75", fill: "#3D5A87" }),
    /* @__PURE__ */ s.jsx("rect", { x: "82", y: "25", width: "18", height: "75", fill: "#3D5A87" }),
    /* @__PURE__ */ s.jsx("rect", { x: "22", y: "35", width: "56", height: "60", fill: "#5A7FB5", stroke: "#4A6FA5", strokeWidth: "1", rx: "4" }),
    /* @__PURE__ */ s.jsx("rect", { x: "25", y: "8", width: "50", height: "28", fill: "#7A9BC8", stroke: "#5A7FB5", strokeWidth: "1", rx: "3" })
  ] }),
  "coffee-table": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "13", cy: "13", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "87", cy: "13", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "13", cy: "87", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "87", cy: "87", r: "4", fill: "#3A2319" })
  ] }),
  "tv-stand": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "25", width: "35", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "57", y: "25", width: "35", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  bookshelf: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "20", x2: "100", y2: "20", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "40", x2: "100", y2: "40", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "60", x2: "100", y2: "60", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "80", x2: "100", y2: "80", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  recliner: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6B5344", stroke: "#5A4234", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "30", fill: "#5A4234" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "25", width: "15", height: "75", fill: "#5A4234" }),
    /* @__PURE__ */ s.jsx("rect", { x: "85", y: "25", width: "15", height: "75", fill: "#5A4234" }),
    /* @__PURE__ */ s.jsx("rect", { x: "18", y: "35", width: "64", height: "60", fill: "#7B6454", stroke: "#6B5344", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "22", y: "8", width: "56", height: "28", fill: "#8B7464", stroke: "#6B5344", strokeWidth: "1", rx: "3" })
  ] }),
  ottoman: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "30", cy: "50", r: "4", fill: "#6E6E6E" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "4", fill: "#6E6E6E" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "70", cy: "50", r: "4", fill: "#6E6E6E" })
  ] }),
  "side-table": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1", rx: "4" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "20", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "20", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "80", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "80", r: "6", fill: "#3A2319" })
  ] }),
  "console-table": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "40", width: "90", height: "20", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "85", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "85", cy: "85", r: "5", fill: "#3A2319" })
  ] }),
  "entertainment-center": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "40", height: "45", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "5", width: "40", height: "45", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  "chaise-lounge": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C85A6A", stroke: "#B84A5A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#B84A5A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "20", width: "20", height: "80", fill: "#B84A5A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "25", y: "30", width: "70", height: "65", fill: "#D86A7A", stroke: "#C85A6A", strokeWidth: "1", rx: "3" })
  ] }),
  "bean-bag": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "55", rx: "45", ry: "40", fill: "#E87A5A", stroke: "#D86A4A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "35", rx: "35", ry: "25", fill: "#F88A6A", stroke: "#E87A5A", strokeWidth: "1" })
  ] }),
  "floor-lamp": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "90", r: "15", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "47", y: "30", width: "6", height: "60", fill: "#4C4C4C" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "20", rx: "25", ry: "18", fill: "#F5E6C8", stroke: "#E5D6B8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "22", rx: "20", ry: "12", fill: "#FFFAE8" })
  ] }),
  "plant-large": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "25", y: "60", width: "50", height: "38", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "40", rx: "35", ry: "35", fill: "#228B22", stroke: "#1A6B1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "35", cy: "35", rx: "15", ry: "20", fill: "#2A9B2A" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "65", cy: "35", rx: "15", ry: "20", fill: "#2A9B2A" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "25", rx: "12", ry: "18", fill: "#32AB32" })
  ] }),
  fireplace: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "25", width: "80", height: "70", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "40", width: "60", height: "50", fill: "#1C1C1C" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "75", rx: "20", ry: "15", fill: "#FF6B35" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "45", cy: "70", rx: "10", ry: "12", fill: "#FF8C42" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "55", cy: "72", rx: "8", ry: "10", fill: "#FFD166" })
  ] }),
  "storage-cabinet": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "42", height: "90", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "53", y: "5", width: "42", height: "90", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "45", width: "6", height: "10", fill: "#C0B0A0", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "45", width: "6", height: "10", fill: "#C0B0A0", rx: "2" })
  ] }),
  "room-divider": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "32", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "34", y: "0", width: "32", height: "100", fill: "#E4B584", stroke: "#C8A37A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "68", y: "0", width: "32", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" })
  ] }),
  // ========== OFFICE ==========
  "desk-standard": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "20", width: "25", height: "60", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "67", y: "20", width: "25", height: "60", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" })
  ] }),
  "desk-lshaped": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "70", height: "40", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "50", y: "0", width: "50", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "7", y: "10", width: "18", height: "24", fill: "#A03500", stroke: "#903000", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "63", y: "68", width: "18", height: "24", fill: "#A03500", stroke: "#903000", strokeWidth: "1" })
  ] }),
  "desk-gaming": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "18", width: "22", height: "64", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "70", y: "18", width: "22", height: "64", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "36", y: "8", width: "28", height: "14", fill: "#1C1C1C", rx: "3" })
  ] }),
  "chair-office": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "0", width: "60", height: "40", fill: "#2C3E50", stroke: "#1F2D3D", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "48", rx: "35", ry: "25", fill: "#3D5A7E", stroke: "#2C3E50", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "43", y: "70", width: "14", height: "18", fill: "#2C2C2C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "90", r: "2", fill: "#3C3C3C" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "88", x2: "50", y2: "78", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "88", x2: "30", y2: "95", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "88", x2: "70", y2: "95", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "88", x2: "35", y2: "82", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "88", x2: "65", y2: "82", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "30", cy: "96", r: "4", fill: "#1C1C1C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "70", cy: "96", r: "4", fill: "#1C1C1C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "35", cy: "81", r: "3", fill: "#1C1C1C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "65", cy: "81", r: "3", fill: "#1C1C1C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "76", r: "3", fill: "#1C1C1C" })
  ] }),
  "bookshelf-office": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "20", x2: "100", y2: "20", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "40", x2: "100", y2: "40", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "60", x2: "100", y2: "60", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "80", x2: "100", y2: "80", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  "desk-standing": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "5", width: "35", height: "10", fill: "#4C4C4C" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "5", width: "35", height: "10", fill: "#4C4C4C" })
  ] }),
  "filing-cabinet": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6E6E6E", stroke: "#5E5E5E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "36", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "67", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "15", width: "20", height: "6", fill: "#4E4E4E", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "46", width: "20", height: "6", fill: "#4E4E4E", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "77", width: "20", height: "6", fill: "#4E4E4E", rx: "2" })
  ] }),
  "printer-stand": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "10", width: "80", height: "35", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "15", width: "70", height: "10", fill: "#4C4C4C" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" })
  ] }),
  "meeting-table": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "85", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "85", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "85", r: "5", fill: "#3A2319" })
  ] }),
  "conference-chair": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "0", width: "70", height: "45", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "52", rx: "38", ry: "22", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "43", y: "72", width: "14", height: "15", fill: "#3A3A3A" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "87", x2: "25", y2: "97", stroke: "#3A3A3A", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "87", x2: "75", y2: "97", stroke: "#3A3A3A", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "25", cy: "97", r: "4", fill: "#2A2A2A" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "75", cy: "97", r: "4", fill: "#2A2A2A" })
  ] }),
  credenza: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "36", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "67", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "46", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "77", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  whiteboard: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E8E8", stroke: "#C8C8C8", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#FFFFFF", stroke: "#D8D8D8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "90", width: "100", height: "10", fill: "#A0A0A0" })
  ] }),
  "server-rack": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "26", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "47", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "68", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "14", r: "3", fill: "#00FF00" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "35", r: "3", fill: "#00FF00" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "56", r: "3", fill: "#FFAA00" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "77", r: "3", fill: "#00FF00" })
  ] }),
  // ========== DINING ==========
  "dining-table-4": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "14", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "86", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "14", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "86", cy: "86", r: "5", fill: "#903000" })
  ] }),
  "dining-table-6": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "90", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "90", cy: "86", r: "5", fill: "#903000" })
  ] }),
  "chair-dining": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "0", width: "84", height: "50", fill: "#B8936A", stroke: "#A88B6A", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ s.jsx("rect", { x: "30", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "47", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "64", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "45", width: "100", height: "55", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "52", width: "84", height: "40", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "4" })
  ] }),
  "dining-table-8": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "35", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "65", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "90", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "86", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "35", cy: "86", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "65", cy: "86", r: "4", fill: "#903000" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "90", cy: "86", r: "4", fill: "#903000" })
  ] }),
  "dining-table-round": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "15", fill: "#903000" })
  ] }),
  "bar-table": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "35", y: "20", width: "30", height: "60", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "90", r: "25", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  "bar-stool": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "25", r: "25", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "45", y: "45", width: "10", height: "35", fill: "#3C3C3C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "90", r: "20", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  sideboard: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "42", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "53", y: "5", width: "42", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "45", width: "12", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "68", y: "45", width: "12", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "dining-bench": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "15", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "85", cy: "15", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "15", cy: "85", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "85", cy: "85", r: "4", fill: "#B8936A" })
  ] }),
  "china-cabinet": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "45", fill: "#A8C8D8", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "5", y1: "20", x2: "95", y2: "20", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "5", y1: "35", x2: "95", y2: "35", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "42", y: "70", width: "16", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "kitchen-island": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "15", fill: "#6E6E6E", stroke: "#5E5E5E", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "25", width: "42", height: "70", fill: "#D8D0C8", stroke: "#C8C0B8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "53", y: "25", width: "42", height: "70", fill: "#D8D0C8", stroke: "#C8C0B8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "55", width: "12", height: "8", fill: "#A0A0A0", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "68", y: "55", width: "12", height: "8", fill: "#A0A0A0", rx: "2" })
  ] }),
  "breakfast-bar": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "5", width: "25", height: "10", fill: "#6C5043" }),
    /* @__PURE__ */ s.jsx("rect", { x: "65", y: "5", width: "25", height: "10", fill: "#6C5043" })
  ] }),
  // ========== RUGS ==========
  "rug-small-round": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#D9C8B0" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "40", fill: "#E5D6C0" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "25", fill: "#CDB8A0" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "20", fill: "none", stroke: "#B8A890", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "15", fill: "none", stroke: "#B8A890", strokeWidth: "0.5" })
  ] }),
  "rug-medium-round": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#C85A3C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "40", fill: "#F4E8D8" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "25", fill: "#A84832" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "20", fill: "none", stroke: "#8B3A26", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "50", r: "30", fill: "none", stroke: "#A84832", strokeWidth: "0.5" })
  ] }),
  "rug-small-rect": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6B8CA8", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#7B9CB8", stroke: "#5B7C98", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "15", width: "70", height: "70", fill: "#8BACBE" }),
    /* @__PURE__ */ s.jsx("line", { x1: "10", y1: "10", x2: "90", y2: "10", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("line", { x1: "10", y1: "90", x2: "90", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("line", { x1: "10", y1: "10", x2: "10", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("line", { x1: "90", y1: "10", x2: "90", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" })
  ] }),
  "rug-medium-rect": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B3A3A", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "4", y: "4", width: "92", height: "92", fill: "#D4A574", stroke: "#C09050", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "12", y: "12", width: "76", height: "76", fill: "#A84848" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "50", rx: "20", ry: "15", fill: "#D4A574" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "20", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "20", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "80", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "80", r: "3", fill: "#D4A574" })
  ] }),
  "rug-large-rect": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C3E50", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "3", y: "3", width: "94", height: "94", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "10", width: "80", height: "80", fill: "#5A7FB5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "30", y: "30", width: "40", height: "40", fill: "#3D5A87", opacity: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "35", y: "35", width: "30", height: "30", fill: "#7A9BC8", opacity: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "8", y: "8", width: "84", height: "84", fill: "none", stroke: "#7A9BC8", strokeWidth: "0.5" })
  ] }),
  "rug-runner": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B7355", rx: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "25", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "50", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "75", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ s.jsx("rect", { x: "2", y: "2", width: "96", height: "96", fill: "none", stroke: "#7A6345", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "3", x2: "0", y2: "8", stroke: "#6A5335", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "12", x2: "0", y2: "17", stroke: "#6A5335", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "92", x2: "0", y2: "97", stroke: "#6A5335", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "83", x2: "0", y2: "88", stroke: "#6A5335", strokeWidth: "1" })
  ] }),
  // ========== BATHROOM ==========
  bathtub: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2", rx: "10" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "85", cy: "25", rx: "8", ry: "8", fill: "#C0C0C0" })
  ] }),
  "shower-enclosure": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8F4F8", stroke: "#A0C0D0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "50", height: "100", fill: "#B8D8E8", stroke: "#A0C0D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "75", cy: "20", r: "12", fill: "#C0C0C0", stroke: "#A0A0A0", strokeWidth: "1" })
  ] }),
  "shower-walk-in": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E0E0E0", stroke: "#C0C0C0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "20", r: "10", fill: "#C0C0C0" }),
    /* @__PURE__ */ s.jsx("rect", { x: "75", y: "25", width: "3", height: "40", fill: "#A0A0A0" })
  ] }),
  toilet: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "0", width: "60", height: "40", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2", rx: "5" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "70", rx: "35", ry: "28", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "70", rx: "25", ry: "18", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1" })
  ] }),
  "sink-bathroom": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "40", rx: "35", ry: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "40", rx: "25", ry: "15", fill: "#E8F4F8" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "45", r: "5", fill: "#C0C0C0" }),
    /* @__PURE__ */ s.jsx("rect", { x: "45", y: "10", width: "10", height: "15", fill: "#C0C0C0", rx: "2" })
  ] }),
  "double-vanity": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "25", cy: "35", rx: "18", ry: "15", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "75", cy: "35", rx: "18", ry: "15", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "55", width: "40", height: "40", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "55", width: "40", height: "40", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  // ========== UTILITY / HALLWAY ==========
  "shoe-rack": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "25", x2: "100", y2: "25", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "50", x2: "100", y2: "50", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "0", y1: "75", x2: "100", y2: "75", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  "coat-rack": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "90", r: "20", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "47", y: "20", width: "6", height: "70", fill: "#6C5043" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "25", x2: "20", y2: "35", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "25", x2: "80", y2: "35", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "40", x2: "25", y2: "50", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "40", x2: "75", y2: "50", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "35", r: "4", fill: "#8B6F5C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "35", r: "4", fill: "#8B6F5C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "25", cy: "50", r: "4", fill: "#8B6F5C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "75", cy: "50", r: "4", fill: "#8B6F5C" })
  ] }),
  "hallway-console": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "40", width: "90", height: "55", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "42", y: "65", width: "16", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "umbrella-stand": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "85", rx: "30", ry: "12", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "30", y: "20", width: "40", height: "65", fill: "#4C4C4C", stroke: "#3C3C3C", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "20", rx: "20", ry: "8", fill: "#5C5C5C", stroke: "#4C4C4C", strokeWidth: "1" })
  ] }),
  "storage-bench": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "50", width: "90", height: "45", fill: "#C4A064", stroke: "#B8936A", strokeWidth: "1" })
  ] }),
  // ========== APPLIANCES / MISC ==========
  "washing-machine": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "20", fill: "#E8E8E8", stroke: "#D0D0D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "60", r: "30", fill: "#E8F4F8", stroke: "#A0C0D0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "60", r: "20", fill: "#B8D8E8" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "15", r: "5", fill: "#4A90D9" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "15", r: "5", fill: "#C0C0C0" })
  ] }),
  dryer: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "20", fill: "#E8E8E8", stroke: "#D0D0D0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "60", r: "30", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "50", cy: "60", r: "22", fill: "#3C3C3C" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "20", cy: "15", r: "5", fill: "#FF6B35" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "15", r: "5", fill: "#C0C0C0" })
  ] }),
  refrigerator: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E8E8", stroke: "#C0C0C0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "35", fill: "#D8D8D8", stroke: "#C0C0C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "45", width: "90", height: "50", fill: "#D8D8D8", stroke: "#C0C0C0", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "80", y: "15", width: "8", height: "15", fill: "#A0A0A0", rx: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "80", y: "60", width: "8", height: "25", fill: "#A0A0A0", rx: "2" })
  ] }),
  "exercise-bike": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "25", cy: "75", r: "18", fill: "none", stroke: "#2C2C2C", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "75", cy: "75", r: "18", fill: "none", stroke: "#2C2C2C", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "25", y1: "75", x2: "50", y2: "45", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "45", x2: "75", y2: "75", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "45", x2: "50", y2: "20", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "15", width: "20", height: "10", fill: "#FF4444", rx: "3" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "45", rx: "8", ry: "5", fill: "#4C4C4C" })
  ] }),
  treadmill: ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "60", width: "90", height: "35", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "65", width: "80", height: "25", fill: "#4C4C4C", stroke: "#3C3C3C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "70", y: "10", width: "20", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "75", y: "15", width: "10", height: "20", fill: "#1C1C1C" }),
    /* @__PURE__ */ s.jsx("line", { x1: "5", y1: "60", x2: "70", y2: "30", stroke: "#3C3C3C", strokeWidth: "3" })
  ] }),
  "piano-upright": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "60", width: "90", height: "35", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "30", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "40", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "50", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "60", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "70", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "80", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "25", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "45", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ s.jsx("rect", { x: "65", y: "65", width: "5", height: "15", fill: "#0A0A0A" })
  ] }),
  "piano-grand": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "50", rx: "48", ry: "45", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "70", width: "80", height: "20", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "23", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "31", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "39", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "47", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "55", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "63", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "71", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "79", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" })
  ] }),
  "chest-storage": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#A06A3B", stroke: "#8B5A2B", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "35", y: "45", width: "30", height: "10", fill: "#6B4A1B", rx: "3" }),
    /* @__PURE__ */ s.jsx("line", { x1: "50", y1: "5", x2: "50", y2: "95", stroke: "#8B5A2B", strokeWidth: "2" })
  ] }),
  "floor-mirror": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "10", y: "0", width: "80", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "15", y: "5", width: "70", height: "90", fill: "#B8D4E8", stroke: "#A0C0D8", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("rect", { x: "20", y: "10", width: "60", height: "80", fill: "#D0E8F8" })
  ] }),
  "pet-bed-small": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "55", rx: "45", ry: "35", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "55", rx: "35", ry: "25", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" })
  ] }),
  "pet-bed-large": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "55", rx: "48", ry: "40", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "55", rx: "38", ry: "30", fill: "#5A7FB5", stroke: "#4A6FA5", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "50", cy: "45", rx: "25", ry: "15", fill: "#7A9BC8" })
  ] }),
  "baby-gate": ({ className: r, style: l }) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 100 100", className: r, style: l, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("line", { x1: "10", y1: "0", x2: "10", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "25", y1: "0", x2: "25", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "40", y1: "0", x2: "40", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "55", y1: "0", x2: "55", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "70", y1: "0", x2: "70", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("line", { x1: "85", y1: "0", x2: "85", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("rect", { x: "0", y: "45", width: "100", height: "10", fill: "#D0C8C0" })
  ] })
}, Bf = (r) => {
  var o;
  const l = (o = Ta[r]) == null ? void 0 : o.call(Ta, {});
  return (l == null ? void 0 : l.props.children) ?? /* @__PURE__ */ s.jsx("rect", { width: "100", height: "100", rx: "6", fill: "#b9b2a6", stroke: "#8d8678", strokeWidth: "2" });
}, Pf = [
  { id: "none", label: "Plain", color: null },
  { id: "wood-oak", label: "Oak", color: "#C9A66B" },
  { id: "wood-walnut", label: "Walnut", color: "#5D4037" },
  { id: "wood-cherry", label: "Cherry", color: "#8B4513" },
  { id: "wood-ash", label: "Ash", color: "#E8DCC8" },
  { id: "wood-mahogany", label: "Mahogany", color: "#4A2020" },
  { id: "wood-herringbone", label: "Herringbone", color: "#B8956E" },
  { id: "carpet-beige", label: "Beige Carpet", color: "#D9C8B0" },
  { id: "carpet-gray", label: "Gray Carpet", color: "#9E9E9E" },
  { id: "carpet-charcoal", label: "Charcoal Carpet", color: "#4A4A4A" },
  { id: "carpet-navy", label: "Navy Carpet", color: "#2C3E50" },
  { id: "carpet-burgundy", label: "Burgundy Carpet", color: "#722F37" },
  { id: "tile-white", label: "White Tile", color: "#F5F5F5" },
  { id: "tile-gray", label: "Gray Tile", color: "#B0B0B0" },
  { id: "tile-terracotta", label: "Terracotta", color: "#C45A35" },
  { id: "marble-white", label: "White Marble", color: "#F0EDE8" },
  { id: "marble-black", label: "Black Marble", color: "#2A2A2A" },
  { id: "slate", label: "Slate", color: "#4A5568" },
  { id: "concrete", label: "Concrete", color: "#9CA3AF" },
  { id: "vinyl-light", label: "Light Vinyl", color: "#E5D9C9" }
], Pg = new Map(Pf.map((r) => [r.id, r.color])), $g = (r) => Pg.get(r) ?? null, Xr = 90, Cn = (r, l = !0) => r.map((o, c) => `${c === 0 ? "M" : "L"}${o.x} ${o.y}`).join("") + (l ? "Z" : ""), $i = ({ at: r, px: l, size: o = 12, className: c = "", children: d }) => /* @__PURE__ */ s.jsx("text", { x: r.x, y: r.y, fontSize: o * l, strokeWidth: 3 * l, className: `label ${c}`, children: d }), zg = K.memo(({ room: r, selected: l, active: o, live: c }) => {
  const d = (es(r.id) ?? 0) > 0 && c, u = $g(r.material);
  return /* @__PURE__ */ s.jsxs("g", { "data-hit": o ? "room" : void 0, "data-id": r.id, className: o ? "hit" : "quiet", children: [
    /* @__PURE__ */ s.jsx("path", { d: Cn(r.points), className: "room" }),
    u && /* @__PURE__ */ s.jsx("path", { d: Cn(r.points), fill: u, opacity: 0.3 }),
    d && /* @__PURE__ */ s.jsx("path", { d: Cn(r.points), className: "room-occupied" }),
    l && /* @__PURE__ */ s.jsx("path", { d: Cn(r.points), className: "room-selected" })
  ] });
}), Tg = ({ floor: r, selected: l, active: o, live: c }) => /* @__PURE__ */ s.jsx("g", { children: r.rooms.map((d) => /* @__PURE__ */ s.jsx(zg, { room: d, selected: d.id === l, active: o, live: c }, d.id)) }), Lg = ({ room: r, index: l, px: o, selected: c, active: d }) => {
  const u = r.doors[l], { a: f, b: x } = Tt(r, u.segment), g = Math.atan2(x.y - f.y, x.x - f.x) * 180 / Math.PI, y = f.x + (x.x - f.x) * u.position, w = f.y + (x.y - f.y) * u.position, k = u.width / 2, C = Sn(r.points) > 0 ? 1 : -1, N = u.swing === "in" ? C : -C, A = (D, W, M) => /* @__PURE__ */ s.jsx(
    "path",
    {
      d: `M${D} ${N * W}L${D} 0M${D} ${N * W}A${W} ${W} 0 0 ${D * N < 0 ? 0 : 1} ${D < 0 ? D + W : D - W} 0`,
      className: "door-leaf",
      strokeWidth: 1.5 * o
    },
    M
  );
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${y} ${w}) rotate(${g})`, "data-hit": d ? "door" : void 0, "data-id": u.id, className: `${d ? "hit" : "quiet"} ${c ? "selected" : ""}`, children: [
    /* @__PURE__ */ s.jsx("rect", { x: -k, y: -Xr / 2 - 2, width: u.width, height: Xr + 4, className: "door-gap" }),
    u.style === "single" && A(u.hinge === "left" ? -k : k, u.width, "leaf"),
    u.style === "double" && [A(-k, k, "l"), A(k, k, "r")],
    u.style === "sliding" && /* @__PURE__ */ s.jsx("path", { d: `M${u.hinge === "left" ? -k : 0} ${C * 20}h${k}`, className: "door-leaf", strokeWidth: 4 * o }),
    u.stairs && /* @__PURE__ */ s.jsx("path", { d: [1, 2, 3, 4].map((D) => `M${-k} ${-C * D * 180}h${u.width}`).join(""), className: "door-leaf", strokeWidth: 1.5 * o }),
    d && /* @__PURE__ */ s.jsx("rect", { x: -k, y: -Math.max(150, 12 * o), width: u.width, height: 2 * Math.max(150, 12 * o), fill: "transparent" }),
    c && /* @__PURE__ */ s.jsx("rect", { x: -k, y: -Xr, width: u.width, height: Xr * 2, className: "outline", strokeWidth: 2 * o })
  ] });
}, Rg = K.memo(({ floor: r, px: l, selected: o, active: c }) => /* @__PURE__ */ s.jsxs("g", { children: [
  r.rooms.map((d) => /* @__PURE__ */ s.jsx("path", { d: Cn(d.points), className: "wall", strokeWidth: Math.max(Xr, 2 * l) }, d.id)),
  r.rooms.flatMap(
    (d) => d.doors.map((u, f) => /* @__PURE__ */ s.jsx(Lg, { room: d, index: f, px: l, selected: u.id === o, active: c }, u.id))
  ),
  r.rooms.map((d) => {
    const u = Qt(d.points);
    return (u.maxX - u.minX) / l < 60 ? null : /* @__PURE__ */ s.jsx($i, { at: { x: nf(d.points).x, y: u.minY + 18 * l + Xr / 2 }, px: l, size: 12, className: "room-name", children: d.name }, d.id);
  })
] })), Og = K.memo(({ floor: r, px: l, selected: o, also: c, active: d }) => /* @__PURE__ */ s.jsx("g", { opacity: d ? 1 : 0.55, children: r.furniture.map((u) => /* @__PURE__ */ s.jsxs(
  "g",
  {
    transform: `translate(${u.x} ${u.y}) rotate(${u.rotation})`,
    "data-hit": d ? "furniture" : void 0,
    "data-id": u.id,
    className: d ? "hit" : "quiet",
    children: [
      /* @__PURE__ */ s.jsx("g", { transform: `scale(${(u.mirrored ? -1 : 1) * (u.width / 100)} ${u.depth / 100}) translate(-50 -50)`, children: Bf(u.typeId) }),
      (u.id === o || o && c.includes(u.id)) && /* @__PURE__ */ s.jsx("rect", { x: -u.width / 2, y: -u.depth / 2, width: u.width, height: u.depth, className: "outline", strokeWidth: 2 * l })
    ]
  },
  u.id
)) })), Ig = K.memo(({ zone: r, px: l, selected: o, active: c, labels: d }) => {
  const u = (es(r.id) ?? 0) > 0, f = Qt(r.points), x = (f.maxX - f.minX) / l;
  return /* @__PURE__ */ s.jsxs(
    "g",
    {
      "data-hit": c ? "zone" : void 0,
      "data-id": r.id,
      className: `zone zone-${r.type} ${u ? "occupied" : ""} ${o ? "selected" : ""} ${c ? "hit" : "quiet"}`,
      children: [
        /* @__PURE__ */ s.jsx("path", { d: Cn(r.points), className: "zone-fill", strokeWidth: (o || u ? 2.5 : 1.5) * l }),
        r.type === "exclusion" && /* @__PURE__ */ s.jsx("path", { d: Cn(r.points), fill: "url(#hatch)" }),
        d && x > 34 && /* @__PURE__ */ s.jsx($i, { at: nf(r.points), px: l, size: 12, className: "zone-name", children: r.name.length * 7 > x ? `${r.name.slice(0, Math.max(2, Math.floor(x / 7) - 1))}…` : r.name })
      ]
    }
  );
}), Oh = ({ floor: r, px: l, selected: o, also: c = [], active: d, labels: u }) => {
  const f = [...r.zones].sort(
    (x, g) => +(x.id === o) - +(g.id === o) || Math.abs(Sn(g.points)) - Math.abs(Sn(x.points))
  );
  return /* @__PURE__ */ s.jsx("g", { children: f.map((x) => /* @__PURE__ */ s.jsx(
    Ig,
    {
      zone: x,
      px: l,
      selected: x.id === o || o !== null && c.includes(x.id),
      active: d,
      labels: u
    },
    x.id
  )) });
}, Ug = ({ sensor: r, px: l, strong: o }) => {
  const c = pc(r.id), d = ue.use((g) => c ? xc(g.states, c) : 6e3), u = ((c == null ? void 0 : c.fovDeg) ?? 120) / 2 * Math.PI / 180, f = Math.sin(u) * d, x = Math.cos(u) * d;
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${r.x} ${r.y}) rotate(${r.rotation})`, className: `coverage quiet ${o ? "strong" : ""}`, children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 0L${f} ${x}A${d} ${d} 0 0 1 ${-f} ${x}Z`, strokeWidth: l }),
    o && /* @__PURE__ */ s.jsx("path", { d: `M0 0V${d}`, strokeWidth: l, strokeDasharray: `${6 * l} ${4 * l}`, fill: "none" })
  ] });
}, Ih = ({ floor: r, px: l, selected: o, active: c, coverage: d, part: u }) => {
  const f = ee.use((g) => g.plan), x = ue.use((g) => g.sensors);
  return /* @__PURE__ */ s.jsx("g", { children: r.sensors.map((g) => {
    var N;
    const y = g.id === o, w = _i(f, g.id);
    if (u === "coverage")
      return d || y ? /* @__PURE__ */ s.jsx("g", { style: { color: w }, children: /* @__PURE__ */ s.jsx(Ug, { sensor: g, px: l, strong: y }) }, g.id) : null;
    const k = lc(g.rotation), C = (N = x == null ? void 0 : x.find((A) => A.id === g.id)) == null ? void 0 : N.name;
    return /* @__PURE__ */ s.jsxs("g", { style: { color: w }, "data-hit": c ? "sensor" : void 0, "data-id": g.id, className: `sensor ${c ? "hit" : "quiet"} ${y ? "selected" : ""}`, children: [
      /* @__PURE__ */ s.jsx("circle", { cx: g.x, cy: g.y, r: 16 * l, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("path", { d: `M${g.x} ${g.y}l${k.x * 14 * l} ${k.y * 14 * l}`, strokeWidth: 4 * l, strokeLinecap: "round", stroke: "currentColor" }),
      /* @__PURE__ */ s.jsx("circle", { cx: g.x, cy: g.y, r: 7 * l, fill: "currentColor", className: "sensor-dot", strokeWidth: 2 * l }),
      y && C && /* @__PURE__ */ s.jsx($i, { at: { x: g.x - k.x * 26 * l, y: g.y - k.y * 22 * l }, px: l, children: C })
    ] }, g.id);
  }) });
}, Hg = 5 * 6e4, Vg = ({ floor: r, px: l }) => {
  const o = ee.use((A) => A.plan), c = ue.use((A) => A), d = Re.use((A) => A.states), u = Re.use((A) => A.at), f = I.use((A) => A.trails), x = I.use((A) => A.raw), g = I.use((A) => A.mode) === "live" && d === null, y = K.useRef(/* @__PURE__ */ new Map()), w = d ? r.sensors.flatMap((A) => {
    var M;
    const D = (M = c.sensors) == null ? void 0 : M.find((Y) => Y.id === A.id), W = D ? Ai(d, D) ?? Ai(c.states, D) : null;
    return D && W !== null ? mf(A, D, W, (Y) => d[Y]) : [];
  }) : g && !x ? [] : gc(r.sensors, c), k = g ? Qx(c, r.id).map((A) => ({ key: A.id, at: { x: A.x, y: A.y }, sensorId: null, waits: A.waits })) : w;
  K.useEffect(() => y.current.clear(), [f, r.id, d === null, g]);
  const C = u ?? Date.now();
  if (f)
    for (const A of k) {
      const D = y.current.get(A.key) ?? [], W = D.at(-1);
      if (!W || Se(W.p, A.at) > 60) {
        const M = W && C - W.time < 1500 && Se(W.p, A.at) < 1500;
        D.push({ p: A.at, time: C, from: M ? W.from : C });
      } else W.time = C;
      y.current.set(A.key, D.filter((M) => C - M.time < Hg && M.time <= C));
    }
  const N = (A) => A ? _i(o, A) : "var(--accent)";
  return /* @__PURE__ */ s.jsxs("g", { className: "quiet", children: [
    f && [...y.current].map(([A, D]) => /* @__PURE__ */ s.jsx(
      "path",
      {
        d: D.map(({ p: W, from: M }, Y) => {
          var me;
          return `${((me = D[Y - 1]) == null ? void 0 : me.from) === M ? "L" : "M"}${W.x} ${W.y}`;
        }).join(""),
        className: "trail",
        style: { color: N(g ? null : A.replace(/-\d+$/, "")) },
        strokeWidth: 2.5 * l
      },
      A
    )),
    g && w.map((A) => /* @__PURE__ */ s.jsx("circle", { cx: A.at.x, cy: A.at.y, r: 5 * l, fill: N(A.sensorId), opacity: 0.7 }, A.key)),
    k.map((A) => /* @__PURE__ */ s.jsxs("g", { className: A.waits ? "person waits" : "person", style: { color: N(A.sensorId), transform: `translate(${A.at.x}px, ${A.at.y}px)` }, children: [
      A.waits && /* @__PURE__ */ s.jsx("title", { children: "Still here: nobody saw them leave" }),
      /* @__PURE__ */ s.jsx("circle", { r: 17 * l, className: "person-halo" }),
      /* @__PURE__ */ s.jsx("circle", { r: 9 * l, className: "person-dot", strokeWidth: 2.5 * l })
    ] }, A.key))
  ] });
}, Yg = ({ floor: r, px: l, sensorId: o }) => {
  const { spots: c, busy: d, cross: u, checked: f } = Oe.use((y) => y), { next: x, places: g } = _f(r, o);
  return /* @__PURE__ */ s.jsxs("g", { className: "quiet calibration", children: [
    f && !u && g.map((y) => /* @__PURE__ */ s.jsx("circle", { cx: y.at.x, cy: y.at.y, r: 16 * l, className: "doorway", strokeWidth: 2 * l, strokeDasharray: `${5 * l} ${4 * l}` }, y.id)),
    f && !u && !d && x && /* @__PURE__ */ s.jsx("circle", { cx: x.at.x, cy: x.at.y, r: 16 * l, className: "target", strokeWidth: 3 * l }),
    c.map((y, w) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("circle", { cx: y.at.x, cy: y.at.y, r: 11 * l, className: "spot" }),
      /* @__PURE__ */ s.jsx("text", { x: y.at.x, y: y.at.y + 4 * l, fontSize: 12 * l, textAnchor: "middle", className: "spot-number", children: w + 1 })
    ] }, w)),
    d && /* @__PURE__ */ s.jsx("circle", { cx: d.x, cy: d.y, r: 14 * l, className: "measuring", strokeWidth: 4 * l })
  ] });
}, La = 4e-3, Uh = 1.5, Hh = 50, Qg = 10, ec = 40;
let $f = { x: 0, y: 0 };
const Xg = () => $f, Us = { x: null, y: null }, zf = window.matchMedia("(pointer: coarse)").matches, yr = zf ? 22 : 12, Kg = zf ? 10 : 4, Gg = () => {
  var r;
  return I.get().dialog !== null || ((r = document.activeElement) == null ? void 0 : r.closest("input, select")) != null;
}, Tf = (r) => {
  const l = Cc.find((o) => o.id === r);
  return { width: (l == null ? void 0 : l.defaultWidth) ?? 600, depth: (l == null ? void 0 : l.defaultDepth) ?? 600 };
}, Zg = () => {
  const r = kf(), { mode: l, selection: o, also: c, corner: d, tool: u, draft: f, coverage: x, furniture: g, fit: y } = I.use((R) => R), w = K.useRef(null), [k, C] = K.useState({ width: 0, height: 0 }), [N, A] = K.useState({ x: 0, y: 0, scale: 0.08 }), [D, W] = K.useState(null), [M, Y] = K.useState(null), [me, le] = K.useState(Us), H = K.useRef(N);
  H.current = N, $f = { x: (k.width / 2 - N.x) / N.scale, y: (k.height / 2 - N.y) / N.scale };
  const ae = K.useRef(/* @__PURE__ */ new Map()), de = K.useRef(null), _e = K.useRef(!1), xe = 1 / N.scale;
  K.useEffect(() => {
    const R = new ResizeObserver(([$]) => C({ width: $.contentRect.width, height: $.contentRect.height }));
    return R.observe(w.current), () => R.disconnect();
  }, []);
  const Xe = K.useRef(!1), Wt = K.useRef({ request: "", size: k });
  K.useEffect(() => {
    if (!r || k.width === 0) return;
    const R = `${r.id}/${y}`, $ = Wt.current;
    if ($.request === R && ($.size === k || Xe.current)) return;
    Wt.current = { request: R, size: k }, Xe.current = !1;
    const _ = [...r.rooms.flatMap((Q) => Q.points), ...r.zones.flatMap((Q) => Q.points), ...r.sensors], L = _.length > 0 ? Qt(_) : { minX: 0, minY: 0, maxX: 6e3, maxY: 5e3 }, G = Math.min(60, k.width * 0.08), te = Math.min(
      0.4,
      Math.max(La, Math.min((k.width - 2 * G) / Math.max(1, L.maxX - L.minX), (k.height - 2 * G) / Math.max(1, L.maxY - L.minY)))
    );
    A({
      scale: te,
      x: k.width / 2 - (L.minX + L.maxX) / 2 * te,
      y: k.height / 2 - (L.minY + L.maxY) / 2 * te
    });
  }, [r, k, y]);
  const Me = (R) => {
    const $ = w.current.getBoundingClientRect();
    return { x: R.clientX - $.left, y: R.clientY - $.top };
  }, Ie = (R) => {
    const $ = H.current;
    return { x: (R.x - $.x) / $.scale, y: (R.y - $.y) / $.scale };
  }, wt = K.useCallback((R, $) => {
    Xe.current = !0, A((_) => {
      const L = Math.min(Uh, Math.max(La, _.scale * $)), G = L / _.scale;
      return { scale: L, x: R.x - (R.x - _.x) * G, y: R.y - (R.y - _.y) * G };
    });
  }, []);
  K.useEffect(() => {
    const R = w.current, $ = (_) => {
      _.preventDefault(), wt(Me(_), Math.exp(-_.deltaY * (_.ctrlKey ? 0.01 : 15e-4)));
    };
    return R.addEventListener("wheel", $, { passive: !1 }), () => R.removeEventListener("wheel", $);
  }, [wt]);
  const Ke = (R, $, _) => {
    if (!I.get().snap || _.altKey)
      return le(Us), { x: 0, y: 0 };
    const L = og(R, $, Qg / H.current.scale, Hh);
    return le({ x: L.x, y: L.y }), L.delta;
  }, ct = (R) => {
    const $ = Is(vi(), /* @__PURE__ */ new Set(), R === "zone"), _ = I.get().draft;
    return { xs: [...$.xs, ..._.map((L) => L.x)], ys: [...$.ys, ..._.map((L) => L.y)] };
  }, Be = (R, $, _) => {
    const L = Me(R), G = Ie(L);
    let te = !1;
    return {
      move: (Q, ce) => {
        var Z;
        !te && Se(Me(ce), L) < Kg || (te || (Z = _.begin) == null || Z.call(_), te = !0, $(Q, Je(Q, G), ce));
      },
      end: (Q) => {
        var ce, Z;
        return te ? (ce = _.done) == null ? void 0 : ce.call(_, Q) : (Z = _.click) == null ? void 0 : Z.call(_, Q);
      },
      cancel: () => {
        var Q;
        te && ((Q = _.cancel) == null || Q.call(_));
      }
    };
  }, U = (R, $) => {
    const _ = Me(R), L = H.current;
    return Be(
      R,
      (G, te, Q) => {
        const ce = Me(Q);
        Xe.current = !0, A({ ...L, x: L.x + ce.x - _.x, y: L.y + ce.y - _.y });
      },
      { click: $ }
    );
  }, re = (R, $, _, L) => Be(R, (G, te, Q) => Tx($, (ce) => _(ce, te, G, Q)), {
    begin: zx,
    click: L,
    done: () => Fh(!0),
    cancel: () => Fh(!1)
  }), X = (R, $, _, L, G) => {
    const te = _.kind === "room", Q = te ? $.rooms.find((be) => be.id === _.id) : $.zones.find((be) => be.id === _.id);
    if (!Q) return null;
    const ce = Is($, /* @__PURE__ */ new Set([_.id]), !te), Z = Q.points, fe = (be) => {
      const De = Z.filter((pe, Ue) => !be.includes(Ue));
      return { xs: [...ce.xs, ...De.map((pe) => pe.x)], ys: [...ce.ys, ...De.map((pe) => pe.y)] };
    }, Fe = (be, De) => te ? ic(be, _.id, (pe) => cc(pe, De)) : oc(be, _.id, { points: De });
    if (L === "wall") {
      const be = (G + 1) % Z.length;
      return re(R, $.id, (De, pe, Ue, Ye) => {
        const Nt = bh(Z, G, pe), Mt = Ke([Nt[G]], fe([G, be]), Ye);
        return Fe(De, bh(Z, G, Ne(pe, Mt)));
      });
    }
    if (L === "middle" && Z.length >= mr)
      return nt(`At most ${mr} corners.`, !0), null;
    const Ge = L === "middle" ? G + 1 : G;
    return re(
      R,
      $.id,
      (be, De, pe, Ue) => {
        const Ye = Ne(pe, Ke([pe], fe(L === "middle" ? [] : [G]), Ue));
        return Fe(be, L === "middle" ? Cx(Z, G, Ye) : Z.map((Nt, Mt) => Mt === Ge ? Ye : Nt));
      },
      () => I.set({ corner: L === "corner" && I.get().corner !== G ? G : null })
    );
  }, E = (R, $, _, L, G) => {
    const te = () => Ft(_, L), Q = jn(_).includes(L), ce = Q ? jn(_) : [L];
    if (_ === "room" || _ === "zone") {
      if (!Q) return U(R, te);
      const Z = Is($, new Set(ce), _ === "zone");
      if (_ === "zone") {
        const pe = $.zones.find((Ue) => Ue.id === L).points;
        return re(R, $.id, (Ue, Ye, Nt, Mt) => {
          const Dn = Ke(pe.map((Li) => Ne(Li, Ye)), Z, Mt);
          return Ha(Ue, "zone", ce, Ne(Ye, Dn));
        });
      }
      const fe = $.rooms.find((pe) => pe.id === L), Fe = uc($, fe), Ge = Bh($, (pe) => pe !== L), be = { xs: [...Z.xs, ...Ge.map((pe) => pe.x)], ys: [...Z.ys, ...Ge.map((pe) => pe.y)] }, De = [...fe.points, ...Bh($, (pe) => pe === L)];
      return re(R, $.id, (pe, Ue, Ye, Nt) => {
        const Mt = Ke(De.map((Dn) => Ne(Dn, Ue)), be, Nt);
        return dc(pe, L, Fe, Ne(Ue, Mt));
      });
    }
    if (_ === "door") {
      const Z = $.rooms.flatMap((fe) => fe.doors).find((fe) => fe.id === L);
      return re(R, $.id, (fe, Fe, Ge) => sf(fe, Z, Ge, 1 / 0) ?? fe, te);
    }
    if (_ === "sensor") {
      const Z = $.sensors.find((fe) => fe.id === L);
      return G === "turn" ? re(R, $.id, (fe, Fe, Ge, be) => {
        const De = Je(Ge, Z);
        let pe = Math.atan2(-De.x, De.y) * 180 / Math.PI;
        return I.get().snap && !be.altKey && (pe = Math.round(pe / 5) * 5), Xs(fe, L, { rotation: vr(Math.round(pe * 10) / 10) });
      }) : re(
        R,
        $.id,
        (fe, Fe, Ge, be) => {
          const De = Ne(Z, Fe), pe = Ke([De], Is($, /* @__PURE__ */ new Set(), !1), be);
          return Xs(fe, L, Ne(De, pe));
        },
        te
      );
    }
    if (_ === "furniture") {
      const Z = $.furniture.find((fe) => fe.id === L);
      if (G === "turn")
        return re(R, $.id, (fe, Fe, Ge, be) => {
          const De = Je(Ge, Z);
          let pe = Math.atan2(De.x, -De.y) * 180 / Math.PI;
          return I.get().snap && !be.altKey && (pe = Math.round(pe / 15) * 15), Ua(fe, L, { rotation: vr(Math.round(pe)) });
        });
      if (G === "size") {
        const [fe, Fe] = [Number(R.target instanceof Element && R.target.getAttribute("data-sx")), Number(R.target instanceof Element && R.target.getAttribute("data-sy"))], Ge = Ne(Z, bt({ x: -fe * Z.width / 2, y: -Fe * Z.depth / 2 }, Z.rotation));
        return re(R, $.id, (be, De, pe) => {
          const Ue = bt(Je(pe, Ge), -Z.rotation), Ye = I.get().snap ? Hh : 10, Nt = Math.max(100, Math.round(Ue.x * fe / Ye) * Ye), Mt = Math.max(100, Math.round(Ue.y * Fe / Ye) * Ye), Dn = Ne(Ge, bt({ x: fe * Nt / 2, y: Fe * Mt / 2 }, Z.rotation));
          return Ua(be, L, { ...Dn, width: Nt, depth: Mt });
        });
      }
      return re(
        R,
        $.id,
        (fe, Fe, Ge, be) => {
          const De = Ne(Z, Fe), pe = Math.abs(Z.rotation % 180) === 90, [Ue, Ye] = pe ? [Z.depth, Z.width] : [Z.width, Z.depth], Nt = [{ x: De.x - Ue / 2, y: De.y - Ye / 2 }, { x: De.x + Ue / 2, y: De.y + Ye / 2 }];
          return Ha(fe, "furniture", ce, Ne(Fe, Ke(Nt, Is($, /* @__PURE__ */ new Set(), !1), be)));
        },
        te
      );
    }
    return null;
  }, B = (R, $, _, L) => {
    const G = Ie(Me(R));
    let te = G;
    return Be(
      R,
      (Q) => {
        te = Q, Y({ a: G, b: te });
      },
      {
        done: () => {
          Y(null), bi(_, [.../* @__PURE__ */ new Set([...jn(_), ...kx($, _, G, te)])]);
        },
        cancel: () => Y(null),
        click: () => L && tg(_, L)
      }
    );
  }, ge = (R, $, _) => {
    const L = ec / H.current.scale;
    switch (_.kind) {
      case "draw": {
        const G = _.what, te = (ce) => G === "room" ? jf($, ce) : Cf($, G, ce), Q = ct(G === "room" ? "room" : "zone");
        if (_.shape === "box") {
          const ce = Ie(Me(R)), Z = Ne(ce, Ke([ce], Q, R));
          let fe = Z;
          return Be(
            R,
            (Fe, Ge, be) => {
              fe = Ne(Fe, Ke([Fe], Q, be)), Y({ a: Z, b: fe });
            },
            {
              done: () => {
                Y(null), Math.min(Math.abs(fe.x - Z.x), Math.abs(fe.y - Z.y)) >= 100 && te(lf(Z, fe));
              },
              cancel: () => Y(null),
              click: () => nt("Press, drag to the opposite corner, and let go.")
            }
          );
        }
        return U(R, (ce) => {
          const Z = I.get().draft;
          if (Z.length >= 3 && Se(ce, Z[0]) * H.current.scale < yr) return te(Z);
          if (Z.length >= mr) return nt(`At most ${mr} corners.`, !0);
          I.set({ draft: [...Z, Ne(ce, Ke([ce], Q, R))] });
        });
      }
      case "door":
        return U(R, (G) => {
          sg($, G, L) || nt("Click on a wall to put a door there.");
        });
      case "furniture":
        return U(R, (G) => rg($, _.typeId, Tf(_.typeId), G));
      case "sensor":
        return U(R, (G) => ng($, _.sensorId, G, L));
      case "calibrate":
        return U(R, (G) => {
          const { checked: te, cross: Q, busy: ce, skipped: Z } = Oe.get();
          if (!te || Q || ce) return;
          const fe = Mf($, Di($, _.sensorId), Fi).toSorted((Fe, Ge) => Se(Fe.at, G) - Se(Ge.at, G))[0];
          fe && Se(fe.at, G) <= L ? Oe.set({ picked: fe.id, skipped: Z.filter((Fe) => Fe !== fe.id) }) : nt("Tap a dashed circle, or choose Another place.");
        });
      default:
        return U(R, Jn);
    }
  }, ye = () => {
    const [R, $] = [...ae.current.values()], _ = H.current, L = { x: (R.x + $.x) / 2, y: (R.y + $.y) / 2 }, G = Math.max(1, Se(R, $));
    return {
      move: () => {
        const [te, Q] = [...ae.current.values()];
        if (!te || !Q) return;
        const ce = Math.min(Uh, Math.max(La, _.scale * Se(te, Q) / G)), Z = ce / _.scale;
        Xe.current = !0, A({ scale: ce, x: (te.x + Q.x) / 2 - (L.x - _.x) * Z, y: (te.y + Q.y) / 2 - (L.y - _.y) * Z });
      },
      end: () => {
      },
      cancel: () => {
      }
    };
  }, we = (R) => {
    var fe, Fe;
    const $ = R.nativeEvent;
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    const _ = vi();
    if (!_ || $.button > 1) return;
    try {
      w.current.setPointerCapture($.pointerId);
    } catch {
    }
    if (ae.current.set($.pointerId, Me($)), ae.current.size > 1) {
      (fe = de.current) == null || fe.cancel(), de.current = ae.current.size === 2 ? ye() : null;
      return;
    }
    if ((Fe = de.current) == null || Fe.cancel(), $.button === 1 || _e.current) {
      de.current = U($);
      return;
    }
    const { tool: L, selection: G } = I.get();
    if (L.kind !== "select") {
      de.current = ge($, _, L);
      return;
    }
    const te = $.target.closest("[data-hit]"), Q = te == null ? void 0 : te.getAttribute("data-hit"), ce = te == null ? void 0 : te.getAttribute("data-id"), Z = Nh();
    $.shiftKey && Z && !(te != null && te.getAttribute("data-part")) && (Z === "zone" || I.get().furniture) ? de.current = B($, _, Z, Q === Z && ce ? ce : null) : Q === "outline" && G ? de.current = X($, _, G, te.getAttribute("data-part"), Number(te.getAttribute("data-i"))) : Q && ce ? de.current = vc(Q) ? E($, _, Q, ce, te.getAttribute("data-part") ?? void 0) : U($, () => Ft(Q, ce)) : de.current = U($, Jn);
  }, ke = (R) => {
    var G;
    const $ = R.nativeEvent, _ = Ie(Me($));
    if (ae.current.has($.pointerId) && $.pointerType === "mouse" && $.buttons === 0) return Ae(R, !1);
    if (ae.current.has($.pointerId)) {
      ae.current.set($.pointerId, Me($)), (G = de.current) == null || G.move(_, $);
      return;
    }
    const L = I.get().tool;
    L.kind === "draw" ? W(Ne(_, Ke([_], ct(L.what === "room" ? "room" : "zone"), $))) : L.kind !== "select" && W(_);
  }, Ae = (R, $) => {
    const _ = R.nativeEvent;
    if (!ae.current.delete(_.pointerId)) return;
    const L = de.current;
    de.current = null, $ ? L == null || L.cancel() : L == null || L.end(Ie(Me(_))), le(Us);
  };
  if (K.useEffect(() => {
    u.kind === "select" && (W(null), le(Us));
  }, [u]), K.useEffect(() => {
    const R = (_) => {
      if (Gg()) return;
      const L = I.get(), G = vi(), te = _.metaKey || _.ctrlKey, Q = _.key.toLowerCase();
      if (Q === " ") {
        _e.current = !0, document.activeElement === document.body && _.preventDefault();
        return;
      }
      if (te && (Q === "z" || Q === "y") && L.mode === "live")
        _.preventDefault();
      else if (te && (Q === "z" || Q === "y") && L.tool.kind === "calibrate")
        _.preventDefault(), Q === "z" && !_.shiftKey && Sc();
      else if (te && Q === "z")
        _.preventDefault(), _.shiftKey ? Qa() : pf();
      else if (te && Q === "y")
        _.preventDefault(), Qa();
      else if (te && Q === "d")
        _.preventDefault(), G && L.mode === "layout" && jc(G, jn("furniture"));
      else if (te && Q === "a") {
        const ce = Nh();
        if (!G || !ce || L.tool.kind !== "select") return;
        _.preventDefault(), bi(ce, (ce === "zone" ? G.zones : G.furniture).map((Z) => Z.id));
      } else {
        if (te)
          return;
        if (Q === "escape")
          de.current ? (de.current.cancel(), de.current = null, le(Us)) : L.tool.kind !== "select" ? nl() : Jn();
        else if (Q === "enter" && L.tool.kind === "draw") tc();
        else if ((Q === "backspace" || Q === "delete") && L.draft.length > 0) I.set({ draft: L.draft.slice(0, -1) });
        else if (Q === "backspace" || Q === "delete")
          G && L.selection && Ac(G, L.selection);
        else if (Q.startsWith("arrow") && G && L.selection) {
          const ce = _.shiftKey ? 100 : 10, Z = { arrowleft: { x: -ce, y: 0 }, arrowright: { x: ce, y: 0 }, arrowup: { x: 0, y: -ce }, arrowdown: { x: 0, y: ce } }[Q];
          Z && qg(G, L.selection, Z) && _.preventDefault();
        }
      }
    }, $ = (_) => {
      _.key === " " && (_e.current = !1);
    };
    return window.addEventListener("keydown", R), window.addEventListener("keyup", $), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("keyup", $);
    };
  }, []), !r) return /* @__PURE__ */ s.jsx("svg", { ref: w, className: "canvas" });
  const Ce = c.length === 0, Pe = (o == null ? void 0 : o.kind) === "room" && l === "layout" ? r.rooms.find((R) => R.id === o.id) : (o == null ? void 0 : o.kind) === "zone" && l === "zones" && Ce ? r.zones.find((R) => R.id === o.id) : void 0, rt = (R) => (o == null ? void 0 : o.kind) === R ? o.id : null, nr = u.kind === "calibrate" ? u.sensorId : rt("sensor"), Xt = u.kind === "select", dn = 1e3, jr = l === "layout" || l === "sensors";
  return /* @__PURE__ */ s.jsxs(
    "svg",
    {
      ref: w,
      className: `canvas ${Xt ? "" : "drawing"}`,
      onPointerDown: we,
      onPointerMove: ke,
      onPointerUp: (R) => Ae(R, !1),
      onPointerCancel: (R) => Ae(R, !0),
      onPointerLeave: () => ae.current.size === 0 && W(null),
      onDoubleClick: () => u.kind === "draw" && tc(),
      role: "application",
      "aria-label": `Floor plan of ${r.name}`,
      children: [
        /* @__PURE__ */ s.jsxs("defs", { children: [
          /* @__PURE__ */ s.jsx("pattern", { id: "grid", width: dn, height: dn, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ s.jsx("path", { d: `M${dn} 0H0V${dn}`, className: "grid-line", strokeWidth: xe }) }),
          /* @__PURE__ */ s.jsx("pattern", { id: "hatch", width: 9 * xe, height: 9 * xe, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ s.jsx("path", { d: `M0 0V${9 * xe}`, stroke: "currentColor", strokeWidth: 2.5 * xe, opacity: 0.55 }) })
        ] }),
        /* @__PURE__ */ s.jsxs("g", { transform: `translate(${N.x} ${N.y}) scale(${N.scale})`, children: [
          N.scale > 0.012 && /* @__PURE__ */ s.jsx("rect", { x: -N.x * xe, y: -N.y * xe, width: k.width * xe, height: k.height * xe, fill: "url(#grid)", className: "quiet" }),
          /* @__PURE__ */ s.jsx(Tg, { floor: r, px: xe, selected: rt("room"), active: Xt && l === "layout", live: l === "live" }),
          /* @__PURE__ */ s.jsx(Ih, { part: "coverage", floor: r, px: xe, selected: nr, active: !1, coverage: x }),
          g && /* @__PURE__ */ s.jsx(Og, { floor: r, px: xe, selected: rt("furniture"), also: c, active: Xt && l === "layout" }),
          !jr && /* @__PURE__ */ s.jsx(Oh, { floor: r, px: xe, selected: rt("zone"), also: c, active: Xt, labels: !0 }),
          /* @__PURE__ */ s.jsx(Rg, { floor: r, px: xe, selected: rt("door"), active: Xt && l === "layout" }),
          jr && /* @__PURE__ */ s.jsx("g", { opacity: 0.45, children: /* @__PURE__ */ s.jsx(Oh, { floor: r, px: xe, selected: null, active: !1, labels: !1 }) }),
          Pe && /* @__PURE__ */ s.jsx(em, { points: Pe.points, px: xe, walls: o.kind === "room", chosen: d }),
          /* @__PURE__ */ s.jsx(Ih, { part: "icons", floor: r, px: xe, selected: nr, active: Xt && l === "sensors", coverage: x }),
          Xt && l === "layout" && Ce && (o == null ? void 0 : o.kind) === "furniture" && /* @__PURE__ */ s.jsx(tm, { floor: r, id: o.id, px: xe }),
          Xt && l === "sensors" && (o == null ? void 0 : o.kind) === "sensor" && /* @__PURE__ */ s.jsx(nm, { floor: r, id: o.id, px: xe }),
          /* @__PURE__ */ s.jsx(Vg, { floor: r, px: xe }),
          u.kind === "calibrate" && /* @__PURE__ */ s.jsx(Yg, { floor: r, px: xe, sensorId: u.sensorId }),
          /* @__PURE__ */ s.jsx(rm, { tool: u, draft: f, hover: D, box: M, floor: r, px: xe }),
          me.x !== null && /* @__PURE__ */ s.jsx("path", { d: `M${me.x} ${-N.y * xe}v${k.height * xe}`, className: "guide", strokeWidth: xe }),
          me.y !== null && /* @__PURE__ */ s.jsx("path", { d: `M${-N.x * xe} ${me.y}h${k.width * xe}`, className: "guide", strokeWidth: xe })
        ] }),
        u.kind === "calibrate" && /* @__PURE__ */ s.jsx(sm, { x: k.width / 2, y: k.height / 2 }),
        /* @__PURE__ */ s.jsx(lm, { scale: N.scale, height: k.height })
      ]
    }
  );
}, tc = () => {
  const { tool: r, draft: l } = I.get(), o = vi(), c = l.filter((d, u) => u === 0 || Se(d, l[u - 1]) > 20);
  r.kind !== "draw" || !o || c.length < 3 || (r.what === "room" ? jf(o, c) : Cf(o, r.what, c));
}, Lf = (r) => {
  const { selection: l, corner: o } = I.get();
  !l || o === null || (et(r.id, (c) => {
    if (l.kind === "room") return ic(c, l.id, (u) => cc(u, Ah(u.points, o)));
    const d = c.zones.find((u) => u.id === l.id);
    return d ? oc(c, d.id, { points: Ah(d.points, o) }) : c;
  }), I.set({ corner: null }));
}, Ac = (r, { kind: l, id: o }) => {
  const { corner: c } = I.get();
  if (!vc(l)) return;
  if (c !== null) return Lf(r);
  const d = jn(l).includes(o) ? jn(l) : [o];
  et(r.id, (u) => {
    switch (l) {
      case "room":
        return { ...u, rooms: u.rooms.filter((f) => f.id !== o) };
      case "door":
        return { ...u, rooms: u.rooms.map((f) => ({ ...f, doors: f.doors.filter((x) => x.id !== o) })) };
      case "furniture":
        return { ...u, furniture: u.furniture.filter((f) => !d.includes(f.id)) };
      case "sensor":
        return { ...u, sensors: u.sensors.filter((f) => f.id !== o) };
      case "zone":
        return { ...u, zones: u.zones.filter((f) => !d.includes(f.id)) };
    }
  }), Jn();
}, qg = (r, { kind: l, id: o }, c) => {
  if (!vc(l)) return !1;
  if (l === "zone" || l === "furniture")
    et(r.id, (d) => Ha(d, l, jn(l), c));
  else if (l === "sensor")
    et(r.id, (d) => {
      const u = d.sensors.find((f) => f.id === o);
      return Xs(d, o, Ne(u, c));
    });
  else if (l === "room")
    et(r.id, (d) => dc(d, o, uc(d, d.rooms.find((u) => u.id === o)), c));
  else return !1;
  return !0;
}, Jg = (r) => `${(r / 1e3).toFixed(2)} m`, nc = ({ points: r, px: l, closed: o }) => /* @__PURE__ */ s.jsx(s.Fragment, { children: r.slice(0, o ? void 0 : -1).map((c, d) => {
  const u = r[(d + 1) % r.length], f = Se(c, u);
  return f / l < 44 ? null : /* @__PURE__ */ s.jsx($i, { at: { x: (c.x + u.x) / 2, y: (c.y + u.y) / 2 - 10 * l }, px: l, size: 11, children: Jg(f) }, d);
}) }), em = ({ points: r, px: l, walls: o, chosen: c }) => /* @__PURE__ */ s.jsxs("g", { className: "handles", children: [
  r.map((d, u) => {
    const f = r[(u + 1) % r.length];
    return /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: `M${d.x} ${d.y}L${f.x} ${f.y}`, className: "edge-hit", strokeWidth: yr * l, "data-hit": "outline", "data-part": "wall", "data-i": u }),
      Se(d, f) / l > 40 && /* @__PURE__ */ s.jsxs("g", { "data-hit": "outline", "data-part": "middle", "data-i": u, className: "handle middle", children: [
        /* @__PURE__ */ s.jsx("circle", { cx: (d.x + f.x) / 2, cy: (d.y + f.y) / 2, r: yr * l, fill: "transparent" }),
        /* @__PURE__ */ s.jsx("circle", { cx: (d.x + f.x) / 2, cy: (d.y + f.y) / 2, r: 3.5 * l, strokeWidth: 1.5 * l })
      ] })
    ] }, u);
  }),
  r.map((d, u) => /* @__PURE__ */ s.jsxs("g", { "data-hit": "outline", "data-part": "corner", "data-i": u, className: `handle ${u === c ? "chosen" : ""}`, children: [
    /* @__PURE__ */ s.jsx("circle", { cx: d.x, cy: d.y, r: yr * l, fill: "transparent" }),
    /* @__PURE__ */ s.jsx("circle", { cx: d.x, cy: d.y, r: 5.5 * l, strokeWidth: 2 * l })
  ] }, u)),
  o && /* @__PURE__ */ s.jsx(nc, { points: r, px: l, closed: !0 })
] }), tm = ({ floor: r, id: l, px: o }) => {
  const c = r.furniture.find((u) => u.id === l);
  if (!c) return null;
  const d = -c.depth / 2 - 26 * o;
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 ${-c.depth / 2}V${d}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ s.jsxs("g", { "data-hit": "furniture", "data-id": l, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: d, r: yr * o, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: d, r: 5.5 * o, strokeWidth: 2 * o })
    ] }),
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, f]) => /* @__PURE__ */ s.jsxs("g", { className: "handle", "data-hit": "furniture", "data-id": l, "data-part": "size", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: u * c.width / 2, cy: f * c.depth / 2, r: yr * o, fill: "transparent", "data-sx": u, "data-sy": f }),
      /* @__PURE__ */ s.jsx("circle", { cx: u * c.width / 2, cy: f * c.depth / 2, r: 5 * o, strokeWidth: 2 * o, "data-sx": u, "data-sy": f })
    ] }, `${u}${f}`))
  ] });
}, nm = ({ floor: r, id: l, px: o }) => {
  const c = r.sensors.find((d) => d.id === l);
  return c ? /* @__PURE__ */ s.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 ${14 * o}V${64 * o}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ s.jsxs("g", { "data-hit": "sensor", "data-id": l, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: 64 * o, r: yr * o, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: 64 * o, r: 5.5 * o, strokeWidth: 2 * o })
    ] })
  ] }) : null;
}, rm = ({ tool: r, draft: l, hover: o, box: c, floor: d, px: u }) => {
  if (c) {
    const f = lf(c.a, c.b);
    return /* @__PURE__ */ s.jsxs("g", { className: "draft quiet", children: [
      /* @__PURE__ */ s.jsx("path", { d: Cn(f), strokeWidth: 2 * u }),
      r.kind === "draw" && /* @__PURE__ */ s.jsx(nc, { points: f, px: u, closed: !0 })
    ] });
  }
  if (r.kind === "draw" && r.shape === "corners") {
    const f = o ? [...l, o] : l;
    return /* @__PURE__ */ s.jsxs("g", { className: "draft quiet", children: [
      f.length > 1 && /* @__PURE__ */ s.jsx("path", { d: Cn(f, !1), strokeWidth: 2 * u }),
      /* @__PURE__ */ s.jsx(nc, { points: f, px: u, closed: !1 }),
      l.map((x, g) => /* @__PURE__ */ s.jsx("circle", { cx: x.x, cy: x.y, r: (g === 0 && l.length > 2 ? 8 : 4) * u, strokeWidth: 2 * u }, g))
    ] });
  }
  if (!o) return null;
  if (r.kind === "door") {
    const f = Zs(d.rooms, o);
    return f && f.distance < ec * u ? /* @__PURE__ */ s.jsx("circle", { cx: f.point.x, cy: f.point.y, r: 9 * u, className: "ghost quiet", strokeWidth: 2 * u }) : null;
  }
  if (r.kind === "sensor") {
    const f = uf(d.rooms, o, ec * u) ?? { ...o, rotation: 0 };
    return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${f.x} ${f.y}) rotate(${f.rotation})`, className: "ghost quiet", children: [
      /* @__PURE__ */ s.jsx("path", { d: "M0 0L5196 3000A6000 6000 0 0 1 -5196 3000Z", strokeWidth: u }),
      /* @__PURE__ */ s.jsx("circle", { r: 7 * u, strokeWidth: 2 * u })
    ] });
  }
  if (r.kind === "furniture") {
    const { width: f, depth: x } = Tf(r.typeId);
    return /* @__PURE__ */ s.jsx("rect", { x: o.x - f / 2, y: o.y - x / 2, width: f, height: x, className: "ghost quiet", strokeWidth: 2 * u });
  }
  return null;
}, sm = ({ x: r, y: l }) => Oe.use((o) => o.cross && !o.busy) ? /* @__PURE__ */ s.jsxs("g", { className: "cross quiet", transform: `translate(${r} ${l})`, children: [
  /* @__PURE__ */ s.jsx("circle", { r: 16 }),
  /* @__PURE__ */ s.jsx("path", { d: "M-26 0H-5M5 0H26M0 -26V-5M0 5V26" })
] }) : null, lm = ({ scale: r, height: l }) => {
  const o = [100, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4].find((c) => c * r >= 50) ?? 2e4;
  return /* @__PURE__ */ s.jsxs("g", { className: "scale-bar quiet", transform: `translate(16 ${l - 16})`, children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 -5V0H${o * r}V-5` }),
    /* @__PURE__ */ s.jsx("text", { x: o * r / 2, y: -6, children: o < 1e3 ? `${o / 10} cm` : `${o / 1e3} m` })
  ] });
}, Rf = (r) => r.map((l) => `${l.x},${l.y}`).join(), im = (r, l, o) => ({
  name: r.name,
  shape: Rf(r.points),
  doors: r.doors.map((c) => `${c.segment}/${c.position}/${c.width}/${c.stairs}`).sort().join(),
  area: r.areaId,
  delay: r.offDelay ?? o.offDelay,
  "sitting still": r.hold ?? o.hold,
  floor: l.id
}), om = (r, l, o) => {
  var c;
  return {
    name: r.name,
    shape: Rf(r.points),
    floor: l.id,
    ...r.type === "regular" ? { area: r.areaId, delay: r.offDelay ?? o.offDelay } : { sensors: ((c = r.sensorIds) == null ? void 0 : c.toSorted().join()) ?? null }
  };
}, am = (r, l, o) => ({
  place: `${r.x},${r.y}`,
  direction: r.rotation,
  floor: l.id,
  settings: JSON.stringify(Wi.map((c) => r.settings[c] ?? o.settings[c] ?? null))
}), Vh = (r) => {
  const l = r.floors.flatMap((o) => [
    // A floor without rooms or zones has no entities.
    ...o.rooms.length > 0 || o.zones.some((c) => c.type === "regular") ? [{ kind: "floor", id: o.id, name: o.name, aspects: { name: o.name } }] : [],
    ...o.rooms.map((c) => ({ kind: "room", id: c.id, name: c.name, aspects: im(c, o, r.delays) })),
    ...o.zones.map((c) => ({ kind: c.type === "regular" ? "zone" : "exclusion", id: c.id, name: c.name, aspects: om(c, o, r.delays) })),
    ...o.sensors.map((c) => ({ kind: "sensor", id: c.id, name: null, aspects: am(c, o, r) }))
  ]);
  return new Map(l.map((o) => [`${o.kind}/${o.id}`, o]));
}, cm = (r, l) => {
  const o = Vh(r), c = Vh(l), d = [];
  for (const [u, { kind: f, id: x, name: g, aspects: y }] of c) {
    const w = o.get(u), k = w ? Object.keys(y).filter((C) => y[C] !== w.aspects[C]) : [];
    (!w || k.length > 0) && d.push({ kind: f, id: x, name: g, what: w ? "change" : "add", how: k });
  }
  for (const [u, { kind: f, id: x, name: g }] of o)
    c.has(u) || d.push({ kind: f, id: x, name: g, what: "remove", how: [] });
  return d;
}, Of = () => {
  const r = ee.use((o) => o.plan), l = ee.use((o) => o.applied);
  return K.useMemo(() => r && l && r !== l ? cm(l, r) : [], [r, l]);
}, um = {
  cursor: "M5 3l14 8-6 1.5L10 19z",
  box: "M4 6h16v12H4z",
  corners: "M4 18V9l7-5 9 4v10zM4 18h16",
  door: "M4 20h16M7 20V4a13 13 0 0 1 13 13",
  sofa: "M4 11v6h16v-6M6 11V7h12v4M4 17v2M20 17v2M8 13h8",
  sensor: "M12 20v-4M8.5 12.5a5 5 0 0 1 7 0M5.5 9.5a9.2 9.2 0 0 1 13 0M3 6.5a13 13 0 0 1 18 0",
  target: "M12 3v4M12 17v4M3 12h4M17 12h4M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z",
  undo: "M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12",
  redo: "M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 12",
  fit: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  history: "M12 7v5l3 2M4 12a8 8 0 1 0 2.5-5.8L4 8.5M4 4v4.5h4.5",
  trail: "M4 18c4 0 3-6 8-6s4-6 8-6",
  menu: "M4 6h16M4 12h16M4 18h16",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  close: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  play: "M7 5l12 7-12 7z",
  pause: "M8 5v14M16 5v14",
  next: "M6 5l9 7-9 7zM18 5v14",
  previous: "M18 5l-9 7 9 7zM6 5v14",
  exclude: "M5 5h14v14H5zM5 19L19 5",
  view: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  back: "M19 12H5M11 6l-6 6 6 6",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6"
}, wn = ({ name: r }) => /* @__PURE__ */ s.jsx("svg", { viewBox: "0 0 24 24", className: "icon", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("path", { d: um[r] }) }), En = ({ icon: r, label: l, onClick: o, active: c, disabled: d }) => /* @__PURE__ */ s.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": l, title: l, "aria-pressed": c, disabled: d, onClick: o, children: /* @__PURE__ */ s.jsx(wn, { name: r }) }), ts = () => {
  const r = K.useRef(null);
  return K.useEffect(() => {
    r.current.parentElement.scrollTop = 0;
  }, []), /* @__PURE__ */ s.jsxs("button", { ref: r, type: "button", className: "back", onClick: Jn, children: [
    /* @__PURE__ */ s.jsx(wn, { name: "back" }),
    "Back"
  ] });
}, bc = ({ label: r, value: l, onSave: o, autoFocus: c }) => {
  const [d, u] = K.useState(l), f = K.useRef(!1);
  K.useEffect(() => u(l), [l]);
  const x = () => {
    const g = d.trim().slice(0, 100), y = !f.current;
    f.current = !1, y && g && g !== l ? o(g) : u(l);
  };
  return /* @__PURE__ */ s.jsxs("label", { className: "field", children: [
    /* @__PURE__ */ s.jsx("span", { children: r }),
    /* @__PURE__ */ s.jsx(
      "input",
      {
        value: d,
        maxLength: 100,
        autoFocus: c,
        onFocus: (g) => c && g.target.select(),
        onChange: (g) => u(g.target.value),
        onBlur: x,
        onKeyDown: (g) => {
          const y = (g.metaKey || g.ctrlKey) && g.key === "z";
          (g.key === "Enter" || y && d === l) && g.currentTarget.blur(), g.key === "Escape" && (f.current = !0, g.currentTarget.blur());
        }
      }
    )
  ] });
}, Yt = ({ label: r, value: l, unit: o, onSave: c, min: d = -1 / 0, max: u = 1 / 0, step: f = 1, decimals: x = 0, disabled: g }) => {
  const y = String(Number(l.toFixed(x))), [w, k] = K.useState(y), [C, N] = K.useState(!1);
  K.useEffect(() => {
    k(y), N(!1);
  }, [y]);
  const A = K.useRef(!1), D = async (Y) => {
    if (!A.current) {
      A.current = !0;
      try {
        await c(Y);
      } catch {
        k(y);
      } finally {
        A.current = !1;
      }
    }
  }, W = () => {
    const Y = Number(w.replace(",", "."));
    if (w.trim() === y) return N(!1);
    if (w.trim() === "" || !Number.isFinite(Y) || Y < d || Y > u) return N(!0);
    N(!1), D(Y);
  }, M = `Enter a number${d > -1 / 0 ? ` from ${d}` : ""}${u < 1 / 0 ? ` up to ${u}` : ""}`;
  return /* @__PURE__ */ s.jsxs("label", { className: "field number", children: [
    /* @__PURE__ */ s.jsx("span", { children: r }),
    /* @__PURE__ */ s.jsxs("span", { className: "with-unit", children: [
      /* @__PURE__ */ s.jsx(
        "input",
        {
          inputMode: "decimal",
          value: w,
          disabled: g,
          "aria-invalid": C,
          title: C ? M : void 0,
          onChange: (Y) => k(Y.target.value),
          onBlur: W,
          onKeyDown: (Y) => {
            if (Y.key === "Enter" && W(), Y.key === "Escape" && (k(y), N(!1)), Y.key === "ArrowUp" || Y.key === "ArrowDown") {
              Y.preventDefault();
              const me = Math.min(u, Math.max(d, l + (Y.key === "ArrowUp" ? f : -f)));
              me !== l && D(me);
            }
          }
        }
      ),
      /* @__PURE__ */ s.jsx("small", { children: o })
    ] }),
    C && /* @__PURE__ */ s.jsx("em", { className: "problem", children: M })
  ] });
}, ns = ({ label: r, value: l, options: o, onChange: c, disabled: d }) => /* @__PURE__ */ s.jsxs("label", { className: "field", children: [
  /* @__PURE__ */ s.jsx("span", { children: r }),
  /* @__PURE__ */ s.jsx("select", { value: l, disabled: d, onChange: (u) => c(u.target.value), children: o.map((u) => /* @__PURE__ */ s.jsx("option", { value: u.value, disabled: u.disabled, children: u.label }, u.value)) })
] }), zt = ({ label: r, hint: l, checked: o, onChange: c, disabled: d }) => /* @__PURE__ */ s.jsxs("label", { className: "toggle", children: [
  /* @__PURE__ */ s.jsx("input", { type: "checkbox", role: "switch", checked: o, disabled: d, onChange: (u) => c(u.target.checked) }),
  /* @__PURE__ */ s.jsxs("span", { children: [
    r,
    l && /* @__PURE__ */ s.jsx("small", { children: l })
  ] })
] }), Dt = ({ title: r, children: l, action: o }) => /* @__PURE__ */ s.jsxs("section", { children: [
  /* @__PURE__ */ s.jsxs("header", { children: [
    /* @__PURE__ */ s.jsx("h3", { children: r }),
    o
  ] }),
  l
] }), zi = ({ title: r, onClose: l, children: o, footer: c, wide: d }) => {
  const u = K.useRef(null), f = K.useId();
  return K.useEffect(() => {
    const x = u.current;
    x.open || x.showModal();
    const g = () => x.showModal();
    return x.addEventListener("close", g), () => {
      x.removeEventListener("close", g), x.close();
    };
  }, []), /* @__PURE__ */ s.jsx(
    "dialog",
    {
      ref: u,
      className: d ? "wide" : "",
      "aria-labelledby": f,
      onCancel: (x) => {
        x.preventDefault(), l();
      },
      onPointerDown: (x) => x.target === u.current && l(),
      children: /* @__PURE__ */ s.jsxs("div", { className: "dialog-body", children: [
        /* @__PURE__ */ s.jsxs("header", { children: [
          /* @__PURE__ */ s.jsx("h2", { id: f, children: r }),
          /* @__PURE__ */ s.jsx(En, { icon: "close", label: "Close", onClick: l })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "dialog-content", children: o }),
        c && /* @__PURE__ */ s.jsx("footer", { children: c })
      ] })
    }
  );
}, Yh = ({ icon: r, label: l, children: o }) => {
  const [c, d] = K.useState(!1), u = K.useRef(null);
  return K.useEffect(() => {
    if (!c) return;
    const f = (g) => {
      var y;
      (y = u.current) != null && y.contains(g.target) || d(!1);
    }, x = (g) => g.key === "Escape" && d(!1);
    return window.addEventListener("pointerdown", f, !0), window.addEventListener("keydown", x), () => {
      window.removeEventListener("pointerdown", f, !0), window.removeEventListener("keydown", x);
    };
  }, [c]), /* @__PURE__ */ s.jsxs("div", { className: "menu", ref: u, children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": l, title: l, "aria-expanded": c, onClick: () => d(!c), children: /* @__PURE__ */ s.jsx(wn, { name: r }) }),
    c && /* @__PURE__ */ s.jsx("div", { className: "menu-items", children: o(() => d(!1)) })
  ] });
}, Gs = (r) => Wi.includes(r.key), rc = (r, l) => ({ ...r.settings, ...l.settings }), If = (r, l) => {
  const { [l]: o, ...c } = r;
  return c;
}, rl = (r, l) => !l || xf(l) || l.state === "unknown" ? null : r.control === "number" ? Number(l.state) : r.control === "select" ? l.state : l.state === "on", Kr = (r, l = "") => typeof r == "boolean" ? r ? "On" : "Off" : typeof r == "number" ? `${r} ${l}`.trim() : r.trim(), Uf = (r, l, o) => {
  var u;
  const c = rl(r, l);
  if (c === null || c === o) return null;
  if (r.control === "select") return (u = l.options) != null && u.includes(String(o)) ? o : null;
  if (typeof o != "number" || typeof c != "number") return o;
  const d = Math.max(l.min ?? o, Math.min(l.max ?? o, o));
  return Math.abs(d - c) > (l.step ?? 1) / 2 ? d : null;
}, Hf = (r, l, o, c) => {
  const d = rc(r, l);
  return o.settings.filter(Gs).flatMap((u) => {
    const f = c[o.entities[u.key]], x = d[u.key];
    if (x === void 0) return [];
    const g = rl(u, f), y = g === null ? x : Uf(u, f, x);
    return y === null ? [] : [{ key: u.key, label: u.label, from: g, to: y, unit: f == null ? void 0 : f.unit }];
  });
}, Zn = () => I.set({ dialog: null }), dm = { add: "New", change: "Change", remove: "Remove" }, hm = { floor: "Floor", room: "Room", zone: "Zone", exclusion: "Exclusion", sensor: "Sensor" }, fm = ({ id: r }) => {
  const l = ue.use((d) => d.entities), [o, c] = K.useState([]);
  return K.useEffect(() => {
    let d = !0;
    const u = ["occupancy", "people"].flatMap((f) => l[`${r}-${f}`] ?? []);
    return Promise.all(u.map((f) => vt.usedBy(f))).then(
      (f) => d && c([...new Set(f.flat())]),
      () => {
      }
    ), () => {
      d = !1;
    };
  }, [r, l]), o.length === 0 ? null : /* @__PURE__ */ s.jsxs("em", { className: "problem", children: [
    "Still used by ",
    o.map(ux).join(", "),
    "."
  ] });
}, pm = ({ change: r }) => {
  var x;
  const l = ue.use((g) => {
    var y, w;
    return r.kind === "sensor" ? (w = (y = g.sensors) == null ? void 0 : y.find((k) => k.id === r.id)) == null ? void 0 : w.name : void 0;
  }), o = ee.use((g) => g.plan), c = ue.use((g) => g), d = r.kind === "sensor" && r.what !== "remove" && o.floors.flatMap((g) => g.sensors).find((g) => g.id === r.id), u = (x = c.sensors) == null ? void 0 : x.find((g) => g.id === r.id), f = r.kind === "floor" || r.kind === "room" || r.kind === "zone";
  return /* @__PURE__ */ s.jsxs("li", { children: [
    /* @__PURE__ */ s.jsx("strong", { children: dm[r.what] }),
    /* @__PURE__ */ s.jsxs("span", { children: [
      hm[r.kind],
      " ",
      r.name ?? l ?? "that is not in Home Assistant",
      r.how.length > 0 && /* @__PURE__ */ s.jsx("small", { children: r.how.join(", ") }),
      d && u && Hf(o, d, u, c.states).map((g) => /* @__PURE__ */ s.jsxs("small", { children: [
        g.label,
        ": ",
        g.from === null ? "" : `${Kr(g.from, g.unit)} → `,
        Kr(g.to, g.unit),
        g.from === null && ", once it is back online"
      ] }, g.key)),
      r.what === "remove" && f && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("small", { children: "Its entities disappear from Home Assistant." }),
        /* @__PURE__ */ s.jsx(fm, { id: r.id })
      ] })
    ] })
  ] });
}, xm = () => {
  const [r, l] = K.useState(!1), [o, c] = K.useState(null), d = Of(), u = ee.use((g) => {
    var y;
    return (y = g.applied) == null ? void 0 : y.floors.some((w) => w.rooms.length + w.zones.length + w.sensors.length > 0);
  }) ?? !1, f = () => {
    Bx(), Jn(), Zn(), nt("Back to the last Apply. Undo in Layout brings your changes back.");
  }, x = async () => {
    l(!0), c(null);
    try {
      await _x(), Zn(), nt("Applied. Home Assistant uses this plan now.");
    } catch (g) {
      c(g.message);
    }
    l(!1);
  };
  return /* @__PURE__ */ s.jsxs(
    zi,
    {
      title: "Apply to Home Assistant",
      onClose: () => !r && Zn(),
      footer: /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        u && /* @__PURE__ */ s.jsx("button", { type: "button", className: "danger first", onClick: f, disabled: r || d.length === 0, children: "Discard changes" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Zn, disabled: r, children: "Not now" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: x, disabled: r || d.length === 0, children: r ? "Applying…" : "Apply" })
      ] }),
      children: [
        d.length === 0 && /* @__PURE__ */ s.jsx("p", { children: "Home Assistant already uses this plan." }),
        o && /* @__PURE__ */ s.jsx("p", { className: "problem", children: o }),
        /* @__PURE__ */ s.jsx("ul", { className: "changes", children: d.map((g) => /* @__PURE__ */ s.jsx(pm, { change: g }, `${g.kind}/${g.id}`)) }),
        u && d.length > 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Discard changes goes back to the last Apply, also for furniture." })
      ]
    }
  );
}, gm = () => {
  const [r, l] = K.useState(""), o = K.useMemo(() => Cc.filter((c) => c.label.toLowerCase().includes(r.trim().toLowerCase())), [r]);
  return /* @__PURE__ */ s.jsxs(zi, { title: "Add furniture", onClose: Zn, wide: !0, children: [
    /* @__PURE__ */ s.jsx("input", { type: "search", "aria-label": "Search furniture", placeholder: "Search", value: r, onChange: (c) => l(c.target.value) }),
    ig.map((c) => {
      const d = o.filter((u) => u.category === c.id);
      return d.length === 0 ? null : /* @__PURE__ */ s.jsxs("section", { children: [
        /* @__PURE__ */ s.jsx("h3", { children: c.label }),
        /* @__PURE__ */ s.jsx("div", { className: "catalog", children: d.map((u) => /* @__PURE__ */ s.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              Zn(), kr({ kind: "furniture", typeId: u.id });
            },
            children: [
              /* @__PURE__ */ s.jsx("svg", { viewBox: "-4 -4 108 108", "aria-hidden": "true", children: Bf(u.id) }),
              u.label
            ]
          },
          u.id
        )) })
      ] }, c.id);
    }),
    o.length === 0 && /* @__PURE__ */ s.jsx("p", { children: "Nothing found. Pick something with about the same shape and change its size." })
  ] });
}, mm = () => {
  const r = ee.use((o) => o.plan);
  if (!r) return null;
  const l = (o, c) => un((d) => {
    const u = [...d.floors], [f] = u.splice(o, 1);
    return u.splice(o + c, 0, f), { ...d, floors: u };
  });
  return /* @__PURE__ */ s.jsx(
    zi,
    {
      title: "Floors",
      onClose: Zn,
      footer: /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          className: "primary",
          onClick: () => {
            const o = qr();
            Lx(o, `Floor ${r.floors.length + 1}`), kc(o);
          },
          children: "Add a floor"
        }
      ),
      children: r.floors.map((o, c) => /* @__PURE__ */ s.jsxs("div", { className: "floor-row", children: [
        /* @__PURE__ */ s.jsx(bc, { label: `${o.rooms.length} rooms, ${o.sensors.length} sensors`, value: o.name, onSave: (d) => et(o.id, (u) => ({ ...u, name: d })) }),
        /* @__PURE__ */ s.jsx(En, { icon: "up", label: `Move ${o.name} up`, disabled: c === 0, onClick: () => l(c, -1) }),
        /* @__PURE__ */ s.jsx(En, { icon: "down", label: `Move ${o.name} down`, disabled: c === r.floors.length - 1, onClick: () => l(c, 1) }),
        /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            className: "danger",
            disabled: r.floors.length === 1,
            onClick: () => {
              un((d) => ({ ...d, floors: d.floors.filter((u) => u.id !== o.id) })), bn("layout"), nt(`Removed ${o.name}. Undo brings it back.`);
            },
            children: "Remove"
          }
        )
      ] }, o.id))
    }
  );
}, Qh = () => {
  var r;
  return new Set((r = ee.get().plan) == null ? void 0 : r.floors.flatMap((l) => l.sensors.map((o) => o.id)));
}, Xh = (r) => {
  const { sensors: l, states: o } = ue.get(), c = l == null ? void 0 : l.find((u) => u.id === r.id), d = (c ? Hf(ee.get().plan, r, c, o) : []).filter((u) => u.from !== null);
  return d.length > 0 ? { ...r, settings: Object.fromEntries(d.map((u) => [u.key, u.from])) } : r;
}, ym = (r, { offDelay: l }) => {
  const o = (c) => c.offDelay === l ? { ...c, offDelay: null } : c;
  return { ...r, rooms: r.rooms.map(o), zones: r.zones.map(o) };
}, vm = ({ floor: r }) => {
  const [l, o] = K.useState(null), [c, d] = K.useState(null), [u, f] = K.useState(/* @__PURE__ */ new Set()), [x] = K.useState(Qh);
  K.useEffect(() => {
    vt.importable().then(
      (D) => {
        o(D), f(new Set(D.filter((W) => !W.floor.sensors.some((M) => x.has(M.id))).map((W) => W.floor.id)));
      },
      (D) => d(D.message)
    );
  }, []);
  const [g, y] = K.useState(!1), w = ee.use((D) => Object.keys(D.plan.settings).length > 0), k = (l == null ? void 0 : l.filter((D) => u.has(D.floor.id))) ?? [], C = k.some((D) => D.floor.sensors.some((W) => !x.has(W.id) && Xh(W) !== W)), N = () => {
    const { delays: D } = ee.get().plan, W = k.map((M) => ({ ...ym(M.floor, D), sensors: g ? M.floor.sensors : M.floor.sensors.map(Xh) }));
    et(r.id, (M) => Sx(M, W, Qh())), bn("layout"), I.set({ dialog: null, fit: I.get().fit + 1 }), nt(k.length > 1 ? "Imported. Click a room, then drag it into place: walls and doors line up by themselves." : "Imported.");
  }, A = (D) => {
    const [W] = D.floor.sensors;
    if (D.problem === "ceiling") return "Without its sensor: Presence Pro cannot use sensors on the ceiling";
    if (!W) return "Without a sensor";
    if (x.has(W.id)) return "Its sensor is already on the plan, so only the room is copied";
    const M = k.find((me) => {
      var le;
      return ((le = me.floor.sensors[0]) == null ? void 0 : le.id) === W.id;
    });
    if (M && M !== D) return `Its sensor goes to ${M.floor.name}, so only the room is copied`;
    if (D.problem === "offline") return `Its sensor is offline, so its zones cannot be copied now${w ? ", and it gets your settings for all sensors when it is back" : ""}`;
    const Y = D.floor.zones.length;
    return `With its sensor and ${Y} zone${Y === 1 ? "" : "s"}`;
  };
  return /* @__PURE__ */ s.jsxs(
    zi,
    {
      title: "Import from Zone Configurator",
      onClose: Zn,
      footer: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "primary", disabled: k.length === 0, onClick: N, children: [
        "Import ",
        k.length,
        " room",
        k.length === 1 ? "" : "s"
      ] }),
      children: [
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Copies rooms, doors, furniture, sensors and zones from the Everything Presence Zone Configurator to ",
          r.name,
          ". Nothing changes there."
        ] }),
        c && /* @__PURE__ */ s.jsx("p", { className: "problem", children: c }),
        !c && l === null && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Looking…" }),
        (l == null ? void 0 : l.length) === 0 && /* @__PURE__ */ s.jsx("p", { children: "No rooms found." }),
        l == null ? void 0 : l.map((D) => /* @__PURE__ */ s.jsx(
          zt,
          {
            label: D.floor.name,
            hint: A(D),
            checked: u.has(D.floor.id),
            onChange: (W) => f((M) => new Set(W ? [...M, D.floor.id] : [...M].filter((Y) => Y !== D.floor.id)))
          },
          D.floor.id
        )),
        C && /* @__PURE__ */ s.jsx(zt, { label: "Use your settings for all sensors", hint: "Otherwise these sensors keep the ones they have, as their own.", checked: g, onChange: y }),
        l && l.length > 1 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "The rooms are put side by side. Drag them to where they really are before you press Apply, because Presence Pro follows people from room to room." })
      ]
    }
  );
}, Vf = 3, Yf = (r = null) => {
  bn("sensors"), kr({ kind: "calibrate", sensorId: r });
}, Qf = (r) => r ? Ft("sensor", r) : nl();
let Kh = !1;
I.subscribe(() => {
  const r = I.get().tool.kind === "calibrate";
  Kh && !r && Oe.set(Sf), Kh = r;
});
const wm = async (r, l, o, c) => {
  const d = Di(r, o);
  if (!d.some((f) => Wf(r, f, l, Fi)))
    return nt(`${o ? "The sensor" : "No sensor"} can${o ? "not" : ""} see you well there: it is too close, too far, behind a wall or at the edge of the view. Choose another place.`, !0);
  const u = await Bg(r, l, d);
  u === "ok" && Oe.set({ picked: null }), u === "moved" && nt("You moved, or someone else did. Stand still and try again.", !0), u === "edge" && (c && Oe.set({ picked: null, skipped: [...Oe.get().skipped, c.id] }), nt("You are at the edge of the view there, where radar can be half a metre off, so that place does not count.", !0)), u === "nobody" && nt(`${o ? "This sensor did not see" : "No sensor that can see this place saw"} exactly one person. Are you alone, and is this the right place? Otherwise choose another.`, !0);
}, Xf = (r, l) => {
  const o = Oe.use((c) => c.spots);
  return K.useMemo(
    () => new Map(
      Pi(r, l).flatMap((c) => {
        const d = Sg(r, c, o);
        return d ? [[c.id, d]] : [];
      })
    ),
    [r, l, o]
  );
}, km = (r, l, o) => {
  const c = new Map([...l].filter(([, x]) => x.sure)), d = [...c].filter(([, x]) => !x.kept);
  d.length > 0 && et(r.id, (x) => d.reduce((g, [y, { x: w, y: k, rotation: C }]) => Xs(g, y, { x: w, y: k, rotation: C }), x)), Qf(o);
  const u = c.size - d.length, f = u > 0 ? `${u} ${u === 1 ? "hangs" : "hang"} the way you drew ${u === 1 ? "it" : "them"}.` : "";
  nt(d.length > 0 ? `Corrected ${d.length} sensor${d.length === 1 ? "" : "s"}. ${f} Walk around to check, then press Apply.` : `Nothing to change: ${f}`);
}, jm = (r) => {
  const [l, o, c] = r.points, d = Qt(r.points), u = r.points.length === 4 ? [Se(l, o), Se(o, c)] : [d.maxX - d.minX, d.maxY - d.minY];
  return `${r.name} ${u.map((f) => (f / 1e3).toFixed(2)).join(" × ")} m`;
}, Cm = ({ floor: r, sensorId: l }) => {
  const { spots: o, busy: c, cross: d, checked: u, skipped: f } = Oe.use((le) => le), { next: x, sensors: g } = _f(r, l), y = Xf(r, l), w = Pi(r, l), k = ue.use((le) => le.sensors), C = w.length === 0;
  K.useEffect(() => {
    C && nl();
  }, [C]);
  const N = /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Qf(l), children: "Cancel" });
  if (!u) {
    const le = l && !C ? af(r, w[0]) : null;
    return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint calibrating", role: "status", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        "Are the rooms the right size? ",
        (le ? [le] : r.rooms).map(jm).join(", "),
        ". Everything is measured from the walls you drew."
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => Oe.set({ checked: !0 }), children: "Yes, start" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => le ? (bn("layout"), Ft("room", le.id)) : bn("layout"), children: "Change the size" }),
      N
    ] });
  }
  const A = (le) => {
    var H;
    return ((H = k == null ? void 0 : k.find((ae) => ae.id === le.id)) == null ? void 0 : H.name) ?? "an unknown sensor";
  }, D = g.filter((le) => o.filter((H) => H.seen[le.id]).length < Vf).map(A), W = w.filter((le) => !g.includes(le)).map(A), M = g.length === 0 ? "Waiting for the sensor to come back online." : c ? "Stay still, with the phone against your chest…" : d ? "Move and zoom the map until the cross is exactly where you stand." : x ? `${x.name}.` : D.length === 0 ? "That is enough." : `No other place in the drawing helps. Still ${o.length > 0 ? "few spots" : "no spots"} for ${D.join(", ")}: stand anywhere in view and choose Another place.`, Y = [...y.values()].map(bf).find(Boolean), me = g.length > 0 && (d || x !== null);
  return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint calibrating", role: "status", children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      M,
      W.length > 0 && g.length > 0 && ` Without ${W.join(", ")}, which does not answer now.`
    ] }),
    Y && !c && /* @__PURE__ */ s.jsx("span", { className: "problem", children: Y }),
    me && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: c !== null, onClick: () => void wm(r, d ? Xg() : x.at, l, d ? null : x), children: "I'm here" }),
    me && !d && x && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c !== null, onClick: () => Oe.set({ picked: null, skipped: [...f, x.id] }), children: "Skip" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c !== null, onClick: () => Oe.set({ cross: !d, picked: null }), children: d ? "Suggest a place" : "Another place" }),
    o.length > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: me ? "" : "primary", disabled: c !== null || ![...y.values()].some((le) => le.sure), onClick: () => km(r, y, l), children: [
      "Use ",
      o.length,
      " spot",
      o.length === 1 ? "" : "s"
    ] }),
    N
  ] });
}, Em = ({ floor: r, sensorId: l }) => {
  const o = Oe.use((x) => x.spots), c = Oe.use((x) => x.busy !== null), d = ue.use((x) => x.sensors), u = ue.use((x) => r.sensors.filter((g) => {
    var y;
    return !tr(x, (y = x.sensors) == null ? void 0 : y.find((w) => w.id === g.id));
  }).map((g) => g.id).join()), f = Xf(r, l);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: l ? "Calibrate position" : "Calibrate all positions" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "Finds out how ",
      l ? "this sensor really hangs" : "the sensors really hang",
      ". Take your phone with you and go to the places it names. Press the button when you are there, and stay still for 5 seconds, with the phone against your chest. Nobody else should walk around."
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Would you rather stand somewhere else? Tap another dashed circle, or skip the place. Three or four places per sensor are enough. Radar sees one point of your whole body, so 10 or 20 cm does not matter: a sensor only moves when it is clearly drawn wrong." }),
    /* @__PURE__ */ s.jsx(Dt, { title: l ? "Sensor" : "Sensors on this floor", children: Pi(r, l).map((x) => {
      var C;
      const g = f.get(x.id), y = g && Math.hypot(g.x - x.x, g.y - x.y) / 10, w = g && Math.abs((g.rotation - x.rotation + 540) % 360 - 180), k = g && bf(g);
      return /* @__PURE__ */ s.jsxs("div", { className: "entity", children: [
        /* @__PURE__ */ s.jsx("span", { className: `dot ${g && g.spots >= Vf ? "on" : ""}` }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          ((C = d == null ? void 0 : d.find((N) => N.id === x.id)) == null ? void 0 : C.name) ?? "Unknown sensor",
          /* @__PURE__ */ s.jsx("small", { children: u.split(",").includes(x.id) ? g ? g.sure ? `${g.spots} spot${g.spots === 1 ? "" : "s"}: ${g.kept ? "hangs the way you drew it" : `turns ${w.toFixed(0)}°, moves ${y.toFixed(0)} cm`}${g.spots > 1 && !k ? `. They fit within ${Math.max(5, Math.round(g.error / 50) * 5)} cm` : ""}` : "One spot does not fit how it is drawn. Add another to be sure." : "No spots yet" : "Offline" }),
          k && /* @__PURE__ */ s.jsx("small", { className: "problem", children: k })
        ] })
      ] }, x.id);
    }) }),
    o.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "row", children: /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c, onClick: Sc, children: "Remove the last spot" }) })
  ] });
}, Ra = (r, l = !1) => new Date(r).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: l ? "2-digit" : void 0 }), Sm = Array.from({ length: 7 }, (r, l) => l / 6), Am = ({ floor: r }) => {
  const { open: l, loading: o, error: c, hours: d, start: u, end: f, occupancy: x, at: g, playing: y, speed: w } = Re.use((H) => H), k = ue.use((H) => H.entities), C = K.useRef(null), N = K.useMemo(() => {
    const H = r.zones.filter((de) => de.type === "regular").map((de) => {
      var _e;
      return { zone: de, room: (_e = qs(r, de)) == null ? void 0 : _e.id };
    });
    return [
      ...r.rooms.flatMap((de) => [{ item: de, isZone: !1 }, ...H.filter((_e) => _e.room === de.id).map(({ zone: _e }) => ({ item: _e, isZone: !0 }))]),
      ...H.filter((de) => !de.room).map(({ zone: de }) => ({ item: de, isZone: !0 }))
    ].map(({ item: de, isZone: _e }) => ({
      key: de.id,
      label: de.name,
      zone: _e,
      spans: yf(x[k[`${de.id}-occupancy`]], f)
    }));
  }, [r, k, x, f]);
  if (!l) return null;
  const A = f - u, D = (H) => `${(H - u) / A * 100}%`, W = (H) => {
    const ae = H.currentTarget.getBoundingClientRect();
    return { time: u + (H.clientX - ae.left) / ae.width * A, perPixel: A / ae.width };
  }, M = (H) => {
    var Wt;
    const { time: ae, perPixel: de } = W(H);
    C.current = H.clientX;
    const _e = [...H.currentTarget.querySelectorAll(".history-row")].findIndex((Me) => Me.contains(H.target)), xe = ([Me, Ie]) => Math.max(Me - ae, ae - Ie, 0), [Xe] = [...((Wt = N[_e]) == null ? void 0 : Wt.spans) ?? []].sort((Me, Ie) => xe(Me) - xe(Ie));
    if (Xe && xe(Xe) <= 8 * de) return Qr(Math.min(Math.max(ae, Xe[0] + 200), Math.max(Xe[0] + 200, Xe[1] - 200)));
    Qr(ae);
  }, Y = (H) => {
    H.buttons === 0 && (C.current = null), !(C.current === null || Math.abs(H.clientX - C.current) < 4) && (C.current = -1 / 0, Qr(W(H).time));
  }, me = (H) => {
    const ae = $a(H);
    ae !== null && Qr(ae);
  }, le = (H) => {
    const ae = { ArrowLeft: -1e3, ArrowRight: 1e3, PageDown: -6e4, PageUp: 6e4 };
    H.key in ae && (H.preventDefault(), H.stopPropagation(), Qr((g ?? f) + ae[H.key]));
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "history", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "history-controls", children: [
      /* @__PURE__ */ s.jsx(En, { icon: "previous", label: "Previous detection", onClick: () => me(-1), disabled: $a(-1) === null }),
      /* @__PURE__ */ s.jsx(En, { icon: y ? "pause" : "play", label: y ? "Pause" : "Play", onClick: () => Re.set({ playing: !y }), disabled: g === null }),
      /* @__PURE__ */ s.jsx(En, { icon: "next", label: "Next detection", onClick: () => me(1), disabled: $a(1) === null }),
      /* @__PURE__ */ s.jsx("select", { "aria-label": "Playback speed", value: w, onChange: (H) => Re.set({ speed: Number(H.target.value) }), children: [1, 5, 20].map((H) => /* @__PURE__ */ s.jsxs("option", { value: H, children: [
        H,
        "×"
      ] }, H)) }),
      /* @__PURE__ */ s.jsx("strong", { className: "time", children: g === null ? "Click a detection" : `${new Date(g).toLocaleDateString(void 0, { weekday: "short" })} ${Ra(g, !0)}` }),
      /* @__PURE__ */ s.jsx("span", { className: "hint", role: "status", children: c ?? (o ? "Loading…" : "") }),
      /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
      /* @__PURE__ */ s.jsxs("select", { "aria-label": "Period", value: d, onChange: (H) => void Za(r, Number(H.target.value)), children: [
        /* @__PURE__ */ s.jsx("option", { value: 24, children: "Last 24 hours" }),
        /* @__PURE__ */ s.jsx("option", { value: 6, children: "Last 6 hours" }),
        /* @__PURE__ */ s.jsx("option", { value: 1, children: "Last hour" })
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Za(r, d), children: "Refresh" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Mi, children: "Back to live" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "history-rows", children: [
      /* @__PURE__ */ s.jsx("div", { className: "history-labels", children: N.map((H) => /* @__PURE__ */ s.jsx("span", { className: H.zone ? "" : "strong", children: H.label }, H.key)) }),
      /* @__PURE__ */ s.jsxs(
        "div",
        {
          className: "history-track",
          onPointerDown: M,
          onPointerMove: Y,
          onKeyDown: le,
          tabIndex: 0,
          role: "slider",
          "aria-label": "Time",
          "aria-valuemin": u,
          "aria-valuemax": f,
          "aria-valuenow": g ?? f,
          "aria-valuetext": g === null ? "Live" : Ra(g, !0),
          children: [
            N.map((H) => /* @__PURE__ */ s.jsx("div", { className: "history-row", children: H.spans.map(([ae, de]) => /* @__PURE__ */ s.jsx("i", { style: { left: D(Math.max(ae, u)), width: `${(de - Math.max(ae, u)) / A * 100}%`, background: "var(--accent)", opacity: H.zone ? 0.6 : 1 } }, ae)) }, H.key)),
            g !== null && /* @__PURE__ */ s.jsx("b", { className: "history-cursor", style: { left: D(g) } })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "history-axis", "aria-hidden": "true", children: [
      /* @__PURE__ */ s.jsx("span", {}),
      /* @__PURE__ */ s.jsx("div", { children: Sm.map((H) => /* @__PURE__ */ s.jsx("span", { style: { left: `${H * 100}%` }, children: Ra(u + H * A) }, H)) })
    ] })
  ] });
}, Gh = Zr({ areas: [] }), Oa = "", Kf = "Someone who is seen walking away does not have to wait for this.", Gf = "Sensors lose people who sit or lie still. They still count until they are seen leaving, for this long at most. Not near a door that no sensor watches, because they could have left there. 0 turns it off.", Zf = ({ item: r, onChange: l }) => {
  const o = Gh.use((u) => u.areas), c = ee.use((u) => u.plan.delays);
  K.useEffect(() => {
    vt.areas().then((u) => Gh.set({ areas: [...u].sort((f, x) => f.name.localeCompare(x.name)) }), () => {
    });
  }, []);
  const d = r.areaId !== null && o.length > 0 && !o.some((u) => u.area_id === r.areaId);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(
      ns,
      {
        label: "Area in Home Assistant",
        value: r.areaId ?? Oa,
        options: [
          { value: Oa, label: "Not set here" },
          ...o.map((u) => ({ value: u.area_id, label: u.name })),
          ...d || o.length === 0 ? r.areaId ? [{ value: r.areaId, label: d ? "Removed area" : r.areaId }] : [] : []
        ],
        onChange: (u) => l({ areaId: u === Oa ? null : u })
      }
    ),
    /* @__PURE__ */ s.jsx(
      zt,
      {
        label: "Own delay after losing someone",
        hint: `All rooms and zones: ${c.offDelay} s`,
        checked: r.offDelay !== null,
        onChange: (u) => l({ offDelay: u ? c.offDelay : null })
      }
    ),
    r.offDelay !== null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Yt, { label: "Stays occupied after losing someone", value: r.offDelay, unit: "s", min: 0, max: wi, onSave: (u) => l({ offDelay: u }) }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: Kf })
    ] }),
    r.hold !== void 0 && /* @__PURE__ */ s.jsx(
      zt,
      {
        label: "Own time for someone who sits still",
        hint: `All rooms: ${c.hold} min`,
        checked: r.hold !== null,
        onChange: (u) => l({ hold: u ? c.hold : null })
      }
    ),
    r.hold != null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Yt, { label: "Stays occupied for someone who sits still", value: r.hold, unit: "min", min: 0, max: ki, onSave: (u) => l({ hold: u }) }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: Gf })
    ] })
  ] });
}, qf = ({ id: r }) => {
  const l = ue.use((d) => d.entities[`${r}-occupancy`]), o = ue.use((d) => d.entities[`${r}-people`]), c = es(r);
  return l ? /* @__PURE__ */ s.jsxs("div", { className: "entity", children: [
    /* @__PURE__ */ s.jsx("span", { className: `dot ${c ? "on" : ""}` }),
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("code", { children: l }),
      o && /* @__PURE__ */ s.jsx("code", { children: o })
    ] })
  ] }) : /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Appears in Home Assistant after you apply the plan." });
}, Ti = ({ floor: r, selection: l, label: o }) => /* @__PURE__ */ s.jsx(
  "button",
  {
    type: "button",
    className: "danger",
    onClick: () => {
      I.set({ corner: null }), Ac(r, l);
    },
    children: o
  }
), Jf = ({ floor: r, count: l }) => I.use((c) => c.corner) === null ? null : /* @__PURE__ */ s.jsx("button", { type: "button", disabled: l <= 3, title: l <= 3 ? "At least 3 corners are needed" : void 0, onClick: () => Lf(r), children: "Remove this corner" }), bm = ({ floor: r, room: l }) => {
  const o = (c) => et(r.id, (d) => ic(d, l.id, c));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ts, {}),
    /* @__PURE__ */ s.jsx(bc, { label: "Room name", value: l.name, onSave: (c) => o((d) => ({ ...d, name: c })) }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      (Math.abs(Sn(l.points)) / 1e6).toFixed(1),
      " m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it."
    ] }),
    /* @__PURE__ */ s.jsx(qf, { id: l.id }),
    /* @__PURE__ */ s.jsx(Zf, { item: l, onChange: (c) => o((d) => ({ ...d, ...c })) }),
    /* @__PURE__ */ s.jsx(ns, { label: "Floor", value: l.material, options: Pf.map((c) => ({ value: c.id, label: c.label })), onChange: (c) => o((d) => ({ ...d, material: c })) }),
    /* @__PURE__ */ s.jsx(Dt, { title: "Wall lengths", children: /* @__PURE__ */ s.jsx("div", { className: "grid-2", children: l.points.map((c, d) => /* @__PURE__ */ s.jsx(
      Yt,
      {
        label: `Wall ${d + 1}`,
        value: Se(c, l.points[(d + 1) % l.points.length]) / 10,
        unit: "cm",
        min: 10,
        max: 1e4,
        onSave: (u) => o((f) => cc(f, Ex(f.points, d, u * 10)))
      },
      `${l.id}${d}`
    )) }) }),
    /* @__PURE__ */ s.jsx(Jf, { floor: r, count: l.points.length }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => et(r.id, (c) => Ax(c, l.id, 90)), children: "Turn 90°" }),
      /* @__PURE__ */ s.jsx(Ti, { floor: r, selection: { kind: "room", id: l.id }, label: "Remove room" })
    ] })
  ] });
}, Dm = ({ floor: r, door: l }) => {
  const c = (ee.use((d) => {
    var u;
    return (u = d.plan) == null ? void 0 : u.floors;
  }) ?? []).filter((d) => d.id !== r.id).flatMap((d) => d.rooms.flatMap((u) => u.doors.map((f, x) => ({ value: f.id, label: `${d.name}: ${u.name}, ${f.style === "opening" ? "opening" : "door"}${u.doors.length > 1 ? ` ${x + 1}` : ""}` }))));
  return c.length === 0 ? null : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(
      ns,
      {
        label: "Stairs to",
        value: c.some((d) => d.value === l.stairs) ? l.stairs : "",
        options: [{ value: "", label: "No stairs" }, ...c],
        onChange: (d) => un((u) => jx(u, l.id, d || null))
      }
    ),
    l.stairs && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Someone who leaves here and turns up at the other end leaves this floor right away." })
  ] });
}, Fm = ({ floor: r, door: l, room: o }) => {
  const c = (f) => et(r.id, (x) => wx(x, l.id, f)), { length: d } = Tt(o, l.segment), u = l.style === "single" || l.style === "double";
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ts, {}),
    /* @__PURE__ */ s.jsx("h2", { children: "Door" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "In ",
      o.name,
      ". Drag it along a wall, or onto another one."
    ] }),
    /* @__PURE__ */ s.jsx(
      ns,
      {
        label: "Kind",
        value: l.style,
        options: [
          { value: "single", label: "Door" },
          { value: "double", label: "Double door" },
          { value: "sliding", label: "Sliding door" },
          { value: "opening", label: "Opening without a door" }
        ],
        onChange: (f) => c({ style: f })
      }
    ),
    /* @__PURE__ */ s.jsx(Yt, { label: "Width", value: l.width / 10, unit: "cm", min: 10, max: Math.max(10, Math.floor(d / 10)), onSave: (f) => c({ width: f * 10, position: ac(l.position, f * 10, d) }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      u && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c({ swing: l.swing === "in" ? "out" : "in" }), children: "Open the other way" }),
      (l.style === "single" || l.style === "sliding") && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c({ hinge: l.hinge === "left" ? "right" : "left" }), children: "Swap sides" })
    ] }),
    /* @__PURE__ */ s.jsx(Dm, { floor: r, door: l }),
    /* @__PURE__ */ s.jsx(Ti, { floor: r, selection: { kind: "door", id: l.id }, label: "Remove door" })
  ] });
}, e0 = "Hold Shift and click to select more than one, or drag a box around them.", t0 = ({ floor: r, selection: l, count: o }) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
  /* @__PURE__ */ s.jsx(ts, {}),
  /* @__PURE__ */ s.jsxs("h2", { children: [
    o,
    " selected"
  ] }),
  /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Drag one to move them all, or use the arrow keys. Hold Shift and click to add one or take it away." }),
  l.kind === "furniture" && /* @__PURE__ */ s.jsx("div", { className: "row", children: /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => jc(r, jn("furniture")), children: "Duplicate" }) }),
  /* @__PURE__ */ s.jsx(Ti, { floor: r, selection: l, label: `Remove all ${o}` })
] }), Wm = ({ floor: r, item: l }) => {
  const o = (c) => et(r.id, (d) => Ua(d, l.id, c));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ts, {}),
    /* @__PURE__ */ s.jsx("h2", { children: Ef(l.typeId) }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx(Yt, { label: "Width", value: l.width / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ width: c * 10 }) }),
      /* @__PURE__ */ s.jsx(Yt, { label: "Depth", value: l.depth / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ depth: c * 10 }) }),
      /* @__PURE__ */ s.jsx(Yt, { label: "Turned", value: l.rotation, unit: "°", min: -360, max: 360, onSave: (c) => o({ rotation: c }) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => o({ mirrored: !l.mirrored }), children: "Mirror" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => jc(r, [l.id]), children: "Duplicate" })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: e0 }),
    /* @__PURE__ */ s.jsx(Ti, { floor: r, selection: { kind: "furniture", id: l.id }, label: "Remove" })
  ] });
}, Nm = ({ floor: r }) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
  /* @__PURE__ */ s.jsx("h2", { children: "Layout" }),
  /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw rooms, doors and furniture, and click one to change it. Doors matter: they tell how people can leave a room. Sensors have their own tab." }),
  r.rooms.length > 0 && /* @__PURE__ */ s.jsx(Dt, { title: "Rooms", children: r.rooms.map((l) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => Ft("room", l.id), children: [
    /* @__PURE__ */ s.jsx("span", { children: l.name }),
    /* @__PURE__ */ s.jsxs("small", { children: [
      (Math.abs(Sn(l.points)) / 1e6).toFixed(1),
      " m²"
    ] })
  ] }, l.id)) })
] }), Mm = ({ floor: r }) => {
  const l = I.use((x) => x.selection), o = I.use((x) => x.also), c = r.furniture.filter((x) => x.id === (l == null ? void 0 : l.id) || o.includes(x.id)).length;
  if (l && o.length > 0 && c > 1) return /* @__PURE__ */ s.jsx(t0, { floor: r, selection: l, count: c });
  const d = (l == null ? void 0 : l.kind) === "room" && r.rooms.find((x) => x.id === l.id);
  if (d) return /* @__PURE__ */ s.jsx(bm, { floor: r, room: d });
  const u = (l == null ? void 0 : l.kind) === "door" && r.rooms.find((x) => x.doors.some((g) => g.id === l.id));
  if (u) return /* @__PURE__ */ s.jsx(Fm, { floor: r, room: u, door: u.doors.find((x) => x.id === l.id) });
  const f = (l == null ? void 0 : l.kind) === "furniture" && r.furniture.find((x) => x.id === l.id);
  return f ? /* @__PURE__ */ s.jsx(Wm, { floor: r, item: f }) : /* @__PURE__ */ s.jsx(Nm, { floor: r });
}, Dc = ({ setting: r, entity: l, value: o, disabled: c, onSave: d }) => {
  switch (r.control) {
    case "number":
      return /* @__PURE__ */ s.jsx(
        Yt,
        {
          label: r.label,
          value: Number(o) || 0,
          unit: (l == null ? void 0 : l.unit) ?? "",
          min: l == null ? void 0 : l.min,
          max: l == null ? void 0 : l.max,
          step: l == null ? void 0 : l.step,
          decimals: ((l == null ? void 0 : l.step) ?? 1) < 1 ? 2 : 0,
          disabled: c,
          onSave: d
        }
      );
    case "select": {
      const u = String(o ?? ""), f = (l == null ? void 0 : l.options) ?? [];
      return /* @__PURE__ */ s.jsx(
        ns,
        {
          label: r.label,
          value: u,
          options: (f.includes(u) ? f : [u, ...f]).map((x) => ({ value: x, label: x })),
          disabled: c,
          onChange: d
        }
      );
    }
    case "button":
      return /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c, onClick: () => d(!0), children: r.label });
    default:
      return /* @__PURE__ */ s.jsx(zt, { label: r.label, hint: r.description, checked: o === !0, disabled: c, onChange: d });
  }
}, _m = ({ info: r, setting: l, offline: o }) => {
  const c = Hx(r.entities[l.key]), d = K.useRef(!1), u = async (x) => {
    try {
      await vt.changeSetting(r, l, x);
    } catch (g) {
      throw nt(`${l.label}: ${g.message}`, !0), g;
    }
  }, f = (x) => {
    d.current || (d.current = !0, u(x).catch(() => {
    }).finally(() => d.current = !1));
  };
  return /* @__PURE__ */ s.jsx(Dc, { setting: l, entity: c, value: rl(l, c), disabled: o, onSave: l.control === "number" ? u : f });
}, Bm = ({ info: r, sensor: l, pose: o }) => {
  const { plan: c, applied: d } = ee.use((y) => y);
  if (!ue.use((y) => !tr(y, r) && Ka(y.states, r).length)) return null;
  const f = rc(c, l), x = d == null ? void 0 : d.floors.flatMap((y) => y.sensors).find((y) => y.id === l.id), g = { ...x && rc(d, x), ...f };
  return Ka(ue.get().states, r).map(({ setting: y, value: w, why: k }) => {
    const C = () => {
      if (!Gs(y) || g[y.key] === void 0)
        return void vt.changeSetting(r, y, w).catch((N) => nt(`${y.label}: ${N.message}`, !0));
      o({ settings: { ...l.settings, [y.key]: w } }), nt("Press Apply to change it on the sensor.");
    };
    return /* @__PURE__ */ s.jsxs("div", { className: "warning", children: [
      /* @__PURE__ */ s.jsx("p", { children: k }),
      Gs(y) && f[y.key] === w ? /* @__PURE__ */ s.jsx("p", { children: "Press Apply to fix it." }) : /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: C, children: [
        "Set ",
        y.label,
        " to ",
        w
      ] })
    ] }, y.key);
  });
}, Pm = ({ info: r, sensor: l, pose: o }) => {
  const c = ee.use((f) => f.plan), d = ue.use((f) => f.states), u = r.settings.filter(Gs);
  return u.length === 0 ? null : /* @__PURE__ */ s.jsxs(Dt, { title: "Tracking", children: [
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Turn one on to give this sensor its own value. Counts after you press Apply." }),
    u.map((f) => {
      const { key: x } = f, g = d[r.entities[x]], y = rl(f, g), [w, k] = [l.settings[x], c.settings[x]], C = w ?? k, N = k ?? y, A = [
        k === void 0 ? w === void 0 ? `Stays as it is${y === null ? "" : `: ${Kr(y, g == null ? void 0 : g.unit)}`}` : "" : `All sensors: ${Kr(k, g == null ? void 0 : g.unit)}`,
        C !== void 0 && Uf(f, g, C) !== null ? `Now on the sensor: ${Kr(y, g == null ? void 0 : g.unit)}` : ""
      ];
      return /* @__PURE__ */ s.jsxs("div", { className: "own", children: [
        /* @__PURE__ */ s.jsx(
          zt,
          {
            label: `Own ${f.label.toLowerCase()}`,
            hint: A.filter(Boolean).join(". "),
            checked: w !== void 0,
            disabled: w === void 0 && N === null,
            onChange: (D) => o({ settings: D ? { ...l.settings, [x]: N } : If(l.settings, x) })
          }
        ),
        w !== void 0 && /* @__PURE__ */ s.jsx(Dc, { setting: f, entity: g, value: w, onSave: (D) => o({ settings: { ...l.settings, [x]: D } }) })
      ] }, x);
    })
  ] });
}, $m = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/, zm = ({ info: r }) => {
  const l = ue.use((d) => tr(d, r)), o = r.settings.filter((d) => !/^zone\d+OffDelay$/.test(d.key) && d.key !== "polygonZonesEnabled" && !Gs(d)).map((d) => $m.test(d.key) ? { ...d, group: "Not used by Presence Pro" } : d), c = [...new Set(o.map((d) => d.group))].sort((d, u) => Number(d.startsWith("Not")) - Number(u.startsWith("Not")));
  return /* @__PURE__ */ s.jsxs(Dt, { title: "Only on this sensor", children: [
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: l ? "The sensor is offline." : "Changes take effect right away." }),
    c.map((d, u) => /* @__PURE__ */ s.jsxs("details", { open: u === 0, children: [
      /* @__PURE__ */ s.jsx("summary", { children: d }),
      o.filter((f) => f.group === d).map((f) => /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(_m, { info: r, setting: f, offline: l }),
        f.description && f.control !== "switch" && /* @__PURE__ */ s.jsx("p", { className: "hint", children: f.description })
      ] }, f.key))
    ] }, d))
  ] });
}, Tm = ({ floor: r, sensor: l }) => {
  const o = pc(l.id), c = ue.use((u) => tr(u, o)), d = (u) => et(r.id, (f) => Xs(f, l.id, u));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ts, {}),
    /* @__PURE__ */ s.jsx("h2", { children: (o == null ? void 0 : o.name) ?? "Unknown sensor" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      o ? [o.model, o.firmware && `firmware ${o.firmware}`, o.area].filter(Boolean).join(", ") : "Home Assistant no longer has this sensor.",
      o && c && " Offline right now."
    ] }),
    o && gf(o) && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor." }),
    o && /* @__PURE__ */ s.jsx(Bm, { info: o, sensor: l, pose: d }),
    /* @__PURE__ */ s.jsxs(Dt, { title: "Position", children: [
      r.rooms.length > 0 ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: c, onClick: () => Yf(l.id), children: "Calibrate position" }) : /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw its room in Layout first. Then you can calibrate its position here." }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Drag the sensor on the map, or type where it hangs." }),
      /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ s.jsx(Yt, { label: "Across", value: l.x / 10, unit: "cm", onSave: (u) => d({ x: u * 10 }) }),
        /* @__PURE__ */ s.jsx(Yt, { label: "Down", value: l.y / 10, unit: "cm", onSave: (u) => d({ y: u * 10 }) }),
        /* @__PURE__ */ s.jsx(Yt, { label: "Turned", value: l.rotation, unit: "°", decimals: 1, min: -180, max: 180, onSave: (u) => d({ rotation: u }) })
      ] })
    ] }),
    o && /* @__PURE__ */ s.jsx(Pm, { info: o, sensor: l, pose: d }),
    o && /* @__PURE__ */ s.jsx(zm, { info: o }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          et(r.id, (u) => ({ ...u, sensors: u.sensors.filter((f) => f.id !== l.id) })), Jn();
        },
        children: "Remove from plan"
      }
    )
  ] });
}, Fc = () => {
  const r = ee.use((c) => c.plan), l = ue.use((c) => c.sensors), o = new Set(r == null ? void 0 : r.floors.flatMap((c) => c.sensors.map((d) => d.id)));
  return (l ?? []).filter((c) => !o.has(c.id));
}, n0 = ({ sensor: r }) => {
  const l = pc(r.id), o = ee.use((d) => d.plan), c = ue.use((d) => tr(d, l) ? "Offline" : Ka(d.states, l).length > 0 ? "Check its settings" : "Online");
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => wc("sensor", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: _i(o, r.id) } }),
      (l == null ? void 0 : l.name) ?? "Unknown sensor"
    ] }),
    /* @__PURE__ */ s.jsx("small", { className: c === "Online" ? "" : "problem", children: c })
  ] });
}, Lm = (r) => {
  const l = (o) => r.filter((c) => c === o).length;
  return r.toSorted((o, c) => l(c) - l(o))[0];
}, Rm = ({ name: r }) => {
  var N;
  const l = ee.use((A) => A.plan), { sensors: o, states: c } = ue.use((A) => A), d = l.floors.flatMap((A) => A.sensors).flatMap((A) => {
    const D = o == null ? void 0 : o.find((M) => M.id === A.id), W = D == null ? void 0 : D.settings.find((M) => M.key === r);
    return D && W ? [{ placed: A, setting: W, name: D.name, entity: c[D.entities[r]] }] : [];
  });
  if (d.length === 0) return null;
  const { setting: u } = d[0], f = (N = d.find((A) => A.entity)) == null ? void 0 : N.entity, x = f && { ...f, options: f.options && [...new Set(d.flatMap((A) => {
    var D;
    return ((D = A.entity) == null ? void 0 : D.options) ?? [];
  }))] }, g = l.settings[r], y = d.map((A) => rl(A.setting, A.entity)).filter((A) => A !== null), w = Lm(y), k = d.filter((A) => A.placed.settings[r] !== void 0).map((A) => A.name), C = g !== void 0 ? k.length > 0 ? `Except ${k.join(", ")}` : null : y.length > 0 ? `Now: ${[...new Set(y.map((A) => Kr(A, x == null ? void 0 : x.unit)))].join(", ")}` : "No sensor is online";
  return /* @__PURE__ */ s.jsxs("div", { className: "own", children: [
    /* @__PURE__ */ s.jsx(
      zt,
      {
        label: `Same ${u.label.toLowerCase()}`,
        hint: C,
        checked: g !== void 0,
        disabled: g === void 0 && w === void 0,
        onChange: (A) => un((D) => ({ ...D, settings: A ? { ...D.settings, [r]: w } : If(D.settings, r) }))
      }
    ),
    g !== void 0 && /* @__PURE__ */ s.jsx(Dc, { setting: u, entity: x, value: g, onSave: (A) => un((D) => ({ ...D, settings: { ...D.settings, [r]: A } })) })
  ] });
}, Zh = ({ name: r, label: l, unit: o, max: c, help: d }) => {
  const u = ee.use((x) => x.plan), f = u.floors.flatMap((x) => [...x.rooms, ...r === "offDelay" ? x.zones.filter((g) => g.type === "regular") : []]).filter((x) => x[r] !== null);
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(Yt, { label: l, value: u.delays[r], unit: o, min: 0, max: c, onSave: (x) => un((g) => ({ ...g, delays: { ...g.delays, [r]: x } })) }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      f.length > 0 && `Except ${f.map((x) => x.name).join(", ")}. `,
      d
    ] })
  ] });
}, Om = ({ floor: r }) => {
  const l = Fc(), o = ue.use((u) => {
    var f;
    return (f = u.sensors) == null ? void 0 : f.length;
  }), c = ue.use((u) => u.online), d = ee.use((u) => u.plan.floors.some((f) => f.sensors.length > 0));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Sensors" }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: r.rooms.length > 0 ? "Put each sensor where it hangs, then calibrate to find out how it really hangs." : "Draw your rooms in Layout first. Then put each sensor where it hangs and calibrate it here." }),
    r.sensors.length > 0 && r.rooms.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !c, onClick: () => Yf(), children: "Calibrate all positions" }),
    r.sensors.map((u) => /* @__PURE__ */ s.jsx(n0, { sensor: u }, u.id)),
    (l.length > 0 || !o || !c) && /* @__PURE__ */ s.jsxs(Dt, { title: "Not on the plan yet", children: [
      l.map((u) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => kr({ kind: "sensor", sensorId: u.id }), children: [
        /* @__PURE__ */ s.jsx("span", { children: u.name }),
        /* @__PURE__ */ s.jsx("small", { children: tr(ue.get(), u) ? "Offline" : u.area ?? "Place" })
      ] }, u.id)),
      l.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: o === void 0 || !c ? "Looking for sensors…" : "No sensors with position tracking found in Home Assistant." })
    ] }),
    d && /* @__PURE__ */ s.jsxs(Dt, { title: "Settings for all sensors", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Turn one on to keep it the same on every sensor. A sensor can still get its own value: click it above. Counts after you press Apply." }),
      Wi.map((u) => /* @__PURE__ */ s.jsx(Rm, { name: u }, u))
    ] }),
    /* @__PURE__ */ s.jsxs(Dt, { title: "Delays for all rooms and zones", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "A room or zone can still get its own, in Layout or Zones." }),
      /* @__PURE__ */ s.jsx(Zh, { name: "offDelay", label: "Stays occupied after losing someone", unit: "s", max: wi, help: Kf }),
      /* @__PURE__ */ s.jsx(Zh, { name: "hold", label: "Stays occupied for someone who sits still", unit: "min", max: ki, help: Gf })
    ] })
  ] });
}, Im = ({ floor: r }) => {
  const l = I.use((d) => d.selection), o = I.use((d) => d.tool);
  if (o.kind === "calibrate") return /* @__PURE__ */ s.jsx(Em, { floor: r, sensorId: o.sensorId });
  const c = (l == null ? void 0 : l.kind) === "sensor" && r.sensors.find((d) => d.id === l.id);
  return c ? /* @__PURE__ */ s.jsx(Tm, { floor: r, sensor: c }, c.id) : /* @__PURE__ */ s.jsx(Om, { floor: r });
}, Wc = ({ id: r }) => {
  const l = es(r), o = Re.use((d) => d.states !== null);
  return ue.use((d) => `${r}-occupancy` in d.entities) ? l === null ? /* @__PURE__ */ s.jsx("small", { children: "Unknown" }) : l === 0 ? /* @__PURE__ */ s.jsx("small", { children: "Nobody" }) : /* @__PURE__ */ s.jsx("small", { className: "strong", children: o ? "Someone" : l === 1 ? "1 person" : `${l} people` }) : /* @__PURE__ */ s.jsx("small", { children: "Not applied" });
}, r0 = ({ zone: r }) => {
  const l = es(r.id), o = I.use((c) => {
    var d;
    return ((d = c.selection) == null ? void 0 : d.id) === r.id;
  });
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: `list-item ${o ? "selected" : ""}`, onClick: () => wc("zone", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      /* @__PURE__ */ s.jsx("span", { className: `dot ${l ? "on" : ""}` }),
      r.name
    ] }),
    /* @__PURE__ */ s.jsx(Wc, { id: r.id })
  ] });
}, Um = ({ room: r, zones: l }) => /* @__PURE__ */ s.jsxs("section", { children: [
  /* @__PURE__ */ s.jsxs("button", { type: "button", className: "sensor-heading", onClick: () => wc("room", r.id), children: [
    /* @__PURE__ */ s.jsx("h3", { children: r.name }),
    /* @__PURE__ */ s.jsx(Wc, { id: r.id })
  ] }),
  l.map((o) => /* @__PURE__ */ s.jsx(r0, { zone: o }, o.id))
] }), Hm = ({ floor: r }) => {
  const l = r.zones.filter((c) => c.type === "regular").map((c) => {
    var d;
    return { zone: c, room: (d = qs(r, c)) == null ? void 0 : d.id };
  }), o = l.filter((c) => !c.room);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("header", { children: [
      /* @__PURE__ */ s.jsx("h2", { children: r.name }),
      r.rooms.length > 0 && /* @__PURE__ */ s.jsx(Wc, { id: r.id })
    ] }),
    r.rooms.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw a room in Layout to see who is in it." }),
    r.rooms.map((c) => /* @__PURE__ */ s.jsx(Um, { room: c, zones: l.filter((d) => d.room === c.id).map((d) => d.zone) }, c.id)),
    o.length > 0 && /* @__PURE__ */ s.jsx(Dt, { title: "Not in a room", children: o.map(({ zone: c }) => /* @__PURE__ */ s.jsx(r0, { zone: c }, c.id)) }),
    /* @__PURE__ */ s.jsxs(Dt, { title: "Sensors", children: [
      r.sensors.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Put a sensor on the plan in Sensors to see people here." }),
      r.sensors.map((c) => /* @__PURE__ */ s.jsx(n0, { sensor: c }, c.id))
    ] })
  ] });
}, Vm = {
  regular: "Gets its own occupancy and people count in Home Assistant.",
  exclusion: "Nobody is detected here. Use it for fans, curtains and other things that move."
}, Ym = ({ floor: r, zone: l }) => {
  const o = ue.use((f) => f.sensors) ?? [], c = ee.use((f) => f.plan), d = ue.get().states, u = r.sensors.flatMap((f) => {
    const x = o.find((y) => y.id === f.id), g = x ? Math.round(yx(l.points, f, xc(d, x), x.fovDeg) * 100) : 0;
    return x && g > 0 ? [{ id: f.id, name: x.name, share: g }] : [];
  });
  return o.length === 0 ? null : /* @__PURE__ */ s.jsxs(Dt, { title: "Watched by", children: [
    u.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "No sensor can see this zone." }),
    u.sort((f, x) => x.share - f.share).map((f) => /* @__PURE__ */ s.jsxs("div", { className: "seen-by", children: [
      /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: _i(c, f.id) } }),
      /* @__PURE__ */ s.jsx("span", { children: f.name }),
      /* @__PURE__ */ s.jsxs("small", { children: [
        "sees ",
        f.share,
        "%"
      ] })
    ] }, f.id))
  ] });
}, Qm = ({ floor: r, zone: l, edit: o }) => {
  const c = ue.use((x) => x.sensors) ?? [], d = r.sensors.map((x) => x.id), u = l.sensorIds ?? d, f = (x, g) => {
    const y = g ? [...u, x] : u.filter((w) => w !== x);
    o({ sensorIds: d.every((w) => y.includes(w)) ? null : y });
  };
  return /* @__PURE__ */ s.jsx(Dt, { title: "Sensors that ignore this", children: r.sensors.map((x) => {
    var g;
    return /* @__PURE__ */ s.jsx(zt, { label: ((g = c.find((y) => y.id === x.id)) == null ? void 0 : g.name) ?? "Unknown sensor", checked: u.includes(x.id), onChange: (y) => f(x.id, y) }, x.id);
  }) });
}, Xm = ({ floor: r, zone: l, isNew: o }) => {
  const c = (u) => et(r.id, (f) => oc(f, l.id, u)), d = qs(r, l);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ts, {}),
    /* @__PURE__ */ s.jsx(bc, { label: "Zone name", value: l.name, autoFocus: o, onSave: (u) => c({ name: u }) }, l.id),
    /* @__PURE__ */ s.jsx(ns, { label: "Kind", value: l.type, options: ef.map((u) => ({ value: u, label: hc(u) })), onChange: (u) => c({ type: u, sensorIds: null }) }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: Vm[l.type] }),
    l.type === "regular" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: d ? `Part of ${d.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : "Not in a room, so it belongs to the floor." }),
      /* @__PURE__ */ s.jsx(qf, { id: l.id }),
      /* @__PURE__ */ s.jsx(Zf, { item: l, onChange: c }),
      /* @__PURE__ */ s.jsx(Ym, { floor: r, zone: l })
    ] }) : r.sensors.length > 0 && /* @__PURE__ */ s.jsx(Qm, { floor: r, zone: l, edit: c }),
    vx(l.points) && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "The edges cross each other, so parts of this zone will not count." }),
    /* @__PURE__ */ s.jsx(Jf, { floor: r, count: l.points.length }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          I.set({ corner: null }), Ac(r, { kind: "zone", id: l.id });
        },
        children: "Remove zone"
      }
    )
  ] });
}, Km = ({ zone: r }) => {
  const l = es(r.id);
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => Ft("zone", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      r.type === "regular" && /* @__PURE__ */ s.jsx("span", { className: `dot ${l ? "on" : ""}` }),
      r.name
    ] }),
    r.type === "exclusion" && /* @__PURE__ */ s.jsx("small", { children: "Exclusion" })
  ] });
}, Gm = (r) => {
  const l = new Map(r.zones.map((o) => {
    var c;
    return [o.id, (c = qs(r, o)) == null ? void 0 : c.id];
  }));
  return [
    ...r.rooms.map((o) => ({ id: o.id, name: o.name, zones: r.zones.filter((c) => l.get(c.id) === o.id) })),
    { id: "", name: "Not in a room", zones: r.zones.filter((o) => !l.get(o.id)) }
  ].filter((o) => o.zones.length > 0);
}, Zm = ({ floor: r }) => {
  const l = I.use((u) => u.selection), o = I.use((u) => u.also), c = r.zones.filter((u) => u.id === (l == null ? void 0 : l.id) || o.includes(u.id)).length;
  if (l && o.length > 0 && c > 1) return /* @__PURE__ */ s.jsx(t0, { floor: r, selection: l, count: c });
  const d = (l == null ? void 0 : l.kind) === "zone" && r.zones.find((u) => u.id === l.id);
  return d ? /* @__PURE__ */ s.jsx(Xm, { floor: r, zone: d, isNew: /^(Zone|Exclusion) \d+$/.test(d.name) && window.innerWidth > 760 }, d.id) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Zones" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together.",
      r.zones.length > 1 && ` ${e0}`
    ] }),
    Gm(r).map((u) => /* @__PURE__ */ s.jsx(Dt, { title: u.name, children: u.zones.map((f) => /* @__PURE__ */ s.jsx(Km, { zone: f }, f.id)) }, u.id))
  ] });
}, qm = [
  { id: "live", label: "Live" },
  { id: "layout", label: "Layout" },
  { id: "sensors", label: "Sensors" },
  { id: "zones", label: "Zones" }
], Jm = () => {
  const r = URL.createObjectURL(new Blob([JSON.stringify(ee.get().plan, null, 1)], { type: "application/json" })), l = document.createElement("a");
  l.href = r, l.download = `presence-pro-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, l.click(), URL.revokeObjectURL(r);
}, ey = async (r) => {
  try {
    const l = tf(JSON.parse(await r.text()));
    if (l.floors.length === 0) throw new Error("it has no floors");
    un(() => l), kc(l.floors[0].id), bn("layout"), nt("Plan loaded. Undo brings the previous one back.");
  } catch (l) {
    nt(`This file cannot be used: ${l.message}`, !0);
  }
}, ty = ({ floor: r, onMenu: l }) => {
  const o = ee.use((M) => M.plan), c = ee.use((M) => M.save), d = ee.use((M) => M.past.length > 0), u = ee.use((M) => M.future.length > 0), { mode: f, coverage: x, furniture: g, snap: y, trails: w, raw: k, menuButton: C } = I.use((M) => M), N = Of().length, A = I.use((M) => M.tool.kind === "calibrate"), D = Oe.use((M) => M.spots.length > 0 && !M.busy), W = K.useRef(null);
  return /* @__PURE__ */ s.jsxs("header", { className: "topbar", children: [
    C && /* @__PURE__ */ s.jsx(En, { icon: "menu", label: "Home Assistant menu", onClick: l }),
    /* @__PURE__ */ s.jsxs(
      "select",
      {
        className: "floor-picker",
        "aria-label": "Floor",
        value: r.id,
        onChange: (M) => {
          M.target.value === "edit" ? I.set({ dialog: "floors" }) : kc(M.target.value);
        },
        children: [
          o.floors.map((M) => /* @__PURE__ */ s.jsx("option", { value: M.id, children: M.name }, M.id)),
          /* @__PURE__ */ s.jsx("option", { value: "edit", children: "Add or change floors…" })
        ]
      }
    ),
    /* @__PURE__ */ s.jsx("nav", { className: "modes", "aria-label": "Mode", children: qm.map((M) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": f === M.id,
        onClick: () => bn(M.id),
        children: M.label
      },
      M.id
    )) }),
    /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ s.jsx("span", { className: `save-state ${c}`, role: "status", children: c === "saving" ? "Saving…" : c === "failed" ? "Not saved" : "" }),
    f !== "live" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(En, { icon: "undo", label: A ? "Remove the last spot" : "Undo", onClick: A ? Sc : pf, disabled: A ? !D : !d }),
      /* @__PURE__ */ s.jsx(En, { icon: "redo", label: "Redo", onClick: Qa, disabled: A || !u })
    ] }),
    N > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "primary", onClick: () => I.set({ dialog: "apply" }), children: [
      "Apply (",
      N,
      ")"
    ] }),
    /* @__PURE__ */ s.jsx(Yh, { icon: "view", label: "View", children: () => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(zt, { label: "What sensors can see", checked: x, onChange: (M) => I.set({ coverage: M }) }),
      /* @__PURE__ */ s.jsx(zt, { label: "Furniture", checked: g, onChange: (M) => I.set({ furniture: M }) }),
      /* @__PURE__ */ s.jsx(zt, { label: "Readings of each sensor", hint: "Small dots in Live. Two sensors that see the same person show two.", checked: k, onChange: (M) => I.set({ raw: M }) }),
      /* @__PURE__ */ s.jsx(zt, { label: "Walking trails", hint: "Where people walked in the last 5 minutes", checked: w, onChange: (M) => I.set({ trails: M }) }),
      /* @__PURE__ */ s.jsx(zt, { label: "Snap", hint: "To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment.", checked: y, onChange: (M) => I.set({ snap: M }) })
    ] }) }),
    /* @__PURE__ */ s.jsx(Yh, { icon: "more", label: "More", children: (M) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => (M(), I.set({ dialog: "import" })), children: "Import from Zone Configurator" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => (M(), Jm()), children: "Save plan to a file" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
        var Y;
        return (Y = W.current) == null ? void 0 : Y.click();
      }, children: "Load plan from a file" }),
      /* @__PURE__ */ s.jsx(
        "input",
        {
          ref: W,
          type: "file",
          accept: "application/json,.json",
          hidden: !0,
          onChange: (Y) => {
            var le;
            const me = (le = Y.target.files) == null ? void 0 : le[0];
            Y.target.value = "", M(), me && ey(me);
          }
        }
      )
    ] }) })
  ] });
}, an = ({ icon: r, label: l, tool: o, active: c }) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => c && o.kind !== "select" ? nl() : kr(o), children: [
  /* @__PURE__ */ s.jsx(wn, { name: r }),
  /* @__PURE__ */ s.jsx("span", { children: l })
] }), ny = ({ floor: r }) => {
  const l = I.use((w) => w.mode), o = I.use((w) => w.tool), c = I.use((w) => w.trails), d = Re.use((w) => w.open), u = Fc(), [f, x] = K.useState("box"), g = (w, k) => o.kind === "draw" && o.what === w && (!k || o.shape === k), y = (w) => {
    x(w), o.kind === "draw" && kr({ ...o, shape: w });
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "rail", role: "toolbar", "aria-label": "Tools", children: [
    l === "live" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": d, onClick: () => d ? Mi() : void Za(r), children: [
        /* @__PURE__ */ s.jsx(wn, { name: "history" }),
        /* @__PURE__ */ s.jsx("span", { children: "History" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => I.set({ trails: !c }), children: [
        /* @__PURE__ */ s.jsx(wn, { name: "trail" }),
        /* @__PURE__ */ s.jsx("span", { children: "Trails" })
      ] })
    ] }),
    l === "layout" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(an, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ s.jsx(an, { icon: "box", label: "Room", tool: { kind: "draw", what: "room", shape: "box" }, active: g("room", "box") }),
      /* @__PURE__ */ s.jsx(an, { icon: "corners", label: "By corner", tool: { kind: "draw", what: "room", shape: "corners" }, active: g("room", "corners") }),
      /* @__PURE__ */ s.jsx(an, { icon: "door", label: "Door", tool: { kind: "door" }, active: o.kind === "door" }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": o.kind === "furniture", onClick: () => I.set({ dialog: "furniture" }), children: [
        /* @__PURE__ */ s.jsx(wn, { name: "sofa" }),
        /* @__PURE__ */ s.jsx("span", { children: "Furniture" })
      ] })
    ] }),
    l === "sensors" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(an, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      u.length > 0 && /* @__PURE__ */ s.jsx(an, { icon: "sensor", label: "Place", tool: { kind: "sensor", sensorId: u[0].id }, active: o.kind === "sensor" }),
      r.sensors.length > 0 && r.rooms.length > 0 && /* @__PURE__ */ s.jsx(an, { icon: "target", label: "Calibrate", tool: { kind: "calibrate", sensorId: null }, active: o.kind === "calibrate" })
    ] }),
    l === "zones" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(an, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ s.jsx(an, { icon: "box", label: "Zone", tool: { kind: "draw", what: "regular", shape: f }, active: g("regular") }),
      /* @__PURE__ */ s.jsx(an, { icon: "exclude", label: "Exclude", tool: { kind: "draw", what: "exclusion", shape: f }, active: g("exclusion") }),
      /* @__PURE__ */ s.jsx("hr", {}),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": f === "corners", onClick: () => y(f === "box" ? "corners" : "box"), children: [
        /* @__PURE__ */ s.jsx(wn, { name: "corners" }),
        /* @__PURE__ */ s.jsx("span", { children: "By corner" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", onClick: () => I.set({ fit: I.get().fit + 1 }), children: [
      /* @__PURE__ */ s.jsx(wn, { name: "fit" }),
      /* @__PURE__ */ s.jsx("span", { children: "Show all" })
    ] })
  ] });
}, ry = 1500, sy = 900, ly = ({ floor: r, full: l }) => {
  const o = ue.use((g) => g), c = K.useRef([]), d = gc(r.sensors, o).map((g) => g.at), u = d.length > 0 && d.every((g) => Se(g, d[0]) < sy), f = Date.now();
  c.current = u ? [...c.current.filter((g) => f - g.time < ry), ...d.map((g) => ({ p: g, time: f }))] : [];
  const x = () => {
    const g = c.current, y = (w) => Math.round(g.reduce((k, C) => k + C.p[w], 0) / g.length);
    I.set({ draft: [...I.get().draft, { x: y("x"), y: y("y") }] });
  };
  return /* @__PURE__ */ s.jsx("button", { type: "button", disabled: !u || l, title: u ? void 0 : d.length === 0 ? "No sensor sees you right now" : "More than one person is visible", onClick: x, children: "Add corner where I stand" });
}, iy = ({ floor: r }) => {
  const l = I.use((f) => f.tool), o = I.use((f) => f.draft), c = Fc();
  if (l.kind === "select") return null;
  if (l.kind === "calibrate") return /* @__PURE__ */ s.jsx(Cm, { floor: r, sensorId: l.sensorId });
  const d = l.kind === "draw" ? l.what === "room" ? "room" : hc(l.what).toLowerCase() : "", u = {
    draw: l.kind === "draw" && l.shape === "box" ? `Drag from corner to corner to draw the ${d}.` : o.length < 3 ? `Click each corner of the ${d}.` : "Click the first corner, or press Finish.",
    door: "Click on a wall.",
    furniture: "Click where it stands.",
    sensor: "Click where the sensor hangs. On a wall it turns into the room by itself.",
    calibrate: ""
  }[l.kind];
  return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint", children: [
    /* @__PURE__ */ s.jsx("span", { children: u }),
    l.kind === "sensor" && c.length > 1 && /* @__PURE__ */ s.jsx("select", { "aria-label": "Sensor", value: l.sensorId, onChange: (f) => kr({ kind: "sensor", sensorId: f.target.value }), children: c.map((f) => /* @__PURE__ */ s.jsx("option", { value: f.id, children: f.name }, f.id)) }),
    l.kind === "draw" && l.shape === "corners" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(ly, { floor: r, full: o.length >= mr }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: o.length < 3, onClick: tc, children: "Finish" })
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: nl, children: "Cancel" })
  ] });
}, oy = () => {
  const r = ee.use((c) => c.plan), l = I.use((c) => c.tool);
  return !r.floors.every((c) => c.rooms.length === 0 && c.sensors.length === 0 && c.zones.length === 0) || l.kind !== "select" ? null : /* @__PURE__ */ s.jsxs("div", { className: "welcome", children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Your whole floor on one map" }),
    /* @__PURE__ */ s.jsx("p", { children: "Draw your rooms and put every sensor where it hangs. Each room becomes a device in Home Assistant that knows who is there, however many sensors watch it." }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "primary",
        onClick: () => {
          bn("layout"), kr({ kind: "draw", what: "room", shape: "box" });
        },
        children: "Draw the first room"
      }
    ),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => I.set({ dialog: "import" }), children: "Import from Zone Configurator" })
  ] });
}, ay = () => {
  const r = ue.use((u) => u.online), l = ue.use((u) => u.error), o = ue.use((u) => u.sensors !== null), { save: c, error: d } = ee.use((u) => u);
  return c === "conflict" ? /* @__PURE__ */ s.jsxs("div", { className: "banner bad", role: "alert", children: [
    /* @__PURE__ */ s.jsx("span", { children: "The plan was changed in another window." }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Px(), children: "Load that version" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void $x().catch((u) => nt(u.message, !0)), children: "Keep mine" })
  ] }) : c === "failed" ? /* @__PURE__ */ s.jsxs("div", { className: "banner bad", role: "alert", children: [
    "Your changes are not saved yet, trying again. ",
    d
  ] }) : o && !r ? /* @__PURE__ */ s.jsx("div", { className: "banner", role: "status", children: "Connection lost. Trying again…" }) : l ? /* @__PURE__ */ s.jsx("div", { className: "banner bad", role: "alert", children: l }) : null;
}, cy = () => {
  const r = I.use((l) => l.notice);
  return /* @__PURE__ */ s.jsx("div", { className: "notice-area", role: "status", "aria-live": "polite", children: r && /* @__PURE__ */ s.jsx("div", { className: `notice ${r.bad ? "bad" : ""}`, children: r.text }) });
}, uy = ({ onMenu: r }) => {
  const l = ee.use((N) => N.plan !== null), o = ee.use((N) => N.error), c = ue.use((N) => N.error), d = o ?? c, u = kf(), f = I.use((N) => N.mode), x = I.use((N) => N.dialog), g = I.use((N) => N.selection), [y, w] = K.useState(!0), k = Re.use((N) => N.open);
  K.useEffect(() => {
    g && w(!0);
  }, [g]), K.useEffect(() => {
    k && window.innerWidth <= 760 && w(!1);
  }, [k]);
  const C = I.use((N) => N.tool.kind === "calibrate");
  return K.useEffect(() => {
    window.innerWidth <= 760 && w(!C);
  }, [C]), !l || !u ? /* @__PURE__ */ s.jsxs("div", { className: "loading", children: [
    /* @__PURE__ */ s.jsx("p", { children: d ?? "Loading…" }),
    d && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Ei(), children: "Try again" })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: `app mode-${f}`, children: [
    /* @__PURE__ */ s.jsx(ty, { floor: u, onMenu: r }),
    /* @__PURE__ */ s.jsx(ny, { floor: u }),
    /* @__PURE__ */ s.jsxs("main", { children: [
      /* @__PURE__ */ s.jsx(Zg, {}),
      /* @__PURE__ */ s.jsx(ay, {}),
      /* @__PURE__ */ s.jsx(iy, { floor: u }),
      /* @__PURE__ */ s.jsx(oy, {}),
      /* @__PURE__ */ s.jsx(cy, {})
    ] }),
    /* @__PURE__ */ s.jsxs("aside", { className: y ? "" : "closed", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "panel-toggle", "aria-expanded": y, onClick: () => w(!y), children: y ? "Hide panel" : "Show panel" }),
      /* @__PURE__ */ s.jsxs("div", { className: "panel", children: [
        f === "live" && /* @__PURE__ */ s.jsx(Hm, { floor: u }),
        f === "layout" && /* @__PURE__ */ s.jsx(Mm, { floor: u }),
        f === "sensors" && /* @__PURE__ */ s.jsx(Im, { floor: u }),
        f === "zones" && /* @__PURE__ */ s.jsx(Zm, { floor: u })
      ] })
    ] }),
    f === "live" && /* @__PURE__ */ s.jsx(Am, { floor: u }),
    x === "apply" && /* @__PURE__ */ s.jsx(xm, {}),
    x === "furniture" && /* @__PURE__ */ s.jsx(gm, {}),
    x === "floors" && /* @__PURE__ */ s.jsx(mm, {}),
    x === "import" && /* @__PURE__ */ s.jsx(vm, { floor: u })
  ] });
}, dy = ':root{--paper: #f3f1ec;--surface: #fffefb;--raised: #ebe8e1;--line: #d6d2c8;--ink: #22262b;--soft: #646a72;--wall: #33383f;--room: #fffefb;--grid: #e3dfd5;--accent: #1f5fae;--on-accent: #ffffff;--bad: #b3261e;--bad-soft: #fbe9e7;--good: #1d8a57;color-scheme:light;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;line-height:1.4}:root[data-theme=dark]{--paper: #15181c;--surface: #1d2126;--raised: #292e35;--line: #383e47;--ink: #e7e9ec;--soft: #9ba3ad;--wall: #c3c9d1;--room: #20252b;--grid: #22272d;--accent: #7db2f2;--on-accent: #10161d;--bad: #ff9c92;--bad-soft: #45221f;--good: #5bd097;color-scheme:dark}*{box-sizing:border-box}html,body,presence-pro-panel{display:block;height:100%;margin:0}body{background:var(--paper);color:var(--ink);overflow:hidden}h2,h3,p{margin:0}h2{font-size:1.15rem;font-weight:650}h3{font-size:.95rem;font-weight:650}button,select,input{font:inherit;color:inherit}button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);cursor:pointer;text-align:center}button:hover:not(:disabled){background:var(--raised)}button:disabled{opacity:.45;cursor:default}button.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:600}button.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--accent)}button.danger{color:var(--bad)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}select,input:not([type=checkbox]){width:100%;min-height:34px;padding:0 9px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}input[aria-invalid=true]{border-color:var(--bad)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.icon-button{display:inline-grid;place-items:center;width:36px;min-height:36px;padding:0;flex:none}.icon-button.active{background:var(--raised)}.field{display:grid;gap:3px;min-width:0}.field>span:first-child,.field small{color:var(--soft);font-size:.86rem}.own .field{position:relative}.own .field>span:first-child{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.with-unit{position:relative;display:block}.with-unit input{padding-right:32px;font-variant-numeric:tabular-nums}.with-unit small{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none}.toggle{display:flex;gap:10px;align-items:flex-start;padding:5px 0;cursor:pointer}.toggle small,.entity small{display:block;color:var(--soft)}.entity small.problem,.list-item small.problem{color:var(--bad)}.toggle input{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex:none;width:34px;height:20px;margin:0;border-radius:10px;background:var(--line);position:relative;cursor:inherit;transition:background .15s}.toggle input:after{content:"";position:absolute;inset:2px auto 2px 2px;width:16px;border-radius:50%;background:var(--surface);transition:transform .15s}.toggle input:checked{background:var(--accent)}.toggle input:checked:after{transform:translate(14px)}.toggle:has(input:disabled){opacity:.55;cursor:default}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.row>*{flex:1 1 0;min-width:76px}.row>button{flex:1 1 auto}.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spacer{flex:1}.hint{color:var(--soft);font-size:.9rem;text-wrap:pretty}.warning,.problem{color:var(--bad);font-size:.9rem;font-style:normal}.strong{font-weight:650}.dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;border:1.5px solid var(--soft)}.dot.on{background:var(--good);border-color:var(--good)}.app{height:100%;display:grid;grid-template:"top top top" auto "rail main side" 1fr "history history history" auto / auto 1fr 310px}.topbar{grid-area:top;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border-bottom:1px solid var(--line)}.floor-picker{width:auto;min-width:0;flex:0 1 auto;max-width:190px;font-weight:600}.modes{display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--raised)}.modes button{border:0;background:none;min-height:30px;border-radius:6px;padding:0 13px}.modes button[aria-pressed=true]{background:var(--surface);font-weight:650;box-shadow:0 1px 2px #0000002e}.save-state{color:var(--soft);font-size:.86rem}.save-state.failed{color:var(--bad)}.menu{position:relative}.menu-items{position:absolute;z-index:20;right:0;top:calc(100% + 6px);width:min(290px,85vw);max-height:70vh;overflow:auto;display:grid;gap:4px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 26px #00000038}.menu-items>button{border:0;text-align:left}.rail{grid-area:rail;display:flex;flex-direction:column;gap:4px;padding:8px 6px;background:var(--surface);border-right:1px solid var(--line);overflow:auto}.rail hr{width:100%;border:0;border-top:1px solid var(--line);margin:4px 0}.tool{display:grid;justify-items:center;align-content:center;gap:2px;width:68px;min-height:54px;padding:4px 2px;border-color:transparent;background:none;font-size:.8rem;flex:none}.tool[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}main{grid-area:main;position:relative;min-width:0;min-height:0;overflow:hidden}aside{grid-area:side;min-height:0;display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line)}.panel{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.back{position:sticky;top:-14px;z-index:1;flex:none;display:flex;align-items:center;gap:6px;margin:-14px -14px 0;padding:0 12px;min-height:40px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);text-align:left}.panel section,dialog section{display:grid;gap:8px}.panel section{padding-top:12px;border-top:1px solid var(--line)}.panel header{display:flex;justify-content:space-between;align-items:baseline}.panel-toggle{display:none}.panel details{border:1px solid var(--line);border-radius:8px;padding:0 10px}.panel details[open]{padding-bottom:10px}.panel details>div{margin-top:8px}.panel summary{padding:8px 0;cursor:pointer;font-weight:600}.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;min-height:38px}.list-item>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.list-item small,.sensor-heading small{color:var(--soft);flex:none}.list-item.selected{border-color:var(--accent)}.sensor-heading{display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;text-align:left}.sensor-heading h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sensor-heading small.strong{color:var(--good)}.swatch{width:12px;height:12px;border-radius:50%;flex:none}.entity code{display:block}.list-item .swatch{display:inline-block;margin-right:8px;vertical-align:-1px}.seen-by{display:flex;align-items:center;gap:8px}.seen-by small{margin-left:auto;color:var(--soft)}.changes small,.changes em{display:block;color:var(--soft)}.changes em{color:var(--bad)}.entity{display:flex;align-items:center;padding:8px 10px;border-radius:7px;background:var(--raised)}.entity code{font-size:.82rem;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}.loading{height:100%;display:grid;place-content:center;justify-items:center;gap:12px}.banner,.tool-hint,.notice{background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 4px 16px #00000029;padding:8px 12px}.banner{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:3}.banner.bad,.notice.bad{background:var(--bad-soft);border-color:var(--bad)}.tool-hint{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;z-index:2}.tool-hint select{width:auto}.banner+.tool-hint{top:62px}.notice-area{position:absolute;bottom:16px;left:0;right:0;display:grid;place-items:center;pointer-events:none;z-index:4;padding:0 12px}.notice{max-width:480px}.welcome{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(370px,calc(100% - 32px));display:grid;gap:12px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #00000029}.welcome p{color:var(--soft)}dialog{width:min(480px,calc(100vw - 24px));max-height:min(720px,calc(100dvh - 24px));padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 18px 50px #00000059;overflow:hidden}dialog.wide{width:min(760px,calc(100vw - 24px))}dialog::backdrop{background:#0006}.dialog-body{display:flex;flex-direction:column;max-height:inherit}.dialog-body>header{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line)}.dialog-content{padding:16px 18px;overflow:auto;display:grid;gap:14px}.dialog-body>footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}.dialog-body>footer>.first{margin-right:auto}.changes{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden}.changes li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:9px 11px;background:var(--surface)}.changes .problem{display:block}.changes[hidden]{display:none}ul.problem{margin:0;padding-left:18px}.decide{display:grid;gap:8px;margin-top:4px}.decide small{color:var(--soft)}.decide .row{align-items:center}.decide .row>*{flex:none}.catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.catalog button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 6px;font-size:.86rem}.catalog svg{width:52px;height:52px}.floor-row{display:flex;align-items:end;gap:6px}.floor-row .field{flex:1}.history{grid-area:history;min-width:0;padding:8px 14px 6px;background:var(--surface);border-top:1px solid var(--line);display:grid;gap:8px}.history-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.history-controls select{width:auto}.history .time{font-variant-numeric:tabular-nums;min-width:120px}.history-rows,.history-axis{display:grid;grid-template-columns:minmax(80px,150px) 1fr;gap:10px;overflow:hidden auto;scrollbar-gutter:stable}.history-rows{max-height:170px}.history-labels{font-size:.86rem}.history-labels span{display:block;height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-track{position:relative;cursor:pointer;touch-action:none}.history-row{position:relative;height:15px;margin-bottom:4px;background:var(--raised);border-radius:3px;overflow:hidden}.history-row i{position:absolute;top:0;bottom:0;min-width:2px}.history-axis div{position:relative;height:16px;color:var(--soft);font-size:.78rem;font-variant-numeric:tabular-nums;white-space:nowrap}.history-axis div span{position:absolute;transform:translate(-50%)}.history-axis div span:first-child{transform:none}.history-axis div span:last-child{transform:translate(-100%)}.history-cursor{position:absolute;top:0;bottom:4px;width:2px;margin-left:-1px;background:var(--ink);pointer-events:none}.canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--paper);cursor:grab}.canvas:active{cursor:grabbing}.canvas.drawing{cursor:crosshair}.canvas.drawing [data-hit],.quiet{pointer-events:none}.hit{cursor:pointer}.selected.hit{cursor:move}.grid-line{fill:none;stroke:var(--grid)}.room{fill:var(--room)}.room-selected{fill:var(--accent);opacity:.1}.room-occupied{fill:var(--good);opacity:.16}.wall{fill:none;stroke:var(--wall);stroke-linejoin:miter;pointer-events:none}.door-gap{fill:var(--room)}.door-leaf{fill:none;stroke:var(--wall)}.outline{fill:none;stroke:var(--accent)}.label{fill:var(--ink);stroke:var(--room);paint-order:stroke;text-anchor:middle;dominant-baseline:middle;font-weight:600;pointer-events:none;stroke-linejoin:round}.room-name{fill:var(--soft);font-weight:500}.zone{color:var(--accent)}.zone.occupied{color:var(--good)}.zone-exclusion{color:var(--soft)}.zone-fill{fill:currentColor;fill-opacity:.13;stroke:currentColor;stroke-linejoin:round;transition:fill-opacity .2s}.zone.occupied .zone-fill{fill-opacity:.42}.zone.selected .zone-fill{fill-opacity:.24}.zone-exclusion .zone-fill{fill-opacity:.04}.coverage path{fill:currentColor;fill-opacity:.045;stroke:currentColor;stroke-opacity:.25}.coverage.strong path{fill-opacity:.09;stroke-opacity:.7}.sensor-dot{stroke:var(--surface)}.sensor.selected .sensor-dot{stroke:var(--ink)}.person{transition:transform .18s linear}.person-halo{fill:currentColor;opacity:.24}.person-dot{fill:currentColor;stroke:#fff}.person.waits .person-dot{fill:var(--surface);stroke:currentColor}.calibration .doorway{fill:none;stroke:var(--accent)}.calibration .spot{fill:var(--accent)}.calibration .spot-number{fill:var(--surface);font-weight:700}.calibration .target{fill:var(--accent);fill-opacity:.25;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}.cross{stroke:var(--accent);stroke-width:2;fill:none}.calibration .measuring{fill:none;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}@keyframes measuring{0%{opacity:.3}to{opacity:1}}.trail{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.edge-hit{stroke:transparent;fill:none;cursor:move}.handle{cursor:move}.handle circle:last-child{fill:var(--surface);stroke:var(--accent)}.handle.middle circle:last-child{fill:var(--accent);fill-opacity:.35}.handle.chosen circle:last-child{fill:var(--bad);stroke:var(--bad)}.handle.turn{cursor:grab}.handle.turn circle:last-child{fill:var(--accent)}.stem{stroke:var(--accent)}.draft path{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.draft circle{fill:var(--surface);stroke:var(--accent)}.ghost{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.guide{stroke:#d6336c;fill:none;pointer-events:none}.scale-bar path{fill:none;stroke:var(--soft);stroke-width:1.5}.scale-bar text{fill:var(--soft);text-anchor:middle;font-size:11px}@media(max-width:760px){.app{grid-template:"top" auto "main" minmax(170px,1fr) "history" auto "rail" auto "side" minmax(0,auto) / minmax(0,1fr)}.topbar{flex-wrap:wrap;padding:6px 8px;gap:6px}.floor-picker{flex:1;min-width:0;max-width:none}.topbar>.spacer{display:none}.modes{order:1;width:100%}.modes button{flex:1}.wide-only,.save-state:empty{display:none}.rail{flex-direction:row;scrollbar-width:none;border-right:0;border-top:1px solid var(--line);padding:4px 6px}.rail hr{width:0;height:36px;border-top:0;border-left:1px solid var(--line);margin:6px 2px;align-self:center}.rail .spacer{display:none}.tool{width:62px}aside{border-left:0;border-top:1px solid var(--line);max-height:42dvh}.panel-toggle{display:block;border:0;border-radius:0;min-height:34px;color:var(--soft);flex:none}.closed .panel{display:none}main:has(>.calibrating){display:flex;flex-direction:column}main:has(>.calibrating) .canvas{flex:1;min-height:0;height:auto}.tool-hint.calibrating{position:static;transform:none;width:auto;max-width:none;border-width:1px 0 0;border-radius:0;box-shadow:none}main:has(>.calibrating) .notice-area{top:10px;bottom:auto}.calibrating>span{flex-basis:100%}.history-axis div span:nth-child(2n){display:none}.history-rows,.history-axis{grid-template-columns:74px 1fr}.history-rows{max-height:116px}}@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:40px}.icon-button{width:40px;min-height:40px}select,input{font-size:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
class hy extends HTMLElement {
  constructor() {
    super(...arguments);
    Ls(this, "root", null);
    Ls(this, "started", !1);
    Ls(this, "isNarrow", !1);
    Ls(this, "sidebar");
  }
  set hass(o) {
    var c;
    cx(o), document.documentElement.dataset.theme = (c = o.themes) != null && c.darkMode ? "dark" : "light", this.sidebar = o.dockedSidebar, this.updateMenuButton(), !this.started && (this.started = !0, Ux());
  }
  set narrow(o) {
    this.isNarrow = o, this.updateMenuButton();
  }
  updateMenuButton() {
    const o = this.isNarrow || this.sidebar === "always_hidden";
    I.get().menuButton !== o && I.set({ menuButton: o });
  }
  connectedCallback() {
    const o = document.createElement("style");
    o.textContent = dy, document.head.append(o), this.root = ax.createRoot(this), this.root.render(/* @__PURE__ */ s.jsx(uy, { onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })) }));
  }
  disconnectedCallback() {
    var o;
    Ni(), fc(), (o = this.root) == null || o.unmount();
  }
}
customElements.define("presence-pro-panel", hy);
window.addEventListener("pagehide", () => {
  Ni(), fc();
});
window.addEventListener("beforeunload", (r) => {
  Js() && r.preventDefault();
});
